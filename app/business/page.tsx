'use client'

import {
  ArrowRight,
  Search,
  Share2,
  ShoppingCart,
  Users,
  Store,
  TrendingUp,
  Package,
  Sparkles,
  Megaphone,
  UserPlus,
  ShoppingBag,
  MessageCircle,
  Tag,
  Smile,
  RefreshCw,
  Smartphone,
  Globe,
  Clock,
  Undo2,
  CheckCircle2,
  ShieldCheck,
  ClipboardCheck,
  BarChart3,
  Truck,
  Award,
  Eye,
  Bot,
  BadgeCheck,
  Tv,
  Gift,
  Target,
} from 'lucide-react'

/* ── 平台定位：传统电商 vs 拼多多 对比数据 ── */
const traditionalModel = {
  title: '传统电商',
  subtitle: '"货架式"搜索购物',
  steps: [
    { icon: Search, label: '搜索', desc: '用户主动搜索商品' },
    { icon: ShoppingBag, label: '筛选', desc: '按价格/销量排序' },
    { icon: ShoppingCart, label: '下单', desc: '独立完成购买' },
  ],
  traits: [
    { icon: Search, text: '"货架式"商品索引，搜索驱动' },
    { icon: Megaphone, text: '付费投放获客，获客成本高' },
    { icon: ShoppingCart, text: '独立购物，缺少社交互动' },
    { icon: Tag, text: '单一定价，无拼团优惠机制' },
  ],
}

const pddModel = {
  title: '拼多多',
  subtitle: '"虚拟集市"社交拼团',
  steps: [
    { icon: Sparkles, label: '发现', desc: '算法推荐+社交分享' },
    { icon: Share2, label: '分享', desc: '邀请好友拼团' },
    { icon: Users, label: '拼团', desc: '团购价完成交易' },
  ],
  traits: [
    { icon: Sparkles, text: '"虚拟集市"探索式购物体验' },
    { icon: UserPlus, text: '社交裂变自然增长，获客成本低' },
    { icon: MessageCircle, text: '互动式购物 + 社交传播' },
    { icon: Tag, text: '双轨定价：单独购买 / 拼团购买（更低价）' },
  ],
}

/* ── 两种购买方式 ── */
const purchaseModes = [
  {
    label: '单独购买',
    desc: '较高价格，更快发货',
    color: 'slate' as const,
  },
  {
    label: '拼团购买',
    desc: '更低价格，需满足成团人数',
    color: 'orange' as const,
    note: '2017年绝大部分交易为拼团购买',
  },
]

/* ── 正向飞轮（3节点三角形） ── */
const flywheel = [
  { icon: Users, label: '大量活跃买家', desc: '3.44亿年活跃买家' },
  { icon: Store, label: '吸引商户入驻', desc: '170万+活跃商家' },
  { icon: Tag, label: '更低价格 + 定制产品', desc: '规模效应驱动的双重优势' },
]

/* ── 核心指标 ── */
const metrics = [
  { label: '活跃买家', value: '3.44亿', sub: '截至2018Q2前12个月', icon: Users },
  { label: '活跃商家', value: '170万+', sub: '截至2018Q2前12个月', icon: Store },
  { label: 'GMV', value: '¥2621亿', sub: '截至2018Q2前12个月', icon: TrendingUp },
  { label: '总订单量', value: '75亿', sub: '截至2018Q2前12个月', icon: Package },
]

/* ── 买家端：流量来源 ── */
const trafficSources = [
  {
    icon: Share2,
    label: '口碑裂变',
    desc: '买家通过社交网络分享拼团链接，邀请亲友参与，新买家再次向更广泛的社交圈传播',
    tag: '核心渠道',
    highlight: true,
  },
  {
    icon: Smartphone,
    label: '微信小程序',
    desc: '嵌入微信的轻量入口，界面与独立APP一致，商品和商家完全相同，降低使用门槛',
    tag: '轻量入口',
    highlight: false,
  },
  {
    icon: Globe,
    label: '品牌营销引流',
    desc: '线上线下品牌推广活动带来新用户关注，转化为平台直接访问流量',
    tag: '辅助渠道',
    highlight: false,
  },
]

/* ── 买家端：拼团流程 ── */
const teamPurchaseSteps = [
  { icon: Sparkles, label: '发现商品', desc: '浏览平台或社交分享' },
  { icon: ShoppingCart, label: '发起拼团', desc: '选择拼团购买选项' },
  { icon: Share2, label: '分享邀请', desc: '发至微信/QQ邀请好友' },
  { icon: Users, label: '好友加入', desc: '社交圈内裂变传播' },
  { icon: Clock, label: '24h成团', desc: '限时达到最低人数' },
  { icon: CheckCircle2, label: '订单确认', desc: '成团后确认发货' },
]

/* ── 买家端指标 ── */
const buyerMetrics = [
  { label: '年活跃买家', value: '3.44亿', sub: '截至2018年6月前12个月', icon: Users },
  { label: '月活用户 (MAU)', value: '1.95亿', sub: '2018年Q2', icon: Smartphone },
  { label: '总订单量', value: '75亿', sub: '截至2018年6月前12个月', icon: Package },
]

/* ── 商家端：入驻与品控流程 ── */
const merchantSteps = [
  { icon: ClipboardCheck, label: '注册审核', desc: '提交资质，平台审核准入' },
  { icon: ShieldCheck, label: '缴纳保证金', desc: '金额按商品品类而定' },
  { icon: Bot, label: 'AI审核商品', desc: 'AI筛查商品描述合规性' },
  { icon: Eye, label: '上架销售', desc: '商品信息发布，开始接单' },
  { icon: Search, label: '持续监控', desc: '语义分析买家评价，实时监测' },
  { icon: BadgeCheck, label: '随机抽检', desc: '专项团队匿名下单验货' },
]

/* ── 商家端：服务 ── */
const merchantServices = [
  {
    icon: Megaphone,
    label: '在线营销服务',
    desc: '付费商家的商品在搜索结果中优先展示，获得更高曝光',
  },
  {
    icon: BarChart3,
    label: '大数据分析',
    desc: '基于买家行为和消费模式，帮助商家深入了解目标客群',
  },
  {
    icon: Truck,
    label: '供应链优化',
    desc: '利用AI和大数据实现需求预测，优化全链路供应效率',
  },
]

/* ── 营销策略 ── */
const organicGrowth = [
  { icon: Share2, text: '拼团机制本身即获客工具，买家为享受低价主动邀请亲友' },
  { icon: Users, text: '新买家继续向更广泛的社交圈传播，形成指数级增长' },
  { icon: MessageCircle, text: '社交信任关系提升转化率，熟人推荐比广告更有效' },
  { icon: TrendingUp, text: '获客成本远低于传统电商的付费投放模式' },
]

const brandPromotion = [
  { icon: Tv, label: '电视综艺赞助', desc: '2017年成为《中国新歌声》官方赞助商，全国级品牌曝光' },
  { icon: Megaphone, label: '全国电视广告', desc: '在主流电视网络投放广告，提升品牌认知度' },
  { icon: Gift, label: '优惠券激励', desc: '定期发放优惠券刺激买家活跃度和复购率' },
  { icon: Store, label: '线下商家活动', desc: '面向商家举办线下推广活动，巩固平台品牌形象' },
]

export default function BusinessPage() {
  return (
    <div className="p-8 space-y-8">
      {/* ── 页眉 ── */}
      <div>
        <h1 className="text-2xl font-bold text-pdd-navy flex items-center gap-2">
          <Store size={22} className="text-pdd-accent" />
          业务模式
        </h1>
        <p className="text-pdd-muted text-sm mt-1">
          拼多多核心业务模式与竞争优势分析 · 招股书 BUSINESS 章节
        </p>
      </div>

      {/* ── "Costco + Disneyland" 愿景 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-4">平台定位</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
          {/* Costco */}
          <div className="rounded-xl border border-pdd-gold/40 bg-amber-50/40 p-4 flex gap-4 items-start">
            <div className="w-12 h-12 rounded-xl bg-pdd-gold/20 flex items-center justify-center shrink-0">
              <Tag size={22} className="text-pdd-gold" />
            </div>
            <div>
              <p className="text-sm font-semibold text-pdd-navy">"Costco"</p>
              <p className="text-xs text-pdd-muted mt-0.5">极致性价比</p>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                聚合海量消费者需求，形成规模效应，推动商户提供更具竞争力的定价和定制化产品，实现真正的 value-for-money
              </p>
            </div>
          </div>
          {/* Disneyland */}
          <div className="rounded-xl border border-pdd-accent/30 bg-orange-50/40 p-4 flex gap-4 items-start">
            <div className="w-12 h-12 rounded-xl bg-pdd-accent/15 flex items-center justify-center shrink-0">
              <Smile size={22} className="text-pdd-accent" />
            </div>
            <div>
              <p className="text-sm font-semibold text-pdd-navy">"Disneyland"</p>
              <p className="text-xs text-pdd-muted mt-0.5">购物娱乐性</p>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                将购物从工具化搜索转变为社交互动的"虚拟集市"体验，拼团分享本身带来发现和购物的乐趣
              </p>
            </div>
          </div>
        </div>
        <p className="text-[10px] text-pdd-muted text-center mt-1">
          — 黄峥致股东信：拼多多是"Costco"与"Disneyland"的结合体
        </p>
      </div>

      {/* ── 对比信息图：传统电商 vs 拼多多 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-1">模式对比</h2>
        <p className="text-xs text-pdd-muted mb-5">
          从"搜索式货架"到"社交拼团集市"的范式转换
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* ── 传统电商 ── */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-slate-200 flex items-center justify-center">
                <ShoppingCart size={16} className="text-slate-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700">{traditionalModel.title}</p>
                <p className="text-[10px] text-slate-400">{traditionalModel.subtitle}</p>
              </div>
            </div>

            {/* 购物流程 */}
            <div className="flex items-center justify-between mb-5">
              {traditionalModel.steps.map((step, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center mb-1">
                      <step.icon size={18} className="text-slate-500" />
                    </div>
                    <p className="text-xs font-medium text-slate-600">{step.label}</p>
                    <p className="text-[10px] text-slate-400 text-center max-w-[80px]">{step.desc}</p>
                  </div>
                  {i < traditionalModel.steps.length - 1 && (
                    <ArrowRight size={14} className="text-slate-300 mx-1 mb-5" />
                  )}
                </div>
              ))}
            </div>

            {/* 特征 */}
            <div className="space-y-2.5 border-t border-slate-200 pt-3">
              {traditionalModel.traits.map((t, i) => (
                <div key={i} className="flex items-start gap-2">
                  <t.icon size={14} className="text-slate-400 mt-0.5 shrink-0" />
                  <p className="text-xs text-slate-500">{t.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── 拼多多 ── */}
          <div className="rounded-xl border border-pdd-accent/30 bg-orange-50/40 p-5 relative">
            {/* 推荐标签 */}
            <div className="absolute -top-2.5 right-4 bg-pdd-accent text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
              新电商模式
            </div>

            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-pdd-accent/15 flex items-center justify-center">
                <Users size={16} className="text-pdd-accent" />
              </div>
              <div>
                <p className="text-sm font-semibold text-pdd-navy">{pddModel.title}</p>
                <p className="text-[10px] text-pdd-accent">{pddModel.subtitle}</p>
              </div>
            </div>

            {/* 购物流程 */}
            <div className="flex items-center justify-between mb-5">
              {pddModel.steps.map((step, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-pdd-accent/15 flex items-center justify-center mb-1">
                      <step.icon size={18} className="text-pdd-accent" />
                    </div>
                    <p className="text-xs font-medium text-pdd-navy">{step.label}</p>
                    <p className="text-[10px] text-pdd-muted text-center max-w-[80px]">{step.desc}</p>
                  </div>
                  {i < pddModel.steps.length - 1 && (
                    <ArrowRight size={14} className="text-pdd-accent/40 mx-1 mb-5" />
                  )}
                </div>
              ))}
            </div>

            {/* 特征 */}
            <div className="space-y-2.5 border-t border-pdd-accent/20 pt-3">
              {pddModel.traits.map((t, i) => (
                <div key={i} className="flex items-start gap-2">
                  <t.icon size={14} className="text-pdd-accent mt-0.5 shrink-0" />
                  <p className="text-xs text-slate-600">{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── 两种购买方式 ── */}
        <div className="mt-5 pt-4 border-t border-pdd-border/50">
          <p className="text-xs font-medium text-pdd-navy mb-3">两种购买方式</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {purchaseModes.map((mode, i) => (
              <div
                key={i}
                className={`rounded-lg border p-3 ${
                  mode.color === 'orange'
                    ? 'border-pdd-accent/30 bg-orange-50/30'
                    : 'border-slate-200 bg-slate-50/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className={`text-sm font-medium ${mode.color === 'orange' ? 'text-pdd-accent' : 'text-slate-600'}`}>
                    {mode.label}
                  </p>
                  {mode.color === 'orange' && (
                    <span className="text-[10px] bg-pdd-accent/10 text-pdd-accent px-2 py-0.5 rounded-full font-medium">
                      主流
                    </span>
                  )}
                </div>
                <p className="text-xs text-pdd-muted mt-1">{mode.desc}</p>
                {'note' in mode && mode.note && (
                  <p className="text-[10px] text-pdd-accent mt-1.5">{mode.note}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── 正向飞轮 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-1">正向飞轮</h2>
        <p className="text-xs text-pdd-muted mb-5">Virtuous Cycle — 规模效应驱动的增长循环</p>

        {/* 三角形飞轮 */}
        <div className="flex justify-center">
          <div className="relative w-[420px] h-[380px]">
            {/* 中心文字 */}
            <div className="absolute inset-0 flex items-center justify-center -mt-2">
              <div className="text-center">
                <RefreshCw size={20} className="text-pdd-accent mx-auto mb-1" />
                <p className="text-xs font-semibold text-pdd-navy">增长飞轮</p>
              </div>
            </div>

            {/* 顶部：大量买家 */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 text-center">
              <div className="w-12 h-12 rounded-full bg-pdd-accent/10 border-2 border-pdd-accent/30 flex items-center justify-center mx-auto mb-1.5">
                <Users size={20} className="text-pdd-accent" />
              </div>
              <p className="text-sm font-semibold text-pdd-navy">大量活跃买家</p>
              <p className="text-[10px] text-pdd-muted">3.44亿年活跃买家</p>
            </div>

            {/* 右下：吸引商户 */}
            <div className="absolute bottom-0 right-2 w-40 text-center">
              <div className="w-12 h-12 rounded-full bg-pdd-accent/10 border-2 border-pdd-accent/30 flex items-center justify-center mx-auto mb-1.5">
                <Store size={20} className="text-pdd-accent" />
              </div>
              <p className="text-sm font-semibold text-pdd-navy">吸引商户入驻</p>
              <p className="text-[10px] text-pdd-muted">170万+活跃商家</p>
            </div>

            {/* 左下：更低价格+定制产品 */}
            <div className="absolute bottom-0 left-2 w-40 text-center">
              <div className="w-12 h-12 rounded-full bg-pdd-accent/10 border-2 border-pdd-accent/30 flex items-center justify-center mx-auto mb-1.5">
                <Tag size={20} className="text-pdd-accent" />
              </div>
              <p className="text-sm font-semibold text-pdd-navy">更低价格+定制产品</p>
              <p className="text-[10px] text-pdd-muted">规模效应驱动的双重优势</p>
            </div>

            {/* 三角形弧线箭头 */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 420 380" fill="none">
              <defs>
                <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                  <path d="M 0 0 L 8 3 L 0 6 Z" fill="#e8651a" fillOpacity="0.5" />
                </marker>
              </defs>
              {/* 顶部 → 右下（买家吸引商户） */}
              <path
                d="M 270 80 Q 360 140 340 260"
                stroke="#e8651a"
                strokeWidth="2"
                strokeOpacity="0.3"
                strokeLinecap="round"
                fill="none"
                markerEnd="url(#arrowhead)"
              />
              {/* 右下 → 左下（商户提供低价+定制） */}
              <path
                d="M 280 310 Q 210 350 140 310"
                stroke="#e8651a"
                strokeWidth="2"
                strokeOpacity="0.3"
                strokeLinecap="round"
                fill="none"
                markerEnd="url(#arrowhead)"
              />
              {/* 左下 → 顶部（低价吸引更多买家） */}
              <path
                d="M 80 260 Q 60 140 150 80"
                stroke="#e8651a"
                strokeWidth="2"
                strokeOpacity="0.3"
                strokeLinecap="round"
                fill="none"
                markerEnd="url(#arrowhead)"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* ── 核心运营指标 ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <div key={i} className="bg-white rounded-xl border border-pdd-border p-4">
            <div className="flex items-center gap-2 mb-2">
              <m.icon size={14} className="text-pdd-accent" />
              <p className="text-[10px] text-pdd-muted uppercase tracking-wide">{m.label}</p>
            </div>
            <p className="text-xl font-bold text-pdd-navy">{m.value}</p>
            <p className="text-[10px] text-pdd-muted mt-0.5">{m.sub}</p>
          </div>
        ))}
      </div>

      {/* ══════════════════════════════════════════════
          买家端
         ══════════════════════════════════════════════ */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-1">买家端</h2>
        <p className="text-xs text-pdd-muted mb-5">Our Buyers — 流量来源、拼团机制与关键指标</p>

        {/* ── 流量来源 ── */}
        <p className="text-xs font-medium text-pdd-navy mb-3">流量来源</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {trafficSources.map((src, i) => (
            <div
              key={i}
              className={`rounded-xl border p-4 ${
                src.highlight
                  ? 'border-pdd-accent/30 bg-orange-50/40'
                  : 'border-slate-200 bg-slate-50/30'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  src.highlight ? 'bg-pdd-accent/15' : 'bg-slate-200'
                }`}>
                  <src.icon size={16} className={src.highlight ? 'text-pdd-accent' : 'text-slate-500'} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-pdd-navy">{src.label}</p>
                  <span className={`text-[10px] font-medium ${
                    src.highlight ? 'text-pdd-accent' : 'text-pdd-muted'
                  }`}>{src.tag}</span>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{src.desc}</p>
            </div>
          ))}
        </div>

        {/* ── 拼团机制流程 ── */}
        <div className="border-t border-pdd-border/50 pt-5 mb-6">
          <p className="text-xs font-medium text-pdd-navy mb-4">拼团购买流程</p>
          <div className="flex flex-wrap items-start justify-center gap-1">
            {teamPurchaseSteps.map((step, i) => (
              <div key={i} className="flex items-center gap-1">
                <div className="flex flex-col items-center w-20">
                  <div className="w-10 h-10 rounded-full bg-pdd-accent/10 border-2 border-pdd-accent/25 flex items-center justify-center mb-1.5">
                    <step.icon size={18} className="text-pdd-accent" />
                  </div>
                  <p className="text-xs font-medium text-pdd-navy text-center">{step.label}</p>
                  <p className="text-[10px] text-pdd-muted text-center leading-tight mt-0.5">{step.desc}</p>
                </div>
                {i < teamPurchaseSteps.length - 1 && (
                  <ArrowRight size={12} className="text-pdd-accent/30 mt-[-20px]" />
                )}
              </div>
            ))}
          </div>
          {/* 未成团说明 */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-1.5">
              <Undo2 size={12} className="text-slate-400" />
              <p className="text-[10px] text-slate-500">24小时内未成团 → 自动全额退款</p>
            </div>
          </div>
        </div>

        {/* ── 买家端指标 ── */}
        <div className="border-t border-pdd-border/50 pt-5">
          <p className="text-xs font-medium text-pdd-navy mb-3">关键指标</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {buyerMetrics.map((m, i) => (
              <div key={i} className="rounded-lg border border-pdd-border bg-slate-50/30 p-3">
                <div className="flex items-center gap-2 mb-1.5">
                  <m.icon size={14} className="text-pdd-accent" />
                  <p className="text-[10px] text-pdd-muted">{m.label}</p>
                </div>
                <p className="text-lg font-bold text-pdd-navy">{m.value}</p>
                <p className="text-[10px] text-pdd-muted mt-0.5">{m.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════
          商家端
         ══════════════════════════════════════════════ */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-1">商家端</h2>
        <p className="text-xs text-pdd-muted mb-5">Our Merchants — 入驻流程、品控体系与增值服务</p>

        {/* ── 入驻与品控流程 ── */}
        <p className="text-xs font-medium text-pdd-navy mb-4">入驻与品控流程</p>
        <div className="flex flex-wrap items-start justify-center gap-1 mb-4">
          {merchantSteps.map((step, i) => (
            <div key={i} className="flex items-center gap-1">
              <div className="flex flex-col items-center w-24">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-1.5 ${
                  i < 4
                    ? 'bg-pdd-blue/10 border-2 border-pdd-blue/20'
                    : 'bg-red-50 border-2 border-red-200/50'
                }`}>
                  <step.icon size={18} className={i < 4 ? 'text-pdd-blue' : 'text-red-400'} />
                </div>
                <p className="text-xs font-medium text-pdd-navy text-center">{step.label}</p>
                <p className="text-[10px] text-pdd-muted text-center leading-tight mt-0.5">{step.desc}</p>
              </div>
              {i < merchantSteps.length - 1 && (
                <ArrowRight size={12} className="text-slate-300 mt-[-20px]" />
              )}
            </div>
          ))}
        </div>
        {/* 违规处罚 */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="flex items-center gap-1.5 rounded-lg border border-red-200/60 bg-red-50/40 px-3 py-1.5">
            <ShieldCheck size={12} className="text-red-400" />
            <p className="text-[10px] text-red-500">违规处罚：先行赔付买家 + 降低商家排名与曝光</p>
          </div>
        </div>

        {/* ── 商家增值服务 ── */}
        <div className="border-t border-pdd-border/50 pt-5 mb-5">
          <p className="text-xs font-medium text-pdd-navy mb-3">增值服务</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {merchantServices.map((svc, i) => (
              <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/30 p-4">
                <div className="w-8 h-8 rounded-lg bg-pdd-blue/10 flex items-center justify-center mb-2">
                  <svc.icon size={16} className="text-pdd-blue" />
                </div>
                <p className="text-sm font-semibold text-pdd-navy mb-1">{svc.label}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── 商家端指标 ── */}
        <div className="border-t border-pdd-border/50 pt-5">
          <p className="text-xs font-medium text-pdd-navy mb-3">关键指标</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="rounded-lg border border-pdd-border bg-slate-50/30 p-3">
              <div className="flex items-center gap-2 mb-1.5">
                <Store size={14} className="text-pdd-accent" />
                <p className="text-[10px] text-pdd-muted">活跃商家</p>
              </div>
              <p className="text-lg font-bold text-pdd-navy">170万+</p>
              <p className="text-[10px] text-pdd-muted mt-0.5">截至2018年6月前12个月</p>
            </div>
            <div className="rounded-lg border border-pdd-border bg-slate-50/30 p-3">
              <div className="flex items-center gap-2 mb-1.5">
                <Award size={14} className="text-pdd-accent" />
                <p className="text-[10px] text-pdd-muted">品控机制</p>
              </div>
              <p className="text-lg font-bold text-pdd-navy">AI+人工</p>
              <p className="text-[10px] text-pdd-muted mt-0.5">AI审核 + 语义分析 + 随机抽检</p>
            </div>
            <div className="rounded-lg border border-pdd-border bg-slate-50/30 p-3">
              <div className="flex items-center gap-2 mb-1.5">
                <TrendingUp size={14} className="text-pdd-accent" />
                <p className="text-[10px] text-pdd-muted">GMV</p>
              </div>
              <p className="text-lg font-bold text-pdd-navy">¥2621亿</p>
              <p className="text-[10px] text-pdd-muted mt-0.5">截至2018年6月前12个月</p>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════
          营销策略
         ══════════════════════════════════════════════ */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-1">营销策略</h2>
        <p className="text-xs text-pdd-muted mb-5">Marketing — 社交裂变为核心、品牌推广为辅助的双引擎模型</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* ── 自然增长（核心引擎） ── */}
          <div className="rounded-xl border border-pdd-accent/30 bg-orange-50/40 p-5 relative">
            <div className="absolute -top-2.5 right-4 bg-pdd-accent text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
              核心引擎
            </div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-pdd-accent/15 flex items-center justify-center">
                <Target size={16} className="text-pdd-accent" />
              </div>
              <div>
                <p className="text-sm font-semibold text-pdd-navy">社交裂变 · 自然增长</p>
                <p className="text-[10px] text-pdd-accent">低成本有机流量</p>
              </div>
            </div>
            <div className="space-y-3">
              {organicGrowth.map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <item.icon size={14} className="text-pdd-accent mt-0.5 shrink-0" />
                  <p className="text-xs text-slate-600 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── 品牌推广（辅助引擎） ── */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-slate-200 flex items-center justify-center">
                <Megaphone size={16} className="text-slate-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700">品牌推广 · 辅助引擎</p>
                <p className="text-[10px] text-slate-400">提升品牌认知度</p>
              </div>
            </div>
            <div className="space-y-3">
              {brandPromotion.map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-md bg-slate-200/70 flex items-center justify-center shrink-0 mt-0.5">
                    <item.icon size={14} className="text-slate-500" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-700">{item.label}</p>
                    <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
