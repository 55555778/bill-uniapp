// utils/safeArea.ts

let safeBottomCache: { top: number; bottom: number } | null = null

/**
 * 获取底部安全距离（单位 px）
 * 会自动缓存，避免重复调用
 * @returns Promise<number>
 */
export const getSafeBottom = (): Promise<{ top: number; bottom: number }> => {
  return new Promise((resolve) => {
    if (safeBottomCache !== null) {
      return resolve(safeBottomCache)
    }

    uni.getSystemInfo({
      success(res) {
        const { safeArea, screenHeight } = res
        const bottom = safeArea ? screenHeight - safeArea.bottom : 0
        const top = safeArea ? safeArea.top : 0
        safeBottomCache = { top, bottom }

        resolve(safeBottomCache!)
      },
      fail() {
        resolve({ top: 0, bottom: 0 })
      },
    })
  })
}

export const getStatusBarHeight = (): Promise<number> => {
  return new Promise((resolve) => {
    uni.getSystemInfo({
      success(res) {
        resolve(res.statusBarHeight || 20)
      },
      fail() {
        resolve(20)
      },
    })
  })
}
