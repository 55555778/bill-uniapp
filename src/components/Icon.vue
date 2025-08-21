<template>
  <image class="icon" :src="iconSrc" mode="widthFix" />
</template>
<script lang="ts" setup>
import { ref, computed } from 'vue'
const props = defineProps({
  name: String,
})

const iconSrc = computed(() => `../static/svg/${props.name}.svg`)
</script>

<style scoped>
.icon {
  width: 40rpx;
  height: 40rpx;
}
</style>
