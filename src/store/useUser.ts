// stores/counter.js
// import type { User } from '@/utils/type'
import type { GroupItem } from '@/utils'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', {
  unistorage: true, // 是否持久化
  state: () => {
    const userInfos = ref<any>() //用户信息
    const initVolunteer = ref<any>(null)
    const currentGroup = ref<GroupItem | null>(null) //当前主账本
    const guest = ref(false) // 是否是游客
    function reset() {
      userInfos.value = null
      initVolunteer.value = null
      currentGroup.value = null
      guest.value = false
    }
    return {
      initVolunteer,
      userInfos,
      currentGroup,
      guest,
      reset,
    }
  },
})
