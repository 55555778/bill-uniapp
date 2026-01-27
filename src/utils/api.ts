import type { BillList, BillsResult, Category, CreateItem, CreateList, UserRes } from '.'
import { alovaInst } from './alova'

export const Api = {
  // 创建
  create(data: CreateItem) {
    return alovaInst.Post('/detail/create', data)
  },

  //删除图片
  delete_img(data: { filename: string }) {
    return alovaInst.Delete('/upload/image', data)
  },

  //  查询列表
  list(data: { category: string }) {
    return alovaInst.Post<{ result: CreateItem[] }>('/detail/list', data)
  },

  //   编辑
  edit(data: CreateItem) {
    return alovaInst.Post('/detail/edit', data)
  },

  //   详情
  detail(data: { id: string }) {
    return alovaInst.Post('/detail/detail', data)
  },

  // 登录
  login() {
    return new Promise((resolve, reject) => {
      uni.login({
        provider: 'weixin',
        success: async (wxRes) => {
          resolve(wxRes)
        },

        fail: () => {
          reject('获取信息失败')
        },
      })
    })
  },

  wxLogin(data: { code: string; email: string }) {
    console.log('👊 ~ wxLogin ~ data:', data)
    return alovaInst.Get('/auth/wx-login', { params: data })
  },

  // bill list
  billList(data: { page: number; size: number; group: string; time: number }) {
    return alovaInst.Post<BillList>('/list/wxList', data)
  },

  getCategory(data: { _id: string; type: string }) {
    return alovaInst.Get<Category[]>('/setting/wx-category', { params: data })
  },
  createBill(data: CreateList) {
    return alovaInst.Post('/list/create', data)
  },

  getBills(data: { group: string; time: number }) {
    return alovaInst.Get<BillsResult>('/list/wxBills', { params: data })
  },
  getUserDetail(data: { group: string; user: string }) {
    return alovaInst.Get<UserRes>('/auth/user-detail', { params: data })
  },

  switchGroup(data: { _id: string; user: string }) {
    return alovaInst.Post<UserRes>('/group/switch', data)
  },

  //   删除
  delete(data: { ids: string[]; user: string }) {
    return alovaInst.Post('/list/delete', data)
  },
}
