import { GoalTile } from './goal-tile'
import { localizedGoals } from '@/lib/plan-i18n'
import type { Locale } from '@/lib/i18n/config'

/**
 * All twelve goals, edge to edge.
 *
 * Six across, three, then two. Never four: the goal colours repeat every four
 * goals, so a four-column grid would set each column in a single colour.
 *
 * A server component, so the plan data never reaches the browser.
 */
export function GoalGrid({ locale }: { locale: Locale }) {
  return (
    <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
      {localizedGoals(locale).map((goal) => (
        <li key={goal.slug} className="contents">
          <GoalTile goal={goal} locale={locale} />
        </li>
      ))}
    </ul>
  )
}
