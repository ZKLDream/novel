import { useState, useEffect } from 'react'
import { View, Text, ScrollView, Image, Button } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import './detail.scss'
import * as api from '../../utils/api'

export default function Detail() {
  const router = useRouter()
  const [novel, setNovel] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const { id } = router.params
    if (id) {
      loadNovelDetail(id)
    }
  }, [router.params])

  const loadNovelDetail = async (id) => {
    try {
      setLoading(true)
      const data = await api.getNovelById(id)
      setNovel(data)
    } catch (err) {
      console.error('加载小说详情失败:', err)
    } finally {
      setLoading(false)
    }
  }

  const goToReader = (chapterId) => {
    Taro.navigateTo({
      url: `/pages/reader/reader?novelId=${novel.id}&chapterId=${chapterId}`
    })
  }

  const startRead = () => {
    if (novel && novel.chapters.length > 0) {
      goToReader(novel.chapters[0].id)
    }
  }

  if (!novel) {
    return (
      <View className='detail-page'>
        <View className='loading'>
          <Text>加载中...</Text>
        </View>
      </View>
    )
  }

  return (
    <View className='detail-page'>
      {/* 顶部信息 */}
      <View className='header-section'>
        <Image className='novel-cover' src={novel.cover} mode='aspectFill' />
        <View className='novel-info'>
          <Text className='novel-title'>{novel.title}</Text>
          <Text className='novel-author'>{novel.author}</Text>
          <View className='novel-tags'>
            <Text className='tag'>{novel.category}</Text>
            <Text className='tag'>{novel.status}</Text>
            <Text className='tag'>{novel.wordCount}</Text>
          </View>
          <View className='novel-rating'>
            <Text className='rating-score'>{novel.rating}</Text>
            <Text className='rating-text'>分</Text>
          </View>
        </View>
      </View>

      {/* 简介 */}
      <View className='desc-section'>
        <Text className='desc-text'>{novel.description}</Text>
      </View>

      {/* 操作按钮 */}
      <View className='action-section'>
        <View className='action-btn add-btn'>
          <Text>➕ 加入书架</Text>
        </View>
        <View className='action-btn read-btn' onClick={startRead}>
          <Text>开始阅读</Text>
        </View>
      </View>

      {/* 最新章节 */}
      <View className='latest-section' onClick={() => goToReader(novel.chapters[novel.chapters.length - 1]?.id)}>
        <View className='latest-left'>
          <Text className='latest-label'>最新章节</Text>
          <Text className='latest-title'>{novel.lastChapter}</Text>
        </View>
        <Text className='arrow'>›</Text>
      </View>

      {/* 目录预览 */}
      <View className='catalog-section'>
        <View className='catalog-header'>
          <Text className='catalog-title'>目录</Text>
          <Text className='catalog-count'>共{novel.chapters.length}章</Text>
        </View>
        <ScrollView scrollY className='catalog-list'>
          {novel.chapters.slice(0, 10).map((chapter) => (
            <View key={chapter.id} className='chapter-item' onClick={() => goToReader(chapter.id)}>
              <Text className='chapter-title'>{chapter.title}</Text>
            </View>
          ))}
          {novel.chapters.length > 10 && (
            <View className='more-chapters'>
              <Text>查看全部{novel.chapters.length}章 ›</Text>
            </View>
          )}
        </ScrollView>
      </View>
    </View>
  )
}
