import Link from 'next/link'
import { localePath, type Locale } from '@/lib/i18n/config'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { fill } from '@/lib/i18n/format'
import { localizedGoals } from '@/lib/plan-i18n'

/**
 * The other eleven goals, one click from any of them.
 *
 * Numbers only, named for assistive technology and on hover. Below `lg` the
 * row would be too tight for a thumb, and the footer's list does this job.
 */
export function GoalRail({ current, locale }: { current: string; locale: Locale }) {
  const t = getDictionary(locale)
  return (
    <nav aria-label={t.footer.allGoalsLabel} className="goal-rail hidden lg:block">
      <ol className="flex">
        {localizedGoals(locale).map((goal) => {
          const active = goal.slug === current
          const name = fill(t.goal.metaTitle, { number: goal.number, title: goal.title })
          return (
            <li key={goal.slug}>
              <Link
                href={localePath(locale, `/goals/${goal.slug}`)}
                transitionTypes={['page-forward']}
                aria-label={name}
                title={name}
                aria-current={active ? 'page' : undefined}
                prefetch={false}
                className={`grid size-11 place-items-center rounded-full font-heading text-small tabular-nums transition-colors ${
                  active ? 'bg-white text-ink' : 'text-white hover:bg-white/20'
                }`}
              >
                {goal.number}
              </Link>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
