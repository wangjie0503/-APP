import type { Category } from '@/types'

export const categories: Category[] = [
  // 餐饮美食
  { id: 'c1', name: '餐饮美食', level: 1, parentId: null },
  { id: 'c1-1', name: '早餐', level: 2, parentId: 'c1' },
  { id: 'c1-2', name: '午餐', level: 2, parentId: 'c1' },
  { id: 'c1-3', name: '晚餐', level: 2, parentId: 'c1' },
  { id: 'c1-4', name: '零食饮料', level: 2, parentId: 'c1' },
  { id: 'c1-5', name: '聚餐请客', level: 2, parentId: 'c1' },

  // 交通出行
  { id: 'c2', name: '交通出行', level: 1, parentId: null },
  { id: 'c2-1', name: '公共交通（公交 / 地铁）', level: 2, parentId: 'c2' },
  { id: 'c2-2', name: '打车 / 网约车', level: 2, parentId: 'c2' },
  { id: 'c2-3', name: '加油 / 充电', level: 2, parentId: 'c2' },
  { id: 'c2-4', name: '停车 / 过路费', level: 2, parentId: 'c2' },
  { id: 'c2-5', name: '保养维修', level: 2, parentId: 'c2' },

  // 购物消费
  { id: 'c3', name: '购物消费', level: 1, parentId: null },
  { id: 'c3-1', name: '服饰鞋包', level: 2, parentId: 'c3' },
  { id: 'c3-2', name: '日用百货', level: 2, parentId: 'c3' },
  { id: 'c3-3', name: '数码电器', level: 2, parentId: 'c3' },
  { id: 'c3-4', name: '美妆护肤', level: 2, parentId: 'c3' },
  { id: 'c3-5', name: '书籍文具', level: 2, parentId: 'c3' },

  // 居住物业
  { id: 'c4', name: '居住物业', level: 1, parentId: null },
  { id: 'c4-1', name: '房租 / 房贷', level: 2, parentId: 'c4' },
  { id: 'c4-2', name: '水电燃气', level: 2, parentId: 'c4' },
  { id: 'c4-3', name: '宽带话费', level: 2, parentId: 'c4' },
  { id: 'c4-4', name: '物业维修', level: 2, parentId: 'c4' },
  { id: 'c4-5', name: '家具家电', level: 2, parentId: 'c4' },

  // 休闲娱乐
  { id: 'c5', name: '休闲娱乐', level: 1, parentId: null },
  { id: 'c5-1', name: '电影演出', level: 2, parentId: 'c5' },
  { id: 'c5-2', name: '旅游度假', level: 2, parentId: 'c5' },
  { id: 'c5-3', name: '运动健身', level: 2, parentId: 'c5' },
  { id: 'c5-4', name: '游戏娱乐', level: 2, parentId: 'c5' },
  { id: 'c5-5', name: '兴趣爱好', level: 2, parentId: 'c5' },

  // 医疗健康
  { id: 'c6', name: '医疗健康', level: 1, parentId: null },
  { id: 'c6-1', name: '挂号诊疗', level: 2, parentId: 'c6' },
  { id: 'c6-2', name: '药品器械', level: 2, parentId: 'c6' },
  { id: 'c6-3', name: '体检疫苗', level: 2, parentId: 'c6' },
  { id: 'c6-4', name: '保险医疗', level: 2, parentId: 'c6' },

  // 学习教育
  { id: 'c7', name: '学习教育', level: 1, parentId: null },
  { id: 'c7-1', name: '课程培训', level: 2, parentId: 'c7' },
  { id: 'c7-2', name: '考试认证', level: 2, parentId: 'c7' },
  { id: 'c7-3', name: '书籍资料', level: 2, parentId: 'c7' },
  { id: 'c7-4', name: '软件会员', level: 2, parentId: 'c7' },

  // 人情往来
  { id: 'c8', name: '人情往来', level: 1, parentId: null },
  { id: 'c8-1', name: '礼品红包', level: 2, parentId: 'c8' },
  { id: 'c8-2', name: '请客吃饭', level: 2, parentId: 'c8' },
  { id: 'c8-3', name: '赡养长辈', level: 2, parentId: 'c8' },
  { id: 'c8-4', name: '慈善捐赠', level: 2, parentId: 'c8' },

  // 金融保险
  { id: 'c9', name: '金融保险', level: 1, parentId: null },
  { id: 'c9-1', name: '储蓄理财', level: 2, parentId: 'c9' },
  { id: 'c9-2', name: '保险缴费', level: 2, parentId: 'c9' },
  { id: 'c9-3', name: '贷款利息', level: 2, parentId: 'c9' },
  { id: 'c9-4', name: '投资亏损', level: 2, parentId: 'c9' },

  // 其他支出
  { id: 'c10', name: '其他支出', level: 1, parentId: null },
  { id: 'c10-1', name: '罚款赔偿', level: 2, parentId: 'c10' },
  { id: 'c10-2', name: '遗失补办', level: 2, parentId: 'c10' },
  { id: 'c10-3', name: '其他杂项', level: 2, parentId: 'c10' }
]

export function getLevel1Categories(): Category[] {
  return categories.filter((c) => c.level === 1)
}

export function getLevel2Categories(parentId: string): Category[] {
  return categories.filter((c) => c.level === 2 && c.parentId === parentId)
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id)
}

export function getCategoryByName(name: string): Category | undefined {
  return categories.find((c) => c.name === name)
}
