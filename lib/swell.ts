/**
 * The three swells of the reef line, drawn rather than traced.
 *
 * Each is a sum of sines, and every frequency is a whole number of crests to
 * the tile. That is what lets one drift past its own end without a join: the
 * line leaves the tile at the height and the slope it came in at. The mixing is
 * the other half of it. A single sine repeats every crest and reads as a border
 * pattern; two or three of them together never make the same crest twice in a
 * row, which is what water does.
 */

/** One tile, in drawing units. The path runs for two, so it can shift by one. */
export const TILE = 1440
/** Depth of the drawing: crest room above, solid fill below. */
export const DEPTH = 120

type Swell = {
  id: 'back' | 'mid' | 'front'
  /** Mean height, measured down from the top of the drawing. */
  mean: number
  /** `[crests per tile, height, phase]` for each sine in the sum. */
  sines: readonly (readonly [crests: number, height: number, phase: number])[]
}

const SWELLS: readonly Swell[] = [
  { id: 'back', mean: 42, sines: [[2, 13, 0.6], [3, 9, 2.4], [5, 3, 1.1]] },
  { id: 'mid', mean: 58, sines: [[2, 12, 3.4], [3, 10, 0.2], [4, 4, 4.4]] },
  { id: 'front', mean: 76, sines: [[2, 15, 1.9], [3, 9, 5.1], [5, 2.5, 0.4]] },
]

/** Points per tile. Twelve or so to the shortest crest is past what an eye can tell. */
const STEPS = 30

function draw({ mean, sines }: Swell) {
  const turn = (2 * Math.PI) / TILE
  const at = (x: number) =>
    sines.reduce((y, [k, h, p]) => y + h * Math.sin(k * turn * x + p), mean)
  const slope = (x: number) =>
    sines.reduce((m, [k, h, p]) => m + h * k * turn * Math.cos(k * turn * x + p), 0)

  // Each span is a cubic with the curve's own slope at both ends, so the joins
  // are smooth and thirty points do the work of several hundred.
  const step = TILE / STEPS
  const n = (v: number) => v.toFixed(1)
  let d = `M0,${n(at(0))}`
  for (let i = 0; i < STEPS * 2; i++) {
    const a = i * step
    const b = a + step
    d += `C${n(a + step / 3)},${n(at(a) + (slope(a) * step) / 3)} ${n(b - step / 3)},${n(at(b) - (slope(b) * step) / 3)} ${n(b)},${n(at(b))}`
  }
  return `${d}V${DEPTH}H0Z`
}

export const REEF_SWELLS = SWELLS.map((swell) => ({ id: swell.id, d: draw(swell) }))
