<template>
  <div class="list h-100vh flex flex-col items-center w-full bg-[#FCFBF6] box-border overflow-hidden">
    <div class="absolute top-0 left-0 w-full h-[450rpx] bg-[#f9db61] rounded-b-[80rpx] z-0"></div>

    <div class="z-10 w-full flex flex-col items-center" :style="{ paddingTop: topHeight + 20 + 'px' }">
      <div class="avatar-box w-full px-50rpx box-border flex items-center mb-40rpx mt-20rpx">
        <div class="p-6rpx bg-white rounded-full shadow-sm mr-30rpx">
          <wd-img
            :width="60"
            :height="60"
            round
            :src="userInfos?.user?.avatar || 'https://static.vynior.com/selection/karsten-winegeart-Of9QEv9qxsw-unsplash.jpg'" />
        </div>
        <div class="flex-1">
          <div class="text-[40rpx] font-bold text-[#5C4033] mb-4rpx">{{ userInfos?.user?.name || '记账达人' }}</div>
          <div class="text-[22rpx] text-[#5C4033]/60 bg-[#fff]/40 px-16rpx py-4rpx rounded-full inline-block">
            ID: {{ userInfos?.user?._id?.slice(-6) }}
          </div>
        </div>
      </div>

      <div class="w-90% bg-white rounded-[40rpx] p-40rpx shadow-[0_15rpx_30rpx_rgba(0,0,0,0.05)] flex justify-around mb-40rpx">
        <div class="item flex flex-col items-center">
          <div class="text-[32rpx] font-bold text-[#5C4033] mb-8rpx truncate max-w-150rpx">{{ currentGroup?.name || '游客账本' }}</div>
          <div class="text-[22rpx] text-gray-400">当前账本</div>
        </div>
        <div class="w-2rpx h-40rpx bg-gray-100 self-center"></div>
        <div class="item flex flex-col items-center">
          <div class="text-[32rpx] font-bold text-[#5C4033] mb-8rpx">
            {{ dayjs().diff(dayjs(userDetail?.userInfo?.createdAt || 0), 'day') }}
          </div>
          <div class="text-[22rpx] text-gray-400">记账天数</div>
        </div>
        <div class="w-2rpx h-40rpx bg-gray-100 self-center"></div>
        <div class="item flex flex-col items-center">
          <div class="text-[32rpx] font-bold text-[#5C4033] mb-8rpx">{{ userDetail?.list || 0 }}</div>
          <div class="text-[22rpx] text-gray-400">总笔数数据</div>
        </div>
      </div>

      <scroll-view class="w-full flex-1 px-40rpx box-border" scroll-y>
        <div class="bg-white rounded-[40rpx] px-20rpx py-10rpx shadow-sm">
          <wd-cell-group border="false">
            <wd-select-picker
              v-model="activeGroup"
              use-default-slot
              :columns="actions"
              @confirm="handleChange"
              :disabled="guest"
              @open="switchGroupShow = true"
              @close="switchGroupShow = false">
              <wd-cell is-link center custom-class="cute-cell">
                <template #title>
                  <div class="flex items-center">
                    <div class="icon-wrap bg-[#E8F5FF] text-[#2A9D8F]"><wd-icon name="translate-bold" size="18px" /></div>
                    <span class="ml-24rpx text-[28rpx] text-[#4A4A4A]">切换账本</span>
                  </div>
                </template>
              </wd-cell>
            </wd-select-picker>

            <wd-cell is-link center custom-class="cute-cell" @click="toast.show('努力开发中...')">
              <template #title>
                <div class="flex items-center">
                  <div class="icon-wrap bg-[#FFF4E5] text-[#F4A261]"><wd-icon name="transfer" size="18px" /></div>
                  <span class="ml-24rpx text-[28rpx] text-[#4A4A4A]">类别设置</span>
                </div>
              </template>
            </wd-cell>

            <wd-cell is-link center custom-class="cute-cell" @click="toast.show('反馈已收到~')">
              <template #title>
                <div class="flex items-center">
                  <div class="icon-wrap bg-[#F0E5FF] text-[#9D4EDD]"><wd-icon name="warning" size="18px" /></div>
                  <span class="ml-24rpx text-[28rpx] text-[#4A4A4A]">问题反馈</span>
                </div>
              </template>
            </wd-cell>

            <wd-cell is-link center custom-class="cute-cell" @click="handleQuit">
              <template #title>
                <div class="flex items-center">
                  <div class="icon-wrap bg-[#FFE5E5] text-[#E76F51]"><wd-icon name="logout" size="18px" /></div>
                  <span class="ml-24rpx text-[28rpx] text-[#4A4A4A]">退出登录</span>
                </div>
              </template>
            </wd-cell>
          </wd-cell-group>
        </div>

        <div class="mt-40rpx text-center text-gray-300 text-[22rpx]">— 记账助手 v{{ version }} —</div>
      </scroll-view>

      <div class="h-160rpx flex-shrink-0 w-full relative z-50" v-if="!switchGroupShow">
        <TabBar class="h-100rpx!" />
        <div :style="{ height: safe.bottom + 'px', background: '#fff' }"></div>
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
import { onMounted, ref } from 'vue'
import { useMessage, useToast } from 'wot-design-uni'
import TabBar from './compoments/tabbar.vue'
const safe = ref({ bottom: 0, top: 0 })
const { userInfos, currentGroup, reset, guest } = storeToRefs(useUserStore())
const switchGroupShow = ref(false)
const { activeTab } = storeToRefs(useBillsStore())
const topHeight = ref(20)
const selectDate = ref()
const activeGroup = ref()
const toast = useToast()
const message = useMessage()
const version = ref('1.0.0')

const actions = ref<{ label: string; value: string }[]>([])
const { data: userDetail, send: getUserSend } = useRequest(Api.getUserDetail, { immediate: false }).onSuccess(() => {
  currentGroup.value = userDetail.value.groupList.find((item) => item.main === true) || null
  actions.value = userDetail.value.groupList.map((item) => ({
    label: item.name,
    value: item._id,
  }))

  activeGroup.value = currentGroup.value?._id
  // console.log('👊 ~ activeGroup.value:', activeGroup.value, actions.value)
})

const { send: switchSend } = useRequest(Api.switchGroup, { immediate: false }).onSuccess(() => {
  currentGroup.value = userDetail.value.groupList.find((item) => item._id === activeGroup.value) || null
})

onShow(async () => {
  activeTab.value = 2

  safe.value = await getSafeBottom()
  topHeight.value = await getStatusBarHeight()
  selectDate.value = dayjs().valueOf()
  if (!guest.value) {
    getUserSend({
      user: userInfos.value.user._id,
      group: currentGroup.value!._id,
    })
  } else {
    userDetail.value = {
      groupList: [],
      userInfo: userInfos.value.user,
      list: 3,
    }
  }

  const baseInfo = uni.getAppBaseInfo()
  console.log('👊 ~ baseInfo:', baseInfo)
  // appVersion 通常对应 manifest.json 里的 versionName
  version.value = baseInfo.appVersion || '1.0.0'
})

const handleChange = async ({ value }: { value: string }) => {
  // console.log('👊 ~ handleChange ~ value:', value)
  if (guest.value) return toast.show('游客模式无法切换账本哦 ~')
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
      uni.navigateTo({
        url: '/pages/login/login',
      })
      uni.removeStorageSync('userInfos')
      reset.value()
    })
    .catch(() => {
      console.log('点击了取消按钮')
    })
}

// onMounted(() => {
//   // 获取小程序或 App 的基础信息
//   const baseInfo = uni.getAppBaseInfo()
//   console.log('👊 ~ baseInfo:', baseInfo)
//   // appVersion 通常对应 manifest.json 里的 versionName
//   version.value = baseInfo.appVersion || '1.0.0'
// })
</script>
<style scoped lang="scss">
/* 列表项美化 */
:deep(.cute-cell) {
  padding: 30rpx 20rpx !important;
  border: none !important;
  background-color: transparent !important;

  &::after {
    display: none !important;
  }
}

/* 图标圆形背景容器 */
.icon-wrap {
  width: 70rpx;
  height: 70rpx;
  border-radius: 24rpx; /* 微圆角矩形比纯圆更现代 */
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 覆盖 cell group 的边框 */
:deep(.wd-cell-group) {
  background: transparent !important;
  &::after {
    display: none !important;
  }
}

/* 简单的点击反馈 */
.avatar-box:active {
  opacity: 0.8;
}
</style>
