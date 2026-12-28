import { GoalCard } from './goal-card'
import { localizedGoals } from '@/lib/plan-i18n'
import type { Locale } from '@/lib/i18n/config'

/**
 * All twelve goals.
 *
 * A server component: with the search gone there is no state here, so the plan
 * data — the largest module in the project — has no reason to be shipped to the
 * browser at all. The cards render to HTML and nothing about this grid costs
 * anything at runtime.
 */
export function GoalGrid({ locale }: { locale: Locale }) {
  return (
    <ul
      // Four columns at the top end: twelve goals make three full rows of four,
      // and the whole set lands on one screen rather than asking the reader to
      // scroll a wall of cards to see what the plan covers. Three at `lg` and
      // two at `sm`, because a quarter-width card in the standard `shell` is
      // only 288px — narrower than the same card gets on a phone.
      className="goal-grid mt-10 grid gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4 xl:gap-5"
      data-reveal-stagger="0.035"
    >
      {localizedGoals(locale).map((goal) => (
        // `contents` so the card itself is the grid item and the cards in a row
        // stretch to a common height.
        <li key={goal.slug} className="contents">
          <GoalCard goal={goal} locale={locale} />
        </li>
      ))}
    </ul>
  )
}
