<template>
  <div class="order bg-black">
    <wd-card type="rectangle" v-for="(item, index) in list" :key="index" custom-class="mb-20rpx">
      <template #title>
        <view class="title">
          <view>用户：{{ item.name }}</view>
          <view class="title-tip">
            <wd-icon name="warning" size="14px" custom-style="vertical-align: bottom" />
          </view>
        </view>
      </template>
      <view style="height: 60px" class="content">
        <scroll-view scroll-x>
          <div class="imgList flex items-center flex-nowrap w-full">
            <image
              v-for="(image, index) in item.menu"
              :key="index"
              :src="image.image"
              mode="scaleToFill"
              class="w150rpx h150rpx shrink-0"
              style="border-radius: 4px; margin-right: 12px" />
          </div>
        </scroll-view>
      </view>

      <template #footer>
        <view class="flex items-center">
          <view class="mr-auto"> 时间 </view>
          <wd-button size="small" style="margin-right: 8px">删除订单</wd-button>
          <wd-button size="small" plain>未完成</wd-button>
        </view>
      </template>
    </wd-card>
  </div>
  <IconDiv name="meat" />

  <TabBar :currentPage="1" />
</template>

<script lang="ts" setup>
import IconDiv from '@/components/Icon.vue'
import TabBar from './compoments/tabbar.vue'
import '@/static/icon/index.css'
import { ref } from 'vue'

const list = ref([
  {
    id: 1,
    name: 'joy',
    menu: [
      {
        user: {
          name: 'joy',
        },
        title: '干煸四季豆',
        image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
        ingredients: '蒜、姜、肉末（可选）、干辣椒、酱油、盐',
        type: 'vegetables',
      },

      { title: '青椒炒肉', image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg', ingredients: '青椒、大蒜、猪肉/牛肉', type: 'meat' },
      {
        title: '鱼香肉丝',
        image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
        ingredients: '胡萝卜、木耳、青椒、葱姜蒜、豆瓣酱、生抽、白醋、糖、水淀粉',
        type: 'meat',
      },
      {
        title: '鱼香肉丝',
        image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
        ingredients: '胡萝卜、木耳、青椒、葱姜蒜、豆瓣酱、生抽、白醋、糖、水淀粉',
        type: 'meat',
      },
      {
        title: '鱼香肉丝',
        image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
        ingredients: '胡萝卜、木耳、青椒、葱姜蒜、豆瓣酱、生抽、白醋、糖、水淀粉',
        type: 'meat',
      },
      {
        title: '鱼香肉丝',
        image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
        ingredients: '胡萝卜、木耳、青椒、葱姜蒜、豆瓣酱、生抽、白醋、糖、水淀粉',
        type: 'meat',
      },
    ],
    remark: '辛苦啦',
  },

  {
    id: 1,
    name: 'tony',
    menu: [
      {
        user: {
          name: 'joy',
        },
        title: '干煸四季豆',
        image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
        ingredients: '蒜、姜、肉末（可选）、干辣椒、酱油、盐',
        type: 'vegetables',
      },

      { title: '青椒炒肉', image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg', ingredients: '青椒、大蒜、猪肉/牛肉', type: 'meat' },
    ],
    remark: '辛苦啦',
  },
])
</script>

<style scoped lang="scss">
.content,
.title {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
}
.content {
  justify-content: flex-start;
}
.title {
  justify-content: space-between;
}
.title-tip {
  color: rgba(0, 0, 0, 0.25);
  font-size: 12px;
}
</style>
