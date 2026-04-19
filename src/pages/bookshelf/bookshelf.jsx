import { useState, useEffect } from 'react'
import { View, Text, ScrollView, Image, Tabs, TabPanel } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './bookshelf.scss'
import * as api from '../../utils/api'

export default function Bookshelf() {
  const [bookshelf, setBookshelf] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadBookshelf()
  }, [])

  const loadBookshelf = async () => {
    try {
      setLoading(true)
      // 模拟书架数据
      const savedBooks = ['1', '2', '3']
      const books = []
      for (const id of savedBooks) {
        try {
          const novel = await api.getNovelById(id)
          if (novel) books.push(novel)
        } catch (e) {
          console.error(`加载小说 ${id} 失败:`, e)
        }
      }
      setBookshelf(books)
    } catch (err) {
      console.error('加载书架失败:', err)
    } finally {
      setLoading(false)
    }
  }

  const goToDetail = (id) => {
    Taro.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    })
  }

  const goToReader = (novel) => {
    Taro.navigateTo({
      url: `/pages/reader/reader?novelId=${novel.id}&chapterId=${novel.chapters[0]?.id}`
    })
  }

  const ShelfItem = ({ novel }) => (
    <View className='shelf-item'>
      <View className='shelf-item-left' onClick={() => goToDetail(novel.id)}>
        <Image className='shelf-cover' src={novel.cover} mode='aspectFill' />
        <View className='shelf-info'>
          <View className='shelf-title'>{novel.title}</View>
          <View className='shelf-progress'>1章/{novel.chapters.length}章</View>
        </View>
      </View>
      <View className='shelf-btn' onClick={() => goToReader(novel)}>
        <Text>继续阅读</Text>
      </View>
    </View>
  )

  return (
    <View className='bookshelf-page'>
      {/* 顶部导航 */}
      <View className='header'>
        <Text className='header-title'>书架</Text>
        <View className='header-tabs'>
          <Text className='tab-item active'>列表</Text>
          <Text className='tab-item'>筛选</Text>
          <Text className='tab-item'>编辑</Text>
        </View>
      </View>

      <ScrollView scrollY className='content'>
        {/* 听书打卡 */}
        <View className='checkin-card'>
          <View className='checkin-left'>
            <Text className='checkin-icon'>🌕</Text>
            <Text className='checkin-text'>今日听读0分钟 | 打卡</Text>
          </View>
          <Text className='checkin-arrow'>›</Text>
        </View>

        {/* 书架列表 */}
        {bookshelf.length > 0 ? (
          <View className='bookshelf-list'>
            {bookshelf.map((novel) => (
              <ShelfItem key={novel.id} novel={novel} />
            ))}
          </View>
        ) : (
          <View className='empty-shelf'>
            <Text className='empty-text'>书架空空如也</Text>
            <Text className='empty-hint'>快去书城选几本小说吧</Text>
          </View>
        )}

        {/* 推荐 */}
        {bookshelf.length > 0 && (
          <View className='recommend-section'>
            <View className='section-divider'>
              <Text className='divider-text'>为你推荐</Text>
            </View>
            <View className='recommend-grid'>
              {bookshelf.slice(0, 2).map((novel) => (
                <View key={novel.id} className='recommend-card' onClick={() => goToDetail(novel.id)}>
                  <Image className='recommend-cover' src={novel.cover} mode='aspectFill' />
                  <View className='recommend-info'>
                    <View className='recommend-title'>{novel.title}</View>
                    <View className='recommend-desc'>{novel.description.slice(0, 30)}...</View>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  )
}
