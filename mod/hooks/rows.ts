// The row of little drawings at the foot of the newest reply: one for each reply in the chat. Every box has a set of
// its own, in its own art style. Each drawing stands on y=0, up to 46 tall and 16 to either side.

import type { Palette } from './colors.js'
import { dice, INKS, names, star4 } from './patterns.js'
import type { Inks } from './patterns.js'
import { garden, GARDEN_ROW, GROW } from './plants.js'
import { alive, moving } from './motion.js'
import type { Move } from './motion.js'

const n1 = (n: number) => Math.round(n * 10) / 10
const CELL = 36
const LONGEST = GARDEN_ROW

type Item = (c: Inks, fill: string, roll: () => number) => string
type Row = { name: string; move: Move; scale?: number; defs?: (c: Inks) => string; items: readonly Item[] }

const star5 = (r: number, k = 0.45) =>
  `M${Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, q = i % 2 ? r * k : r; return `${n1(q * Math.cos(a))} ${n1(q * Math.sin(a))}` }).join('L')}Z`
const HEART = 'M0 0C-6-6-15-11-15-19C-15-27-4-29 0-21C4-29 15-27 15-19C15-11 6-6 0 0Z'
const put = (x: number, y: number, body: string, turn = 0) => `<g transform="translate(${x} ${y})${turn ? ` rotate(${n1(turn)})` : ''}">${body}</g>`
const tilt = (roll: () => number, most: number, body: string) => `<g transform="rotate(${n1((roll() - 0.5) * 2 * most)})">${body}</g>`
const shade = '<feDropShadow dx="0.6" dy="1.4" stdDeviation="1" flood-color="#000" flood-opacity=".28"/>'

// ---- crayon: scribbled in, then outlined
const doodle = (outline: string, extra = ''): Item => (c, fill, roll) => {
  const k = [c.accent, ...c.pops].indexOf(fill)
  return tilt(roll, 4, `<g filter="url(#wax)"><path d="${outline}" fill="url(#k${k})"/><path d="${outline}${extra}" fill="none" stroke="${c.ink}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>`)
}

// ---- pixel
const SPRITES = [
  ['   ###   ', '  #ooo#  ', ' #owoow# ', '#oo#oo#o#', '#oo#oo#o#', '#ooooooo#', '#ooooooo#', '#ooooooo#', '#o#oo#oo#', ' # ## ## '],
  ['  #####  ', ' #oowoo# ', '#wooooow#', '#ooowooo#', '#ooooooo#', ' ####### ', '  #w#w#  ', '  #www#  ', '  #www#  ', '   ###   '],
  ['  ####   ', ' #oooo#  ', '#owwooo# ', '#owo#oo# ', '#ooo#oo# ', '#ooo#oo# ', '#ooo#oo# ', '#oooooo# ', ' #oooo#  ', '  ####   '],
  ['   ###   ', '   #w#   ', '   #w#   ', '  ## ##  ', ' #wwwww# ', '#ooooooo#', '#owooooo#', '#ooooooo#', ' #ooooo# ', '  #####  '],
  ['         ', '   ###   ', '  #ooo#  ', ' #owooo# ', ' #ooooo# ', '#oo#o#oo#', '#oo#o#oo#', '#ooooooo#', '#ooooooo#', ' ####### '],
] as const
const sprite = (rows: readonly string[]): Item => (c, fill) => {
  const ink: Record<string, string> = { '#': c.ink, o: fill, w: c.card }
  return `<g shape-rendering="crispEdges" transform="translate(-13.500 -30)">${rows.map((row, y) =>
    [...row.matchAll(/(\S)\1*/g)].map(run => `<path d="M${run.index * 3} ${y * 3}h${run[0].length * 3}v3h-${run[0].length * 3}z" fill="${ink[run[1] as string]}"/>`).join('')).join('')}</g>`
}

// ---- trading card: cut stones
const gem = (edge: string, light: string, dark: string, cuts: string): Item => (c, fill) =>
  `<path d="${edge}" fill="${fill}"/><path d="${light}" fill="#fff" fill-opacity=".5"/><path d="${dark}" fill="#000" fill-opacity=".2"/><path d="${cuts}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width=".9" stroke-linejoin="round"/><path d="${edge}" fill="none" stroke="${c.ink}" stroke-opacity=".6" stroke-width="1.300" stroke-linejoin="round"/>`

// ---- neon: towers of one skyline
const tower = (w: number, h: number, roof: string): Item => (c, fill, roll) => {
  const lit = Array.from({ length: Math.floor((h - 8) / 7) * 3 }, (_, i) => roll() < 0.6 ? `<rect x="${n1(-w / 2 + 4 + (i % 3) * ((w - 11) / 2))}" y="${-h + 6 + Math.floor(i / 3) * 7}" width="3" height="3"/>` : '').join('')
  const line = `<path d="M-18 0H${-w / 2}V${-h}${roof}H${w / 2}V0H18"/>`
  return `<g fill="none" stroke="${fill}" stroke-width="3" filter="url(#glow)" opacity=".8">${line}</g><g fill="none" stroke="${fill}" stroke-width="1.500">${line}</g><g fill="${fill}">${lit}</g>`
}

// ---- stamps and snapshots
const STAMPS = [
  (c: Inks, f: string) => `<path d="M-10-7L-3-19 2-11 5-15 10-7Z" fill="${f}"/><path d="M-5.200-15.300L-3-19-.6-15.300-3-14Z" fill="${c.card}"/>`,
  (c: Inks, f: string) => `<path d="M-1-23V-11H-9ZM1-20V-11H7Z" fill="${f}"/><path d="M-9-9.500H9L6-5.500H-6Z" fill="${c.ink}" fill-opacity=".7"/>`,
  (_: Inks, f: string) => `<circle cy="-14" r="5" fill="${f}"/><path d="M0-24V-21.500M0-6.500V-4M-10-14H-7.500M7.500-14H10M-7-21L-5.300-19.300M7-21L5.300-19.300M-7-7L-5.300-8.700M7-7L5.300-8.700" stroke="${f}" stroke-width="1.500" stroke-linecap="round"/>`,
  (_: Inks, f: string) => `<path d="M-10-15C-5-15-4-18-1-18C2-18 3-15 9-20C8-12 4-8-2-8C-5-8-7-10-7-12.500Z" fill="${f}"/><path d="M-2-14C0-20 3-23 7-24C6-19 4-15 1-13Z" fill="${f}" fill-opacity=".65"/>`,
  (c: Inks, f: string) => `<rect x="-9" y="-20" width="18" height="12" rx="1" fill="${f}"/><path d="M-9-19.500L0-13 9-19.500" fill="none" stroke="${c.card}" stroke-width="1.500"/>`,
]
const SCENES = [
  (_: Inks, f: string) => `<circle cx="4" cy="-22" r="4" fill="${f}"/><path d="M-10-16H10V-9H-10Z" fill="${f}" fill-opacity=".6"/>`,
  (_: Inks, f: string) => `<path d="M-10-9L-4-22 1-14 4-18 10-9Z" fill="${f}"/><circle cx="5" cy="-24" r="2" fill="${f}" fill-opacity=".7"/>`,
  (_: Inks, f: string) => `<path d="M-10-9V-12Q0-18 10-12V-9Z" fill="${f}" fill-opacity=".6"/><path d="M1-14V-19" stroke="${f}" stroke-width="1.500"/><circle cx="1" cy="-21.500" r="4" fill="${f}"/>`,
  (_: Inks, f: string) => `<path d="M0-26A5 5 0 0 1 3-17L1-14.500H-1L-3-17A5 5 0 0 1 0-26Z" fill="${f}"/><rect x="-1.500" y="-13.500" width="3" height="2.500" fill="${f}"/>`,
]

const line = (d: string, more = ''): Item => (c, fill, roll) =>
  tilt(roll, 5, `<g filter="url(#pen)" fill="none" stroke="${c.ink}" stroke-opacity=".85" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/>${more && `<path d="${more}" stroke="${fill}" stroke-width="2"/>`}</g>`)

const paper = (d: string, more: (c: Inks) => string = () => ''): Item => (c, fill, roll) => tilt(roll, 5, `<g filter="url(#sh)"><path d="${d}" fill="${fill}"/></g>${more(c)}`)

const fruit = (body: string, stalk: string, leaf: string): Item => (c, fill) =>
  `<g filter="url(#wet)"><path d="${body}" fill="${fill}" fill-opacity=".38"/><path d="${body}" fill="url(#pool)" /><path d="${body}" fill="none" stroke="${fill}" stroke-opacity=".8" stroke-width="1.300"/><path d="${stalk}" fill="none" stroke="${c.accent}" stroke-opacity=".8" stroke-width="1.500" stroke-linecap="round"/><path d="${leaf}" fill="${c.accent}" fill-opacity=".55"/></g>`

const felt = (body: string, seam: string, top: (c: Inks) => string = () => ''): Item => (c, fill, roll) =>
  tilt(roll, 6, `<g filter="url(#sh)"><path d="${body}" fill="${fill}" stroke="${fill}" stroke-width="2" stroke-linejoin="round"/></g><path d="${seam}" fill="none" stroke="${c.card}" stroke-width="1.500" stroke-dasharray="3 2.400" stroke-linecap="round"/>${top(c)}`)

const prize = (body: string, detail: (c: Inks, fill: string) => string, ink = ''): Item => (c, fill) =>
  `<path d="${body}" fill="${ink === 'accent' ? c.accent : fill}"/>${detail(c, fill)}<path d="${body}" fill="none" stroke="${c.ink}" stroke-width="1.700" stroke-linejoin="round"/>`

const ROWS: Record<string, Row> = {
  drip: {
    name: 'sweets', move: 'jiggle',
    items: [
      // Lolly, cupcake, ring doughnut, ice cream, wrapped sweet, biscuit.
      (c, fill, roll) => tilt(roll, 8, `<path d="M0-14V-1" stroke="${c.soft}" stroke-width="2.600" stroke-linecap="round"/><circle cy="-25" r="12" fill="${fill}"/><path d="M0-25C0-29 6-29 6-24C6-18-5-17-7-24C-8-32 2-35 8-31" fill="none" stroke="${c.card}" stroke-width="2.400" stroke-linecap="round"/>`),
      (c, fill) => `<path d="M-10-14H10L7-1H-7Z" fill="${c.soft}"/><path d="M-4-13L-3-2M4-13L3-2" stroke="${c.card}" stroke-opacity=".6" stroke-width="1.600"/><path d="M-13-13C-17-20-10-23-9-23C-9-29-3-31 0-33C2-29 9-29 9-23C11-23 17-20 13-13Z" fill="${fill}"/><circle cy="-34" r="3.400" fill="${c.accent}"/><path d="M-5-19L-2-20M4-17L6-20M1-26L3-25" stroke="${c.card}" stroke-width="2" stroke-linecap="round"/>`,
      (c, fill) => `<path d="M14-15A14 14 0 1 1-14-15A14 14 0 1 1 14-15ZM5-15A5 5 0 1 0-5-15A5 5 0 1 0 5-15Z" fill="${fill}" fill-rule="evenodd"/><path d="M-9-18L-7-21M-1-25H2M8-20L10-17M7-9L9-11M-2-5H1M-10-11L-8-9" stroke="${c.card}" stroke-width="2.200" stroke-linecap="round"/>`,
      (c, fill) => `<path d="M-8-18H8L0 0Z" fill="${c.soft}"/><path d="M-5-17L3-6M5-17L-3-6" stroke="${c.card}" stroke-opacity=".6" stroke-width="1.400"/><path d="M-11-17C-13-29-6-36 0-36C6-36 13-29 11-17C9-14 6-14 5-17C3-13-2-13-3-17C-5-14-9-14-11-17Z" fill="${fill}"/><path d="M-6-25Q-5-30 0-31" fill="none" stroke="${c.card}" stroke-width="2.200" stroke-linecap="round"/>`,
      (c, fill, roll) => tilt(roll, 14, `<path d="M-8-15L-16-22V-8ZM8-15L16-22V-8Z" fill="${fill}" fill-opacity=".7"/><circle cy="-15" r="9" fill="${fill}"/><path d="M-4-20Q0-15-4-10M3-21Q7-15 3-9" fill="none" stroke="${c.card}" stroke-width="2.200" stroke-linecap="round"/>`),
      (c, fill) => `<circle cy="-15" r="13.500" fill="${fill}" fill-opacity=".55"/><circle cy="-15" r="13.500" fill="none" stroke="${fill}" stroke-width="2"/><g fill="${c.ink}" fill-opacity=".75"><circle cx="-5" cy="-19" r="2.200"/><circle cx="4" cy="-21" r="1.800"/><circle cx="6" cy="-12" r="2.300"/><circle cx="-3" cy="-9" r="1.900"/></g>`,
    ],
  },
  crayon: {
    name: 'crayon doodles', move: 'wobble', scale: 0.88,
    defs: c => [c.accent, ...c.pops].map((ink, i) => `<pattern id="k${i}" width="4.200" height="4.200" patternUnits="userSpaceOnUse" patternTransform="rotate(${[38, -42, 52, 30][i]})"><rect width="4.200" height="3.100" fill="${ink}"/></pattern>`).join('') +
      '<filter id="wax" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="3" result="a"/><feDisplacementMap in="SourceGraphic" in2="a" scale="3.500" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="8" result="g"/><feDisplacementMap in="b" in2="g" scale="1.800"/></filter>',
    items: [
      doodle('M9-19A9 9 0 1 1-9-19A9 9 0 1 1 9-19Z', 'M0-32V-36M0-6V-2M-13-19H-17M13-19H17M-9-28L-12-31M9-28L12-31M-9-10L-12-7M9-10L12-7'),
      doodle('M-12-1V-19L0-32 12-19V-1Z', 'M-3-1V-11H4V-1'),
      doodle(HEART),
      doodle('M-15-11H15L9-1H-9Z', 'M0-11V-35L12-15H0M-3-30V-15H-11Z'),
      doodle('M0-37L11-23 0-6-11-23Z', 'M0-37V-6M-11-23H11M0-6Q6-4 2-1'),
      doodle(star5(16).replaceAll(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${x} ${n1(Number(y) - 17)}`)),
    ],
  },
  plain: {
    name: 'stacked pebbles', move: 'tip',
    items: [2, 3, 4, 3].map((high): Item => (_, fill, roll) => {
      let y = 0, out = ''
      for (let i = 0; i < high; i++) {
        const w = 13 - i * 2.6 + roll() * 2, h = 4.6 - i * 0.5 + roll()
        out += `<ellipse cx="${n1((roll() - 0.5) * 4)}" cy="${n1(y - h)}" rx="${n1(w)}" ry="${n1(h)}" fill="${fill}" fill-opacity="${[0.75, 0.5, 0.9, 0.6][i]}"/>`
        y -= h * 2
      }
      return out
    }),
  },
  manga: {
    name: 'comic marks', move: 'pop',
    defs: c => `<pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="2" cy="2" r="1.100" fill="${c.ink}"/></pattern>`,
    items: [
      (c, fill, roll) => tilt(roll, 10, `<path d="M0-38L4-27 13-33 10-22 18-18 9-14 13-4 3-9-1-1-5-9-14-5-9-14-18-19-9-22-12-32-4-27Z" fill="${fill}" stroke="${c.ink}" stroke-width="2.200" stroke-linejoin="round"/><path d="M0-27L2-21 8-22 5-17 8-12 2-13-1-8-3-13-9-12-6-17-9-22-3-21Z" fill="${c.card}"/>`),
      (c, fill) => `<path d="M5-38L-11-17H-2L-7-1 12-24H2L10-38Z" fill="${fill}" stroke="${c.ink}" stroke-width="2.200" stroke-linejoin="round"/>`,
      c => `<g fill="${c.ink}"><path d="M-10-37L-1-38-4-12H-7Z"/><path d="M4-37L13-35 7-11H4Z"/><circle cx="-5.500" cy="-5" r="3.400"/><circle cx="4.500" cy="-4.500" r="3.400"/></g>`,
      c => `<path d="M-12-6A7 7 0 0 1-11-19A9 9 0 0 1 5-24A8 8 0 0 1 13-12A5 5 0 0 1 9-5Z" fill="${c.card}"/><path d="M-12-6A7 7 0 0 1-11-19A9 9 0 0 1 5-24A8 8 0 0 1 13-12A5 5 0 0 1 9-5Z" fill="url(#dots)" fill-opacity=".45" stroke="${c.ink}" stroke-width="2.200" stroke-linejoin="round"/><path d="M-16-2H4M8-1H15" stroke="${c.ink}" stroke-width="1.800"/>`,
      (c, fill) => [[-9, -6, 1], [3, -12, 1.3], [11, -2, 0.8]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s}) rotate(16)" d="M0-17C5-9 6-6 6-4A6 6 0 0 1-6-4C-6-6-5-9 0-17Z" fill="${fill}" stroke="${c.ink}" stroke-width="1.900"/>`).join(''),
    ],
  },
  cut: {
    name: 'paper shapes', move: 'tip',
    defs: () => `<filter id="sh" x="-30%" y="-30%" width="160%" height="160%">${shade}</filter>`,
    items: [
      paper('M-1 0L-3-9-12-8-6-14-14-20-5-20-8-30 0-24 5-36 7-24 15-26 9-17 15-11 5-11 3 0Z'),
      paper('M-15-14L-2-24 9-15 16-22 15-5 8-11-3-3Z', c => `<circle cx="-6" cy="-15" r="1.800" fill="${c.card}"/>`),
      paper('M-2-32L4-31 5-22 12-12 9-2-2 0-11-4-12-13-5-22Z', c => `<path d="M4-31L13-36 11-28Z" fill="${c.accent}"/>`),
      paper('M-17-20L-5-16 3-33 8-17 17-14 7-9 1-2-6-9Z', c => `<path d="M-1-15L4-27 6-15Z" fill="${c.card}" fill-opacity=".45"/>`),
      paper('M5-34L-6-31-12-20-10-8 0-1 11-4 2-9-2-18 0-28Z', c => `<path d="${star4(5, 0.3)}" transform="translate(9 -21)" fill="${c.pops[1]}"/>`),
    ],
  },
  wash: {
    name: 'painted fruit', move: 'bob',
    defs: c => `<radialGradient id="pool" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${c.card}" stop-opacity=".6"/><stop offset=".55" stop-color="${c.card}" stop-opacity="0"/></radialGradient><filter id="wet" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="3" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5" result="d"/><feGaussianBlur in="d" stdDeviation=".35"/></filter>`,
    items: [
      fruit('M-1-7A7 7 0 1 1-15-7A7 7 0 1 1-1-7ZM15-10A7 7 0 1 1 1-10A7 7 0 1 1 15-10Z', 'M-8-14Q-5-28 5-35Q6-26 8-17', 'M5-35Q13-39 17-31Q9-29 5-35Z'),
      fruit('M-16-13C-13-24 9-27 13-16L17-13 13-9C9 1-12 1-16-13Z', 'M-13-19Q-16-23-14-26', 'M-14-26Q-6-34 0-27Q-7-23-14-26Z'),
      fruit('M0-31C5-31 5-25 6-20C8-15 13-13 13-8C13-2 7 0 0 0C-7 0-13-2-13-8C-13-13-8-15-6-20C-5-25-5-31 0-31Z', 'M0-31Q0-36 3-39', 'M2-37Q9-42 13-36Q7-33 2-37Z'),
      fruit('M-1-19A5 5 0 1 1-11-19A5 5 0 1 1-1-19ZM10-19A5 5 0 1 1 0-19A5 5 0 1 1 10-19ZM5-11A5 5 0 1 1-5-11A5 5 0 1 1 5-11ZM14-11A5 5 0 1 1 4-11A5 5 0 1 1 14-11ZM9-4A4.500 4.500 0 1 1 0-4A4.500 4.500 0 1 1 9-4Z', 'M0-24Q0-30 3-34', 'M1-28Q-9-37-14-27Q-6-22 1-28Z'),
    ],
  },
  stitch: {
    name: 'felt patches', move: 'tip',
    defs: () => `<filter id="sh" x="-30%" y="-30%" width="160%" height="160%">${shade}</filter>`,
    items: [
      felt(HEART.replace('M0 0', 'M0-2'), 'M0-6C-5-11-11-14-11-19C-11-24-3-25 0-17C3-25 11-24 11-19C11-14 5-11 0-6Z'),
      (c, fill) => `<g filter="url(#sh)"><circle cy="-15" r="14" fill="${fill}"/></g><circle cy="-15" r="10" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="1.600"/><path d="M-3.500-18.500L3.500-11.500M3.500-18.500L-3.500-11.500" stroke="${c.card}" stroke-width="2.200" stroke-linecap="round"/>`,
      (c, fill) => `<g filter="url(#sh)"><rect x="-11" y="-34" width="22" height="6" rx="2" fill="${c.soft}"/><rect x="-11" y="-7" width="22" height="6" rx="2" fill="${c.soft}"/><rect x="-8" y="-28" width="16" height="21" fill="${fill}"/></g><path d="M-8-24L8-26M-8-20L8-22M-8-16L8-18M-8-12L8-14M-8-8.500L8-10" stroke="${c.card}" stroke-opacity=".55" stroke-width="1.200"/><path d="M8-10Q17-10 14-4T17 0" fill="none" stroke="${fill}" stroke-width="1.500" stroke-linecap="round"/>`,
      felt(star5(16, 0.55).replaceAll(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${x} ${n1(Number(y) - 16)}`), star5(10.5, 0.55).replaceAll(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${x} ${n1(Number(y) - 16)}`)),
      felt('M-10-9V-24C-10-36 7-36 7-24V-19C9-24 16-22 14-17L7-9Z', 'M-6-13V-24C-6-31 3-31 3-24V-13Z', c => `<rect x="-12" y="-9" width="21" height="8" rx="2.500" fill="${c.soft}"/>`),
    ],
  },
  talk: {
    name: 'treasures', move: 'bob', scale: 0.9,
    items: [
      prize('M-4-36H4V-26C11-23 14-18 14-13C14-5 8-1 0-1C-8-1-14-5-14-13C-14-18-11-23-4-26Z', (c, fill) => `<path d="M-13-16C-8-13-4-19 1-16S9-14 13-16C15-6 8-1 0-1S-15-6-13-16Z" fill="#000" fill-opacity=".2"/><path d="M-9-17C-8-20-6-22-4-23" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/><rect x="-5.500" y="-40" width="11" height="5" rx="1.500" fill="${fill === c.accent ? c.pops[1] : c.accent}" stroke="${c.ink}" stroke-width="1.700"/>`),
      (c, fill) => `<g transform="rotate(35 0 -19)" stroke="${c.ink}" stroke-width="1.600" stroke-linejoin="round"><path d="M-3.500-11V-37L0-43 3.500-37V-11Z" fill="${c.panel}"/><path d="M0-39V-12" stroke-opacity=".4" stroke-width="1"/><rect x="-10" y="-12" width="20" height="4.500" rx="1.500" fill="${fill}"/><rect x="-2.200" y="-7.500" width="4.400" height="8" fill="${c.soft}"/><circle cy="2.500" r="3" fill="${fill}"/></g>`,
      prize('M0-37C5-33 10-32 14-32C15-16 11-6 0-1C-11-6-15-16-14-32C-10-32-5-33 0-37Z', c => `<path d="M0-37C5-33 10-32 14-32C15-16 11-6 0-1Z" fill="#000" fill-opacity=".18"/><path d="${star4(8, 0.25)}" transform="translate(0 -20)" fill="${c.card}"/>`),
      (c, fill) => `<g fill="none" stroke-linejoin="round"><path d="M0-22V-3M0-4H7M0-10H6" stroke="${c.ink}" stroke-width="6.500"/><circle cy="-29" r="7" stroke="${c.ink}" stroke-width="7"/><path d="M0-21V-3.500M0-4H6.500M0-10H5.500" stroke="${fill}" stroke-width="3.300"/><circle cy="-29" r="7" stroke="${fill}" stroke-width="3.800"/></g>`,
      prize('M-15-28L-7-18 0-33 7-18 15-28 12-3H-12Z', c => `<path d="M-12.500-9H12.500L12-3H-12Z" fill="#000" fill-opacity=".2"/><g fill="${c.card}" stroke="${c.ink}" stroke-width="1.300"><circle cy="-34" r="2.600"/><circle cx="-15" cy="-29" r="2.400"/><circle cx="15" cy="-29" r="2.400"/><circle cy="-14" r="2.600"/></g>`),
    ],
  },
  pixel: { name: 'pixel critters', move: 'hop', items: SPRITES.map(sprite) },
  neon: {
    name: 'city towers', move: 'flicker',
    defs: () => '<filter id="glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.200"/></filter>',
    items: [
      tower(24, 30, 'H0V-41V-30'),
      tower(20, 40, ''),
      tower(26, 22, 'V-27H-6V-31H6V-27H13V-22'),
      tower(22, 32, 'L11-41V-32'),
      tower(28, 18, 'A14 11 0 0 1 14-18'),
    ],
  },
  card: {
    name: 'gems', move: 'turn',
    items: [
      gem('M-9-30H9L16-20 0-1-16-20Z', 'M-9-30H0L-6-20H-16Z', 'M6-20H16L0-1Z', 'M-16-20H16M-9-30L-6-20 0-30 6-20 9-30M-6-20L0-1 6-20'),
      gem('M-7-36H7L12-31V-7L7-2H-7L-12-7V-31Z', 'M-7-36H7L4-30H-4L-7-27-12-31Z', 'M-7-2H7L4-8H-4ZM12-7L7-2 4-8 7-11Z', 'M-4-30H4L7-27V-11L4-8H-4L-7-11V-27ZM-4-30L-7-36M4-30L7-36M7-27L12-31M7-11L12-7M4-8L7-2M-4-8L-7-2M-7-11L-12-7M-7-27L-12-31'),
      gem('M0-39C7-28 13-21 13-14A13 13 0 0 1-13-14C-13-21-7-28 0-39Z', 'M0-39L-6-17-12-18C-11-24-6-30 0-39Z', 'M0-1L6-17 13-15A13 13 0 0 1 0-1Z', 'M0-39L-6-17 0-1 6-17 0-39M-12.500-17H12.500'),
      gem('M0-35L15-26V-10L0-1-15-10V-26Z', 'M0-35L-8-22-15-26Z', 'M15-10L0-1 8-13Z', 'M-8-22L0-26 8-22V-13L0-9-8-13ZM0-35V-26M15-26L8-22M15-10L8-13M0-1V-9M-15-10L-8-13M-15-26L-8-22'),
      gem('M0-41L11-22 0-1-11-22Z', 'M0-41L-4-22H-11Z', 'M4-22H11L0-1Z', 'M-11-22H11M0-41L-4-22 0-1 4-22Z'),
    ],
  },
  sparkle: {
    name: 'night sky', move: 'twinkle',
    defs: c => `<linearGradient id="sky" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".65"/><stop offset="1" stop-color="${c.accent}" stop-opacity="0"/></linearGradient>`,
    items: [
      (c, fill) => `<path d="M6-37A15 15 0 1 0 13-13A12 12 0 0 1 6-37Z" fill="${fill}"/><path d="M6-37A15 15 0 1 0 13-13A12 12 0 0 1 6-37Z" fill="url(#sky)"/><path d="${star4(5, 0.1)}" transform="translate(10 -27)" fill="${c.pops[1]}"/>`,
      (c, fill) => `<circle cy="-20" r="10" fill="${fill}"/><circle cy="-20" r="10" fill="url(#sky)"/><path d="M-9.500-17C-17-13-18-10-14-10C-8-10 13-19 16-25C17-29 13-28 9.500-26" fill="none" stroke="${c.accent}" stroke-width="2" stroke-linecap="round"/>`,
      (c, fill) => `<path d="${star4(15, 0.08)}" transform="translate(-2 -21)" fill="${fill}"/><path d="${star4(6, 0.1)}" transform="translate(12 -34)" fill="${c.pops[1]}"/><path d="${star4(5, 0.1)}" transform="translate(11 -7)" fill="${c.accent}"/>`,
      (_, fill) => `<path d="${star5(8, 0.5)}" transform="translate(-7 -13) rotate(-12)" fill="${fill}"/><path d="M0-20L13-34M3-15L16-26M-3-23L6-36" stroke="${fill}" stroke-opacity=".6" stroke-width="1.700" stroke-linecap="round"/>`,
      (c, fill) => `<path d="M-13-9L-6-25 4-17 13-33" fill="none" stroke="${fill}" stroke-opacity=".6" stroke-width="1.200"/>${[[-13, -9, 3.5], [-6, -25, 5], [4, -17, 4], [13, -33, 6]].map(([x, y, r], i) => `<path d="${star4(r as number, 0.25)}" transform="translate(${x} ${y})" fill="${i % 2 ? c.accent : fill}"/>`).join('')}`,
    ],
  },
  notebook: {
    name: 'pen doodles', move: 'wobble', scale: 0.9,
    defs: () => '<filter id="pen" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.200"/></filter>',
    items: [
      line('M-16-17L16-33 5-4-2-14ZM16-33L-2-14-3-3 2-9', 'M-15-5Q-11-8-9-5'),
      line('M-5-12C-5-17-11-19-11-26A11 11 0 0 1 11-26C11-19 5-17 5-12ZM-4-8H4M-3-4H3', 'M-4-24L-1-20 1-25 4-20'),
      line('M-13-20H8V-9Q8-2 1-2H-6Q-13-2-13-9ZM8-17Q16-18 15-12T7-8', 'M-7-25Q-10-28-7-31T-7-37M1-25Q-2-28 1-31T1-37'),
      line('M13-17A13 13 0 1 1-13-17A13 13 0 1 1 13-17ZM-5-21V-19M5-21V-19', 'M-7-13Q0-5 7-13'),
      line('M-13-22L0-28 13-22 0-16ZM-13-22V-8L0-1 13-8V-22M0-16V-1', 'M-9-13L-4-10M-9-8L-4-5'),
      line('M-7-6V-31L11-35V-10M-7-25L11-29M-7-6A4.500 3.700 0 1 1-16-6A4.500 3.700 0 1 1-7-6ZM11-10A4.500 3.700 0 1 1 2-10A4.500 3.700 0 1 1 11-10Z', 'M15-22Q18-25 15-28'),
    ],
  },
  stamp: {
    name: 'stamps', move: 'pop',
    defs: () => `<filter id="sh" x="-30%" y="-30%" width="160%" height="160%">${shade}</filter>`,
    items: STAMPS.map((art): Item => (c, fill, roll) =>
      tilt(roll, 5, `<g filter="url(#sh)"><path d="M-13-35H13V-1H-13Z" fill="${c.panel}" stroke="${c.panel}" stroke-width="3.400" stroke-dasharray="0 4" stroke-linecap="round"/></g><rect x="-11" y="-33" width="22" height="30" fill="${fill}" fill-opacity=".16" stroke="${fill}" stroke-width="1"/>${put(0, -2, art(c, fill))}<path d="M-8-29.500H-2" stroke="${c.ink}" stroke-opacity=".6" stroke-width="1.500"/>`)),
  },
  tape: {
    name: 'snapshots', move: 'swing',
    defs: () => `<filter id="sh" x="-30%" y="-30%" width="160%" height="160%">${shade}</filter>`,
    items: SCENES.map((art): Item => (c, fill, roll) => {
      const strip = fill === c.pops[1] ? c.accent : c.pops[1]
      return tilt(roll, 7, `<g filter="url(#sh)"><rect x="-13" y="-34" width="26" height="33" rx="1" fill="${c.panel}"/></g><rect x="-13" y="-34" width="26" height="33" rx="1" fill="none" stroke="${c.ink}" stroke-opacity=".25" stroke-width=".8"/><rect x="-10" y="-31" width="20" height="22" fill="${fill}" fill-opacity=".2"/>${art(c, fill)}<rect x="-8" y="-38" width="16" height="7" fill="${strip}" fill-opacity=".85" transform="rotate(-6 0 -34)"/>`)
    }),
  },
}

/** What a box collects, in words: "plants" for the leafy edge. */
export const rowName = (pattern: string) => ROWS[pattern]?.name ?? 'plants'

/** One drawing by itself, with whatever it needs to be drawn. */
export const rowItem = (pattern: string, index: number, c: Inks) => {
  const set = ROWS[pattern] as Row
  return `<defs>${set.defs?.(c) ?? ''}</defs>${(set.items[index] as Item)(c, c.accent, dice(3))}`
}

export const rowWidth = (count: number) => Math.min(count, LONGEST) * CELL

/** One drawing for each finished reply; the newest pops up at the end. */
export const row = (pattern: string, color: Palette, count: number, isStill = false) => {
  const set = ROWS[pattern]
  if (!set) return garden(count, isStill)
  const first = Math.max(1, count - LONGEST + 1)
  const inks = [INKS.accent, ...INKS.pops]
  let out = ''
  for (let i = first; i <= count; i++) {
    const item = set.items[(i * 7 + 2) % set.items.length] as Item
    const body = `<g transform="scale(${set.scale ?? 1})">${item(INKS, inks[(i + Math.floor(i / 4)) % 4] as string, dice(i * 31 + 5))}</g>`
    const live = isStill ? body : alive(body, i - first)
    out += put((i - first) * CELL + CELL / 2, 49, i === count ? `<g class="g" style="animation-delay:.25s">${live}</g>` : live)
  }
  const wide = rowWidth(count)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wide} 52" width="${wide}" height="52"><style>:root{${names(color.light, 0)}}@media (prefers-color-scheme:dark){:root{${names(color.dark, 0.2)}}}</style>${GROW}${isStill ? '' : moving(set.move)}<defs>${set.defs?.(INKS) ?? ''}</defs>${out}</svg>`
}
