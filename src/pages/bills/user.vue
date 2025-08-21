<template>
  <div>
    <div class="list h-100vh flex flex-col items-center w-full bg-#f6f7f8 box-border overflow-hidden" :style="{ paddingTop: topHeight + 44 + 'px' }">
      <customTitle backgroundColor="#f9db61" title="" />
      <div class="header w-full h-260rpx bg-#f9db61 mb-20rpx pl-40rpx">
        <div class="avatar flex items-center mb-20rpx gap-20rpx">
          <div class="image w-100rpx h-100rpx">
            <wd-img :width="50" :height="50" round src="https://static.vynior.com/selection/karsten-winegeart-Of9QEv9qxsw-unsplash.jpg" />
          </div>
          <div class="name max-w-300rpx truncate">{{ userInfos?.user?.name }}</div>
        </div>

        <div class="f-c-c justify-around">
          <div class="item f-c-c flex-col">
            <div class="num font-medium text-16px max-w-200rpx truncate">{{ currentGroup?.name }}</div>
            <div class="title text-14px">当前账本</div>
          </div>
          <div class="item f-c-c flex-col">
            <div class="num font-medium text-18px">{{ dayjs().diff(dayjs(userDetail?.userInfo?.createdAt || 0), 'day') }}</div>
            <div class="title text-14px">总记账天数</div>
          </div>
          <div class="item f-c-c flex-col">
            <div class="num font-medium text-18px">{{ userDetail?.list }}</div>
            <div class="title text-14px">总记账笔数</div>
          </div>
        </div>
      </div>

      <scroll-view class="flex-1 overflow-auto" scroll-y>
        <wd-cell-group border>
          <wd-select-picker
            v-model="activeGroup"
            use-default-slot
            :columns="actions"
            type="radio"
            @confirm="handleChange"
            @open="switchGroupShow = true"
            @close="switchGroupShow = false">
            <wd-cell title-width="200px" is-link @click="switchGroupShow = true">
              <template #title>
                <div class="f-c-c justify-start gap-30rpx">
                  <wd-icon name="translate-bold" size="16px" class="mr-10px"></wd-icon>
                  <div class="title">切换账单</div>
                </div>
              </template>
            </wd-cell>
          </wd-select-picker>

          <wd-cell title-width="200px" is-link @click="toast.show('内容筹备中...')">
            <template #title>
              <div class="f-c-c justify-start gap-30rpx">
                <wd-icon name="transfer" size="16px" class="mr-10px"></wd-icon>
                <div class="title">类别设置</div>
              </div>
            </template>
          </wd-cell>
          <wd-cell title-width="200px" is-link @click="toast.show('内容筹备中...')">
            <template #title>
              <div class="f-c-c justify-start gap-30rpx">
                <wd-icon name="warning" size="16px" class="mr-10px"></wd-icon>
                <div class="title">问题反馈</div>
              </div>
            </template>
          </wd-cell>
          <wd-cell is-link title-width="200px" :center="true" @click="handleQuit">
            <template #title>
              <div class="f-c-c justify-start gap-30rpx">
                <wd-icon name="logout" size="16px" class="mr-10px"></wd-icon>
                <div class="title">退出登录</div>
              </div>
            </template>
          </wd-cell>
          <wd-cell title-width="200px" is-link @click="toast.show('内容筹备中...')">
            <template #title>
              <div class="f-c-c justify-start gap-30rpx">
                <wd-icon name="tips" size="16px" class="mr-10px"></wd-icon>
                <div class="title">关于记账助手</div>
              </div>
            </template>
          </wd-cell>
        </wd-cell-group>
      </scroll-view>

      <div class="h-160rpx flex-shrink-0" v-if="!switchGroupShow">
        <TabBar class="h-100rpx!" />
      </div>
    </div>
  </div>
  <wd-toast />
  <wd-message-box />
</template>
<script lang="ts" setup>
import customTitle from '@/components/customTitle.vue'

import { useBillsStore } from '@/store/useBills'
import { useUserStore } from '@/store/useUser'
import { Api } from '@/utils/api'
import { getSafeBottom, getStatusBarHeight } from '@/utils/safeArea'
import { onShow } from '@dcloudio/uni-app'
import { useRequest } from 'alova/client'
import dayjs from 'dayjs'
import { storeToRefs } from 'pinia'
import { ref } from 'vue'
import { useMessage, useToast } from 'wot-design-uni'
import TabBar from './compoments/tabbar.vue'
const safe = ref({ bottom: 0, top: 0 })
const { userInfos, currentGroup, reset } = storeToRefs(useUserStore())
const switchGroupShow = ref(false)
const { activeTab } = storeToRefs(useBillsStore())
const topHeight = ref(20)
const selectDate = ref()
const activeGroup = ref()
const toast = useToast()
const message = useMessage()

const actions = ref<{ label: string; value: string }[]>([])
const { data: userDetail, send: getUserSend } = useRequest(Api.getUserDetail, { immediate: false }).onSuccess(() => {
  currentGroup.value = userDetail.value.groupList.find((item) => item.main === true) || null
  actions.value = userDetail.value.groupList.map((item) => ({
    label: item.name,
    value: item._id,
  }))

  activeGroup.value = currentGroup.value?._id
  console.log('👊 ~ activeGroup.value:', activeGroup.value, actions.value)
})

const { send: switchSend } = useRequest(Api.switchGroup, { immediate: false }).onSuccess(() => {
  currentGroup.value = userDetail.value.groupList.find((item) => item._id === activeGroup.value) || null
})

onShow(async () => {
  activeTab.value = 2

  safe.value = await getSafeBottom()
  topHeight.value = await getStatusBarHeight()
  selectDate.value = dayjs().valueOf()
  getUserSend({
    user: userInfos.value.user._id,
    group: currentGroup.value!._id,
  })
})

const handleChange = async ({ value }: { value: string }) => {
  // console.log('👊 ~ handleChange ~ value:', value)
  switchSend({
    user: userInfos.value.user._id,
    _id: value,
  })
}

const handleQuit = () => {
  message
    .confirm({
      msg: '确认退出登录吗？',
      title: '提示',
    })
    .then(() => {
      console.log('点击了确定按钮')
      uni.removeStorageSync('userInfos')
      reset.value()
      uni.navigateTo({
        url: '/pages/login/login',
      })
    })
    .catch(() => {
      console.log('点击了取消按钮')
    })
}
</script>
<style scoped></style>
