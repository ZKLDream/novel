import { View, Text, ScrollView, Image } from '@tarojs/components'
import './mine.scss'

export default function Mine() {
  return (
    <View className='mine-page'>
      <ScrollView scrollY className='content'>
        {/* 用户信息 */}
        <View className='user-section'>
          <View className='user-info'>
            <Image className='user-avatar' src='https://picsum.photos/100/100?random=avatar' />
            <View className='user-detail'>
              <View className='user-name'>喜欢火把花的天阴老祖</View>
              <View className='user-stats'>
                <Text className='stat-item'>关注 0</Text>
                <Text className='stat-item'>粉丝 0</Text>
                <Text className='stat-item'>获赞 0</Text>
                <Text className='stat-item'>拯救书荒 0</Text>
              </View>
            </View>
            <Text className='arrow'>›</Text>
          </View>

          {/* 功能入口 */}
          <View className='menu-grid'>
            <View className='menu-item'>
              <View className='menu-icon store'>
                <Text>📥</Text>
                <View className='menu-badge'>减5元</View>
              </View>
              <Text className='menu-text'>商城</Text>
            </View>
            <View className='menu-item'>
              <View className='menu-icon'>
                <Text>🕐</Text>
              </View>
              <Text className='menu-text'>浏览历史</Text>
            </View>
            <View className='menu-item'>
              <View className='menu-icon'>
                <Text>💬</Text>
                <View className='menu-dot'></View>
              </View>
              <Text className='menu-text'>我的消息</Text>
            </View>
            <View className='menu-item'>
              <View className='menu-icon'>
                <Text>✍️</Text>
                <View className='menu-badge'>福利</View>
              </View>
              <Text className='menu-text'>成为作家</Text>
            </View>
            <View className='menu-item'>
              <View className='menu-icon'>
                <Text>✅</Text>
              </View>
              <Text className='menu-text'>我的预</Text>
            </View>
          </View>
        </View>

        {/* 追漫卡片 */}
        <View className='comic-card'>
          <View className='comic-info'>
            <Image className='comic-cover' src='https://picsum.photos/80/100?random=comic' />
            <View className='comic-detail'>
              <Text className='comic-title'>万载登神路</Text>
              <Text className='comic-progress'>看到第1集</Text>
            </View>
          </View>
          <View className='comic-btn'>
            <Text>继续追漫</Text>
            <Text>›</Text>
          </View>
        </View>

        {/* 金币余额 */}
        <View className='wallet-section'>
          <View className='wallet-left'>
            <Text className='wallet-label'>0 金币</Text>
            <Text className='wallet-amount'>1.94 余额(元)</Text>
          </View>
          <View className='wallet-right'>
            <Text className='wallet-btn'>微信提现</Text>
            <Text>›</Text>
          </View>
        </View>

        {/* 福利卡片 */}
        <View className='welfare-card'>
          <View className='welfare-left'>
            <View className='welfare-tag'>福利</View>
            <Text className='welfare-text'>领取爱心夜宵补贴</Text>
          </View>
          <View className='welfare-btn'>
            <Text>立即领取</Text>
          </View>
        </View>

        {/* 推荐列表 */}
        <View className='bottom-recommend'>
          <View className='rec-card short-novel'>
            <View className='rec-badge'>短篇</View>
            <View className='rec-content'>
              <Text className='rec-quote'>"</Text>
              <Text className='rec-text'>父母离婚，法庭上为了我的抚养权吵得不可开交。妈妈哭得梨花带雨："孩子跟我，我才是亲妈。"爸爸红着眼："我能给他更好的生活。"法官看向我："孩子…"</Text>
              <Text className='rec-tag'>#男生生活</Text>
            </View>
            <View className='rec-footer'>
              <Text className='rec-title'>爸妈离婚我选爸，我问冰箱里的哥哥呢？全…</Text>
            </View>
          </View>
          <View className='rec-card'>
            <Image className='rec-cover' src='https://picsum.photos/200/280?random=10' />
            <View className='rec-info'>
              <Text className='rec-rating'>9.3分</Text>
              <Text className='rec-title'>逃脱炮灰身份</Text>
              <Text className='rec-desc'>【双男主+诡异降临+半无限</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  )
}
