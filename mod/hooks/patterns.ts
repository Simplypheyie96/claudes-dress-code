// Every box edge. Each is one drawing stretched over the whole box, so 100vw and 100vh are its real size.
// Colours come only from the chosen palette, as names that switch with light and dark inside the drawing.

import type { Palette, Shade } from './colors.js'

const n1 = (n: number) => Math.round(n * 10) / 10
export const dice = (seed: number) => { let a = (seed * 2654435761) >>> 0 || 1; return () => { a ^= a << 13; a ^= a >>> 17; a ^= a << 5; a >>>= 0; return a / 4294967296 } }
const lum = (h: string) => [1, 3, 5].reduce((s, i, k) => s + ([0.2126, 0.7152, 0.0722][k] as number) * (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2, 0)
const gap = (a: string, b: string) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05)

export const mix = (a: string, b: string, t: number): `#${string}` => `#${[1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('')}`
/** What fills a box. The app wants its light cards nearly white, so by day the box takes as much of the colour as still leaves faint words easy to read. */
export const cardOf = ({ anchors, accent, card: chosen }: Shade, isLight: boolean) => {
  if (chosen) return chosen as `#${string}`
  const card = anchors['surface-2'] as `#${string}`
  for (let t = isLight ? 0.28 : 0; t > 0; t -= 0.02) if (gap(mix(card, accent, t), anchors['text-muted']) >= 4.7) return mix(card, accent, t)
  return card
}

export const names = (shade: Shade, paper: number) => {
  const { anchors, accent, pops } = shade
  const card = cardOf(shade, paper === 0), ink = anchors['text-primary']
  // `on` is whichever reads better on the accent colour: the card or the ink.
  const on = gap(card, accent) > gap(ink, accent) ? card : ink
  return `--page:${anchors['surface-0']};--panel:${anchors['surface-1']};--card:${card};--ink:${ink};--soft:${anchors['text-secondary']};--accent:${accent};--on:${on};--p0:${pops[0]};--p1:${pops[1]};--p2:${pops[2]};--paper:${paper}`
}

export type Inks = { page: string; panel: string; card: string; ink: string; soft: string; accent: string; on: string; pops: readonly [string, string, string]; paper: string; isSmall: boolean }
export const INKS: Inks = { page: 'var(--page)', panel: 'var(--panel)', card: 'var(--card)', ink: 'var(--ink)', soft: 'var(--soft)', accent: 'var(--accent)', on: 'var(--on)', pops: ['var(--p0)', 'var(--p1)', 'var(--p2)'], paper: 'var(--paper)', isSmall: false }

// `trim` is the part of an edge that can move. On the newest reply it leaves the still picture and `rim.ts` draws it moving.
const svg = (style: string, body: string, trim = '') => ({ style, body, trim })
/** Marks a decoration with the way it moves. In a still picture the mark does nothing. */
const live = (move: string, seconds: number, body: string, delay = 0, origin = '0 0') => `<g class="live ${move}" style="animation-duration:${seconds}s;animation-delay:${-delay}s;transform-origin:${origin}">${body}</g>`
type Drawing = ReturnType<typeof svg>
const at = (x: string, y: string, body: string) => `<g style="transform:translate(${x},${y})">${body}</g>`
const R = (px: number) => `calc(100vw - ${px}px)`
const B = (px: number) => `calc(100vh - ${px}px)`
// A rectangle held `i` px in from every side.
const box = (i: number, rx: number, attrs: string, dx = 0, dy = 0) => `<rect style="x:${i + dx}px;y:${i + dy}px;width:calc(100vw - ${2 * i}px);height:calc(100vh - ${2 * i}px)" rx="${rx}" ${attrs}/>`
// The gap that fits a whole number of steps into a side.
const even = (span: string, step: number) => `calc(${span}/max(1,round(down,tan(atan2(${span},${step}px)),1)))`
const wide = 'x="0" y="0" width="100%" height="100%" filterUnits="userSpaceOnUse"'
const own = 'x="-70" y="-70" width="140" height="140" filterUnits="userSpaceOnUse"'
export const star4 = (r: number, k = .16) => `M0 ${-r}Q${n1(r * k)} ${n1(-r * k)} ${r} 0Q${n1(r * k)} ${n1(r * k)} 0 ${r}Q${n1(-r * k)} ${n1(r * k)} ${-r} 0Q${n1(-r * k)} ${n1(-r * k)} 0 ${-r}Z`

const crayon = (c: Inks): Drawing => svg('', `<defs>
<filter id="w1" ${wide}><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="4" result="a"/><feDisplacementMap in="SourceGraphic" in2="a" scale="6" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="9" result="g"/><feDisplacementMap in="b" in2="g" scale="2" result="d"/><feColorMatrix in="g" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -6 4.9" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>
<filter id="w2" ${wide}><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="17" result="a"/><feDisplacementMap in="SourceGraphic" in2="a" scale="13" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="3" result="g"/><feDisplacementMap in="b" in2="g" scale="2" result="d"/><feColorMatrix in="g" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -6 4.3" result="m"/><feComposite in="d" in2="m" operator="in"/></filter></defs>`
  + box(17, 10, `fill="${c.ink}" filter="url(#w1)"`, 8, 8)
  + box(16, 11, `fill="none" stroke="${c.card}" stroke-width="9" filter="url(#w1)"`)
  + box(17, 9, `fill="${c.card}"`, 0, 0)
  + box(16, 10, `fill="none" stroke="${c.ink}" stroke-width="3.6" filter="url(#w1)"`)
  + box(16, 12, `fill="none" stroke="${c.ink}" stroke-width="2.4" stroke-opacity=".85" filter="url(#w2)"`),
  at('50vw', '15px', live('rock', 2.4, `<g transform="rotate(-3)"><path d="M-44-11L45-10 43-5 45 0 44 11-45 11-43 5-45 0Z" fill="${c.pops[0]}" fill-opacity=".82"/><path d="M-40-7H40M-41 6H39" stroke="${c.card}" stroke-opacity=".35" stroke-width="2"/></g>`))
  + at(R(27), '25px', live('wag', 1.6, `<g transform="rotate(10)"><path d="M0-17L5-6 17-5 8 3 11 15 0 9-11 15-8 3-17-5-5-6Z" fill="${c.card}"/><path d="M0-17L5-6 17-5 8 3 11 15 0 9-11 15-8 3-17-5-5-6Z" fill="${c.accent}" stroke="${c.ink}" stroke-width="2.6" stroke-linejoin="round"/><path d="M-8-2L3-9M-7 4L9-5M-6 10L7 2" stroke="${c.card}" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/></g>`)))

const leafy = (c: Inks): Drawing => {
  const IN = 9, K = 26, span = (s: string) => `(100${s} - ${2 * K}px)`
  const run = (n: number) => Array.from({ length: n }, (_, i) => `<use href="#${i % 2 ? 'o' : 'l'}" style="--i:${i}"/>`).join('')
  const bloom = (x: string, y: string, ink: string, delay = 0) => at(x, y, live('bloom', 3.2, `<g fill="${ink}">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="5" rx="4.6" ry="3.3" transform="rotate(${a - 18})"/>`).join('')}<circle r="2.5" fill="${c.card}"/></g>`, delay))
  return svg(`.s{x:${IN}px;y:${IN}px;width:calc(100vw - ${2 * IN}px);height:calc(100vh - ${2 * IN}px)}.h{--p:${even(span('vw'), 21)}}.v{--p:${even(span('vh'), 21)}}.h use{transform:translateX(calc(${K}px + var(--i)*var(--p)))}.v use{transform:translateY(calc(${K}px + var(--i)*var(--p))) rotate(90deg)}.b{transform:translateY(${B(IN)})}.r{transform:translateX(${R(IN)})}.cw{x:0;y:-20px;width:calc(100vw - ${K - 6}px);height:40px}.ch{x:-20px;y:0;width:40px;height:calc(100vh - ${K - 6}px)}`,
    `<defs><path id="l" d="M-5 0Q-2-6.5 6-7Q4 0-5 0Z"/><path id="o" d="M-5 0Q-2 6.5 6 7Q4 0-5 0Z"/><clipPath id="w"><rect class="cw"/></clipPath><clipPath id="t"><rect class="ch"/></clipPath></defs>
<rect class="s" rx="8" fill="${c.card}"/><rect class="s" rx="8" fill="${c.accent}" fill-opacity=".08" stroke="${c.accent}" stroke-width="1.5"/><g fill="${c.accent}"><g transform="translate(0 ${IN})"><g class="h" clip-path="url(#w)">${run(c.isSmall ? 12 : 90)}</g></g><g class="b"><g class="h" clip-path="url(#w)">${run(c.isSmall ? 12 : 90)}</g></g><g transform="translate(${IN} 0)"><g class="v" clip-path="url(#t)">${run(c.isSmall ? 8 : 240)}</g></g><g class="r"><g class="v" clip-path="url(#t)">${run(c.isSmall ? 8 : 240)}</g></g></g>`,
    bloom('10px', '10px', c.pops[0]) + bloom(R(10), '10px', c.pops[1], 1.3) + bloom('10px', B(10), c.pops[2], 2.6) + bloom(R(10), B(10), c.pops[0], 4))
}

const plain = (c: Inks): Drawing => svg('', box(1, 10, `fill="${c.card}"`) + box(1, 10, `fill="${c.accent}" fill-opacity=".08" stroke="${c.accent}" stroke-opacity=".6" stroke-width="1.25"`))

const manga = (c: Inks): Drawing => {
  // Dots that shrink away from the corner, as printed shading does.
  const tone = (n: number, step: number, ink: string) => { let o = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n - i; j++) { const r = 2.9 * (1 - (i + j) / n); if (r > .35) o += `<circle cx="${(i + (j % 2) / 2) * step}" cy="${j * step * .87}" r="${n1(r)}"/>` } return `<g fill="${ink}">${o}</g>` }
  const roll = dice(8)
  const lines = ['', '']
  for (let i = 0; i < 46; i++) { const y = roll() * 30, len = 22 + roll() * 62, w = .3 + roll() * 1.1; lines[i % 4 < 2 ? 0 : 1] += i % 2 ? `<path d="M0 ${n1(y - w)}L${n1(len)} ${n1(y)}L0 ${n1(y + w)}Z"/>` : `<path d="M100 ${n1(y - w)}L${n1(100 - len)} ${n1(y)}L100 ${n1(y + w)}Z"/>` }
  return svg('', `<defs><clipPath id="p"><rect style="x:3px;y:3px;width:calc(100vw - 6px);height:calc(100vh - 51px)"/></clipPath></defs>
<rect style="x:2px;y:2px;width:calc(100vw - 4px);height:calc(100vh - 49px)" fill="${c.card}"/>
<g clip-path="url(#p)">${at(R(4), '4px', `<g transform="scale(-1 1)">${tone(9, 6.4, c.accent)}</g>`)}${at('4px', B(50), `<g transform="scale(1 -1)">${tone(6, 6.4, c.ink)}</g>`)}</g>
<rect style="x:2px;y:2px;width:calc(100vw - 4px);height:calc(100vh - 49px)" fill="none" stroke="${c.ink}" stroke-width="3.5"/>
<rect style="x:2px;y:${B(39)};width:calc(100vw - 4px);height:37px" fill="${c.card}"/>
<rect style="x:2px;y:${B(39)};width:calc(100vw - 4px);height:37px" fill="${c.accent}" fill-opacity=".22"/>`,
    `<g style="transform:translate(2px,${B(39)}) scale(tan(atan2(calc(100vw - 4px),100px)),1.233)" fill="${c.ink}">${live('rush', 0.9, lines[0] as string)}${live('rush', 0.9, lines[1] as string, 0.9)}</g>
<rect style="x:2px;y:${B(39)};width:calc(100vw - 4px);height:37px" fill="none" stroke="${c.ink}" stroke-width="3.5"/>
${at('68vw', B(39), `<path d="M12-4H22L8 41H-2Z" fill="${c.page}"/><path d="M12-1.750L-1 38.750M22-1.750L9 38.750" stroke="${c.ink}" stroke-width="3.5"/>`)}`)
}

const cut = (c: Inks): Drawing => {
  const sheet = (i: number, turn: number, fill: string) => `<g style="transform-box:fill-box;transform-origin:center;transform:rotate(${turn}deg)" filter="url(#sh)">${box(i, 2, `fill="${fill}"`)}</g>`
  const alga = 'M0 0C-4-9-15-7-15-15C-15-22-7-23-5-17C-6-27 1-33 6-28C10-24 7-18 3-15C10-20 18-17 17-10C16-4 7-6 0 0Z'
  return svg('', `<defs><filter id="sh" ${wide}><feDropShadow dx="1" dy="2" stdDeviation="1.6" flood-color="#000" flood-opacity=".22"/></filter></defs>`
    + sheet(10, .55, c.pops[1]) + sheet(13, -.6, c.accent) + sheet(20, .1, c.card),
    `<defs><filter id="so" ${own}><feDropShadow dx="1" dy="2" stdDeviation="1.6" flood-color="#000" flood-opacity=".22"/></filter></defs>`
    + at(R(26), B(10), live('sway', 2.6, `<g filter="url(#so)"><path d="${alga}" fill="${c.pops[0]}" transform="scale(1.25) rotate(-14)"/></g>`))
    + at(R(52), B(8), live('sway', 2.1, `<g filter="url(#so)"><path d="${alga}" fill="${c.pops[2]}" transform="scale(.85) rotate(-34)"/></g>`, 1.4))
    + at('24px', '15px', live('wag', 2.8, `<g filter="url(#so)"><path d="M-14-6L-3-13 9-10 15 1 6 11-8 9Z" fill="${c.pops[2]}"/><circle cx="17" cy="-4" r="7" fill="${c.pops[0]}"/></g>`)))
}

const wash = (c: Inks): Drawing => svg('', `<defs>
<filter id="e1" ${wide}><feTurbulence type="fractalNoise" baseFrequency=".014" numOctaves="4" seed="6" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="20" result="d"/><feGaussianBlur in="d" stdDeviation=".5"/></filter>
<filter id="e2" ${wide}><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="4" seed="21" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="26" result="d"/><feGaussianBlur in="d" stdDeviation="1"/></filter>
<filter id="e3" ${wide}><feTurbulence type="fractalNoise" baseFrequency=".014" numOctaves="4" seed="6" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="20" result="d"/><feGaussianBlur in="d" stdDeviation="5"/></filter>
<radialGradient id="q0"><stop offset="0" stop-color="${c.pops[0]}" stop-opacity=".1"/><stop offset=".78" stop-color="${c.pops[0]}" stop-opacity=".45"/><stop offset=".95" stop-color="${c.pops[0]}" stop-opacity=".7"/><stop offset="1" stop-color="${c.pops[0]}" stop-opacity="0"/></radialGradient>
<radialGradient id="q1"><stop offset="0" stop-color="${c.pops[1]}" stop-opacity=".12"/><stop offset=".8" stop-color="${c.pops[1]}" stop-opacity=".4"/><stop offset=".95" stop-color="${c.pops[1]}" stop-opacity=".65"/><stop offset="1" stop-color="${c.pops[1]}" stop-opacity="0"/></radialGradient></defs>`
  + box(12, 14, `fill="${c.card}" filter="url(#e1)"`)
  + `<g filter="url(#e2)"><circle style="cx:${R(26)};cy:24px" r="25" fill="url(#q0)"/><circle style="cx:26px;cy:${B(24)}" r="22" fill="url(#q1)"/></g>`
  + box(12, 14, `fill="${c.accent}" fill-opacity=".1" filter="url(#e1)"`)
  + box(14, 14, `fill="none" stroke="${c.accent}" stroke-opacity=".38" stroke-width="13" filter="url(#e3)"`)
  + box(12, 14, `fill="none" stroke="${c.accent}" stroke-opacity=".75" stroke-width="1.8" filter="url(#e1)"`),
  at(R(84), '15px', live('swell', 1.8, `<g fill="${c.pops[0]}" fill-opacity=".6"><circle r="2.6"/><circle cx="-10" cy="6" r="1.4"/><circle cx="-17" cy="-2" r="1.9"/></g>`))
  + at('80px', B(15), live('swell', 2.2, `<g fill="${c.pops[1]}" fill-opacity=".6"><circle r="2.3"/><circle cx="9" cy="-5" r="1.3"/><circle cx="17" cy="1" r="1.8"/></g>`, 1)))

const stitch = (c: Inks): Drawing => {
  const dash = (p: string) => `stroke-dasharray:calc(${p}*.62) calc(${p}*.38)`
  const h = even('(100vw - 56px)', 13), v = even('(100vh - 56px)', 13)
  return svg('', `<defs><pattern id="k" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H5M0 2.500H5" stroke="${c.ink}" stroke-opacity=".09" stroke-width="1"/></pattern><filter id="sh" ${wide}><feDropShadow dx="0" dy="1.5" stdDeviation="1.5" flood-color="#000" flood-opacity=".25"/></filter></defs>`
    + `<g filter="url(#sh)">${box(5, 20, `fill="${c.accent}"`)}</g>` + box(5, 20, 'fill="url(#k)"') + box(22, 7, `fill="${c.card}"`),
    `<defs><filter id="so" ${own}><feDropShadow dx="0" dy="1.5" stdDeviation="1.5" flood-color="#000" flood-opacity=".3"/></filter><clipPath id="hc"><rect style="x:0;y:-4px;width:calc(100vw - 56px);height:8px"/></clipPath><clipPath id="vc"><rect style="x:-4px;y:0;width:8px;height:calc(100vh - 56px)"/></clipPath></defs>`
    + `<g stroke="${c.on}" stroke-opacity=".9" stroke-width="2.6" stroke-linecap="round" fill="none">`
    + ([['28px', '13.5px', 0], ['28px', B(13.5), 0], ['13.5px', '28px', 1], [R(13.5), '28px', 1]] as [string, string, number][]).map(([x, y, up]) =>
      `<g style="transform:translate(${x},${y});--p:${up ? v : h}"><path class="live thread" d="${up ? 'M0 2V20000' : 'M2 0H9000'}" clip-path="url(#${up ? 'vc' : 'hc'})" style="${dash('var(--p)')}"/></g>`).join('')
    + `</g>`
    + ([['13.5px', '13.5px'], [R(13.5), '13.5px'], ['13.5px', B(13.5)], [R(13.5), B(13.5)]] as [string, string][]).map(([x, y]) => at(x, y, `<path d="M-3.500-3.500L3.500 3.500M3.500-3.500L-3.500 3.500" stroke="${c.pops[0]}" stroke-width="2.6" stroke-linecap="round"/>`)).join('')
    + at(R(40), '20px', live('twist', 2.4, `<g filter="url(#so)"><circle r="12" fill="${c.pops[0]}"/></g><circle r="8.5" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="1.5"/><g fill="#000" fill-opacity=".5"><circle cx="-3" cy="-3" r="1.5"/><circle cx="3" cy="-3" r="1.5"/><circle cx="-3" cy="3" r="1.5"/><circle cx="3" cy="3" r="1.5"/></g><path d="M-3-3L3 3M3-3L-3 3" stroke="${c.on}" stroke-width="1.3"/>`)))
}

const talk = (c: Inks): Drawing => {
  const corner = (x: string, y: string, sx: number, sy: number) => at(x, y, `<g transform="scale(${sx} ${sy})"><path d="M0 0H20L16 4H9Q9 9 4 9V16L0 20Z" fill="${c.pops[0]}"/>${live('swell', 1.2, `<path d="M12 7L16 11 12 15 8 11Z" fill="${c.pops[0]}"/>`, sx + sy === 0 ? 1.2 : 0, '12px 11px')}</g>`)
  return svg('', `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${c.accent}" stop-opacity=".07"/><stop offset="1" stop-color="${c.accent}" stop-opacity=".24"/></linearGradient></defs>
<g style="transform:translateY(12px)">
<rect style="x:3px;y:0;width:calc(100vw - 6px);height:calc(100vh - 15px)" rx="5" fill="${c.card}"/><rect style="x:3px;y:0;width:calc(100vw - 6px);height:calc(100vh - 15px)" rx="5" fill="url(#g)" stroke="${c.accent}" stroke-width="3"/>
<rect style="x:9px;y:6px;width:calc(100vw - 18px);height:calc(100vh - 27px)" rx="2" fill="none" stroke="${c.pops[0]}" stroke-width="1.25"/></g>`,
    corner('3px', '12px', 1, 1) + corner(R(3), '12px', -1, 1) + corner('3px', B(3), 1, -1) + corner(R(3), B(3), -1, -1)
    + at('34px', '1px', live('bob', 2, `<path d="M10 0H104L114 12 104 24H10L0 12Z" fill="${c.accent}"/><path d="M12.500 3H101.500L109 12 101.500 21H12.500L5 12Z" fill="none" stroke="${c.on}" stroke-opacity=".7"/><path d="M15 9L18 12 15 15 12 12ZM99 9L102 12 99 15 96 12Z" fill="${c.on}"/><text x="57" y="16.300" text-anchor="middle" font-family="Georgia,serif" font-size="12.500" letter-spacing="1.2" fill="${c.on}">CLAUDE</text>`))
    + at(R(36), B(24), live('nudge', 0.6, `<path d="M-9-6L-3 0-9 6M-1-6L5 0-1 6" fill="none" stroke="${c.accent}" stroke-width="3"/>`)))
}

const pixel = (c: Inks): Drawing => {
  const P = 4
  const r = (x: number, y: number, fill: string) => `<rect style="x:${x}px;y:${y}px;width:calc(100vw - ${2 * x}px);height:calc(100vh - ${2 * y}px)" fill="${fill}"/>`
  const shape = (i: number, fill: string) => r(i + 2 * P, i, fill) + r(i + P, i + P, fill) + r(i, i + 2 * P, fill)
  const art = (rows: readonly string[], ink: Record<string, string>, s = 3) => rows.map((row, y) => [...row].map((v, x) => v === ' ' ? '' : `<rect x="${x * s}" y="${y * s}" width="${s}" height="${s}" fill="${ink[v]}"/>`).join('')).join('')
  const heart = [' ## ## ', '#oo#oo#', '#owooo#', '#ooooo#', ' #ooo# ', '  #o#  ', '   #   ']
  const hearts = [0, 1, 2].map(i => `<g transform="translate(${i * 25} 0)">${live('beat', 0.7, art(heart, { '#': c.ink, o: i < 2 ? c.accent : c.panel, w: c.card }), i * 0.35)}</g>`).join('')
  return svg('', `<g shape-rendering="crispEdges">${shape(0, c.ink)}${shape(P, c.accent)}<g>${shape(P * 2, c.ink)}${shape(P * 3, c.card)}</g>`
    + `<rect style="x:20px;y:${B(16)};width:calc(100vw - 40px);height:4px" fill="${c.accent}" fill-opacity=".3"/></g>`,
    `<g shape-rendering="crispEdges">` + at(R(104), '4px', `<rect x="-6" y="-4" width="83" height="29" fill="${c.card}"/><rect x="-6" y="-4" width="4" height="29" fill="${c.ink}"/><rect x="73" y="-4" width="4" height="29" fill="${c.ink}"/><rect x="-6" y="25" width="83" height="4" fill="${c.ink}"/><rect x="-6" y="-4" width="83" height="4" fill="${c.ink}"/><g transform="translate(-1 2)">${hearts}</g>`)
    + at(R(42), B(34), live('beat', 0.5, art(['#######', ' ##### ', '  ###  ', '   #   '], { '#': c.accent }))) + `</g>`)
}

const neon = (c: Inks): Drawing => {
  const L = 30
  const corner = (x: string, y: string, sx: number, sy: number) => at(x, y, `<path transform="scale(${sx} ${sy})" d="M0 ${L}V10L10 0H${L + 14}"/>`)
  const four = corner('8px', '8px', 1, 1) + corner(R(8), '8px', -1, 1) + corner('8px', B(8), 1, -1) + corner(R(8), B(8), -1, -1)
  const ticks = Array.from({ length: 9 }, (_, i) => `<rect x="${i * 7}" width="4" height="7" fill-opacity="${i < 6 ? 1 : .28}" class="live load" style="animation-delay:${n1(i * 0.16 - 3)}s"/>`).join('')
  return svg('.f{clip-path:polygon(18px 8px,calc(100% - 18px) 8px,calc(100% - 8px) 18px,calc(100% - 8px) calc(100% - 18px),calc(100% - 18px) calc(100% - 8px),18px calc(100% - 8px),8px calc(100% - 18px),8px 18px)}',
    `<defs><filter id="gl" ${wide}><feGaussianBlur stdDeviation="4.5"/></filter><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c.accent}" stop-opacity=".16"/><stop offset=".5" stop-color="${c.accent}" stop-opacity=".03"/><stop offset="1" stop-color="${c.pops[1]}" stop-opacity=".18"/></linearGradient></defs>
<rect width="100%" height="100%" class="f" fill="${c.card}"/><rect width="100%" height="100%" class="f" fill="url(#g)"/>
<rect style="x:54px;y:7.5px;width:calc(100vw - 108px);height:1px" fill="${c.accent}" fill-opacity=".4"/><rect style="x:54px;y:${B(8.5)};width:calc(100vw - 108px);height:1px" fill="${c.pops[1]}" fill-opacity=".5"/><rect style="x:7.5px;y:40px;width:1px;height:calc(100vh - 80px)" fill="${c.accent}" fill-opacity=".4"/><rect style="x:${R(8.5)};y:40px;width:1px;height:calc(100vh - 80px)" fill="${c.pops[1]}" fill-opacity=".5"/>
<g fill="none" stroke="${c.accent}" stroke-width="5" filter="url(#gl)" opacity=".85">${four}</g><g fill="none" stroke="${c.accent}" stroke-width="2.5" stroke-linecap="square">${four}</g>`,
    at(R(118), '15px', `<g fill="${c.accent}">${ticks}</g>`) + at('24px', B(20), `<g fill="${c.pops[1]}">${[0, 8, 16].map((x, i) => `<path class="live load" style="animation-delay:${n1(i * 0.3 - 3)}s" d="M${x} 0L${x + 5} 5 ${x} 10Z"/>`).join('')}</g>`))
}

const card = (c: Inks): Drawing => {
  const star = 'M0-6L1.800-2 6-1.700 2.800 1.200 3.800 5.400 0 3-3.800 5.400-2.800 1.200-6-1.700-1.800-2Z'
  return svg('', `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c.accent}"/><stop offset=".2" stop-color="${c.pops[0]}"/><stop offset=".34" stop-color="${c.card}"/><stop offset=".44" stop-color="${c.accent}"/><stop offset=".62" stop-color="${c.pops[1]}"/><stop offset=".74" stop-color="${c.card}"/><stop offset=".84" stop-color="${c.pops[2]}"/><stop offset="1" stop-color="${c.accent}"/></linearGradient><filter id="sh" ${wide}><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity=".25"/></filter></defs>
<g filter="url(#sh)">${box(5, 16, `fill="url(#g)"`)}</g>` + box(5.5, 15.5, `fill="none" stroke="${c.ink}" stroke-opacity=".5"`)
    + box(14, 8, `fill="${c.card}" stroke="${c.ink}" stroke-opacity=".55" stroke-width="1.5"`) + box(18, 5, `fill="none" stroke="${c.accent}" stroke-opacity=".45"`),
    at(R(20), '20px', `<circle r="13" fill="${c.accent}" stroke="${c.card}" stroke-width="2.5"/><circle r="14.500" fill="none" stroke="${c.ink}" stroke-opacity=".55" stroke-width="1.200"/>${live('twist', 2.2, `<path d="${star4(8, .22)}" fill="${c.on}"/>`)}`)
    + at('50vw', B(14), `<rect x="-34" y="-9" width="68" height="18" rx="9" fill="${c.card}" stroke="${c.ink}" stroke-opacity=".55" stroke-width="1.500"/><g fill="${c.accent}">${[-17, 0, 17].map((x, i) => `<g transform="translate(${x} 0)">${live('pip', 1.1, `<path d="${star}"/>`, 2.2 - i * 0.35)}</g>`).join('')}</g>`))
}

const sparkle = (c: Inks): Drawing => {
  const glint = (x: number, y: number, r: number, ink: string, o = 1) => `<g transform="translate(${x} ${y})">${live('pip', 1 + r / 14, `<path d="${star4(r, .07)}" fill="${ink}" fill-opacity="${o}"/>`, n1(-x / 16))}</g>`
  const bubble = (x: number, y: number, r: number, ink: string) => live('bob', 1.8, `<circle cx="${x}" cy="${y}" r="${r}" fill="${ink}" fill-opacity=".16" stroke="${ink}" stroke-opacity=".5" stroke-width=".9"/>`, r / 3)
  const group = `${bubble(-30, 12, 8, c.pops[1])}${bubble(-12, 34, 5, c.accent)}${bubble(-50, 5, 4, c.accent)}${glint(-13, 13, 19, c.accent)}${glint(-41, 17, 8, c.pops[1])}${glint(-10, 46, 7, c.pops[1])}${glint(-61, 8, 5, c.accent)}${glint(-25, 28, 4, c.accent, .8)}`
  return svg('', `<defs><radialGradient id="g"><stop stop-color="${c.accent}" stop-opacity=".32"/><stop offset="1" stop-color="${c.accent}" stop-opacity="0"/></radialGradient><clipPath id="b">${box(10, 20, '')}</clipPath></defs>`
    + box(10, 20, `fill="${c.card}"`) + `<g clip-path="url(#b)"><circle style="cx:${R(12)};cy:12px" r="120" fill="url(#g)"/><circle style="cx:12px;cy:${B(12)}" r="110" fill="url(#g)"/></g>`
    + box(10, 20, `fill="none" stroke="${c.accent}" stroke-width="1.4"`) + box(14.5, 16, `fill="none" stroke="${c.accent}" stroke-opacity=".4" stroke-width=".8"`),
    at(R(6), '6px', group) + at('6px', B(6), `<g transform="scale(-.85)">${group}</g>`))
}

const notebook = (c: Inks): Drawing => svg(`.h{--p:${even('(100vw - 52px)', 22)}}.h>g{transform:translateX(calc(26px + var(--i)*var(--p)))}.cw{x:0;y:0;width:calc(100vw - 14px);height:60px}`,
  `<defs><filter id="sh" ${wide}><feDropShadow dx="0" dy="1.5" stdDeviation="1.6" flood-color="#000" flood-opacity=".2"/></filter><pattern id="l" width="10" height="24" patternUnits="userSpaceOnUse" y="48"><path d="M0 .500H10" stroke="${c.accent}" stroke-opacity=".5"/></pattern><linearGradient id="f"><stop stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="m"><rect style="x:6px;y:0;width:26px;height:100vh" fill="url(#f)"/><g style="transform:translateX(100vw) scaleX(-1)"><rect style="x:6px;y:0;width:26px;height:100vh" fill="url(#f)"/></g></mask></defs>
<g filter="url(#sh)"><rect style="x:9px;y:16px;width:calc(100vw - 18px);height:calc(100vh - 20px)" rx="5" fill="${c.panel}"/><rect style="x:6px;y:12px;width:calc(100vw - 12px);height:calc(100vh - 20px)" rx="5" fill="${c.card}"/></g>
<g mask="url(#m)"><rect style="x:6px;y:48px;width:calc(100vw - 12px);height:calc(100vh - 62px)" fill="url(#l)"/></g>
<rect style="x:6px;y:12px;width:calc(100vw - 12px);height:calc(100vh - 20px)" rx="5" fill="none" stroke="${c.accent}" stroke-opacity=".55"/>` + at(R(6), B(8), `<path d="M1 1V-24L-24 1Z" fill="${c.page}"/>`),
  `<defs><path id="r" d="M-1.800 25V7Q-1.800 3 1 3T3.800 7V11" fill="none" stroke="${c.soft}" stroke-width="2.200" stroke-linecap="round"/><g id="q"><circle cy="25" r="4" fill="${c.page}"/><circle cy="25" r="4" fill="none" stroke="${c.ink}" stroke-opacity=".3"/></g><clipPath id="w"><rect class="cw"/></clipPath></defs><g class="h" clip-path="url(#w)">${Array.from({ length: c.isSmall ? 10 : 90 }, (_, i) => `<g style="--i:${i}"><use href="#q"/>${live('wag', 1.4, '<use href="#r"/>', n1(9 - i * 0.12), '0 25px')}</g>`).join('')}</g>`
  + at(R(6), B(8), live('curl', 1.8, `<path d="M0-23L-23 0Q-19-13-22-21Q-10-18 0-23Z" fill="${c.accent}" fill-opacity=".85"/>`, 0, '-11px -11px')))

const stamp = (c: Inks): Drawing => {
  const run = (n: number) => Array.from({ length: n }, (_, i) => `<use href="#o" style="--i:${i}"/>`).join('')
  return svg(`.h{--p:${even('(100vw - 12px)', 13)}}.v{--p:${even('(100vh - 12px)', 13)}}.h use{transform:translateX(calc(6px + var(--i)*var(--p)))}.v use{transform:translateY(calc(6px + var(--i)*var(--p)))}`,
    `<defs><circle id="o" r="3.900"/><mask id="m"><rect style="x:6px;y:6px;width:calc(100vw - 12px);height:calc(100vh - 12px)" fill="#fff"/><g fill="#000"><g transform="translate(0 6)"><g class="h">${run(c.isSmall ? 18 : 130)}</g></g><g style="transform:translateY(${B(6)})"><g class="h">${run(c.isSmall ? 18 : 130)}</g></g><g transform="translate(6 0)"><g class="v">${run(c.isSmall ? 12 : 400)}</g></g><g style="transform:translateX(${R(6)})"><g class="v">${run(c.isSmall ? 12 : 400)}</g></g></g></mask><filter id="sh" ${wide}><feDropShadow dx="0" dy="1.500" stdDeviation="1.500" flood-color="#000" flood-opacity=".28"/></filter></defs>
<g filter="url(#sh)"><g mask="url(#m)"><rect width="100%" height="100%" fill="${c.card}"/><rect width="100%" height="100%" fill="${c.ink}" fill-opacity="${c.paper}"/></g></g>` + box(17, 2, `fill="${c.card}"`) + box(17, 2, `fill="${c.accent}" fill-opacity=".09" stroke="${c.accent}" stroke-width="1.750"`) + box(21, 1, `fill="none" stroke="${c.accent}" stroke-opacity=".45" stroke-width=".8"`),
    at(R(48), B(46), live('press', 4, `<g fill="none" stroke="${c.ink}" stroke-opacity=".42" stroke-width="1.600" transform="rotate(-12)"><circle r="21"/><circle r="14.500"/><path d="M-9 0H9M-6-5H6M-6 5H6"/><path d="M-24-10q-8-5-16 0t-16 0-16 0M-24-3q-8-5-16 0t-16 0-16 0M-24 4q-8-5-16 0t-16 0-16 0"/></g>`)))
}

const tape = (c: Inks): Drawing => {
  const strip = (x: string, y: string, turn: number, a: string, b: string, dots: boolean) => at(x, y, live('rock', dots ? 2.2 : 2.8, `<g transform="rotate(${turn}) scale(.8)"><path d="M-38-10L-35-7-38-4-35-1-38 2-35 5-38 10H38L35 7 38 4 35 1 38-2 35-5 38-10Z" fill="${a}" fill-opacity=".86"/>${dots ? [-27, -15, -3, 9, 21].map((q, i) => `<circle cx="${q + 2}" cy="${i % 2 ? 4 : -4}" r="2.300" fill="${b}" fill-opacity=".85"/>`).join('') : [-28, -16, -4, 8, 20].map(q => `<path d="M${q} 10L${q + 8}-10H${q + 13}L${q + 5} 10Z" fill="${b}" fill-opacity=".5"/>`).join('')}</g>`, turn > 0 ? 1.5 : 0))
  return svg('', `<defs><filter id="sh" ${wide}><feDropShadow dx="0" dy="2" stdDeviation="2.400" flood-color="#000" flood-opacity=".2"/></filter></defs><g filter="url(#sh)">${box(14, 2, `fill="${c.card}"`)}</g>` + box(14.5, 2, `fill="none" stroke="${c.accent}" stroke-opacity=".28"`),
    strip('32px', '25px', -32, c.accent, c.card, false) + strip(R(32), '25px', 32, c.pops[0], c.card, true) + strip(R(32), B(25), -32, c.accent, c.card, false) + strip('32px', B(25), 32, c.pops[1], c.card, true))
}

const drip = (c: Inks): Drawing => {
  const LONG = c.isSmall ? [34, 44, 34, 38, 48, 34] : [40, 54, 36, 47, 60, 38], sweet = [c.pops[0], c.pops[1], c.card, c.pops[2]]
  const crumb = (x: number, y: number, turn: number, i: number) => `<path d="M-3 0H3" transform="translate(${x} ${y}) rotate(${turn})" stroke="${sweet[i % 4]}"/>`
  return svg(`.h{--p:${even('(100vw - 68px)', 42)}}.h>g{transform:translateX(calc(34px + var(--i)*var(--p)))}.cw{x:0;y:0;width:calc(100vw - 14px);height:90px}`,
    `<defs><clipPath id="t"><rect width="100%" height="21"/></clipPath></defs>`
    + box(7, 18, `fill="${c.card}"`) + box(7, 18, `fill="none" stroke="${c.accent}" stroke-width="2.500"`) + `<g clip-path="url(#t)">${box(5, 20, `fill="${c.accent}"`)}</g>`,
    `<defs>${LONG.map((y, i) => `<g id="d${i}"><path d="M-12 23C-9 26-9 29-9 35V${y + 2}A9 9 0 0 0 9 ${y + 2}V35C9 29 9 26 12 23Z" fill="#000" fill-opacity=".18"/><path d="M-21 20C-12 20-9 25-9 33V${y}A9 9 0 0 0 9 ${y}V33C9 25 12 20 21 20Z" fill="${c.accent}"/><path d="M-4.500 ${y - 9}V${y}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2.600" stroke-linecap="round"/></g>`).join('')}
<g id="s0">${crumb(-12, 13, 30, 0) + crumb(4, 18, -40, 1) + crumb(1, 32, 70, 3)}</g><g id="s1">${crumb(-10, 18, -20, 2) + crumb(6, 12, 55, 3) + crumb(-1, 29, 15, 0)}</g>
<clipPath id="w"><rect class="cw"/></clipPath></defs>`
    + `<g class="h" clip-path="url(#w)" stroke-width="3" stroke-linecap="round">${Array.from({ length: c.isSmall ? 6 : 60 }, (_, i) => `<g style="--i:${i}">${live('ooze', 1.9 + (i % 5) * 0.3, `<use href="#d${i % 6}"/><use href="#s${i % 2}"/>`, (i * 7) % 5, '0 20px')}</g>`).join('')}</g>`
    + at(R(28), B(18), `<g stroke-width="3" stroke-linecap="round">${crumb(0, 0, 25, 0) + crumb(-13, 1, -50, 1) + crumb(3, -12, 80, 3)}</g>`)
    + at('26px', B(18), `<g stroke-width="3" stroke-linecap="round">${crumb(0, 0, -30, 3) + crumb(13, 1, 40, 0)}</g>`))
}

type Pattern = { id: string; name: string; draw: (c: Inks) => Drawing; pad: readonly [top: number, sides: number, bottom: number] }

/** `pad` is in points: the room each edge needs so it never touches the words. */
export const PATTERNS: readonly Pattern[] = [
  { id: 'crayon', name: 'Crayon', draw: crayon, pad: [45, 45, 45] },
  { id: 'leafy', name: 'Leafy edge', draw: leafy, pad: [40, 40, 40] },
  { id: 'plain', name: 'Plain', draw: plain, pad: [25, 30, 25] },
  { id: 'manga', name: 'Manga ink', draw: manga, pad: [35, 40, 85] },
  { id: 'cut', name: 'Cut paper', draw: cut, pad: [45, 45, 50] },
  { id: 'wash', name: 'Watercolour', draw: wash, pad: [50, 50, 50] },
  { id: 'stitch', name: 'Stitched patch', draw: stitch, pad: [50, 50, 50] },
  { id: 'talk', name: 'Game talk box', draw: talk, pad: [50, 45, 50] },
  { id: 'pixel', name: 'Pixel', draw: pixel, pad: [50, 45, 50] },
  { id: 'neon', name: 'Neon corners', draw: neon, pad: [45, 45, 45] },
  { id: 'card', name: 'Trading card', draw: card, pad: [45, 45, 50] },
  { id: 'sparkle', name: 'Sparkle', draw: sparkle, pad: [50, 45, 50] },
  { id: 'notebook', name: 'Ruled notebook', draw: notebook, pad: [60, 45, 45] },
  { id: 'stamp', name: 'Postage stamp', draw: stamp, pad: [45, 50, 80] },
  { id: 'tape', name: 'Paper tape', draw: tape, pad: [55, 50, 55] },
  { id: 'drip', name: 'Sweet drip', draw: drip, pad: [85, 40, 45] },
]

/** One edge in one palette. A thumbnail has a size of its own; the real thing fills its box. `isLive` leaves out what `rim.ts` draws moving. */
export const draw = (pattern: Pattern, color: Palette, small?: readonly [number, number], isLive = false) => {
  const { style, body, trim } = pattern.draw({ ...INKS, isSmall: small !== undefined })
  const [w, h] = small ?? ['100%', '100%']
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><style>:root{${names(color.light, 0)}}@media (prefers-color-scheme:dark){:root{${names(color.dark, 0.2)}}}${style}</style>${body}${isLive ? '' : trim}</svg>`
}
