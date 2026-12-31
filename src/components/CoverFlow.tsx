import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'

/* Cover Flow, after agentpay.x402jp.com: one card faces front, its two
   neighbours turn away to each side, and the row loops around. It moves on
   by itself every few seconds while it is on screen; drag, swipe or sideways
   trackpad scroll also moves it and lets go onto the nearest card. A click on
   a side card brings it to the front, and the arrow keys work when the row
   has focus. No buttons. A side card's links do nothing until it is in front. */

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
  /** Move to the next card on its own every this many ms (0 = off). */
  autoplay?: number
}

const mod = (a: number, n: number) => ((a % n) + n) % n

export function CoverFlow<T>({ items, render, keyOf, maxWidth = 560, fit = 0.68, start = 0, label, onChange, autoplay = 4500 }: Props<T>) {
  const n = items.length
  const [pos, setPos] = useState(Math.min(start, n - 1)) // fractional while dragging
  const [dragging, setDragging] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLDivElement | null)[]>([])
  const [w, setW] = useState(maxWidth)
  const [h, setH] = useState<number | null>(null)
  const active = mod(Math.round(pos), n)

  useEffect(() => {
    onChange?.(active)
  }, [active, onChange])

  const snap = useCallback((p: number) => setPos(Math.round(p)), [])

  // Moves on its own while on screen, so it works without touching it.
  // Pauses while the pointer is over it, while dragging, and for a moment
  // after someone moves it by hand.
  const [hover, setHover] = useState(false)
  const [seen, setSeen] = useState(false)
  const lastTouch = useRef(0)
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!autoplay || n < 2 || !seen || hover || dragging) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => {
      if (document.hidden || Date.now() - lastTouch.current < autoplay) return
      setPos((p) => Math.round(p) + 1)
    }, autoplay)
    return () => clearInterval(t)
  }, [autoplay, n, seen, hover, dragging])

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

  // Drag with the pointer
  const drag = useRef<{ x: number; from: number; moved: boolean } | null>(null)
  const unit = w * 0.97 // one card's travel
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return
    lastTouch.current = Date.now()
    drag.current = { x: e.clientX, from: pos, moved: false }
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true
      setDragging(true)
      ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
    }
    if (d.moved) setPos(d.from - dx / unit)
  }
  const endDrag = () => {
    const d = drag.current
    drag.current = null
    lastTouch.current = Date.now()
    if (d?.moved) {
      setDragging(false)
      setPos((p) => Math.round(p))
      // swallow the click that follows a drag
      const stop = (ev: Event) => {
        ev.preventDefault()
        ev.stopPropagation()
      }
      window.addEventListener('click', stop, { capture: true, once: true })
      setTimeout(() => window.removeEventListener('click', stop, { capture: true }), 0)
    }
  }

  // Sideways trackpad scroll
  const wheelEnd = useRef<ReturnType<typeof setTimeout>>()
  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
    setDragging(true)
    setPos((p) => p + e.deltaX / unit)
    clearTimeout(wheelEnd.current)
    wheelEnd.current = setTimeout(() => {
      setDragging(false)
      setPos((p) => Math.round(p))
    }, 140)
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(e) => {
        lastTouch.current = Date.now()
        if (e.key === 'ArrowLeft') snap(pos - 1)
        if (e.key === 'ArrowRight') snap(pos + 1)
      }}
      className="outline-none"
    >
      <div
        ref={wrap}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onWheel={onWheel}
        onDragStart={(e) => e.preventDefault()}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
        onPointerLeave={() => setHover(false)}
        className={`relative w-full select-none overflow-hidden ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        style={{ height: (h ?? 0) + 28, perspective: '1100px', touchAction: 'pan-y' }}
      >
        {items.map((item, i) => {
          // shortest way round the loop
          let d = mod(i - pos, n)
          if (d > n / 2) d -= n
          const a = Math.abs(d)
          const near = Math.min(a, 1)
          const isActive = i === active
          return (
            <div
              key={keyOf(item)}
              ref={(el) => {
                cards.current[i] = el
              }}
              onClickCapture={(e) => {
                lastTouch.current = Date.now()
                if (!isActive) {
                  e.preventDefault()
                  e.stopPropagation()
                  snap(pos + d)
                }
              }}
              aria-hidden={!isActive}
              className={`absolute left-1/2 top-3 ${dragging ? '' : 'transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'}`}
              style={{
                width: w,
                height: h ?? undefined,
                marginLeft: -w / 2,
                transform: `translateX(${d * 97}%) translateZ(${-150 * a}px) rotateY(${-48 * Math.sign(d) * near}deg)`,
                transformStyle: 'preserve-3d',
                zIndex: 10 - Math.round(a * 4),
                opacity: a > 1.6 ? 0 : 1,
                visibility: a > 1.6 ? 'hidden' : 'visible',
              }}
            >
              <div
                className="h-full overflow-hidden rounded-2xl bg-bg [&>*]:h-full"
                style={{ filter: `brightness(${1 - 0.4 * near})`, transition: dragging ? 'none' : 'filter 500ms' }}
              >
                {render(item, isActive)}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
