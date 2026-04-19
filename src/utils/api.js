import Taro from '@tarojs/taro'

// 开发环境使用本地 API，生产环境需要替换为实际域名
const BASE_URL = process.env.NODE_ENV === 'development'
  ? 'http://localhost:3000'
  : 'https://your-api-domain.com'

/**
 * 封装请求
 */
function request(url, options = {}) {
  return Taro.request({
    url: BASE_URL + url,
    method: options.method || 'GET',
    data: options.data || {},
    header: {
      'Content-Type': 'application/json',
      ...options.header
    }
  }).then(res => {
    if (res.statusCode === 200) {
      if (res.data.code === 0) {
        return res.data.data
      } else {
        Taro.showToast({
          title: res.data.message || '请求失败',
          icon: 'none'
        })
        return Promise.reject(res.data)
      }
    } else {
      Taro.showToast({
        title: '网络错误',
        icon: 'none'
      })
      return Promise.reject(res)
    }
  }).catch(err => {
    console.error('请求错误:', err)
    Taro.showToast({
      title: '网络连接失败',
      icon: 'none'
    })
    return Promise.reject(err)
  })
}

// 获取推荐列表
export function getRecommendList() {
  return request('/api/recommend')
}

// 获取排行榜
export function getRankList() {
  return request('/api/rank')
}

// 搜索小说
export function searchNovels(keyword) {
  return request(`/api/search?keyword=${encodeURIComponent(keyword)}`)
}

// 获取小说详情
export function getNovelById(id) {
  return request(`/api/novel/${id}`)
}

// 获取章节列表
export function getChapterList(novelId) {
  return request(`/api/novel/${novelId}/chapters`)
}

// 获取章节内容
export function getChapterContent(novelId, chapterId) {
  return request(`/api/novel/${novelId}/chapter/${chapterId}`)
}

export default {
  getRecommendList,
  getRankList,
  searchNovels,
  getNovelById,
  getChapterList,
  getChapterContent
}
