import type { EngineInterface, Register, SessionMessage } from 'claude-code'

import type { Chat, Look } from '../types'
import { COLORS } from './colors.js'
import type { Palette } from './colors.js'
import { APP_FONT, FILES, FONTS, OWN, OWN_FILE, sample } from './fonts.js'
import { colorOf, FIRST_LOOK, paint, patternOf, readLook } from './looks.js'
import { cardOf, draw, PATTERNS } from './patterns.js'
import { rim } from './rim.js'
import { row, rowName, rowWidth } from './rows.js'

const PANE = 'dress-code'
const final = { plugin: 'dress-code', key: 'final' } as const
const latest = { plugin: 'dress-code', key: 'latest' } as const
const chat = { plugin: 'dress-code', key: 'chat' } as const
const look = { plugin: 'dress-code', key: 'look' } as const
const every = { plugin: 'dress-code', key: 'every' } as const
const isOwn = { plugin: 'dress-code', key: 'isOwn' } as const
const isForAll = { plugin: 'dress-code', key: 'isForAll' } as const
const own = { plugin: 'dress-code', key: 'own' } as const
const tab = { plugin: 'dress-code', key: 'tab' } as const
const hasFonts = { plugin: 'dress-code', key: 'hasFonts' } as const
const hasFiles = { plugin: 'dress-code', key: 'hasFiles' } as const
const note = { plugin: 'dress-code', key: 'note' } as const

// A reply is known by its text: the drawing and the transcript number their rows differently.
const idOf = (text: string) => {
  const words = text.trim()
  let hash = 5381
  for (let i = 0; i < words.length; i++) hash = ((hash * 33) ^ words.charCodeAt(i)) >>> 0
  return `${words.length}-${hash.toString(36)}`
}

// The last text of each past turn: nothing but the person's next message comes after it.
const finalTexts = (rows: readonly SessionMessage[]) => {
  const finals: string[] = []
  let last = ''
  for (const row of rows) {
    if (row.role === 'assistant') {
      last = row.toolUses.length > 0 ? '' : row.text.trim() || last
    } else if (row.toolResults?.length) {
      last = ''
    } else if (last) {
      finals.push(last)
      last = ''
    }
  }
  if (last) finals.push(last)
  return finals
}

const sizeKey = async ($: EngineInterface) => `size:${await $.session.id()}`
// One look is saved for every chat ('default'). A chat that was given its own look saves that under its own id.
const lookKey = async ($: EngineInterface) => `own:${await $.session.id()}`

// The transcript a chat starts with goes back to its last compaction only, and a rewind or a copy gives it a new id. So what
// it needs to look the same again stays with the conversation itself.
const MOST = 300
const keep = async ($: EngineInterface, part: Partial<Chat>) => {
  const { value } = await $.state.get(chat)
  await $.state.set(chat, { ids: [], n: 0, look: null, ...value, ...part }, { lasts: 'transcript' }).catch(() => {})
}

// Only the newest reply holds the row of drawings; the one before it hands it over.
// A turn can land twice, when it's written and when it ends, and counts once.
const land = async ($: EngineInterface, text: string, turnId: string) => {
  const { value: before } = await $.state.get(latest)
  const id = idOf(text)
  const isSameTurn = before?.turnId === turnId
  if (isSameTurn && before?.id === id) return
  if (before && before.id !== id) {
    await $.state.set({ ...final, id: before.id }, { n: before.n, isLatest: false })
  }
  const n = (before?.n ?? 0) + (isSameTurn ? 0 : 1)
  await $.state.set({ ...final, id }, { n, isLatest: true })
  await $.state.set(latest, { id, n, turnId })
  const ids = (await $.state.get(chat)).value?.ids ?? []
  await keep($, { ids: [...ids.filter(one => one !== id), id].slice(-MOST), n })
}

// Boxes the replies a chat already has. `past:` holds what tools/find-old-replies.mjs found.
const boxPast = async ($: EngineInterface, saved?: Chat) => {
  const fromStore = async (key: string) => $.store.get(key).catch(() => undefined)
  const now = finalTexts(await $.session.messages()).map(idOf)
  const past = ((await fromStore(`past:${await $.session.id()}`)) ?? []) as string[]
  const ids = [...new Set([...past, ...(saved?.ids ?? []), ...now])].slice(-MOST)
  for (const [i, id] of ids.entries()) {
    if (!(await $.state.get({ ...final, id })).value) await $.state.set({ ...final, id }, { n: i + 1, isLatest: false })
  }
  const { value: before } = await $.state.get(latest)
  const id = before?.id ?? now.at(-1) ?? ids.at(-1)
  if (!id) return
  // Chats from before 0.5.4 kept their count in the store.
  const n = Math.max(ids.length, before?.n ?? 0, saved?.n ?? 0, Number(await fromStore(await sizeKey($))) || 0)
  await $.state.set({ ...final, id }, { n, isLatest: true })
  await $.state.set(latest, { ...before, id, n })
  await keep($, { ids, n })
}

const lookNow = async ($: EngineInterface) => (await $.state.get(look)).value ?? FIRST_LOOK
const everyNow = async ($: EngineInterface) => (await $.state.get(every)).value ?? FIRST_LOOK
const canUseFonts = async ($: EngineInterface) => (await $.state.get(hasFonts)).value === true
const ownFont = async ($: EngineInterface) => (await $.state.get(own)).value ?? ''

const readEvery = async ($: EngineInterface) =>
  ((await $.store.get('default')) ?? { ...FIRST_LOOK, ...((await ownFont($)) && { font: OWN }) }) as Look

const wear = async ($: EngineInterface, next: Look) => {
  await $.state.set(look, next)
  await paint($, next, await canUseFonts($), await ownFont($))
}

const wearOwn = async ($: EngineInterface, next: Look) => {
  await $.state.set(isOwn, true)
  await keep($, { look: next })
  await wear($, next)
  await $.store.set(await lookKey($), next).catch(() => {}) // The chat itself keeps it too.
}

// Leaves the chats that have a look of their own alone, but the chat where it's pressed joins the rest.
const wearEverywhere = async ($: EngineInterface, next: Look) => {
  await $.store.set('default', next)
  await $.state.set(every, next)
  await $.store.delete(await lookKey($))
  await $.state.set(isOwn, false)
  await keep($, { look: null })
  await wear($, next)
}

const change = async ($: EngineInterface, part: Partial<Look>) =>
  (await $.state.get(isForAll)).value ? wearEverywhere($, { ...(await everyNow($)), ...part }) : wearOwn($, { ...(await lookNow($)), ...part })

// Another chat may have changed the look of every chat.
const follow = async ($: EngineInterface) => {
  const next = await readEvery($)
  if (JSON.stringify(next) === JSON.stringify(await everyNow($))) return
  await $.state.set(every, next)
  if (!(await $.state.get(isOwn)).value) await wear($, next)
}


// The font files may already be on this Mac, put there by hand or by an earlier copy of this mod.
// The app never says what its Code font is set to, so the person says when the setup is done. Until then a chat keeps the
// app's own font: asking for one too early draws every word in code letters.
const findFonts = async ($: EngineInterface) => (await $.store.get('hasFonts')) === true || (await findOwn($)) !== ''
const findFiles = async ($: EngineInterface) => {
  const home = await $.env.get('HOME')
  return !!home && (await $.fs.exists(`${home}/Library/Fonts/${FILES[0]}`).catch(() => false))
}

const findOwn = async ($: EngineInterface) => {
  const home = await $.env.get('HOME')
  const file = `${home}/Library/Fonts/${OWN_FILE}`
  if (!home || !(await $.fs.exists(file).catch(() => false))) return ''
  // The name goes into a drawing, so it holds nothing but letters, numbers and spaces.
  return String(await $.fs.read(file).catch(() => '')).replace(/[^\p{L}\p{N} ]/gu, '').trim()
}

const addFonts = async ($: EngineInterface) => {
  const from = `${$.plugin.root}/fonts`
  const home = await $.env.get('HOME')
  if ((await $.session.machine()).sysname === 'Darwin' && home) {
    for (const file of FILES) {
      const to = `${home}/Library/Fonts/${file}`
      if (!(await $.fs.exists(to))) await $.fs.copy(`${from}/${file}`, to)
    }
  } else {
    // Only a Mac picks up a font from a plain copy. Elsewhere the person opens the files.
    await $.state.set(note, `First open and install the 3 font files in ${from}.`)
  }
  await $.state.set(hasFiles, true)
}

const useFonts = async ($: EngineInterface) => {
  await $.store.set('hasFonts', true)
  await $.state.set(hasFonts, true)
  await $.state.set(note, '')
  await wear($, await lookNow($))
}

// Half light, half dark, with a card and the accent colour on each.
const swatch = ({ light, dark }: Palette) => {
  const half = (x: number, shade: Palette['light'], isLight: boolean) => {
    const { anchors, accent } = shade
    return `<rect x="${x}" width="42" height="48" fill="${anchors['surface-0']}"/><rect x="${x + 7}" y="9" width="28" height="30" rx="4" fill="${cardOf(shade, isLight)}"/><rect x="${x + 12}" y="15" width="18" height="3" rx="1.500" fill="${anchors['text-primary']}"/><rect x="${x + 12}" y="24" width="18" height="9" rx="3" fill="${accent}"/>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="84" height="48">${half(0, light, true)}${half(42, dark, false)}</svg>`
}

const THUMB = [136, 84] as const

// The box's room is given in points; the app counts a Box's padding in cells of about 10 points, across and down.
const cells = (points: number) => Math.round(points / 5) / 2

// The row of drawings is 52 points tall, with some air above it.
const ROW_ROOM = 68

const openPicker = async ($: EngineInterface) => $.ui.open({ id: PANE, title: 'Claude’s Dress Code', focus: true })

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'dress',
      description: 'Pick the colour, reply box and font of this chat, or of every chat',
      argumentHint: '[crayon cherry] or [all crayon cherry]',
      immediate: true,
    }).catch(() => {}) // The look goes on without its command.
    // The saved looks are one file that every open chat shares, so a read or a write can fail while another chat holds it.
    // Nothing here may stop the rest: a chat without its saved look still gets its boxes.
    const { value: saved } = await $.state.get(chat)
    await boxPast($, saved).catch(() => {})
    await $.state.set(hasFonts, await findFonts($).catch(() => false))
    await $.state.set(hasFiles, await findFiles($).catch(() => false))
    await $.state.set(own, await findOwn($).catch(() => ''))
    await $.state.set(every, await readEvery($).catch(() => everyNow($)))
    const stored = (await lookKey($).then(key => $.store.get(key)).catch(() => undefined)) as Look | undefined
    const kept = stored ?? saved?.look ?? undefined
    if (kept && !stored) await $.store.set(await lookKey($), kept).catch(() => {})
    await $.state.set(isOwn, kept !== undefined)
    await wear($, kept ?? (await everyNow($)))
    await keep($, { look: kept ?? null })
    await $.clock.every(4000, () => follow($).catch(() => {}))
    return next(e)
  })

  // The box appears once an answer is written and asks for no more tools. The turn itself ends later, after the person's
  // own end-of-turn checks, which can take seconds.
  on('turn.step', async function* ($, e, next) {
    const step = yield* next(e)
    if (e.agentId === undefined && step.stopReason === 'end_turn' && step.toolUses.length === 0 && step.answer.trim()) {
      await land($, step.answer, e.turnId).catch(() => {}) // The end of the turn tries again.
    }
    return step
  })

  // Catches an answer the step above missed.
  on('turn.complete', async ($, e, next) => {
    if (e.agentId === undefined && e.reason === 'answer' && e.answer.trim()) {
      await land($, e.answer, e.turnId)
    }
    return next(e)
  })

  on('command.run', { command: 'dress' }, async ($, e) => {
    const reply = (text: string) => ({ text, isTextDisplayOnly: true }) as const
    if (e.args.trim()) {
      const isAll = /^\s*all\b/i.test(e.args)
      const next = readLook(await (isAll ? everyNow($) : lookNow($)), e.args.replace(/^\s*all\b/i, ''), await ownFont($))
      if (!next) {
        return reply(`I don't know that one. Colours: ${COLORS.map(one => one.name).join(', ')}. Boxes: ${PATTERNS.map(one => one.name).join(', ')}. Fonts: ${FONTS.map(one => one.name).join(', ')}.`)
      }
      await (isAll ? wearEverywhere($, next) : wearOwn($, next))
      return reply(`${isAll ? 'Every chat' : 'This chat'} now wears ${colorOf(next).name} and ${patternOf(next).name}.`)
    }
    const { isPlaced } = await openPicker($)
    return reply(isPlaced ? 'Pick a look beside the chat.' : 'No room for the picker here. Type a look instead, such as /dress crayon cherry.')
  })

  // Always in sight in the row under the message box, so nobody has to know a command.
  on('ui.render', { component: 'SessionMode' }, async ($, e, next) => {
    if (e.surface !== 'desktop') return next(e)
    const { Box, Button } = $.ui.resolve(e)
    return (
      <Box flexDirection="row" gap="sm">
        {e.props.modes.length > 0 && (await next(e))}
        <Button key="change-look" plain onPress={() => openPicker($)}>
          Change look
        </Button>
      </Box>
    )
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const isAll = (await $.state.get(isForAll)).value === true
    const isApart = (await $.state.get(isOwn)).value === true
    const now = await (isAll ? everyNow($) : lookNow($))
    const mine = await ownFont($)
    const isReady = await canUseFonts($)
    const isAdded = (await $.state.get(hasFiles)).value === true
    const { value: shown = 'colour' } = await $.state.get(tab)
    const fonts = [...(mine ? [{ id: OWN, name: mine }] : []), ...(isReady ? FONTS : []), APP_FONT]
    const { value: words = '' } = await $.state.get(note)
    const color = colorOf(now)
    const tick = (isOn: boolean, name: string) => (isOn ? `✓ ${name}` : name)

    if (e.surface === 'terminal') {
      const { Box, Text } = $.ui.resolve(e)
      return (
        <Box flexDirection="column">
          <Text>Looks are drawn in the desktop app.</Text>
        </Box>
      )
    }

    const { Box, Text, Button, Svg } = $.ui.resolve(e)
    const frame = (isOn: boolean) => ({ borderStyle: 'round', borderColor: isOn ? 'claude' : 'promptBorder' }) as const
    return (
      <Box flexDirection="column" gap="lg">
        <Box flexDirection="column" gap="sm">
          <Text bold>Change the look of</Text>
          <Box flexDirection="row" flexWrap="wrap" gap="sm">
            <Button key="this-chat" variant={isAll ? 'secondary' : 'primary'} onPress={() => $.state.set(isForAll, false)}>
              {tick(!isAll, 'This chat')}
            </Button>
            <Button key="every-chat" variant={isAll ? 'primary' : 'secondary'} onPress={() => $.state.set(isForAll, true)}>
              {tick(isAll, 'Every chat')}
            </Button>
            {!isAll && isApart && (
              <Button
                key="rejoin"
                onPress={async () => {
                  await $.store.delete(await lookKey($))
                  await $.state.set(isOwn, false)
                  await wear($, await everyNow($))
                }}
              >
                Go back to the look of every chat
              </Button>
            )}
          </Box>
          <Text>{isAll ? 'Chats you gave a look of their own keep it.' : 'Your other chats stay as they are.'}</Text>
        </Box>
        {/* One part at a time, so it fits: the app redraws a pane at every scroll step, which stutters. */}
        <Box flexDirection="row" gap="sm">
          {([['colour', 'Colour'], ['box', 'Box'], ['font', 'Font']] as const).map(([id, name]) => (
            <Button key={`tab-${id}`} variant={id === shown ? 'primary' : 'secondary'} onPress={() => $.state.set(tab, id)}>
              {name}
            </Button>
          ))}
        </Box>
        {shown === 'colour' && (
          <Box flexDirection="row" flexWrap="wrap" gap="sm">
            {COLORS.map(one => (
              <Button key={`color-${one.id}`} label={tick(one.id === now.color, one.name)} plain onPress={() => change($, { color: one.id })}>
                <Box flexDirection="column" padding="xs" gap="xs" {...frame(one.id === now.color)}>
                  <Svg source={swatch(one)} alt="" width={84} height={48} />
                  <Text>{tick(one.id === now.color, one.name)}</Text>
                </Box>
              </Button>
            ))}
          </Box>
        )}
        {shown === 'box' && (
          <Box flexDirection="column" gap="sm">
            <Box flexDirection="row" flexWrap="wrap" gap="sm">
              {PATTERNS.map(one => (
                <Button key={`pattern-${one.id}`} label={tick(one.id === now.pattern, one.name)} plain onPress={() => change($, { pattern: one.id })}>
                  <Box flexDirection="column" padding="xs" gap="xs" {...frame(one.id === now.pattern)}>
                    <Svg source={draw(one, color, THUMB)} alt="" width={THUMB[0]} height={THUMB[1]} />
                    <Text>{tick(one.id === now.pattern, one.name)}</Text>
                  </Box>
                </Button>
              ))}
            </Box>
            <Box flexDirection="row" flexWrap="wrap" gap="sm">
              <Button key="garden" onPress={() => change($, { hasGarden: !now.hasGarden })}>
                {`${now.hasGarden ? 'Hide' : 'Show'} the ${rowName(now.pattern)}`}
              </Button>
              <Button key="motion" onPress={() => change($, { isStill: !now.isStill })}>
                {now.isStill ? 'Let it move' : 'Keep it still'}
              </Button>
            </Box>
          </Box>
        )}
        {shown === 'font' && (
          <Box flexDirection="column" gap="sm">
            {(isReady || mine !== '') && (
              <Box flexDirection="row" flexWrap="wrap" gap="sm">
                {fonts.map(one => (
                  <Button
                    key={`font-${one.id}`}
                    label={tick(one.id === now.font, one.name)}
                    plain
                    onPress={async () => {
                      await change($, { font: one.id })
                      await $.state.set(note, mine || one.id === APP_FONT.id ? '' : 'If words look like code, do this once: in Settings > Appearance > Code font, type Dress Code.')
                    }}
                  >
                    <Box flexDirection="column" padding="xs" {...frame(one.id === now.font)}>
                      <Svg source={sample(one.id, tick(one.id === now.font, one.name))} alt="" width={205} height={24} />
                    </Box>
                  </Button>
                ))}
              </Box>
            )}
            {!isReady && (
              <Box flexDirection="column" gap="sm">
                {(isAdded
                ? ['1. In Settings > Appearance > Code font, type Dress Code.', '2. Quit the app and open it again.', '3. Come back here and press the button.']
                : ['The 10 fonts need setting up once on this computer. Code blocks and the Terminal panel will use Geist Mono.']
              ).map(line => (
                <Text key={line}>{line}</Text>
              ))}
              <Box flexDirection="row">
                {isAdded ? (
                  <Button key="use-fonts" variant="primary" onPress={() => useFonts($)}>
                    I've done this, use the fonts
                  </Button>
                ) : (
                  <Button key="add-fonts" variant="primary" onPress={() => addFonts($).catch(error => $.state.set(note, `The fonts could not be added: ${String(error)}`))}>
                    Add the fonts
                  </Button>
                )}
              </Box>
              </Box>
            )}
          </Box>
        )}
        {words !== '' && <Text>{words}</Text>}
      </Box>
    )
  })

  on('ui.render', { component: 'AssistantMessage' }, async ($, e, next) => {
    const { value: reply } = await $.state.get({ ...final, id: idOf(e.props.text) })
    const words = await next(e)
    if (!reply) return words

    if (e.surface === 'terminal') {
      // A terminal can't draw a picture, so there it stays an outline.
      const { Box } = $.ui.resolve(e)
      return (
        <Box flexDirection="column" borderStyle="round" borderColor="success" paddingX={2} paddingY={1}>
          {words}
        </Box>
      )
    }

    const { Box, Svg } = $.ui.resolve(e)
    const now = await lookNow($)
    const pattern = patternOf(now)
    const [top, sides, bottom] = pattern.pad
    const hasRow = reply.isLatest && now.hasGarden
    return (
      <Box flexDirection="column">
        <Box position="absolute" top={0} bottom={0} left={0} right={0} alignItems="stretch">
          <Svg source={draw(pattern, colorOf(now), undefined, reply.isLatest && !now.isStill)} alt="" width={4096} />
        </Box>
        {reply.isLatest && !now.isStill && (
          <Box position="absolute" top={0} bottom={0} left={0} right={0} alignItems="stretch">
            <Svg source={rim(pattern.id, colorOf(now))} alt="" width={4096} />
          </Box>
        )}
        {hasRow && (
          <Box position="absolute" top={0} bottom={0} left={0} right={0} alignItems="flex-end" paddingX={cells(sides)} paddingBottom={cells(bottom)}>
            <Svg source={row(pattern.id, colorOf(now), reply.n, now.isStill)} alt={`${reply.n} ${rowName(pattern.id)}, one for each reply`} width={rowWidth(reply.n)} />
          </Box>
        )}
        {/* The words' own Box fills the whole reply box and lies over every drawing. A drag that starts or ends on
            anything else loses the selection, so the box's room is this Box's padding and nothing may sit beside it. */}
        <Box flexDirection="column" paddingX={cells(sides)} paddingTop={cells(top)} paddingBottom={cells(bottom + (hasRow ? ROW_ROOM : 0))}>
          {/* An absolute child lifts this Box above the drawings. */}
          <Box position="absolute" />
          {words}
        </Box>
      </Box>
    )
  })
}
