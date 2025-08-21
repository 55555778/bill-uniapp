<template>
  <div class="p-30rpx bg-#f5f5f5 min-h-screen box-border bg-gradient-to-t from-[#e7f0fd] to-[#accbee]">
    <!-- 搜索框 -->
    <div class="flex items-center bg-white rounded-full p-15rpx mb-30rpx shadow-sm">
      <wd-icon class-prefix="home" name="search" size="20" class="ml-15rpx mr-10rpx" />
      <input class="flex-1 text-30rpx" placeholder="请输入标签或者名称搜索" v-model="searchKey" confirm-type="search" @confirm="searchConfirm" />
      <div class="ml-10rpx py-10rpx px-20rpx bg-#0083ff rounded-full text-white text-24rpx" @click="searchConfirm">搜索</div>
    </div>

    <!-- 历史搜索 -->
    <div v-if="!showResult && historyList.length > 0" class="bg-white rounded-16rpx p-20rpx mb-30rpx">
      <div class="flex justify-between items-center mb-20rpx">
        <div class="text-32rpx font-bold">历史搜索</div>
        <div @click="clearHistory" class="text-26rpx text-#999">
          <wd-icon class-prefix="home" name="select" size="16" />
          清空
        </div>
      </div>
      <div class="flex flex-wrap">
        <div
          v-for="(item, index) in historyList"
          :key="index"
          class="mr-15rpx mb-15rpx py-8rpx px-20rpx bg-#f5f5f5 rounded-full text-26rpx"
          @click="searchItem(item)">
          {{ item }}
        </div>
      </div>
    </div>

    <!-- 搜索结果 -->
    <div v-if="showResult" class="bg-white rounded-16rpx p-20rpx">
      <div class="text-32rpx font-bold mb-20rpx">搜索结果</div>
      <div v-if="resultList.length > 0">
        <div v-for="(item, index) in resultList" :key="index" class="flex items-center p-20rpx border-b border-#eee">
          <image :src="item.image" class="w-100rpx h-100rpx mr-20rpx" />
          <div class="flex-1">
            <div class="text-30rpx font-bold mb-10rpx">{{ item.name }}</div>
            <div class="text-26rpx text-#666">{{ item.description }}</div>
          </div>
        </div>
      </div>
      <div v-else class="flex flex-col items-center py-50rpx">
        <wd-icon class-prefix="home" name="search" size="50" color="#ccc" />
        <div class="mt-20rpx text-28rpx text-#999">暂无搜索结果</div>
      </div>
    </div>

    <!-- 我的物品统计 -->
    <!-- 统计模块 -->
    <div class="statistics w-full h-full n-shadow rounded-20rpx bg-#fff py-30rpx box-border my-80rpx">
      <div class="title px-30rpx">
        <Title name="分类统计" :gap="true"></Title>
      </div>
      <wd-grid :column="3">
        <wd-grid-item v-for="(item, index) in themeList" :key="index" use-slot>
          <template #default>
            <div class="item ccenter gap-y-10rpx">
              <div class="num">0<span class="text-20rpx">件</span></div>
              <div class="label text-26rpx">{{ item.name }}</div>
            </div>
          </template>
        </wd-grid-item>
      </wd-grid>
    </div>
  </div>

  <Tabbar :currentPage="1" />
</template>

<script lang="ts" setup>
import '@/static/icon/index.css'
import Tabbar from '@/components/tabBar.vue'
import Title from '@/components/title.vue'
import { ref, onMounted } from 'vue'
import { themeList } from '@/utils'

// 搜索关键词
const searchKey = ref('')
// 是否显示搜索结果
const showResult = ref(false)
// 历史搜索
const historyList = ref<string[]>([])
// 搜索结果
const resultList = ref<any[]>([])

// 确认搜索
const searchConfirm = () => {
  if (!searchKey.value.trim()) return

  // 添加到历史记录
  if (!historyList.value.includes(searchKey.value)) {
    historyList.value.unshift(searchKey.value)
    // 只保留10条历史记录
    if (historyList.value.length > 10) {
      historyList.value = historyList.value.slice(0, 10)
    }
    // 存储到本地
    uni.setStorageSync('searchHistory', historyList.value)
  }

  // 模拟搜索结果
  mockSearch()
}

// 点击历史记录搜索
const searchItem = (item: string) => {
  searchKey.value = item
  searchConfirm()
}

// 清空历史记录
const clearHistory = () => {
  historyList.value = []
  uni.removeStorageSync('searchHistory')
}

// 模拟搜索
const mockSearch = () => {
  showResult.value = true
  // 模拟加载
  resultList.value = []

  setTimeout(() => {
    // 模拟搜索结果
    resultList.value = [
      {
        name: '搜索结果1',
        description: '这是搜索结果的描述文字',
        image: 'https://static.vynior.com/weipu/IMG/clothing.png',
      },
      {
        name: '搜索结果2',
        description: '这是搜索结果的描述文字',
        image: 'https://static.vynior.com/weipu/IMG/clothing.png',
      },
    ]
  }, 500)
}

onMounted(() => {
  console.log(themeList.value)

  // 获取历史记录
  const history = uni.getStorageSync('searchHistory')
  if (history) {
    historyList.value = history
  }
})
</script>

<script lang="ts">
export default {
  name: 'Search',
}
</script>

<style scoped></style>
