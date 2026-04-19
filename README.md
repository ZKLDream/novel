# 小说阅读小程序

基于 Taro 框架开发的小说阅读小程序，支持微信小程序和 H5。

## ✨ 功能特点

- 📚 **书城**：小说推荐、排行榜、搜索功能
- 📖 **书架**：收藏书籍、继续阅读
- 📱 **阅读页**：沉浸式阅读体验、上下章切换
- 👤 **个人中心**：用户信息、阅读记录
- 🚀 **后端 API**：提供完整的小说数据接口
- 🌐 **公共领域书籍**：集成古腾堡计划，6万+本合法免费经典

## 🛠️ 技术栈

- **前端**：Taro 3.6 + React
- **后端**：Node.js + Express
- **爬虫**：Axios + Cheerio
- **样式**：Sass

## 🚀 快速开始

### 📖 第一次使用？先看这里 → [快速开始指南](./QUICK_START.md)

### 1. 启动后端 API 服务

```bash
cd server
npm install
npm start
```

后端服务将在 http://localhost:3000 启动

### 2. 安装小程序依赖

在项目根目录执行：

```bash
npm install
```

### 3. 微信小程序开发

```bash
npm run dev:weapp
```

使用微信开发者工具打开 `dist` 目录。

### 4. H5 开发

```bash
npm run dev:h5
```

访问 http://localhost:10086

## 📚 搜索公共领域书籍

启动后，在搜索框输入这些关键词，可以找到**完全合法免费**的经典书籍：

| 关键词 | 内容 |
|--------|------|
| `china` | 中国经典（论语、道德经等） |
| `shakespeare` | 莎士比亚作品 |
| `tolstoy` | 托尔斯泰小说 |
| `dickens` | 狄更斯作品 |
| `twain` | 马克·吐温作品 |
| `austen` | 简·奥斯汀小说 |
| `greek` | 古希腊经典 |
| `philosophy` | 哲学著作 |

## 📁 项目结构

```
.
├── src/
│   ├── pages/          # 页面
│   │   ├── index/      # 书城
│   │   ├── bookshelf/  # 书架
│   │   ├── mine/       # 我的
│   │   ├── detail/     # 小说详情
│   │   └── reader/     # 阅读页
│   ├── utils/
│   │   └── api.js      # API 请求封装
│   ├── app.jsx         # 入口文件
│   ├── app.scss        # 全局样式
│   └── app.config.js   # 应用配置
├── server/              # 后端 API 服务
│   ├── index.js         # 服务入口
│   ├── crawler.js       # 爬虫模块（含古腾堡计划集成）
│   ├── data/
│   │   └── novels.js   # 模拟数据
│   └── package.json
├── config/              # 构建配置
├── QUICK_START.md       # 快速开始指南 ⭐
├── LEGAL_NOTICE.md      # 法律声明（必读）
└── package.json
```

## 🔌 API 接口

| 接口 | 方法 | 说明 |
|------|------|------|
| /api/recommend | GET | 获取推荐列表 |
| /api/rank | GET | 获取排行榜 |
| /api/search | GET | 搜索小说 (参数: keyword, source) |
| /api/novel/:id | GET | 获取小说详情 |
| /api/novel/:id/chapters | GET | 获取章节列表 |
| /api/novel/:id/chapter/:chapterId | GET | 获取章节内容 |

### 搜索参数说明

- `keyword`: 搜索关键词
- `source`: 数据源（可选）
  - `all` - 混合搜索（默认）
  - `mock` - 仅模拟数据
  - `gutenberg` - 仅公共领域书籍

## ⚠️ 重要提示

### 微信小程序设置

1. 打开微信开发者工具
2. 点击右上角「详情」
3. 在「本地设置」中 ✅ 勾选 **「不校验合法域名、web-view（业务域名）、TLS 版本以及 HTTPS 证书」**

### 法律声明

- ✅ **已集成**：古腾堡计划（公共领域，完全合法）
- ❌ **不提供**：商业小说网站爬虫（番茄、七猫等受版权保护）
- 📖 **建议**：仅使用公共领域或获得授权的内容

**详细请阅读 → [法律声明](./LEGAL_NOTICE.md)**

## 🎯 扩展爬虫

如果你想添加其他合法数据源，参考 `server/crawler.js` 中的 `NovelCrawler` 基类：

```javascript
class MyCrawler extends NovelCrawler {
  async search(keyword) { /* 实现搜索 */ }
  async getChapters(novelId) { /* 实现目录 */ }
  async getContent(novelId, chapterId) { /* 实现内容 */ }
}
```

## 📚 关于古腾堡计划

**古腾堡计划** (www.gutenberg.org) 是一个公益项目，提供：

- 📚 超过 60,000 本免费电子书
- ✅ 完全合法（公共领域）
- 🌍 世界文学经典
- 📖 多种格式

这是获取免费经典书籍的最佳途径！

## 📄 许可证

此项目仅用于学习和技术演示目的。

---

**开始阅读吧！** 📖✨
