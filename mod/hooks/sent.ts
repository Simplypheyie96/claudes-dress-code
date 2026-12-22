// The frame of the messages you send: a quiet cousin of the reply box, in the same colour.
// The app keeps the words and only takes a frame here, one small drawing it cuts in nine: the corners stay as drawn,
// the sides stretch. So every ornament sits inside a corner.

import type { ThemeMessageRule } from 'claude-code'

import type { Palette } from './colors.js'
import { star4 } from './patterns.js'

type Fill = Extract<NonNullable<ThemeMessageRule['fill']>, { vector: unknown }>['vector']
type Path = Fill['paths'][number]

// The box's own fill, given to the app in looks.ts: it differs by day and by night.
const CARD = 'bg-user-message', INK = 'text-primary', ACCENT = 'fill-accent', SOFT = 'bg-accent'
const V = 64
const frame = (i: number, r: number) =>
  `M${i + r} ${i}H${V - i - r}A${r} ${r} 0 0 1 ${V - i} ${i + r}V${V - i - r}A${r} ${r} 0 0 1 ${V - i - r} ${V - i}H${i + r}A${r} ${r} 0 0 1 ${i} ${V - i - r}V${i + r}A${r} ${r} 0 0 1 ${i + r} ${i}Z`
const dot = (x: number, y: number, r: number) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`
const star = (x: number, y: number, r: number) => star4(r).replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => `${Math.round((+a + x) * 10) / 10} ${Math.round((+b + y) * 10) / 10}`)
const fill = (d: string, color: string) => ({ d, color }) as Path
const line = (d: string, color: string, strokeWidth: number) => ({ d, color, strokeWidth }) as Path

type Sent = Pick<ThemeMessageRule, 'shadow' | 'rotate' | 'radius' | 'borderColor' | 'borderWidth'> & { paths?: readonly Path[]; slice?: Fill['slice']; room?: readonly [top: number, sides: number, bottom: number] }

const FRAMES: Record<string, (pops: readonly string[], accent: string) => Sent> = {
  drip: pops => ({
    slice: [30, 24, 14, 24],
    paths: [
      fill(frame(3, 10), CARD),
      line(frame(4, 9), ACCENT, 1.6),
      fill('M3 13A10 10 0 0 1 13 3H51A10 10 0 0 1 61 13V20A3 3 0 0 1 55 20V15Q55 12 52 12H50Q47 12 47 15V16A2.500 2.500 0 0 1 42 16V12H21Q18 12 18 15V24A3 3 0 0 1 12 24V15Q12 12 10.500 12Q9 12 9 15V17A3 3 0 0 1 3 17Z', ACCENT),
      line('M12 8L15 7M46 7L49 8.500', pops[0] as string, 2),
      line('M19 8L21 6.500M54 7.500L56 9.500', pops[1] as string, 2),
    ],
    room: [24, 24, 13],
  }),
  crayon: () => ({
    slice: 18,
    paths: [
      fill('M4 5L61 4L60 60L4 61Z', CARD),
      line('M4 6Q30 3 61 4Q59 30 61 60Q32 62 3 60Q5 30 4 6Z', INK, 2.2),
      line('M6 3Q32 6 59 3Q62 32 59 61Q30 58 5 62Q2 30 6 3Z', INK, 1.2),
    ],
  }),
  leafy: pops => ({
    slice: [20, 30, 14, 14],
    paths: [
      fill(frame(5, 7), CARD),
      line(frame(5, 7), ACCENT, 1.4),
      fill('M44 5Q38-1 36 2Q38 6 44 5ZM46 5Q42 12 38 11Q38 6 46 5ZM59 18Q65 20 64 25Q59 25 59 18Z', ACCENT),
      ...[[56, 4], [60, 7], [58.500, 12], [53.500, 12], [52, 7]].map(([x, y]) => fill(dot(x as number, y as number, 2.8), pops[0] as string)),
      fill(dot(56, 8.500, 2.2), CARD),
    ],
  }),
  plain: () => ({ radius: 10, borderColor: ACCENT, borderWidth: 1 }),
  manga: () => ({
    slice: [10, 30, 18, 10],
    paths: [
      fill('M3 3H61V50H52L55 61L41 50H3Z', CARD),
      line('M3 3H61V50H52L55 61L41 50H3Z', INK, 2.6),
    ],
    room: [13, 18, 24],
  }),
  cut: pops => ({
    slice: 14,
    rotate: -0.5,
    shadow: { y: 1, blur: 3, color: '#0004' },
    paths: [fill('M2 6L62 2L61 58L5 62Z', pops[1] as string), fill('M4 3L60 5L62 61L2 59Z', ACCENT), fill('M6 7L58 6L59 57L5 58Z', CARD)],
  }),
  wash: (pops, accent) => ({
    slice: 26,
    paths: [
      fill(frame(5, 12), CARD),
      line(frame(5, 12), `${accent}66`, 5),
      fill(dot(54, 10, 9), `${pops[0]}77`),
      fill(dot(48, 8, 5), `${pops[1]}66`),
      fill(dot(10, 54, 8), `${pops[2]}77`),
    ],
  }),
  stitch: () => ({
    slice: 18,
    paths: [
      fill(frame(1, 8), ACCENT),
      fill(frame(4, 5), CARD),
      line('M8 8L14 14M14 8L8 14M50 8L56 14M56 8L50 14M8 50L14 56M14 50L8 56M50 50L56 56M56 50L50 56', ACCENT, 1.8),
    ],
    room: [16, 22, 16],
  }),
  talk: () => ({
    slice: [14, 26, 18, 14],
    paths: [fill(frame(2, 8), CARD), line(frame(3, 8), INK, 2.4), line(frame(7, 5), ACCENT, 1.2), fill('M44 53H54L49 60Z', ACCENT)],
  }),
  pixel: () => ({
    slice: 14,
    paths: [
      fill('M9 0H55V3H58V6H61V9H64V55H61V58H58V61H55V64H9V61H6V58H3V55H0V9H3V6H6V3H9Z', INK),
      fill('M9 3H55V6H58V9H61V55H58V58H55V61H9V58H6V55H3V9H6V6H9Z', CARD),
      fill('M9 3H55V6H9ZM3 9H6V55H3Z', SOFT),
    ],
  }),
  neon: pops => ({
    slice: 20,
    shadow: { blur: 8, color: ACCENT },
    paths: [
      fill(frame(3, 6), CARD),
      line('M3 18V9A6 6 0 0 1 9 3H18M46 61H55A6 6 0 0 0 61 55V46', ACCENT, 2.4),
      line('M46 3H55A6 6 0 0 1 61 9V18M18 61H9A6 6 0 0 1 3 55V46', pops[2] as string, 2.4),
    ],
  }),
  card: () => ({
    slice: 16,
    paths: [
      fill(frame(2, 6), CARD),
      line(frame(3, 6), ACCENT, 2),
      line(frame(8, 1), ACCENT, 1),
      fill('M8 3L13 8L8 13L3 8ZM56 3L61 8L56 13L51 8ZM8 51L13 56L8 61L3 56ZM56 51L61 56L56 61L51 56Z', ACCENT),
    ],
  }),
  sparkle: pops => ({
    slice: [24, 30, 14, 14],
    paths: [
      fill(frame(6, 9), CARD),
      line(frame(6, 9), ACCENT, 1.4),
      fill(star(55, 9, 9), ACCENT),
      fill(star(41, 6, 4), pops[0] as string),
      fill(star(59, 21, 3), pops[1] as string),
    ],
  }),
  notebook: pops => ({
    slice: [10, 20, 20, 20],
    shadow: { y: 1, blur: 3, color: '#0003' },
    paths: [fill('M2 2H62V48L48 62H2Z', CARD), fill('M48 62V48H62Z', SOFT), line('M12 2V62', pops[2] as string, 1.4), line('M2 2H62V48L48 62H2Z', 'border-strong', 1)],
    room: [13, 24, 13],
  }),
  stamp: () => ({
    slice: 18,
    shadow: { y: 1, blur: 2, color: '#0004' },
    paths: [
      fill('M9 2H55A7 7 0 0 0 62 9V55A7 7 0 0 0 55 62H9A7 7 0 0 0 2 55V9A7 7 0 0 0 9 2Z', CARD),
      line('M13 6H51A8 8 0 0 0 58 13V51A8 8 0 0 0 51 58H13A8 8 0 0 0 6 51V13A8 8 0 0 0 13 6Z', ACCENT, 1.4),
    ],
    room: [16, 20, 16],
  }),
  tape: pops => ({
    slice: [20, 38, 12, 12],
    rotate: 0.5,
    shadow: { y: 1, blur: 4, color: '#0004' },
    paths: [fill('M2 7H62V62H2Z', CARD), fill('M32 3L56 1L57 11L33 13Z', `${pops[1]}cc`)],
  }),
}

/** How a sent message looks beside one box, in one colour. */
export const sent = (pattern: string, color: Palette): ThemeMessageRule => {
  const { paths, slice, room = [14, 18, 14], ...rest } = (FRAMES[pattern] ?? ((): Sent => ({})))(color.light.pops, color.light.accent)
  return {
    color: INK,
    backgroundColor: CARD,
    ...rest,
    ...(paths && { fill: { vector: { viewBox: V, slice, paths } } }),
    paddingTop: room[0],
    paddingX: room[1],
    paddingBottom: room[2],
  } as ThemeMessageRule
}
