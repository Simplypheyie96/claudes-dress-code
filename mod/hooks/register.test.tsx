import { expect, mock, test } from 'claude-code/testing'

import { COLORS } from './colors.js'
import { FONTS, typeStyle } from './fonts.js'
import { paletteTheme, FIRST_LOOK, readLook } from './looks.js'
import { draw, PATTERNS } from './patterns.js'
import { garden } from './plants.js'
import { rim } from './rim.js'
import { row as drawings, rowName } from './rows.js'

const message = (text: string) =>
  ({ plugin: 'dress-code', component: 'AssistantMessage', requestId: text, props: { text, isFirstOfReply: true } }) as const

const PANE = {
  plugin: 'dress-code',
  component: 'Pane',
  requestId: 'dress-code',
  props: { title: 'Claude’s Dress Code', isFocused: false, bodyColumns: 60, placement: 'dock', scroll: { offset: 0, bodyRows: 40 }, view: {} },
} as const

const row = (role: 'user' | 'assistant', text: string, more = {}) => ({ role, text, toolUses: [], ...more })
const tool = { toolUses: [{ id: 't', name: 'Bash', input: {} }] }
const result = { toolResults: [{ tool_use_id: 't', text: 'ok', isError: false, result: {} }] }
// What the model answers at each step of a turn; `write` runs one.
let steps: any[] = []
const write = async ($: any, index: number, more = {}) => {
  for await (const _ of $.turn.step({ turnId: '1', index, model: 'opus', messageCount: 1, ...more })) void _
}
const end = { durationMs: 1, isAborted: false, turnId: '1', reason: 'answer' } as const

// Stands for the engine. `chat` is the open chat's id, `kept` what earlier sessions saved.
const setUp = async ($: any, on: any, rows: unknown[] = [], { chat = 's1', kept = new Map<string, unknown>(), sysname = 'Darwin', own = '', isRefused = false, isLocked = false } = {}) => {
  const open = () => {
    if (isLocked) throw Error('another chat holds the store')
  }
  const themes: any[] = []
  const copies: string[] = []
  on('session.id', () => ({ value: chat }))
  on('store.get', (_: unknown, e: any) => {
    open()
    return { value: kept.get(e.key) }
  })
  on('store.set', (_: unknown, e: any) => {
    open()
    kept.set(e.key, e.value)
    return { value: undefined }
  })
  on('store.delete', (_: unknown, e: any) => {
    kept.delete(e.key)
    return { value: undefined }
  })
  on('theme.set', (_: unknown, e: any) => {
    if (isRefused) throw Error('not in this version')
    themes.push(e)
    return { value: { isDrawn: true, requestId: 'theme' } }
  })
  on('command.register', (_: unknown, e: any) => {
    if (isRefused) throw Error('not in this version')
    return { value: { name: e.name } }
  })
  on('session.messages', () => ({ value: rows }))
  on('session.machine', () => ({ value: { sysname, release: '1', machine: 'arm64', packageManagers: [], runtimes: [] } }))
  on('env.get', () => ({ value: '/home/me' }))
  on('fs.exists', (_: unknown, e: any) => ({ value: own !== '' && e.path.endsWith('DressCode-own.txt') }))
  on('fs.read', () => ({ value: `${own}\n` }))
  on('fs.copy', (_: unknown, e: any) => {
    copies.push(e.to)
    return { value: undefined }
  })
  const opened: string[] = []
  on('ui.open', (_: unknown, e: any) => {
    opened.push(e.id)
    return { value: { isPlaced: true } }
  })
  const clock = mock.clock(on)
  on('session.start', (_: unknown, e: any) => ({ cwd: e.cwd }))
  on('turn.complete', (_: unknown, e: any) => ({ text: e.answer }))
  on('turn.step', async function* (_: unknown, e: any) {
    yield { kind: 'text', index: 0, text: steps[e.index].answer }
    return { turnId: e.turnId, index: e.index, toolUses: [], stopReason: 'end_turn', usage: null, ...steps[e.index] }
  })
  on('ui.render', ($: any, e: any) => {
    const { Text } = $.ui.resolve(e)
    return <Text>{e.props.text}</Text>
  })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  return { themes, copies, kept, opened, clock }
}

const isBoxed = async ($: any, text: string, surface = 'desktop') => {
  const ui = await $.ui.mount({ ...message(text), surface })
  const box = await ui.find({ type: 'Box' })
  expect((await ui.find({ type: 'Text', text }))?.text).toBe(text)
  const frame = await ui.find({ type: 'Svg' })
  await ui.unmount()
  return surface === 'terminal' ? box?.props.borderStyle === 'round' : frame?.props.alt === ''
}

test('every colour passes the paint check in light and dark', () => {
  expect(COLORS.length).toBe(20)
  for (const color of COLORS) {
    expect(paletteTheme(color).problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
  }
})

test('every box draws in every colour, large and small', () => {
  expect(PATTERNS.length).toBe(16)
  for (const color of COLORS) {
    for (const pattern of PATTERNS) {
      for (const source of [draw(pattern, color), draw(pattern, color, [168, 104])]) {
        expect(source.length < 60000).toBe(true)
        expect(/NaN|undefined|\[object/.test(source)).toBe(false)
      }
    }
  }
})

test('each font asks for its own size, and no two share one', () => {
  const sizes = FONTS.map(font => typeStyle(font.id).Text?.fontSize)
  expect(sizes).toEqual([15.1, 15.2, 15.3, 15.4, 15.5, 15.6, 15.7, 15.8, 15.9, 16])
  expect(typeStyle('app')).toEqual({})
})

test('typed looks change only what they name', () => {
  expect(readLook(FIRST_LOOK, 'crayon cherry')).toEqual({ ...FIRST_LOOK, pattern: 'crayon', color: 'cherry' })
  expect(readLook(FIRST_LOOK, 'Paper tape, Hanken Grotesk')).toEqual({ ...FIRST_LOOK, pattern: 'tape', font: 'hanken-grotesk' })
  expect(readLook(FIRST_LOOK, 'geist mono')?.font).toBe('geist-mono')
  expect(readLook(FIRST_LOOK, 'geist')?.font).toBe('geist')
  expect(readLook(FIRST_LOOK, 'garden')).toEqual({ ...FIRST_LOOK, hasGarden: false })
  expect(readLook(FIRST_LOOK, 'zebra')).toBe(undefined)
})

test('every name can be typed', () => {
  for (const [key, list] of [['color', COLORS], ['pattern', PATTERNS], ['font', FONTS]] as const) {
    for (const { id, name } of list) expect(readLook(FIRST_LOOK, name)).toEqual({ ...FIRST_LOOK, [key]: id })
  }
})

test('past chats: only the last reply of each turn is boxed', async ($, on) => {
  await setUp($, on, [
    row('user', 'hi'),
    row('assistant', 'Checking.'),
    row('assistant', '', tool),
    row('user', '', result),
    row('assistant', 'Done, first.'),
    row('user', 'more'),
    row('assistant', 'Done, second.'),
  ])
  expect(await isBoxed($, 'Checking.')).toBe(false)
  expect(await isBoxed($, 'Done, first.')).toBe(true)
  expect(await isBoxed($, 'Done, second.')).toBe(true)
})

test('a new reply is boxed only once its turn ends, on every surface', async ($, on) => {
  await setUp($, on)
  expect(await isBoxed($, 'All set.')).toBe(false)
  await $.turn.complete({ ...end, answer: 'Cut off.', isAborted: true, reason: 'aborted' })
  expect(await isBoxed($, 'Cut off.')).toBe(false)
  await $.turn.complete({ ...end, answer: 'From a helper.', agentId: 'a' })
  await $.turn.complete({ ...end, answer: 'All set.' })
  expect(await isBoxed($, 'From a helper.')).toBe(false)
  for (const surface of ['terminal', 'desktop', 'vscode', 'mobile']) {
    expect(await isBoxed($, 'All set.', surface)).toBe(true)
  }
})

test('a box comes as soon as the answer is written, before the turn ends, and counts once', async ($, on) => {
  let count = 0
  on('state.set', (_: unknown, e: any, next: any) => {
    if (e.key === 'chat') count = e.value.n
    return next(e)
  })
  await setUp($, on)
  steps = [
    { answer: 'Let me look.', ...tool, stopReason: 'tool_use' },
    { answer: 'Cut short.', stopReason: 'max_tokens' },
    { answer: 'All set.' },
    { answer: 'All set, and checked.' },
  ]
  await write($, 0)
  expect(await isBoxed($, 'Let me look.')).toBe(false)
  await write($, 1)
  expect(await isBoxed($, 'Cut short.')).toBe(false)
  await write($, 2, { agentId: 'a' })
  expect(await isBoxed($, 'All set.')).toBe(false)
  await write($, 2)
  expect(await isBoxed($, 'All set.')).toBe(true)
  expect(count).toBe(1)
  await $.turn.complete({ ...end, answer: 'All set.' })
  expect(count).toBe(1)
  // A check sent Claude back to work in the same turn: still one reply.
  await write($, 3)
  expect(await isBoxed($, 'All set, and checked.')).toBe(true)
  expect(count).toBe(1)
  // The same words in the next turn are a new reply.
  await write($, 3, { turnId: '2' })
  expect(count).toBe(2)
})

test('the picker changes the colour, box and garden at once, and saves them for this chat', async ($, on) => {
  const { themes, kept } = await setUp($, on, [row('user', 'hi'), row('assistant', 'One.')])
  const reply = await $.ui.mount({ ...message('One.'), surface: 'desktop' })
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  const before = (await reply.find({ type: 'Svg' }))?.props.source
  // The edge, what moves along it, and the drawings.
  expect((await reply.findAll({ type: 'Svg' })).length).toBe(3)

  await pane.press({ key: 'color-cherry' })
  expect(await pane.find({ key: 'pattern-crayon' })).toBe(undefined)
  await pane.press({ key: 'tab-box' })
  await pane.press({ key: 'pattern-crayon' })
  await pane.press({ key: 'garden' })

  expect((await reply.findAll({ type: 'Svg' })).length).toBe(2)
  expect((await reply.find({ type: 'Svg' }))?.props.source === before).toBe(false)
  expect(themes.at(-1).colors).toEqual(paletteTheme(COLORS[0]!).theme)
  // Without a box rule for replies the app hides the highlight of selected words behind the box.
  expect(themes.at(-1).style.AssistantMessage).toEqual({ padding: 0, paddingLeft: 4 })
  expect(kept.get('own:s1')).toEqual({ ...FIRST_LOOK, color: 'cherry', pattern: 'crayon', hasGarden: false })
  expect(kept.get('default')).toBe(undefined)
  expect(await pane.find({ type: 'Text', text: /✓ Crayon/ })).toBeDefined()
  await reply.unmount()
  await pane.unmount()
})

test('the words can be selected from edge to edge: their Box holds all the room and lies over every drawing', async ($, on) => {
  await setUp($, on, [row('user', 'hi'), row('assistant', 'One.')])
  const reply = await $.ui.mount({ ...message('One.'), surface: 'desktop' })
  const [outer, ...inside] = await reply.findAll({ type: 'Box' })
  const words: any = inside.at(-2) // the last Box is the empty one that lifts it
  for (const side of ['paddingX', 'paddingTop', 'paddingBottom', 'gap']) expect(outer!.props[side]).toBe(undefined)
  for (const layer of inside.slice(0, -2)) expect(layer.props.position).toBe('absolute')
  expect(words.props.position).toBe(undefined)
  expect(words.props.paddingX > 0 && words.props.paddingTop > 0).toBe(true)
  // Room for the row of drawings beneath the last line.
  expect(words.props.paddingBottom > words.props.paddingTop + 5).toBe(true)
  expect(JSON.stringify(words).includes('"Svg"')).toBe(false)
  await reply.unmount()
})

test('a chat keeps its own look, whatever new chats start with', async ($, on) => {
  const own = { ...FIRST_LOOK, color: 'sky', pattern: 'pixel' }
  const { kept, themes } = await setUp($, on, [], { kept: new Map<string, unknown>([['own:s1', own], ['default', { ...FIRST_LOOK, color: 'plum' }]]) })
  expect(kept.get('own:s1')).toEqual(own)
  expect(themes.at(-1).colors).toEqual(paletteTheme(COLORS.find(one => one.id === 'sky')!).theme)
})

test('a copied, rewound or compacted chat keeps its old boxes, its drawings and its look', async ($, on) => {
  const own = { ...FIRST_LOOK, color: 'sky', pattern: 'notebook' }
  // What the first copy of the chat keeps with the conversation.
  const held: any[] = []
  on('state.set', (_: unknown, e: any, next: any) => {
    if (e.key === 'chat') held.push(e)
    return next(e)
  })
  const { kept } = await setUp($, on, [row('user', 'hi'), row('assistant', 'One.')], { kept: new Map<string, unknown>([['own:s1', own]]) })
  steps = [{ answer: 'Two.' }]
  await write($, 0)
  const last = held.at(-1)
  expect(last.lasts).toBe('transcript')
  expect(last.value.ids.length).toBe(2)
  expect(last.value.n).toBe(2)
  expect(last.value.look).toEqual(own)
  expect(kept.get('own:s1')).toEqual(own)
})

test('a chat that comes back under a new id finds its old boxes and look with the conversation', async ($, on) => {
  const own = { ...FIRST_LOOK, color: 'sky', pattern: 'notebook' }
  // The engine brings the kept value back before the session starts.
  let isBack = true
  on('state.get', (_: unknown, e: any, next: any) => (e.key === 'chat' && isBack ? { value: { value: { ids: ['9-1f6l7u0'], n: 7, look: own }, version: 1 } } : next(e)))
  on('state.set', (_: unknown, e: any, next: any) => {
    if (e.key === 'chat') isBack = false
    return next(e)
  })
  const { kept } = await setUp($, on, [row('user', 'hi'), row('assistant', 'Now.')], { chat: 's2' })
  expect(await isBoxed($, 'Long ago.')).toBe(true)
  expect(await isBoxed($, 'Now.')).toBe(true)
  expect(kept.get('own:s2')).toEqual(own)
  const reply = await $.ui.mount({ ...message('Now.'), surface: 'desktop' })
  const pictures = await reply.findAll({ type: 'Svg' })
  expect(pictures.some(one => /^7 /.test(String(one.props.alt)))).toBe(true)
  await reply.unmount()
})

test('replies found by the tool are boxed again, though the chat no longer remembers them', async ($, on) => {
  // The id of "Long ago." as the tool writes it.
  await setUp($, on, [row('user', 'hi'), row('assistant', 'Now.')], { kept: new Map<string, unknown>([['past:s1', ['9-1f6l7u0']]]) })
  expect(await isBoxed($, 'Long ago.')).toBe(true)
  expect(await isBoxed($, 'Now.')).toBe(true)
  expect(await isBoxed($, 'Something else.')).toBe(false)
})

test('a chat with no look of its own wears the look of every chat', async ($, on) => {
  const start = { ...FIRST_LOOK, color: 'plum' }
  const { kept, themes } = await setUp($, on, [], { chat: 's2', kept: new Map<string, unknown>([['default', start]]) })
  expect(themes.at(-1).colors).toEqual(paletteTheme(COLORS.find(one => one.id === 'plum')!).theme)
  expect(kept.get('own:s2')).toBe(undefined)
})

test('fonts: nothing changes until they are added, then a press sets the size that picks one', async ($, on) => {
  const { themes, copies } = await setUp($, on)
  expect(themes.at(-1).style.Text).toBe(undefined)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await pane.press({ key: 'tab-font' })
  expect(await pane.find({ key: 'font-lexend' })).toBe(undefined)
  await pane.press({ key: 'add-fonts' })
  expect(copies).toEqual(['Regular', 'SemiBold', 'Bold'].map(weight => `/home/me/Library/Fonts/DressCode-${weight}.ttf`))
  expect(await pane.find({ type: 'Text', text: /type Dress Code/ })).toBeDefined()
  // The app may not know the font yet, so no chat asks for it.
  expect(await pane.find({ key: 'font-lexend' })).toBe(undefined)
  expect(themes.at(-1).style.Text).toBe(undefined)
  await pane.press({ key: 'use-fonts' })
  expect(themes.at(-1).style.Text.fontSize).toBe(15.1)
  await pane.press({ key: 'font-lexend' })
  expect(themes.at(-1).style.Text).toEqual({ fontFamily: ['code'], fontSize: 15.7, lineHeight: 24, letterSpacing: 0.1 })
  await pane.unmount()
})

test('/dress opens the picker, or takes a look in words', async ($, on) => {
  const { kept } = await setUp($, on)
  const run = (args: string) => ($ as any).command.run({ command: 'dress', args })
  expect((await run('')).text).toContain('beside the chat')
  expect((await run('neon grape')).text).toBe('This chat now wears Grape and Neon corners.')
  expect(kept.get('own:s1')).toEqual({ ...FIRST_LOOK, color: 'grape', pattern: 'neon' })
  expect((await run('all mint')).text).toBe('Every chat now wears Mint and Leafy edge.')
  expect(kept.get('default')).toEqual({ ...FIRST_LOOK, color: 'mint' })
  expect(kept.get('own:s1')).toBe(undefined)
  expect((await run('zebra')).text).toContain("don't know")
})

test('the garden sits on the newest reply only, and grows by one', async ($, on) => {
  await setUp($, on, [row('user', 'hi'), row('assistant', 'One.'), row('user', 'more'), row('assistant', 'Two.')])
  const alt = async (text: string) => {
    const ui = await $.ui.mount({ ...message(text), surface: 'desktop' })
    const svgs = await ui.findAll({ type: 'Svg' })
    await ui.unmount()
    // An older reply holds its still edge alone.
    expect(svgs.length === 1 || svgs.length === 3).toBe(true)
    return svgs[2]?.props.alt
  }
  expect(await alt('One.')).toBe(undefined)
  expect(await alt('Two.')).toContain('2 plants')
  await $.turn.complete({ ...end, turnId: '2', answer: 'Three.' })
  expect(await alt('Two.')).toBe(undefined)
  expect(await alt('Three.')).toContain('3 plants')
})

test('a restart keeps the size of the garden', async ($, on) => {
  await setUp($, on, [row('user', 'hi'), row('assistant', 'Left in view.')], { kept: new Map<string, unknown>([['size:s1', 40]]) })
  const ui = await $.ui.mount({ ...message('Left in view.'), surface: 'desktop' })
  expect((await ui.findAll({ type: 'Svg' }))[2]?.props.alt).toContain('40 plants')
  await ui.unmount()
  expect(garden(500).length < 60000).toBe(true)
})

test('every box has drawings of its own, in every colour, and only the newest one grows', () => {
  expect(new Set(PATTERNS.map(one => rowName(one.id))).size).toBe(PATTERNS.length)
  for (const one of PATTERNS) {
    for (const color of COLORS) {
      const svg = drawings(one.id, color, 500)
      expect(svg.length < 100000).toBe(true)
      expect(/NaN|undefined/.test(svg)).toBe(false)
    }
    if (one.id !== 'leafy') expect(drawings(one.id, COLORS[0]!, 9).split('class="g"').length).toBe(2)
  }
})

test('"Every chat" changes the look of all chats, and "This chat" only its own', async ($, on) => {
  const { kept, themes } = await setUp($, on)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  const colorsOf = (id: string) => paletteTheme(COLORS.find(one => one.id === id)!).theme

  await pane.press({ key: 'every-chat' })
  await pane.press({ key: 'color-sky' })
  expect(kept.get('default')).toEqual({ ...FIRST_LOOK, color: 'sky' })
  expect(kept.get('own:s1')).toBe(undefined)

  await pane.press({ key: 'this-chat' })
  expect(await pane.find({ key: 'rejoin' })).toBe(undefined)
  await pane.press({ key: 'color-rose' })
  expect(kept.get('default')).toEqual({ ...FIRST_LOOK, color: 'sky' })
  expect(kept.get('own:s1')).toEqual({ ...FIRST_LOOK, color: 'rose' })
  expect(themes.at(-1).colors).toEqual(colorsOf('rose'))

  await pane.press({ key: 'rejoin' })
  expect(kept.get('own:s1')).toBe(undefined)
  expect(themes.at(-1).colors).toEqual(colorsOf('sky'))
  await pane.unmount()
})

test("a font of the person's own comes first and is what chats start with, on that computer alone", async ($, on) => {
  const { themes } = await setUp($, on, [], { own: 'My Hand' })
  expect(themes.at(-1).style.Text.fontSize).toBe(14.9)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await pane.press({ key: 'tab-font' })
  expect((await pane.find({ key: 'font-own' }))?.props.label).toBe('✓ My Hand')
  await pane.unmount()
})

test('a button in the row under the message box opens the picker, and nothing sits above it', async ($, on) => {
  const { opened } = await setUp($, on)
  const row = await $.ui.mount({ plugin: 'dress-code', component: 'SessionMode', requestId: 'session-mode', surface: 'desktop', props: { modes: [] } } as any)
  await row.press({ key: 'change-look' })
  expect(opened).toEqual(['dress-code'])
  await row.unmount()
})

test('a change to every chat reaches the other open chats, but not one with its own look', async ($, on) => {
  const { kept, themes, clock } = await setUp($, on)
  const colorsOf = (id: string) => paletteTheme(COLORS.find(one => one.id === id)!).theme
  // Another chat saves this.
  kept.set('default', { ...FIRST_LOOK, color: 'teal' })
  await clock.advance(4100)
  expect(themes.at(-1).colors).toEqual(colorsOf('teal'))

  await ($ as any).command.run({ command: 'dress', args: 'rose' })
  kept.set('default', { ...FIRST_LOOK, color: 'navy' })
  await clock.advance(4100)
  expect(themes.at(-1).colors).toEqual(colorsOf('rose'))
})

test('picking another font replaces the own one, and it can be picked again', async ($, on) => {
  const { themes, kept } = await setUp($, on, [], { own: 'My Hand', kept: new Map<string, unknown>([['hasFonts', true]]) })
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await pane.press({ key: 'tab-font' })
  expect((await pane.findAll({ type: 'Button' })).filter((one: any) => String(one.props.key ?? one.key).startsWith('font-')).length).toBe(12)
  await pane.press({ key: 'font-lexend' })
  expect(themes.at(-1).style.Text.fontSize).toBe(15.7)
  await pane.press({ key: 'font-own' })
  expect(themes.at(-1).style.Text.fontSize).toBe(14.9)
  expect((kept.get('own:s1') as any).font).toBe('own')
  await pane.unmount()
})

test('every box frames the messages you send, and the app accepts each frame', async ($, on) => {
  const { themes } = await setUp($, on)
  for (const { id } of PATTERNS) {
    await ($ as any).command.run({ command: 'dress', args: id })
    // A refused style falls back to colours alone.
    expect(themes.at(-1).style?.UserMessage.backgroundColor).toBe('bg-user-message')
    expect(id === 'plain' || themes.at(-1).style.UserMessage.fill.vector.paths.length > 1).toBe(true)
  }
})

test('by night the open chat in the sidebar takes the colour of the look, brighter than the rest', () => {
  for (const color of COLORS.filter(one => one.id !== 'ink')) {
    const { inputs } = paletteTheme(color).theme
    // The app lays 15% of its lightest grey over the sidebar for the open chat. A real grey has equal parts.
    const parts = [1, 3, 5].map(i => parseInt(inputs.dark!['gray-0']!.slice(i, i + 2), 16))
    expect(Math.max(...parts) - Math.min(...parts) > 40).toBe(true)
    expect(Math.max(...parts) > 200).toBe(true)
  }
})

test('every box moves on the newest reply, and stops when asked or for reduced motion', async ($, on) => {
  for (const { id } of PATTERNS) {
    const svg = drawings(id, COLORS[0]!, 9)
    expect(svg.split('class="m"').length).toBe(10)
    expect(svg.includes('@media (prefers-reduced-motion:reduce){.m{animation:none}}')).toBe(true)
    expect(drawings(id, COLORS[0]!, 9, true).includes('class="m"')).toBe(false)
    const layer = rim(id, COLORS[0]!)
    expect(layer.includes('infinite') && layer.includes('@media (prefers-reduced-motion:reduce){.a{display:none}.live{animation:none!important}}')).toBe(true)
    // What moves is in one layer or the other, never both and never neither.
    const pattern = PATTERNS.find(one => one.id === id)!
    const still = draw(pattern, COLORS[0]!)
    expect(still.includes('class="live')).toBe(id !== 'plain')
    expect(layer.includes('class="live')).toBe(id !== 'plain')
    expect(draw(pattern, COLORS[0]!, undefined, true).includes('class="live')).toBe(false)
    expect(/NaN|undefined|\[object/.test(layer)).toBe(false)
    expect(layer.length < 60000).toBe(true)
  }
  const { kept } = await setUp($, on, [row('user', 'hi'), row('assistant', 'One.')])
  const reply = await $.ui.mount({ ...message('One.'), surface: 'desktop' })
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await pane.press({ key: 'tab-box' })
  await pane.press({ key: 'motion' })
  expect((kept.get('own:s1') as any).isStill).toBe(true)
  expect((await reply.findAll({ type: 'Svg' })).length).toBe(2)
  await pane.press({ key: 'motion' })
  expect((kept.get('own:s1') as any).isStill).toBe(false)
  await pane.unmount()
  await reply.unmount()
})

test('a chat gets its boxes and colours even when the saved looks cannot be read or written', async ($, on) => {
  const { themes } = await setUp($, on, [row('user', 'hi'), row('assistant', 'Done.')], { isLocked: true })
  expect(await isBoxed($, 'Done.')).toBe(true)
  expect(themes.length > 0).toBe(true)
  steps = [{ answer: 'And again.' }]
  await write($, 0)
  expect(await isBoxed($, 'And again.')).toBe(true)
  await ($ as any).command.run({ command: 'dress', args: 'crayon cherry' })
  expect(themes.at(-1).colors).toEqual(paletteTheme(COLORS[0]!).theme)
})

test('a reload brings the count of drawings back up when the chat has more replies than it knew', async ($, on) => {
  let count = 0
  on('state.set', (_: unknown, e: any, next: any) => {
    if (e.key === 'latest') count = e.value.n
    return next(e)
  })
  const kept = new Map<string, unknown>()
  await setUp($, on, [row('user', 'hi'), row('assistant', 'Now.')], { kept })
  expect(count).toBe(1)
  kept.set('past:s1', ['9-1f6l7u0', '9-1f6l7u1'])
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(count).toBe(3)
})

test('an app that refuses the colours and the command still boxes replies and opens the picker', async ($, on) => {
  const { opened } = await setUp($, on, [row('user', 'hi'), row('assistant', 'Done.')], { isRefused: true })
  expect(await isBoxed($, 'Done.')).toBe(true)
  await ($ as any).command.run({ command: 'dress', args: '' })
  expect(opened).toEqual(['dress-code'])
})
