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

// Newest first. The first item is the large lead; the rest list on the right.
const NEWS: NewsItem[] = [
  {
    href: 'https://prtimes.com/main/html/rd/p/000000016.000188987.html',
    image: '/news/agentpay-multichain.jpg',
    tag: { ja: 'プレスリリース', en: 'Press release', zh: '新闻稿' },
    title: {
      ja: 'x402株式会社、ClaudeやMuseの会話からデータを購入できる「AgentPay402 MCP」α版において各ウォレット及びマルチチェーン対応による承認型エージェント決済の提供を拡充',
      en: 'x402 Inc. expands approval-based agent payments with multi-wallet and multichain support in the alpha of AgentPay402 MCP, for buying data from Claude and Muse conversations',
      zh: 'x402 Inc. 在可于 Claude 或 Muse 对话中购买数据的 “AgentPay402 MCP” Alpha 版中，通过支持多种钱包和多链，扩充授权型智能体支付功能',
    },
    date: '2026-12-28',
  },
  {
    href: 'https://prtimes.com/main/html/rd/p/000000013.000188987.html',
    image: '/news/aa-autonomous.jpg',
    tag: { ja: 'プレスリリース', en: 'Press release', zh: '新闻稿' },
    title: {
      ja: 'x402株式会社、NansenとClaudeを活用した「x402 Autonomous Agent」α版で、x402対応データの購入から取引までの自律運用及び各エージェントごとのウォレット検証を開始',
      en: 'x402 Inc. begins autonomous operation from the purchase of x402-enabled data through trading, and per-agent wallet testing, in the alpha of x402 Autonomous Agent using Nansen and Claude',
      zh: 'x402 Inc. 在运用 Nansen 和 Claude 的 “x402 Autonomous Agent” Alpha 版中，开始从购买支持 x402 的数据到交易的自主运行，以及按智能体进行的钱包验证',
    },
    date: '2026-12-28',
  },
  {
    href: 'https://prtimes.com/main/html/rd/p/000000012.000188987.html',
    image: '/news/probe-kya.jpg',
    tag: { ja: 'プレスリリース', en: 'Press release', zh: '新闻稿' },
    title: {
      ja: 'x402株式会社、x402対応APIの決済分析サービス「x402 Seller Probe」において、Arkhamを活用したKYA機能を12月28日より開始',
      en: 'x402 Inc. to Launch KYA Using Arkham Data on December 28 for x402 Seller Probe, a Payment Analysis Service for x402 APIs',
      zh: 'x402 Inc. 于12月28日在 x402 API 支付分析服务“x402 Seller Probe”中推出基于 Arkham 数据的 KYA 功能',
    },
    date: '2026-12-28',
  },
  {
    href: 'https://prtimes.jp/main/html/rd/p/000000011.000188987.html',
    image: '/news/lightning.jpg',
    tag: { ja: 'プレスリリース', en: 'Press release', zh: '新闻稿' },
    title: {
      ja: 'x402株式会社、ClaudeやMuseの会話からデータを購入できる「AgentPay402 MCP」α版にてBitcoin Lightning Networkによる決済機能の提供を開始',
      en: 'x402 Inc. launches Bitcoin Lightning Network payments in the alpha of AgentPay402 MCP, for buying data from Claude and Muse conversations',
      zh: 'x402 Inc. 在可于 Claude 或 Muse 对话中购买数据的 “AgentPay402 MCP” Alpha 版中开始提供 Bitcoin Lightning Network 支付功能',
    },
    date: '2026-12-14',
  },
  {
    href: 'https://prtimes.jp/main/html/rd/p/000000010.000188987.html',
    image: '/news/edinet402.jpg',
    tag: { ja: 'プレスリリース', en: 'Press release', zh: '新闻稿' },
    title: {
      ja: 'x402株式会社、EDINETの開示書類をもとにしたx402対応の日本株データを1銘柄ごとにUSDC及びJPYCで購入できる「EDINET402」α版の提供を開始',
      en: 'x402 Inc. launches the alpha of EDINET402, an x402-enabled data API for buying EDINET disclosure data on Japanese stocks one ticker at a time in USDC or JPYC',
      zh: 'x402 Inc. 开始提供 “EDINET402” Alpha 版，可基于 EDINET 披露文件，以 USDC 或 JPYC 按单只股票购买支持 x402 的日本股票数据',
    },
    date: '2026-12-09',
  },
  {
    href: 'https://finance.yahoo.co.jp/news/detail/bd3466c812e226b16a53be609e6686e816e5fa4e',
    image: '/news/yahoo-agentpay402.jpg',
    tag: { ja: 'メディア掲載', en: 'Media', zh: '媒体报道' },
    title: {
      ja: '「AgentPay402 MCP」α版の取り組みをYahooニュースに掲載いただきました',
      en: 'Our work on the AgentPay402 MCP alpha was featured on Yahoo! News',
      zh: '“AgentPay402 MCP” Alpha 版的工作获 Yahoo 新闻刊载',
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

const MAX_ITEMS = 30
const IMAGE_ITEMS = 5 // lead + 4 with thumbnails; the rest are text only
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
  const [lead, ...others] = NEWS.slice(0, MAX_ITEMS)
  const rest = others.slice(0, IMAGE_ITEMS - 1)
  const textOnly = others.slice(IMAGE_ITEMS - 1)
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
          {textOnly.map((n) => (
            <a
              key={n.href}
              href={n.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-2 py-2.5"
            >
              <span className="flex-1">
                {n.date && <span className="block text-[11px] text-fg/45">{formatDate(n.date, lang)}</span>}
                <span title={n.title[lang]} className="mt-0.5 block text-[13px] text-fg/80 leading-[1.6] line-clamp-1 group-hover:text-gold transition-colors">
                  {n.title[lang]}
                </span>
              </span>
              <ArrowUpRight className="mt-1 w-3 h-3 shrink-0 text-fg/35 group-hover:text-gold transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
