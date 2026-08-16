import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'

type CoverflowProps<T> = {
  items: T[]
  getKey: (item: T) => string
  renderItem: (item: T, active: boolean) => ReactNode
  ariaLabel: string
}

export function Coverflow<T>({ items, getKey, renderItem, ariaLabel }: CoverflowProps<T>) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const drag = useRef<{ x: number; from: number } | null>(null)
  const len = items.length

  function go(next: number) {
    if (!len) return
    setActive(((next % len) + len) % len)
  }

  useEffect(() => {
    if (paused || len < 2) return
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % len)
    }, 4800)
    return () => window.clearInterval(id)
  }, [paused, len])

  function offsetOf(index: number) {
    let delta = index - active
    if (delta > len / 2) delta -= len
    if (delta < -len / 2) delta += len
    return delta
  }

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    drag.current = { x: event.clientX, from: active }
  }

  function onPointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    if (!drag.current) return
    const dx = event.clientX - drag.current.x
    if (dx > 56) go(active - 1)
    else if (dx < -56) go(active + 1)
    drag.current = null
  }

  return (
    <div
      className="coverflow"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="coverflow-stage"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          drag.current = null
        }}
      >
        {items.map((item, index) => {
          const offset = offsetOf(index)
          const distance = Math.abs(offset)
          const rotate = offset * -42
          const shift = offset * 56
          const depth = offset === 0 ? 72 : -150 - distance * 36
          const scale = offset === 0 ? 1 : Math.max(0.72, 0.88 - distance * 0.06)
          return (
            <div
              key={getKey(item)}
              className={`coverflow-slide${offset === 0 ? ' is-active' : ''}`}
              style={{
                transform: `translate(-50%, -50%) translateX(${shift}%) rotateY(${rotate}deg) translateZ(${depth}px) scale(${scale})`,
                zIndex: 30 - distance,
                opacity: distance > 2 ? 0 : distance === 2 ? 0.45 : 1,
                pointerEvents: distance > 2 ? 'none' : 'auto',
              }}
              onClick={() => go(index)}
            >
              {renderItem(item, offset === 0)}
            </div>
          )
        })}
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button type="button" className="carousel-nav" aria-label="Anterior" onClick={() => go(active - 1)}>
          ‹
        </button>
        <div className="flex items-center gap-2">
          {items.map((item, index) => (
            <button
              key={getKey(item)}
              type="button"
              aria-label={`Ir para o item ${index + 1}`}
              className={`h-2 rounded-full transition-all ${
                index === active ? 'w-8 bg-gold' : 'w-2 bg-gold/30 hover:bg-gold/60'
              }`}
              onClick={() => go(index)}
            />
          ))}
        </div>
        <button type="button" className="carousel-nav" aria-label="Próximo" onClick={() => go(active + 1)}>
          ›
        </button>
      </div>
    </div>
  )
}
