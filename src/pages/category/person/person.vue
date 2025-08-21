<template>
  <div class="person p-30rpx bg-#f5f5f5 min-h-screen box-border bg-gradient-to-t from-[#fff1eb] to-[#ace0f9] flex flex-col justify-around">
    <!-- 基础信息 -->
    <div class="basic-detail center justify-between items-center bg-#fff rounded-20rpx p-30rpx n-shadow" @click="toDetail">
      <div class="avatar center gap-x-20rpx">
        <wd-img :width="50" :height="50" round src="https://static.vynior.com/weipu/IMG/cloth.jpg" />
        <div class="userName text-40rpx font-bold">张三</div>
      </div>
      <wd-icon class-prefix="Tab" name="xiangzuo-2-2" size="20px"></wd-icon>
    </div>
    <!-- 统计模块 -->
    <div class="statistics w-full h260rpx n-shadow rounded-20rpx bg-#fff p30rpx box-border my-80rpx">
      <Title name="我的统计" :gap="true" />
      <div class="flex justify-around">
        <div class="item ccenter gap-y-10rpx">
          <div class="num">0<span class="text-20rpx">件</span></div>
          <div class="label text-26rpx">正常</div>
        </div>
        <div class="item ccenter gap-y-10rpx">
          <div class="num">0<span class="text-20rpx">件</span></div>
          <div class="label text-26rpx">已过期</div>
        </div>
        <div class="item ccenter gap-y-10rpx">
          <div class="num">0<span class="text-20rpx">件</span></div>
          <div class="label text-26rpx">已处理</div>
        </div>
        <div class="item ccenter gap-y-10rpx">
          <div class="num">0<span class="text-20rpx">件</span></div>
          <div class="label text-26rpx">总计</div>
        </div>
      </div>
    </div>

    <!-- 功能跳转 -->
    <div class="groupLink wh-full p-30rpx bg-#fff rounded-20rpx">
      <Title name="我的服务" :gap="true" />
      <wd-cell title="成员管理" is-link to="/pages/category/person/components/group" border>
        <template #icon>
          <wd-icon class-prefix="Tab" name="shouye-1" size="16px" custom-class="mr-10rpx!"></wd-icon>
        </template>
      </wd-cell>
      <wd-cell title="存储空间" is-link to="/pages/category/person/components/size" border>
        <template #icon>
          <wd-icon class-prefix="Tab" name="guidang" size="16px" custom-class="mr-10rpx!"></wd-icon>
        </template>
      </wd-cell>
      <wd-cell title="标签管理" is-link to="/pages/category/person/components/tags" border>
        <template #icon>
          <wd-icon class-prefix="Tab" name="fenlei" size="16px" custom-class="mr-10rpx!"></wd-icon>
        </template>
      </wd-cell>
      <wd-cell
        title="问题反馈"
        is-link
        border
        @click="message.alert({ title: '问题反馈', msg: '如果有任何问题或建议，请发送邮件至：268038625@qq.com，或者添加开发者微信：menghaoWechat' })">
        <template #icon>
          <wd-icon class-prefix="Tab" name="yiwen" size="16px" custom-class="mr-10rpx!"></wd-icon>
        </template>
      </wd-cell>
      <wd-cell is-link border custom-title-class="warning" @click="exitBut">
        <template #title>
          <div class="title text-#FF4500 text-blod">退出登录</div>
        </template>
        <template #icon>
          <wd-icon class-prefix="Tab" name="tuichu" size="16px" custom-class="mr-10rpx!" color="#FF4500"></wd-icon>
        </template>
      </wd-cell>
    </div>

    <!-- 版本号 -->
    <div class="footer mt-auto" :style="{ paddingBottom: safeAreaInsets.bottom + 'px' }">
      <wd-divider>V1.0.0</wd-divider>
    </div>

    <Tabbar :currentPage="2" />
    <wd-message-box></wd-message-box>
  </div>
</template>

<script lang="ts" setup>
import '@/static/icon/index.css'
import Title from '@/components/title.vue'
import Tabbar from '@/components/tabBar.vue'
import { useMessage } from 'wot-design-uni'
const message = useMessage()
const exitBut = () => {
  message
    .confirm({
      title: '提示',
      msg: '是否退出登录',
      confirmButtonText: '退出',
      cancelButtonText: '取消',
    })
    .then(() => {
      console.log('点击退出')
    })
    .catch(() => {
      console.log('点击取消')
    })
}
const { safeAreaInsets }: any = uni.getSystemInfoSync()

const toDetail = () => {
  uni.navigateTo({
    url: `/pages/category/person/components/detail`,
  })
}
</script>

<style lang="scss" scoped></style>
