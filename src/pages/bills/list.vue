<template>
  <div class="list h-100vh flex flex-col w-full bg-#fff box-border overflow-hidden" :style="{ paddingTop: topHeight + 44 + 'px' }">
    <customTitle backgroundColor="#FFFACD" title="明细列表" />
    <div class="select flex h-100rpx text-[12px] justify-around bg-#FFFACD">
      <div class="curYear flex-col items-start">
        <div class="title mb-10rpx">{{ dayjs(selectDate).year() }}年</div>
        <div class="Mounth max-h-40rpx">
          <wd-calendar
            type="month"
            v-model="selectDate"
            @confirm="handleConfirm"
            @open="TabBarShow = false"
            @cancel="TabBarShow = true"
            custom-class="max-h-40rpx">
            <wd-button type="text">{{ dayjs(selectDate).month() + 1 }}月 <wd-icon name="arrow-down" size="12px"></wd-icon></wd-button>
          </wd-calendar>
        </div>
      </div>
      <div class="income flex-col items-start">
        <div class="title mb-10rpx">收入</div>
        <div class="money text-[16px] text-[#f54b2d]">{{ ListData?.monthIncomeTotal?.toFixed(2) || 0 }}</div>
      </div>
      <div class="Expend flex-col items-start">
        <div class="title mb-10rpx">支出</div>
        <div class="money text-[16px] text-[#007a8e]">{{ ListData?.monthExpenseTotal?.toFixed(2) || 0 }}</div>
      </div>
    </div>
    <scroll-view class="flex-1 bg-gray-50 min-h-0 overflow-hidden" scroll-y>
      <div v-for="(item, index) in ListData?.list" :key="index" class="mb-2">
        <div v-if="item.type === 'date'" class="flex items-center justify-between px-4 py-2 text-sm text-gray-500 bg-gray-100">
          <div class="time">{{ item.dateStr }}</div>
          <div class="flex">
            <div class="expend mr-4">收入：{{ item.incomeTotal?.toFixed(2) || 0 }}</div>
            <div class="inconme">支出:{{ item.expenseTotal?.toFixed(2) || 0 }}</div>
          </div>
        </div>
        <wd-swipe-action v-else>
          <div class="mx-2 mt-2 bg-white rounded-lg shadow-sm overflow-hidden">
            <div class="flex items-center py-3 px-3">
              <div class="Icon f-c-c w-80rpx mr-2 flex-shrink-0">
                <IconDiv :name="getIcon(item.category.parent)" />
              </div>
              <div class="flex w-full items-center justify-between">
                <div class="title text-[15px]">{{ item.category.name }}</div>
                <div class="text-[12px] f-c-c color-[#D2691E]">{{ item.remark }}</div>
                <div class="money font-medium text-[15px]" :style="{ color: item.type !== '支出' ? '#f54b2d' : '#007a8e' }">
                  {{ item.type === '支出' ? '-' : '+' }}{{ item.money.toFixed(2) }}
                </div>
              </div>
            </div>
          </div>
          <template #right>
            <view class="action flex h-full">
              <view class="flex h-full items-center justify-center w-160rpx color-white" style="background: #e2231a" @click="handleAction(item)"
                >删除</view
              >
            </view>
          </template>
        </wd-swipe-action>
      </div>

      <div v-if="ListData?.list.length === 0" class="f-c-c text-gray-400 h-full flex-col">
        <wd-icon name="list" size="40px"></wd-icon>
        <p>暂无内容</p>
      </div>

      <wd-fab v-model:active="showCreate" :disabled="disableOpen" :z-index="100" :draggable="true" type="primary" position="right-center"></wd-fab>
    </scroll-view>

    <div class="h-160rpx flex-shrink-0" v-if="!showCreate">
      <TabBar class="h-100rpx" v-if="TabBarShow" />
    </div>

    <CreateFlow />
  </div>
</template>
<script lang="ts" setup>
import customTitle from '@/components/customTitle.vue'
import IconDiv from '@/components/Icon.vue'
import { useBillsStore } from '@/store/useBills'
import { useUserStore } from '@/store/useUser'
import { Api } from '@/utils/api'
import { getSafeBottom, getStatusBarHeight } from '@/utils/safeArea'
import { useRequest } from 'alova/client'
import dayjs from 'dayjs'
import { storeToRefs } from 'pinia'
import { onMounted, ref, watch } from 'vue'
const { showCreate, activeCategory, disableOpen, activeStatus, activeTab } = storeToRefs(useBillsStore())

import { onShow } from '@dcloudio/uni-app'
import CreateFlow from './compoments/createFlow.vue'
import TabBar from './compoments/tabbar.vue'
import type { ListItemData } from '@/utils'
onShow(async () => {
  console.log('👊 onShow 触发')

  activeTab.value = 0
  safe.value = await getSafeBottom()
  topHeight.value = await getStatusBarHeight()
  selectDate.value = dayjs().valueOf()
  console.log('👊 ~ selectDate.value:', selectDate.value)

  listSend({
    page: 1,
    size: 9999,
    group: currentGroup.value!._id,
    time: selectDate.value,
  })
})

const addFlow = ref(false)
const { userInfos, currentGroup } = storeToRefs(useUserStore())
const safe = ref({ bottom: 0, top: 0 })
const TabBarShow = ref(true)
const topHeight = ref(20)
const selectDate = ref()

const { data: ListData, send: listSend } = useRequest(Api.billList, { immediate: false }).onSuccess(() => {
  console.log('👊 ~ ListData:', ListData.value)
})

const { send: deleteSend } = useRequest(Api.delete, { immediate: false }).onSuccess(() => {
  listSend({
    page: 1,
    size: 9999,
    group: currentGroup.value!._id,
    time: selectDate.value,
  })
})
const handleConfirm = () => {
  TabBarShow.value = true
  selectDate.value = selectDate.value
  listSend({
    page: 1,
    size: 9999,
    group: currentGroup.value!._id,
    time: selectDate.value,
  })
}

watch(
  () => showCreate.value,
  (value) => {
    if (!value) {
      activeCategory.value = null
      listSend({
        page: 1,
        size: 9999,
        group: currentGroup.value!._id,
        time: selectDate.value,
      })
    }
  }
)

const getIcon = (value: string) =>
  ({
    食品酒水: 'chicken',
    居家生活: 'jujia',
    交流通讯: 'phone',
    休闲娱乐: 'yule',
    人情费用: 'hongbao',
    行车交通: 'car',
    购物消费: 'shop',
    医疗教育: 'yiliao',
    宝宝费用: 'baobao',
    出差旅游: 'feiji',
    其他杂项: 'zawu',
    装修费用: 'zhuangxiu',
    金融保险: 'baoxian',
  })[value] ?? 'watermelon'

onMounted(() => {
  console.log('👊 ~ onMounted ~ ListData: 请求数据')
})

const handleAction = (item: ListItemData) => {
  console.log('👊 ~ handleAction ~ item:', item)
  uni.showModal({
    title: '提示',
    content: '确定删除该条记录吗？',
    success: (res) => {
      if (res.confirm) {
        console.log('用户点击确定')

        deleteSend({ ids: [item._id!], user: userInfos.value!.user._id })
      } else if (res.cancel) {
        console.log('用户点击取消')
      }
    },
  })
}
</script>
<style scoped lang="scss">
:deep(.wd-calendar__field) {
  height: 40rpx;
  .wd-button {
    height: 40rpx !important;
  }
}
</style>
