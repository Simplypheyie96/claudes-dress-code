// How the little drawings move. A wave runs along the row, each one takes its turn for about a second, then all rest.
// Only the newest reply has a row.

const CYCLE = 7
const STEP = 0.24

// Each stands on 0 0, so it turns and stretches from its foot. The last word is where its turn ends, in percent.
const MOVES = {
  sway: '3%{transform:rotate(12deg)}7%{transform:rotate(-9deg)}11%{transform:rotate(4deg)}14%,to{transform:none}',
  swing: '3%{transform:rotate(14deg)}7%{transform:rotate(-11deg)}11%{transform:rotate(3deg)}14%,to{transform:none}',
  tip: '4%{transform:rotate(-14deg)}8%{transform:rotate(10deg)}12%,to{transform:none}',
  bob: '4%{transform:translateY(-7px)}8%{transform:translateY(1px)}11%,to{transform:none}',
  hop: '0%{transform:none}2%{transform:translateY(-3px)}4%{transform:translateY(-6px)}6%{transform:translateY(-3px)}8%{transform:none}10%{transform:translateY(-3px)}12%,to{transform:none}',
  pop: '3%{transform:scale(1.2)}6%{transform:scale(.94)}9%,to{transform:none}',
  jiggle: '3%{transform:scale(1.18,.76)}6%{transform:scale(.9,1.08)}9%{transform:scale(1.04,.97)}12%,to{transform:none}',
  wobble: '0%{transform:none}2%{transform:rotate(-9deg)}4%{transform:rotate(8deg)}6%{transform:rotate(-7deg)}8%{transform:rotate(5deg)}10%,to{transform:none}',
  turn: '5%{transform:scaleX(-1)}10%,to{transform:none}',
  twinkle: '4%{opacity:.35;transform:scale(.8)}8%{opacity:1;transform:scale(1.12)}12%,to{opacity:1;transform:none}',
  flicker: '2%{opacity:.35}5%{opacity:1}8%{opacity:.6}12%,to{opacity:1}',
} as const

export type Move = keyof typeof MOVES

// These jump from pose to pose, as drawn frames do.
const FRAMES: readonly Move[] = ['hop', 'wobble']
// These turn about somewhere other than the foot: a snapshot hangs from its tape, the rest move about their middle.
const MIDDLES: Partial<Record<Move, number>> = { swing: -36, pop: -18, twinkle: -18 }

export const moving = (move: Move) =>
  `<style>.m{animation:m ${CYCLE}s ${FRAMES.includes(move) ? 'step-end' : 'cubic-bezier(.45,0,.55,1)'} infinite;transform-origin:0 ${MIDDLES[move] ?? 0}px}@keyframes m{${MOVES[move]}}@media (prefers-reduced-motion:reduce){.m{animation:none}}</style>`

export const alive = (body: string, place: number) => `<g class="m" style="animation-delay:${Math.round((1.5 + place * STEP) * 100) / 100}s">${body}</g>`
