import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { SectionEyebrow } from '../primitives'
import { CountUp } from '../components/CountUp'
import { useLang, type Lang, type Localized } from '../i18n'

/* This week's numbers (all run dates UTC). Shares in the purchase card are
   within the endpoints we bought from, not the whole market. */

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

// Purchase results. Rows follow Seller Probe criteria v3; counts come from
// https://probe.x402jp.com/data/curated.json (runs[]). The Dec 28 run is built in;
// after each weekly purchase the page reads the newest run from that file.
type Counts = Record<string, number>
type Run = { date: string; endpoints: number; counts: Counts }
const sum = (c: Counts, keys: string[]) => keys.reduce((n, k) => n + (c[k] ?? 0), 0)
const ROWS: { code: string; keys: string[]; label: Localized; tone: string }[] = [
  { code: 'C3', keys: ['C3'], label: { ja: '届いた・説明どおり', en: 'Delivered, as described', zh: '已交付・与说明一致' }, tone: 'bg-fg/90' },
  { code: 'C2', keys: ['C2'], label: { ja: '届いた・説明と違う', en: 'Delivered, not as described', zh: '已交付・与说明不符' }, tone: 'bg-fg/55' },
  { code: 'C4', keys: ['C4'], label: { ja: '届いた・形は確認できない', en: 'Delivered, shape not checkable', zh: '已交付・无法确认格式' }, tone: 'bg-fg/35' },
  { code: 'C1', keys: ['C1'], label: { ja: '払ったが届かない', en: 'Paid, not delivered', zh: '已付款但未交付' }, tone: 'bg-fg/20' },
  { code: 'B1–B4', keys: ['B1', 'B2', 'B3', 'B4'], label: { ja: '送金に至らなかった', en: 'Payment not completed', zh: '未完成转账' }, tone: 'bg-fg/20' },
  { code: 'A1–A3', keys: ['A1', 'A2', 'A3'], label: { ja: '決済の前に止めた', en: 'Stopped before paying', zh: '付款前停止' }, tone: 'bg-fg/10' },
  { code: '—', keys: ['not_measured'], label: { ja: '未測定（Probe 側で購入を試せていない）', en: 'Not measured (the Probe could not try the purchase)', zh: '未测量（Probe 未能尝试购买）' }, tone: 'bg-zinc-500' },
]
// Built-in run (Dec 28): 29 providers, 59 settled, about 0.64 USDC paid
const BASE_RUN: Run = { date: '2026-12-28', endpoints: 73, counts: { A1: 0, A2: 2, A3: 2, B1: 0, B2: 3, B3: 5, B4: 0, C1: 0, C2: 6, C3: 47, C4: 6, not_measured: 2 } }
const CURATED = 'https://probe.x402jp.com/data/curated.json'

function useLatestRun(): Run {
  const [run, setRun] = useState<Run>(BASE_RUN)
  useEffect(() => {
    let live = true
    fetch(CURATED)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        const runs: Run[] = Array.isArray(d?.runs) ? d.runs : []
        const latest = runs.filter((x) => x?.date && x?.counts && x?.endpoints).sort((x, y) => (x.date < y.date ? 1 : -1))[0]
        if (live && latest && latest.date > BASE_RUN.date) setRun(latest)
      })
      .catch(() => {})
    return () => {
      live = false
    }
  }, [])
  return run
}

function runDate(date: string, lang: Lang) {
  const [y, m, d] = date.split('-').map(Number)
  if (lang === 'en') return `${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1]} ${d}, ${y}`
  return `${y}年${m}月${d}日`
}
// measured hosts (23,413) minus hosts returning a payable 402 (4,961)
const UNPAYABLE = '18,452'

const COPY: Record<Lang, { lead: string; unpayable: string; tag: string; asOf: string; buyDate: string; buyBig: string; buyScope: string; buyScopeN: (n: number) => string; paid: string; paidValue: string }> = {
  ja: {
    lead: 'x402 市場の多くの API は、まだ正しく決済できる状態にありません。x402 Seller Probe は、実際の USDC で毎週テスト購入してデータが届くかを確かめ、代金の入金先のアドレスとArkhamのページへのリンクを公開（KYA）します。信頼性の高い x402 市場づくりを支援します。',
    unpayable: '払える 402 を返さなかったホスト',
    tag: '今週の数字',
    asOf: '実行日はいずれも UTC',
    buyDate: '購入による測定・',
    buyBig: '説明どおり届いた（C3）',
    buyScope: '29事業者の 73 エンドポイント中。市場全体の割合ではありません',
    buyScopeN: (n) => `${n} エンドポイント中。市場全体の割合ではありません`,
    paid: '決済が確定した 59 件の支払い合計',
    paidValue: '約 0.64 USDC',
  },
  en: {
    lead: 'Many APIs in the x402 market still can’t be paid for correctly. Every week, x402 Seller Probe makes test purchases in real USDC to check that data arrives, and publishes each seller’s receiving address with a link to its Arkham page (KYA). This helps build a trustworthy x402 market.',
    unpayable: 'Hosts not returning a payable 402',
    tag: 'This week',
    asOf: 'All run dates are UTC',
    buyDate: 'Purchase check · ',
    buyBig: 'Delivered as described (C3)',
    buyScope: 'Of 73 endpoints from 29 providers, not a market-wide rate',
    buyScopeN: (n) => `Of ${n} endpoints, not a market-wide rate`,
    paid: 'Total paid across 59 settled payments',
    paidValue: '≈ 0.64 USDC',
  },
  zh: {
    lead: 'x402 市场中的许多 API 仍无法被正确支付。x402 Seller Probe 每周使用真实 USDC 进行测试购买，确认数据是否送达，并公开收款地址及其 Arkham 页面链接（KYA），助力构建高可信度的 x402 市场。',
    unpayable: '未返回可支付 402 的主机',
    tag: '本周数据',
    asOf: '运行日期均为 UTC',
    buyDate: '购买测量・',
    buyBig: '按说明交付（C3）',
    buyScope: '29 家提供方的 73 个端点中，并非全市场比例',
    buyScopeN: (n) => `${n} 个端点中，并非全市场比例`,
    paid: '59 笔已确认支付的合计金额',
    paidValue: '约 0.64 USDC',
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
  const run = useLatestRun()
  const base = run.date === BASE_RUN.date
  const rows = ROWS.map((r) => ({ ...r, n: sum(run.counts, r.keys) })).map((r) => (r.code === 'A1–A3' && !(run.counts.A3 > 0) ? { ...r, code: 'A1–A2' } : r))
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
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease, delay: i * 0.15 }}
          >
            <p className="text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tight text-fg tabular-nums"><CountUp value={c.big} delay={i * 150} /></p>
            <p className="mt-3 text-sm md:text-base text-fg/70">{c.bigLabel[lang]}</p>
            <p className="mt-1 text-[11px] text-fg/45">{c.source}・{c.date[lang]}</p>
          </motion.div>
        ))}
        <motion.div initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.9, ease, delay: 0.3 }}>
          <p className="text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tight text-[#F2545B] tabular-nums"><CountUp value={UNPAYABLE} delay={300} /></p>
          <p className="mt-3 text-sm md:text-base text-[#F2545B]/90">{t.unpayable}</p>
          <p className="mt-1 text-[11px] text-fg/45">Seller Probe・{CARDS[1].date[lang]}</p>
        </motion.div>
      </div>

      {/* Details */}
      <div className="mt-14 grid gap-10 border-t border-fg/10 pt-10 lg:grid-cols-3">
        {CARDS.map((c, k) => (
          <motion.div key={c.source} className="flex flex-col" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, ease, delay: k * 0.12 }}>
            <Head source={c.source} date={c.date[lang]} />
            <dl className="mt-4 divide-y divide-fg/10 border-t border-fg/10">
              {[{ label: c.bigLabel, value: c.big }, ...c.rows].map((r) => (
                <div key={r.label.en} className="flex items-baseline justify-between gap-3 py-2.5">
                  <dt className="text-[13px] text-fg/60">{r.label[lang]}</dt>
                  <dd className="text-sm font-medium text-fg tabular-nums">
                    <CountUp value={r.value} duration={1100} />
                    {'sub' in r && r.sub && <span className="ml-1.5 text-[11px] font-normal text-fg/45">{r.sub}</span>}
                  </dd>
                </div>
              ))}
            </dl>
            {c.note && <p className="mt-3 text-[11px] leading-[1.6] text-fg/45">{c.note[lang]}</p>}
          </motion.div>
        ))}

        {/* Purchase check */}
        <motion.div className="flex flex-col" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, ease, delay: 0.24 }}>
          <Head source="Seller Probe" date={t.buyDate + runDate(run.date, lang)} />
          <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-fg/5" aria-hidden="true">
            {rows.filter((b) => b.n > 0).map((b) => (
              <span key={b.code} className={`${b.tone} border-r border-bg/60 last:border-r-0`} style={{ width: `${(b.n / run.endpoints) * 100}%` }} />
            ))}
          </div>
          <dl className="mt-3 divide-y divide-fg/10 border-t border-fg/10">
            {rows.map((b) => (
              <div key={b.code} className="flex items-baseline justify-between gap-3 py-1.5">
                <dt className="flex items-center gap-2 text-[12px] text-fg/60">
                  <span className={`h-2 w-2 shrink-0 rounded-full ${b.tone}`} />
                  <span className="font-mono text-[10px] text-fg/40">{b.code}</span>
                  {b.label[lang]}
                </dt>
                <dd className="text-[13px] font-medium text-fg tabular-nums"><CountUp value={b.n} duration={900} /></dd>
              </div>
            ))}
            {base && (
              <div className="flex items-baseline justify-between gap-3 py-1.5">
                <dt className="text-[12px] text-fg/60">{t.paid}</dt>
                <dd className="text-[13px] font-medium text-fg tabular-nums"><CountUp value={t.paidValue} duration={1100} /></dd>
              </div>
            )}
          </dl>
          <p className="mt-3 text-[11px] leading-[1.6] text-fg/45">{base ? t.buyScope : t.buyScopeN(run.endpoints)}</p>
        </motion.div>
      </div>
    </div>
  )
}
