'use client'

import { useMemo, type ReactNode } from 'react'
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
 *
 * The section's heading comes in as `children`, so that the progress can stand
 * beside it without the words having to be sent to the client twice.
 */
export function StrategyList({ goal, children }: { goal: Goal; children?: ReactNode }) {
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
      <>
        {children}
        <p className="mt-12 rounded-3xl border border-dashed border-hairline p-8 text-lead text-stone">
          {t.strategies.notPublished}
        </p>
      </>
    )
  }

  return (
    <>
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
        <div>{children}</div>

        {/* The counts hold their place but stay blank until the basket has been
            read off localStorage.

            `ready` is false for the first client render — the server cannot see
            saved responses, so reading storage during render would break
            hydration and it has to happen in an effect. Rendering `0` in the
            meantime meant every arrival on a goal you had already answered
            printed "responded to 0 of 12 · 0%", then flipped to the real figures
            a commit later. The layout is identical either way, so nothing moves;
            only the numbers arrive. */}
        <div className="screen-only goal-progress rounded-3xl border border-hairline bg-white p-5 sm:p-6" data-reveal="fade">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-small font-semibold text-ink" aria-busy={!ready}>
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
                same bidirectional isolate the dictionary strings get — otherwise
                the per-cent sign lands to the left of the figure. */}
            <p className="text-small tabular-nums text-mist">
              {ready ? (dir === 'rtl' ? isolate(`${pct}%`) : `${pct}%`) : ''}
            </p>
          </div>
          {/* One mark per action, gathered by strategy, the way the pill at the
              foot of the screen keeps one per goal. A single bar said how much
              was done; this also says where the gaps are. */}
          <div
            className="mt-4 flex gap-2.5"
            role="progressbar"
            aria-valuenow={answered}
            aria-valuemin={0}
            aria-valuemax={ids.length}
            aria-label={fill(t.strategies.progressAria, { number: goal.number })}
          >
            {goal.strategies.map((strategy) => (
              <span
                key={strategy.id}
                className="flex min-w-0 gap-1"
                style={{ flex: strategy.actions.length }}
              >
                {strategy.actions.map((action) => (
                  <span
                    key={action.id}
                    className="goal-progress__mark"
                    data-done={ready && countFor([action.id]) ? '' : undefined}
                  />
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>

      <ol className="goal-strategies mt-14 sm:mt-16">
        {goal.strategies.map((strategy) => (
          <li key={strategy.id} className="goal-strategy">
            {/* The strategies are a numbered run, so they hang on one line. From
                `lg` the number and its title hold still while that strategy's
                actions go by, and the disc travels down the line as they do. */}
            <div className="goal-strategy__head">
              <div className="goal-strategy__title flex items-start gap-4 sm:gap-5">
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full font-heading text-small text-white tabular-nums sm:h-14 sm:w-14 sm:text-body"
                  style={{ background: goal.textColor }}
                  aria-hidden
                >
                  {strategy.number}
                </span>
                <h3 className="pt-2.5 font-heading text-title sm:pt-3" style={{ color: goal.textColor }}>
                  <span className="sr-only">
                    {fill(t.strategies.strategyPrefix, { number: strategy.number })}
                  </span>
                  {strategy.title}
                </h3>
              </div>
            </div>

            <ul className="goal-strategy__actions" data-reveal-stagger="0.06">
              {strategy.actions.map((action) => (
                <li
                  key={action.id}
                  data-reveal="up"
                  className="goal-action rounded-3xl border border-hairline bg-white p-5 sm:px-6"
                >
                  <p className="font-heading text-body text-ink sm:text-lead">{action.text}</p>
                  <FeedbackControl id={action.id} subject={action.text} accent={goal.textColor} />
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </>
  )
}
