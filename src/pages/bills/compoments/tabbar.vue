<template>
  <div>
    <wd-tabbar v-model="activeTab" fixed bordered safeAreaInsetBottom placeholder @change="switchPage">
      <wd-tabbar-item title="明细">
        <template #icon> <IconDiv :name="activeTab === 0 ? 'tyq' : 'bm'" /> </template>
      </wd-tabbar-item>
      <wd-tabbar-item title="账单">
        <template #icon> <IconDiv :name="activeTab === 1 ? 'shm' : 'nnm'" /> </template>
      </wd-tabbar-item>
      <wd-tabbar-item title="我的">
        <template #icon> <IconDiv :name="activeTab === 2 ? 'kj' : 'hsq'" /> </template>
      </wd-tabbar-item>
    </wd-tabbar>
  </div>
</template>
<script lang="ts" setup>
import IconDiv from '@/components/Icon.vue'
import '@/static/icon/index.css'
import { useBillsStore } from '@/store/useBills'
import { storeToRefs } from 'pinia'
const { activeTab } = storeToRefs(useBillsStore())

const switchPage = ({ value }: { value: number }) => {
  // console.log('👊 ~ switchPage ~ value:', value)
  activeTab.value = value
  // console.log('👊 ~ switchPage ~ activeTab.value:', activeTab.value)
  switch (activeTab.value) {
    case 0:
      uni.switchTab({
        url: '/pages/bills/list',
      })
      break
    case 1:
      uni.switchTab({
        url: '/pages/bills/bills',
      })
      break
    case 2:
      uni.switchTab({
        url: '/pages/bills/user',
      })
      break
  }
}
</script>
<style scoped></style>
