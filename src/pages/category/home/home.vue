<template>
  <div class="home p-30rpx bg-#f5f5f5 min-h-screen box-border bg-gradient-to-t from-[#93a5cf] to-[#e4efe9]">
    <view class="grid grid-cols-2 gap-20rpx mb-100rpx">
      <div
        v-for="(item, index) in themeList"
        :key="index"
        class="bg-white rounded-16rpx p-20rpx flex flex-col items-center shadow-sm"
        @click="toTheme(item.name)">
        <image :style="{ width: '180rpx', height: '180rpx' }" class="mb-12rpx" :src="item.image" />
        <view class="text-26rpx text-#333 text-center">{{ item.name }}</view>
      </div>
    </view>
    <Tabbar :currentPage="0" />
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import '@/static/icon/index.css'
import Tabbar from '@/components/tabBar.vue'
import { themeList } from '@/utils'

const toTheme = (name: string) => {
  uni.navigateTo({
    url: `/pages/category/list/list?name=${name}`,
  })
}
</script>

<style></style>
<!-- background-image: linear-gradient(to right, #74ebd5 0%, #9face6 100%); -->
