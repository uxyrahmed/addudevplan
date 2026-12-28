import Link from 'next/link'
import { notFound } from 'next/navigation'
import ArrowRight02Icon from '@hugeicons/core-free-icons/ArrowRight02Icon'
import Comment01Icon from '@hugeicons/core-free-icons/Comment01Icon'
import { Icon } from '@/components/ui/icon'
import { Hero } from '@/components/home/hero'
import { Ribbon, RibbonSeam } from '@/components/site/ribbon'
import { StatCounter } from '@/components/home/stat-counter'
import { AtollMap } from '@/components/home/atoll-map'
import { PopulationRegister } from '@/components/home/population-gap'
import { Vision } from '@/components/home/vision'
import { PlanComment } from '@/components/feedback/plan-comment'
import { SplitHeading } from '@/components/motion/split-heading'
import { GoalGrid } from '@/components/plan/goal-grid'
import { ViewTransition } from '@/components/motion/view-transition'
import { PILLAR_GLYPHS } from '@/lib/pillar-glyphs'
import { TOTAL_ACTIONS } from '@/lib/plan'
import { localizePlan } from '@/lib/plan-i18n'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { fill } from '@/lib/i18n/format'
import { isLocale, localePath } from '@/lib/i18n/config'

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  const t = getDictionary(lang)
  const {
    gan,
    goals,
    headlineFacts,
    initiatives,
    initiativesIntro,
    islands,
    pillars,
    pillarsIntro,
    turningPoint,
  } = localizePlan(lang)

  return (
    <ViewTransition
      enter={{ 'page-forward': 'page-forward', 'page-back': 'page-back', default: 'none' }}
      exit={{ 'page-forward': 'page-forward', 'page-back': 'page-back', default: 'none' }}
      default="none"
    >
      <Hero />

      {/* -------------------------------------------------------------- Goals

          First, straight under the title. They are what a resident comes to
          answer, and they used to start about five screens down on a desktop
          and nine on a phone. */}
      <section id="goals" className="relative scroll-mt-16 bg-white sm:scroll-mt-20">
        <div className="shell pt-14 pb-10 sm:pt-20 sm:pb-14">
          <SplitHeading className="text-display-2">{t.home.goalsTitle}</SplitHeading>
          <p className="mt-4 max-w-[58ch] text-lead text-slate">{t.home.goalsBody}</p>
        </div>
        <GoalGrid locale={lang} />
      </section>

      {/* ---------------------------------------- Addu is at a turning point */}
      <section id="turning-point" className="seam-bottom scroll-mt-16 bg-sand pt-20 sm:pt-32">
        <div className="shell">
          <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[0.8fr_1.2fr]">
            <SplitHeading className="max-w-[12ch] text-display-2">{turningPoint.title}</SplitHeading>
            <div className="max-w-[66ch] space-y-5 text-body text-slate [&>p:first-child]:text-lead [&>p:first-child]:text-ink">
              {turningPoint.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <dl
            className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 sm:mt-24 lg:grid-cols-4"
            data-reveal-stagger="0.09"
          >
            {headlineFacts.map((fact) => (
              <div key={fact.label} data-reveal="up">
                <dt className="sr-only">{fact.label}</dt>
                <dd>
                  <StatCounter
                    value={fact.value}
                    className="block font-heading text-[clamp(2.5rem,5.6vw,5.25rem)] leading-none tracking-[-0.03em] text-navy tabular-nums rtl:leading-[1.3] rtl:tracking-normal"
                  />
                  <span className="mt-2 block max-w-[18ch] text-body text-ink">{fact.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <RibbonSeam above="rgb(0 77 128 / 0.32)" below="rgb(255 255 255 / 0.4)" />

      {/* ------------------------------------------------ Geography & growth */}
      <section className="seam-top seam-bottom bg-navy-deep text-white">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:gap-16">
            <div>
              <SplitHeading className="text-display-2 !text-white">{t.home.geographyTitle}</SplitHeading>
              <p className="mt-5 max-w-[52ch] text-lead">{t.home.geographyBody}</p>

              {/* Numbered to match the map, which drops its own names below `sm`. */}
              <p className="mt-10 font-heading text-body text-lime">{t.home.islandsLabel}</p>
              <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-3">
                {islands.map((island, i) => (
                  <li key={island} className="flex items-center gap-3 font-heading text-body">
                    <span
                      aria-hidden
                      className="grid size-7 shrink-0 place-items-center rounded-full bg-navy text-[0.875rem] leading-none text-white ring-2 ring-white"
                    >
                      {i + 1}
                    </span>
                    {island}
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal="fade" className="w-full">
              <AtollMap islands={islands} gan={gan} />
            </div>
          </div>

          <div
            id="out-migration"
            className="mt-20 grid scroll-mt-28 gap-x-16 gap-y-10 lg:mt-28 lg:grid-cols-2 lg:items-end"
          >
            <PopulationRegister locale={lang} />
            <div className="max-w-[50ch]">
              <p className="text-lead">{t.home.registerTarget}</p>
              <Link
                href={localePath(lang, '/background')}
                transitionTypes={['page-forward']}
                className="group mt-6 inline-flex min-h-12 items-center gap-3 rounded-full border border-white/70 px-6 py-2.5 font-heading text-body text-white transition-colors hover:border-white hover:bg-white hover:text-navy-deep"
              >
                {t.home.backgroundLink}
                <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                  <Icon icon={ArrowRight02Icon} size={18} directional />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <RibbonSeam above="rgb(255 255 255 / 0.4)" below="rgb(0 58 97 / 0.4)" path="b" />

      <Vision locale={lang} />

      <RibbonSeam above="rgb(0 58 97 / 0.4)" below="rgb(0 77 128 / 0.32)" />

      {/* ------------------------------------------------------------ Pillars */}
      <section id="pillars" className="seam-top scroll-mt-16 pb-20 sm:pb-32">
        <div className="shell">
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[0.8fr_1.2fr]">
            <SplitHeading className="max-w-[12ch] text-display-2">{pillarsIntro.title}</SplitHeading>
            <p className="max-w-[66ch] text-body text-slate">{pillarsIntro.body}</p>
          </div>

          {/* Interconnected, drawn: one ribbon runs through all five. Across on
              a wide screen, down the side of the list on a narrow one. */}
          <div className="relative mt-14 sm:mt-20">
            <Ribbon
              viewBox="0 0 1000 120"
              gap={7}
              color="rgb(0 77 128 / 0.45)"
              className="absolute inset-x-0 top-0 hidden w-full overflow-visible [stroke-width:1.15] lg:block"
              d="M-90 78 C -30 40, 40 44, 100 60 S 226 116, 236 72 S 176 30, 190 70 S 250 76, 300 60 S 426 4, 436 48 S 376 90, 390 50 S 450 44, 500 60 S 626 116, 636 72 S 576 30, 590 70 S 650 76, 700 60 S 826 4, 836 48 S 776 90, 790 50 S 850 44, 900 60 S 1030 90, 1090 40"
            />
            <svg
              aria-hidden
              viewBox="0 0 64 500"
              preserveAspectRatio="none"
              className="ribbon absolute inset-y-0 start-0 h-full w-16 lg:hidden"
              stroke="rgb(0 77 128 / 0.45)"
            >
              {[-7, 0, 7].map((x) => (
                <path
                  key={x}
                  vectorEffect="non-scaling-stroke"
                  transform={`translate(${x} 0)`}
                  d="M32 20 C 60 60, 4 90, 32 135 S 60 200, 32 250 S 4 320, 32 365 S 60 430, 32 480"
                />
              ))}
            </svg>
            <ul className="relative grid gap-y-8 lg:grid-cols-5">
              {pillars.map((pillar, i) => (
                <li
                  key={pillar.id}
                  className="flex items-center gap-5 lg:flex-col lg:gap-0 lg:pt-[calc((min(100vw,104rem)-2*var(--shell-gutter))*0.06-2.5rem)] lg:text-center"
                >
                  <span
                    className="grid size-16 shrink-0 place-items-center rounded-full text-white lg:size-20"
                    style={{ background: pillar.textColor }}
                  >
                    <Icon icon={PILLAR_GLYPHS[pillar.id]} size="50%" weight={1.4} />
                  </span>
                  <span className="lg:mt-10">
                    <span
                      aria-hidden
                      className="block font-heading text-small tabular-nums"
                      style={{ color: pillar.textColor }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-title text-ink lg:mx-auto lg:max-w-[13ch]">{pillar.phrase}</h3>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- Initiatives */}
      <section id="initiatives" className="seam-bottom scroll-mt-16 bg-sand pt-20 sm:pt-32">
        {/* Twelve places for eleven initiatives: the heading takes the first,
            so two or three across the grid always closes. */}
        <div className="shell grid gap-x-12 gap-y-12 sm:grid-cols-2 xl:grid-cols-3 xl:gap-x-16 xl:gap-y-16">
          <div>
            <SplitHeading className="max-w-[12ch] text-display-2">{initiativesIntro.title}</SplitHeading>
            <p className="mt-5 max-w-[40ch] text-lead text-slate">{initiativesIntro.body}</p>
          </div>
          <ol className="contents">
            {initiatives.map((item) => (
              <li key={item.number} className="border-t-2 border-navy pt-5">
                <span className="font-heading text-display-3 text-navy tabular-nums">
                  {item.number}
                </span>
                <h3 className="mt-2 text-title text-ink">{item.title}</h3>
                <p className="mt-2 max-w-[48ch] text-body text-slate">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <RibbonSeam above="rgb(0 77 128 / 0.32)" below="rgb(255 255 255 / 0.4)" path="b" />

      {/* ----------------------------------------------------------- Feedback */}
      <section id="feedback" className="seam-top scroll-mt-16 bg-navy pb-24 text-white sm:pb-32">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
          <div>
            <SplitHeading className="max-w-[12ch] text-display-2 !text-white">
              {t.home.feedbackTitle}
            </SplitHeading>
            <p className="mt-5 max-w-[50ch] text-lead">
              {fill(t.home.feedbackBody, { count: TOTAL_ACTIONS })}
            </p>
            <Link
              href={localePath(lang, `/goals/${goals[0]!.slug}`)}
              transitionTypes={['page-forward']}
              className="group mt-8 inline-flex min-h-13 items-center gap-2.5 rounded-full bg-lime px-7 py-3 font-heading text-body text-navy-deep transition-colors hover:bg-white"
            >
              <Icon icon={Comment01Icon} size={20} />
              {t.home.startWithGoalOne}
              <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                <Icon icon={ArrowRight02Icon} size={20} directional />
              </span>
            </Link>
          </div>

          <PlanComment />
        </div>
      </section>
    </ViewTransition>
  )
}
