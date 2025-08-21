<template>
  <div class="size p-30rpx bg-#f5f5f5 min-h-screen box-border flex flex-col gap-30rpx justify-between">
    <div class="box h-full bg-#fff rounded-16rpx p-30rpx">
      <Title name="标签管理"></Title>
      <wd-radio-group v-model="value" cell shape="button" @change="handleChange">
        <wd-radio :value="item.value" v-for="item in currentList" :key="item.value">{{ item.label }}</wd-radio>
      </wd-radio-group>
    </div>

    <wd-fab v-model:active="active" draggable>
      <wd-button @click="handleTags('add')" custom-class="custom-button" type="primary" round>
        <wd-icon name="add" size="22px"></wd-icon>
      </wd-button>
      <wd-button custom-class=" custom-button" @click="handleTags('edit')" :disabled="value === null" type="success" round>
        <wd-icon name="edit-1" size="22px"></wd-icon>
      </wd-button>

      <wd-button @click="handleTags('delete')" :disabled="value === null" custom-class="custom-button" type="error" round>
        <wd-icon name="delete-thin" size="22px"></wd-icon>
      </wd-button>
    </wd-fab>
  </div>
  <wd-toast />
  <wd-message-box />
</template>

<script lang="ts" setup>
import '@/static/icon/index.css'
import Title from '@/components/title.vue'
import { ref } from 'vue'
import { useMessage, useToast } from 'wot-design-uni'
const { show: showToast } = useToast()
const message = useMessage()

const value = ref(null)
const currentList = ref([
  {
    value: '选项一',
    label: '选项一',
  },
  {
    value: '选项二',
    label: '选项二',
  },
  {
    value: '选项三',
    label: '选项三',
  },
  {
    value: '选项四',
    label: '选项四',
  },
  {
    value: '选项五',
    label: '选项五',
  },
  {
    value: '选项六',
    label: '选项六',
  },
  {
    value: '选项七',
    label: '选项七',
  },
  {
    value: '选项八',
    label: '选项八',
  },
  {
    value: '选项九',
    label: '选项九',
  },
  {
    value: '选项十',
    label: '选项十',
  },
])
const active = ref<boolean>(false)

const handleChange = (value: string) => {
  console.log('👊 ~ handleChange ~ value:', value)
}
const form = ref<{ content: string }>({
  content: '',
})
const handleTags = (type: string) => {
  if (type === 'add') {
    message
      .prompt({
        title: '输入标签内容',
        inputValue: form.value.content,
        inputPattern: /^(?!\s*$).+/,
      })
      .then((resp) => {
        console.log(resp)
      })
      .catch((error) => {
        console.log(error)
      })
  } else if (type === 'edit') {
    message
      .prompt({
        title: '输入标签内容',
        inputValue: value.value!,
        inputPattern: /^(?!\s*$).+/,
      })
      .then((resp) => {
        console.log(resp)
      })
      .catch((error) => {
        console.log(error)
      })
  } else if (type === 'delete') {
    message
      .confirm({
        msg: '是否删除，删除后无法恢复',
        title: '提示',
      })
      .then(() => {
        showToast('删除成功')
      })
      .catch(() => {
        showToast('删除失败')
      })
  }
}
</script>

<style scoped lang="scss">
:deep(.custom-button) {
  min-width: auto !important;
  box-sizing: border-box;
  width: 32px !important;
  height: 32px !important;
  border-radius: 16px !important;
  margin: 8rpx !important;
}

:deep(.custom-radio) {
  height: 32px !important;
  line-height: 32px !important;
}
</style>
