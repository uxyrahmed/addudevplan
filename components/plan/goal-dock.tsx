import Link from 'next/link'
import { GoalBadge } from './goal-badge'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { localePath, type Locale } from '@/lib/i18n/config'
import { fill } from '@/lib/i18n/format'
import { localizedGoals } from '@/lib/plan-i18n'

/**
 * The twelve badges, small, as a way straight into any goal.
 *
 * The badge is what a goal is recognised by on this site: it heads the card, it
 * flies into the goal's page, it colours the segments of the feedback pill. So
 * the shortest route to a goal is its badge, wherever there is a reason to jump
 * to one: from the first screen, and from the foot of another goal.
 *
 * Each names itself when it is pointed at or tabbed to, on one line the whole
 * set shares, and always to a screen reader. `morph` stays off. The view
 * transition needs one badge per goal on a page, and the grid's cards hold that
 * claim on the home page, as the previous and next cards do on a goal's.
 */
export function GoalDock({
  locale,
  label,
  current,
  className = '',
}: {
  locale: Locale
  /** Names the set where it stands alone. Left off inside a nav that is named already. */
  label?: string
  /** The goal being read, which is shown as a place rather than offered as a link. */
  current?: string
  className?: string
}) {
  const t = getDictionary(locale)
  const Frame = label ? 'nav' : 'div'

  return (
    <Frame aria-label={label} className={`screen-only goal-dock ${className}`}>
      <ul className="goal-dock__set">
        {localizedGoals(locale).map((goal) => {
          const name = fill(t.goal.metaTitle, { number: goal.number, title: goal.title })
          const here = goal.slug === current
          const inside = (
            <>
              <span className="goal-dock__badge">
                <GoalBadge goal={goal} size={44} morph={false} />
              </span>
              <span className="goal-dock__name">{name}</span>
            </>
          )
          return (
            <li key={goal.slug}>
              {here ? (
                <span aria-current="page" className="goal-dock__goal goal-dock__here">
                  {inside}
                </span>
              ) : (
                <Link
                  href={localePath(locale, `/goals/${goal.slug}`)}
                  transitionTypes={['page-forward']}
                  // Twelve of them on a first screen. The grid below prefetches
                  // the same twelve pages when it comes into view.
                  prefetch={false}
                  className="goal-dock__goal"
                >
                  {inside}
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </Frame>
  )
}
