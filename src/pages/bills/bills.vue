<template>
  <div class="list h-100vh px-5% flex flex-col items-center w-full bg-#fff box-border overflow-hidden" :style="{ paddingTop: topHeight + 44 + 'px' }">
    <customTitle backgroundColor="#fff" title="账单列表" />
    <div class="box w-100% h-300rpx bg-#ffd957 rounded-20rpx p-40rpx box-border mb-40rpx">
      <div class="f-c-c max-h-20px justify-between">
        <p class="text-12px">结余</p>
        <wd-datetime-picker size="small" @confirm="handleChange" type="year" v-model="selectDate" />
      </div>
      <div class="text-32px font-medium">{{ dataList.total.balance.toFixed(2) || '0.00' }}</div>
      <div class="detail f-c-c justify-start mt-50rpx gap-100rpx">
        <div class="income text-14px">
          收入 <span class="text-16px! font-medium">{{ dataList.total.income.toFixed(2) || '0.00' }}</span>
        </div>
        <div class="income text-14px">
          支出 <span class="text-16px! font-medium">{{ dataList.total.expense.toFixed(2) || '0.00' }}</span>
        </div>
      </div>
    </div>
    <wd-table :data="dataList.months.reverse()" stripe :style="{ width: '100%' }">
      <wd-table-col align="center" prop="month" width="67" label="月份"></wd-table-col>
      <wd-table-col align="center" prop="income" label="月收入" width="90">
        <template #value="{ row }">
          {{ row.income.toFixed(2) }}
        </template>
      </wd-table-col>
      <wd-table-col align="center" prop="expense" label="月支出" width="90">
        <template #value="{ row }">
          {{ row.expense.toFixed(2) }}
        </template>
      </wd-table-col>
      <wd-table-col align="center" prop="balance" label="月结余" width="90">
        <template #value="{ row }">
          {{ row.balance.toFixed(2) }}
        </template>
      </wd-table-col>
    </wd-table>
    <div class="h-160rpx flex-shrink-0">
      <TabBar class="h-100rpx" />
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
import { ref } from 'vue'
import TabBar from './compoments/tabbar.vue'
const safe = ref({ bottom: 0, top: 0 })
const { userInfos, currentGroup } = storeToRefs(useUserStore())

const { activeTab } = storeToRefs(useBillsStore())
const topHeight = ref(20)
const selectDate = ref()

const { data: dataList, send: getListSend } = useRequest(Api.getBills, { immediate: false })
onShow(async () => {
  activeTab.value = 1
  safe.value = await getSafeBottom()
  topHeight.value = await getStatusBarHeight()
  selectDate.value = dayjs().valueOf()
  getListSend({
    time: selectDate.value,
    group: currentGroup.value!._id,
  })
})
const handleChange = () => {
  getListSend({
    time: selectDate.value,
    group: currentGroup.value!._id,
  })
}
</script>

<style scoped></style>
