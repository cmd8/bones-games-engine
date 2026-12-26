// tools/web-styles.mjs GAME OUT: puts the drawn looks that a game names into OUT/styles: each library/styles/NAME.style and the shader it names. `tools/build-web.sh` calls it
// for a page, `tools/pack-assets.sh` for a native game. A game names one by `style art=NAME` in a scene, by `style: "NAME …"`, or by a text that begins with the name in code that
// calls `draw_as`. Its own files in assets/styles stay.
import { readdirSync, readFileSync, mkdirSync, copyFileSync, existsSync, statSync } from 'node:fs'
const LIB = 'library/styles'
const files = d => existsSync(d) ? readdirSync(d, { recursive: true }).map(f => `${d}/${f}`).filter(f => statSync(f).isFile()) : []
/** The names of `all` that these texts of a game ask for. */
export function named(texts, all) {
  const out = new Set(), calls = texts.some(t => /\.draw_as\s*\(/.test(t)), take = n => { if (all.includes(n)) out.add(n) }
  for (const t of texts) {
    for (const m of t.matchAll(/\bstyle\s+art="?([a-z][a-z0-9-]*)|\bstyle:\s*"([a-z][a-z0-9-]*)/g)) take(m[1] ?? m[2])
    if (calls) for (const m of t.matchAll(/"([a-z][a-z0-9-]*)[ "]/g)) take(m[1])
  }
  return [...out].sort()
}
if (import.meta.url.endsWith(process.argv[1]?.split('/').pop())) {
  const [game, out] = process.argv.slice(2), all = readdirSync(LIB).filter(f => f.endsWith('.style')).map(f => f.slice(0, -6))
  // Only what a running game can wear, so that a word like `real` brings nothing.
  const plays = all.filter(n => /^game\b/m.test(readFileSync(`${LIB}/${n}.style`, 'utf8')))
  const texts = files(`games/${game}`).filter(f => /\.(blood|scene|txt)$/.test(f) && statSync(f).size < 4e6).map(f => readFileSync(f, 'utf8').replace(/(^|\s)\/\/.*$/gm, ''))
  const list = named(texts, plays).filter(n => !existsSync(`games/${game}/assets/styles/${n}.style`))
  if (list.length) { mkdirSync(`${out}/styles`, { recursive: true })
    for (const n of list) { copyFileSync(`${LIB}/${n}.style`, `${out}/styles/${n}.style`); const s = /^game\b.*\bshader=([a-z0-9-]+)/m.exec(readFileSync(`${LIB}/${n}.style`, 'utf8'))?.[1]; if (s) copyFileSync(`${LIB}/${s}.wgsl`, `${out}/styles/${s}.wgsl`) }
    console.log(`art styles: ${list.join(' ')}`) }
}
