<template>
  <div class="login-container relative w-full h-100vh overflow-hidden flex flex-col items-center">
    <div class="bubble bubble-1"></div>
    <div class="bubble bubble-2"></div>
    <div class="bubble bubble-3"></div>
    <div class="header-section mt-25vh flex flex-col items-center z-10">
      <div class="logo-wrapper w-160rpx h-160rpx bg-white rounded-50rpx shadow-lg flex items-center justify-center mb-40rpx transform rotate-3">
        <wd-icon name="edit-1" size="40px" color="#f9db61"></wd-icon>
      </div>
      <h1 class="text-56rpx font-bold text-[#5C4033] tracking-wider mb-20rpx">记账助手</h1>
      <p class="text-28rpx text-[#5C4033]/60 italic">把生活里的每一份确幸，都存起来 ✨</p>
    </div>

    <div
      class="action-card absolute bottom-120rpx w-85% px-60rpx py-80rpx rounded-[60rpx] backdrop-blur-md bg-white/70 shadow-xl flex flex-col items-center z-10"
      :style="{ marginBottom: safeBottom.bottom + 'px' }">
      <div class="w-full mb-40rpx">
        <p class="text-24rpx text-[#5C4033]/40 text-center mb-20rpx">首次登录将自动为您创建账户</p>

        <wd-button block size="large" custom-class="cute-login-btn" @click="login">
          <div class="flex items-center justify-center gap-10rpx">
            <wd-icon name="chat" size="18px"></wd-icon>
            <span>微信快速登录</span>
          </div>
        </wd-button>

        <div class="mt-30rpx flex justify-center">
          <div
            class="guest-login-btn flex items-center gap-10rpx text-[#5C4033]/60 text-26rpx py-10rpx px-30rpx rounded-full border border-[#5C4033]/10"
            @click="handleGuestLogin">
            <wd-icon name="user" size="14px"></wd-icon>
            <span>先逛逛看（游客登录）</span>
          </div>
        </div>
      </div>

      <div class="flex items-center gap-10rpx opacity-30 text-[20rpx] text-[#5C4033]">
        <div class="w-40rpx h-2rpx bg-[#5C4033]"></div>
        <span>SECURE & PRIVATE</span>
        <div class="w-40rpx h-2rpx bg-[#5C4033]"></div>
      </div>
    </div>

    <wd-message-box></wd-message-box>
    <wd-notify />
  </div>
</template>

<script lang="ts" setup>
import { useUserStore } from '@/store/useUser'
import { Api } from '@/utils/api'
import { getSafeBottom } from '@/utils/safeArea'
import { useRequest } from 'alova/client'
import { storeToRefs } from 'pinia'
import { onMounted, ref } from 'vue'
import { useMessage, useNotify } from 'wot-design-uni'

const { userInfos, currentGroup, guest } = storeToRefs(useUserStore())
const { showNotify } = useNotify()
const safeBottom = ref({ top: 0, bottom: 0 })
const message = useMessage()
const email = ref('')

const { send: wxLogin } = useRequest(Api.wxLogin, { immediate: false })
  .onSuccess((res: any) => {
    userInfos.value = res.data
    currentGroup.value = res.data.group.find((item: any) => item.main === true)
    guest.value = false
    uni.switchTab({ url: '/pages/bills/list' })
  })
  .onError(() => {
    showNotify({ type: 'warning', message: '登录失败，请稍后重试' })
  })

const login = async () => {
  // message
  //   .prompt({
  //     title: '欢迎回来',
  //     msg: '请输入您的常用邮箱',
  //     placeholder: 'example@email.com',
  //     inputValue: email.value,
  //     inputPattern: /.+@.+\..+/i,
  //     confirmButtonText: '开启记账',
  //   })
  //   .then(async (resp) => {
  //     // 这里的逻辑保持不变

  //   })
  //   .catch(() => {})

  const res: any = await Api.login()
  if (res.code) {
    wxLogin({ code: res.code })
  }
}

const handleGuestLogin = () => {
  message
    .confirm({
      title: '游客体验',
      msg: '游客模式下数据保存在当前设备，建议后续绑定邮箱以防数据丢失哦 ~',
      confirmButtonText: '我知道了',
    })
    .then(async () => {
      try {
        // 模拟或调用游客登录接口
        // 如果后端没有专门接口，可以传入一个特定的 guest 标识给登录接口
        guest.value = true // 设置为游客状态
        userInfos.value = {
          user: {
            _id: 'guest_' + Date.now(),
            name: '游客',
          },
        }
        uni.switchTab({ url: '/pages/bills/list' })
      } catch (e) {
        console.log('取消或失败')
      }
    })
}

onMounted(async () => {
  safeBottom.value = await getSafeBottom()
})
</script>

<style scoped lang="less">
.login-container {
  // 奶油渐变背景：秒开，不白屏
  background: linear-gradient(135deg, #fff9e5 0%, #fff0f0 100%);
  position: relative;
}

// 装饰气泡
.bubble {
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(255, 217, 87, 0.2), rgba(255, 255, 255, 0));
  z-index: 1;
}
.bubble-1 {
  width: 400rpx;
  height: 400rpx;
  top: -100rpx;
  right: -100rpx;
}
.bubble-2 {
  width: 300rpx;
  height: 300rpx;
  bottom: 20%;
  left: -100rpx;
  opacity: 0.5;
}
.bubble-3 {
  width: 150rpx;
  height: 150rpx;
  top: 30%;
  left: 10%;
  background: rgba(255, 255, 255, 0.4);
}

:deep(.main-btn) {
  background: #ffd957 !important;
  color: #5c4033 !important;
  border: none !important;
  font-weight: 600 !important;
  height: 110rpx !important;
  border-radius: 35rpx !important;
  box-shadow: 0 12rpx 0rpx #e6c24f !important; // 这种厚度的阴影很有“Q弹”感
  transition: all 0.1s;

  &:active {
    transform: translateY(4rpx);
    box-shadow: 0 4rpx 0rpx #e6c24f !important;
  }
}

.guest-btn:active {
  opacity: 0.6;
}

.logo-wrapper {
  animation: float 4s ease-in-out infinite;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0) rotate(3deg);
  }
  50% {
    transform: translateY(-20rpx) rotate(-2deg);
  }
}
</style>
