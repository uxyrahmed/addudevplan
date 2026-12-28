import { SplitHeading } from '@/components/motion/split-heading'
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
 * every contrast ratio in the section a range instead of a number.
 */
export function Vision({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const { vision } = localizePlan(locale)

  return (
    <section id="vision" className="seam-top seam-bottom scroll-mt-24 bg-lime text-navy-deep">
      <div className="shell">
        <p className="font-heading text-lead">{vision.kicker}</p>
        <h2 className="mt-3 max-w-[16ch] text-display-2 !text-navy-deep">{vision.name}</h2>

        {/* One sentence, read straight through: the headline, the figure it ends
            on, and what the figure counts. */}
        <div className="mt-12 sm:mt-16">
          <SplitHeading as="p" delay={0.12} className="max-w-[34ch] font-heading text-display-3">
            {vision.headline}
          </SplitHeading>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-3 font-heading" data-reveal="up">
            <span className="text-[clamp(5rem,19vw,17rem)] leading-[0.86] tracking-[-0.045em] tabular-nums rtl:leading-[1.1] rtl:tracking-normal">
              {fmt(TARGET_RESIDENTS)}
            </span>
            <span className="text-display-3">{t.home.visionResidents}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
