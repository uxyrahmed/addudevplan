'use client'

import { useEffect, useRef } from 'react'
import { loadGsap } from '@/lib/gsap'
import { canAnimateRichly } from '@/lib/motion-prefs'

/** Splits "1,268 ha" into ["", 1268, " ha"] so only the number animates. */
function parse(value: string) {
  const m = value.match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/)
  if (!m) return null
  const [, prefix, digits, suffix] = m
  const decimals = digits.includes('.') ? digits.split('.')[1].length : 0
  const grouped = digits.includes(',')
  const n = Number(digits.replace(/,/g, ''))
  if (!Number.isFinite(n)) return null
  return { prefix, n, suffix, decimals, grouped }
}

/**
 * A figure that counts up when it scrolls into view. Renders its final value
 * server-side, so a non-numeric value, a reduced-motion visitor or a device we
 * chose not to animate on simply reads the number.
 *
 * It goes back to zero while nobody can see it, and that is the whole of what
 * keeps it honest. Set to zero at the moment the count starts, a figure in a
 * staggered group showed its real value first: the group is uncovered when its
 * top edge comes in, the figures further down it are still waiting for a start
 * line of their own, and each one then snapped to zero in front of the reader
 * and climbed back. On a goal page that was four of the five figures under
 * "Where we are today". So the zero is written a third of a screen below the
 * fold, and the count starts at the fold.
 */
export function StatCounter({ value, className = '' }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    const parsed = parse(value)
    if (!el || !parsed || !canAnimateRichly() || document.visibilityState === 'hidden') return

    // Never count up a figure the reader may already be looking at. Below the
    // fold it is a count-up; anywhere above it, it is the number appearing to be
    // wrong. Asked again once GSAP is in, because the page may have moved.
    const seen = () => el.getBoundingClientRect().top < window.innerHeight
    if (seen()) return

    let cancelled = false
    let cleanup: (() => void) | undefined

    loadGsap()
      .then(({ gsap, ScrollTrigger }) => {
        if (cancelled || seen()) return

        const { prefix, n, suffix, decimals, grouped } = parsed
        const counter = { v: 0 }
        const format = (x: number) => {
          const fixed = x.toFixed(decimals)
          const out = grouped
            ? Number(fixed).toLocaleString('en-US', {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals,
              })
            : fixed
          return `${prefix}${out}${suffix}`
        }

        const ctx = gsap.context(() => {
          const count = gsap.to(counter, {
            v: n,
            duration: 1.6,
            ease: 'expo.out',
            paused: true,
            onUpdate: () => {
              el.textContent = format(counter.v)
            },
          })
          ScrollTrigger.create({
            trigger: el,
            start: 'top 133%',
            once: true,
            onEnter: () => {
              el.textContent = format(0)
            },
          })
          ScrollTrigger.create({
            trigger: el,
            start: 'top bottom',
            once: true,
            onEnter: () => count.play(),
          })
        }, el)

        // Paper is read all at once. A figure still waiting for its turn when the
        // reader presses Print would go onto the page as a zero.
        const settle = () => {
          ctx.kill(false)
          el.textContent = value
        }
        window.addEventListener('beforeprint', settle)

        cleanup = () => {
          window.removeEventListener('beforeprint', settle)
          settle()
        }
      })
      .catch(() => {})

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [value])

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  )
}
