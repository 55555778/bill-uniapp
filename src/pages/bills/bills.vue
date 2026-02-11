<template>
  <div class="list h-100vh flex flex-col items-center w-full bg-[#FCFBF6] box-border overflow-hidden" :style="{ paddingTop: topHeight + 44 + 'px' }">
    <customTitle backgroundColor="#FCFBF6" title="📊 年度账单" />

    <div
      class="box w-92% bg-gradient-to-br from-[#FFD957] to-[#FFC93C] rounded-[40rpx] p-50rpx box-border mb-30rpx shadow-[0_10rpx_30rpx_rgba(255,201,60,0.3)]">
      <div class="flex justify-between items-center mb-10rpx">
        <p class="text-[28rpx] text-[#5C4033] opacity-80 font-medium">✨ 年度总结余</p>
        <div class="bg-white/40 px-20rpx py-6rpx">
          <wd-datetime-picker
            custom-view-class="date-pick"
            size="small"
            @confirm="handleChange"
            type="year"
            v-model="selectDate"
            custom-class="year-picker" />
        </div>
      </div>

      <div class="text-[64rpx] font-bold text-[#5C4033] tracking-tighter">
        {{ dataList?.total.balance.toFixed(2) || '0.00' }}
      </div>

      <div class="detail flex justify-between mt-50rpx">
        <div class="flex-1">
          <div class="text-[24rpx] text-[#5C4033] opacity-60">总收入</div>
          <div class="text-[32rpx] font-bold text-[#5C4033]">+{{ dataList.total?.income.toFixed(2) || '0.00' }}</div>
        </div>
        <div class="w-2rpx h-60rpx bg-[#5C4033]/10 self-center mx-40rpx h-60rpx"></div>
        <div class="flex-1 text-right">
          <div class="text-[24rpx] text-[#5C4033] opacity-60">总支出</div>
          <div class="text-[32rpx] font-bold text-[#5C4033]">-{{ dataList.total.expense.toFixed(2) || '0.00' }}</div>
        </div>
      </div>
    </div>

    <div class="w-full px-10% mb-20rpx flex items-center">
      <div class="ml-32rpx w-8rpx h-32rpx bg-[#FFD957] rounded-full mr-16rpx"></div>
      <span class="text-[28rpx] font-bold text-gray-700">月度明细</span>
    </div>

    <scroll-view scroll-y class="flex-1 w-full px-2% box-border overflow-hidden">
      <div class="bg-white rounded-[32rpx] overflow-hidden shadow-sm border border-gray-100/50">
        <wd-table :data="displayList" stripe :style="{ width: '100%' }">
          <wd-table-col align="center" prop="month" width="70" label="月份"></wd-table-col>
          <wd-table-col align="center" prop="income" label="月收入">
            <template #value="{ row }">
              <span class="text-[#7FB069] font-medium">{{ row.income.toFixed(1) }}</span>
            </template>
          </wd-table-col>
          <wd-table-col align="center" prop="expense" label="月支出">
            <template #value="{ row }">
              <span class="text-[#FF8C69] font-medium">{{ row.expense.toFixed(1) }}</span>
            </template>
          </wd-table-col>
          <wd-table-col align="center" prop="balance" label="月结余">
            <template #value="{ row }">
              <span class="text-gray-700 font-bold">{{ row.balance.toFixed(1) }}</span>
            </template>
          </wd-table-col>
        </wd-table>
      </div>
      <div class="h-40rpx"></div>
    </scroll-view>

    <div class="h-160rpx flex-shrink-0 w-full relative z-50">
      <TabBar class="h-100rpx" />
      <div :style="{ height: safe.bottom + 'px', background: '#fff' }"></div>
    </div>
  </div>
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
import { computed, ref } from 'vue'
import TabBar from './compoments/tabbar.vue'
const safe = ref({ bottom: 0, top: 0 })
const { userInfos, currentGroup, guest } = storeToRefs(useUserStore())

const { activeTab } = storeToRefs(useBillsStore())
const topHeight = ref(20)
const selectDate = ref()

const { data: dataList, send: getListSend } = useRequest(Api.getBills, { immediate: false })
const add = ref(0)
const displayList = computed(() => {
  if (!dataList.value?.months) return []
  // 使用解构 [...arr] 创建一个副本再反转，避免修改原数据
  return [...dataList.value.months].reverse()
})
onShow(async () => {
  activeTab.value = 1
  safe.value = await getSafeBottom()
  topHeight.value = await getStatusBarHeight()
  selectDate.value = dayjs().valueOf()
  if (!guest.value) {
    getListSend({
      time: selectDate.value,
      group: currentGroup.value!._id,
    })
  } else {
    dataList.value = {
      months: [
        { month: '12', income: 0, expense: 0, balance: 0 },
        { month: '11', income: 0, expense: 0, balance: 0 },
        { month: '10', income: 0, expense: 0, balance: 0 },
        { month: '09', income: 0, expense: 0, balance: 0 },
        { month: '08', income: 0, expense: 0, balance: 0 },
        { month: '07', income: 0, expense: 0, balance: 0 },
        { month: '06', income: 0, expense: 0, balance: 0 },
        { month: '05', income: 0, expense: 0, balance: 0 },
        { month: '04', income: 0, expense: 0, balance: 0 },
        { month: '03', income: 0, expense: 0, balance: 0 },
        { month: '02', income: 300, expense: 200, balance: 100 },
        { month: '01', income: 0, expense: 0, balance: 0 },
      ],
      total: {
        income: 300,
        expense: 200,
        balance: 100,
      },
    }
  }
})
const handleChange = () => {
  getListSend({
    time: selectDate.value,
    group: currentGroup.value!._id,
  })
}
</script>

<style scoped lang="scss">
/* 去掉年份选择器的边框，使其更融入背景 */
:deep(.year-picker) {
  border: none !important;
  background: transparent !important;
  .wd-datetime-picker__value {
    color: #5c4033 !important;
    font-weight: bold;
  }
}

/* 让表格更简洁 */
:deep(.wd-table) {
  --wd-table-header-bg: #fff;
  --wd-table-header-color: #999;
  --wd-table-row-hover-bg: #fffdf5;
  font-size: 26rpx;

  .wd-table__header {
    font-weight: normal;
    font-size: 24rpx;
  }
}

/* 简单的呼吸动画 */
.box {
  transition: transform 0.3s ease;
  &:active {
    transform: scale(0.98);
  }
}
</style>
