// Small instruments for the moving block examples: pop, clap, tune, drums and piano, made on the spot.
import { speak, quiet } from '../speech/speech.js'
let ctx = null, out = null, later = []
export function listen() { ctx ??= new (window.AudioContext ?? window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); if (!out) { out = ctx.createGain(); out.gain.value = 0.6; out.connect(ctx.destination) } }
export function silence() { quiet(); later.forEach(clearTimeout); later = []; if (out) { const old = out; old.gain.setTargetAtTime(0, ctx.currentTime, 0.02); out = ctx.createGain(); out.gain.value = 0.6; out.connect(ctx.destination) } }
function ring(hz, secs, { type = 'triangle', loud = 0.5, to = hz, at = 0 } = {}) {
  const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain()
  o.type = type; o.frequency.setValueAtTime(hz, t); if (to !== hz) o.frequency.exponentialRampToValueAtTime(to, t + secs)
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(loud, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + secs)
  o.connect(g).connect(out); o.start(t); o.stop(t + secs + 0.02)
}
let hiss = null
function noise(secs, loud, hz, at = 0) {
  if (!hiss) { hiss = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1 }
  const t = ctx.currentTime + at, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = hiss; f.type = 'bandpass'; f.frequency.value = hz; f.Q.value = 0.8
  g.gain.setValueAtTime(loud, t); g.gain.exponentialRampToValueAtTime(0.0001, t + secs); s.connect(f).connect(g).connect(out); s.start(t, Math.random() * 0.5); s.stop(t + secs)
}
const hz = (n) => 440 * 2 ** ((n - 69) / 12)
// volume 0..100, pitch like the Scratch sound effect (10 = one half step)
export function play(name, volume = 100, pitch = 0) {
  const v = Math.max(0, Math.min(100, volume)) / 100, up = 2 ** ((pitch || 0) / 120); if (!v) return
  if (name === 'cheer') { for (let i = 0; i < 26; i++) noise(0.05, 0.5 * v, 1100 + Math.random() * 900, i * 0.036 + Math.random() * 0.02); return }
  if (name === 'music') { [60, 64, 67, 72, 67, 64, 60, 64, 67, 72].forEach((n, i) => ring(hz(n) * up, 0.3, { loud: 0.4 * v, at: i * 0.16 })); return }
  ring(520 * up, 0.13, { type: 'sine', loud: 0.8 * v, to: 1100 * up })
}
export const drum = (n, volume = 100) => { const v = volume / 100 * 0.9; if (!v) return; if (Math.round(n) % 2) { ring(170, 0.16, { type: 'triangle', loud: 0.5 * v, to: 90 }); noise(0.16, 0.9 * v, 1900) } else ring(150, 0.28, { type: 'sine', loud: v, to: 45 }) }
export const note = (n, secs, volume = 100) => { const v = volume / 100; if (!v) return; ring(hz(n), secs + 0.25, { loud: 0.55 * v }); ring(hz(n) * 2, secs * 0.7, { type: 'sine', loud: 0.14 * v }) }
export { speak }
