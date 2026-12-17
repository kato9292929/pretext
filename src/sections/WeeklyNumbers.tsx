import { motion } from 'motion/react'
import { SectionEyebrow } from '../primitives'
import { useLang, type Lang, type Localized } from '../i18n'

/* This week's numbers (all run dates UTC). Shares in the purchase card are
   within the 80 endpoints we bought from, not the whole market. */

type Row = { label: Localized; value: string; sub?: string }
type Card = {
  source: string
  date: Localized
  big: string
  bigLabel: Localized
  rows: Row[]
  note?: Localized
}

const CARDS: Card[] = [
  {
    source: 'x402 Endpoint',
    date: { ja: 'カタログ・2026年12月16日', en: 'Catalog · Dec 16, 2026', zh: '目录・2026年12月16日' },
    big: '332,308',
    bigLabel: { ja: '掲載エンドポイント', en: 'Listed endpoints', zh: '收录端点' },
    rows: [{ label: { ja: '掲載ホスト', en: 'Listed hosts', zh: '收录主机' }, value: '24,916' }],
  },
  {
    source: 'Seller Probe',
    date: { ja: '無料の測定・2026年12月16日', en: 'Free check · Dec 16, 2026', zh: '免费测量・2026年12月16日' },
    big: '4,961',
    bigLabel: { ja: '払える 402 を返したホスト', en: 'Hosts returning a payable 402', zh: '返回可支付 402 的主机' },
    rows: [
      { label: { ja: '測定したホスト', en: 'Hosts measured', zh: '已测量主机' }, value: '23,413' },
      { label: { ja: '払える 402 の割合', en: 'Share with a payable 402', zh: '可支付 402 的比例' }, value: '21.2%' },
      { label: { ja: 'そのうち 1コール $0.05 以下', en: 'Of those, $0.05 or less per call', zh: '其中每次调用 $0.05 以下' }, value: '4,275' },
      { label: { ja: 'トンネルの一時ホスト名', en: 'Temporary tunnel hostnames', zh: '隧道临时主机名' }, value: '12,744', sub: '54.4%' },
    ],
    note: {
      ja: '払える 402：Solana・Base 本番の公式 USDC で、提示の項目がそろったもの',
      en: 'Payable 402: official USDC on Solana or Base mainnet, with every required field',
      zh: '可支付 402：Solana・Base 主网的官方 USDC，且所需字段齐全',
    },
  },
]

// Purchase results, Dec 14 (31 providers, 80 endpoints)
const BUY: { code: string; label: Localized; n: number; tone: string }[] = [
  { code: 'C3', label: { ja: '届いた・説明どおり', en: 'Delivered, as described', zh: '已交付・与说明一致' }, n: 34, tone: 'bg-fg/90' },
  { code: 'C2', label: { ja: '届いた・説明と違う', en: 'Delivered, not as described', zh: '已交付・与说明不符' }, n: 5, tone: 'bg-fg/55' },
  { code: 'C4', label: { ja: '届いた・形は確認できない', en: 'Delivered, shape not checkable', zh: '已交付・无法确认格式' }, n: 4, tone: 'bg-fg/35' },
  { code: 'C1', label: { ja: '払ったが届かない', en: 'Paid, not delivered', zh: '已付款但未交付' }, n: 0, tone: 'bg-fg/20' },
  { code: 'B1–B4', label: { ja: '送金に至らなかった', en: 'Payment not completed', zh: '未完成转账' }, n: 22, tone: 'bg-fg/20' },
  { code: 'A1–A2', label: { ja: '決済の前に止めた', en: 'Stopped before paying', zh: '付款前停止' }, n: 14, tone: 'bg-fg/10' },
  { code: '—', label: { ja: '判定なし', en: 'No verdict', zh: '无判定' }, n: 1, tone: 'bg-fg/5' },
]
const BUY_TOTAL = 80
// measured hosts (23,413) minus hosts returning a payable 402 (4,961)
const UNPAYABLE = '18,452'

const COPY: Record<Lang, { lead: string; unpayable: string; tag: string; asOf: string; buyDate: string; buyBig: string; buyScope: string; paid: string; paidValue: string }> = {
  ja: {
    lead: 'x402 市場の多くの API は、まだ正しく決済できる状態にありません。私たちは毎週 seller を KYA し、信頼性の高い x402 市場づくりを支援します。',
    unpayable: '払える 402 を返さなかったホスト',
    tag: '今週の数字',
    asOf: '実行日はいずれも UTC',
    buyDate: '購入による測定・2026年12月14日',
    buyBig: '説明どおり届いた（C3）',
    buyScope: '31事業者の 80 エンドポイント中。市場全体の割合ではありません',
    paid: '決済が確定した 43 件の支払い合計',
    paidValue: '約 0.49 USDC',
  },
  en: {
    lead: 'Many APIs in the x402 market still can’t be paid for correctly. Every week we run KYA on sellers to help build a trustworthy x402 market.',
    unpayable: 'Hosts not returning a payable 402',
    tag: 'This week',
    asOf: 'All run dates are UTC',
    buyDate: 'Purchase check · Dec 14, 2026',
    buyBig: 'Delivered as described (C3)',
    buyScope: 'Of 80 endpoints from 31 providers, not a market-wide rate',
    paid: 'Total paid across 43 settled payments',
    paidValue: '≈ 0.49 USDC',
  },
  zh: {
    lead: 'x402 市场中的许多 API 仍无法被正确支付。我们每周对 seller 进行 KYA，助力构建高可信度的 x402 市场。',
    unpayable: '未返回可支付 402 的主机',
    tag: '本周数据',
    asOf: '运行日期均为 UTC',
    buyDate: '购买测量・2026年12月14日',
    buyBig: '按说明交付（C3）',
    buyScope: '31 家提供方的 80 个端点中，并非全市场比例',
    paid: '43 笔已确认支付的合计金额',
    paidValue: '约 0.49 USDC',
  },
}

const ease = [0.22, 1, 0.36, 1] as const

function Head({ source, date }: { source: string; date: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <p className="text-sm font-semibold text-fg">{source}</p>
      <p className="text-[11px] text-fg/45">{date}</p>
    </div>
  )
}

export function WeeklyNumbers() {
  const { lang } = useLang()
  const t = COPY[lang]
  return (
    <div id="security" className="relative max-w-6xl mx-auto px-6 pt-14 md:pt-20">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease }}>
        <SectionEyebrow label="Security for Agent Payments" heading />
        <p className="mt-4 max-w-3xl text-sm md:text-base text-fg/70 leading-[1.8]">{t.lead}</p>
        <p className="mt-3 text-xs text-fg/45">{t.tag}・{t.asOf}</p>
      </motion.div>

      {/* Headline numbers, side by side, no frame */}
      <div className="mt-10 grid grid-cols-2 gap-6 md:gap-10 lg:grid-cols-3">
        {CARDS.map((c, i) => (
          <motion.div
            key={c.source}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease, delay: i * 0.08 }}
          >
            <p className="text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tight text-fg tabular-nums">{c.big}</p>
            <p className="mt-3 text-sm md:text-base text-fg/70">{c.bigLabel[lang]}</p>
            <p className="mt-1 text-[11px] text-fg/45">{c.source}・{c.date[lang]}</p>
          </motion.div>
        ))}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease, delay: 0.16 }}>
          <p className="text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tight text-[#F2545B] tabular-nums">{UNPAYABLE}</p>
          <p className="mt-3 text-sm md:text-base text-[#F2545B]/90">{t.unpayable}</p>
          <p className="mt-1 text-[11px] text-fg/45">Seller Probe・{CARDS[1].date[lang]}</p>
        </motion.div>
      </div>

      {/* Details */}
      <div className="mt-14 grid gap-10 border-t border-fg/10 pt-10 lg:grid-cols-3">
        {CARDS.map((c) => (
          <div key={c.source} className="flex flex-col">
            <Head source={c.source} date={c.date[lang]} />
            <dl className="mt-4 divide-y divide-fg/10 border-t border-fg/10">
              {[{ label: c.bigLabel, value: c.big }, ...c.rows].map((r) => (
                <div key={r.label.en} className="flex items-baseline justify-between gap-3 py-2.5">
                  <dt className="text-[13px] text-fg/60">{r.label[lang]}</dt>
                  <dd className="text-sm font-medium text-fg tabular-nums">
                    {r.value}
                    {'sub' in r && r.sub && <span className="ml-1.5 text-[11px] font-normal text-fg/45">{r.sub}</span>}
                  </dd>
                </div>
              ))}
            </dl>
            {c.note && <p className="mt-3 text-[11px] leading-[1.6] text-fg/45">{c.note[lang]}</p>}
          </div>
        ))}

        {/* Purchase check */}
        <div className="flex flex-col">
          <Head source="Seller Probe" date={t.buyDate} />
          <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-fg/5" aria-hidden="true">
            {BUY.filter((b) => b.n > 0).map((b) => (
              <span key={b.code} className={`${b.tone} border-r border-bg/60 last:border-r-0`} style={{ width: `${(b.n / BUY_TOTAL) * 100}%` }} />
            ))}
          </div>
          <dl className="mt-3 divide-y divide-fg/10 border-t border-fg/10">
            {BUY.map((b) => (
              <div key={b.code} className="flex items-baseline justify-between gap-3 py-1.5">
                <dt className="flex items-center gap-2 text-[12px] text-fg/60">
                  <span className={`h-2 w-2 shrink-0 rounded-full ${b.tone}`} />
                  <span className="font-mono text-[10px] text-fg/40">{b.code}</span>
                  {b.label[lang]}
                </dt>
                <dd className="text-[13px] font-medium text-fg tabular-nums">{b.n}</dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-3 py-1.5">
              <dt className="text-[12px] text-fg/60">{t.paid}</dt>
              <dd className="text-[13px] font-medium text-fg tabular-nums">{t.paidValue}</dd>
            </div>
          </dl>
          <p className="mt-3 text-[11px] leading-[1.6] text-fg/45">{t.buyScope}</p>
        </div>
      </div>
    </div>
  )
}
