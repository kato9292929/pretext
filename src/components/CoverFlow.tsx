import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

/* Cover Flow: the active card faces front at full size; the others turn
   away to each side and overlap, with a soft reflection underneath.
   Arrows, a click on a side card, swipe and the arrow keys move it.
   A side card's links do nothing until it is brought to the front. */

type Props<T> = {
  items: T[]
  render: (item: T, active: boolean) => ReactNode
  keyOf: (item: T) => string
  /** Widest a card gets, in px (it narrows to fit small screens). */
  maxWidth?: number
  /** Fraction of the container a card may take on narrow screens. */
  fit?: number
  start?: number
  label?: string
  onChange?: (index: number) => void
}

export function CoverFlow<T>({ items, render, keyOf, maxWidth = 560, fit = 0.8, start = 0, label, onChange }: Props<T>) {
  const [index, setIndex] = useState(Math.min(start, items.length - 1))
  const wrap = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLDivElement | null)[]>([])
  const [w, setW] = useState(maxWidth)
  const [h, setH] = useState<number | null>(null)

  const go = useCallback(
    (i: number) => {
      const n = Math.max(0, Math.min(items.length - 1, i))
      setIndex(n)
      onChange?.(n)
    },
    [items.length, onChange],
  )

  // Card width follows the container; heights are measured once natural, then equalised.
  useLayoutEffect(() => {
    const el = wrap.current
    if (!el) return
    const measure = () => {
      setW(Math.min(maxWidth, Math.round(el.clientWidth * fit)))
      setH(null)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [maxWidth, fit])

  useLayoutEffect(() => {
    if (h !== null) return
    const tallest = Math.max(0, ...cards.current.map((c) => c?.offsetHeight ?? 0))
    if (tallest > 0) setH(tallest)
  }, [h, w, items])

  // Swipe
  const startX = useRef<number | null>(null)
  const onPointerDown = (e: React.PointerEvent) => {
    startX.current = e.clientX
  }
  const onPointerUp = (e: React.PointerEvent) => {
    if (startX.current === null) return
    const dx = e.clientX - startX.current
    startX.current = null
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
  }

  useEffect(() => {
    if (index > items.length - 1) go(items.length - 1)
  }, [items.length, index, go])

  const step = w * 0.62 // centre to first side card
  const stack = Math.min(w * 0.2, 110) // between side cards further out

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(index - 1)
        if (e.key === 'ArrowRight') go(index + 1)
      }}
      className="outline-none"
    >
      <div
        ref={wrap}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        className="relative w-full select-none"
        style={{ height: (h ?? 0) + 24, perspective: '1600px', touchAction: 'pan-y' }}
      >
        {items.map((item, i) => {
          const d = i - index
          const a = Math.abs(d)
          const sign = Math.sign(d)
          const x = d === 0 ? 0 : sign * (step + (a - 1) * stack)
          const active = d === 0
          return (
            <div
              key={keyOf(item)}
              ref={(el) => {
                cards.current[i] = el
              }}
              onClickCapture={(e) => {
                if (!active) {
                  e.preventDefault()
                  e.stopPropagation()
                  go(i)
                }
              }}
              aria-hidden={!active}
              className={`absolute left-1/2 top-0 transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${active ? '' : 'cursor-pointer'}`}
              style={{
                width: w,
                height: h ?? undefined,
                transform: `translateX(-50%) translateX(${x}px) rotateY(${active ? 0 : -sign * 48}deg) scale(${active ? 1 : 0.84})`,
                transformOrigin: 'center center',
                zIndex: 100 - a,
                opacity: a > 3 ? 0 : 1,
                filter: active ? 'none' : 'brightness(0.6)',
                pointerEvents: a > 3 ? 'none' : 'auto',
                WebkitBoxReflect: 'below 6px linear-gradient(transparent 82%, rgba(255,255,255,0.14))',
              }}
            >
              <div className="h-full overflow-hidden rounded-2xl bg-bg [&>*]:h-full">{render(item, active)}</div>
            </div>
          )
        })}
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Previous"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-fg/20 text-fg/80 transition-colors hover:bg-fg/5 disabled:opacity-30"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <span className="min-w-[3.5rem] text-center font-mono text-xs text-fg/45 tabular-nums">
          {index + 1} / {items.length}
        </span>
        <button
          type="button"
          aria-label="Next"
          onClick={() => go(index + 1)}
          disabled={index === items.length - 1}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-fg/20 text-fg/80 transition-colors hover:bg-fg/5 disabled:opacity-30"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
