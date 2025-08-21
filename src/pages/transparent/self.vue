<template>
  <div class="index">Selft</div>
  <IconDiv name="meat" />

  <TabBar :currentPage="2" />
</template>

<script lang="ts" setup>
import IconDiv from '@/components/Icon.vue'
import TabBar from './compoments/tabbar.vue'
import '@/static/icon/index.css'
import { ref } from 'vue'
</script>

<style scoped lang="scss"></style>
