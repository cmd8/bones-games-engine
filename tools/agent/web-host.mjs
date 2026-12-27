// Holds one web build in headless Chromium and offers the same private socket as a native game (see link.mjs).
// Started by link.mjs only: settings come in BONES_WEB, the socket in BONES_LINK, the secret in BONES_LINK_TOKEN.
import { createServer as http } from 'node:http'
import { createServer } from 'node:net'
import { timingSafeEqual } from 'node:crypto'
import { readFileSync, realpathSync } from 'node:fs'
import { join, extname, sep } from 'node:path'
import { launch, shoot, ISOLATED } from '../browser.mjs'
import { started, reached, unheard, PATIENCE } from './web-start.mjs'

const { dir, set, size, script } = JSON.parse(process.env.BONES_WEB), token = Buffer.from(process.env.BONES_LINK_TOKEN), [width, height] = size.split('x').map(Number), root = realpathSync(dir)
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.wasm': 'application/wasm' }
const srv = http((q, r) => {
  try {
    if (q.headers.host !== `127.0.0.1:${srv.address().port}`) throw 0
    const p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p === '/bones-script') { r.end(readFileSync(script)); return }
    const f = realpathSync(join(root, p === '/' ? 'index.html' : p)); if (!f.startsWith(root + sep)) throw 0
    const b = readFileSync(f); for (const k in ISOLATED) r.setHeader(k, ISOLATED[k]); r.setHeader('content-type', mime[extname(f)] || 'application/octet-stream'); r.end(b)
  } catch { r.statusCode = 404; r.end() }
}).listen(0, '127.0.0.1')
await new Promise(r => srv.once('listening', r))
// GPU=webgl2 plays as in a browser without WebGPU: GPU=webgl2 tools/bones playtest NAME --web. (link.mjs hands on no BONES_ settings.)
const old = process.env.GPU === 'webgl2', browser = await launch(old)
let errors = 0; const quit = async () => { await browser.close().catch(() => {}); process.exit(0) }
// Nobody asked anything for 15 minutes: whoever started this is gone.
let idle = setTimeout(quit, 900000); const awake = () => { clearTimeout(idle); idle = setTimeout(quit, 900000) }
process.on('SIGTERM', quit); browser.on('disconnected', () => process.exit(1))
const page = await browser.newPage({ viewport: { width, height } })
page.on('console', m => { if (/^Failed to load resource\b.*\b404\b/.test(m.text())) return; if (m.type() === 'error') errors++; console.log(m.text()) }); page.on('pageerror', e => { errors++; console.log('page error: ' + e.message) })
// A picture waits until the shaders and pipelines that are on their way are made, for else it shows what stands in for them. Not for ever: a game may ask for new ones all the time.
const made = () => page.waitForFunction(() => !window.bones.busy(), null, { timeout: 60000 }).catch(() => console.log('page error: after 60 s shaders are still being made: this picture may show what stands in for them'))
// One client at a time, like a native game; the others wait their turn. Requests get numbers of our own, because every client
// counts from 1 and may leave before its answer comes.
let client = null, serial = 0; const queue = [], asked = new Map()
const answer = (n, body) => { const a = asked.get(n); asked.delete(n); if (a && !a.c.destroyed) a.c.write(`{"id":${a.id},${body}\n`) }, say = (n, o) => answer(n, JSON.stringify(o).slice(1))
// A game that draws and never answers has not opened its link: whoever asks is told so, for else a request waits ten minutes.
let heard = false, deaf = '', listening; const listen = () => unheard(() => page.evaluate(() => window.bones.frames), () => heard).then(why => { deaf = why; if (why) for (const n of [...asked.keys()]) say(n, { ok: false, error: why }) }, () => {})
await page.exposeFunction('bonesReply', async line => { heard = true; const m = /^\{"id":(\d+),/.exec(line); if (!m) return; const file = asked.get(+m[1])?.file; if (file && line.includes('"ok":true')) { await made(); await shoot(page, file) } answer(+m[1], line.slice(m[0].length)) })
const query = new URLSearchParams(set); query.delete('BONES_SIZE'); if (old) query.set('gpu', 'webgl2'); if (script) query.set('BONES_SCRIPT', 'bones-script')
await page.goto(`http://127.0.0.1:${srv.address().port}/?${query}`, { waitUntil: 'commit', timeout: PATIENCE })
const failed = await started(page); if (failed) { console.log('page error: ' + failed); await Promise.race([browser.close().catch(() => {}), new Promise(r => setTimeout(r, 3000))]); process.exit(1) }
if (old && !await page.evaluate(() => !!window.bones.device.webgl)) { console.log('page error: GPU=webgl2 was asked for, but the page draws with WebGPU'); await browser.close(); process.exit(1) }
if (old) console.log('drawn with WebGL2')
const linked = await page.evaluate(() => { const l = window.bones.link; if (!l) return false; l.send = t => { l.fast = false; window.bonesReply(t) }; return true })

/// DOM names of the key codes games know (USB usages).
const DOM = { 40: 'Enter', 41: 'Escape', 42: 'Backspace', 43: 'Tab', 44: 'Space', 45: 'Minus', 46: 'Equal', 54: 'Comma', 55: 'Period', 56: 'Slash', 79: 'ArrowRight', 80: 'ArrowLeft', 81: 'ArrowDown', 82: 'ArrowUp', 224: 'ControlLeft', 225: 'ShiftLeft', 226: 'AltLeft', 229: 'ShiftRight' }
const dom = k => DOM[k] ?? (k >= 4 && k < 30 ? 'Key' + String.fromCharCode(61 + k) : k >= 30 && k < 40 ? 'Digit' + (k - 29) % 10 : k >= 58 && k < 70 ? 'F' + (k - 57) : null)
// Requests the page itself does not know: `frames N` waits for that picture or the last one of a game that ends by itself, `picture FILE` films a game without a link, `key down|up CODE`
// presses a key on the page's real keyboard. The game stands still from there to its next request, so that the key falls into that step.
async function own(verb, arg) {
  if (verb === 'frames') { await page.waitForFunction(reached, [+arg, !!set.BONES_FRAMES], { timeout: 120000 }); return { ok: true, frames: await page.evaluate(() => window.bones.frames), gpuErrors: await page.evaluate(() => window.bones.errors()), errors } }
  if (verb === 'key') { const [way, code] = arg.split(' '), k = dom(+code); if (!k) throw Error(`no key has code ${code}`); await page.evaluate(() => { window.bones.link.hold = true }); await page.keyboard[way](k); return { ok: true } }
  // What has just been answered is drawn with two frames later.
  await made(); await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); await made(); await shoot(page, arg); return { ok: true, w: width, h: height }
}
async function request(c, line) {
  const [, id, verb, arg] = /^(\d+) (\S+) ?(.*)$/.exec(line) || []; if (!id) return; const n = ++serial, no = e => say(n, { ok: false, error: e.message }); asked.set(n, { c, id, file: verb === 'shot' ? arg : '' })
  if (verb === 'frames' || verb === 'picture' || (verb === 'key' && linked)) own(verb, arg).then(o => say(n, o), no)
  else if (!linked) no({ message: await page.evaluate(() => window.bones.noLink) || 'this game has no link' })
  else if (deaf) no({ message: deaf })
  else { if (!heard) listening ??= listen(); if (verb === 'shot') await made(); await page.evaluate(l => { const k = window.bones.link; k.in.push(l); k.hold = false; if (/^\d+ step \d+ none/.test(l)) k.fast = true }, `${n} ${verb} ${arg}`).catch(no) }
}
createServer(c => {
  let buf = '', in_ = false; c.setEncoding('utf8'); c.on('error', () => {})
  const lines = () => { let i; while ((i = buf.indexOf('\n')) >= 0 && (!in_ || client === c)) { const line = buf.slice(0, i); buf = buf.slice(i + 1); if (in_) request(c, line); else { const t = Buffer.from(line); if (t.length !== token.length || !timingSafeEqual(t, token)) return c.destroy(); in_ = true; if (client) queue.push(turn); else client = c } } }
  const turn = () => { if (c.destroyed) return false; client = c; lines(); return true }
  c.on('close', () => { if (client !== c) return; client = null; while (queue.length && !queue.shift()()); })
  c.on('data', d => { awake(); buf += d; if (buf.length > 1 << 20) return c.destroy(); lines() })
}).listen(process.env.BONES_LINK)
