// Turns the mod's own drawings into plain scripts, then packs the page into one file that opens anywhere: all-looks.html
// Run: node preview/bundle.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
const here = f => new URL(f, import.meta.url)
const code = ['colors', 'patterns', 'motion', 'plants', 'rows', 'rim', 'sent'].map(name => {
  const source = stripTypeScriptTypes(readFileSync(here(`../mod/hooks/${name}.ts`), 'utf8')).replace(/^import .*$/gm, '')
  const names = [...source.matchAll(/^export const (\w+)/gm)].map(hit => hit[1]).join(',')
  return `const {${names}}=(()=>{\n${source.replace(/^export /gm, '')}\nreturn {${names}}})()\n`
}).join('')
writeFileSync(here('mod.js'), `${code}export { COLORS, PATTERNS, cardOf, draw, rim, row, rowName, rowWidth, sent }\n`)
writeFileSync(here('all-looks.html'), readFileSync(here('index.html'), 'utf8').replace(/import .* from '\.\/mod\.js'\n/, () => code))
