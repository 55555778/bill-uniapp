<template>
  <div>
    <wd-tabbar v-model="props.currentPage" fixed bordered safeAreaInsetBottom placeholder @change="switchPage">
      <wd-tabbar-item title="菜单">
        <template #icon> <IconDiv :name="props.currentPage === 0 ? 'tyq' : 'bm'" /> </template>
      </wd-tabbar-item>
      <wd-tabbar-item title="订单">
        <template #icon> <IconDiv :name="props.currentPage === 1 ? 'shm' : 'nnm'" /> </template>
      </wd-tabbar-item>
      <wd-tabbar-item title="我的">
        <template #icon> <IconDiv :name="props.currentPage === 2 ? 'kj' : 'hsq'" /> </template>
      </wd-tabbar-item>
    </wd-tabbar>
  </div>
</template>
<script lang="ts" setup>
import IconDiv from '@/components/Icon.vue'
import '@/static/icon/index.css'
import { ref } from 'vue'
const props = defineProps({
  currentPage: Number,
})

const switchPage = ({ value }: { value: number }) => {
  console.log('👊 ~ switchPage ~ value:', value)
  switch (value) {
    case 0:
      uni.redirectTo({
        url: '/pages/transparent/index',
      })
      break
    case 1:
      uni.redirectTo({
        url: '/pages/transparent/order',
      })
      break
    case 2:
      uni.redirectTo({
        url: '/pages/transparent/self',
      })
      break
    default:
      break
  }
}
</script>
<style scoped></style>
