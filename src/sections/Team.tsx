import { createRef, useEffect, useRef, useState, type RefObject } from 'react'
import { motion } from 'motion/react'
import { ArrowDown, ShieldCheck } from 'lucide-react'
import { SectionEyebrow } from '../primitives'
import { useLang } from '../i18n'

/* CEO links (icons only) */
const svg = (d: string) => (
  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true"><path d={d} /></svg>
)
const SOCIAL: { name: string; href?: string; icon: JSX.Element }[] = [
  { name: 'note', href: 'https://note.com/x402inc', icon: <span className="text-[13px] font-bold leading-none">n</span> },
  { name: 'Telegram', href: 'https://t.me/kato_masa', icon: svg('M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z') },
  { name: 'X', href: 'https://x.com/kato_masa8', icon: svg('M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z') },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/katomasa/', icon: svg('M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z') },
]

/* Home: how x402 Inc. runs — a chief-of-staff agent
   (Muse), lead agents on each Agent Stack layer (ChatGPT / Claude Code),
   the "x402 Agentic Brain" learning loop, and the CEO. From the team diagram
   (x402_team.pdf); images in public/team/. */

const LAYERS = {
  ja: [
    { name: 'MAP', role: '発見', head: 'エンドポイントを日次で収集・正規化', items: ['x402対応エンドポイントのカタログ', '何が・いくらで買えるかを観測する'] },
    { name: 'CONSUME', role: '消費', head: 'per-callでオンチェーン決済し記録する', items: ['ERC-8004 identity を持つエージェント', '取引の形式を検証する instrument'] },
    { name: 'PRODUCE', role: 'データ生成', head: '独自データと検証可能な実績を作る', items: ['エージェント向けのデータ', '叩かれる側を観測する'] },
    { name: 'MARKET', role: '市場', head: '売り手を比べ、測る場を作る', items: ['買い手が条件を出し、売り手が競う（E5）', '売り手の402・決済・納品を外から測る（E4）'] },
  ],
  en: [
    { name: 'MAP', role: 'Discover', head: 'Collect and normalize endpoints daily', items: ['A catalog of x402 endpoints', 'Observe what can be bought, at what price'] },
    { name: 'CONSUME', role: 'Consume', head: 'Pay per call on-chain and record it', items: ['Agents with an ERC-8004 identity', 'An instrument that checks how trades are formed'] },
    { name: 'PRODUCE', role: 'Produce data', head: 'Build our own data and a verifiable record', items: ['Data made for agents', 'Observe the side that gets called'] },
    { name: 'MARKET', role: 'Market', head: 'Build a place to compare and measure sellers', items: ['Buyers post conditions; sellers compete (E5)', 'Measure sellers’ 402, payment and delivery from outside (E4)'] },
  ],
  zh: [
    { name: 'MAP', role: '发现', head: '每日收集并规范化端点', items: ['支持 x402 的端点目录', '观测能买到什么、价格多少'] },
    { name: 'CONSUME', role: '消费', head: '按次调用进行链上支付并记录', items: ['拥有 ERC-8004 identity 的智能体', '验证交易形式的 instrument'] },
    { name: 'PRODUCE', role: '数据生成', head: '生成独有数据和可验证的业绩', items: ['面向智能体的数据', '观测被调用的一方'] },
    { name: 'MARKET', role: '市场', head: '打造比较和评估卖方的场所', items: ['买方提出条件，卖方竞争（E5）', '从外部评估卖方的 402、支付与交付（E4）'] },
  ],
}

const COPY = {
  ja: {
    lead: 'Agent Stack の4層で常時稼働するエージェントで会社を動かしています。',
    cosLabel: 'チーフ・オブ・スタッフ・エージェント',
    cosBody: 'Muse：MAP・CONSUME・PRODUCE・MARKET の4層を統括する',
    cosItems: ['4層の決めること・レビューすることを、優先順位をつけて1か所にまとめる', '各レビューに成果物（データ・分析・決済記録）を付けて代表に渡す'],
    oversee: '統括する',
    leadsLabel: 'リードエージェント（Agent Stack の4層ごとに常時稼働／ChatGPT・Claude Code）',
    brainTitle: '学習ループ：「x402 Agentic Brain」',
    brainBody: ['システムは代表の好みを学び続け、代表の判断を「x402 Agentic Brain」に蒸留する', 'そのため、推薦と初稿は代表に届く前に良くなる', '目標：変更1件あたりの修正回数を減らす'],
    review: 'すべての変更は、人間のレビューとセキュリティチェックを通る',
    ceoNote: '決断・レビューの依頼はバッチでさばく。リードは、代表が考えていなかった論点も持ち帰る',
    arrowAsk: ['決断・レビューの依頼', 'バッチでさばく'],
    arrowBack: ['リードは、代表が考えていなかった', '論点も持ち帰る'],
    arrowLearn: ['代表の判断・好みを学習', '改善された推薦・初稿が戻る'],
  },
  en: {
    lead: 'Agents running around the clock on each of the four Agent Stack layers run the company.',
    cosLabel: 'Chief-of-staff agent',
    cosBody: 'Muse: oversees the four layers — MAP, CONSUME, PRODUCE and MARKET',
    cosItems: ['Gathers everything to decide or review across the four layers into one prioritized place', 'Hands each review to the founder with its output (data, analysis, payment records)'],
    oversee: 'Oversees',
    leadsLabel: 'Lead agents (always on, one per Agent Stack layer / ChatGPT · Claude Code)',
    brainTitle: 'Learning loop: “x402 Agentic Brain”',
    brainBody: ['The system keeps learning the founder’s preferences and distills the founder’s judgment into the “x402 Agentic Brain”', 'So recommendations and first drafts improve before they reach the founder', 'Goal: fewer revisions per change'],
    review: 'Every change goes through human review and a security check',
    ceoNote: 'Decisions and review requests are handled in batches. Leads also bring back points the founder had not considered',
    arrowAsk: ['Decision and review requests', 'handled in batches'],
    arrowBack: ['Leads also bring back points', 'the founder had not considered'],
    arrowLearn: ['Learns the founder’s judgment and taste', 'Better recommendations and drafts come back'],
  },
  zh: {
    lead: '公司由在 Agent Stack 四个层级上全天候运行的智能体来运营。',
    cosLabel: '幕僚长智能体',
    cosBody: 'Muse：统筹 MAP、CONSUME、PRODUCE、MARKET 四个层级',
    cosItems: ['将四个层级中需要决策和审阅的事项排好优先级，集中到一处', '为每项审阅附上成果物（数据、分析、支付记录）后交给创始人'],
    oversee: '统筹',
    leadsLabel: '主导智能体（按 Agent Stack 四个层级各自全天候运行／ChatGPT・Claude Code）',
    brainTitle: '学习循环：“x402 Agentic Brain”',
    brainBody: ['系统持续学习创始人的偏好，并将创始人的判断提炼进“x402 Agentic Brain”', '因此，推荐和初稿在送达创始人之前就已得到改进', '目标：减少每项变更的修改次数'],
    review: '所有变更都经过人工审阅和安全检查',
    ceoNote: '决策与审阅请求分批处理。主导智能体还会带回创始人未曾考虑到的问题',
    arrowAsk: ['决策与审阅请求', '分批处理'],
    arrowBack: ['主导智能体还会带回', '创始人未曾考虑到的问题'],
    arrowLearn: ['学习创始人的判断与偏好', '返回改进后的推荐与初稿'],
  },
}

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
})

function Down({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-3 text-xs text-fg/45">
      <ArrowDown className="h-4 w-4" />
      {label}
    </div>
  )
}

type Box = { left: number; right: number; top: number; bottom: number; cy: number; h: number }

/* Measures the boxes the arrows connect, relative to the diagram container,
   and keeps them current as the layout or images change. */
function useBoxes(container: RefObject<HTMLDivElement>, refs: Record<string, RefObject<HTMLDivElement>>) {
  const [boxes, setBoxes] = useState<Record<string, Box> | null>(null)
  useEffect(() => {
    const root = container.current
    if (!root) return
    // Layout offsets (not getBoundingClientRect), so the arrows stay right
    // under CSS zoom and transforms.
    const measure = () => {
      const out: Record<string, Box> = {}
      for (const [k, r] of Object.entries(refs)) {
        const el = r.current
        if (!el) return
        let x = 0
        let y = 0
        let n: HTMLElement | null = el
        while (n && n !== root) {
          x += n.offsetLeft
          y += n.offsetTop
          n = n.offsetParent as HTMLElement | null
        }
        const w = el.offsetWidth
        const h = el.offsetHeight
        out[k] = { left: x, right: x + w, top: y, bottom: y + h, cy: y + h / 2, h }
      }
      out.root = { left: 0, right: root.offsetWidth, top: 0, bottom: root.offsetHeight, cy: root.offsetHeight / 2, h: root.offsetHeight }
      setBoxes(out)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(root)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [container, refs])
  return boxes
}

/* The diagram's loops, drawn on lg screens:
   Muse ⇄ CEO (requests in batches), MAP lead → CEO (points brought back),
   Muse → learning loop → Muse (the founder's judgment is learned; better
   drafts come back). */
function Arrows({ b, t }: { b: Record<string, Box>; t: (typeof COPY)['ja'] }) {
  const { m, l, brain, ceo, root } = b
  const q = m
  const W = root.right
  const outer = 14
  const inner = 40
  const paths = {
    ask: `M ${q.left} ${q.cy} H ${inner} V ${ceo.top + ceo.h * 0.35} H ${ceo.left}`,
    back: `M ${l.left} ${l.cy} H ${outer} V ${ceo.top + ceo.h * 0.68} H ${ceo.left}`,
    learn: `M ${q.right} ${q.top + q.h * 0.35} H ${W - outer} V ${brain.top + brain.h * 0.68} H ${brain.right}`,
    give: `M ${brain.right} ${brain.top + brain.h * 0.32} H ${W - inner} V ${q.top + q.h * 0.68} H ${q.right}`,
  }
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
      <svg className="absolute inset-0 h-full w-full overflow-visible" fill="none">
        <defs>
          <marker id="team-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="rgb(var(--fg) / 0.6)" />
          </marker>
          <marker id="team-arrow-gold" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#E0A63A" />
          </marker>
        </defs>
        <path d={paths.ask} stroke="rgb(var(--fg) / 0.45)" strokeWidth="1.5" markerStart="url(#team-arrow)" markerEnd="url(#team-arrow)" />
        <path d={paths.back} stroke="rgb(var(--fg) / 0.45)" strokeWidth="1.5" markerEnd="url(#team-arrow)" />
        <path d={paths.learn} stroke="#E0A63A" strokeOpacity="0.85" strokeWidth="1.5" markerEnd="url(#team-arrow-gold)" />
        <path d={paths.give} stroke="#E0A63A" strokeOpacity="0.85" strokeWidth="1.5" markerEnd="url(#team-arrow-gold)" />
      </svg>
      <div className="absolute text-[11px] leading-[1.5] text-fg/55" style={{ left: inner + 8, top: q.cy - 40, width: q.left - inner - 16 }}>
        {t.arrowAsk.map((x) => <p key={x}>{x}</p>)}
      </div>
      <div className="absolute text-[11px] leading-[1.5] text-fg/55" style={{ left: outer + 8, top: ceo.top + ceo.h * 0.68 + 8, width: ceo.left - outer - 16 }}>
        {t.arrowBack.map((x) => <p key={x}>{x}</p>)}
      </div>
      <div className="absolute text-right text-[11px] leading-[1.5] text-[#E0A63A]" style={{ right: inner + 8, top: m.bottom + 10, width: W - m.right - inner - 16 + 120 }}>
        {t.arrowLearn.map((x) => <p key={x}>{x}</p>)}
      </div>
    </div>
  )
}

export function Team() {
  const { lang } = useLang()
  const t = COPY[lang]
  const layers = LAYERS[lang]
  const root = useRef<HTMLDivElement>(null)
  const [refs] = useState(() => ({
    m: createRef<HTMLDivElement>(),
    l: createRef<HTMLDivElement>(),
    brain: createRef<HTMLDivElement>(),
    ceo: createRef<HTMLDivElement>(),
  }))
  const boxes = useBoxes(root, refs)
  return (
    <section id="team" className="relative z-10 max-w-6xl mx-auto px-6 py-14 md:py-20">
      <motion.div {...fade()} className="max-w-2xl">
        <SectionEyebrow label="Team" tag="x402 Inc." heading />
        <p className="mt-6 text-fg/60 text-base leading-[1.7]">{t.lead}</p>
      </motion.div>

      {/* lg: side padding leaves room for the loop arrows */}
      <div ref={root} className="relative mt-10 lg:px-24">
        {boxes && <Arrows b={boxes} t={t} />}
        {/* chief of staff */}
        <motion.div ref={refs.m} {...fade(0.05)} className="liquid-glass mx-auto flex max-w-2xl items-center gap-5 rounded-2xl p-5">
          <img src="/team/muse.webp" alt="Muse" width={88} height={88} className="h-20 w-20 shrink-0 rounded-2xl object-cover md:h-[88px] md:w-[88px]" />
          <div>
            <p className="text-xs tracking-widest text-gold">{t.cosLabel}</p>
            <p className="mt-1 text-lg font-semibold text-fg">Muse</p>
            <p className="mt-1 text-sm text-fg/60">{t.cosBody}</p>
            <ul className="mt-2 space-y-1">
              {t.cosItems.map((x) => (
                <li key={x} className="flex gap-2 text-xs text-fg/50 leading-[1.6]">
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-fg/40" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
        <Down label={t.oversee} />

        {/* lead agents per layer */}
        <p className="text-center text-sm font-medium text-fg/75">{t.leadsLabel}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {layers.map((l, k) => (
            <motion.div key={l.name} ref={k === 0 ? refs.l : undefined} {...fade(k * 0.06)} className="liquid-glass rounded-2xl p-4 text-center">
              <div className="flex justify-center gap-2">
                <img src="/team/lead-chatgpt.webp" alt="ChatGPT" width={64} height={64} loading="lazy" className="h-16 w-16 rounded-xl object-cover" />
                <img src="/team/lead-claude-code.webp" alt="Claude Code" width={64} height={64} loading="lazy" className="h-16 w-16 rounded-xl object-cover" />
              </div>
              <p className="mt-3 text-sm font-semibold text-fg">
                {l.name}
                <span className="ml-1 text-fg/50">（{l.role}）</span>
              </p>
              <p className="mt-1 text-sm text-fg/80">{l.head}</p>
              {l.items.map((i) => (
                <p key={i} className="mt-1 text-xs text-fg/50 leading-[1.6]">{i}</p>
              ))}
            </motion.div>
          ))}
        </div>

        {/* learning loop + review */}
        <motion.div ref={refs.brain} {...fade()} className="mt-6 rounded-2xl border border-gold/40 bg-gold/[0.06] p-5 text-center">
          <p className="text-lg font-semibold text-fg">{t.brainTitle}</p>
          {t.brainBody.map((l) => (
            <p key={l} className="mt-1 text-sm text-fg/65">{l}</p>
          ))}
        </motion.div>
        <motion.div {...fade()} className="mt-4 flex items-center justify-center gap-2 rounded-2xl border border-fg/15 p-4 text-sm text-fg/75">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          {t.review}
        </motion.div>
        <Down label="" />

        {/* CEO */}
        <motion.div ref={refs.ceo} {...fade()} className="liquid-glass mx-auto flex max-w-xs items-center gap-4 rounded-2xl p-4">
          <img src="/team/ceo.webp" alt="Katomasa" width={56} height={56} className="h-14 w-14 shrink-0 rounded-xl object-cover" />
          <div>
            <p className="text-xs tracking-widest text-gold">CEO</p>
            <p className="mt-0.5 text-lg font-semibold text-fg">Katomasa</p>
            <div className="mt-2 flex items-center gap-1.5">
              {SOCIAL.map((s) => {
                const cls = 'flex h-7 w-7 items-center justify-center rounded-full border border-fg/15 text-fg/70 transition-colors hover:border-fg/40 hover:text-fg'
                const icon = s.icon
                return s.href ? (
                  <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name} className={cls}>{icon}</a>
                ) : (
                  <span key={s.name} aria-label={s.name} title={s.name} className={cls}>{icon}</span>
                )
              })}
            </div>
          </div>
        </motion.div>
        {/* below lg the arrows are not drawn, so their meaning is spelled out */}
        <p className="mx-auto mt-3 max-w-md text-center text-xs text-fg/45 leading-[1.7] lg:hidden">{t.ceoNote}</p>
      </div>
    </section>
  )
}
