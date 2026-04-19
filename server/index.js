const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// 中间件
app.use(cors());
app.use(express.json());

// 模拟数据
const mockNovels = require('./data/novels');

// 爬虫模块
const crawler = require('./crawler');

// 缓存爬虫数据
const crawledNovels = new Map();

// ==================== API 路由 - 模拟数据 ====================

// 获取推荐列表（使用模拟数据）
app.get('/api/recommend', (req, res) => {
  res.json({
    code: 0,
    data: mockNovels.getRecommendList()
  });
});

// 获取排行榜（使用模拟数据）
app.get('/api/rank', (req, res) => {
  res.json({
    code: 0,
    data: mockNovels.getRankList()
  });
});

// ==================== API 路由 - 爬虫功能 ====================

/**
 * 搜索小说 - 支持混合搜索（模拟数据 + 爬虫）
 * 参数:
 *   - keyword: 搜索关键词
 *   - source: 数据源 (mock|gutenberg|all)，默认 all
 */
app.get('/api/search', async (req, res) => {
  const keyword = req.query.keyword || '';
  const source = req.query.source || 'all';

  try {
    let results = [];

    // 搜索模拟数据
    if (source === 'all' || source === 'mock') {
      const mockResults = mockNovels.searchNovels(keyword);
      results = results.concat(mockResults.map(n => ({ ...n, source: 'mock' })));
    }

    // 从古腾堡计划搜索（公共领域书籍）
    if (source === 'all' || source === 'gutenberg') {
      const gutenbergResults = await crawler.searchGutenbergBooks(keyword);
      results = results.concat(gutenbergResults);
    }

    // 缓存结果
    results.forEach(novel => {
      if (novel.id) {
        crawledNovels.set(novel.id, novel);
      }
    });

    res.json({
      code: 0,
      data: results.slice(0, 20) // 最多返回20个结果
    });
  } catch (error) {
    console.error('搜索失败:', error);
    res.json({
      code: 0,
      data: mockNovels.searchNovels(keyword) // 出错时回退到模拟数据
    });
  }
});

/**
 * 获取小说详情
 */
app.get('/api/novel/:id', async (req, res) => {
  const novelId = req.params.id;

  try {
    // 先检查是否是爬虫来源
    if (novelId.startsWith('gutenberg_')) {
      let novel = crawledNovels.get(novelId);
      if (!novel) {
        // 如果缓存中没有，尝试搜索获取
        const realId = novelId.replace('gutenberg_', '');
        novel = {
          id: novelId,
          title: '古腾堡计划书籍',
          author: '未知',
          cover: `https://www.gutenberg.org/cache/epub/${realId}/pg${realId}.cover.medium.jpg`,
          description: '来自古腾堡计划的公共领域书籍',
          category: '经典文学',
          wordCount: '未知',
          status: '已完结',
          rating: 8.5,
          source: 'gutenberg',
          sourceId: realId,
          chapters: await crawler.getGutenbergChapters(novelId)
        };
      } else if (!novel.chapters) {
        // 补充章节列表
        novel.chapters = await crawler.getGutenbergChapters(novelId);
      }
      crawledNovels.set(novelId, novel);
      res.json({ code: 0, data: novel });
      return;
    }

    // 默认使用模拟数据
    const novel = mockNovels.getNovelById(novelId);
    if (novel) {
      res.json({ code: 0, data: novel });
    } else {
      res.json({ code: 404, message: '小说不存在' });
    }
  } catch (error) {
    console.error('获取小说详情失败:', error);
    res.json({ code: 500, message: '获取失败' });
  }
});

/**
 * 获取章节列表
 */
app.get('/api/novel/:id/chapters', async (req, res) => {
  const novelId = req.params.id;

  try {
    // 爬虫来源
    if (novelId.startsWith('gutenberg_')) {
      const chapters = await crawler.getGutenbergChapters(novelId);
      res.json({ code: 0, data: chapters });
      return;
    }

    // 默认使用模拟数据
    const chapters = mockNovels.getChapterList(novelId);
    res.json({ code: 0, data: chapters });
  } catch (error) {
    console.error('获取章节列表失败:', error);
    res.json({ code: 500, message: '获取失败' });
  }
});

/**
 * 获取章节内容
 */
app.get('/api/novel/:id/chapter/:chapterId', async (req, res) => {
  const { id: novelId, chapterId } = req.params;

  try {
    // 爬虫来源
    if (novelId.startsWith('gutenberg_')) {
      const chapter = await crawler.getGutenbergChapterContent(novelId, chapterId);
      res.json({ code: 0, data: chapter });
      return;
    }

    // 默认使用模拟数据
    const chapter = mockNovels.getChapterContent(novelId, chapterId);
    if (chapter) {
      res.json({ code: 0, data: chapter });
    } else {
      res.json({ code: 404, message: '章节不存在' });
    }
  } catch (error) {
    console.error('获取章节内容失败:', error);
    res.json({ code: 500, message: '获取失败' });
  }
});

// ==================== 管理接口 ====================

// 清除缓存
app.post('/api/cache/clear', (req, res) => {
  crawledNovels.clear();
  res.json({ code: 0, message: '缓存已清除' });
});

// 健康检查
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: '小说API服务运行正常',
    cachedNovels: crawledNovels.size,
    sources: ['mock', 'gutenberg (公共领域)']
  });
});

// 启动服务
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                                ║
║   小说 API 服务已启动！                                        ║
║                                                                ║
║   服务地址: http://localhost:${PORT}                            ║
║                                                                ║
║   API 接口:                                                    ║
║   - GET /api/recommend      获取推荐列表 (模拟)                ║
║   - GET /api/rank           获取排行榜 (模拟)                  ║
║   - GET /api/search         搜索小说 (支持古腾堡公共领域)      ║
║   - GET /api/novel/:id      获取小说详情                      ║
║   - GET /api/novel/:id/chapters    获取章节列表               ║
║   - GET /api/novel/:id/chapter/:chapterId  获取章节内容      ║
║                                                                ║
║   搜索参数: ?keyword=xxx&source=mock|gutenberg|all           ║
║                                                                ║
║   注意: 古腾堡计划(Project Gutenberg)是公共领域书籍，合法免费！ ║
║                                                                ║
╚════════════════════════════════════════════════════════════╝
  `);
});
