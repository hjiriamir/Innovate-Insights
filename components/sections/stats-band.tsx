'use client'

import { useEffect, useRef, useState } from 'react'
import { useI18n, tr } from '../../app/i18n'
import { T } from './shared'

/* ------------------------------------------------------------------ */
/*  Compteur animé                                                     */
/* ------------------------------------------------------------------ */

type ParsedValue = {
  target: number
  prefix: string
  suffix: string
  decimals: number
}

function parseStatValue(raw: string): ParsedValue {
  const match = raw.match(/^([^\d]*)(\d+(?:[.,]\d+)?)([^\d]*)$/)
  if (!match) return { target: 0, prefix: raw, suffix: '', decimals: 0 }

  const [, prefix = '', numRaw, suffix = ''] = match
  const normalized = numRaw.replace(',', '.')
  const decimals = normalized.includes('.') ? normalized.split('.')[1].length : 0

  return {
    target: parseFloat(normalized),
    prefix,
    suffix,
    decimals,
  }
}

function easeOutExpo(t: number) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
}

function AnimatedNumber({
  value,
  duration = 1600,
  start,
}: {
  value: string
  duration?: number
  start: boolean
}) {
  const { target, prefix, suffix, decimals } = parseStatValue(value)
  const [current, setCurrent] = useState(0)
  const frameRef = useRef<number | null>(null)
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (!start) return

    if (prefersReducedMotion) {
      setCurrent(target)
      return
    }

    const startedAt = performance.now()
    const tick = (now: number) => {
      const elapsed = now - startedAt
      const progress = Math.min(elapsed / duration, 1)
      const eased = easeOutExpo(progress)
      setCurrent(target * eased)

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick)
      } else {
        setCurrent(target)
      }
    }
    frameRef.current = requestAnimationFrame(tick)

    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    }
  }, [start, target, duration, prefersReducedMotion])

  const display = current.toFixed(decimals)

  return (
    <span aria-label={value}>
      {prefix}
      {display}
      {suffix}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/*  Stats band                                                         */
/* ------------------------------------------------------------------ */

export function StatsBand() {
  const { lang } = useI18n()
  const items = tr(lang, T.stats.items)
  const sectionRef = useRef<HTMLElement | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.35 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="stat-band">
      <div className="section-wrap grid grid-cols-2 gap-6 py-10 lg:grid-cols-4">
        {items.map((s) => (
          <div key={s.label} className="text-center">
            <p className="stat-value tabular-nums">
              <AnimatedNumber value={s.value} start={inView} />
            </p>
            <p className="stat-label">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}