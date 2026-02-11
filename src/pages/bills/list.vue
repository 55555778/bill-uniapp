<template>
  <div class="list h-100vh flex flex-col w-full bg-[#FCFBF6] box-border overflow-hidden" :style="{ paddingTop: topHeight + 44 + 'px' }">
    <customTitle backgroundColor="#FFFACD" title="✨ 记账小本本" />

    <div class="select mx-4 mt-2 mb-4 p-4 rounded-3xl flex justify-around bg-white shadow-sm border-2 border-[#FFFACD]">
      <div class="curYear flex flex-col items-center">
        <div class="title text-gray-400 text-[11px] mb-1">{{ dayjs(selectDate).year() }}年</div>
        <div class="Mounth">
          <wd-calendar type="month" v-model="selectDate" @confirm="handleConfirm" custom-class="cute-calendar">
            <div class="flex items-center text-[18px] font-bold text-[#5C4033]">
              {{ dayjs(selectDate).month() + 1 }}月
              <wd-icon name="arrow-down" size="14px" class="ml-1"></wd-icon>
            </div>
          </wd-calendar>
        </div>
      </div>

      <div class="w-[1px] h-8 bg-gray-100 self-center"></div>

      <div class="income flex flex-col items-center">
        <div class="title text-gray-400 text-[11px] mb-1">收入</div>
        <div class="money text-[16px] font-bold text-[#7FB069]">+{{ ListData?.monthIncomeTotal?.toFixed(2) || 0 }}</div>
      </div>
      <div class="Expend flex flex-col items-center">
        <div class="title text-gray-400 text-[11px] mb-1">支出</div>
        <div class="money text-[16px] font-bold text-[#FF8C69]">-{{ ListData?.monthExpenseTotal?.toFixed(2) || 0 }}</div>
      </div>
    </div>

    <scroll-view class="flex-1 min-h-0 overflow-hidden" scroll-y>
      <div v-for="(item, index) in ListData?.list" :key="index">
        <div v-if="item.type === 'date'" class="px-6 py-2 flex justify-between items-center text-[11px] text-gray-400">
          <span class="bg-[#F0EAD6] px-2 py-0.5 rounded-full">{{ item.dateStr }}</span>
          <div class="flex gap-2">
            <span>收 {{ item.incomeTotal?.toFixed(0) }}</span>
            <span>支 {{ item.expenseTotal?.toFixed(0) }}</span>
          </div>
        </div>

        <wd-swipe-action v-else>
          <div class="mx-4 mb-3 bg-white rounded-2xl p-4 shadow-sm flex items-center transition-active active:scale-95">
            <div class="Icon w-100rpx h-100rpx rounded-2xl f-c-c mr-3 bg-[#FFF9E5]">
              <IconDiv :name="getIcon(item.category.parent)" size="24px" />
            </div>

            <div class="flex-1">
              <div class="flex justify-between items-center mb-1">
                <span class="text-[15px] font-medium text-[#4A4A4A]">{{ item.category.name }}</span>
                <span class="text-[17px] font-bold" :class="item.type === '支出' ? 'text-[#FF8C69]' : 'text-[#7FB069]'">
                  {{ item.type === '支出' ? '-' : '+' }}{{ item.money.toFixed(2) }}
                </span>
              </div>
              <div class="text-[12px] text-gray-400">{{ item.remark || '这是一笔神秘的支出~' }}</div>
            </div>
          </div>

          <template #right>
            <div class="flex h-full py-1 pr-4">
              <div class="bg-[#FF6B6B] rounded-2xl flex items-center justify-center w-120rpx text-white text-sm" @click="handleAction(item)">
                删除
              </div>
            </div>
          </template>
        </wd-swipe-action>
      </div>

      <div v-if="ListData?.list.length === 0" class="f-c-c text-gray-300 h-full flex-col pt-20">
        <wd-icon name="dislike" size="60px"></wd-icon>
        <p class="mt-2 text-sm">空空如也，快去记一笔吧~</p>
      </div>
    </scroll-view>

    <wd-fab v-model:active="showCreate" :draggable="true" type="primary" class="cute-fab"></wd-fab>
  </div>

  <div class="fixed-bottom flex-shrink-0" v-if="!showCreate && TabBarShow">
    <TabBar />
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
import type { ListItemData, TransactionItem } from '@/utils'
onShow(async () => {
  console.log('👊 onShow 触发')

  activeTab.value = 0
  safe.value = await getSafeBottom()
  topHeight.value = await getStatusBarHeight()
  selectDate.value = dayjs().valueOf()
  console.log('👊 ~ guest:', guest.value)
  if (!guest.value) {
    listSend({
      page: 1,
      size: 9999,
      group: currentGroup.value!._id,
      time: selectDate.value,
    })
  } else {
    console.log('👊 ~ guest: 游客模式，不请求数据')
    ListData.value = {
      list: [
        { dateStr: '02月09日 Monday', expenseTotal: 1040, incomeTotal: 9800, type: 'date' },
        {
          group: '68bf89d34e3248ca5597f6c6',
          category: { name: '食品酒水', parent: '食品酒水', _id: '63f89d34e3248ca5597f6c6' },
          account: { name: '微信', _id: '63f89d34e3248ca5597f6c6' },
          money: 5.7,
          time: 1770642278469,
          type: '支出',
          _id: '1234567890',
          remark: '买了个面包',
        },
        {
          group: '68bf89d34e3248ca5597f6c6',
          category: { name: '食品酒水', parent: '食品酒水', _id: '63f89d34e3248ca5597f6c6' },
          account: { name: '微信', _id: '63f89d34e3248ca5597f6c6' },
          money: 5.7,
          time: 1770642278469,
          type: '支出',
          _id: '1234567890',
          remark: '充了个话费',
        },
        {
          group: '68bf89d34e3248ca5597f6c6',
          category: { name: '食品酒水', parent: '食品酒水', _id: '63f89d34e3248ca5597f6c6' },
          account: { name: '微信', _id: '63f89d34e3248ca5597f6c6' },
          money: 5.7,
          time: 1770642278469,
          _id: '1234567890',
          type: '收入',
          remark: '打工挣的',
        },
      ],
      monthExpenseTotal: 105.7,
      monthIncomeTotal: 200,
    }
  }
})

const { userInfos, currentGroup, guest } = storeToRefs(useUserStore())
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

const handleAction = (item: TransactionItem) => {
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
// 移除原本生硬的 calendar 样式，改为文字触发
:deep(.wd-calendar__field) {
  padding: 0 !important;
  background-color: transparent !important;
  &::after {
    display: none !important;
  } // 移除下划线
}

// 悬浮按钮颜色优化（马卡龙黄/橙）
:deep(.wd-fab__trigger) {
  background: linear-gradient(135deg, #ffd700 0%, #ff8c69 100%) !important;
  border: none !important;
  box-shadow: 0 4px 12px rgba(255, 140, 105, 0.4) !important;
}

// 列表点击态
.transition-active {
  transition: transform 0.2s ease;
}

// 自定义标题增强
.custom-title {
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
}
</style>
