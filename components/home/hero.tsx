'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useRef } from 'react'
import ArrowDown01Icon from '@hugeicons/core-free-icons/ArrowDown01Icon'
import ArrowRight02Icon from '@hugeicons/core-free-icons/ArrowRight02Icon'
import { Icon } from '@/components/ui/icon'
import { SplitHeading } from '@/components/motion/split-heading'
import { loadGsap } from '@/lib/gsap'
import { canAnimateRichly } from '@/lib/motion-prefs'
import { useLocale } from '@/components/i18n/locale-provider'

/**
 * Opening slide. The White Tern — endemic to Addu and the plan's own cover
 * animal — drifts on a slow parallax while the title lines rise.
 */
export function Hero() {
  const { t, plan, href } = useLocale()
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return

    const staged = () => Array.from(el.querySelectorAll<HTMLElement>('[data-enter]'))
    const show = () => staged().forEach((n) => n.setAttribute('data-entered', ''))

    if (!canAnimateRichly() || document.visibilityState === 'hidden') {
      show()
      return
    }

    let cancelled = false
    let cleanup: (() => void) | undefined
    const watchdog = window.setTimeout(show, 2000)

    loadGsap()
      .then(({ gsap }) => {
        if (cancelled) return show()

        const ctx = gsap.context(() => {
          gsap.to('[data-hero-image]', {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
          })

          // Seed the start state, unhide, then animate — the panel is never
          // painted at rest first. Inline opacity from gsap.set outranks the
          // CSS `data-entered` rule, so unhiding alone does not reveal it.
          gsap.set('[data-hero-meta], [data-hero-cta]', { y: 18, opacity: 0 })
          show()
          gsap.to('[data-hero-meta]', { y: 0, opacity: 1, delay: 0.85, duration: 1 })
          gsap.to('[data-hero-cta]', { y: 0, opacity: 1, delay: 1, duration: 1, stagger: 0.08 })
        }, el)

        cleanup = () => ctx.kill(false)
      })
      .catch(show)

    return () => {
      cancelled = true
      window.clearTimeout(watchdog)
      cleanup?.()
    }
  }, [])

  return (
    <section
      ref={root}
      data-dark-hero
      className="relative isolate overflow-hidden bg-[#8cc4ea]"
    >
      {/* The photograph as it was taken. On a wide screen it is oversized and
          pinned to the top, which moves the tern away from the title and leaves
          the palm in the foreground out of frame. On a phone the tern flies
          above the title instead, and the photograph fades into its own sky
          before the palm. In Dhivehi it is turned round with the page. */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[72%] [mask-image:linear-gradient(black_70%,transparent_87%)] lg:h-[122%] lg:[mask-image:none] rtl:-scale-x-100">
        <div data-hero-image className="absolute inset-0 w-full will-change-transform lg:w-[116%]">
          <Image
            src="/plan/hero/white-tern.jpg"
            alt={t.hero.imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 116vw, 230vw"
            className="object-cover object-[57%_0%] lg:object-[0%_0%]"
          />
        </div>
      </div>

      <div className="shell flex min-h-[86svh] flex-col justify-end pt-28 pb-10 sm:pb-14">
        <SplitHeading
          as="h1"
          immediate
          delay={0.15}
          className="max-w-[12ch] font-display text-[2.75rem] leading-none tracking-[-0.03em] !text-navy-deep sm:text-display-1 lg:max-w-[10.5ch] rtl:lg:max-w-[5.2em] rtl:lg:text-[min(4.4vw,5.5rem)] rtl:leading-[1.5] rtl:tracking-normal"
        >
          {plan.title}
        </SplitHeading>

        <p
          data-hero-meta
          data-enter=""
          className="mt-4 font-heading text-display-3 text-navy-deep tabular-nums"
        >
          {plan.period}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-3">
          <Link
            data-hero-cta
            data-enter=""
            href={href('/#goals')}
            className="group inline-flex min-h-13 items-center gap-2.5 rounded-full bg-navy-deep px-7 py-3 font-heading text-body text-white transition-colors hover:bg-ink"
          >
            {t.hero.exploreGoals}
            <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
              <Icon icon={ArrowRight02Icon} size={20} directional />
            </span>
          </Link>

          <a
            href="#turning-point"
            data-hero-cta
            data-enter=""
            className="inline-flex min-h-13 items-center gap-2 rounded-full px-4 py-3 font-heading text-body text-navy-deep underline-offset-4 hover:underline"
          >
            {t.hero.startReading}
            <Icon icon={ArrowDown01Icon} size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}
