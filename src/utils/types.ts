export type CategoryItems = {
  [subcategory: string]: string // 子类别名称: 描述内容
}

// 定义 demoData 的整体类型
export type DemoData = {
  [category: string]: CategoryItems // 类别名称: 子类别对象
}

export type CreateItem = {
  name: string
  fileList?: string
  count: number
  price: number | null
  tags?: string[]
  remark?: string
  dates?: number[]
  category?: string
  _id?: string
}

export type Res = {
  msg: string
  status: number
  result: any
}

export type TransactionItem = {
  _id: string
  group: string
  category: {
    _id: string
    name: string
    parent: string
  }
  account: {
    _id: string
    name: string
  }
  money: number
  time: number
  type: '支出' | '收入'
  remark: string
}

// 日期分隔条目类型
export type DateItem = {
  type: 'date'
  dateStr: string
  incomeTotal: number
  expenseTotal: number
}
export type ListItemData = TransactionItem | DateItem

export type BillList = {
  list: ListItemData[]
  monthExpenseTotal: number
  monthIncomeTotal: number
}

export type Category = {
  _id: string
  name: string
  parent: string
}

export type CreateList = {
  group: string
  money: number
  category: string
  account: string
  time: number
  remark: string
  type: string
  user: string
}

export type BillsResult = {
  months: {
    month: string
    income: number
    expense: number
    balance: number
  }[]
  total: {
    income: number
    expense: number
    balance: number
  }
}

export type GroupItem = {
  _id: string
  main: boolean
  default: boolean
  name: string
}

export type UserInfo = {
  email: string
  isDark: boolean
  name: string
  permissions: string
  _id: string
  createdAt: string
}
export type UserRes = {
  groupList: GroupItem[]
  userInfo: UserInfo
  list: number
}
