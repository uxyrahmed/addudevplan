import Link from 'next/link'
import ArrowRight02Icon from '@hugeicons/core-free-icons/ArrowRight02Icon'
import { Icon } from '@/components/ui/icon'
import { GoalBadge } from './goal-badge'
import type { Goal } from '@/lib/plan'
import { localePath, type Locale } from '@/lib/i18n/config'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { fill } from '@/lib/i18n/format'

/**
 * One goal in the grid. The whole card is the link — a 44px-plus target on a
 * phone — and the coloured badge is what carries over to the goal page.
 *
 * Rebuilt around what the card is actually for. It used to say "GOAL 1" in an
 * eyebrow and "01" in a 42px ghost numeral directly above it: the same fact,
 * twice, occupying the two most prominent positions on the card, while the
 * goal's own one-line description — the sentence that tells a reader whether
 * this is the goal about their water or their school — was not on it at all.
 *
 * So the eyebrow is gone, the number is set once as a small figure paired with
 * the badge, and what is left reads top to bottom as identity, name, size.
 *
 * It carries the goal page's own wash: the same slant of the goal's colour that
 * the page opens on, faint at rest and fuller under the pointer. The card and
 * the page it opens are one place seen twice, and the badge that flies between
 * them now leaves a ground it recognises.
 *
 * On a phone it lies down. Stacked, twelve of these ran to three screens before
 * a resident had seen what the plan covers; with the badge beside the words the
 * twelve fit in under two. The same markup does both, and `.goal-card` in
 * globals.css says which.
 */
export function GoalCard({ goal, locale }: { goal: Goal; locale: Locale }) {
  const t = getDictionary(locale)
  const actions = goal.strategies.reduce((n, s) => n + s.actions.length, 0)

  return (
    <Link
      // The goal page links back to this id, so returning lands on the card you
      // opened — which is also what lets the badge morph find its counterpart.
      id={`goal-${goal.slug}`}
      href={localePath(locale, `/goals/${goal.slug}`)}
      transitionTypes={['page-forward']}
      data-reveal="up"
      className="goal-card goal-wash group scroll-mt-28 rounded-3xl border border-hairline"
      style={{ ['--goal' as string]: goal.color, ['--goal-ink' as string]: goal.textColor }}
    >
      {/* The badge runs at 64px on the council's own note that the goals should
          carry more of this page than the pillars above them. It is the only
          thing on the card that says which goal this is before the title is
          read, so growing it is what makes the grid scannable, and the number
          beside it stays at label size, which keeps the two from competing. */}
      <span className="goal-card__badge">
        <GoalBadge goal={goal} size={64} />
      </span>
      <span
        className="goal-card__number font-heading text-small tabular-nums"
        style={{ color: goal.textColor }}
      >
        {fill(t.goalCard.goalNumber, { number: goal.number })}
      </span>

      {/* Title only. The goal's tagline sat under it for a while; it is the
          deck's own one-line description, but on a card that already carries a
          badge, a number, a name and a count it was a fifth thing to read
          before deciding whether to open. `goal.tagline` still runs on the goal
          page's own hero, where there is room for it. */}
      <h3 className="goal-card__title font-heading text-title font-bold text-ink">{goal.title}</h3>

      <div className="goal-card__foot">
        {/* "Open for your input" promised the opposite of what the card opens
            onto: a goal with no strategies has no actions, and no action means
            nothing on that page to respond to. */}
        <span className="goal-card__counts text-small text-stone">
          {goal.strategies.length
            ? fill(t.goalCard.counts, { strategies: goal.strategies.length, actions })
            : t.goalCard.noStrategies}
        </span>
        <span className="goal-card__arrow">
          <Icon icon={ArrowRight02Icon} size={17} directional />
        </span>
      </div>
    </Link>
  )
}
