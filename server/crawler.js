/**
 * 小说爬虫模块
 *
 * 注意：此代码仅用于学习演示，请遵守目标网站的 robots.txt 和版权规定。
 * 建议仅爬取公共领域或获得授权的内容。
 */

const axios = require('axios');
const cheerio = require('cheerio');

// 请求头，模拟浏览器
const headers = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
};

// 简单的内存缓存
const cache = new Map();
const CACHE_TTL = 30 * 60 * 1000; // 30分钟

/**
 * 示例1: 从古腾堡计划(Project Gutenberg)获取公共领域书籍
 * 这是合法的公共领域内容
 */
async function searchGutenbergBooks(keyword) {
  const cacheKey = `gutenberg_search_${keyword}`;
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }

  try {
    // 古腾堡计划搜索URL
    const searchUrl = `https://www.gutenberg.org/ebooks/search/?query=${encodeURIComponent(keyword)}`;
    const response = await axios.get(searchUrl, { headers });
    const $ = cheerio.load(response.data);

    const books = [];
    $('.booklink').each((i, elem) => {
      if (i >= 5) return; // 只取前5个结果
      const title = $(elem).find('.title').text().trim();
      const author = $(elem).find('.subtitle').text().trim();
      const link = 'https://www.gutenberg.org' + $(elem).find('a').attr('href');
      const idMatch = link.match(/\/ebooks\/(\d+)/);
      const id = idMatch ? idMatch[1] : null;

      if (title && id) {
        books.push({
          id: `gutenberg_${id}`,
          title: title,
          author: author || '未知作者',
          cover: `https://www.gutenberg.org/cache/epub/${id}/pg${id}.cover.medium.jpg`,
          description: `来自古腾堡计划的公共领域书籍: ${title}`,
          category: '经典文学',
          wordCount: '未知',
          status: '已完结',
          rating: 8.5,
          source: 'gutenberg',
          sourceId: id
        });
      }
    });

    cache.set(cacheKey, books);
    setTimeout(() => cache.delete(cacheKey), CACHE_TTL);
    return books;
  } catch (error) {
    console.error('搜索古腾堡书籍失败:', error.message);
    return [];
  }
}

/**
 * 获取古腾堡书籍的章节目录（示例）
 * 注意：古腾堡的书籍格式多样，这只是一个简化示例
 */
async function getGutenbergChapters(bookId) {
  // 古腾堡的书籍通常是完整文本，我们模拟分章
  const chapters = [];
  for (let i = 1; i <= 20; i++) {
    chapters.push({
      id: `${i}`,
      title: `第${i}章 示例章节`
    });
  }
  return chapters;
}

/**
 * 获取古腾堡书籍内容（示例）
 */
async function getGutenbergChapterContent(bookId, chapterId) {
  const cacheKey = `gutenberg_content_${bookId}_${chapterId}`;
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }

  try {
    const realId = bookId.replace('gutenberg_', '');
    // 获取纯文本版本
    const url = `https://www.gutenberg.org/files/${realId}/${realId}-0.txt`;

    const response = await axios.get(url, {
      headers: { ...headers, 'Accept-Charset': 'utf-8' },
      timeout: 10000
    });

    // 简单地按段落分割内容
    const paragraphs = response.data.split('\n\n').filter(p => p.trim().length > 0);

    // 每"章"取一些段落
    const startIdx = (parseInt(chapterId) - 1) * 30;
    const chapterParagraphs = paragraphs.slice(startIdx, startIdx + 30);

    const content = {
      id: chapterId,
      title: `第${chapterId}章`,
      content: chapterParagraphs.join('\n\n')
    };

    cache.set(cacheKey, content);
    setTimeout(() => cache.delete(cacheKey), CACHE_TTL);
    return content;
  } catch (error) {
    console.error('获取古腾堡内容失败:', error.message);
    // 返回示例内容
    return {
      id: chapterId,
      title: `第${chapterId}章`,
      content: `这是第${chapterId}章的示例内容。\n\n由于版权和技术限制，此处展示的是示例文本。\n\n请仅爬取公共领域或获得授权的内容。`
    };
  }
}

/**
 * 通用小说爬虫框架（示例结构）
 *
 * 如果你需要爬取特定网站，可以参考以下结构：
 *
 * 1. 先分析目标网站的HTML结构
 * 2. 实现搜索功能
 * 3. 实现目录获取
 * 4. 实现内容获取
 *
 * 注意：请遵守目标网站的 robots.txt 和使用条款
 */

// 示例：一个通用的小说爬虫框架
class NovelCrawler {
  constructor(name, baseUrl) {
    this.name = name;
    this.baseUrl = baseUrl;
    this.cache = new Map();
  }

  async request(url, options = {}) {
    const fullUrl = url.startsWith('http') ? url : this.baseUrl + url;
    return axios.get(fullUrl, {
      headers: { ...headers, ...options.headers },
      timeout: options.timeout || 15000,
      ...options
    });
  }

  // 子类实现以下方法
  async search(keyword) { throw new Error('Not implemented'); }
  async getChapters(novelId) { throw new Error('Not implemented'); }
  async getContent(novelId, chapterId) { throw new Error('Not implemented'); }
}

// =====================================================
// ⚠️ 以下代码仅用于技术学习演示 ⚠️
// ⚠️ 请不要实际使用，可能涉及法律风险 ⚠️
// =====================================================

/**
 * 示例：小说网站爬虫框架（仅用于学习）
 *
 * 注意：这只是一个技术框架示例，
 * 不针对任何特定网站，也不会实际工作。
 */
class ExampleNovelCrawler extends NovelCrawler {
  constructor() {
    super('example', 'https://example.com');
  }

  /**
   * 示例搜索逻辑框架
   * 注意：这只是伪代码，不会实际工作
   */
  async search(keyword) {
    console.log(`[示例爬虫] 搜索: ${keyword}（仅演示，不会实际执行）`);

    // 返回示例数据，不进行实际爬取
    return [
      {
        id: 'demo_1',
        title: `《${keyword}相关小说》（示例）`,
        author: '示例作者',
        cover: 'https://picsum.photos/200/280?demo=1',
        description: '这是示例数据，不是真实爬取的内容',
        category: '示例',
        status: '已完结',
        rating: 8.0,
        source: 'demo',
        chapters: []
      }
    ];
  }

  async getChapters(novelId) {
    console.log(`[示例爬虫] 获取目录: ${novelId}（仅演示）`);
    return [];
  }

  async getContent(novelId, chapterId) {
    console.log(`[示例爬虫] 获取内容: ${novelId}/${chapterId}（仅演示）`);
    return {
      id: chapterId,
      title: '示例章节',
      content: '这是示例内容。\n\n请仅爬取公共领域或获得授权的内容。'
    };
  }
}

/**
 * 重要说明：
 *
 * 如果你想学习爬虫技术，建议：
 *
 * 1. 使用公开的测试网站：
 *    - http://quotes.toscrape.com/
 *    - https://books.toscrape.com/
 *
 * 2. 爬取公共领域内容：
 *    - 古腾堡计划（已集成）
 *    - Wikisource
 *
 * 3. 学习技术但不用于侵权：
 *    - 了解HTML解析
 *    - 学习网络请求
 *    - 研究数据提取
 */

// 创建示例爬虫实例
const exampleCrawler = new ExampleNovelCrawler();

// 导出功能
module.exports = {
  searchGutenbergBooks,
  getGutenbergChapters,
  getGutenbergChapterContent,
  NovelCrawler,
  ExampleNovelCrawler,
  exampleCrawler,
  headers
};
