# 小说后端 API 服务

## 安装依赖

```bash
cd server
npm install
```

## 启动服务

```bash
npm start
```

服务将在 http://localhost:3000 启动

## API 接口

| 接口 | 方法 | 说明 |
|------|------|------|
| /api/recommend | GET | 获取推荐列表 |
| /api/rank | GET | 获取排行榜 |
| /api/search | GET | 搜索小说 (参数: keyword) |
| /api/novel/:id | GET | 获取小说详情 |
| /api/novel/:id/chapters | GET | 获取章节列表 |
| /api/novel/:id/chapter/:chapterId | GET | 获取章节内容 |

## 扩展爬虫功能

你可以在 `server/index.js` 中添加真实的爬虫逻辑。建议使用的爬虫库：
- `cheerio` - HTML 解析
- `axios` - HTTP 请求
- `puppeteer` - 无头浏览器（适合动态内容）

注意：爬取小说时请遵守网站的 robots.txt 和版权规定。
