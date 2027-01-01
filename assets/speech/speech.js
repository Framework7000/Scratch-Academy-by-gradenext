// The academy's own speaking voice (SVOX Pico, American English, Apache 2.0).
// It runs inside the page: no outside service, no voices of the device needed.
import engine from './engine.js'
const here = new URL('./', import.meta.url).href
let ready = null, ctx = null
const on = new Set() // everything that is sounding now

async function start() {
  const [data, M] = await Promise.all([fetch(here + 'voice.json').then((r) => { if (!r.ok) throw new Error('voice ' + r.status); return r.json() }), engine({ locateFile: () => here + 'engine.wasm', print() {}, printErr() {} })])
  const put = (s) => { const b = typeof s === 'string' ? new TextEncoder().encode(s + '\0') : s, p = M._malloc(b.length); M.HEAPU8.set(b, p); return p }
  const ok = (r, what) => { if (r !== 0) throw new Error(`speech ${what} ${r}`) }
  const box = M._malloc(16), at = (p) => M.HEAP32[p >> 2], size = 2500000, mem = M._malloc(size)
  ok(M._pico_initialize(mem, size, box), 'start'); const sys = at(box)
  const name = put('American'), made = []
  ok(M._pico_createVoiceDefinition(sys, name), 'voice')
  for (const k of ['ta', 'sg']) {
    M.FS.writeFile('/' + k + '.bin', Uint8Array.from(atob(data[k]), (c) => c.charCodeAt(0)))
    ok(M._pico_loadResource(sys, put('/' + k + '.bin'), box), k); const res = at(box), id = M._malloc(64)
    ok(M._pico_getResourceName(sys, res, id), k); ok(M._pico_addResourceToVoiceDefinition(sys, name, id), k); made.push(id)
  }
  ok(M._pico_newEngine(sys, name, box), 'engine'); const eng = at(box), out = M._malloc(1024)
  return (text, pitch, speed) => {
    const clean = text.replace(/[<>&]/g, ' '), b = new TextEncoder().encode(`<volume level='65'><pitch level='${pitch}'><speed level='${speed}'>${clean}</speed></pitch></volume>\0`), p = M._malloc(b.length), parts = []
    M.HEAPU8.set(b, p); let from = 0, n = 0
    while (from < b.length) {
      ok(M._pico_putTextUtf8(eng, p + from, b.length - from, box), 'text'); from += M.HEAPU16[box >> 1] & 0xffff
      for (let s = 201; s === 201;) { s = M._pico_getData(eng, out, 128, box, box + 8); const got = M.HEAPU16[box >> 1]; if (got) { parts.push(new Int16Array(M.HEAPU8.slice(out, out + got).buffer)); n += got >> 1 } }
    }
    M._free(p)
    const all = new Float32Array(n); let i = 0
    for (const x of parts) for (const v of x) all[i++] = v / 32768
    let a = 0, z = n; while (a < z && Math.abs(all[a]) < 0.004) a++; while (z > a && Math.abs(all[z - 1]) < 0.004) z-- // no long silence around the words
    return all.subarray(Math.max(0, a - 400), Math.min(n, z + 800))
  }
}
export const wake = () => (ready ??= start().catch((e) => { ready = null; throw e }))
const kept = new Map()
export async function sound(text, { pitch = 100, speed = 100 } = {}) { // the samples, 16000 a second
  const key = `${pitch} ${speed} ${text}`; if (!kept.has(key)) { const make = await wake(); if (kept.size > 60) kept.clear(); kept.set(key, make(text, pitch, speed)) }
  return kept.get(key)
}
// Says the text and resolves when it is finished. rate also changes how high it sounds, like in Scratch.
export async function speak(text, { pitch, speed, rate = 1, volume = 1, context } = {}) {
  const c = context ?? (ctx ??= new (window.AudioContext ?? window.webkitAudioContext)())
  if (c.state === 'suspended') c.resume()
  const s = await sound(String(text), { pitch, speed }); if (!s.length) return
  const b = c.createBuffer(1, s.length, 16000); b.copyToChannel(s, 0)
  const src = c.createBufferSource(), g = c.createGain(); src.buffer = b; src.playbackRate.value = rate; g.gain.value = volume; src.connect(g).connect(c.destination)
  await new Promise((done) => { const end = () => { clearTimeout(t); on.delete(src); done() }, t = setTimeout(end, (b.duration / rate) * 1000 + 600); src.onended = end; on.add(src); src.start() })
}
export const quiet = () => { for (const s of on) try { s.stop() } catch { /* over */ } }
