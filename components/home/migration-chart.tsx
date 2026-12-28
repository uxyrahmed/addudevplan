import type { CSSProperties } from 'react'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { fill } from '@/lib/i18n/format'
import type { Locale } from '@/lib/i18n/config'
import type { LocalizedPlan } from '@/lib/plan-i18n'

/** Top of the scale. A little over the highest value, so that line has air above it. */
const MAX = 45
const TICKS = [0, 10, 20, 30, 40]

/** Positions are percentages of the plot, so it can be any size and any shape. */
const height = (value: number) => (value / MAX) * 100

/**
 * Addu's share of the national population against Male''s: the out-migration
 * story the plan opens with. The lines draw themselves in on scroll.
 *
 * Only the lines are a drawing. The scale, the years, the points and the names
 * are text and boxes laid over it. As one SVG the whole chart scaled together:
 * its labels came out at seven pixels on a phone, and its shape was fixed, so
 * beside the ledger it floated in the middle of its column. Apart, the drawing
 * stretches to whatever height the ledger leaves it and the type stays the size
 * it was set.
 *
 * Each count stands at its own year. They used to be spaced evenly, three years
 * and eight years the same distance apart, which bends the slope of a line that
 * is only there to show a slope.
 *
 * It reads left to right in both languages, as the years do. Said on the plot
 * rather than left to the page: in the Dhivehi edition an SVG label anchored to
 * its end hung off the wrong side, and the scale was printed over the first
 * points.
 *
 * `data` arrives with its two series names already in the reader's language.
 */
export function MigrationChart({ data, locale }: { data: LocalizedPlan['migration']; locale: Locale }) {
  const t = getDictionary(locale)
  const { series, years } = data
  const first = years[0]!
  const last = years[years.length - 1]!
  const along = (year: number) => ((year - first) / (last - first)) * 100

  return (
    <figure className="flex h-full flex-col">
      {/* Mirrors the ledger's header row exactly, so the two columns start on
          the same line and read as one pair rather than two loose objects. */}
      <figcaption className="flex items-baseline justify-between border-b border-hairline pb-2.5">
        {/* "Share of the Maldives" left the reader to supply the noun, and the
            two candidates — land and people — are not the same chart. */}
        <span className="font-body text-micro tracking-[0.1em] text-stone uppercase">
          {t.chart.nationalShare}
        </span>
        <span className="font-body text-micro tracking-[0.1em] whitespace-nowrap text-stone uppercase">
          {t.chart.nationalShareYears}
        </span>
      </figcaption>

      <div
        dir="ltr"
        className="share-chart"
        role="img"
        aria-label={fill(t.chart.chartAria, { subtitle: data.subtitle })}
      >
        <div className="share-chart__plot">
          {TICKS.map((tick) => (
            <span
              key={tick}
              className="share-chart__tick"
              style={{ bottom: `${height(tick)}%` }}
            >
              <span>{tick}%</span>
            </span>
          ))}

          {/* Every other year is named. Two of those stand close enough to the
              end of the scale to run into its label on a phone, and give way. */}
          {years.map((year, i) =>
            i % 2 === 0 || year === last ? (
              <span
                key={year}
                className={`share-chart__year ${year !== first && year !== last && (along(year) < 15 || along(year) > 85) ? 'max-sm:hidden print:hidden' : ''}`}
                style={{ left: `${along(year)}%` }}
              >
                {year}
              </span>
            ) : null,
          )}

          <div data-reveal="sweep" className="share-chart__lines">
            <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none">
              {series.map((s, si) => (
                <path
                  key={si}
                  d={s.values
                    .map(
                      (v, i) =>
                        `${i ? 'L' : 'M'}${along(years[i]!).toFixed(2)},${(100 - height(v)).toFixed(2)}`,
                    )
                    .join('')}
                  stroke={s.color}
                />
              ))}
            </svg>

            {series.map((s, si) => (
              <div key={si} style={{ color: s.color } as CSSProperties}>
                {s.values.map((v, i) => (
                  <span
                    key={i}
                    className="share-chart__point"
                    style={{ left: `${along(years[i]!)}%`, bottom: `${height(v)}%` }}
                  />
                ))}
                {/* Named where it ends, rather than in a key under the drawing
                    that has to be matched back to it by colour. */}
                <span
                  className="share-chart__name"
                  style={{ bottom: `${height(s.values[s.values.length - 1]!)}%` }}
                >
                  {s.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reads off the two lines and stops. It used to close on "the same story
          as the bars", which pointed at a graphic with no name on the page and
          asserted that the two charts mean the same thing — a reading, not a
          measurement. */}
      <p className="text-small text-stone">{t.chart.reading}</p>
    </figure>
  )
}
