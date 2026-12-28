/**
 * The campaign's ribbon: one path, drawn three times a step apart.
 *
 * It is the thread between the site's fields of colour, the way it is between
 * the printed plan's cover and the slides of the posts. Always decorative, and
 * always routed through empty space — it never passes behind text.
 */
function Lines({ d, gap }: { d: string; gap: number }) {
  return [-1, 0, 1].map((i) => (
    <path key={i} d={d} pathLength={1} transform={`translate(0 ${i * gap})`} />
  ))
}

export function Ribbon({
  d,
  viewBox,
  color,
  gap = 11,
  className = '',
}: {
  d: string
  viewBox: string
  color: string
  gap?: number
  className?: string
}) {
  return (
    <svg
      aria-hidden
      data-draw=""
      viewBox={viewBox}
      className={`ribbon ${className}`}
      stroke={color}
    >
      <Lines d={d} gap={gap} />
    </svg>
  )
}

/** Drawn on 1440 × 280, with the seam itself at y = 140. */
const SEAMS = {
  a: 'M-40 66 C 150 26, 420 44, 590 120 S 830 262, 900 200 S 812 92, 742 158 S 1010 262, 1480 206',
  b: 'M-40 214 C 210 262, 480 214, 640 136 S 836 22, 890 78 S 800 194, 736 128 S 1080 24, 1480 78',
} as const

/**
 * Carries the ribbon across the line where two fields meet, changing colour as
 * it crosses. The box has no height of its own: each half lies over the clear
 * padding (`seam-bottom`, `seam-top`) of the section on its side.
 */
export function RibbonSeam({
  above,
  below,
  path = 'a',
}: {
  above: string
  below: string
  path?: keyof typeof SEAMS
}) {
  return (
    <div aria-hidden className="ribbon-seam">
      {[above, below].map((color, i) => (
        <div key={i} className="ribbon-seam__half">
          <Ribbon d={SEAMS[path]} viewBox="0 0 1440 280" color={color} />
        </div>
      ))}
    </div>
  )
}
