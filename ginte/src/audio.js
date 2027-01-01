// Audio engine: stems with bar-accurate switching, layered sample SFX with variation, voices, ducking, reverb.
import { clamp, lerp } from './rng.js';

const now = () => performance.now() / 1000;
export class Audio {
  constructor(base) { this.base = base; this.ready = false; this.vol = { music: .8, sfx: .9, voice: .9 }; this.buf = {}; this.loops = {}; this.bags = {}; this.lastPlay = {}; this.song = null; this.state = 'off'; this.live = new Set(); this.fevFx = []; this.combo = 0; this.inten = 0; this.log = null; }
  // ---- graph -------------------------------------------------------------
  get running() { return !!this.ready && this.ctx?.state === 'running'; }
  now(d = 0) { return (this.ctx?.currentTime || 0) + d; }
  hasSong(n) { const m = this.meta?.music?.[n]; return !!m && m.files.every((f) => this.buf[f] && this.buf[f].org !== undefined); }
  beatLen(n = this.song) { const m = this.meta?.music?.[n]; return m ? 60 / m.bpm : .4; }
  muffle(on) { if (!this.ctx) return; const t = this.ctx.currentTime; this.bus.music.gain.setTargetAtTime(this.vol.music ** 2 * 1.35 * (on ? .3 : 1), t, .08); this.muf = on; }
  dip(d) { const t = this.ctx.currentTime, g = this.cut.gain; g.cancelScheduledValues(t); g.setTargetAtTime(0, t, .02); g.setTargetAtTime(1, t + d, .12); }
  init(quiet) {
    if (this.ctx) { this.used = true; if (this.ctx.state !== 'running') this.ctx.resume(); return; }
    const c = (this.ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }));
    if (navigator.audioSession) try { navigator.audioSession.type = 'playback'; } catch {}
    const G = (v = 1, to) => { const g = c.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
    // master: glue -> brickwall. Phone speakers get their low end from the harmonics baked into the samples.
    this.lim = c.createDynamicsCompressor(); Object.assign(this.lim, {}); this.lim.threshold.value = -3; this.lim.knee.value = 0; this.lim.ratio.value = 20; this.lim.attack.value = .002; this.lim.release.value = .09; this.lim.connect(c.destination);
    this.master = G(.92, this.lim); this.glue = c.createDynamicsCompressor(); this.glue.threshold.value = -15; this.glue.knee.value = 12; this.glue.ratio.value = 2.2; this.glue.attack.value = .012; this.glue.release.value = .16; this.glue.connect(this.master);
    this.bus = {}; for (const b of ['music', 'sfx', 'voice']) this.bus[b] = G(1, this.glue);
    this.duck = G(1, this.bus.music); this.hp = c.createBiquadFilter(); this.hp.type = 'highpass'; this.hp.frequency.value = 20; this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 20000; this.hp.connect(this.lp); this.lp.connect(this.duck); this.cut = G(1, this.hp); this.stem = {};
    for (const s of ['drums', 'bass', 'other', 'vocals', 'full', 'pinch']) this.stem[s] = G(s === 'pinch' ? 0 : 1, s === 'pinch' ? this.duck : this.cut);
    this.olp = c.createBiquadFilter(); this.olp.type = 'lowpass'; this.olp.frequency.value = 1500; this.olp.Q.value = .4; this.stem.other.disconnect(); this.stem.other.connect(this.olp); this.olp.connect(this.cut);
    // rooms: the air right around you, and the hall
    this.rev = {}; for (const [n, len, dec, pre, br] of [['bar', .6, 5.5, .008, .6], ['hall', 2.8, 2.4, .04, .42]]) { const cv = c.createConvolver(); cv.buffer = this.ir(len, dec, pre, br); const ret = G(n === 'bar' ? .8 : .95, this.glue); cv.connect(ret); this.rev[n] = cv; }
    this.dly = c.createDelay(1); this.dly.delayTime.value = .19; const fb = G(.34), wet = G(.5, this.glue), df = c.createBiquadFilter(); df.type = 'bandpass'; df.frequency.value = 1900; df.Q.value = .5; this.dly.connect(df); df.connect(fb); fb.connect(this.dly); df.connect(wet);
    this.ana = c.createAnalyser(); this.ana.fftSize = 512; this.lim.connect(this.ana); this.setVol(this.vol);
    document.addEventListener('visibilitychange', () => { if (document.hidden) c.suspend(); else if (this.used) c.resume(); });
  }
  ir(len, dec, pre, bright) { const c = this.ctx, n = (len * c.sampleRate) | 0, b = c.createBuffer(2, n, c.sampleRate); for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); let y = 0; const p = (pre * c.sampleRate) | 0; for (let i = p; i < n; i++) { const t = (i - p) / (n - p), a = lerp(bright, .12, t); y += ((Math.random() * 2 - 1) - y) * a; d[i] = y * Math.pow(1 - t, dec); } for (let k = 0; k < 9; k++) { const i = p + ((.002 + Math.random() * .045) * c.sampleRate | 0); d[i] += (Math.random() < .5 ? -1 : 1) * (.7 - k * .06); } } return b; }
  setVol(v) { Object.assign(this.vol, v); if (!this.ctx) return; const t = this.ctx.currentTime; for (const b in this.bus) this.bus[b].gain.setTargetAtTime(this.vol[b] ** 2 * { music: 1.35, sfx: 1.1, voice: 1.6 }[b], t, .03); }
  // ---- loading -------------------------------------------------------------
  async fetchBuf(n) { if (this.buf[n]) return this.buf[n]; if (this.pend?.[n]) return this.pend[n]; const P = (this.pend ||= {}); P[n] = this.fetch1(n).finally(() => delete P[n]); return P[n]; }
  async fetch1(n) { const r = await fetch(`${this.base}audio/${n}.mp3`); if (!r.ok) throw new Error(n + ' ' + r.status); const a = await r.arrayBuffer(); return (this.buf[n] = await new Promise((ok, no) => { const p = this.ctx.decodeAudioData(a, ok, no); p?.catch?.(no); })); }
  // Encoders add a few ms of padding that every browser trims differently: a click at 0.1 s gives the true origin.
  origin(b) { const d = b.getChannelData(0), n = Math.min(d.length, b.sampleRate * .3 | 0); let m = 0; for (let i = 0; i < n; i++) m = Math.max(m, Math.abs(d[i])); for (let i = 0; i < n; i++) if (Math.abs(d[i]) > m * .5) return i / b.sampleRate - .1; return 0; }
  async load(onP) {
    this.meta = await (await fetch(this.base + 'audio/meta.json')).json();
    await Promise.all(['sfx', 'voice'].map(async (n) => { const b = await this.fetchBuf(n); b.org = this.origin(b); onP?.(n === 'sfx' ? .6 : 1); })); this.ready = true;
  }
  async loadMusic(n) { if (!this.meta?.music?.[n]) return; await Promise.all(this.meta.music[n].files.map((f) => this.fetchBuf(f).then((b) => { b.org ??= this.origin(b); }))); }
  freeMusic(keep) { for (const [n, m] of Object.entries(this.meta.music)) if (!keep.includes(n)) for (const f of m.files) delete this.buf[f]; }
  // ---- sfx -------------------------------------------------------------------
  pick(n) { const list = this.meta.sfx[n]; if (!list) return null; let b = this.bags[n]; if (!b || !b.length) { b = this.bags[n] = list.map((_, i) => i).sort(() => Math.random() - .5); if (b.length > 1 && b[b.length - 1] === this.lastPlay[n + '#']) b.unshift(b.pop()); } const i = b.pop(); this.lastPlay[n + '#'] = i; return list[i]; }
  play(n, { gain = 1, pan = 0, rate = 1, vary = .05, room = .16, hall = 0, echo = 0, when = 0, bus = 'sfx', gap = 0 } = {}) {
    if (!this.ready || this.ctx.state !== 'running') return null; const c = this.ctx, t = Math.max(c.currentTime, when); if (gap && t - (this.lastPlay[n] ?? -9) < gap) return null; const q = this.pick(n); if (!q) return null; this.lastPlay[n] = t; this.log?.push([t, n]);
    const b = this.buf.sfx, s = c.createBufferSource(); s.buffer = b; s.playbackRate.value = rate * (1 + (Math.random() * 2 - 1) * vary); const g = c.createGain(); g.gain.value = gain * (1 + (Math.random() * 2 - 1) * Math.min(.18, vary * 2)); const p = c.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); s.connect(g); g.connect(p); p.connect(this.bus[bus]);
    for (const [k, v] of [['bar', room], ['hall', hall]]) if (v) { const x = c.createGain(); x.gain.value = v; p.connect(x); x.connect(this.rev[k]); s.addEventListener('ended', () => x.disconnect()); } if (echo) { const x = c.createGain(); x.gain.value = echo; p.connect(x); x.connect(this.dly); s.addEventListener('ended', () => x.disconnect()); }
    s.start(t, b.org + q[0], q[1]); s.onended = () => { p.disconnect(); }; return s;
  }
  // Tuned sampler: pickups play notes of the current song's scale.
  note(n, step, o = {}) { const m = this.song && this.meta.music[this.song]; const root = m?.root ?? 9, sc = m?.scale ?? [0, 3, 5, 7, 10]; const oct = Math.floor(step / sc.length), semi = root + sc[((step % sc.length) + sc.length) % sc.length] + oct * 12; this.play(n, { ...o, vary: 0, rate: Math.pow(2, (semi - 12) / 12) }); }
  loop(n, gain, rate = 1, pan = 0) {
    if (!this.ready) return; const c = this.ctx; let l = this.loops[n]; if (!l) { if (gain < .004) return; const q = this.meta.loops[n]; if (!q) return; const s = c.createBufferSource(); s.buffer = this.buf.sfx; s.loop = true; s.loopStart = this.buf.sfx.org + q[0]; s.loopEnd = s.loopStart + q[1]; const g = c.createGain(); g.gain.value = 0; const p = c.createStereoPanner(); s.connect(g); g.connect(p); p.connect(this.bus.sfx); const x = c.createGain(); x.gain.value = .12; p.connect(x); x.connect(this.rev.bar); s.start(0, s.loopStart + Math.random() * q[1] * .9); l = this.loops[n] = { s, g, p, x, quiet: 0 }; }
    const t = c.currentTime; l.g.gain.setTargetAtTime(gain, t, gain > l.g.gain.value ? .025 : .07); l.s.playbackRate.setTargetAtTime(rate, t, .05); l.p.pan.setTargetAtTime(pan, t, .05); if (gain < .004) { if (++l.quiet > 90) { l.s.stop(); l.p.disconnect(); l.x.disconnect(); delete this.loops[n]; } } else l.quiet = 0;
  }
  stopLoops() { for (const n in this.loops) { const l = this.loops[n]; l.g.gain.setTargetAtTime(0, this.ctx.currentTime, .06); l.s.stop(this.ctx.currentTime + .4); } this.loops = {}; }
  async loadLive(n) { if (!this.meta?.songs?.[n]) return; const b = await this.fetchBuf(n); b.org ??= this.origin(b); }
  async loadVoice(n) { const b = await this.fetchBuf('voice_' + n); b.org ??= this.origin(b); }
  // a phone has little memory: forget the songs and chapters that are not in use
  trim(keep) { const M = this.meta?.music || {}, K = new Set(['sfx', 'voice', ...keep.map((k) => 'voice_' + k), ...keep.flatMap((k) => M[k]?.files || [])]); keep.forEach((k) => K.add(k)); if (this.lv) K.add(this.lv.n); if (this.song && M[this.song]) M[this.song].files.forEach((f) => K.add(f)); for (const n in this.buf) if (!K.has(n)) delete this.buf[n]; }
  // ---- voice --------------------------------------------------------------------
  // length of the line that say(n) will speak next (the ring must close on its last syllable)
  nextLen(n) { const L = this.meta?.voice?.[n]; if (!L) return 0; let b = this.bags['v' + n]; if (!b?.length) b = this.bags['v' + n] = L.map((_, i) => i).sort(() => Math.random() - .5); return L[b[b.length - 1]][1]; }
  say(n, { prio = 1, chance = 1, gap = 0, pan = 0, hall = 0, rate = 1, delay = 0, i = -1 } = {}) {
    if (!this.ready || Math.random() > chance) return false; const L = this.meta.voice[n]; if (!L || !this.buf['voice' + (L[0][3] || '')]) return false; const c = this.ctx, t = c.currentTime + delay; if (this.vcur && this.vcur.end > t && this.vcur.prio >= prio) return false; if (t - (this.lastPlay['v' + n] ?? -99) < gap) return false;
    let b = this.bags['v' + n]; if (!b?.length) b = this.bags['v' + n] = L.map((_, i) => i).sort(() => Math.random() - .5); const q = L[i >= 0 ? i : b.pop()]; this.lastPlay['v' + n] = t; if (this.vcur && this.vcur.end > t) { this.vcur.g.gain.setTargetAtTime(0, t, .03); }
    const s = c.createBufferSource(); const vb = this.buf['voice' + (q[3] || '')]; s.buffer = vb; s.playbackRate.value = rate; const g = c.createGain(), p = c.createStereoPanner(); p.pan.value = pan; s.connect(g); g.connect(p); p.connect(this.bus.voice); const x = c.createGain(); x.gain.value = hall || .07; p.connect(x); x.connect(hall ? this.rev.hall : this.rev.bar); s.start(t, vb.org + q[0], q[1]); s.onended = () => { p.disconnect(); x.disconnect(); }; const d = q[1] / rate; this.vcur = { end: t + d, prio, g }; this.duckBy(this.running ? .84 : .62, d, t); this.log?.push([t, 'v:' + n]); this.onSay?.(q[2], d + delay, n); return true;
  }
  duckBy(k, d, t = this.ctx.currentTime) { const g = this.duck.gain; g.cancelScheduledValues(t); g.setTargetAtTime(k, t, .03); g.setTargetAtTime(1, t + d, .18); }
  // ---- music ----------------------------------------------------------------------
  // A song has sections cut on bar lines: { A:{t,bars}, B:{t,bars} }, all stems share the same timeline.
  startPart(part, t, o = {}) {
    const M = this.meta.music[this.song], P = M.parts[part], bar = (240 / M.bpm), len = P.bars * bar; const nodes = [];
    for (const f of M.files) { const b = this.buf[f]; if (!b) continue; const st = f.split('_').pop(), s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = b; s.loop = o.loop !== false; s.loopStart = b.org + P.t; s.loopEnd = s.loopStart + len; g.gain.setValueAtTime(0, Math.max(0, t - .004)); g.gain.linearRampToValueAtTime(1, t + (o.fade ?? .004)); s.connect(g); g.connect(this.stem[st] || this.stem.full); const off = o.offset || 0; s.start(t, s.loopStart + off); nodes.push([s, g]); this.live.add(nodes[nodes.length - 1]); const nd = nodes[nodes.length - 1]; s.addEventListener('ended', () => { this.live.delete(nd); g.disconnect(); }); }
    this.stopPart(t); this.cur = { part, t0: t - (o.offset || 0), len, bar, nodes }; return this.cur;
  }
  stopPart(t, fade = .012) { if (!this.cur) return; for (const [s, g] of this.cur.nodes) { g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(1, t); g.gain.linearRampToValueAtTime(0, t + fade); s.stop(t + fade + .02); } this.cur = null; }
  playSong(n, part = 'A', o = {}) { if (!this.running) return; const c = this.ctx, t = o.at || c.currentTime + (o.delay ?? .05); if (!this.hasSong(n)) { this.stopPart(t); this.song = null; return; } clearTimeout(this.thenT); this.stopPart(t, o.xfade ?? .05); const was = this.song; this.song = n; this.resetMix(t); this.startPart(part, t, o); this.state = n; if (o.then) this.thenT = setTimeout(() => this.state === n && this.playSong(o.then, 'A', { at: Math.max(c.currentTime + .02, t + this.cur.len) }), (t + this.cur.len - c.currentTime) * 1000 - 250); return t; }
  resetMix(t = this.ctx.currentTime) { for (const [p, v] of [[this.hp.frequency, 20], [this.lp.frequency, 20000], [this.cut.gain, 1], [this.duck.gain, 1], [this.stem.pinch.gain, 0]]) { p.cancelScheduledValues(t); p.setValueAtTime(v, t); } this.inPinch = false; }
  nextBar(min = 0, every = 1) { const c = this.ctx, k = this.cur; if (!k) return c.currentTime + min; const T = k.bar * every, x = c.currentTime + min - k.t0; return k.t0 + Math.ceil(x / T) * T; }
  beatPhase() { const k = this.cur; if (!k) return null; const b = k.bar / 4, x = (this.ctx.currentTime - (this.ctx.outputLatency || .02) - k.t0) / b; return x; }
  // Fever: one beat of silence with a reversed swell, then the chorus drops exactly on the bar line.
  queueFever(song = this.song) {
    const k = this.cur, c = this.ctx, bt = k.bar / 4, t = this.nextBar(bt * 1.15); this.savePos = this.song === song ? (t - k.t0) % k.len : 0; this.song = song; this.state = song;
    this.cut.gain.setValueAtTime(1, t - bt); this.cut.gain.linearRampToValueAtTime(0, t - bt + .015); this.cut.gain.setValueAtTime(0, t - .012); this.cut.gain.linearRampToValueAtTime(1, t); this.stem.pinch.gain.setTargetAtTime(0, t - bt, .02);
    this.fevFx = [this.play('riser', { gain: .8, when: t - Math.min(bt * 2, t - c.currentTime), vary: 0, hall: .3 }), this.play('feverHit', { gain: 1.0, when: t, vary: 0, hall: .35 })].filter(Boolean);
    this.startPart('B', t); this.inFever = true; for (const s of ['drums', 'bass', 'other', 'vocals']) { const g = this.stem[s].gain; g.cancelScheduledValues(t); g.setValueAtTime(s === 'vocals' ? 1.12 : 1.04, t); } this.olp.frequency.cancelScheduledValues(t); this.olp.frequency.setValueAtTime(19000, t); this.hp.frequency.setTargetAtTime(20, t - .05, .02); return t;
  }
  endFever() { const t = this.nextBar(.02); this.startPart('A', t, { offset: this.savePos || 0, fade: .02 }); this.inFever = false; return t; }
  feverLen(n = this.song) { const M = this.meta?.music?.[n]; return M?.parts?.B ? M.parts.B.bars * 240 / M.bpm : 12.3; }
  // Layers follow play: rhythm section -> full arrangement -> the singer joins at combo 5.
  mix(dt, { combo = 0, drift = 0, pinch = false, teeter = false, open = 1 } = {}) {
    if (!this.ready || !this.cur) return; const t = this.ctx.currentTime; if (!this.inFever && this.meta.music[this.song].parts.B) { const I = clamp(combo / 6, 0, 1); this.stem.drums.gain.setTargetAtTime(.92 + .12 * drift, t, .1); this.stem.bass.gain.setTargetAtTime(1, t, .2); this.stem.other.gain.setTargetAtTime(lerp(.66, 1, Math.max(I, drift * .5)), t, .25); this.olp.frequency.setTargetAtTime(lerp(1700, 19000, Math.pow(Math.max(I, drift * .45), 1.4)), t, .18); this.stem.vocals.gain.setTargetAtTime(combo >= 5 ? 1 : 0, t, .15); }
    this.lp.frequency.setTargetAtTime(teeter ? 420 : 3200 * Math.pow(6.25, open), t, .12); if (pinch !== !!this.inPinch) { this.inPinch = pinch; this.hp.frequency.setTargetAtTime(pinch ? 210 : 20, t, .2); this.stem.pinch.gain.setTargetAtTime(pinch ? 1 : 0, t, .15); if (pinch) this.startPinch(); else if (this.pin) { this.pin.stop(t + 1); this.pin = null; } }
  }
  startPinch() { const q = this.meta.loops.pinch; if (!q || !this.cur) return; const M = this.meta.music[this.song], s = this.ctx.createBufferSource(); s.buffer = this.buf.sfx; s.loop = true; s.loopStart = this.buf.sfx.org + q[0]; s.loopEnd = s.loopStart + q[1]; s.playbackRate.value = M.bpm / 150; s.connect(this.stem.pinch); s.start(this.nextBar(0, .25), s.loopStart); this.pin?.stop?.(); this.pin = s; }
  // The record player loses power.
  tapeStop(d = .55) { const k = this.cur, t = this.ctx.currentTime; if (this.pin) { this.pin.stop(t); this.pin = null; } this.inFever = false; for (const x of this.fevFx) try { x.stop(t + .05); } catch {} this.fevFx = []; this.cut.gain.cancelScheduledValues(t); this.cut.gain.setTargetAtTime(1, t, .01); if (!this.live.size) return; for (const [s, g] of this.live) { s.playbackRate.cancelScheduledValues(t); s.playbackRate.setValueAtTime(1, t); s.playbackRate.exponentialRampToValueAtTime(.08, t + d); g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(1, t + d * .5); g.gain.linearRampToValueAtTime(0, t + d); s.stop(t + d + .05); } this.cur = null; this.lp.frequency.cancelScheduledValues(t); this.lp.frequency.setValueAtTime(12000, t); this.lp.frequency.exponentialRampToValueAtTime(500, t + d); }
  // ---- the show: one take, started so that beat 0 lands exactly where we ask. everything on stage reads its clock from here
  startLive(n, lead = 0) { const M = this.meta?.songs?.[n]; this.stopPart(this.ctx?.currentTime || 0, .25); this.song = null; if (!M || !this.running || !this.buf[n]) { this.lv = null; return false; } const c = this.ctx, b = this.buf[n], spb = 60 / M.bpm, t0 = c.currentTime + .07 + lead, s = c.createBufferSource(), g = c.createGain(); s.buffer = b; const pre = Math.min(M.t0, lead); g.gain.setValueAtTime(0, t0 - pre); g.gain.linearRampToValueAtTime(1, t0 - pre + Math.max(.01, pre)); s.connect(g); g.connect(this.cut); this.resetMix(c.currentTime); this.stopLive(); s.start(t0 - pre, Math.max(0, b.org + M.t0 - pre)); this.lv = { s, g, t0, spb, n }; return true; }
  liveBeat() { const l = this.lv; if (!l) return null; return (this.ctx.currentTime - (this.ctx.outputLatency || this.ctx.baseLatency || .01) - l.t0) / l.spb; }
  stopLive(f = .25) { const l = this.lv; if (!l) return; const t = this.ctx.currentTime; l.g.gain.cancelScheduledValues(t); l.g.gain.setValueAtTime(l.g.gain.value, t); l.g.gain.linearRampToValueAtTime(0, t + f); try { l.s.stop(t + f + .05); } catch {} this.lv = null; }
  // from far back the hall itself does the mixing: less treble, more room
  place(k) { if (!this.ctx) return; this.far = k; const t = this.ctx.currentTime; this.lp.frequency.setTargetAtTime(19000 - 9000 * k, t, .1); }
  stopAll(f = .2) { if (!this.ctx) return; this.stopLive(f); if (this.pin) { this.pin.stop(); this.pin = null; } this.stopPart(this.ctx.currentTime + .01, f); this.inFever = false; }
}
