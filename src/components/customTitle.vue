<!-- components/CustomNavbar.vue -->
<template>
  <view :style="{ paddingTop: statusBarHeight + 'px', backgroundColor }" class="navbar">
    <view class="nav-content">
      <text class="title">{{ title }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'

const props = defineProps({
  title: String,
  backgroundColor: {
    type: String,
    default: '#ffffff',
  },
  showBack: {
    type: Boolean,
    default: true,
  },
})

const statusBarHeight = ref(20)
const navBarHeight = ref(64) // 默认 = 44 + 20

onMounted(() => {
  uni.getSystemInfo({
    success(res) {
      console.log('👊 ~ success ~ res:', res)
      statusBarHeight.value = res.statusBarHeight || 20
      navBarHeight.value = (res.statusBarHeight || 20) + 44
    },
  })
})

const goBack = () => {
  uni.navigateBack()
}
</script>

<style scoped>
.navbar {
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
}
.nav-content {
  height: 44px;
  display: flex;
  align-items: center;
  padding: 0 16rpx;
}
.title {
  font-size: 32rpx;
  font-weight: bold;
  margin: 0 auto;
}
.back-btn {
  width: 48rpx;
  height: 48rpx;
}
</style>
