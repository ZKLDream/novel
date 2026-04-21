import { useState, useEffect } from 'react'
import { View, Text, ScrollView, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './index.scss'

export default function AppleStyle() {
  const [featuredNovel, setFeaturedNovel] = useState(null)
  const [novels, setNovels] = useState([])

  const goBack = () => {
    Taro.navigateBack()
  }

  const goToBookstore = () => {
    Taro.switchTab({
      url: '/pages/index/index'
    })
  }

  useEffect(() => {
    // 模拟数据
    setFeaturedNovel({
      id: '1',
      title: '万载登神路',
      author: '九万里',
      cover: 'https://picsum.photos/600/800?random=apple1',
      description: '天地玄黄，宇宙洪荒。自太古以来，世间便有修仙者，夺天地之造化，侵日月之玄机，以求长生不死。',
      category: '玄幻',
      wordCount: '128万字',
      rating: 9.5
    })

    setNovels([
      {
        id: '2',
        title: '逃脱炮灰身份',
        author: '糖醋排骨',
        cover: 'https://picsum.photos/400/520?random=apple2',
        description: '一觉醒来，我发现自己穿进了一本小说里。',
        category: '穿越',
        rating: 9.3
      },
      {
        id: '3',
        title: '全球僵尸降临',
        author: '暗夜写手',
        cover: 'https://picsum.photos/400/520?random=apple3',
        description: '丧尸病毒突然爆发，全球陷入末世。',
        category: '科幻',
        rating: 9.2
      },
      {
        id: '4',
        title: '什么上吊绳？',
        author: '月白风清',
        cover: 'https://picsum.photos/400/520?random=apple4',
        description: '宗门大比上，小师妹拿出一根白绫。',
        category: '仙侠',
        rating: 9.4
      }
    ])
  }, [])

  const goToDetail = (id) => {
    Taro.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    })
  }

  return (
    <ScrollView scrollY className='apple-page'>
      {/* Quick Return Button */}
      <View className='quick-return'>
        <View className='quick-btn' onClick={goBack}>
          <Text className='quick-btn-text'>‹ 返回</Text>
        </View>
        <View className='quick-btn' onClick={goToBookstore}>
          <Text className='quick-btn-text'>书城</Text>
        </View>
      </View>

      {/* Hero Section - Black */}
      {featuredNovel && (
        <View className='hero-section'>
          <View className='hero-content'>
            <Text className='hero-tag'>精选推荐</Text>
            <Text className='hero-title'>{featuredNovel.title}</Text>
            <Text className='hero-subtitle'>{featuredNovel.author}</Text>
            <Text className='hero-description'>{featuredNovel.description}</Text>
            <View className='hero-ctas'>
              <View className='cta-pill cta-outline' onClick={() => goToDetail(featuredNovel.id)}>
                <Text className='cta-text'>了解更多</Text>
                <Text className='cta-chevron'>›</Text>
              </View>
              <View className='cta-button' onClick={() => goToDetail(featuredNovel.id)}>
                <Text className='cta-button-text'>立即阅读</Text>
              </View>
            </View>
          </View>
          <View className='hero-image-container'>
            <Image className='hero-image' src={featuredNovel.cover} mode='aspectFit' />
          </View>
        </View>
      )}

      {/* Featured Grid Section - Light */}
      <View className='grid-section'>
        <View className='section-header'>
          <Text className='section-title'>精选小说</Text>
          <View className='section-link' onClick={() => Taro.switchTab({ url: '/pages/index/index' })}>
            <Text className='section-link-text'>查看全部</Text>
            <Text className='section-link-chevron'>›</Text>
          </View>
        </View>
        <View className='novel-grid'>
          {novels.map((novel) => (
            <View key={novel.id} className='novel-card' onClick={() => goToDetail(novel.id)}>
              <View className='card-image-container'>
                <Image className='card-image' src={novel.cover} mode='aspectFill' />
              </View>
              <Text className='card-title'>{novel.title}</Text>
              <Text className='card-author'>{novel.author}</Text>
              <Text className='card-description'>{novel.description}</Text>
              <View className='card-links'>
                <View className='card-link'>
                  <Text className='card-link-text'>了解更多</Text>
                  <Text className='card-link-chevron'>›</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Feature Section - Black */}
      <View className='feature-section'>
        <View className='feature-content'>
          <Text className='feature-headline'>沉浸阅读体验</Text>
          <Text className='feature-subhead'>极致简约的设计，让内容成为主角</Text>
          <View className='feature-grid'>
            <View className='feature-item'>
              <Text className='feature-icon'>📚</Text>
              <Text className='feature-title'>海量书库</Text>
              <Text className='feature-desc'>60,000+ 本经典作品，随时畅读</Text>
            </View>
            <View className='feature-item'>
              <Text className='feature-icon'>🌙</Text>
              <Text className='feature-title'>夜间模式</Text>
              <Text className='feature-desc'>智能调光，舒适阅读每一刻</Text>
            </View>
            <View className='feature-item'>
              <Text className='feature-icon'>☁️</Text>
              <Text className='feature-title'>云端同步</Text>
              <Text className='feature-desc'>阅读进度多端同步</Text>
            </View>
          </View>
        </View>
      </View>

      {/* CTA Section - Light */}
      <View className='cta-section'>
        <View className='cta-content'>
          <Text className='cta-section-title'>开始你的阅读之旅</Text>
          <Text className='cta-section-subtitle'>百万书迷的共同选择</Text>
          <View className='cta-section-button'>
            <Text className='cta-section-button-text'>立即下载</Text>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View className='footer'>
        <View className='footer-content'>
          <Text className='footer-logo'>Novel</Text>
          <Text className='footer-copyright'>© 2024 Novel Inc. 保留所有权利。</Text>
        </View>
      </View>
    </ScrollView>
  )
}
