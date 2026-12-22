// What moves on the edge of the newest reply's box: a layer over the still edge, in the gutters, never behind words.
// It holds the edge's own decorations (`trim` in patterns.ts) and small bits that travel. No filter here covers the whole
// box, because the layer is drawn again on every frame.

import type { Palette } from './colors.js'
import { INKS, names, PATTERNS, star4 } from './patterns.js'
import type { Inks } from './patterns.js'
import { rowItem } from './rows.js'

const LEAF = 'M0 0Q5-6 14 0Q5 6 0 0Z'
const DROP = 'M0-8C3-3 5-1 5 2A5 5 0 0 1-5 2C-5-1-3-3 0-8Z'

const colors = (c: Inks) => [c.accent, ...c.pops]

/** Bits that fall down both sides, turning as they go. */
const fall = (art: (ink: string) => string, spin: number) => (c: Inks) => ({
  style: `.f{animation:f 9s linear infinite both}@keyframes f{0%{transform:translate(var(--x),16px);opacity:0}8%,82%{opacity:1}to{transform:translate(calc(var(--x) + var(--d)),calc(100vh - 14px)) rotate(${spin}deg);opacity:0}}`,
  body: Array.from({ length: 8 }, (_, i) => {
    const near = 13 + ((i * 7) % 12)
    return `<g class="f" style="--x:${i % 2 ? `calc(100vw - ${near}px)` : `${near}px`};--d:${i % 3 ? 7 : -5}px;animation-delay:${-(i * 1.13).toFixed(2)}s">${art(colors(c)[i % 4] as string)}</g>`
  }).join(''),
})

/** One of the box's own drawings goes for a walk along the bottom edge. */
const walk = (pattern: string, index: number, step: string, seconds: number, isStepped = false) => (c: Inks) => ({
  style: `.w{animation:w ${seconds}s linear infinite both}@keyframes w{0%{transform:translate(30px,calc(100vh - 12px));opacity:0}5%,95%{opacity:1}to{transform:translate(calc(100vw - 30px),calc(100vh - 12px));opacity:0}}.p{animation:p .9s ${isStepped ? 'steps(2,jump-none)' : 'cubic-bezier(.45,0,.55,1)'} infinite alternate}@keyframes p{${step}}`,
  body: `<g class="w"><g transform="scale(.72)"><g class="p">${rowItem(pattern, index, c)}</g></g></g>`,
})

/** Small lights that open and close around the edge. */
const PLACES = [['12%', '10px'], ['46%', '12px'], ['88%', '9px'], ['calc(100% - 11px)', '38%'], ['calc(100% - 12px)', '78%'], ['70%', 'calc(100% - 11px)'], ['28%', 'calc(100% - 10px)'], ['11px', '64%'], ['12px', '26%']] as const
const glint = (art: string, size: number) => (c: Inks) => ({
  style: '.t{animation:t 2.8s cubic-bezier(.45,0,.55,1) infinite both}@keyframes t{0%,to{transform:scale(0) rotate(-30deg)}50%{transform:none}}',
  body: PLACES.map(([x, y], i) => `<svg x="${x}" y="${y}" overflow="visible"><g transform="scale(${size * (i % 3 === 0 ? 1.3 : 1)})"><path class="t" style="animation-delay:${-((i * 1.7) % 2.8).toFixed(2)}s" d="${art}" fill="${colors(c)[i % 4]}"/></g></svg>`).join(''),
})

/** A light that runs around the frame, brightest at its head. */
const run = (inset: number, round: number) => (c: Inks) => ({
  style: '.r{animation:r 7s linear infinite}@keyframes r{to{stroke-dashoffset:100}}',
  body: [[16, 0.25, 7], [9, 0.55, 4], [3, 1, 3]].map(([long, see, wide]) =>
    `<rect class="r" x="${inset}" y="${inset}" rx="${round}" style="width:calc(100% - ${inset * 2}px);height:calc(100% - ${inset * 2}px)" fill="none" stroke="${see === 1 ? c.pops[0] : c.accent}" stroke-opacity="${see}" stroke-width="${wide}" stroke-linecap="round" pathLength="100" stroke-dasharray="${long} ${100 - (long as number)}" stroke-dashoffset="0"/>`).join(''),
})

const paint = (d: string) => (ink: string) => `<path d="${d}" fill="${ink}"/>`
const BURST = 'M0-11L2-4 8-8 5-2 11 0 5 2 8 8 2 4 0 11-2 4-8 8-5 2-11 0-5-2-8-8-2-4Z'

const MOVES: Record<string, string> = {
  rock: 'from{transform:rotate(-4deg)}to{transform:rotate(4deg)}',
  wag: 'from{transform:rotate(-11deg)}to{transform:rotate(11deg)}',
  sway: 'from{transform:rotate(-8deg)}to{transform:rotate(7deg)}',
  twist: 'from{transform:rotate(-50deg)}to{transform:rotate(50deg)}',
  bloom: 'from{transform:rotate(-30deg) scale(.88)}to{transform:rotate(42deg) scale(1.16)}',
  swell: 'from{transform:scale(.8)}to{transform:scale(1.25)}',
  pip: 'from{transform:scale(.45)}to{transform:scale(1.1)}',
  bob: 'from{transform:translateY(1.5px)}to{transform:translateY(-1px)}',
  nudge: 'from{transform:translateX(-3px)}to{transform:translateX(4px)}',
  curl: 'from{transform:none}to{transform:scale(1.22)}',
  ooze: 'from{transform:scaleY(.86)}to{transform:scaleY(1.16)}',
  rush: '0%,45%{opacity:1}55%,to{opacity:.35}',
  beat: '0%,49%{transform:none}50%,to{transform:translateY(3px)}',
  load: '0%,to{fill-opacity:1}50%{fill-opacity:.2}',
  press: '0%,70%{transform:none;opacity:1}84%{transform:scale(1.35);opacity:0}86%{transform:scale(1.35);opacity:.2}94%{transform:scale(.95);opacity:1}to{transform:none;opacity:1}',
  thread: 'to{stroke-dashoffset:calc(-1*var(--p))}',
}
// These run round and round; the rest go there and back.
const LOOPS: Record<string, string> = { load: '1.8s linear', press: '4s ease-out', thread: '1.6s linear' }

const RIMS: Record<string, (c: Inks) => { style: string; body: string }> = {
  drip: fall(paint(DROP), 0),
  leafy: fall(paint(LEAF), 300),
  tape: fall(paint('M-5-3H5V3H-5Z'), 420),
  wash: fall(paint(DROP), 0),
  crayon: walk('crayon', 3, 'from{transform:rotate(-7deg)}to{transform:rotate(7deg)}', 18),
  cut: walk('cut', 1, 'from{transform:rotate(-8deg)}to{transform:translateY(-4px) rotate(6deg)}', 16),
  stitch: walk('stitch', 1, 'from{transform:rotate(-14deg)}to{transform:rotate(14deg)}', 18),
  pixel: walk('pixel', 0, 'to{transform:translateY(-5px)}', 18, true),
  notebook: walk('notebook', 0, 'from{transform:translateY(2px) rotate(4deg)}to{transform:translateY(-7px) rotate(-6deg)}', 13),
  manga: glint(BURST, 0.95),
  talk: glint('M0-8L6 0 0 8-6 0Z', 0.9),
  card: glint(star4(10, 0.22), 1),
  sparkle: glint(star4(11, 0.12), 1.1),
  plain: run(9, 8),
  neon: run(12, 6),
  stamp: run(13, 3),
}

export const rim = (pattern: string, color: Palette) => {
  const make = RIMS[pattern]
  if (!make) return ''
  const { style, body } = make(INKS)
  const edge = PATTERNS.find(one => one.id === pattern)?.draw(INKS)
  const used = Object.keys(MOVES).filter(move => edge?.trim.includes(`live ${move}"`))
  const moves = used.map(move => `.${move}{animation:${move} ${LOOPS[move] ? `${LOOPS[move]} infinite` : '2s cubic-bezier(.45,0,.55,1) infinite alternate'} both}@keyframes ${move}{${MOVES[move]}}`).join('')
  // With reduced motion the decorations stand still, and the travelling bits go: they would hang in mid-air.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><style>:root{${names(color.light, 0)}}@media (prefers-color-scheme:dark){:root{${names(color.dark, 0.2)}}}${edge?.style ?? ''}${moves}${style}@media (prefers-reduced-motion:reduce){.a{display:none}.live{animation:none!important}}</style>${edge?.trim ?? ''}<g class="a">${body}</g></svg>`
}
