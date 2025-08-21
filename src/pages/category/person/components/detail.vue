<template>
  <div class="p-30rpx bg-#f5f5f5 min-h-screen box-border flex flex-col gap-30rpx justify-start">
    <div class="p-30rpx bg-#fff rounded-16rpx h300rpx ccenter gap-30rpx">
      <div class="avatar w150rpx h150rpx rounded-full bg-#0083ff center shrink-0">头像</div>
      <div class="name font-bold text-35rpx">张三</div>

      <div class="button flex items-center justify-center gap-30rpx">
        <wd-button size="medium" type="info" custom-class="custom-shadow">更改头像</wd-button>
        <wd-button size="medium" type="info" custom-class="custom-shadow">更改名称</wd-button>
      </div>
    </div>

    <!-- 提示 -->
    <div class="p-30rpx bg-#fff rounded-16rpx h200rpx flex flex-col items-start justify-start gap-30rpx">
      <div class="title">
        <Title name="提示" />
      </div>
      <div class="content">1.这里是提示信息</div>
      <div class="content">2.这里是提示信息</div>
    </div>

    <!-- <myButton name="测试"></myButton> -->
  </div>
</template>
<script lang="ts" setup>
import Title from '@/components/title.vue'
import myButton from '@/components/button.vue'
</script>

<style lang="scss"></style>
