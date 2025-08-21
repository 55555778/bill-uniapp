<script setup lang="ts">
import { onHide, onLaunch, onShow } from '@dcloudio/uni-app'

// 上次检查时间
let lastCheckTime = 0
// 检查间隔（毫秒）= 10 分钟
const CHECK_INTERVAL = 10 * 60 * 1000

// 封装更新检测逻辑
const checkUpdate = () => {
  const now = Date.now()

  // 如果在间隔时间内，就不重复检测
  if (now - lastCheckTime < CHECK_INTERVAL) {
    console.log('⏳ 距离上次检查不足 10 分钟，跳过本次检测')
    return
  }

  lastCheckTime = now // 更新最后检测时间

  if (!wx.canIUse('getUpdateManager')) {
    console.log('⚠️ 当前基础库不支持 getUpdateManager')
    return
  }

  const updateManager = wx.getUpdateManager()

  updateManager.onCheckForUpdate((res) => {
    console.log('🟡 是否检测到新版本：', res.hasUpdate)

    if (res.hasUpdate) {
      updateManager.onUpdateReady(() => {
        console.log('✅ 新版本下载完成')

        wx.showModal({
          title: '更新提示',
          content: '新版本已准备好，是否立即更新？',
          success: (modalRes) => {
            if (modalRes.confirm) {
              updateManager.applyUpdate()
            }
          },
        })
      })

      updateManager.onUpdateFailed(() => {
        console.log('❌ 新版本下载失败')

        wx.showModal({
          title: '更新失败',
          content: '新版本下载失败，请删除小程序后重新搜索进入。',
        })
      })
    }
  })
}

onLaunch(() => {
  console.log('🚀 App Launch')
  checkUpdate()
})
onShow(() => {
  console.log('👀 App Show')
  checkUpdate()
})
onHide(() => {
  console.log('App Hide')
})
</script>
<style lang="scss">
page {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
</style>
