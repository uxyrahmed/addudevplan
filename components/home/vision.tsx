import { SplitHeading } from '@/components/motion/split-heading'
import { OCEAN_EDGE } from '@/lib/atoll-geometry'
import { TARGET_RESIDENTS, fmt } from '@/lib/plan'
import { localizePlan } from '@/lib/plan-i18n'
import { getDictionary } from '@/lib/i18n/dictionaries'
import type { Locale } from '@/lib/i18n/config'

/**
 * The hinge of the page: the moment the plan turns from diagnosis to intent.
 *
 * The plan's own wording is already one sentence that ends in the figure
 * ("…for young professionals with" → "35,000 residents by 2030"), so it is set
 * as a sentence that lands on the number rather than four centred blocks.
 *
 * An earlier version carried a measure bar from today's population to the 2030
 * target. It was removed: with nothing filled to the left of the marker it read
 * as a progress bar running the wrong way, and the same gap is already made
 * properly — and at length — in the out-migration section above. A graphic that
 * needs a caption to stop it misleading is not worth its height.
 *
 * The background is flat navy, not a gradient — a variable ground would make
 * every contrast ratio in the section a range instead of a number. The atoll
 * lies in it as a darker shape, the way it lies pale behind the title on the
 * plan's share card: the reef runs into this section and out of it again, so
 * what is between them is deep water, and this is what is under it. Darker than
 * the ground on purpose. White over it only gains contrast.
 */
export function Vision({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const { vision } = localizePlan(locale)

  return (
    <section
      id="vision"
      className="relative isolate scroll-mt-24 overflow-hidden bg-navy pt-16 pb-40 text-white sm:pt-24 sm:pb-52"
    >
      {/* A map does not mirror, so in the Dhivehi edition the shape changes
          sides and keeps its own left and right. */}
      <svg
        aria-hidden
        viewBox="58 24 1000 790"
        className="vision-atoll"
        data-reveal="fade"
      >
        {OCEAN_EDGE.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </svg>

      <div className="shell">
        {/* A rule instead of the tracked uppercase eyebrow used elsewhere —
            this is the one section marked as a chapter break. */}
        <div className="flex items-center gap-5">
          <span className="font-heading text-small whitespace-nowrap text-white/80">
            {vision.kicker}
          </span>
          <span aria-hidden data-reveal="draw" className="h-px flex-1 bg-white/30" />
        </div>

        <div className="mt-12 grid gap-y-12 lg:mt-20 lg:grid-cols-12 lg:gap-x-10">
          <SplitHeading className="font-display text-display-2 !text-white lg:col-span-6">
            {vision.name}
          </SplitHeading>

          <div className="lg:col-span-6 lg:col-start-7 xl:col-span-5 xl:col-start-8">
            {/* `as="p"` keeps the name as the section's only heading. */}
            <SplitHeading
              as="p"
              delay={0.12}
              className="max-w-[26ch] font-display text-title leading-[1.38] text-white/85"
            >
              {vision.headline}
            </SplitHeading>

            {/* Two lines rather than one flow: at these sizes a single space
                between the numeral and the words all but disappears. */}
            <p className="mt-7 font-heading" data-reveal="up">
              <span className="vision-figure block tabular-nums !text-white">
                {fmt(TARGET_RESIDENTS)}
              </span>
              <span className="mt-2 block text-display-3 text-white/85">
                {t.home.visionResidents}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
