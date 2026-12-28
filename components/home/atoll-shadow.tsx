import { OCEAN_EDGE } from '@/lib/atoll-geometry'

/**
 * The atoll as it lies under deep water: its ocean edge, a shade darker than
 * the navy it is in.
 *
 * Darker than the ground on purpose. White set over it only gains contrast.
 *
 * A map does not mirror, so in the Dhivehi edition the shape changes sides with
 * the layout and keeps its own left and right.
 */
export function AtollShadow({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="58 24 1000 790"
      className={`atoll-shadow ${className}`}
      data-reveal="fade"
    >
      {OCEAN_EDGE.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  )
}
