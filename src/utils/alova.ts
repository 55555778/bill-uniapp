import AdapterUniapp from '@alova/adapter-uniapp'
import { createAlova } from 'alova'
export const alovaInst = createAlova({
  baseURL: 'https://living-bills.online/api',
  // baseURL: 'http://127.0.0.1:8699/api',
  // baseURL: 'http://175.24.190.138/api',

  ...AdapterUniapp(),
  cacheFor: null,
  // 响应拦截器
  responded(response) {
    // 成功
    const { statusCode, data, method, meta }: any = response as UniNamespace.RequestSuccessCallbackResult

    return new Promise((resolve, reject) => {
      if (statusCode >= 200 && statusCode < 300) {
        console.log('👊 ~ responded ~ data:', data)

        // Alova 默认成功情况
        if (data.status > 0) {
          reject(data)
        } else {
          resolve(data.result)
        }
      } else {
        // console.log('👊 ~ responded ~ data:', data.code)
        if (data?.code === 10000 || data?.code === 401) {
          uni.removeStorageSync('token')
          uni.removeStorageSync('login')
          uni.removeStorageSync('user')
          uni.removeStorageSync('project')

          uni.redirectTo({
            url: '/pages/login/index', //跳转的页面
          })
        }
        // HTTP 状态码错误，调用 onError
        reject({ statusCode, errorType: 'http', ...data })
      }
    })
  },
  // 请求前拦截器
  beforeRequest(method) {
    const current_lab = uni.getStorageSync('current_lab')
    // console.log('👊 ~ beforeRequest ~ current_lab:', current_lab)

    method.config.headers['current-lab'] = current_lab
    const token = uni.getStorageSync('token')

    method.config.headers['Authorization'] = `Bearer ${token}`
  },
})
