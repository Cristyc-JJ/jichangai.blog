/**
 * Fixed 12-Brand Order Configuration for jichangai.blog (Phase 02)
 *
 * Rules:
 * - Top 3 featured brands are fixed: edgenova (01) -> jilianyun (02) -> lightyear (03).
 * - Remaining 9 brands strictly follow fixed order 04..12.
 * - Never auto-reorder by lowest price or personalized matching.
 */

export const FEATURED_ORDER = ['edgenova', 'jilianyun', 'lightyear'] as const;

export const FULL_BRAND_ORDER = [
  'edgenova',
  'jilianyun',
  'lightyear',
  'speedworld',
  'kuaili',
  'kosing',
  'yunjiexian',
  'dalaoyun',
  'huanqiuti',
  'shandianshu',
  'liulianyun',
  'shenxing',
] as const;

export type AirportSlug = (typeof FULL_BRAND_ORDER)[number];

/** Static billing cycle display order for /plans/ (per Phase 02 §09) */
export const PLAN_CYCLE_ORDER = ['月付', '季付', '半年付', '年付', '一次性'] as const;

export const RANKING_NOTICE =
  '本榜单按固定品牌顺序收录 12 家机场档案，其中边缘节点 EdgeNova 为本站旗舰主推，其余 11 家统一按固定序号展示。套餐价格与优惠码以进入注册后的当前结算页面为准，AI 兼容性均标注真实证据状态。';
