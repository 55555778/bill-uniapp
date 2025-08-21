<template>
  <div class="list p-y-30rpx pb-30rpx bg-#f5f5f5 min-h-screen box-border">
    <wd-notice-bar :scrollable="false" text="物品向左滑动时,可以触发显示右侧操作菜单按钮" prefix="check-outline" custom-class="mb-20rpx" />

    <uni-swipe-action class="flex flex-col gap-y-20rpx" ref="swipeAction">
      <div v-if="listData">
        <uni-swipe-action-item
          class="item"
          v-for="(item, index) in listData.result || []"
          :key="index"
          :auto-close="true"
          :right-options="options"
          @click="onClick(index, $event)">
          <div class="line_ center justify-start gap-x-30rpx bg-#fff! rounded-16rpx p-20rpx">
            <image
              v-if="item.fileList"
              :src="'http://127.0.0.1:3000' + item.fileList"
              mode="scaleToFill"
              :style="{ width: '160rpx', height: '160rpx' }" />
            <image
              v-else
              :src="themeList.find((item) => item.name === name)?.image"
              mode="scaleToFill"
              :style="{ width: '160rpx', height: '160rpx' }" />

            <div class="detail">
              <div class="name center justify-start">
                <div class="label text-28rpx">名称：</div>
                <span class="text-26rpx text-#666">{{ item.name }}</span>
              </div>
              <div class="count center justify-start">
                <div class="label text-28rpx">数量：</div>
                <span class="text-26rpx text-#666">{{ item.count }}</span>
              </div>
              <div class="price center justify-start">
                <div class="label text-28rpx">价格：</div>
                <span class="text-26rpx text-#666">{{ item.price }}元</span>
              </div>
              <div class="remark center justify-start">
                <div class="label text-28rpx">备注：</div>
                <span class="text-26rpx text-#666">{{ item.remark ? item.remark : '——' }}</span>
              </div>
            </div>
          </div>
        </uni-swipe-action-item>
      </div>
    </uni-swipe-action>

    <wd-fab activeIcon="add" type="primary" position="right-bottom" draggable :expandable="false" @click="addItem"> </wd-fab>
  </div>
  <wd-message-box />
  <wd-notify />
</template>

<script lang="ts" setup>
import { useMessage, useNotify, useToast } from 'wot-design-uni'
import { getCurrentInstance, onMounted, ref } from 'vue'
import { themeList } from '@/utils'

import { onLoad } from '@dcloudio/uni-app'
import { useRequest } from 'alova/client'
import { Api } from '@/utils/api'
onLoad((options) => {
  name.value = options!.name!
  getList({ category: name.value! })
})
const message = useMessage()
const { showNotify, closeNotify } = useNotify()
const swipeAction = ref<any>(null)
const toast = useToast()

const name = ref(null)
// const listData = ref([])
const { data: listData, send: getList } = useRequest(Api.list, { immediate: false }).onSuccess((res) => {})
const { send: deleteSend } = useRequest(Api.delete, { immediate: false }).onSuccess((res) => {
  toast.show({
    msg: '删除成功',
    iconClass: 'check-blod',
  })
  getList({ category: name.value! })
})

const options = ref([
  {
    text: '删除',
    style: {
      backgroundColor: '#fc1a25',
    },
  },
  {
    text: '编辑',
    style: {
      backgroundColor: '#007cf5',
    },
  },
])
const onClick = (index: number, content: any) => {
  if (content.content.text === '删除') {
    message
      .confirm({
        msg: '是否删除，删除后无法恢复',
        title: '提示',
      })
      .then(() => {
        console.log('点击了确定按钮')
        deleteSend({ id: listData.value.result[index]._id! })

        swipeAction!.value!.closeAll()!
        showNotify({
          type: 'success',
          message: '删除成功',
        })
      })
      .catch(() => {
        console.log('点击了取消按钮')
      })
  } else {
    uni.navigateTo({
      url: `/pages/category/home/components/detail?name=${name.value}`,
    })
    swipeAction!.value!.closeAll()!
  }
}

const addItem = () => {
  uni.navigateTo({
    url: `/pages/category/home/components/detail?name=${name.value}`,
    success: (res) => {
      res.eventChannel.on('refreshList', () => {
        console.log('👊 ~ res.eventChannel.on ~ refreshList:')

        getList({ category: name.value! })
      })
    },
  })
}

onMounted(() => {})
</script>

<style scoped></style>
