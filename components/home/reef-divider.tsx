import { DEPTH, REEF_SWELLS, TILE } from '@/lib/swell'

/** What the water meets: the ground of the section that comes next. */
const GROUND = {
  paper: 'var(--color-paper)',
  navy: 'var(--color-navy)',
} as const

/**
 * The reef line: where water meets land.
 *
 * Three offset swells drifting at different speeds, which is the one motif an
 * atoll city earns. It used to appear once, at the foot of the hero. It is a
 * rule now rather than an ornament: water never meets the page in a straight
 * line. Navy is water, and so is the wash of colour at the head of a goal page;
 * paper, the section tint and sand are land, and land meets land on a plain
 * edge. So the reef closes the hero, opens and closes the vision, and runs
 * under the title of every other page, and it is nowhere else.
 *
 * It overlaps the section above it and is filled with the ground of the one
 * below, so `into` names what it is running into.
 *
 * Each swell is an element of its own. Moved as a transform on a box, the drift
 * belongs to the compositor; moved inside one drawing it was repainted on every
 * frame, on every phone. No JavaScript, no scroll listener, nothing to load,
 * and under `prefers-reduced-motion` it settles to a still line.
 */
export function ReefDivider({ into = 'paper' }: { into?: keyof typeof GROUND }) {
  return (
    <div
      aria-hidden
      data-into={into}
      className="reef"
      style={{ ['--reef-ground' as string]: GROUND[into] }}
    >
      {REEF_SWELLS.map((swell) => (
        <svg
          key={swell.id}
          viewBox={`0 0 ${TILE * 2} ${DEPTH}`}
          preserveAspectRatio="none"
          className={`reef-swell reef-${swell.id}`}
        >
          <path d={swell.d} />
        </svg>
      ))}
    </div>
  )
}
