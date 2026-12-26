// tools/web-styles.mjs GAME OUT: puts the drawn looks that a game names into OUT/styles: each library/styles/NAME.style the shader it names and what that takes in. `tools/build-web.sh` calls it
// for a page, `tools/pack-assets.sh` for a native game. A game names one by `style art=NAME` in a scene, by `style: "NAME … + NAME …"`, or by a text that begins with the name in code that
// calls `draw_as`. Its own files in assets/styles stay.
import { readdirSync, readFileSync, mkdirSync, copyFileSync, existsSync, statSync } from 'node:fs'
const LIB = 'library/styles'
const files = d => existsSync(d) ? readdirSync(d, { recursive: true }).map(f => `${d}/${f}`).filter(f => statSync(f).isFile()) : []
/** The names of `all` that these texts of a game ask for. */
export function named(texts, all) {
  const each = words => words.split('+').map(w => w.trim().split(' ')[0]), out = new Set(), calls = texts.some(t => /\.draw_as\s*\(/.test(t)), take = n => { if (all.includes(n)) out.add(n) }
  for (const t of texts) {
    for (const m of t.matchAll(/\bstyle\s+art="?([a-z][a-z0-9-]*)|\bstyle:\s*"([^"]*)"/g)) for (const n of m[1] ? [m[1]] : each(m[2])) take(n)
    if (calls) for (const m of t.matchAll(/"([ +]*[a-z][a-z0-9-]*(?: [^"]*)?)"/g)) for (const n of each(m[1])) take(n)
  }
  return [...out].sort()
}
/** These files and all that they name: a style its shader, a shader what it takes in by a line `//@with FILE`. `read` gives a file's text. */
export function wanted(files, read) {
  const out = [...new Set(files)]
  for (const f of out) for (const m of read(f).matchAll(/^(?:game|camera)\b.*\bshader=([a-z0-9-]+)|^\/\/@with +(\S+)/gm)) { const n = m[1] ? `${m[1]}.wgsl` : m[2]; if (!out.includes(n)) out.push(n) }
  return out
}
if (import.meta.url.endsWith(process.argv[1]?.split('/').pop())) {
  const [game, out] = process.argv.slice(2), all = readdirSync(LIB).filter(f => f.endsWith('.style')).map(f => f.slice(0, -6))
  // Only what a running game can wear, so that a word like `real` brings nothing.
  const plays = all.filter(n => /^(game|camera)\b/m.test(readFileSync(`${LIB}/${n}.style`, 'utf8')))
  const texts = files(`games/${game}`).filter(f => /\.(blood|scene|txt)$/.test(f) && statSync(f).size < 4e6).map(f => readFileSync(f, 'utf8').replace(/(^|\s)\/\/.*$/gm, ''))
  const own = `games/${game}/assets/styles`, mine = existsSync(own) ? readdirSync(own) : [], list = named(texts, plays).filter(n => !mine.includes(`${n}.style`))
  const all_ = wanted([...list.map(n => `${n}.style`), ...mine], f => mine.includes(f) ? readFileSync(`${own}/${f}`, 'utf8') : existsSync(`${LIB}/${f}`) ? readFileSync(`${LIB}/${f}`, 'utf8') : '').filter(f => !mine.includes(f) && existsSync(`${LIB}/${f}`))
  if (all_.length) { mkdirSync(`${out}/styles`, { recursive: true }); for (const f of all_) copyFileSync(`${LIB}/${f}`, `${out}/styles/${f}`); console.log(`art styles: ${all_.join(' ')}`) }
}
