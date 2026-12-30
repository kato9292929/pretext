import { useEffect, useRef, useState } from 'react'

/* Counts a number up from zero when it scrolls into view, ticking in small
   steps so the digits rattle up. Keeps the original formatting (commas,
   decimals, a prefix like "約 " or a suffix like "%" or " USDC"). */

function parse(text: string) {
  const m = text.match(/^(.*?)(\d[\d,]*(?:\.\d+)?)(.*)$/)
  if (!m) return null
  const [, pre, num, post] = m
  const decimals = num.includes('.') ? num.split('.')[1].length : 0
  return { pre, post, target: Number(num.replace(/,/g, '')), decimals, commas: num.includes(',') }
}

function fmt(n: number, decimals: number, commas: boolean) {
  const s = n.toFixed(decimals)
  if (!commas) return s
  const [i, d] = s.split('.')
  return i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d ? '.' + d : '')
}

export function CountUp({ value, duration = 1400, delay = 0 }: { value: string | number; duration?: number; delay?: number }) {
  const text = String(value)
  const p = parse(text)
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(p ? p.pre + fmt(0, p.decimals, p.commas) + p.post : text)

  useEffect(() => {
    if (!p) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(text)
      return
    }
    const el = ref.current
    if (!el) return
    let timer: ReturnType<typeof setInterval> | undefined
    let wait: ReturnType<typeof setTimeout> | undefined
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        wait = setTimeout(() => {
          const t0 = performance.now()
          timer = setInterval(() => {
            const k = Math.min(1, (performance.now() - t0) / duration)
            const eased = 1 - Math.pow(1 - k, 3)
            const n = k >= 1 ? p.target : p.target * eased
            setShown(p.pre + fmt(p.decimals ? n : Math.floor(n), p.decimals, p.commas) + p.post)
            if (k >= 1) clearInterval(timer)
          }, 45)
        }, delay)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      if (timer) clearInterval(timer)
      if (wait) clearTimeout(wait)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text])

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
    </span>
  )
}
