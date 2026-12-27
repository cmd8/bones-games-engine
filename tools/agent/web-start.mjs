// Waits for a game in a browser to start. Used by web-host.mjs; apart from it, so that it can be tested without a browser.
import { availableParallelism, loadavg } from 'node:os'

/// How long a page may take, in ms. A big game on a full machine needs more than one minute.
export const PATIENCE = 240000
/// Resolves to '' once the game runs, or to why it will not: at once when the page reports an error or dies, else after `limit` ms.
export async function started(page, limit = PATIENCE, every = 100) {
  let over = false, timer; const ends = [
    new Promise(ok => { page.once('pageerror', e => ok(e.message)); page.once('crash', () => ok('the page has died. It may have run out of memory: close other programs and try again')); page.once('close', () => ok('the page was closed')) }),
    new Promise(ok => { timer = setTimeout(() => ok(`the game has not started within ${Math.round(limit / 1000)} s (load ${loadavg()[0].toFixed(0)} on ${availableParallelism()} cores). ${loadavg()[0] > availableParallelism() ? 'The machine is busy: wait until other work is done, then try again' : 'The machine is not busy, so look for something endless in init'}`), limit) }),
    (async () => { while (!over) { const s = await page.evaluate(() => window.bones ? { up: true } : { said: document.getElementById('m')?.textContent }); if (s.up) return ''; if (s.said) return s.said; await new Promise(ok => setTimeout(ok, every)) } })().catch(e => new Promise(ok => setTimeout(ok, 200, `the page is gone: ${e.message}`)))   // its own last word, if there is one, comes first
  ]
  try { return await Promise.race(ends) } finally { over = true; clearTimeout(timer) }
}

/// Resolves to '' as soon as the game has answered a tool, or to why it never will: it goes on drawing and reads nothing. `frames` gives the pictures so far; a game that stands still may be loading.
export async function unheard(frames, heard, wait = 10000, every = 250) {
  for (let from = await frames(), t0 = Date.now(); ;) {
    if (heard()) return ''; await new Promise(ok => setTimeout(ok, every)); if (Date.now() - t0 < wait) continue
    const now = await frames(); if (heard()) return ''
    if (now - from >= 30) return `this game draws, but nothing in it has read what tools ask for ${Math.round(wait / 1000)} s: does it reach Kit.open or Agent.open, and then k.begin or agent.begin in every frame?`
    from = now; t0 = Date.now()
  }
}

/** Runs in the page: whether picture `n` is there, or the last one of a game that BONES_FRAMES has ended. The page counts pictures that were shown, and a game's first frames run ahead of
 * its picture, so such a game may stand still for good some fifteen short of its number. It has ended when no picture came for eight times the longest wait between two, 0.7 s at least. */
export const reached = ([n, ends]) => { const b = window.bones, now = performance.now(), w = b.waited ??= { frames: -1, at: now, longest: 0 }
  if (b.frames >= n) return true; if (b.busy()) { w.at = now; return false }
  if (b.frames !== w.frames) { if (w.frames > 0) w.longest = Math.max(w.longest, now - w.at); w.frames = b.frames; w.at = now; return false }
  return ends && b.frames > 0 && now - w.at > Math.max(700, 8 * w.longest) }
