export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/bookshelf/bookshelf',
    'pages/mine/mine',
    'pages/detail/detail',
    'pages/reader/reader',
    'pages/apple-style/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#141414',
    navigationBarTitleText: '小说',
    navigationBarTextStyle: 'white',
    backgroundColor: '#141414'
  },
  tabBar: {
    color: '#8a8a8a',
    selectedColor: '#ff6b35',
    backgroundColor: '#1a1a1a',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/index/index',
        text: '书城'
      },
      {
        pagePath: 'pages/bookshelf/bookshelf',
        text: '书架'
      },
      {
        pagePath: 'pages/mine/mine',
        text: '我的'
      }
    ]
  }
})
