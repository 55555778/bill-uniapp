// stores/counter.js
// import type { User } from '@/utils/type'
import dayjs from 'dayjs'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useBillsStore = defineStore('bills', {
  unistorage: true, // 是否持久化
  state: () => {
    const activeTab = ref<number>(0)
    const showCreate = ref(false)
    const activeStatus = ref('收入')
    const activeCategory = ref(null) //选中的 消费/收入数据
    const activeTime = ref(dayjs().valueOf()) //选中的时间
    const disableOpen = ref(false) //禁用悬浮按钮
    return {
      activeTab,
      showCreate,
      activeStatus,
      activeCategory,
      activeTime,
      disableOpen,
    }
  },
})
