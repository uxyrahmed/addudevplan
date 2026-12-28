import Link from 'next/link'
import { notFound } from 'next/navigation'
import ArrowRight02Icon from '@hugeicons/core-free-icons/ArrowRight02Icon'
import Comment01Icon from '@hugeicons/core-free-icons/Comment01Icon'
import { Icon } from '@/components/ui/icon'
import { Hero } from '@/components/home/hero'
import { ReefDivider } from '@/components/home/reef-divider'
import { StatCounter } from '@/components/home/stat-counter'
import { AtollMap } from '@/components/home/atoll-map'
import { PopulationRegister } from '@/components/home/population-gap'
import { Vision } from '@/components/home/vision'
import { PlanComment } from '@/components/feedback/plan-comment'
import { SplitHeading } from '@/components/motion/split-heading'
import { GoalDock } from '@/components/plan/goal-dock'
import { GoalGrid } from '@/components/plan/goal-grid'
import { ViewTransition } from '@/components/motion/view-transition'
import { PILLAR_GLYPHS } from '@/lib/pillar-glyphs'
import { TOTAL_ACTIONS } from '@/lib/plan'
import { localizePlan } from '@/lib/plan-i18n'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { fill } from '@/lib/i18n/format'
import { isLocale, localePath } from '@/lib/i18n/config'

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  const t = getDictionary(lang)
  const {
    gan,
    goals,
    headlineFacts,
    initiatives,
    initiativesIntro,
    islands,
    pillars,
    pillarsIntro,
    turningPoint,
  } = localizePlan(lang)

  return (
    <ViewTransition
      enter={{ 'page-forward': 'page-forward', 'page-back': 'page-back', default: 'none' }}
      exit={{ 'page-forward': 'page-forward', 'page-back': 'page-back', default: 'none' }}
      default="none"
    >
      <Hero>
        <GoalDock locale={lang} label={t.home.goalsTitle} />
      </Hero>
      <ReefDivider />

      {/* ---------------------------------------- Addu is at a turning point */}
      <section id="turning-point" className="scroll-mt-24 py-20 sm:py-32">
        <div className="shell">
          {/* `opener`: heading beside the text it opens, from `xl` up. See the
              utility in globals.css for the measure it is built on.

              The facts sit in the heading's column rather than in a row under
              the pair. Two lines of heading against four paragraphs left 450px
              of nothing down the left, and a void that size stops reading as
              margin. Explicit placement, so the DOM order stays heading, prose,
              facts and the stacked layout is unchanged; `self-end` lands the
              facts on the same baseline as the last line of the prose. */}
          <div className="opener xl:grid-rows-[auto_1fr]">
            <SplitHeading className="max-w-[16ch] font-display text-display-2 font-bold xl:col-start-1 xl:row-start-1">
              {turningPoint.title}
            </SplitHeading>

            {/* The first paragraph is the standfirst and is set as one. The
                other three are the longest read on the page and stay at body
                size: four paragraphs at lead size was a lot of large type to
                ask anyone through. */}
            <div className="mt-8 max-w-[70ch] space-y-5 text-body text-slate xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:mt-2">
              {turningPoint.paragraphs.map((paragraph, i) => (
                <p key={paragraph.slice(0, 32)} className={i === 0 ? 'pb-1 text-lead text-ink' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>

            <dl
              className="mt-14 grid grid-cols-2 gap-x-6 gap-y-9 border-t border-hairline pt-9 md:grid-cols-4 xl:col-start-1 xl:row-start-2 xl:mt-12 xl:grid-cols-2 xl:self-end"
              data-reveal-stagger="0.09"
            >
              {headlineFacts.map((fact) => (
                <div key={fact.label} data-reveal="up">
                  <dt className="sr-only">{fact.label}</dt>
                  <dd>
                    <StatCounter
                      value={fact.value}
                      className="block font-display text-display-3 font-bold text-navy tabular-nums"
                    />
                    <span className="mt-1.5 block text-small text-slate">{fact.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Geography & growth */}
      <section className="bg-shell pt-20 pb-44 sm:pt-28 sm:pb-60">
        <div className="shell">
          {/* The map takes the larger share. It is the one picture on the page
              that is of the city, and at half the column it was a drawing beside
              some text. Its names hold their size as it grows, so it fills the
              space without raising its voice. Centred against the copy: the map
              is much the taller, and anchoring the copy to its top left a hole
              under the island list. */}
          <div className="atoll grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16 xl:gap-20">
            <div>
              <SplitHeading className="font-display text-display-3 font-bold">
                {t.home.geographyTitle}
              </SplitHeading>
              {/* The four islands are named on the map and again in the list
                  below it, so this does not name them a third time. What is
                  left is the only thing the section is actually arguing. */}
              <p className="mt-6 max-w-[62ch] text-lead text-slate">{t.home.geographyBody}</p>

              {/* Two columns, so four islands are two rows. Numbered to match
                  the map beside it, which is what carries the key at the widths
                  where the map drops its own names. */}
              <div className="mt-8">
                <p className="font-heading text-body text-ink">{t.home.islandsLabel}</p>
                <ul className="mt-3 grid grid-cols-2 gap-x-8">
                  {islands.map((island, i) => (
                    <li
                      key={island}
                      // Pointing at a name here finds its marker on the map:
                      // `.atoll` in globals.css ties the two together.
                      data-island={i + 1}
                      className="flex items-center gap-3 border-t border-hairline py-2.5 text-small text-slate"
                    >
                      <span
                        aria-hidden
                        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy text-[11px] font-bold text-white"
                      >
                        {i + 1}
                      </span>
                      {island}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div data-reveal="fade" className="w-full">
              <AtollMap islands={islands} gan={gan} />
            </div>
          </div>

          {/* Out-migration. The figure and the two counts it is drawn from —
              the settlement timeline, the year-by-year ledger and the national
              share chart now live on /background.

              They were about a quarter of this page's height, and roughly seven
              screens on a phone, sitting between a resident and the goals they
              came to answer. Nothing is cut: the case is worth reading in full,
              which is exactly why it deserves a page rather than the middle of
              this one. */}
          <div
            id="out-migration"
            className="mt-16 scroll-mt-24 border-t border-hairline pt-12"
          >
            {/* No heading. The figure below opens with the register set at
                display size and finishes the sentence in words — it is already
                the clearest statement of the section, and a small grey line
                above it was only saying the same thing quietly first. */}

            {/* Figure on the left, everything that qualifies it on the right —
                where the resident count has got to and where the plan means it
                to get. The qualifier used to sit under the number while the
                right-hand column held two lines and 230px of nothing; split
                this way the columns come out level. */}
            <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start xl:gap-x-20">
              <PopulationRegister locale={lang} />
              <div className="max-w-[52ch] lg:pt-8">
                {/* States where the count has got to and where the plan means
                    it to get, and stops there. It used to add that closing the
                    register-to-resident gap "is what the whole plan is for",
                    which is a claim about the plan that this section's figures
                    do not make. */}
                <p className="text-lead text-slate">{t.home.registerTarget}</p>

                {/* A control, not a text link. This is the only route to the
                    evidence from the home page, so it is given a border and a
                    target and reads as somewhere to go. It names what is on the
                    other end rather than saying "read more", so the reader
                    knows whether the trip is worth making. The counts it used
                    to sit under — the register and the residents for 2022 — are
                    on the other end of it now, and nowhere else on this page. */}
                <Link
                  href={localePath(lang, '/background')}
                  transitionTypes={['page-forward']}
                  className="screen-only group mt-6 inline-flex items-center gap-3 rounded-full border border-hairline bg-white px-5 py-3 text-small font-semibold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
                >
                  {t.home.backgroundLink}
                  <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                    <Icon icon={ArrowRight02Icon} size={16} directional />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ReefDivider into="navy" />
      <Vision locale={lang} />
      <ReefDivider />

      {/* ------------------------------------------------------------ Pillars */}
      <section id="pillars" className="scroll-mt-24 py-20 sm:py-32">
        <div className="shell">
          <div className="opener">
            <SplitHeading className="max-w-[18ch] font-display text-display-2 font-bold">
              {pillarsIntro.title}
            </SplitHeading>
            <p className="mt-8 max-w-[68ch] text-lead text-slate xl:mt-2">{pillarsIntro.body}</p>
          </div>

          {/* Five quiet entries on a rule, not five colour plates.

              They used to be full-bleed grounds in the pillar colours, white
              type, a 124px glyph on each — the loudest block on the page, and
              sitting directly above the twelve goals they are meant to
              introduce. The council's note in review was that the goals should
              carry this page and the pillars should not compete with them, so
              the plates are gone and the goal cards grew instead.

              What survives is what the plates were carrying: the numeral, the
              deck's own phrase, and the glyph. The colour moves off the ground
              and onto the mark and the numeral, which is enough to keep the
              five told apart and costs nothing in prominence. Every
              `textColor` clears 4.5:1 on white.

              They hang on one line, with a node for each: see `.pillar-rail`. */}
          <div className="pillar-rail mt-14 sm:mt-16" data-reveal-stagger="0.07">
            <span aria-hidden data-reveal="draw" className="pillar-rail__line" />
            <ul className="pillar-rail__set">
              {pillars.map((pillar, i) => (
                <li
                  key={pillar.id}
                  data-reveal="fade"
                  className="pillar"
                  style={{ ['--pillar' as string]: pillar.color }}
                >
                  <div className="flex items-center gap-2.5" style={{ color: pillar.textColor }}>
                    <Icon icon={PILLAR_GLYPHS[pillar.id]} size={26} weight={1.5} />
                    {/* Ornamental: it numbers the five for the eye, and the
                        heading below is what actually gets read out. */}
                    <span aria-hidden className="font-heading text-small tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-heading text-body leading-snug text-ink lg:max-w-[20ch]">
                    {pillar.phrase}
                  </h3>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- Goals */}
      <section id="goals" className="scroll-mt-24 bg-shell py-20 sm:py-32">
        <div className="shell">
          <div className="opener">
            <SplitHeading className="font-display text-display-2">{t.home.goalsTitle}</SplitHeading>
            {/* The draft's own sentence used to name a count of pillars —
                "four" — that its pillars slide, two sections up, contradicted
                with five. The clause was dropped rather than arbitrated: the
                site should not pick a side on a number the council is still
                settling. The 16 August draft has settled it, and reads "aligned
                with five sustainability pillars"; the clause could be restored
                now, but the deck still does not say which goals sit under which
                pillar, so restoring it would put a count on the page that
                nothing below it can show.

                The vision is named as the vision section names it, not as
                "Sustainable Addu City". The draft's sentence still has not
                caught up with its own rename, so carrying it verbatim would
                have the page calling the same thing two names within one
                scroll. */}
            <p className="mt-5 max-w-[68ch] text-lead text-slate xl:mt-2">{t.home.goalsBody}</p>
          </div>

          <GoalGrid locale={lang} />
        </div>
      </section>

      {/* -------------------------------------------------------- Initiatives */}
      <section id="initiatives" className="scroll-mt-24 py-20 sm:py-32">
        <div className="shell">
          {/* The heading is the first cell, not a row of its own. Eleven items
              never fill a grid of two or three: they left a hole at the end of
              the last row. The heading makes twelve, and the block closes.

              `contents` on the list keeps it a list of eleven while its items
              take their places in the same grid as the heading, which is also
              why the stagger hangs on the wrapper: an element with no box of
              its own never comes into view. */}
          <div
            className="grid gap-x-12 gap-y-12 sm:grid-cols-2 xl:grid-cols-3 xl:gap-x-16 xl:gap-y-14"
            data-reveal-stagger="0.05"
          >
            <div>
              <SplitHeading className="font-display text-display-2 font-bold">
                {initiativesIntro.title}
              </SplitHeading>
              <p className="mt-6 max-w-[44ch] text-lead text-slate">{initiativesIntro.body}</p>
            </div>

            <ol className="contents">
              {initiatives.map((item) => (
                <li key={item.number} data-reveal="up" className="border-t border-hairline pt-6">
                  <div className="flex items-baseline gap-4">
                    <span className="font-heading text-title text-navy tabular-nums">
                      {item.number}
                    </span>
                    <h3 className="font-heading text-title text-ink">{item.title}</h3>
                  </div>
                  <p className="mt-3 text-small text-slate">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- Feedback */}
      <section id="feedback" className="scroll-mt-24 bg-sand py-20 sm:py-32">
        <div className="shell">
          {/* Two ways in, side by side once there is width for them.

              The left column is the plan's own invitation — read a goal, answer
              its actions — and it used to be the only one. That suited the site
              exactly as far as a reader who wanted to answer an action; a reader
              who wanted to answer the plan had to pick an action to say it
              under. The box on the right is for them, and it belongs here rather
              than in a thirteenth goal page: this is the block a reader who has
              finished the page arrives at with something to say.

              It sits beside the invitation, not below it, so neither reads as
              the afterthought. The left column keeps its 54ch measure; the
              slack goes to the box.

              The lede here used to end "Nothing is sent until you have reviewed
              them", which stopped being true when the basket started sending
              itself — and it would have been read as covering this box too. */}
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
            <div className="max-w-[54ch]">
              <SplitHeading className="max-w-[18ch] font-display text-display-2 font-bold">
                {t.home.feedbackTitle}
              </SplitHeading>
              <p className="mt-7 text-lead text-slate">
                {fill(t.home.feedbackBody, { count: TOTAL_ACTIONS })}
              </p>
              <Link
                href={localePath(lang, `/goals/${goals[0]!.slug}`)}
                transitionTypes={['page-forward']}
                className="screen-only group mt-9 inline-flex items-center gap-2.5 rounded-full bg-navy px-6 py-3.5 font-heading text-small text-white transition-colors hover:bg-navy-deep"
              >
                <Icon icon={Comment01Icon} size={17} />
                {t.home.startWithGoalOne}
                <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                  <Icon icon={ArrowRight02Icon} size={17} directional />
                </span>
              </Link>
            </div>

            <PlanComment />
          </div>
        </div>
      </section>
    </ViewTransition>
  )
}
