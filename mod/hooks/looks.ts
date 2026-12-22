import type { EngineInterface, ThemeSetArgs } from 'claude-code'

import type { Look } from '../types'
import { COLORS } from './colors.js'
import type { Palette, Shade } from './colors.js'
import { APP_FONT, FONTS, OWN, typeStyle } from './fonts.js'
import { checkColors, makeColors } from './make-colors.js'
import { cardOf, mix, PATTERNS } from './patterns.js'
import { sent } from './sent.js'

// Its font shows once the fonts are added. Until then every chat keeps the app's own.
export const FIRST_LOOK: Look = { color: 'fern', pattern: 'leafy', font: FONTS[0].id, hasGarden: true }

const find = <T extends { id: string }>(list: readonly T[], id: string, spare: string) =>
  (list.find(one => one.id === id) ?? list.find(one => one.id === spare)) as T

export const colorOf = (look: Look) => find(COLORS, look.color, FIRST_LOOK.color)
export const patternOf = (look: Look) => find(PATTERNS, look.pattern, FIRST_LOOK.pattern)

const mode = ({ anchors, accent }: Shade) => ({ roles: { accent }, gray: { anchors } })

export const paletteTheme = ({ name, light, dark }: Palette) => {
  const { theme, problems } = makeColors({
    label: name,
    roles: { danger: '#b5443a', success: '#4b8a34', warning: '#a9741a', pro: '#80568f' },
    light: {
      ...mode(light),
      // Diff and pull request labels, darker than the app's own so they read on a tinted page.
      git: { added: '#166e2d', removed: '#b81c48', modified: '#705d0e', merged: '#6c4bb8', closed: '#b8271e', conflicting: '#9a470f', draft: '#56625a' },
    },
    dark: mode(dark),
  })
  // The fill of the messages you send, the same as the reply box's.
  const filled = (shade: Shade, isLight: boolean) => ({
    ...theme.inputs?.[isLight ? 'light' : 'dark'],
    'bg-user-message': cardOf(shade, isLight),
    // By night the app mixes the open chat's row, hover and thin lines from its lightest grey. By day it uses the text colour.
    ...(!isLight && { 'gray-0': mix(shade.accent, '#ffffff', 0.25) }),
  })
  const full = { ...theme, inputs: { ...theme.inputs, light: filled(light, true), dark: filled(dark, false) } }
  return { problems: [...problems, ...checkColors(full)], theme: full }
}

/** The app's colours and type for one look. The reply box is drawn apart, in register.tsx. */
export async function paint($: EngineInterface, look: Look, hasFonts: boolean, own: string) {
  const color = colorOf(look)
  const { theme: colors } = paletteTheme(color)
  const full: ThemeSetArgs = {
    colors,
    style: {
      ...typeStyle((look.font === OWN ? own !== '' : hasFonts) ? look.font : APP_FONT.id),
      UserMessage: sent(patternOf(look).id, color),
      // The app paints the highlight of selected words behind the whole chat, where a reply box hides it. A reply
      // with any box rule of its own is highlighted on the words instead. This one draws nothing: it only keeps the
      // app's 4 points on the left.
      AssistantMessage: { padding: 0, paddingLeft: 4 },
    },
  }
  // An app that can't restyle messages still gets the colours, and one that takes neither keeps its own.
  await $.theme.set(full).catch(() => $.theme.set({ colors })).catch(() => {})
}

const plain = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, '')

/** Reads "/dress crayon cherry": each word group that names a colour, box or font changes that part alone. */
export const readLook = (look: Look, typed: string, own = '') => {
  let left = plain(typed)
  const next = { ...look }
  const take = (key: 'color' | 'pattern' | 'font', list: readonly { id: string; name: string }[]) => {
    const names = list.flatMap(({ id, name }) => [plain(id), plain(name)].map(word => ({ id, word })))
    const hit = names.sort((a, b) => b.word.length - a.word.length).find(({ word }) => left.includes(word))
    if (!hit) return
    next[key] = hit.id
    left = left.replace(hit.word, '')
  }
  take('font', own ? [{ id: OWN, name: own }, ...FONTS] : FONTS)
  take('pattern', PATTERNS)
  take('color', COLORS)
  const word = ['drawings', 'garden'].find(one => left.includes(one))
  if (word) {
    next.hasGarden = !look.hasGarden
    left = left.replace(word, '')
  }
  return left ? undefined : next
}
