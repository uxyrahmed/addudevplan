import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { Outfit, Source_Sans_3 } from 'next/font/google'
import localFont from 'next/font/local'
import '../globals.css'
import { localizePlan } from '@/lib/plan-i18n'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { alternatesFor, siteUrl } from '@/lib/i18n/metadata'
import { isLocale, LOCALES, LOCALE_META } from '@/lib/i18n/config'

/**
 * The campaign's own faces, so the site, the printed plan and the posts read as
 * one publication: Outfit for headings, figures and controls, Source Sans 3 for
 * everything that is read in sentences.
 *
 * Both are variable. Headings run at Outfit's Regular — hierarchy is carried by
 * size and colour — and labels take a 500.
 */
const heading = Outfit({
  variable: '--font-heading-face',
  subsets: ['latin'],
  display: 'swap',
})

const body = Source_Sans_3({
  variable: '--font-body-face',
  subsets: ['latin'],
  display: 'swap',
})

/* ---------------------------------------------------------------- Thaana

   The two faces the campaign sets Dhivehi in. Each carries a `unicode-range`,
   so it claims only the characters it is meant to draw and hands the rest to
   the Latin faces above — and so an English page never downloads either.

   AK Veli also claims the digits: in Dhivehi headings the figures are Veli's
   own. In running text they are Source Sans 3's real italic, a little smaller,
   which is what `figures` below is for. The Arabic comma, semicolon and
   question mark come along because Dhivehi punctuates with them.

   Ranges are literals because the font loaders are read by the compiler, not
   executed. */

/** Headings, labels and figures. One weight: Bold. */
const thaanaHeading = localFont({
  src: '../fonts/AKVeli-Bold.otf',
  variable: '--font-thaana-heading-face',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: 'unicode-range', value: 'U+0030-0039, U+060C, U+061B, U+061F, U+0780-07BF' },
  ],
})

/** Running text. A drawn Bold as well, for emphasis inside a sentence. */
const thaanaBody = localFont({
  src: [
    { path: '../fonts/MVIlham-Regular.ttf', weight: '400', style: 'normal' },
    { path: '../fonts/MVIlham-Bold.ttf', weight: '700', style: 'normal' },
  ],
  variable: '--font-thaana-body-face',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+060C, U+061B, U+061F, U+0780-07BF' }],
})

/**
 * Figures inside Dhivehi sentences: the English face, italic, at nine tenths.
 *
 * Declared as an upright face holding only the digits and the marks that travel
 * with them, so the rule applies to every figure in the plan without a span
 * around each one.
 */
const figures = localFont({
  src: '../fonts/SourceSans3-Italic-latin.woff2',
  variable: '--font-figures-face',
  weight: '400 700',
  style: 'normal',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: 'unicode-range', value: 'U+0025, U+0030-0039, U+0041-005A, U+0061-007A' },
    { prop: 'size-adjust', value: '90%' },
  ],
})

/**
 * Both editions are built at build time. Twelve goals × two languages is 24
 * static pages, which is small enough that nothing here needs to be rendered on
 * demand.
 */
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }))
}

export async function generateMetadata(props: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await props.params
  if (!isLocale(lang)) return {}

  const t = getDictionary(lang)
  const { plan } = localizePlan(lang)

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${plan.title} ${plan.period}`,
      template: `%s — ${plan.title}`,
    },
    description: t.metadata.description,
    applicationName: plan.title,
    authors: [{ name: plan.author }],
    alternates: alternatesFor(lang, '/'),
    openGraph: {
      title: `${plan.title} ${plan.period}`,
      description: t.metadata.ogDescription,
      type: 'website',
      locale: lang,
      // Declared rather than left to the file convention. `opengraph-image.png`
      // lives at the app root, because a metadata image inside `app/[lang]`
      // fails the production build — Next cannot match the prerendered route
      // back to a source route under a dynamic segment. From the root the file
      // is still served, but it is no longer attached to these pages on its
      // own, so the card is named here. `metadataBase` makes the path absolute,
      // which is what a crawler needs.
      images: [
        {
          url: '/opengraph-image.png',
          width: 2400,
          height: 1350,
          alt: t.metadata.ogImageAlt,
        },
      ],
    },
  }
}

export const viewport: Viewport = {
  themeColor: '#004d80',
  width: 'device-width',
  initialScale: 1,
}

/**
 * The document shell, and the only place the reader's language is written down
 * as a fact about the page.
 *
 * A root layout under a dynamic segment, which is what lets `lang` and `dir`
 * reach the `<html>` element at all — the two attributes that decide which way
 * the page runs and which font a browser picks for a Thaana letter. `/admin`
 * has a root layout of its own for the same reason: it is the council's panel,
 * not part of the consultation, and it stays in English at one address.
 */
export default async function LocaleLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  // A path like /fr/goals/energy-security is not a language this site has —
  // 404 rather than quietly serving English under a French URL.
  if (!isLocale(lang)) notFound()

  const meta = LOCALE_META[lang]

  return (
    <html
      lang={meta.tag}
      dir={meta.dir}
      className={`site ${heading.variable} ${body.variable} ${thaanaHeading.variable} ${thaanaBody.variable} ${figures.variable} antialiased`}
      // Lets Next.js manage scroll restoration around our smooth scrolling.
      data-scroll-behavior="smooth"
      // Opts the document into the scroll-reveal "from" states. Rendered on the
      // server as well as the client so hydration sees identical markup.
      data-anim=""
    >
      <body>
        {/* Scripting off means nothing will ever reveal these, so show them.
            `visibility` is listed because the reveal now hides with it too —
            without this line the whole plan would be blank, not just static. */}
        <noscript>
          <style>{`html[data-anim] [data-reveal],html[data-anim] [data-enter]{opacity:1!important;visibility:visible!important;transform:none!important}`}</style>
        </noscript>
        {/* The document shell only. The consultation's own chrome — header,
            footer, feedback basket, scroll layer — lives in app/[lang]/(site). */}
        {children}
      </body>
    </html>
  )
}
