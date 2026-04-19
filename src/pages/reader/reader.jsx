import { useState, useEffect } from 'react'
import { View, Text, ScrollView, TouchableOpacity } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import './reader.scss'
import * as api from '../../utils/api'

export default function Reader() {
  const router = useRouter()
  const [novel, setNovel] = useState(null)
  const [chapter, setChapter] = useState(null)
  const [chapterIndex, setChapterIndex] = useState(0)
  const [showMenu, setShowMenu] = useState(false)
  const [loading, setLoading] = useState(true)
  const [chapters, setChapters] = useState([])

  useEffect(() => {
    const { novelId, chapterId } = router.params
    if (novelId && chapterId) {
      loadNovelAndChapter(novelId, chapterId)
    }
  }, [router.params])

  const loadNovelAndChapter = async (novelId, chapterId) => {
    try {
      setLoading(true)
      const novelData = await api.getNovelById(novelId)
      setNovel(novelData)
      setChapters(novelData.chapters || [])

      const chapterData = await api.getChapterContent(novelId, chapterId)
      setChapter(chapterData)

      if (novelData && novelData.chapters) {
        const index = novelData.chapters.findIndex(c => c.id === chapterId)
        setChapterIndex(index >= 0 ? index : 0)
      }
    } catch (err) {
      console.error('加载章节失败:', err)
    } finally {
      setLoading(false)
    }
  }

  const toggleMenu = () => {
    setShowMenu(!showMenu)
  }

  const goBack = () => {
    Taro.navigateBack()
  }

  const prevChapter = async () => {
    if (chapterIndex > 0 && novel) {
      const newIndex = chapterIndex - 1
      const newChapterId = chapters[newIndex]?.id
      if (newChapterId) {
        try {
          setLoading(true)
          const newChapter = await api.getChapterContent(novel.id, newChapterId)
          setChapter(newChapter)
          setChapterIndex(newIndex)
        } catch (err) {
          console.error('加载上一章失败:', err)
        } finally {
          setLoading(false)
        }
      }
    }
  }

  const nextChapter = async () => {
    if (chapters.length > 0 && chapterIndex < chapters.length - 1) {
      const newIndex = chapterIndex + 1
      const newChapterId = chapters[newIndex]?.id
      if (newChapterId) {
        try {
          setLoading(true)
          const newChapter = await api.getChapterContent(novel.id, newChapterId)
          setChapter(newChapter)
          setChapterIndex(newIndex)
        } catch (err) {
          console.error('加载下一章失败:', err)
        } finally {
          setLoading(false)
        }
      }
    }
  }

  if (loading || !novel || !chapter) {
    return (
      <View className='reader-page'>
        <View className='loading'>
          <Text>加载中...</Text>
        </View>
      </View>
    )
  }

  const paragraphs = chapter.content.split('\n\n')

  return (
    <View className='reader-page' onClick={toggleMenu}>
      {/* 顶部菜单 */}
      {showMenu && (
        <View className='top-menu'>
          <View className='menu-back' onClick={goBack} stopPropagation>
            <Text>‹</Text>
          </View>
          <Text className='menu-title'>{novel.title}</Text>
          <View className='menu-btns'>
            <View className='menu-btn'>
              <Text>☀️</Text>
            </View>
            <View className='menu-btn'>
              <Text>☰</Text>
            </View>
          </View>
        </View>
      )}

      {/* 内容区域 */}
      <ScrollView scrollY className='content-area' onClick={(e) => e.stopPropagation()}>
        <View className='reader-content'>
          <Text className='chapter-title'>{chapter.title}</Text>
          {paragraphs.map((para, index) => (
            <Text key={index} className='paragraph'>{para}</Text>
          ))}
        </View>

        {/* 上下章导航 */}
        <View className='chapter-nav'>
          <View
            className={`nav-btn ${chapterIndex === 0 ? 'disabled' : ''}`}
            onClick={prevChapter}
          >
            <Text>上一章</Text>
          </View>
          <View
            className={`nav-btn ${chapterIndex >= novel.chapters.length - 1 ? 'disabled' : ''}`}
            onClick={nextChapter}
          >
            <Text>下一章</Text>
          </View>
        </View>
      </ScrollView>

      {/* 底部菜单 */}
      {showMenu && (
        <View className='bottom-menu'>
          <View className='bottom-menu-inner'>
            <View className='bottom-btn' onClick={prevChapter}>
              <Text>上一章</Text>
            </View>
            <View className='bottom-btn catalog-btn'>
              <Text>目录</Text>
            </View>
            <View className='bottom-btn' onClick={nextChapter}>
              <Text>下一章</Text>
            </View>
          </View>
        </View>
      )}
    </View>
  )
}
