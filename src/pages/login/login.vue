<template>
  <div class="login relative flex items-center justify-center">
    <div class="absolute" :style="{ bottom: safeBottom.bottom + 'px' }">
      <wd-button type="info" custom-class="custom-shadow " @click="login">登录</wd-button>
    </div>
    <wd-message-box></wd-message-box>
    <wd-notify />
  </div>
</template>

<script lang="ts" setup>
import { useUserStore } from '@/store/useUser'
import { Api } from '@/utils/api'
import { getSafeBottom } from '@/utils/safeArea'
import { useRequest } from 'alova/client'
import { storeToRefs } from 'pinia'
import { onMounted, ref } from 'vue'
import { useMessage, useNotify } from 'wot-design-uni'
const { userInfos, currentGroup } = storeToRefs(useUserStore())
const { showNotify } = useNotify()

const safeBottom = ref({ top: 0, bottom: 0 })
const message = useMessage()
const email = ref()
const { send: wxLogin } = useRequest(Api.wxLogin, { immediate: false })
  .onSuccess((res: any) => {
    console.log('👊 ~ res:', res)
    userInfos.value = res.data
    currentGroup.value = res.data.group.find((item: any) => item.main === true)
    uni.switchTab({ url: '/pages/bills/list' })
  })
  .onError(() => {
    showNotify({ type: 'warning', message: '登录失败，请稍后重试' })
  })

const login = async () => {
  message
    .prompt({
      title: '请输入邮箱',
      inputValue: email.value,
      inputPattern: /.+@.+\..+/i,
    })
    .then(async (resp) => {
      console.log(resp)
      const res: any = await Api.login()
      console.log('👊 ~ login ~ res:', res, email.value)
      if (res.code) {
        wxLogin({ code: res.code, email: resp.value as string })
      }
    })
    .catch((error) => {
      console.log(error)
    })
}

onMounted(async () => {
  safeBottom.value = await getSafeBottom()
})
</script>

<style scoped lang="less">
.login {
  width: 750rpx;
  height: 100vh;
  // background: url('https://static.vynior.com/selection/tomas-mendes-Rr7us6DpgYs-unsplash.jpg') no-repeat center center / cover;
  // background: url('https://static.vynior.com/selection/tamara-bitter-i6MKm6h8vag-unsplash.jpg') no-repeat center center / cover;
  // background: url('https://static.vynior.com/selection/karsten-winegeart-Of9QEv9qxsw-unsplash.jpg') no-repeat center center / cover;
  // background: url('https://static.vynior.com/selection/dominik-mecko-vHzcnf4dvuA-unsplash.jpg') no-repeat center center / cover;
  background: url('https://static.vynior.com/selection/bruno-van-der-kraan-h1rZokicO-E-unsplash.jpg') no-repeat center center / cover;
  // background: url('https://static.vynior.com/selection/allec-gomes-bWUAKSoRM_o-unsplash.jpg') no-repeat center center / cover;
}
:deep(.custom-shadow) {
  box-shadow: 0 3px 1px -2px rgb(0 0 0 / 20%), 0 2px 2px 0 rgb(0 0 0 / 14%), 0 1px 5px 0 rgb(0 0 0 / 12%);
}
</style>
