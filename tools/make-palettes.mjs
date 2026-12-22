// Works out all 20 colours in light and dark, runs each through the app's own paint check, and writes mod/hooks/colors.ts.
// Run: node tools/make-palettes.mjs
import { writeFileSync } from 'node:fs'
import { makeColors } from '../mod/hooks/make-colors.js'

const hex = (L, C, H) => {
  const lin = c => {
    const a = c * Math.cos(H * Math.PI / 180), b = c * Math.sin(H * Math.PI / 180)
    const l = (L + .3963377774 * a + .2158037573 * b) ** 3
    const m = (L - .1055613458 * a - .0638541728 * b) ** 3
    const s = (L - .0894841775 * a - 1.291485548 * b) ** 3
    return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s]
  }
  while (C > 0 && lin(C).some(v => v < -.0005 || v > 1.0005)) C -= .002
  return '#' + lin(Math.max(C, 0)).map(v => {
    v = Math.min(1, Math.max(0, v))
    v = v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055
    return Math.round(v * 255).toString(16).padStart(2, '0')
  }).join('')
}

// name, hue, accent [light L, C], accent [dark L, C], tint strength
const LIST = [
  ['Cherry', 16, [.53, .2], [.7, .17], 1.2], ['Brick', 38, [.5, .12], [.68, .11], .65], ['Coral', 34, [.64, .19], [.76, .14], 1.35],
  ['Tangerine', 55, [.69, .18], [.78, .15], 1.15], ['Honey', 78, [.76, .16], [.82, .14], 1.35], ['Lemon', 100, [.86, .175], [.9, .16], 1.8],
  ['Lime', 128, [.73, .2], [.84, .18], 1.4], ['Fern', 158, [.53, .1], [.74, .11], .8], ['Mint', 172, [.6, .11], [.86, .1], 1.15], ['Teal', 196, [.52, .09], [.74, .1], .95],
  ['Sky', 232, [.6, .13], [.8, .1], 1.05], ['Cobalt', 262, [.5, .21], [.7, .15], 1.05], ['Navy', 268, [.36, .12], [.72, .09], .7],
  ['Lavender', 295, [.6, .13], [.81, .1], 1.05], ['Grape', 305, [.48, .2], [.72, .16], 1.1], ['Plum', 335, [.42, .14], [.71, .13], .9],
  ['Rose', 2, [.6, .19], [.78, .13], 1.1], ['Cocoa', 52, [.4, .07], [.72, .07], .5], ['Sand', 85, [.55, .06], [.82, .06], .75], ['Ink', 265, [.3, .01], [.88, .008], .12],
]

let bad = 0
const out = LIST.map(([name, h, al, ad, k]) => {
  const deep = name === 'Navy' ? 1.9 : 1
  const light = { 'surface-0': hex(.925, .03 * k, h), 'surface-1': hex(.955, .02 * k, h), 'surface-2': hex(.982, .01 * k, h), 'text-primary': hex(.24, .03 * k, h), 'text-secondary': hex(.39, .035 * k, h), 'text-muted': hex(.47, .035 * k, h) }
  // Strong enough to show in the sidebar, which lets a fifth of black and some of the Mac's own grey through.
  const tint = i => (.038 + .003 * i) * k * deep
  const dark = { 'surface-0': hex(.205, tint(0), h), 'surface-1': hex(.235, tint(1), h), 'surface-2': hex(.263, tint(2), h), 'surface-3': hex(.288, tint(3), h), 'text-primary': hex(.945, .012 * k, h), 'text-secondary': hex(.83, .018 * k, h), 'text-muted': hex(.73, .022 * k, h) }
  const accent = [hex(al[0], al[1], h), hex(ad[0], ad[1], h)]
  const { problems } = makeColors({
    label: name,
    roles: { danger: '#b5443a', success: '#4b8a34', warning: '#a9741a', pro: '#80568f' },
    light: { roles: { accent: accent[0] }, gray: { anchors: light } }, dark: { roles: { accent: accent[1] }, gray: { anchors: dark } },
  })
  const blocked = problems.filter(p => p.startsWith("Desktop won't paint"))
  if (blocked.length) { bad++; console.log(name, blocked) }
  const pops = L => [h + 65, h - 75, h + 175].map(x => hex(L, .13, (x + 360) % 360))
  const mode = (anchors, i) => ({ anchors, accent: accent[i], pops: pops(i ? .74 : .79) })
  return { id: name.toLowerCase(), name, light: mode(light, 0), dark: mode(dark, 1) }
})
if (bad) process.exit(1)
writeFileSync(new URL('../mod/hooks/colors.ts', import.meta.url), `// Written by tools/make-palettes.mjs. Change the recipe there, not here.

export type Surface = 'surface-0' | 'surface-1' | 'surface-2' | 'text-primary' | 'text-secondary' | 'text-muted'
export type Shade = { anchors: Record<Surface, string> & { 'surface-3'?: string }; accent: string; pops: readonly string[] }
export type Palette = { id: string; name: string; light: Shade; dark: Shade }

export const COLORS: readonly Palette[] = ${JSON.stringify(out, null, 2).replace(/"([a-z]+)":/g, '$1:').replaceAll('"', "'")}
`)
console.log(`${out.length} colours, ${bad} the app would refuse`)
