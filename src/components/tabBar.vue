<template>
  <view class="tabbar">
    <view class="center" v-for="(item, index) in tabbarList" :key="index" @click="changeTabbar(item)">
      <wd-icon class-prefix="Tab" :name="item.iconPath" size="20" :color="props.currentPage === index ? '#0083ff' : ''" />
    </view>
  </view>
  <!-- <wd-message-box /> -->
</template>

<script setup lang="ts">
import '@/static/icon/index.css'
import { onMounted, ref, defineProps } from 'vue'
// import { useMessage } from 'wot-design-uni'
const props = defineProps({
  currentPage: Number,
})
console.log('👊 ~ currentPage:', props.currentPage)
// const message = useMessage()
const tabbarList = ref<{ text: string; pagePath: string; iconPath: string }[]>([
  {
    text: '首页',
    pagePath: '/pages/category/home/home',
    iconPath: 'home',
  },
  {
    text: '搜索',
    pagePath: '/pages/category/search/search',
    iconPath: 'search',
  },
  {
    text: '个人中心',
    pagePath: '/pages/category/person/person',
    iconPath: 'person',
  },
])
const tartgetIcon = ref<string>('home')
const changeTabbar = (item: any) => {
  tartgetIcon.value = item.iconPath
  uni.redirectTo({
    url: item.pagePath,
  })
}
</script>

<script lang="ts">
export default {
  name: 'Tabbar',
}
</script>

<style lang="scss" scoped>
.tabbar {
  position: fixed;
  left: 0;
  bottom: 0;
  display: flex;
  justify-content: space-around;
  width: 100%;
  height: 100rpx;
  box-sizing: border-box;
  padding: 15rpx 0rpx 55rpx 0rpx;
  background-color: #f8f8f8;
  border-top: #cfcfcf 1px solid;
  background-size: 100% 100%;
  box-shadow: rgba(17, 17, 26, 0.05) 0px 1px 0px, rgba(17, 17, 26, 0.1) 0px 0px 8px;
  border: none;
  .tabbar-item {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
}
</style>
