'use client'

import { useMemo } from 'react'
import { FeedbackControl } from '@/components/feedback/feedback-control'
import { useFeedback } from '@/components/feedback/feedback-store'
import { useLocale } from '@/components/i18n/locale-provider'
import { fill, fillNodes } from '@/lib/i18n/format'
import { isolate } from '@/lib/i18n/bidi'
import type { Goal } from '@/lib/plan'

/**
 * Strategies and actions for one goal, each action carrying its own feedback
 * control. A quiet progress line at the top tells the visitor how far through
 * this goal they are, which is what makes twelve goals feel finishable.
 */
export function StrategyList({ goal }: { goal: Goal }) {
  const { t, dir } = useLocale()
  const { countFor, ready } = useFeedback()

  const ids = useMemo(
    () => goal.strategies.flatMap((s) => s.actions.map((a) => a.id)),
    [goal],
  )
  const answered = ready ? countFor(ids) : 0
  const pct = ids.length ? Math.round((answered / ids.length) * 100) : 0

  if (!goal.strategies.length) {
    return (
      // "Tell us what they should include" invited a reply on a screen that has
      // nowhere to type one — every response control on this site belongs to an
      // action, and this goal has none yet. The state is named instead.
      <p className="shell mt-10 text-lead text-ink">{t.strategies.notPublished}</p>
    )
  }

  return (
    <>
      {/* The counts hold their place but stay blank until the basket has been
          read off localStorage.

          `ready` is false for the first client render — the server cannot see
          saved responses, so reading storage during render would break
          hydration and it has to happen in an effect. Rendering `0` in the
          meantime meant every arrival on a goal you had already answered
          printed "responded to 0 of 12 · 0%", then flipped to the real figures
          a commit later, with the bar animating up from empty. The layout is
          identical either way, so nothing moves; only the numbers arrive. */}
      {/* Stays under the site bar while the actions scroll beneath it, so the
          answer to "how much is left" is always on screen. */}
      <div className="sticky top-16 z-20 mt-10 bg-white sm:top-20">
        <div className="shell pt-3">
          <div className="flex items-baseline justify-between gap-4 pb-2.5">
            <p className="font-heading text-small text-ink" aria-busy={!ready}>
              {fillNodes(t.strategies.responded, {
                answered: (
                  <span className="tabular-nums" style={{ color: goal.textColor }}>
                    {ready ? answered : '—'}
                  </span>
                ),
                total: ids.length,
              })}
            </p>
            {/* Composed here rather than read from a dictionary, so it needs the
                same bidirectional isolate the dictionary strings get. */}
            <p className="font-heading text-small text-ink tabular-nums">
              {ready ? (dir === 'rtl' ? isolate(`${pct}%`) : `${pct}%`) : ''}
            </p>
          </div>
        </div>
        <div
          className="h-1.5 overflow-hidden bg-hairline"
          role="progressbar"
          aria-valuenow={answered}
          aria-valuemin={0}
          aria-valuemax={ids.length}
          aria-label={fill(t.strategies.progressAria, { number: goal.number })}
        >
          {/* The transition arrives with the data: animating from a placeholder
              zero would run the fill once per page view. */}
          <div
            className={`h-full ${
              ready ? 'transition-[width] duration-500 ease-[var(--ease-out-expo)]' : ''
            }`}
            style={{ width: `${pct}%`, background: goal.textColor }}
          />
        </div>
      </div>

      <ol className="shell">
        {goal.strategies.map((strategy) => (
          <li
            key={strategy.id}
            className="grid gap-x-16 gap-y-6 pt-14 lg:grid-cols-[0.5fr_1.5fr] lg:pt-20"
          >
            {/* The strategy holds its place beside its own actions. */}
            <div className="lg:sticky lg:top-40 lg:self-start" style={{ color: goal.textColor }}>
              <span className="block font-heading text-display-3 tabular-nums" aria-hidden>
                {strategy.number}
              </span>
              <h3 className="mt-1 max-w-[20ch] text-title" style={{ color: goal.textColor }}>
                <span className="sr-only">
                  {fill(t.strategies.strategyPrefix, { number: strategy.number })}
                </span>
                {strategy.title}
              </h3>
            </div>

            <ul className="border-t-2" style={{ borderColor: goal.textColor }}>
              {strategy.actions.map((action) => (
                <li key={action.id} className="border-b border-hairline py-5">
                  <FeedbackControl id={action.id} subject={action.text} accent={goal.textColor}>
                    <p className="max-w-[52ch] text-lead text-ink">{action.text}</p>
                  </FeedbackControl>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </>
  )
}
