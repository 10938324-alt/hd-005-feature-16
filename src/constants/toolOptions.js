export const TOOL_CATEGORIES = [
  '电动工具',
  '户外装备',
  '家居用品',
  '维修工具',
  '厨房电器',
  '影音设备',
  '其他'
];

export const TOOL_CONDITIONS = ['全新', '九成新', '良好', '有使用痕迹', '需谨慎使用'];

export const TOOL_STATUSES = ['可借用', '已借出', '维护中'];

export const PRICING_TYPES = ['免费', '押金', '日租'];

export const SHARE_COUNT_RANGES = [
  { label: '0-5 次', value: '0-5', min: 0, max: 5 },
  { label: '6-15 次', value: '6-15', min: 6, max: 15 },
  { label: '16 次以上', value: '16+', min: 16, max: Infinity }
];

export const GOOD_RATE_RANGES = [
  { label: '90% 以上', value: '90+', min: 90, max: 100 },
  { label: '80%-89%', value: '80-89', min: 80, max: 89 },
  { label: '70%-79%', value: '70-79', min: 70, max: 79 },
  { label: '60%-69%', value: '60-69', min: 60, max: 69 },
  { label: '60% 以下', value: 'below-60', min: 0, max: 59 }
];

export const INITIAL_TOOLS = [
  {
    id: 'tool-drill',
    name: '博世冲击电钻',
    category: '电动工具',
    condition: '良好',
    location: '海棠苑 3 号楼',
    pricing: '押金50元',
    availability: '周末 9:00-18:00',
    contact: '王师傅 13800001111',
    photo: '',
    status: '可借用',
    ownerName: '王建国',
    shareCount: 12,
    borrowerReviews: [
      { id: 'br-1', rating: 5, text: '沟通准时，工具归还干净。', reviewer: '王建国', createdAt: '2026-05-18' }
    ],
    ownerReviews: [
      { id: 'or-1', rating: 5, text: '电钻很稳，钻墙效率高。', reviewer: '李女士', createdAt: '2026-05-12' },
      { id: 'or-2', rating: 4, text: '配件齐全，借还方便。', reviewer: '陈先生', createdAt: '2026-05-30' }
    ],
    createdAt: '2026-05-01T09:00:00.000Z'
  },
  {
    id: 'tool-ladder',
    name: '折叠人字梯',
    category: '家居用品',
    condition: '九成新',
    location: '梧桐里南区',
    pricing: '免费借用',
    availability: '工作日晚上或周日全天',
    contact: '赵女士 微信 zhao-tools',
    photo: '',
    status: '已借出',
    ownerName: '赵敏',
    shareCount: 18,
    borrowerReviews: [],
    ownerReviews: [
      { id: 'or-3', rating: 5, text: '梯子很稳，搬运也方便。', reviewer: '周阿姨', createdAt: '2026-04-20' },
      { id: 'or-4', rating: 5, text: '邻里共享很省心。', reviewer: '刘先生', createdAt: '2026-05-06' }
    ],
    createdAt: '2026-04-10T14:30:00.000Z'
  },
  {
    id: 'tool-projector',
    name: '便携投影仪',
    category: '影音设备',
    condition: '良好',
    location: '星河湾东门',
    pricing: '日租10元',
    availability: '提前一天预约',
    contact: '林同学 18600002222',
    photo: '',
    status: '可借用',
    ownerName: '林晨',
    shareCount: 9,
    borrowerReviews: [],
    ownerReviews: [
      { id: 'or-5', rating: 4, text: '画面清楚，适合家庭观影。', reviewer: '孙先生', createdAt: '2026-05-25' }
    ],
    createdAt: '2026-05-15T19:20:00.000Z'
  }
];
