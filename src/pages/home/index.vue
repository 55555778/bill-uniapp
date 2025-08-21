<template>
  <div class="home p-30rpx bg-#f5f5f5 min-h-screen" :style="{ paddingBottom: safeAreaInsets.bottom + 'px' }">
    <wd-card title="痛苦账本" custom-class="exchange">
      <ul>
        <li>1.每一笔支出，都是生活的痕迹，用记录让它有迹可循。</li>
        <li>2.掌握收支流向，从写下第一笔账单开始。</li>
        <li>3.每天几分钟，让你的钱包更有数感。</li>
      </ul>
      <template #footer>
        <wd-button size="small" type="info" @click="goToPage('bills')">立即使用</wd-button>
      </template>
    </wd-card>
    <wd-card title="厨房大作战" custom-class="transparent">
      <ul>
        <li>1.小程序帮你点菜，感情不靠猜。</li>
        <li>2.不是不想做饭，是不知道吃啥。</li>
        <li>3.拒绝外卖，多吃绿叶菜。</li>
      </ul>

      <template #footer>
        <wd-button size="small" type="info" @click="goToPage('transparent')">立即使用</wd-button>
      </template>
    </wd-card>

    <wd-card title="收纳管理" custom-class="category">
      <ul>
        <li>1.只需简单几步，轻松收纳。</li>
        <li>2.厨房杂物、衣物配件，还是工具、数码产品，统统都能轻松录入！</li>
        <li>3.支持关键词搜索，想找什么立刻就能找到。</li>
      </ul>

      <template #footer>
        <wd-button size="small" type="info" @click="goToPage('category')">立即使用</wd-button>
      </template>
    </wd-card>

    <wd-card title="愿望清单" custom-class="wish">
      <ul>
        <li>1.收藏心动好物，记录每一个小小梦想。</li>
        <li>2.想要的东西太多？先放进愿望清单，慢慢实现它们吧！</li>
        <li>3.愿望清单，让心愿有迹可循。</li>
      </ul>
      <template #footer>
        <wd-button size="small" type="info" @click="goToPage('wish')">立即使用</wd-button>
      </template>
    </wd-card>
  </div>
</template>

<script setup lang="ts">
const { safeAreaInsets }: any = uni.getSystemInfoSync()
import { useBillsStore } from '@/store/useBills'
import { storeToRefs } from 'pinia'

const { activeTab } = storeToRefs(useBillsStore())
const goToPage = (url: string) => {
  activeTab.value = 0

  switch (url) {
    case 'category':
      uni.navigateTo({
        url: '/pages/category/home/home',
      })
      break
    case 'gold':
      uni.navigateTo({
        url: '/pages/gold/gold',
      })
      break
    case 'wish':
      uni.navigateTo({
        url: '/pages/wish/wish',
      })
    case 'transparent':
      uni.navigateTo({
        url: '/pages/transparent/index',
      })
    case 'bills':
      uni.navigateTo({
        url: '/pages/bills/bills',
      })
  }
}
</script>

<style scoped lang="scss">
:deep(.transparent) {
  background-image: linear-gradient(to top, #fddb92 0%, #d1fdff 100%);
}
:deep(.category) {
  background-image: linear-gradient(to top, #a8edea 0%, #fed6e3 100%);
}
:deep(.gold) {
  background-image: linear-gradient(to top, #a18cd1 0%, #fbc2eb 100%);
}
:deep(.wish) {
  background-image: linear-gradient(120deg, #e0c3fc 0%, #8ec5fc 100%);
}
:deep(.exchange) {
  background-image: linear-gradient(to top, #48c6ef 0%, #6f86d6 100%);
}
:deep(.present) {
  background-image: linear-gradient(to top, #cd9cf2 0%, #f6f3ff 100%);
}
</style>
