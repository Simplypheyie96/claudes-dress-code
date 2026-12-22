// Drawings for the box, worked out from a number so the same reply always gets the same plant.

import { alive, moving } from './motion.js'

const STEM = '#4a8f6a'
const LEAF = '#5aa87e'
const BLOOMS = ['#e08a9b', '#e0a63c', '#d9694f', '#9a7fc4']

const n1 = (n: number) => Math.round(n * 10) / 10

// A steady stream of 0-to-1 numbers for one seed.
const dice = (seed: number) => {
  let a = (seed * 2654435761) >>> 0 || 1
  return () => {
    a ^= a << 13
    a ^= a >>> 17
    a ^= a << 5
    a >>>= 0
    return a / 4294967296
  }
}

const leaf = (long: number, wide: number) =>
  `M0 0Q${n1(long * 0.4)} ${n1(-wide)} ${n1(long)} 0Q${n1(long * 0.4)} ${n1(wide)} 0 0Z`

// Everything grows from its own root once, then rests.
export const GROW = `<style>
.s{stroke-dasharray:1;animation:s .6s cubic-bezier(.45,.05,.35,1) both}
.g{animation:g .5s cubic-bezier(.23,1,.32,1) both}
@keyframes s{from{stroke-dashoffset:1}}
@keyframes g{from{transform:scale(0)}}
@media (prefers-reduced-motion:reduce){.s,.g{animation:none}}
</style>`

const part = (x: number, y: number, turn: number, shape: string, delay: number) =>
  `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(turn)})"><g class="g" style="animation-delay:${n1(delay * 10) / 10}s">${shape}</g></g>`

const stem = (d: string, wide = 1.6) =>
  `<path class="s" pathLength="1" d="${d}" fill="none" stroke="${STEM}" stroke-width="${wide}" stroke-linecap="round"/>`

const CELL = 36
const GROUND = 50

const plant = (index: number, x: number) => {
  const roll = dice(index * 31 + 5)
  const kind = Math.floor(roll() * 4)
  const tall = 26 + roll() * 14
  const lean = (roll() - 0.5) * 8
  const bloom = BLOOMS[Math.floor(roll() * 4)]
  const top = -tall
  const at = (t: number) => ({ x: x + lean * t * t, y: -tall * t })
  let out = stem(`M${n1(x)} 0Q${n1(x)} ${n1(-tall / 2)} ${n1(x + lean)} ${n1(top)}`)

  if (kind === 0) {
    // Fern: pairs of leaflets, shorter towards the tip.
    for (let t = 0.2; t < 0.98; t += 0.13) {
      const p = at(t)
      const long = 13 * (1.08 - t)
      for (const side of [-1, 1]) {
        out += part(p.x, p.y, side < 0 ? 205 : -25, `<path d="${leaf(long, 2.1)}" fill="${LEAF}"/>`, 0.2 + t * 0.4)
      }
    }
    return out
  }
  const low = at(0.32)
  out += part(low.x, low.y, -35, `<path d="${leaf(12, 3.6)}" fill="${LEAF}"/>`, 0.3)
  out += part(low.x, low.y + 3, 215, `<path d="${leaf(10, 3.2)}" fill="${LEAF}"/>`, 0.35)

  if (kind === 1) {
    // Daisy.
    let petals = ''
    for (let a = 0; a < 360; a += 45) petals += `<path d="${leaf(8, 2.9)}" fill="${bloom}" transform="rotate(${a})"/>`
    out += part(x + lean, top, 0, `${petals}<circle r="2.6" fill="#f6e3a6"/>`, 0.5)
  } else if (kind === 2) {
    // Berries on short twigs.
    for (const [t, side] of [[0.6, 1], [0.75, -1], [0.88, 1], [1, 0]] as const) {
      const p = at(t)
      out += part(p.x + side * 5, p.y - 1, 0, `<circle r="3" fill="${bloom}"/>`, 0.3 + t * 0.35)
    }
  } else {
    // Tulip.
    out += part(x + lean, top + 2, 0, `<path d="M0 0C-7 0-7-7-5.500-12L-2.300-8L0-13L2.300-8L5.500-12C7-7 7 0 0 0Z" fill="${bloom}"/>`, 0.5)
  }
  return out
}

export const GARDEN_ROW = 16

export const gardenWidth = (count: number) => Math.min(count, GARDEN_ROW) * CELL

/** One plant for each finished reply in the chat; the newest grows in at the end. */
export const garden = (count: number, isStill = false) => {
  const first = Math.max(1, count - GARDEN_ROW + 1)
  const wide = (count - first + 1) * CELL
  // Each plant is drawn around its own root, so it can sway from there.
  const stand = (body: string, i: number) => `<g transform="translate(${(i - first + 0.5) * CELL} ${GROUND})">${isStill ? body : alive(body, i - first)}</g>`
  let old = ''
  // Only the newest one grows: the rest lose the classes that draw them in.
  for (let i = first; i < count; i++) old += stand(plant(i, 0).replaceAll(/ class="[sg]"| style="animation-delay:[^"]*"| pathLength="1"/g, ''), i)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wide} 52" width="${wide}" height="52">${GROW}${isStill ? '' : moving('sway')}${old}${stand(plant(count, 0), count)}</svg>`
}
