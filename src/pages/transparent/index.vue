<template>
  <div class="transparent flex flex-col w-full bg-#f5f5f5 box-border overflow-hidden">
    <!-- <div class="contentss bg-#fff h-full bg-#fff w-full flex flex-col rounded-16rpx box-border"> -->
    <div class="header px-30rpx py-10rpx h150rpx w-full bg-#fff rounded-16rpx flex gap-30rpx items-center box-border flex-shrink-0">
      <image src="https://img.yzcdn.cn/vant/cat.jpeg" mode="scaleToFill" class="w100rpx h100rpx" />
      <div class="title flex flex-col justify-between h-full">
        <div class="name"><IconDiv name="tableware" />厨房大乱斗</div>
        <div class="tips">共2人</div>
      </div>
    </div>

    <scroll-view class="flex-1 overflow-auto" scroll-y :show-scrollbar="false">
      <view class="wraper">
        <wd-sidebar v-model="active" @change="handleChange">
          <wd-sidebar-item v-for="(item, index) in categories" :key="index" :value="index" :label="item.label">
            <template #icon>
              <IconDiv :name="item.icon" />
            </template>
          </wd-sidebar-item>
        </wd-sidebar>
        <scroll-view
          class="content"
          scroll-y
          scroll-with-animation
          :scroll-top="scrollTop"
          :throttle="false"
          @scroll="onScroll"
          @scrolltolower="handleDown">
          <view v-for="(item, index) in categories" :key="index" class="category" @click="handleDetail">
            <wd-cell-group :title="item.title" border>
              <wd-cell v-for="(cell, index) in item.items" :key="index">
                <!-- <wd-icon name="github-filled" size="24px"></wd-icon> -->
                <template #label>
                  <div class="ITEM flex gap-x-20rpx">
                    <image :src="cell.image" mode="scaleToFill" class="w180rpx h180rpx rounded-16rpx shrink-0" />
                    <div class="contnet flex flex-col">
                      <div class="title w-full">{{ cell.title }}</div>
                      <div class="tags w-full">
                        <!-- {{ cell.ingredients.split('、') }} -->
                        <wd-tag v-for="(tag, Tindex) in cell.ingredients.split('、')" :index="tag" custom-class="space" mark plain>{{ tag }}</wd-tag>
                      </div>
                      <wd-icon class-prefix="Tab" name="yiwen" size="20px" />
                    </div>
                  </div>
                </template>
                <template #default>
                  <IconDiv name="tablewares" />
                </template>
              </wd-cell>
            </wd-cell-group>
          </view>
        </scroll-view>
      </view>
    </scroll-view>

    <div class="h-160rpx flex-shrink-0">
      <TabBar :currentPage="0" class="h-100rpx" />
    </div>
  </div>
  <!-- </div> -->
</template>

<script lang="ts" setup>
import '@/static/icon/index.css'
import IconDiv from '@/components/Icon.vue'
import TabBar from './compoments/tabbar.vue'

import { onMounted, ref } from 'vue'
import { getRect, isArray } from 'wot-design-uni/components/common/util'

const active = ref<number>(0)
const scrollTop = ref<number>(0)
const itemScrollTop = ref<number[]>([])

const contentArray = ref([
  { title: '出门出门！', image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg', ingredients: 'money money money！', type: 'consumption' },
  { title: '出门出门！', image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg', ingredients: 'money money money！', type: 'consumption' },
  { title: '蚝油生菜', image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg', ingredients: '蚝油、蒜、水淀粉、盐、食用油', type: 'vegetables' },
  { title: '清炒西兰花', image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg', ingredients: '蒜、盐、食用油', type: 'vegetables' },
  {
    title: '醋溜白菜',
    image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
    ingredients: '姜、醋、糖、盐、生抽、干辣椒（可选）',
    type: 'vegetables',
  },
  {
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
    title: '红烧肉',
    image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
    ingredients: '姜、蒜、冰糖、生抽、老抽、料酒、八角、香叶',
    type: 'meat',
  },
  { title: '回锅肉', image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg', ingredients: '青蒜、豆瓣酱、甜面酱、酱油、料酒、蒜片', type: 'meat' },
  {
    title: '番茄炖牛腩',
    image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
    ingredients: '番茄、姜、蒜、洋葱、八角、桂皮、番茄酱、生抽、盐',
    type: 'meat',
  },
  {
    title: '土豆炖牛肉',
    image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
    ingredients: '土豆、胡萝卜、洋葱、姜、蒜、生抽、老抽、料酒、八角',
    type: 'meat',
  },
  { title: '葱爆牛肉', image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg', ingredients: '大葱、姜、蒜、生抽、料酒、糖、淀粉', type: 'meat' },
  {
    title: '孜然牛肉',
    image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
    ingredients: '孜然粒、辣椒粉、洋葱、蒜、生抽、料酒、淀粉',
    type: 'meat',
  },
  { title: '香菇滑肉', image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg', ingredients: '香菇、胡萝卜、葱姜、淀粉、生抽、蚝油', type: 'meat' },
  {
    title: '咖喱牛肉',
    image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
    ingredients: '洋葱、土豆、胡萝卜、咖喱块、椰浆或牛奶、盐',
    type: 'meat',
  },
  {
    title: '西兰花炒虾仁',
    image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
    ingredients: '姜、蒜、盐、料酒、生抽、淀粉',
    type: 'seafood',
  },
  {
    title: '番茄虾仁炒蛋',
    image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
    ingredients: '葱、蒜、盐、糖、番茄酱（可选）',
    type: 'seafood',
  },
  {
    title: '滑蛋虾仁',
    image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
    ingredients: '葱、盐、料酒、淀粉、牛奶（让蛋更嫩，可选）',
    type: 'seafood',
  },
  {
    title: '蒜蓉粉丝蒸虾仁（简化版）',
    image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
    ingredients: '蒜末、葱、酱油、料酒、食用油、糖',
    type: 'seafood',
  },
  {
    title: '菠萝咕咾虾仁',
    image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
    ingredients: '洋红椒、糖、番茄酱、白醋、淀粉（挂糊炸虾仁）',
    type: 'seafood',
  },
  {
    title: '香蕉',
    image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
    ingredients: '洋红椒、糖、番茄酱、白醋、淀粉（挂糊炸虾仁）',
    type: 'fruit',
  },
  {
    title: '苹果',
    image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
    ingredients: '洋红椒、糖、番茄酱、白醋、淀粉（挂糊炸虾仁）',
    type: 'fruit',
  },
  {
    title: '橙子',
    image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
    ingredients: '洋红椒、糖、番茄酱、白醋、淀粉（挂糊炸虾仁）',
    type: 'fruit',
  },
  {
    title: '米饭',
    image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
    ingredients: '洋红椒、糖、番茄酱、白醋、淀粉（挂糊炸虾仁）',
    type: 'staple',
  },
  {
    title: '馒头',
    image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg',
    ingredients: '洋红椒、糖、番茄酱、白醋、淀粉（挂糊炸虾仁）',
    type: 'staple',
  },
])

const categories = ref([
  {
    label: '消费',
    title: '出门吃好吃的！',
    icon: 'chicken',
    items: contentArray.value.slice(0, 2),
  },
  {
    label: '蔬菜',
    title: '多吃蔬菜身体好',
    icon: 'carrot',
    items: contentArray.value.slice(2, 6),
  },

  {
    label: '猪牛',
    title: '来点优质蛋白！',
    icon: 'meat',
    items: contentArray.value.slice(6, 16),
  },
  {
    label: '海鲜',
    title: '来点优质蛋白！',
    icon: 'fish',
    items: contentArray.value.slice(16, 21),
  },
  {
    label: '水果',
    title: '来点优质蛋白！',
    icon: 'watermelon',
    items: contentArray.value.slice(21, 24),
  },
  {
    label: '主食',
    title: '碳水选择器',
    icon: 'rice',
    items: contentArray.value.slice(24),
  },
])

const handleDetail = () => {
  console.log('👊 ~ handleDetail ~ navigateTo:')

  uni.navigateTo({
    url: '/pages/transparent/detail',
  })
}

onMounted(() => {
  getRect('.category', true).then((rects) => {
    if (isArray(rects)) {
      console.log('👊 ~ getRect ~ rects:', rects)
      itemScrollTop.value = rects.map((item) => item.top! - 75 || 0)
      console.log('👊 ~ getRect ~ itemScrollTop.value:', itemScrollTop.value)
      scrollTop.value = 0
      console.log('👊 ~ getRect ~  scrollTop.value:', scrollTop.value)
    }
  })
})

function handleChange({ value }: any) {
  console.log('👊 ~ handleChange ~ value:', value)
  active.value = value
  scrollTop.value = itemScrollTop.value[value]
}
function onScroll(e: any) {
  // console.log('👊 ~ onScroll ~ e:', e)
  const { scrollTop, scrollHeight, clientHeight } = e.detail
  const threshold = 50

  if (scrollTop < threshold) {
    active.value = 0
    return
  }

  let index = 0
  const tops = itemScrollTop.value

  for (let i = tops.length - 1; i >= 0; i--) {
    if (scrollTop >= tops[i] - threshold) {
      index = i
      break
    }
  }

  // 如果已经滚动到底部
  // console.log('👊 ~ onScroll ~ scrollTop + clientHeight:', scrollTop, clientHeight)
  // console.log('👊 ~ onScroll ~ scrollHeight - 10:', scrollHeight - 10)
  if (scrollTop + clientHeight >= scrollHeight - 10) {
    index = tops.length
  }

  active.value = index
}

const handleDown = (e: any) => {
  // console.log('👊  到底了~ handleDown ~ e:', e)
  active.value = categories.value.length - 1
}
</script>

<style scoped lang="scss">
.transparent {
  height: 100vh;
}
.wraper {
  display: flex;
  // flex-direction: ;
  height: calc(100vh - var(--window-top) - 150rpx - 100rpx - env(safe-area-inset-bottom));
  box-sizing: border-box;
  overflow: hidden;
  // display: flex;
  // height: calc(100vh - var(--window-top));
  // height: calc(100vh - var(--window-top) - constant(safe-area-inset-bottom));
  // height: calc(100vh - var(--window-top) - env(safe-area-inset-bottom));
}
.content {
  flex: 1;
  background: #fff;
}
:deep(.wd-cell__wrapper) {
  display: block !important;
}
:deep(.wd-cell__left) {
  width: 100% !important;
  margin-right: 0px !important;
}
:deep(.wd-cell__right) {
  width: 50rpx !important;
  height: 50rpx !important;
  margin-left: auto;
}
:deep(.space) {
  margin: 0 10rpx 10rpx;
}
</style>
