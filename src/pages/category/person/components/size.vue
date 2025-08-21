<template>
  <div class="size p-30rpx bg-#f5f5f5 min-h-screen box-border flex flex-col gap-30rpx justify-between">
    <div class="box h300rpx bg-#fff rounded-16rpx p-30rpx">
      <Title name="存储空间" :gap="true"></Title>

      <div class="label text-30rpx">
        当前存储空间: <span class="text-40rpx ml-20rpx text-#0083ff">{{ value }}</span
        >/ <span class="text-28rpx">{{ max }}</span>
      </div>
      <wd-slider :max="max" v-model="value" disabled />
    </div>

    <view class="footer" :style="{ paddingBottom: safeAreaInsets.bottom + 'px' }">
      <wd-button type="primary" size="large" @click="handleSubmit" block>扩充存储</wd-button>
    </view>
  </div>
</template>

<script lang="ts" setup>
import Title from '@/components/title.vue'
import { ref } from 'vue'

const { safeAreaInsets }: any = uni.getSystemInfoSync()

const value = ref(10)
const max = ref(20)
const handleSubmit = () => {}
</script>
