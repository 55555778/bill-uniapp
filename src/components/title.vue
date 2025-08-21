<template>
  <div class="center justify-start" :class="gap ? 'mb-30rpx' : ''">
    <div class="w8rpx h30rpx rounded-16rpx bg-#0083ff"></div>
    <div class="ml-10rpx font-bold">{{ name }}</div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  name: String,
  gap: {
    type: Boolean,
    default: false,
  },
})
</script>
<script lang="ts">
export default {
  name: 'Title',
}
</script>
