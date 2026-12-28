import Link from 'next/link'
import ArrowRight02Icon from '@hugeicons/core-free-icons/ArrowRight02Icon'
import { Icon } from '@/components/ui/icon'
import { ViewTransition } from '@/components/motion/view-transition'
import { GOAL_GLYPHS } from '@/lib/goal-glyphs'
import type { Goal } from '@/lib/plan'
import { localePath, type Locale } from '@/lib/i18n/config'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { fill, fillNodes } from '@/lib/i18n/format'

/**
 * One goal as a flat field of its own colour. The whole field is the link.
 *
 * The ground is `textColor`, the darkened form of the deck's plate, because
 * white type sits on it: the printed teal, orange and olive are all too light
 * for that. The glyph carries the view-transition identity and lands in the
 * goal page's hero.
 */
export function GoalTile({ goal, locale }: { goal: Goal; locale: Locale }) {
  const t = getDictionary(locale)
  const actions = goal.strategies.reduce((n, s) => n + s.actions.length, 0)

  return (
    <Link
      // The goal page links back to this id, so returning lands on the tile
      // that was opened, which is also what lets the glyph find its counterpart.
      id={`goal-${goal.slug}`}
      href={localePath(locale, `/goals/${goal.slug}`)}
      transitionTypes={['page-forward']}
      className="goal-tile relative flex min-h-[13.5rem] scroll-mt-28 flex-col p-4 text-white sm:min-h-[16rem] sm:p-6 xl:min-h-[19rem]"
      style={{ ['--goal-ink' as string]: goal.textColor }}
    >
      <span className="flex items-start justify-between gap-2">
        <span className="font-heading text-small leading-none">
          {fillNodes(t.goalCard.goalNumber, {
            number: (
              <span className="text-[2.75rem] leading-[0.8] tracking-[-0.03em] text-lime tabular-nums sm:text-[3.5rem]">
                {goal.number}
              </span>
            ),
          })}
        </span>
        <ViewTransition name={`goal-badge-${goal.slug}`} share="badge-morph" default="none">
          <span className="goal-tile__icon block shrink-0">
            <Icon icon={GOAL_GLYPHS[goal.slug]} size={40} weight={1.25} />
          </span>
        </ViewTransition>
      </span>

      <h3 className="mt-auto pt-6 text-title text-balance text-white hyphens-none">{goal.title}</h3>

      <span className="mt-3 flex items-end justify-between gap-2 text-[0.9375rem] leading-snug">
        <span>
          {goal.strategies.length
            ? fill(t.goalCard.counts, { strategies: goal.strategies.length, actions })
            : t.goalCard.noStrategies}
        </span>
        <span className="goal-tile__arrow shrink-0 max-sm:hidden">
          <Icon icon={ArrowRight02Icon} size={20} directional />
        </span>
      </span>
    </Link>
  )
}
