import { useState, useEffect } from 'react'
import { View, Text, Input, ScrollView, Image, Swiper, SwiperItem } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './index.scss'
import * as api from '../../utils/api'

export default function Index() {
  const [recommendList, setRecommendList] = useState([])
  const [rankList, setRankList] = useState([])
  const [searchKeyword, setSearchKeyword] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [showSearch, setShowSearch] = useState(false)
  const [loading, setLoading] = useState(true)
  const [useAppleStyle, setUseAppleStyle] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      const [recommend, rank] = await Promise.all([
        api.getRecommendList(),
        api.getRankList()
      ])
      setRecommendList(recommend || [])
      setRankList(rank || [])
    } catch (err) {
      console.error('加载数据失败:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (value) => {
    setSearchKeyword(value)
    if (value.trim()) {
      try {
        const results = await api.searchNovels(value)
        setSearchResults(results || [])
        setShowSearch(true)
      } catch (err) {
        console.error('搜索失败:', err)
      }
    } else {
      setShowSearch(false)
    }
  }

  const goToDetail = (id) => {
    Taro.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    })
  }

  const toggleStyle = () => {
    setUseAppleStyle(!useAppleStyle)
  }

  // Apple 风格卡片
  const AppleNovelCard = ({ novel }) => (
    <View className='novel-card' onClick={() => goToDetail(novel.id)}>
      <Image className='novel-cover' src={novel.cover} mode='aspectFill' />
      <View className='novel-info'>
        <Text className='novel-title'>{novel.title}</Text>
        <Text className='novel-author'>{novel.author}</Text>
        <Text className='novel-desc'>{novel.description.slice(0, 30)}...</Text>
        <View className='novel-meta'>
          <Text className='novel-category'>{novel.category}</Text>
          <Text className='novel-words'>{novel.wordCount}</Text>
        </View>
      </View>
    </View>
  )

  // Apple 风格推荐项
  const AppleRecommendItem = ({ novel }) => (
    <View className='recommend-item' onClick={() => goToDetail(novel.id)}>
      <Image className='recommend-cover' src={novel.cover} mode='aspectFill' />
      <Text className='recommend-title'>{novel.title}</Text>
      <Text className='recommend-author'>{novel.author}</Text>
    </View>
  )

  // Apple 风格排行项
  const AppleRankItem = ({ novel, index }) => (
    <View className='rank-item' onClick={() => goToDetail(novel.id)}>
      <View className={`rank-number rank-${index < 3 ? 'top' : 'normal'}`}>{index + 1}</View>
      <Image className='rank-cover' src={novel.cover} mode='aspectFill' />
      <View className='rank-info'>
        <Text className='rank-title'>{novel.title}</Text>
        <View className='rank-meta'>
          <Text className='rank-author'>{novel.author}</Text>
          <Text className='rank-rating'>{novel.rating}分</Text>
        </View>
      </View>
    </View>
  )

  // 原始风格卡片
  const OriginalNovelCard = ({ novel }) => (
    <View className='original-novel-card' onClick={() => goToDetail(novel.id)}>
      <Image className='original-novel-cover' src={novel.cover} mode='aspectFill' />
      <View className='original-novel-info'>
        <View className='original-novel-title'>{novel.title}</View>
        <View className='original-novel-author'>{novel.author}</View>
        <View className='original-novel-desc'>{novel.description.slice(0, 30)}...</View>
        <View className='original-novel-meta'>
          <Text className='original-novel-category'>{novel.category}</Text>
          <Text className='original-novel-words'>{novel.wordCount}</Text>
        </View>
      </View>
    </View>
  )

  // 原始风格推荐项
  const OriginalRecommendItem = ({ novel }) => (
    <View className='original-recommend-item' onClick={() => goToDetail(novel.id)}>
      <Image className='original-recommend-cover' src={novel.cover} mode='aspectFill' />
      <View className='original-recommend-title'>{novel.title}</View>
    </View>
  )

  // 原始风格排行项
  const OriginalRankItem = ({ novel, index }) => (
    <View className='original-rank-item' onClick={() => goToDetail(novel.id)}>
      <View className={`original-rank-number original-rank-${index < 3 ? 'top' : 'normal'}`}>{index + 1}</View>
      <Image className='original-rank-cover' src={novel.cover} mode='aspectFill' />
      <View className='original-rank-info'>
        <View className='original-rank-title'>{novel.title}</View>
        <View className='original-rank-meta'>
          <Text className='original-rank-author'>{novel.author}</Text>
          <Text className='original-rank-rating'>{novel.rating}分</Text>
        </View>
      </View>
    </View>
  )

  return (
    <View className={useAppleStyle ? 'apple-index-page' : 'original-index-page'}>
      {/* 切换按钮 */}
      <View className='style-toggle' onClick={toggleStyle}>
        <Text className='style-toggle-text'>
          {useAppleStyle ? '🎨 切换到经典风格' : '🍎 切换到 Apple 风格'}
        </Text>
      </View>

      {/* 搜索栏 */}
      <View className='search-bar'>
        <View className='search-box'>
          <Input
            className='search-input'
            placeholder='搜索小说、作者'
            value={searchKeyword}
            onInput={(e) => handleSearch(e.detail.value)}
          />
        </View>
        <View className='search-cate'>
          <Text>分类</Text>
        </View>
      </View>

      {/* 搜索结果 */}
      {showSearch && (
        <View className='search-results'>
          <ScrollView scrollY className='search-list'>
            {searchResults.length > 0 ? (
              searchResults.map((novel) => (
                useAppleStyle
                  ? <AppleNovelCard key={novel.id} novel={novel} />
                  : <OriginalNovelCard key={novel.id} novel={novel} />
              ))
            ) : (
              <View className='no-results'>
                <Text>未找到相关小说</Text>
              </View>
            )}
          </ScrollView>
        </View>
      )}

      {/* 正常内容 */}
      {!showSearch && (
        <ScrollView scrollY className='content-scroll'>
          {/* 顶部轮播 */}
          <View className='banner-section'>
            <Swiper
              className='banner-swiper'
              indicatorDots
              autoplay
              interval={3000}
              circular
            >
              {recommendList.slice(0, 3).map((novel) => (
                <SwiperItem key={novel.id}>
                  <View className='banner-item' onClick={() => goToDetail(novel.id)}>
                    <Image className='banner-image' src={novel.cover} mode='aspectFill' />
                    <View className='banner-info'>
                      <Text className='banner-title'>{novel.title}</Text>
                    </View>
                  </View>
                </SwiperItem>
              ))}
            </Swiper>
          </View>

          {/* 推荐榜 */}
          <View className='section'>
            <View className='section-header'>
              <Text className='section-title'>推荐榜</Text>
              <Text className='section-more'>完整榜单</Text>
            </View>
            <View className='recommend-grid'>
              {recommendList.map((novel, index) => (
                useAppleStyle
                  ? <AppleRecommendItem key={novel.id} novel={novel} />
                  : <OriginalRecommendItem key={novel.id} novel={novel} />
              ))}
            </View>
          </View>

          {/* 排行榜 */}
          <View className='section'>
            <View className='section-header'>
              <Text className='section-title'>巅峰榜</Text>
              <Text className='section-more'>完整榜单</Text>
            </View>
            <View className='rank-list'>
              {rankList.slice(0, 6).map((novel, index) => (
                useAppleStyle
                  ? <AppleRankItem key={novel.id} novel={novel} index={index} />
                  : <OriginalRankItem key={novel.id} novel={novel} index={index} />
              ))}
            </View>
          </View>

          {/* 更多推荐 */}
          <View className='section'>
            <View className='section-header'>
              <Text className='section-title'>更多推荐</Text>
            </View>
            <View className='novel-list'>
              {rankList.slice(4).map((novel) => (
                useAppleStyle
                  ? <AppleNovelCard key={novel.id} novel={novel} />
                  : <OriginalNovelCard key={novel.id} novel={novel} />
              ))}
            </View>
          </View>
        </ScrollView>
      )}
    </View>
  )
}
