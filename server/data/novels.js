// 模拟小说数据
const mockNovels = [
  {
    id: '1',
    title: '万载登神路',
    author: '九万里',
    cover: 'https://picsum.photos/200/280?random=1',
    description: '天地玄黄，宇宙洪荒。自太古以来，世间便有修仙者，夺天地之造化，侵日月之玄机，以求长生不死。',
    category: '玄幻',
    wordCount: '128万字',
    status: '连载中',
    lastChapter: '第1280章 大结局',
    rating: 9.5,
    chapters: generateChapters('万载登神路', 100)
  },
  {
    id: '2',
    title: '逃脱炮灰身份',
    author: '糖醋排骨',
    cover: 'https://picsum.photos/200/280?random=2',
    description: '一觉醒来，我发现自己穿进了一本小说里，还是个活不过三章的炮灰配角。为了活下去，我必须改变剧情。',
    category: '穿越',
    wordCount: '86万字',
    status: '已完结',
    lastChapter: '第520章 终章',
    rating: 9.3,
    chapters: generateChapters('逃脱炮灰身份', 80)
  },
  {
    id: '3',
    title: '全球僵尸降临',
    author: '暗夜写手',
    cover: 'https://picsum.photos/200/280?random=3',
    description: '丧尸病毒突然爆发，全球陷入末世。我带着前世的记忆重生归来，这一次，我要守护身边的人。',
    category: '科幻',
    wordCount: '256万字',
    status: '连载中',
    lastChapter: '第1890章 新的希望',
    rating: 9.2,
    chapters: generateChapters('全球僵尸降临', 120)
  },
  {
    id: '4',
    title: '什么上吊绳？那是我小师妹！',
    author: '月白风清',
    cover: 'https://picsum.photos/200/280?random=4',
    description: '宗门大比上，小师妹拿出一根白绫，众人都以为她要上吊。结果她把白绫一抖，竟然是一件上古神器！',
    category: '仙侠',
    wordCount: '156万字',
    status: '连载中',
    lastChapter: '第980章 真相大白',
    rating: 9.4,
    chapters: generateChapters('什么上吊绳？那是我小师妹！', 90)
  },
  {
    id: '5',
    title: '糟糕，失手了阴湿反派',
    author: '梨花雨',
    cover: 'https://picsum.photos/200/280?random=5',
    description: '我是个炮灰女配，按照剧情应该陷害女主然后被反派弄死。结果我不小心把反派给睡了，这下剧情彻底歪了！',
    category: '言情',
    wordCount: '78万字',
    status: '已完结',
    lastChapter: '第365章 我们的孩子',
    rating: 9.1,
    chapters: generateChapters('糟糕，失手了阴湿反派', 70)
  },
  {
    id: '6',
    title: '全宗都是舔小师妹是真狗',
    author: '笑翻天',
    cover: 'https://picsum.photos/200/280?random=6',
    description: '我们宗门有个小师妹，全宗门上下都把她当宝贝疙瘩。只有我知道，这个小师妹是个真·狗腿子！',
    category: '爆笑',
    wordCount: '68万字',
    status: '已完结',
    lastChapter: '第420章 大结局',
    rating: 9.0,
    chapters: generateChapters('全宗都是舔小师妹是真狗', 65)
  },
  {
    id: '7',
    title: '我嗅到了鬼',
    author: '夜半低语',
    cover: 'https://picsum.photos/200/280?random=7',
    description: '我天生阴瞳，能看见别人看不见的东西。自从搬进这栋老房子，每天晚上都有奇怪的事情发生...',
    category: '悬疑',
    wordCount: '98万字',
    status: '连载中',
    lastChapter: '第560章 地下密室',
    rating: 8.9,
    chapters: generateChapters('我嗅到了鬼', 55)
  },
  {
    id: '8',
    title: '穿成变态我怕，有人变',
    author: '黑色果',
    cover: 'https://picsum.photos/200/280?random=8',
    description: '穿越成了小说里的变态反派，我每天都在努力洗白。可是为什么周围的人看我的眼神越来越奇怪？',
    category: '都市',
    wordCount: '112万字',
    status: '连载中',
    lastChapter: '第720章 真正的幕后黑手',
    rating: 9.2,
    chapters: generateChapters('穿成变态我怕，有人变', 85)
  }
]

function generateChapters(novelTitle, count) {
  const chapters = []
  for (let i = 1; i <= count; i++) {
    chapters.push({
      id: `${i}`,
      title: `第${i}章 ${getChapterTitle(i)}`,
      content: generateChapterContent(novelTitle, i)
    })
  }
  return chapters
}

function getChapterTitle(index) {
  const titles = [
    '穿越之初', '神秘老人', '初入宗门', '意外收获', '秘境探索',
    '宗门大比', '声名鹊起', '强敌环伺', '生死之战', '突破境界',
    '下山历练', '路见不平', '结识好友', '远古遗迹', '上古传承',
    '魔道现身', '正邪大战', '宗门危机', '力挽狂澜', '门主之位',
    '一统江湖', '飞升仙界', '仙界新丁', '仙门选拔', '崭露头角',
    '仙宝出世', '群雄逐鹿', '意外之喜', '仙缘奇遇', '上古秘闻',
    '天地大变', '浩劫降临', '拯救苍生', '时空穿梭', '回到过去',
    '改变命运', '终极对决', '新的开始'
  ]
  return titles[(index - 1) % titles.length]
}

function generateChapterContent(novelTitle, chapterIndex) {
  const paragraphs = []
  const paragraphCount = 15 + Math.floor(Math.random() * 10)

  for (let i = 0; i < paragraphCount; i++) {
    const sentenceCount = 3 + Math.floor(Math.random() * 5)
    const sentences = []

    for (let j = 0; j < sentenceCount; j++) {
      sentences.push(getRandomSentence())
    }

    paragraphs.push(sentences.join(''))
  }

  return paragraphs.join('\n\n')
}

function getRandomSentence() {
  const sentences = [
    '叶凡深吸一口气，压下心中的激动。',
    '远处，一道剑光划破天际，向着这边飞来。',
    '众人皆是面色一变，显然没有想到会发生这样的事情。',
    '老者微微一笑，眼中闪过一丝精光。',
    '这一刻，天地仿佛都安静了下来。',
    '没有人知道，接下来会发生什么。',
    '就在这时，一个身影从虚空中走了出来。',
    '所有的目光都集中在了他的身上。',
    '他缓缓开口，声音不大，却让每个人都听得清清楚楚。',
    '这个世界，从来都是弱肉强食。',
    '只有真正的强者，才能站在最高处。',
    '想到这里，他握紧了手中的长剑。',
    '无论前方有多少艰难险阻，他都不会退缩。',
    '这是他的道，也是他必须走的路。',
    '时间一点点流逝，天边渐渐泛起了鱼肚白。',
    '一夜无眠，他却没有丝毫倦意。',
    '经过这一晚的修炼，他能感觉到自己的修为又有了精进。',
    '果然，实战才是最好的修炼方式。',
    '他站起身来，目光望向远方的群山。',
    '那里，有更广阔的天地在等着他。'
  ]
  return sentences[Math.floor(Math.random() * sentences.length)]
}

// 获取推荐列表
function getRecommendList() {
  return mockNovels.slice(0, 4)
}

// 获取排行榜
function getRankList() {
  return [...mockNovels].sort((a, b) => b.rating - a.rating)
}

// 搜索小说
function searchNovels(keyword) {
  if (!keyword) return []
  return mockNovels.filter(novel =>
    novel.title.includes(keyword) ||
    novel.author.includes(keyword) ||
    novel.description.includes(keyword)
  )
}

// 根据ID获取小说详情
function getNovelById(id) {
  return mockNovels.find(novel => novel.id === id)
}

// 获取小说章节列表
function getChapterList(novelId) {
  const novel = getNovelById(novelId)
  return novel ? novel.chapters.map(c => ({ id: c.id, title: c.title })) : []
}

// 获取章节内容
function getChapterContent(novelId, chapterId) {
  const novel = getNovelById(novelId)
  if (!novel) return null
  return novel.chapters.find(chapter => chapter.id === chapterId)
}

module.exports = {
  mockNovels,
  getRecommendList,
  getRankList,
  searchNovels,
  getNovelById,
  getChapterList,
  getChapterContent
}
