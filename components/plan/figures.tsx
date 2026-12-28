/**
 * A sentence with its quantities picked out.
 *
 * A target is a number somebody will be held to, set inside a sentence: "85% of
 * homes", "36 km of quality roads". The words stay exactly as the plan has
 * them; this only puts a mark on the figures, so that a page of targets can be
 * read across by its numbers and each number still has its sentence around it.
 *
 * What counts as one, in either edition: digits with their separators, and the
 * per-cent sign or the unit that belongs to them. The sign is allowed on both
 * sides because Dhivehi copy writes it on both. Years are left alone. Every
 * target has one, and they are when, not how much.
 *
 * Plain spans, with no direction of their own: the isolates that hold "36 km"
 * together in a line of Thaana are characters in the text, and they go on
 * working across an inline element.
 */
const QUANTITY = /%?\d(?:[\d,.]*\d)?%?(?:\s(?:km|cbm)\b)?/g
const YEAR = /^(?:19|20)\d\d$/

export function Figures({ text, className }: { text: string; className: string }) {
  const parts: React.ReactNode[] = []
  let from = 0
  for (const match of text.matchAll(QUANTITY)) {
    if (YEAR.test(match[0])) continue
    parts.push(text.slice(from, match.index))
    parts.push(
      <span key={match.index} className={className}>
        {match[0]}
      </span>,
    )
    from = match.index + match[0].length
  }
  parts.push(text.slice(from))
  return <>{parts}</>
}
