<template>
  <div class="detail p-30rpx bg-#f5f5f5 min-h-screen h-screen flex flex-col justify-between box-border">
    <wd-card custom-class="p20rpx! card " custom-title-class="tilte">
      <template #title>
        <Title :name="currentName!" class="mb-20rpx" />
      </template>
      <div class="content flex items-center justify-start gap-x-20rpx pb-40rpx">
        <image :style="{ width: '180rpx', height: '180rpx' }" class="shrink-0" :src="themeList.find((item) => item.name === currentName)?.image" />
        <div class="list">
          <div v-for="(items, key, index) in currentCategory" :key="key">
            <p class="font-bold">
              {{ index + 1 }}. {{ key }}：<span class="font-normal text-#BEBEBE">{{ items }}</span>
            </p>
          </div>
        </div>
      </div>
    </wd-card>

    <!-- 表单数据 -->
    <div class="formBox py20rpx px-10rpx bg-#fff rounded-16rpx">
      <wd-form ref="form" :model="model">
        <wd-cell-group border>
          <wd-input
            label="名称"
            label-width="100px"
            prop="name"
            clearable
            v-model="model.name"
            placeholder="请输入名称"
            :rules="[{ required: true, message: '请填写物品名称' }]" />
          <wd-input
            label="价格"
            clearable
            prop="price"
            type="number"
            v-model="model.price"
            placeholder="请输入价格"
            @change="handleChange"
            :rules="[{ required: true, message: '请输入价格' }]" />
          <wd-cell title="数量" title-width="100px">
            <view style="text-align: left">
              <wd-input-number v-model="model.count" />
            </view>
          </wd-cell>

          <wd-calendar
            type="daterange"
            label="起始日期"
            prefix-icon="clock"
            label-width="100px"
            placeholder="请选择日期"
            prop="date"
            v-model="model.dates" />
          <wd-cell title="物品图片" title-width="100px" prop="fileList">
            <wd-upload
              @remove="handleRemove"
              :file-list="model.fileList"
              action="http://localhost:3000/api/upload/image"
              @change="handleFileChange"
              :limit="1"></wd-upload>
          </wd-cell>
          <wd-select-picker label="标签" v-model="model.tags" :columns="columns" placeholder="请选择标签"></wd-select-picker>

          <wd-textarea label="备注" auto-height clearable v-model="model.remark" placeholder="储藏位置、使用频率等" />
        </wd-cell-group>
      </wd-form>
    </div>

    <view class="footer" :style="{ paddingBottom: safeAreaInsets.bottom + 'px' }">
      <wd-button type="primary" size="large" @click="handleSubmit" block>提交</wd-button>
    </view>
  </div>
  <wd-toast />
</template>
<script lang="ts" setup>
import { onLoad } from '@dcloudio/uni-app'
import Title from '@/components/title.vue'
import { reactive, ref, onMounted, getCurrentInstance } from 'vue'
import { useToast } from 'wot-design-uni/components/wd-toast'
import { themeList, demoData, type CreateItem } from '@/utils'
import { useRequest } from 'alova/client'
import type { CategoryItems } from '@/utils/types.ts'
import { Api } from '@/utils/api'
const { safeAreaInsets }: any = uni.getSystemInfoSync()

onLoad((options: any): void => {
  if (options.name && demoData.value[options.name]) {
    currentName.value = options.name
    currentCategory.value = demoData.value[options.name]
  }
})
const currentName = ref(null)
const currentCategory = ref<CategoryItems>()

const toast = useToast()

const model = ref<CreateItem>({
  name: '',
  count: 1,
  remark: '',
  tags: [],
  price: null,
})
const columns = ref([
  {
    label: '奢侈品',
    value: '奢侈品',
  },
  {
    label: '常备品',
    value: '常备品',
  },
  {
    label: '收藏品',
    value: '收藏品',
  },
  {
    label: '其他',
    value: '其他',
  },
])
const currentImg = ref()
const { send: createSend } = useRequest(Api.create, { immediate: false }).onSuccess((res) => {
  currentImg.value = res.data

  toast.show({
    iconClass: 'star',
    msg: '创建成功',
  })

  setTimeout(() => {
    uni.navigateBack({
      success(res) {
        console.log('👊 ~ success ~ res:', res)
        res.eventChannel.emit('refreshList', {})
      },
    })
  }, 800)
})

const { send: deleteImg } = useRequest(Api.delete_img, { immediate: false }).onSuccess((res) => {
  console.log('删除成功', res)
})
const form = ref()
const handleChange = () => {}
const handleFileChange = ({ fileList }: any) => {
  console.log('👊 ~ handleFileChange ~ event:', fileList)
  const res = JSON.parse(fileList[0].response)
  console.log('👊 ~ handleFileChange ~ res:', res)
  model.value.fileList = res.url
  console.log('👊 ~ handleFileChange ~  model.value:', model.value)
}
const handleRemove = ({ file }: any) => {
  const res = JSON.parse(file.response)
  console.log('👊 ~ handleRemove ~ res:', res)
  deleteImg({ filename: res.filename })
}

function handleSubmit() {
  form.value
    .validate()
    .then(({ valid, errors }: { valid: boolean; errors: any }) => {
      if (valid) {
        // showSuccess({
        //   msg: '校验通过',
        // })

        const formData = JSON.parse(JSON.stringify(model.value))
        if (formData.tags.length === 0) delete formData.tags
        formData.price = Number(formData.price)
        formData.category = currentName.value
        createSend(formData)
      }
    })
    .catch((error: any) => {
      console.log(error, 'error')
    })
}

onMounted(() => {
  // console.log(themeList.value)
})
</script>
<style scoped lang="scss">
:deep(.wd-card) {
  margin: 0 !important;
}
:deep(.wd-form) {
  border-radius: 30rpx !important;
}
</style>
