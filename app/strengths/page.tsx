'use client'

import {
  Shield,
  Zap,
  Tag,
  Smile,
  Cpu,
  UserCog,
  Users,
  Store,
  ShieldCheck,
  Bot,
  Search,
  BadgeCheck,
  Share2,
  MessageCircle,
  Sparkles,
  BarChart3,
  Brain,
  Code2,
  TrendingUp,
  Briefcase,
  GraduationCap,
  Globe,
} from 'lucide-react'

/* ── 五大竞争优势 ── */
const strengths = [
  {
    icon: Zap,
    title: '创新"新电商"平台 · 爆发式增长',
    color: 'orange' as const,
    desc: '全面整合"新电商"核心特性，将社交网络作为高效获客和互动工具，实现低成本有机流量和指数级增长。',
    highlights: [
      { icon: TrendingUp, text: 'GMV：2017年¥1412亿 → 截至2018Q2前12个月¥2621亿' },
      { icon: Users, text: '活跃买家：2017年2.45亿 → 截至2018Q2前12个月3.44亿' },
      { icon: Store, text: '活跃商家：截至2018Q2前12个月达170万+' },
      { icon: Share2, text: '社交裂变带来低成本有机流量，买家主动分享以获得更优惠的拼团价格' },
    ],
    note: '2015年至2017年间，已从直销模式全面转型为marketplace模式',
  },
  {
    icon: Tag,
    title: '极致性价比 · 严格品控',
    color: 'gold' as const,
    desc: '庞大且高活跃的买家基础吸引商家入驻，规模效应促使商家提供更有竞争力的定价和定制化产品，形成正向循环。',
    highlights: [
      { icon: ShieldCheck, text: '商家入驻前需缴纳保证金，金额按商品品类而定' },
      { icon: Bot, text: 'AI智能审核系统在商品上架前筛查合规性' },
      { icon: Search, text: '持续语义分析买家评价，实时监测商品描述准确性' },
      { icon: BadgeCheck, text: '专项团队随机匿名下单验货，违规商家先行赔付买家' },
    ],
    note: '商家合规记录、销量、评价共同影响排名和曝光度',
  },
  {
    icon: Smile,
    title: '趣味互动购物体验 · 高活跃买家基础',
    color: 'orange' as const,
    desc: '有意识地将平台打造为"虚拟集市"式浏览体验，区别于传统搜索式"商品索引"模式。分享和拼团行为本身带来发现与购物的乐趣。',
    highlights: [
      { icon: Sparkles, text: '探索式购物体验，买家浏览、发现全品类商品并互动' },
      { icon: MessageCircle, text: '轻松分享商品信息给亲友，组团享受更优惠价格' },
      { icon: Users, text: '2017年活跃买家2.45亿 → 截至2018年6月达3.44亿' },
      { icon: TrendingUp, text: 'MAU：2017Q4的1.41亿 → 2018Q2的1.95亿' },
    ],
    note: '互动式社交购物体验有效维持和驱动买家参与度和忠诚度',
  },
  {
    icon: Cpu,
    title: '技术驱动 · 自主研发',
    color: 'blue' as const,
    desc: '安全可靠的技术是公司基石。自主研发的技术基础设施无缝连接买家与商家，支撑业务增长，最大限度减少对第三方商业软件的依赖。',
    highlights: [
      { icon: Brain, text: '大数据分析：基于采购行为和使用模式进行预测建模' },
      { icon: Bot, text: 'AI/机器学习：个性化推荐、用户画像、智能客服' },
      { icon: Code2, text: '700+工程师团队，100+专注算法设计与开发' },
      { icon: BarChart3, text: '分布式计算基础设施，高效处理数十亿数据和百万级分析维度' },
    ],
    note: '工程师多为研究生学历，曾任职于Google、Microsoft及中国领先互联网公司',
  },
  {
    icon: UserCog,
    title: '资深管理团队',
    color: 'blue' as const,
    desc: '管理团队拥有丰富的电商、社交网络和工程背景。创始人黄峥是连续创业者，团队核心成员跟随十余年。',
    highlights: [
      { icon: Briefcase, text: '黄峥：2004年加入Google总部任软件工程师，后参与创建Google中国' },
      { icon: Globe, text: '先后创办欧酷网（B2C电子产品平台，2010年售出）和寻梦游戏工作室' },
      { icon: GraduationCap, text: '数据科学背景，在ACM SIGMOD、ICML等顶级会议发表数据挖掘论文' },
      { icon: Users, text: '顾问团包括前高盛总裁John Thornton、嘉里物流主席杨荣文、AI专家陆奇' },
    ],
    note: '员工平均年龄约26岁，年轻且充满创业激情',
  },
]

/* ── 增长战略 ── */
const strategies = [
  {
    icon: Users,
    title: '扩大买家规模与参与度',
    desc: '加大营销投入吸引新买家，引入更多互动功能提升参与度，拓展用户多样性和人口覆盖面',
  },
  {
    icon: Store,
    title: '拓展商品品类与供给',
    desc: '利用庞大的活跃买家基础和品牌吸引新商家，深化与商家合作帮助其更好地理解和服务买家',
  },
  {
    icon: ShieldCheck,
    title: '提升品牌认知 · 坚持品控',
    desc: '扩大线上线下营销提升平台认知度，持续实施严格品控措施以巩固买家信任',
  },
  {
    icon: Cpu,
    title: '强化技术能力',
    desc: '持续开发自有软件系统，升级商家SaaS工具，建设标准化品控系统，提升运营效率',
  },
  {
    icon: Globe,
    title: '战略投资与扩展',
    desc: '选择性寻求与业务互补的战略投资、联盟和并购机会，适时拓展国际市场',
  },
  {
    icon: GraduationCap,
    title: '吸引与留住人才',
    desc: '持续投入大量资源招揽顶尖人才，特别是具有技术背景和大型互联网公司经验的工程师',
  },
]

/* ── 竞争格局 ── */
const competitionFactors = [
  '庞大且活跃的买家基础',
  '趣味互动式购物体验',
  '电商与社交网络的无缝连接',
  '平台商品的价格竞争力',
  '吸引和留住商家的能力',
  '商品质量与品类丰富度',
  '品牌认知度与市场声誉',
  '管理团队的经验与专业度',
]

const competitors = [
  { label: '大型综合电商', desc: '阿里巴巴、京东等全品类电商平台', color: 'red' as const },
  { label: '传统线下零售', desc: '大型实体零售商及连锁商超', color: 'slate' as const },
  { label: '垂直品类电商', desc: '专注特定商品品类的电商平台', color: 'blue' as const },
]

export default function StrengthsPage() {
  return (
    <div className="p-8 space-y-8">
      {/* ── 页眉 ── */}
      <div>
        <h1 className="text-2xl font-bold text-pdd-navy flex items-center gap-2">
          <Shield size={22} className="text-pdd-accent" />
          竞争优势
        </h1>
        <p className="text-pdd-muted text-sm mt-1">
          拼多多核心竞争力、增长战略与竞争格局 · 招股书 BUSINESS 章节
        </p>
      </div>

      {/* ── 五大竞争优势 ── */}
      <div className="space-y-5">
        {strengths.map((s, i) => {
          const colorMap = {
            orange: {
              border: 'border-pdd-accent/25',
              bg: 'bg-orange-50/40',
              iconBg: 'bg-pdd-accent/15',
              iconText: 'text-pdd-accent',
              badge: 'bg-pdd-accent/10 text-pdd-accent',
              bulletIcon: 'text-pdd-accent',
            },
            gold: {
              border: 'border-pdd-gold/30',
              bg: 'bg-amber-50/40',
              iconBg: 'bg-pdd-gold/15',
              iconText: 'text-pdd-gold',
              badge: 'bg-pdd-gold/10 text-pdd-gold',
              bulletIcon: 'text-pdd-gold',
            },
            blue: {
              border: 'border-pdd-blue/20',
              bg: 'bg-blue-50/30',
              iconBg: 'bg-pdd-blue/10',
              iconText: 'text-pdd-blue',
              badge: 'bg-pdd-blue/10 text-pdd-blue',
              bulletIcon: 'text-pdd-blue',
            },
          }
          const c = colorMap[s.color]
          return (
            <div key={i} className={`bg-white rounded-xl border ${c.border} p-5`}>
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl ${c.iconBg} flex items-center justify-center shrink-0 mt-0.5`}>
                  <s.icon size={20} className={c.iconText} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${c.badge}`}>
                      优势 {i + 1}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-pdd-navy mb-1.5">{s.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">{s.desc}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {s.highlights.map((h, j) => (
                      <div key={j} className="flex items-start gap-2">
                        <h.icon size={13} className={`${c.bulletIcon} mt-0.5 shrink-0`} />
                        <p className="text-xs text-slate-600 leading-relaxed">{h.text}</p>
                      </div>
                    ))}
                  </div>

                  {s.note && (
                    <p className="text-[10px] text-pdd-muted mt-3 border-t border-pdd-border/50 pt-2">
                      {s.note}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* ── 增长战略 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-1">增长战略</h2>
        <p className="text-xs text-pdd-muted mb-5">Our Strategies — 六大战略方向</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {strategies.map((s, i) => (
            <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/30 p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-pdd-accent/10 flex items-center justify-center">
                  <s.icon size={16} className="text-pdd-accent" />
                </div>
                <p className="text-sm font-semibold text-pdd-navy">{s.title}</p>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── 竞争格局 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-1">竞争格局</h2>
        <p className="text-xs text-pdd-muted mb-5">Competition — 中国电商行业竞争激烈</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* 竞争维度 */}
          <div>
            <p className="text-xs font-medium text-pdd-navy mb-3">八大竞争维度</p>
            <div className="space-y-2">
              {competitionFactors.map((factor, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-pdd-accent/10 flex items-center justify-center shrink-0">
                    <span className="text-[10px] font-bold text-pdd-accent">{i + 1}</span>
                  </div>
                  <p className="text-xs text-slate-600">{factor}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 竞争对手类型 */}
          <div>
            <p className="text-xs font-medium text-pdd-navy mb-3">主要竞争对手类型</p>
            <div className="space-y-3">
              {competitors.map((comp, i) => {
                const colorCls = {
                  red: 'border-red-200/60 bg-red-50/30',
                  slate: 'border-slate-200 bg-slate-50/30',
                  blue: 'border-blue-200/50 bg-blue-50/30',
                }
                const dotCls = {
                  red: 'bg-red-400',
                  slate: 'bg-slate-400',
                  blue: 'bg-blue-400',
                }
                return (
                  <div key={i} className={`rounded-lg border p-3 ${colorCls[comp.color]}`}>
                    <div className="flex items-center gap-2 mb-0.5">
                      <div className={`w-2 h-2 rounded-full ${dotCls[comp.color]}`} />
                      <p className="text-sm font-medium text-pdd-navy">{comp.label}</p>
                    </div>
                    <p className="text-xs text-slate-500 ml-4">{comp.desc}</p>
                  </div>
                )
              })}
            </div>
            <p className="text-[10px] text-pdd-muted mt-3">
              拼多多认为，凭借创新的商业模式、庞大的买家基础、技术实力和优秀的管理团队，能够有效应对竞争。
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
