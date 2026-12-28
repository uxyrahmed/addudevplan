import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ArrowLeft01Icon from '@hugeicons/core-free-icons/ArrowLeft01Icon'
import ArrowRight01Icon from '@hugeicons/core-free-icons/ArrowRight01Icon'
import Idea01Icon from '@hugeicons/core-free-icons/Idea01Icon'
import { Icon } from '@/components/ui/icon'
import { GoalRail } from '@/components/plan/goal-rail'
import { RibbonSeam } from '@/components/site/ribbon'
import { StrategyList } from '@/components/plan/strategy-list'
import { StatCounter } from '@/components/home/stat-counter'
import { SplitHeading } from '@/components/motion/split-heading'
import { ViewTransition } from '@/components/motion/view-transition'
import { GOAL_GLYPHS } from '@/lib/goal-glyphs'
import { GOALS } from '@/lib/plan'
import { getLocalizedGoal, localizedGoalNeighbours } from '@/lib/plan-i18n'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { fill, fillNodes } from '@/lib/i18n/format'
import { isLocale, localePath, LOCALES } from '@/lib/i18n/config'
import { alternatesFor } from '@/lib/i18n/metadata'
import { statGlyph } from '@/lib/stat-glyphs'

/**
 * Twelve goals in each language. The slug is the plan's own, and the same in
 * both — it is in published URLs and in the badge's view-transition name, and a
 * translated slug would be a second address for one goal.
 */
export function generateStaticParams() {
  return LOCALES.flatMap((lang) => GOALS.map((goal) => ({ lang, slug: goal.slug })))
}

export async function generateMetadata(
  props: PageProps<'/[lang]/goals/[slug]'>,
): Promise<Metadata> {
  const { lang, slug } = await props.params
  if (!isLocale(lang)) return {}

  const goal = getLocalizedGoal(slug, lang)
  if (!goal) return {}

  const t = getDictionary(lang)
  return {
    title: fill(t.goal.metaTitle, { number: goal.number, title: goal.title }),
    description: goal.tagline,
    alternates: alternatesFor(lang, `/goals/${goal.slug}`),
  }
}

export default async function GoalPage(props: PageProps<'/[lang]/goals/[slug]'>) {
  const { lang, slug } = await props.params
  if (!isLocale(lang)) notFound()

  const goal = getLocalizedGoal(slug, lang)
  if (!goal) notFound()

  const t = getDictionary(lang)
  const neighbours = localizedGoalNeighbours(slug, lang)

  return (
    <ViewTransition
      enter={{ 'page-forward': 'page-forward', 'page-back': 'page-back', default: 'none' }}
      exit={{ 'page-forward': 'page-forward', 'page-back': 'page-back', default: 'none' }}
      default="none"
    >
      {/* ------------------------------------------------------------- hero

          The goal's own colour, flat and full width, as the printed plan opens
          each goal. `textColor` rather than the plate: white type sits on it. */}
      <header
        data-dark-hero
        className="seam-bottom relative isolate overflow-hidden pt-20 text-white sm:pt-28"
        style={{ background: goal.textColor }}
      >
        <div className="shell">
          <div className="flex items-center justify-between gap-6">
            {/* A plain link, not `router.back()`. `history.back()` lands outside
                the React transition, so the `page-back` type never attaches.
                Linking to the tile's own id gives a real typed navigation and
                returns to the tile that was opened. */}
            <Link
              href={localePath(lang, `/#goal-${goal.slug}`)}
              transitionTypes={['page-back']}
              className="group inline-flex min-h-11 items-center gap-2 font-heading text-body text-white underline-offset-4 hover:underline"
            >
              <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-x-1 rtl:group-hover:translate-x-1">
                <Icon icon={ArrowLeft01Icon} size={20} directional />
              </span>
              {t.goal.backToGoals}
            </Link>
            <GoalRail current={goal.slug} locale={lang} />
          </div>

          <div className="mt-8 flex items-start justify-between gap-6 sm:mt-14">
            <div className="min-w-0">
              <p className="font-heading text-lead leading-none">
                {fillNodes(t.goal.counter, {
                  number: (
                    <span className="mx-1 text-[clamp(5rem,12vw,10rem)] leading-[0.78] tracking-[-0.04em] text-lime tabular-nums rtl:leading-none rtl:tracking-normal">
                      {goal.number}
                    </span>
                  ),
                  total: GOALS.length,
                })}
              </p>
              <SplitHeading
                as="h1"
                immediate
                delay={0.08}
                className="mt-7 max-w-[18ch] text-display-1 !text-white"
              >
                {goal.title}
              </SplitHeading>
              <p className="mt-4 max-w-[40ch] text-display-3">{goal.tagline}</p>
            </div>
            <ViewTransition name={`goal-badge-${goal.slug}`} share="badge-morph" default="none">
              <span className="block w-20 shrink-0 sm:w-40 lg:w-64">
                <Icon icon={GOAL_GLYPHS[goal.slug]} size="100%" weight={1} className="block" />
              </span>
            </ViewTransition>
          </div>
        </div>
      </header>

      <RibbonSeam above="rgb(255 255 255 / 0.42)" below={`${goal.textColor}66`} />

      {/* ------------------------------------------ why it matters, and today */}
      <section className="seam-top pb-20 sm:pb-28">
        <div className="shell">
          <p className="max-w-[62ch] text-lead text-ink lg:max-w-none lg:columns-2 lg:gap-x-16">{goal.summary}</p>

          {goal.stats.length ? (
            <div className="mt-16 sm:mt-20">
              <h2 className="text-display-3" style={{ color: goal.textColor }}>
                {t.goal.whereWeAreToday}
              </h2>
              <dl
                className="mt-7 grid grid-cols-1 gap-x-8 gap-y-9 min-[26rem]:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]"
                data-reveal-stagger="0.06"
              >
                {goal.stats.map((stat) => {
                  const glyph = statGlyph(goal.slug, stat.label)
                  return (
                    <div
                      key={`${stat.value}-${stat.label}`}
                      data-reveal="up"
                      className="border-t-2 pt-4"
                      style={{ borderColor: goal.textColor }}
                    >
                      <dt className="sr-only">{stat.label}</dt>
                      <dd>
                        {glyph ? (
                          <span className="block" style={{ color: goal.textColor }}>
                            <Icon icon={glyph} size={26} />
                          </span>
                        ) : null}
                        <StatCounter
                          value={stat.value}
                          className="mt-2 block font-heading text-[clamp(1.75rem,2.5vw,2.25rem)] leading-[1.1] tracking-[-0.02em] text-ink tabular-nums rtl:leading-[1.6] rtl:tracking-normal"
                        />
                        <span className="mt-1 block max-w-[26ch] text-body text-ink">{stat.label}</span>
                      </dd>
                    </div>
                  )
                })}
              </dl>
            </div>
          ) : null}
        </div>
      </section>

      {/* -------------------------------------------------------------- targets */}
      {goal.targets.length ? (
        <section className="bg-sand py-20 sm:py-28">
          <div className="shell grid gap-x-16 gap-y-8 lg:grid-cols-[0.5fr_1.5fr]">
            <h2 className="text-display-2" style={{ color: goal.textColor }}>
              {t.goal.targets}
            </h2>
            <ol className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
              {goal.targets.map((target) => (
                <li key={target.id}>
                  <p
                    className="inline-block rounded-full px-3.5 py-1 font-heading text-small text-white tabular-nums"
                    style={{ background: goal.textColor }}
                  >
                    {fill(t.goal.targetLabel, { label: target.label })}
                  </p>
                  <p className="mt-3 max-w-[46ch] text-lead text-ink">{target.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* --------------------------------------------------- strategies + feedback */}
      <section className="py-20 sm:py-28">
        <div className="shell">
          <h2 className="text-display-2" style={{ color: goal.textColor }}>
            {t.goal.strategiesAndActions}
          </h2>
          <p className="mt-4 max-w-[58ch] text-lead text-slate">{t.goal.strategiesBody}</p>
        </div>

        <StrategyList goal={goal} />

        {goal.openNote ? (
          <div className="shell mt-16">
            <p className="flex max-w-[70ch] items-start gap-3 bg-sand p-6 text-body text-ink">
              <span className="mt-0.5 shrink-0" style={{ color: goal.textColor }}>
                <Icon icon={Idea01Icon} size={22} />
              </span>
              <span>
                <strong className="font-bold">{t.goal.stillOpen}</strong>
                {goal.openNote}
              </span>
            </p>
          </div>
        ) : null}
      </section>

      {/* ----------------------------------------------------------- prev / next */}
      {neighbours && (neighbours.prev || neighbours.next) ? (
        <nav aria-label={t.goal.otherGoalsLabel} className="flex flex-col sm:flex-row">
          {(
            [
              { goal: neighbours.prev, dir: 'prev' as const },
              { goal: neighbours.next, dir: 'next' as const },
            ] satisfies { goal: typeof goal | null; dir: 'prev' | 'next' }[]
          )
            // Goal 1 has no previous and goal 12 has no next, so one end of the
            // plan renders a single field.
            .filter((item): item is { goal: typeof goal; dir: 'prev' | 'next' } => item.goal !== null)
            .map(({ goal: other, dir }) => (
              <Link
                key={dir}
                href={localePath(lang, `/goals/${other.slug}`)}
                transitionTypes={[dir === 'next' ? 'page-forward' : 'page-back']}
                className={`goal-tile flex flex-1 items-center gap-5 px-[var(--shell-gutter)] py-10 text-white sm:py-16 ${
                  dir === 'next' ? 'flex-row-reverse text-end' : ''
                }`}
                style={{ ['--goal-ink' as string]: other.textColor }}
              >
                <Icon
                  icon={dir === 'next' ? ArrowRight01Icon : ArrowLeft01Icon}
                  size={32}
                  directional
                  className="shrink-0"
                />
                <span className="min-w-0">
                  <span className="block font-heading text-body">
                    {dir === 'next' ? t.goal.nextGoal : t.goal.previousGoal}
                  </span>
                  <span className="mt-1 block font-heading text-display-3">
                    {other.number}. {other.title}
                  </span>
                </span>
              </Link>
            ))}
        </nav>
      ) : null}
    </ViewTransition>
  )
}
