<template>
  <div>
    <wd-action-sheet v-model="showCreate" custom-class="h-50%! relative" close-on-click-modal="false">
      <view class="w-full h-full flex flex-col">
        <wd-icon name="close" size="16px" @click="showCreate = false" custom-class=" absolute top-20rpx right-20rpx  z-99999"></wd-icon>

        <wd-tabs v-model="activeStatus" custom-class="tabs-custom" @change="hanleChangeTab" :lineWidth="30" :lineHeight="5" :autoLineWidth="false">
          <block v-for="item in typeArr" :key="item">
            <wd-tab :title="item" :name="item" class="text-20px">
              <div>
                <!-- 外层改成flex垂直布局 -->
                <div
                  class="showNumber h-120rpx flex pl-20rpx items-center text-[56rpx]"
                  :style="{ color: activeStatus !== '支出' ? '#f54b2d' : '#007a8e' }">
                  <span>金额：</span>{{ inputValue === '' ? '0.00' : inputValue }}
                </div>
                <div class="remark p-4rpx bg-#f5f5f5">
                  <wd-textarea
                    label="备注"
                    label-width="20%"
                    clearable
                    placeholderStyle="line-height:48rpx;font-size: 24rpx;"
                    v-model="remark"
                    auto-height
                    placeholder="请输入备注信息" />
                  <div class="border-1 border-#f5f5f5 border-dashed"></div>
                  <wd-datetime-picker
                    @open="disableOpen = true"
                    @close="disableOpen = false"
                    @confirm="disableOpen = false"
                    @cancel="disableOpen = false"
                    type="date"
                    v-model="activeTime"
                    label="年月日"
                    label-width="20%" />
                </div>

                <!-- 滚动区域 -->
                <scroll-view scroll-y style="height: 500rpx">
                  <div class="grid grid-cols-5 gap-16rpx">
                    <div
                      v-for="item in category"
                      :key="item._id"
                      @click="choiceItem(item)"
                      class="w-100rpx h-100rpx bg-white f-c-c flex-col center text-24rpx p-6rpx rd-8rpx text-#000 shadow-sm select-none active:bg-#eaeaea text-center"
                      :class="[activeCategory === item._id ? 'bg-[#0083ff]! text-white' : '']">
                      <div><IconDiv :name="getIcon(item.parent)" /></div>
                      <div>{{ item.name }}</div>
                    </div>
                  </div>
                </scroll-view>

                <!-- 键盘固定在底部 -->
                <template>
                  <view class="bg-#f5f5f5 p-10rpx border-t border-#ddd">
                    <view class="grid grid-cols-4 gap-10rpx">
                      <view
                        v-for="key in keys"
                        :key="key"
                        class="bg-white text-center py-20rpx text-32rpx rd-8rpx shadow-sm select-none active:bg-#eaeaea"
                        @click="onKeyClick(key)">
                        {{ key }}
                      </view>
                      <view
                        class="bg-[#0076fb] text-white text-center text-32rpx rd-8rpx shadow-sm select-none active:bg-[#005bb5] row-span-2 flex items-center justify-center"
                        @click="complateBill()">
                        保存
                      </view>
                    </view>
                  </view>
                </template>
              </div>
            </wd-tab>
          </block>
        </wd-tabs>
      </view>
    </wd-action-sheet>
  </div>
  <wd-toast />
</template>
<script lang="ts" setup>
import IconDiv from '@/components/Icon.vue'
import { useBillsStore } from '@/store/useBills'
import { useUserStore } from '@/store/useUser'
import { Api } from '@/utils/api'
import { useRequest } from 'alova/client'
import dayjs from 'dayjs'
import { storeToRefs } from 'pinia'
import { ref, watch } from 'vue'
import { useToast } from 'wot-design-uni'

const toast = useToast()
const typeArr = ['支出', '收入']

const { showCreate, disableOpen, activeTime, activeStatus, activeCategory } = storeToRefs(useBillsStore())
activeTime.value = dayjs().valueOf()
const { userInfos, currentGroup } = storeToRefs(useUserStore())
const close = () => {}
// const tab = ref('收入')
const visible = ref(false)
const onInput = () => {}
const onDelete = () => {}
const choiceItem = (value: any) => {
  console.log('👊 ~ choiceItem ~ value:', value)
  activeCategory.value = value._id
  visible.value = !visible.value
}
const remark = ref('')
const inputValue = ref('')
const lastChar = () => inputValue.value.slice(-1)
const isOperator = (ch: string) => /^[+\-]$/.test(ch)
const keys = ['7', '8', '9', '+', '4', '5', '6', '-', '1', '2', '3', '=', '.', '0', 'C']

const onKeyClick = (key: string) => {
  if (key === 'C') {
    inputValue.value = ''
    return
  }

  if (key === '=') {
    let expr = inputValue.value

    // 去掉末尾多余的运算符或小数点
    expr = expr.replace(/[+\-\.]+$/, '')
    if (!expr) return

    // 白名单校验（只允许数字、小数点、+、-）
    if (/[^0-9+\-.\s]/.test(expr)) {
      inputValue.value = '错误'
      return
    }

    try {
      // 按 + - 拆分再计算（防止 eval 风险）
      let sum = 0
      let num = ''
      let sign = 1

      for (let ch of expr) {
        if (ch === '+') {
          sum += sign * parseFloat(num || '0')
          num = ''
          sign = 1
        } else if (ch === '-') {
          sum += sign * parseFloat(num || '0')
          num = ''
          sign = -1
        } else {
          num += ch
        }
      }
      sum += sign * parseFloat(num || '0')

      // 去掉多余小数位
      inputValue.value = parseFloat(sum.toFixed(10)).toString()
    } catch {
      inputValue.value = '错误'
    }
    return
  }

  if (isOperator(key)) {
    if (!inputValue.value) {
      // 允许开头为负数
      if (key === '-') {
        inputValue.value = '-'
      }
      return
    }
    // 如果末尾是运算符，则替换
    if (isOperator(lastChar())) {
      inputValue.value = inputValue.value.slice(0, -1) + key
    } else {
      inputValue.value += key
    }
    return
  }

  if (key === '.') {
    const lastNumMatch = inputValue.value.match(/(\d+\.?\d*)$/)
    if (lastNumMatch && lastNumMatch[0].includes('.')) {
      return // 防止重复小数点
    }
    if (!lastNumMatch) {
      inputValue.value += '0.'
    } else {
      inputValue.value += '.'
    }
    return
  }

  if (/^\d$/.test(key)) {
    const lastNumMatch = inputValue.value.match(/(\d+\.?\d*)$/)
    if (lastNumMatch && !lastNumMatch[0].includes('.') && lastNumMatch[0].length >= 6) {
      return // 整数部分已 5 位，阻止输入
    }
  }
  inputValue.value += key
}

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
    职业收入: 'zhiye',
    人情收入: 'lijin',
    其他收入: 'qita',
  })[value] ?? 'watermelon'
const { data: category, send: getCategorySend } = useRequest(Api.getCategory, { immediate: false })
watch(
  () => showCreate.value,
  (value) => {
    if (value) {
      inputValue.value = ''
      remark.value = ''
      activeCategory.value = null
      getCategorySend({ _id: currentGroup.value!._id, type: activeStatus.value })
    }
  }
)
const hanleChangeTab = (event: { index: string; name: string }) => {
  getCategorySend({ _id: currentGroup.value!._id, type: event.name })
}

const { send: createSend } = useRequest(Api.createBill, { immediate: false }).onSuccess(() => {
  showCreate.value = false
  activeCategory.value = null
  activeStatus.value = '支出'
  inputValue.value = ''
  remark.value = ''
})

const complateBill = () => {
  onKeyClick('=')
  if (inputValue.value === '')
    return toast.show({
      iconClass: 'money-circle',
      msg: '请输入金额',
    })
  if (activeCategory.value === null)
    return toast.show({
      iconClass: 'discount',
      msg: '请选择消费品类',
    })
  // console.log(
  //   '👊 ~ complete ~ complete: 时间',
  //   activeTime.value,
  //   'type:',
  //   activeStatus.value,
  //   '消费品类:',
  //   activeCategory.value,
  //   '备注:',
  //   remark.value,
  //   '金额:',
  //   inputValue.value
  // )

  createSend({
    group: currentGroup.value!._id,
    time: activeTime.value,
    type: activeStatus.value,
    category: activeCategory.value,
    remark: remark.value,
    money: Number(inputValue.value),
    account: userInfos.value.account._id,
    user: userInfos.value.user._id,
  })
}
</script>
<style>
:deep(.tabs-custom) {
  /* 只需要这一行，不需要 !important，也不需要写具体的 class 名 */
  --wot-tabs-nav-fs: 20px;

  /* 如果你想顺便改一下选中态的粗细或颜色，也可以查阅文档找对应变量，例如： */
  /* --wot-tabs-nav-active-color: #0083ff; */
}
</style>
