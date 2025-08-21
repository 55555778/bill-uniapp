import { ref } from 'vue'
import type { DemoData } from './types'

export const themeList = ref<{ name: string; image: string }[]>([
  { name: '服饰类', image: 'https://static.vynior.com/weipu/IMG/cloth.jpg' },
  { name: '日用品', image: 'https://static.vynior.com/weipu/IMG/Daily.jpg' },
  { name: '厨房用品', image: 'https://static.vynior.com/weipu/IMG/kitchen.jpg' },
  { name: '食品', image: 'https://static.vynior.com/weipu/IMG/food.jpg' },
  { name: '电子产品/数码设备', image: 'https://static.vynior.com/weipu/IMG/elec.jpg' },
  { name: '文具与书籍', image: 'https://static.vynior.com/weipu/IMG/books.png' },
  { name: '工具与维修用品', image: 'https://static.vynior.com/weipu/IMG/tools.jpg' },
  { name: '运动与健身用品', image: 'https://static.vynior.com/weipu/IMG/sport.png' },
  { name: '旅行与出行用品', image: 'https://static.vynior.com/weipu/IMG/travel.png' },
  { name: '医药与保健', image: 'https://static.vynior.com/weipu/IMG/hospotal.jpg' },
  { name: '宠物用品', image: 'https://static.vynior.com/weipu/IMG/pet.jpg' },
  { name: '季节性物品', image: 'https://static.vynior.com/weipu/IMG/Seasonal.jpg' },
])

export const demoData = ref<DemoData>({
  服饰类: { 衣物: '上衣、裤子、裙子、内衣、外套、袜子', 鞋类: '运动鞋、皮鞋、拖鞋、靴子', 配饰: '帽子、围巾、手套、皮带、领带、手表' },
  日用品: { 个人护理: '牙刷、牙膏、毛巾、洗面奶、剃须刀', 清洁用品: '洗衣液、消毒液、海绵、拖把、抹布', 一次性用品: '纸巾、湿巾、垃圾袋、保鲜膜' },
  厨房用品: { 厨具: '锅、刀具、砧板、碗筷、杯子', 电器: '电磁炉、热水壶、榨汁机、空气炸锅', 食品存储: '保鲜盒、米缸、调料罐' },
  食品: { 蔬菜水果: '土豆、胡萝卜、苹果、香蕉', 粮油调味: '大米、面粉、食用油、酱油、盐', 零食饮料: '饼干、坚果、巧克力、咖啡' },
  '电子产品/数码设备': { 个人设备: '手机、电脑、平板、耳机', 配件: '充电器、数据线、鼠标、键盘', 娱乐设备: '游戏机、相机、音箱' },
  文具与书籍: { 办公用品: '笔记本、文件夹、订书机、打印机', 学习用品: '课本、教辅书、字典、台灯', 书籍: '小说、杂志、漫画、工具书' },
  工具与维修用品: { 手动工具: '螺丝刀、钳子、扳手、锤子', 电动工具: '电钻、电锯、焊接工具', 维修用品: '胶水、螺丝、钉子、电线' },
  运动与健身用品: { 运动装备: '篮球、足球、羽毛球拍、瑜伽垫', 健身器材: '哑铃、拉力器、跑步机、跳绳', 户外用品: '帐篷、登山杖、自行车' },
  旅行与出行用品: { 行李箱: '背包、拉杆箱、收纳袋', 出行必备: '雨伞、太阳镜、旅行水杯', 车载用品: '车载充电器、手机支架、车载净化器' },
  医药与保健: { 常备药品: '感冒药、退烧药、创可贴', 医疗设备: '体温计、血压计、血糖仪', 保健用品: '维生素、按摩仪、护具' },
  宠物用品: { 食品: '猫粮、狗粮、零食', 日用品: '猫砂、狗窝、宠物碗', 玩具: '逗猫棒、狗咬绳、磨牙棒' },
  季节性物品: { 冬季用品: '暖手宝、电热毯、羽绒服', 夏季用品: '风扇、遮阳帽、防晒霜', 节日装饰: '圣诞树、春联、万圣节服饰' },
})
