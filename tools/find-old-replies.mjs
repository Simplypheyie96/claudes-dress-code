// Boxes replies the plugin can no longer see: those from before a chat's last compaction, in chats that ran on a version
// older than 0.5.4. Run it once, then send /reload-plugins in the chat. Only a short fingerprint of each reply is kept.
//   node tools/find-old-replies.mjs [days back, 30 if left out]
import { createReadStream, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, join } from 'node:path'
import { createInterface } from 'node:readline'

const claude = process.env.CLAUDE_CONFIG_DIR ?? join(homedir(), '.claude')
const since = Date.now() - Number(process.argv[2] ?? 30) * 864e5
const list = folder => readdirSync(folder, { withFileTypes: true })
const files = list(join(claude, 'projects')).filter(one => one.isDirectory())
  .flatMap(({ name }) => list(join(claude, 'projects', name)).filter(one => one.name.endsWith('.jsonl')).map(one => join(claude, 'projects', name, one.name)))
  .filter(file => statSync(file).mtimeMs > since)

// The same as idOf in mod/hooks/register.tsx.
const idOf = text => {
  const words = text.trim()
  let hash = 5381
  for (let i = 0; i < words.length; i++) hash = ((hash * 33) ^ words.charCodeAt(i)) >>> 0
  return `${words.length}-${hash.toString(36)}`
}

const read = async file => {
  const uuids = new Map(), finals = []
  let last = '', start, isCompacted = false
  const land = () => { if (last) finals.push(idOf(last)); last = '' }
  for await (const line of createInterface({ input: createReadStream(file), crlfDelay: Infinity })) {
    if (!line.includes('"uuid"')) continue
    let one
    try { one = JSON.parse(line) } catch { continue }
    if (one.isSidechain) continue
    if (one.subtype === 'compact_boundary') {
      isCompacted = true
      // A rewound or copied chat starts at a compaction whose earlier rows are in the chat it was made from.
      if (!uuids.has(one.logicalParentUuid)) start ??= one.uuid
    }
    const content = one.message?.content
    if (one.type === 'assistant' && Array.isArray(content)) {
      if (content.some(part => part.type === 'tool_use')) last = ''
      else last = content.filter(part => part.type === 'text').map(part => part.text).join('').trim() || last
    } else if (one.type === 'user') {
      if (Array.isArray(content) && content.some(part => part.type === 'tool_result')) last = ''
      else land()
    }
    if (!uuids.has(one.uuid)) uuids.set(one.uuid, finals.length + (last ? 1 : 0))
  }
  land()
  return { uuids, finals, start, isCompacted }
}

const chats = new Map()
for (const file of files) chats.set(basename(file, '.jsonl'), await read(file))

const whole = (chat, seen = new Set()) => {
  if (!chat.start || seen.has(chat)) return chat.finals
  seen.add(chat)
  const from = [...chats.values()].find(one => one !== chat && one.start !== chat.start && one.uuids.has(chat.start))
  if (!from) return chat.finals
  const before = whole(from, seen), later = from.finals.length - from.uuids.get(chat.start)
  return [...before.slice(0, before.length - later), ...chat.finals]
}
const found = Object.fromEntries([...chats].filter(([, one]) => one.isCompacted).map(([id, one]) => [id, [...new Set(whole(one))].slice(-300)]))

const folder = join(claude, 'plugins', 'store')
for (const name of readdirSync(folder).filter(one => /^dress-code_dress-code-.*\.json$/.test(one))) {
  const store = JSON.parse(readFileSync(join(folder, name), 'utf8'))
  for (const [id, ids] of Object.entries(found)) if (ids.length) store[`past:${id}`] = ids
  writeFileSync(join(folder, `${name}.new`), JSON.stringify(store, null, 2), { mode: 0o600 })
  renameSync(join(folder, `${name}.new`), join(folder, name))
}
console.log(`${files.length} chats read, old replies found in ${Object.values(found).filter(ids => ids.length).length}.`)
