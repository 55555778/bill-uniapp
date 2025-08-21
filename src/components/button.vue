<template>
  <div
    class="bg-#FFFF00 text-black border-1rpx border-solid border-black p-30rpx center text-28rpx font-bold button rounded-16rpx"
    :class="{ [width]: true, [height]: true }">
    {{ name }}
  </div>
</template>

<script lang="ts" setup>
import { h } from 'vue'

const props = defineProps({
  name: String,
  width: {
    type: String,
    default: 'w200rpx',
  },
  height: {
    type: String,
    default: 'h100rpx',
  },
})
</script>

<style scoped lang="scss">
.button {
  box-shadow: rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px;
}
</style>
