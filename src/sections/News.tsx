import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { SectionEyebrow } from '../primitives'
import { useLang, type Lang, type Localized } from '../i18n'

type NewsItem = {
  href: string
  image: string // put the file in public/news/
  tag: Localized
  title: Localized
  date?: string // e.g. '2026-09-01'
  summary?: Localized // shown only on the lead (first) item
  source?: string // link label on the lead item (default: PR TIMES)
}

// Newest first. The first item is the large lead; the rest (up to 4) list on the right.
const NEWS: NewsItem[] = [
  {
    href: 'https://finance.yahoo.co.jp/news/detail/bd3466c812e226b16a53be609e6686e816e5fa4e',
    image: '/news/yahoo-agentpay402.jpg',
    tag: { ja: 'メディア掲載', en: 'Media', zh: '媒体报道' },
    title: {
      ja: 'AIエージェントとの会話からJPYCでデータ購入、x402株式会社が決済に対応',
      en: 'Buying data with JPYC from a conversation with an AI agent: x402 Inc. adds the payment',
      zh: '在与 AI 智能体的对话中用 JPYC 购买数据，x402 Inc. 支持该支付',
    },
    date: '2026-12-01',
    source: 'CoinPost / Yahoo!ファイナンス',
  },
  {
    href: 'https://prtimes.jp/main/html/rd/p/000000008.000188987.html',
    image: '/news/agentpay402-jpyc.jpg',
    tag: { ja: 'プレスリリース', en: 'Press release', zh: '新闻稿' },
    title: {
      ja: 'x402株式会社、ClaudeやMuseの会話からx402に対応したデータを購入できる「AgentPay402 MCP」α版においてJPYC on Polygonによる決済機能の提供を開始',
      en: 'x402 Inc. adds JPYC payments on Polygon to AgentPay402 MCP (Alpha), letting Claude and Muse users buy x402 data with a yen stablecoin',
      zh: 'x402 Inc. 在 “AgentPay402 MCP” Alpha 版中开始提供 JPYC on Polygon 支付功能，可在 Claude 或 Muse 的对话中购买支持 x402 的数据',
    },
    date: '2026-11-30',
  },
  {
    href: 'https://prtimes.jp/main/html/rd/p/000000007.000188987.html',
    image: '/news/agentpay402.jpg',
    tag: { ja: 'プレスリリース', en: 'Press release', zh: '新闻稿' },
    title: {
      ja: 'x402株式会社、Claudeの会話からx402に対応した有料APIを1回ごとに購入できる「AgentPay402 MCP on Solana/Base」α版を公開',
      en: 'x402 Inc. launches the alpha of “AgentPay402 MCP on Solana/Base”, buying x402 paid APIs one request at a time from a Claude conversation',
      zh: 'x402 Inc. 发布 “AgentPay402 MCP on Solana/Base” Alpha 版，可在 Claude 对话中按次购买支持 x402 的付费 API',
    },
    date: '2026-11-27',
  },
  {
    href: 'https://prtimes.jp/main/html/rd/p/000000006.000188987.html',
    image: '/news/bccc.jpg',
    tag: { ja: 'プレスリリース', en: 'Press release', zh: '新闻稿' },
    title: {
      ja: 'x402株式会社、一般社団法人ブロックチェーン推進協会（BCCC）に入会',
      en: 'x402 Inc. joins the Blockchain Collaborative Consortium (BCCC)',
      zh: 'x402 Inc. 加入区块链推进协会（BCCC）',
    },
    date: '2026-10-30',
  },
  {
    href: 'https://prtimes.jp/main/html/rd/p/000000005.000188987.html',
    image: '/news/fintech.jpg',
    tag: { ja: 'プレスリリース', en: 'Press release', zh: '新闻稿' },
    title: {
      ja: 'x402株式会社、一般社団法人Fintech協会にベンチャー会員として入会',
      en: 'x402 Inc. joins the Fintech Association of Japan as a venture member',
      zh: 'x402 Inc. 以创业企业会员身份加入日本 Fintech 协会',
    },
    date: '2026-10-14',
  },
  {
    href: 'https://prtimes.jp/main/html/rd/p/000000004.000188987.html',
    image: '/news/jba.jpg',
    date: '2026-09-25',
    tag: { ja: 'プレスリリース', en: 'Press release', zh: '新闻稿' },
    title: {
      ja: 'x402株式会社、一般社団法人日本ブロックチェーン協会（JBA）にシルバー会員として入会',
      en: 'x402 Inc. joins the Japan Blockchain Association (JBA) as a silver member',
      zh: 'x402 Inc. 以白银会员身份加入日本区块链协会（JBA）',
    },
  },
  {
    href: 'https://prtimes.jp/main/html/rd/p/000000002.000188987.html',
    image: '/news/jcba.jpg',
    date: '2026-09-04',
    tag: { ja: 'プレスリリース', en: 'Press release', zh: '新闻稿' },
    title: {
      ja: 'x402株式会社、一般社団法人日本暗号資産ビジネス協会（JCBA）に準会員として入会',
      en: 'x402 Inc. joins the Japan Cryptoasset Business Association (JCBA) as an associate member',
      zh: 'x402 Inc. 以准会员身份加入日本加密资产商业协会（JCBA）',
    },
  },
]

// Text-only articles, listed in the right column under the image articles. Newest first.
type TextItem = { href: string; tag: string; title: Localized }

const TEXT_ITEMS: TextItem[] = [
  {
    href: 'https://note.com/x402inc/n/n724349b09132',
    tag: 'Stripe / Card',
    title: {
      ja: 'Stripe Crypto × Link単回利用カード：クリプトカードを通じたエージェント決済におけるステーブルコインの利活用',
      en: 'Stripe Crypto × Link single-use cards: using stablecoins for agent payments through crypto cards',
      zh: 'Stripe Crypto × Link 一次性卡：通过加密卡在智能体支付中运用稳定币',
    },
  },
  {
    href: 'https://note.com/x402inc/n/n7599f46ae293',
    tag: 'Market',
    title: {
      ja: 'AIエージェントは「使う」から「何を買わせるか」へ——2026年の経営論点から見える次の調達市場',
      en: 'AI agents shift from “using them” to “what to let them buy” — the next procurement market seen through 2026 management issues',
      zh: 'AI 智能体从“使用”转向“让它买什么”——从 2026 年的经营议题看下一个采购市场',
    },
  },
  {
    href: 'https://note.com/x402inc/n/nef92962033bc',
    tag: 'Class 3 / 4',
    title: {
      ja: 'カードはエージェントを自律化しない——委任を安全に設計するClass 3と、x402が入るClass 4の境界',
      en: 'Cards don’t make agents autonomous — the boundary between Class 3 (safe delegation) and Class 4 (where x402 enters)',
      zh: '银行卡无法让智能体实现自主——安全设计委托的 Class 3 与 x402 进入的 Class 4 之间的边界',
    },
  },
  {
    href: 'https://note.com/x402inc/n/nfe72adaf9b89',
    tag: 'x402 Data',
    title: {
      ja: 'x402の出来高52.7Mの分解：スクリーニング後の商取引25.62Mとエージェント由来0.6〜7.5%（TRM Labs, 2026-09）',
      en: 'Breaking down x402’s 52.7M volume: 25.62M in commerce after screening, 0.6–7.5% agent-originated (TRM Labs, 2026-09)',
      zh: '拆解 x402 的 52.7M 交易量：筛选后的商业交易 25.62M，源自智能体的占 0.6〜7.5%（TRM Labs, 2026-09）',
    },
  },
  {
    href: 'https://note.com/x402inc/n/n3fb3ec112b4d',
    tag: 'OSD / Japan',
    title: {
      ja: '日本株 Weekly Selection：Q2決算に集中する半導体サプライチェーン10銘柄のdated catalyst',
      en: 'Japan stocks Weekly Selection: dated catalysts for 10 semiconductor supply-chain names reporting Q2',
      zh: '日本股票 Weekly Selection：集中发布 Q2 财报的 10 只半导体供应链股票的 dated catalyst',
    },
  },
]

const MAX_ITEMS = 5
const ease = [0.22, 1, 0.36, 1] as const

function Tag({ label }: { label: string }) {
  return (
    <span
      className="inline-block text-[11px] px-2 py-0.5 rounded border text-gold"
      style={{ borderColor: 'rgb(var(--gold) / 0.4)' }}
    >
      {label}
    </span>
  )
}

// Dates are plain calendar dates (JST); format from the string so the viewer's time zone can't shift the day.
function formatDate(date: string, lang: Lang) {
  const [y, m, d] = date.split('-').map(Number)
  if (lang === 'ja' || lang === 'zh') return `${y}年${m}月${d}日`
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return `${months[m - 1]} ${d}, ${y}`
}

export function News() {
  const { lang } = useLang()
  const [lead, ...rest] = NEWS.slice(0, MAX_ITEMS)
  if (!lead) return null
  return (
    <section id="updates" className="relative z-10 max-w-6xl mx-auto px-6 py-14 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease }}
      >
        <SectionEyebrow label="Update" tag={({ ja: '最新情報', en: 'Latest', zh: '最新动态' } satisfies Localized)[lang]} heading />
      </motion.div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        {/* Lead article */}
        <motion.a
          href={lead.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="group block"
        >
          <div className="overflow-hidden rounded-xl border border-fg/10">
            <img
              src={lead.image}
              alt=""
              className="block w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
          <div className="mt-5">
            <Tag label={lead.tag[lang]} />
          </div>
          <h3 className="mt-4 border-l-2 border-gold pl-4 text-xl md:text-2xl font-semibold leading-[1.5] text-fg group-hover:text-gold transition-colors">
            {lead.title[lang]}
          </h3>
          {lead.date && <p className="mt-3 text-xs text-fg/45">{formatDate(lead.date, lang)}</p>}
          {lead.summary && (
            <p className="mt-4 text-sm text-fg/60 leading-[1.8]">{lead.summary[lang]}</p>
          )}
          <span className="mt-4 inline-flex items-center gap-1 text-xs text-fg/50 group-hover:text-gold transition-colors">
            {lead.source ?? 'PR TIMES'}
            <ArrowUpRight className="w-3 h-3" />
          </span>
        </motion.a>

        {/* Other articles */}
        <div className="flex flex-col divide-y divide-fg/10">
          {rest.map((n, i) => (
            <motion.a
              key={n.href}
              href={n.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease, delay: i * 0.06 }}
              className="group grid grid-cols-[88px_1fr] sm:grid-cols-[96px_1fr] gap-3 py-2.5 first:pt-0"
            >
              <div className="self-start overflow-hidden rounded-lg border border-fg/10">
                <img
                  src={n.image}
                  alt=""
                  className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div>
                <p className="border-l-2 border-gold/70 pl-3 text-[13px] font-semibold leading-[1.55] text-fg line-clamp-2 group-hover:text-gold transition-colors">
                  {n.title[lang]}
                </p>
                {n.date && <p className="mt-1 pl-3 text-[11px] text-fg/45">{formatDate(n.date, lang)}</p>}
              </div>
            </motion.a>
          ))}
          {TEXT_ITEMS.map((n) => (
            <a
              key={n.href}
              href={n.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-2 py-1.5 first:pt-0"
            >
              <span className="flex-1">
                <span className="text-[10px] font-mono text-gold">
                  {n.tag}
                </span>
                <span title={n.title[lang]} className="mt-0.5 text-xs text-fg/80 leading-[1.6] line-clamp-1 group-hover:text-gold transition-colors">
                  {n.title[lang]}
                </span>
              </span>
              <ArrowUpRight className="mt-0.5 w-3 h-3 shrink-0 text-fg/35 group-hover:text-gold transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
