import { Sim, STEP, PLATES } from './sim.js';
import { World } from './world.js';
import { Audio } from './audio.js';
import { UI, $, yen, kanji } from './ui.js';
import { save, persist, wipe } from './save.js';
import { finish } from './progress.js';
import { shareImage } from './receipt.js';
import { NETA, NETA_KEYS, DEATHS, ACH, TITLES, titleOf, dailyInfo } from './data.js';
import { ZONE } from './zones.js';
import { clamp, damp, lerp } from './rng.js';
import { CREDITS } from './credits.js';

const BASE = './', Q = new URLSearchParams(location.search), DEBUG = Q.has('debug');
const SONGS = ['s1', 's2', 's3'];
const canvas = $('#c'), A = new Audio(BASE), W = new World(canvas, startQuality());
let st = 'gate', sim = demo(), hold = false, disp = 0, stop = 0, slow = 1, last = 0, run = null, fevAt = 0, fevFall = 0, dieT = 0, beatN = -1, tut = 0, lesson = 0, lock = 0, photo = null, shotPts = 0, wantShot = 0, menuKey = save.neta, blob = null, resultData = null, dim = 1;
let songI = (save.plays % 3 + 3) % 3;

function startQuality() { const q = save.set.q; if (q !== 'auto') return +q; if (save.autoQ !== undefined) return save.autoQ; return (navigator.hardwareConcurrency || 4) >= 6 && (devicePixelRatio || 1) >= 2 ? 2 : 1; }
function demo() { const s = new Sim({ seed: (Math.random() * 1e9) | 0 }); s.demo = true; s.s = 84; return s; }
const reduce = () => save.set.reduce;

// ---- haptics -------------------------------------------------------------
const hap = $('#hap');
function buzz(p) { if (!save.set.haptic) return; if (navigator.vibrate) { try { navigator.vibrate(p); } catch {} } else if (/iP(hone|od)/.test(navigator.userAgent)) hap.click(); }

// ---- ui sounds: every material has its own press and its own release ------
const ui = new UI({
  ui(k, snd = 'tag') { if (A.ctx && A.ctx.state !== 'running') A.ctx.resume(); A.play(`${k}_${snd}`, { gain: k === 'down' ? .8 : .7, room: .22 }); if (k === 'down') buzz(8); },
  act(name, b) { act(name, b); },
});
A.onSay = (t, d) => t && ui.caption(t, d);

// ---- navigation -------------------------------------------------------------
function wipeTo(fn, half = 220) { if (lock) return; lock = 1; const w = $('#wipe'); w.classList.remove('go'); void w.offsetWidth; w.classList.add('go'); A.play('wipe', { gain: .75, room: .3 }); setTimeout(fn, half); setTimeout(() => (lock = 0), half + 40); setTimeout(() => w.classList.remove('go'), 640); }
function act(name, b) {
  if (lock) return;
  switch (name) {
    case 'start': case 'retry': return wipeTo(() => begin(name === 'retry' ? run?.daily : false));
    case 'dstart': return wipeTo(() => begin(true));
    case 'home': return st === 'title' ? show('title') : wipeTo(home);
    case 'menu': menuKey = save.neta; show('menu'); W.mode = 'menu'; return ui.menu(menuKey);
    case 'prev': case 'next': { const i = NETA_KEYS.indexOf(menuKey), n = NETA_KEYS.length; menuKey = NETA_KEYS[(i + (name === 'next' ? 1 : n - 1)) % n]; W.setNeta(menuKey); W.squashV = -5; W.hopV = 7; return ui.menu(menuKey); }
    case 'pick': if (!save.unl[menuKey]) { A.play('deny', {}); return; } if (save.neta !== menuKey) { save.neta = menuKey; persist(); ui.menu(menuKey); W.hopV = 11; A.play('pickNeta', { gain: .9, hall: .1 }); W.riceBurst(14, .7); return; } return show('title');
    case 'daily': ui.daily(); return show('daily');
    case 'records': ui.records('death'); return show('records');
    case 'tab': return ui.records(b.dataset.tab);
    case 'settings': ui.settings(); return show('settings');
    case 'credits': $('#cr-body').innerHTML = CREDITS; $('#cr-body').scrollTop = 0; return show('credits');
    case 'reduce': save.set.reduce = !save.set.reduce; applySet(); return ui.settings();
    case 'haptic': save.set.haptic = !save.set.haptic; applySet(); buzz(20); return ui.settings();
    case 'q': save.set.q = b.dataset.q === 'auto' ? 'auto' : +b.dataset.q; delete save.autoQ; W.scaleK = 1; W.setQuality(startQuality()); applySet(); return ui.settings();
    case 'wipe': if (b.dataset.sure) return wipe(); b.dataset.sure = 1; b.textContent = 'もう一度押すと、本当に消えます'; setTimeout(() => { delete b.dataset.sure; b.textContent = '記録を消す'; }, 3000); return;
    case 'pause': return pause();
    case 'resume': st = 'play'; ui.screen('play'); hold = false; A.muffle(false); last = 0; return;
    case 'share': return share();
    case 'shclose': return $('#sharev').classList.remove('on');
    case 'shgo': return doShare();
  }
}
function show(n) { if (n === 'title') { W.mode = 'title'; W.setNeta(save.neta); ui.title(); } else if (n !== 'menu') W.mode = 'title'; ui.screen(n); }
function applySet() { W.fx.reduce = save.set.reduce; A.setVol({ music: save.set.music / 100, sfx: save.set.sfx / 100, voice: save.set.voice / 100 }); persist(); }
for (const k of ['music', 'sfx', 'voice']) { const i = $('#v-' + k); i.addEventListener('input', () => { save.set[k] = +i.value; i.style.setProperty('--v', i.value + '%'); applySet(); }); i.addEventListener('change', () => { if (k === 'sfx') A.play('plate2', { gain: .8 }); if (k === 'voice') A.say('t_great', { prio: 5 }); }); i.addEventListener('pointerdown', (e) => e.stopPropagation()); }

function home() {
  quiet();  A.stopLoops(); A.muffle(false); st = 'title'; run = null; hold = false; sim = demo(); W.setNeta(save.neta); W.mode = 'title'; W.begin(sim); W.setZone(NETA_KEYS.length ? sim.zone : 'akari', true); show('title'); A.playSong('title'); $('#cine').classList.remove('on'); preload(true);
}
function nextSong() { return SONGS[songI % 3]; }
// Decoded audio is big: only the current song lives in memory while playing, the next one is fetched after the run.
function preload(next) { if (!A.meta) return; const n = nextSong(), keep = () => ['title', 'result', 'record', 'over', 'rare', run?.song, n]; if (!next) return A.freeMusic(['title', 'result', 'record', 'over', 'rare', run?.song]); A.loadMusic(n).then(() => { if (st !== 'play') { if (run && st !== 'title') run.song = n; A.freeMusic(keep()); } }).catch(() => {}); }
const zig = (n) => (n <= 10 ? n : 7 + ((n - 10) % 4)); // pickup scales climb, then hover at the top instead of squeaking

const quiet = () => run?.timers?.forEach(clearTimeout);
function begin(daily = false) {
  quiet();
  const D = daily ? dailyInfo() : null, neta = D ? D.neta : save.neta;
  const song = nextSong(), ok = A.hasSong(song) ? song : SONGS.find((s) => A.hasSong(s)); if (ok === song) songI++;
  const seed = D ? D.seed : Q.has('seed') ? +Q.get('seed') : (Math.random() * 4294967295) >>> 0;
  sim = new Sim({ seed, mod: D ? D.rule.mod : {}, neta: NETA[neta].spec, rarePity: save.pity, feverTime: ok ? A.feverLen(ok) : undefined }); sim.netaKey = neta;
  run = { daily: !!D, song: ok, t: 0, passed: false, warnedBest: save.best > 2500, chat: 4 + Math.random() * 5, rareMus: false, firstPlates: 0, near: 0, lastTier: -1 };
  st = 'play'; hold = false; disp = 0; stop = 0; slow = 1; fevAt = 0; photo = null; shotPts = 0; beatN = -1; W.pinch = 0;
  tut = save.tut !== 3 ? 1 : 0; if (tut) { sim.fresh = 80; sim.safe = true; } drop();
  $('#pops').innerHTML = ''; $('#rare').textContent = ''; $('#rare').className = ''; $('#cine').classList.remove('on'); $('#hint').classList.remove('on'); $('#hint').dataset.side = ''; $('#s-play').classList.remove('lesson'); $('#sharev').classList.remove('on');
  W.mode = 'play'; W.setNeta(neta); W.begin(sim); ui.last = {}; ui.tick(sim, 0); ui.screen('play');
  A.stopLoops(); A.muffle(false); if (ok) A.playSong(ok, 'A', { delay: .12 });
  else if (A.meta) { A.stopAll(.3); const me = run; A.loadMusic(song).then(() => { if (run !== me || st !== 'play' || sim.fever > 0 || run.rareMus) return; run.song = song; sim.feverTime = A.feverLen(song); A.playSong(song, 'A', { delay: .05 }); }).catch(() => {}); }
  A.play('count', { gain: .8, when: A.now(.16), hall: .12, vary: .02 }); A.play('count', { gain: .8, when: A.now(.16 + A.beatLen()), hall: .12, vary: .02 }); A.play('go', { gain: .9, when: A.now(.16 + A.beatLen() * 2), hall: .25 });
  A.say(Math.random() < .72 ? 't_go' : 's_start', { prio: 1, delay: .2 }); if (D) setTimeout(() => ui.pop(D.rule.name, 'zone', D.rule.desc), 500);
  preload();
}
function pause() { if (st !== 'play') return; st = 'pause'; hold = false; A.stopLoops(); A.muffle(true); ui.screen('pause'); $('#hint').classList.remove('on'); }

// ---- everything the simulation says, told to eyes, ears and fingers ----------
const kick = (ms, sh = 0) => { stop = Math.max(stop, reduce() ? ms * .4 : ms); if (sh) W.shake(sh); };
const panOf = (d) => clamp(d / 7, -.8, .8);
function on(e) {
  const p = W.sushi.position, me = panOf(sim.d);
  switch (e.t) {
    case 'press': A.play('chirp', { gain: .5 + sim.strength * .4, rate: .9 + sim.v / 200, pan: me, gap: .05 }); W.squashV -= 2.4; buzz(6); break;
    case 'release': A.play('grip', { gain: .5, pan: me, gap: .05 }); W.squashV -= 1.6; break;
    case 'tier': A.play('tier', { gain: .32 + e.tier * .07, rate: Math.pow(2, [0, 2, 4, 7, 9][e.tier] / 12), vary: 0, echo: .14 }); break;
    case 'flip': A.play('flip', { gain: .85, pan: -me, echo: .2 }); A.say('s_flip', { prio: 1, chance: .35, gap: 8 }); ui.pop('切り返し' + (e.n > 1 ? '×' + e.n : ''), 'flip'); kick(26, .22); buzz(14); break;
    case 'plate': plate(e); break;
    case 'comboEnd': if (e.n >= 5) A.play('comboEnd', { gain: .5 }); break;
    case 'pinch': A.play('pinch', { gain: .8, hall: .12 }); A.say('t_pinch', { prio: 2, gap: 7 }); buzz([20, 60, 20]); break;
    case 'feverReady': fever(); break;
    case 'fever': W.flash(.55, [1, .62, .25]); W.shake(.85); ui.pop('炙り', 'big', '落ちない・三倍・燃える'); A.play('ignite', { gain: .95, hall: .2 }); A.say(Math.random() < .55 ? 't_fever' : 's_fever', { prio: 3, delay: .35 }); W.riceBurst(26, 1); W.burstSparks(p.x, 1, p.z, 40); buzz([40, 30, 60]); wantShot = .5; cine(500); break;
    case 'feverEnd': if (A.inFever) A.endFever(run.song); A.play('steam', { gain: .7, hall: .1 }); break;
    case 'rail': A.play('rail', { gain: clamp(.4 + e.f * 2, 0, 1), pan: e.side * .6, gap: .07 }); W.burstSparks(p.x, .5, p.z, 12); W.shake(.18); break;
    case 'teeter': A.play('teeter', { gain: .95, vary: .03, pan: e.side * .4, hall: .2 }); A.say('s_teeter', { prio: 3, chance: .75 }); W.shake(.3); buzz([12, 24, 12, 24, 12]); break;
    case 'save': back(e); ui.pop('生還', 'save', '+' + e.pts.toLocaleString()); A.play('save', { gain: 1, hall: .3 }); A.play('crowdOh', { gain: .5, hall: .2, gap: 2 }); A.say(Math.random() < .5 ? 't_save' : 's_save', { prio: 3, chance: .8 }); W.flash(.3); kick(60, .5); W.riceBurst(10); buzz(40); wantShot = .02; break;
    case 'ikura': A.note('ikura', zig(e.chain), { gain: .34, pan: me, room: .2, gap: .03 }); W.ringAt(p.x, .7, p.z, 1.6, .5, .15, 3); break;
    case 'wasabi': back(e); A.play('wasabi', { gain: .95, hall: .15 }); A.say('s_wasabi', { prio: 2, chance: .8 }); W.flash(.3, [.7, 1, .5]); W.tsun = 1.2; W.shake(.45); ui.pop('ツーン', 'near', '鮮度も鼻も、抜ける'); kick(40); buzz(30); break;
    case 'hashiWarn': A.play('hashiWarn', { gain: .75, pan: panOf(e.d - sim.d), hall: .12 }); break;
    case 'hashiStab': A.play('hashiStab', { gain: .95, pan: panOf(e.d - sim.d), room: .3, when: A.now(.1) }); buzz(18); break;
    case 'near': back(e); A.play('near', { gain: .85, pan: Math.random() < .5 ? -.5 : .5, echo: .1 }); ui.pop('かすった', 'near', '+' + e.pts.toLocaleString()); A.say(Math.random() < .5 ? 'k_near' : 't_near', { prio: 1, chance: .4, gap: 6 }); kick(38, .2); buzz(16); break;
    case 'bump': A.play('crash', { gain: 1, hall: .15 }); ui.pop('追突', 'p2', e.lost > 100 ? '没収 −' + (Math.round(e.lost / 10) * 10).toLocaleString() : '鮮度 −20'); A.say('s_bump', { prio: 2 }); W.riceBurst(24, 1.1); kick(110, .9); buzz([50, 30, 30]); break;
    case 'smash': A.play('smash', { gain: .9, hall: .15 }); ui.pop('焼却', 'p3', '+' + e.pts.toLocaleString()); W.burstSparks(p.x, 1, p.z, 34); kick(46, .55); buzz(30); break;
    case 'zone': W.setZone(e.zone); ui.pop(ZONE[e.zone].name, 'zone', Math.floor(sim.dist) + ' m 通過'); A.play('zone', { gain: .6, hall: .4 }); A.say('t_zone', { prio: 1, chance: .5, gap: 10 }); break;
    case 'rare': rare(e.type); break;
    case 'rareEnd': $('#rare').className = ''; $('#rare').textContent = ''; if (e.type === 'blackout') { A.play('powerUp', { gain: .8 }); W.flash(.4, [1, .9, .6]); A.say('t_lit', { prio: 1 }); } if (run.rareMus) { run.rareMus = false; if (!A.inFever && !fevAt) A.playSong(run.song, 'A', { at: A.nextBar(.05), xfade: .05 }); } break;
    case 'over': over(e); break;
  }
}
const back = (e) => { if (sim.fever <= 0) ui.fresh(e.back); };
function plate(e) {
  const t = e.tier, P = PLATES[t]; if (sim.fever <= 0) ui.fresh(e.back, P.name); if (tut === 2) { tut = 3; lesson = 2.6; $('#s-play').classList.add('lesson'); } disp = Math.max(disp, sim.score - e.pts);
  A.play('plate' + t, { gain: .7 + t * .07, hall: t > 2 ? .3 : 0, vary: .03, pan: panOf(sim.d) * .5 }); if (e.combo > 1 && !e.again) A.note('combo', zig(e.combo - 1), { gain: .22 + Math.min(.2, e.combo * .015), echo: .12, when: A.now(.05) });
  if (t >= 1 && !(e.again && t < 3)) ui.pop(P.name, 'p' + t, '+' + e.pts.toLocaleString()); W.squashV -= 2 + t; W.ringAt(W.sushi.position.x, .2, W.sushi.position.z, ...[[1, 1, 1], [.4, .8, 2.4], [2.4, .5, .4], [1.8, .5, 2.4], [2.6, 1.7, .4]][t], 5 + t * 2);
  if (t >= 2) { kick(18 + t * 16, .14 + t * .1); W.riceBurst(4 + t * 4, .8); } if (t === 4) { W.flash(.35, [1, .85, .4]); W.burstSparks(W.sushi.position.x, 1, W.sushi.position.z, 40, [1, .8, .3]); A.play('crowdOh', { gain: .55, gap: 3, hall: .2 }); } buzz([10, 14, 20, 28, [30, 20, 50]][t]);
  if (t === 4) A.say('t_god', { prio: 2, chance: .9 }); else if (t === 3) A.say(Math.random() < .6 ? 't_great' : 'k_wow', { prio: 1, chance: .6, gap: 4 }); else if (t === 2) A.say('t_good', { prio: 1, chance: .28, gap: 6 }); if (!e.again && (e.combo === 10 || e.combo === 20 || e.combo === 30)) { A.say('t_combo', { prio: 2 }); A.play('crowdCheer', { gain: .5, hall: .2 }); }
  if (e.pts > shotPts && e.pts > 700) { shotPts = e.pts; wantShot = .02; }
}
function fever() { if (A.running && run.song && A.cur) { fevAt = A.queueFever(run.song); run.rareMus = false; } else fevAt = -1; fevFall = .8; }
function rare(type) {
  const N = { tuna: ['本マグロ降臨', 'お会計 三倍'], shinkansen: ['特急レーン', 'お会計 二倍'], blackout: ['停電', 'お会計 二倍'] }[type]; ui.pop(N[0], 'big', N[1]); $('#rare').textContent = N[0] + '　' + N[1]; $('#rare').className = 'on'; cine(1500); wantShot = 1.2; buzz([60, 40, 60, 40, 120]);
  if (type === 'tuna') { A.play('gong', { gain: .9, hall: .5 }); if (A.hasSong('rare') && !fevAt) { run.rareMus = true; A.playSong('rare', 'A', { delay: .5, xfade: .4 }); } A.say('t_tuna', { prio: 3, delay: .4 }); W.onTunaLand = () => { A.play('tunaLand', { gain: 1, hall: .35 }); buzz(90); kick(70); }; }
  else if (type === 'shinkansen') { A.play('train', { gain: .9, pan: -.6, vary: 0, hall: .15 }); A.say('t_train', { prio: 3, delay: .9 }); W.shake(.4); }
  else { A.play('powerDown', { gain: .95, hall: .3, vary: 0 }); A.dip(1.1); A.say('t_dark', { prio: 3, delay: .8 }); W.flash(.25, [0, 0, 0]); }
}
function cine(ms) { if (reduce()) return; const c = $('#cine'); c.classList.add('on'); clearTimeout(cine.t); cine.t = setTimeout(() => c.classList.remove('on'), ms); }

// ---- the end of a sushi --------------------------------------------------------
function over(o) {
  st = 'dying'; dieT = 0; fevAt = 0; hold = false; A.stopLoops(); A.tapeStop(.5); ui.screen('dying'); $('#hint').classList.remove('on'); if (o.cause === 'hashi') { const it = sim.track.items.slice(sim.itemI).filter((i) => i.type === 'hashi' && i.st >= 2).sort((a, b) => Math.abs(a.s - sim.s) - Math.abs(b.s - sim.s))[0]; W.lastHashiIt = it; W.lastHashi = it?.slot || 0; }
  const D = W.die(o); D.onSplash = () => { A.play('splash', { gain: 1, hall: .3 }); W.shake(.35); buzz(40); };
  resultData = finish(sim, { daily: run.daily }); songI = songI % 3; preload(true); const c = o.cause; run.reached = 0;
  if (c === 'outside' || c === 'inside') { A.play('fall', { gain: .85, hall: .2 }); A.play('crowdGasp', { gain: .6, when: A.now(.12) }); A.say('s_scream', { prio: 5, hall: .35 }); kick(90, .7); }
  else if (c === 'hashi') { A.play('grab', { gain: 1, hall: .15 }); A.say('s_hashi', { prio: 5 }); W.flash(.4, [1, .3, .2]); kick(180, .8); W.riceBurst(20); }
  else if (c === 'bump') { A.play('crash', { gain: 1, hall: .3 }); A.say('s_bump', { prio: 5 }); kick(150, 1); }
  else { A.play('dry', { gain: .9, hall: .1 }); A.say('s_dry', { prio: 5, delay: .1 }); }
  buzz([70, 40, 110]); wantShot = photo ? 0 : .3; run.fallback = .3;
}
function result() {
  st = 'result'; const r = resultData, neta = r.neta; ui.receipt(sim, r, { daily: run.daily }); blob = null;
  A.play('print', { gain: .75, vary: .02, room: .25 }); const big = r.newBest, T = [];
  const at = (ms, f) => T.push(setTimeout(() => st === 'result' && f(), ms)); run.timers = T;
  at(430, () => ui.countUp(sim.score, Math.min(1100, 350 + sim.score / 60), (k) => { if (k < 1) A.play('tick', { gain: .3, rate: .9 + k * .5, vary: .02 }); else { A.play('register', { gain: .75, hall: .1 }); buzz(18); } }));
  const t1 = 480 + Math.min(1100, 350 + sim.score / 60); at(t1 + 230, () => { $('#s-result').classList.add('stamped'); setTimeout(() => { A.play('stamp', { gain: 1, room: .3 }); buzz(45); }, 110); });
  at(big ? 60 : 120, () => { if (big) { A.playSong('record', 'A', { loop: true, xfade: .02 }); A.play('crowdCheer', { gain: .6, hall: .3 }); } else A.playSong('over', 'A', { loop: false, then: 'result' }); });
  at(t1 + 700, () => { if (big) { A.say(Math.random() < .6 ? 't_best' : 'k_best', { prio: 5 }); } else if (Math.random() < .035) A.say('s_rare', { prio: 5 }); else A.say(Math.random() < .55 ? 't_over_' + sim.over.cause : 's_last', { prio: 4 }); });
  let q = t1 + 900; const toast = (k, t, s, snd) => { at(q, () => { ui.toast(k, t, s); A.play(snd, { gain: .8, hall: .25, vary: .01 }); buzz([15, 30, 25]); }); q += 850; };
  if (r.titleUp) toast('昇進', r.titleUp, '新しい称号', 'titleUp'); for (const k of neta) toast('入荷', NETA[k].name, 'お品書きに追加', 'unlock'); if (r.newDeath) toast('新死因', DEATHS[r.cause].name, `死因図鑑 ${Object.keys(DEATHS).filter((k) => save.deaths[k]).length}/${Object.keys(DEATHS).length}`, 'ach'); for (const k of r.ach.slice(0, 4)) toast('実績', ACH[k][0], ACH[k][1], 'ach');
}
async function share() {
  if (!blob) blob = await shareImage({ sim, r: resultData, photo, best: save.best, daily: run.daily }); const im = $('#sharev img'); if (im.src) URL.revokeObjectURL(im.src); im.src = URL.createObjectURL(blob); $('#sharev').classList.add('on'); A.play('shutter', { gain: .7 });
}
async function doShare() {
  const f = new File([blob], 'sushi-magare.jpg', { type: 'image/jpeg' }), D = DEATHS[resultData.cause], text = `【お会計 ${yen(sim.score)}】死因：${D.name}\n${D.text}\n#寿司曲がれ`;
  try { if (navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f], text }); return; } } catch (e) { if (e.name === 'AbortError') return; }
  // Inside someone else's frame neither sharing nor downloading is allowed: point at the way that always works.
  if (window.self !== window.top) { const n = $('#sharev p'); n.classList.remove('nudge'); void n.offsetWidth; n.classList.add('nudge'); return; }
  const a = document.createElement('a'); a.href = $('#sharev img').src; a.download = f.name; a.click();
}

// ---- input: slide to the side you want to go -----------------------------------------
// `hold` is the steering, -1..1. The stick appears under the finger, and its centre follows a long slide,
// so changing direction in an S bend is always one short flick away.
const ptr = new Set(), stick = $('#stick'), knob = $('#stick i'), REACH = 58, DEAD = 7; let sid = null, sx = 0;
const setStick = (dx) => { hold = Math.abs(dx) < DEAD ? 0 : clamp(dx / REACH, -1, 1); knob.style.transform = `translateX(${clamp(dx, -REACH, REACH) * .72}px)`; stick.dataset.side = hold > 0 ? 'r' : hold < 0 ? 'l' : ''; };
const drop = () => { ptr.clear(); sid = null; hold = 0; stick.classList.remove('on'); };
addEventListener('pointerdown', (e) => { if (!$('#gate').classList.contains('open')) return openGate(); if (st === 'dying' && dieT > .4) return result(); if (st !== 'play' || e.target.closest?.('button')) return; ptr.add(e.pointerId); sid = e.pointerId; sx = e.clientX; stick.style.left = sx + 'px'; stick.style.top = e.clientY + 'px'; stick.classList.add('on'); setStick(0); });
addEventListener('pointermove', (e) => { if (e.pointerId !== sid || st !== 'play') return; const dx = e.clientX - sx; if (Math.abs(dx) > REACH) { sx = e.clientX - Math.sign(dx) * REACH; stick.style.left = sx + 'px'; } setStick(e.clientX - sx); });
const upF = (e) => { ptr.delete(e.pointerId); if (e.pointerId === sid) drop(); }; addEventListener('pointerup', upF); addEventListener('pointercancel', upF);
const KEY = { ArrowLeft: -1, a: -1, A: -1, ArrowRight: 1, d: 1, D: 1 }, down = new Set(), keys = () => { let k = 0; for (const x of down) k = KEY[x]; hold = k; };
addEventListener('keydown', (e) => { if (e.repeat) return; if ([' ', 'Enter'].includes(e.key) || KEY[e.key]) { if (!$('#gate').classList.contains('open')) return openGate(); if (st === 'play') { if (KEY[e.key]) { down.add(e.key); keys(); } e.preventDefault(); } else if (st === 'result' && e.key === ' ') act('retry'); else if (st === 'title' && document.body.dataset.scr === 'title' && e.key === ' ') act('start'); } if (e.key === 'Escape') { if (st === 'play') pause(); else if (st === 'pause') act('resume'); } });
addEventListener('keyup', (e) => { if (down.delete(e.key)) keys(); });
for (const t of ['contextmenu', 'gesturestart', 'dblclick', 'selectstart']) document.addEventListener(t, (e) => { if (!(e.target instanceof HTMLImageElement)) e.preventDefault(); });
document.addEventListener('touchmove', (e) => { if (!e.target.closest?.('#rcw,#r-body,.long,input')) e.preventDefault(); }, { passive: false });
addEventListener('blur', () => { down.clear(); drop(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); last = 0; });
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => W.resize(), 60); });

// ---- frame -----------------------------------------------------------------------------
const perf = { t: 0, n: 0, slow: 0, ms: [] };
function autoQuality(rdt) { if (save.set.q !== 'auto' || st !== 'play' || rdt > .2) return; perf.t += rdt; perf.n++; if (perf.t < 1.5) return; const ms = (perf.t / perf.n) * 1000; perf.t = perf.n = 0; if (ms > 21) { if (++perf.slow >= 2) { perf.slow = 0; const k = W.scaleK || 1; if (k > .75) W.scaleK = k * .82; else if (W.quality > 0) { W.scaleK = 1; W.quality--; save.autoQ = W.quality; } else if (k > .55) W.scaleK = k * .85; W.resize(); } } else perf.slow = 0; }
function frame(ts) {
  requestAnimationFrame(frame); const now = ts / 1000; let rdt = last ? Math.min(.05, now - last) : 1 / 60; if (last) autoQuality(now - last); last = now; tick(rdt);
}
function tick(rdt) {
  if (st === 'pause' || (st === 'gate' && !W.ready)) return;
  let dt = rdt; if (stop > 0) { stop -= rdt * 1000; dt = rdt * .04; }
  if (st === 'play') { dt *= teach(rdt); stepSim(dt, rdt); } else if (st === 'title' || st === 'gate') { demoStep(rdt); } else if (st === 'dying') { dieT += rdt; const long = sim.over.cause === 'dry' ? 1.5 : 1.25; dt *= dieT < .3 ? .45 : 1; if (dieT > long) result(); }
  const bp = A.running ? A.beatPhase() : null; if (bp !== null && Math.floor(bp) !== beatN) { beatN = Math.floor(bp); W.beat = st === 'play' || st === 'title' ? 1 : .5; document.body.style.setProperty('--beat', beatN & 1); }
  dim = damp(dim, W.mode === 'menu' && !save.unl[menuKey] ? .05 : 1, 9, rdt); W.post.u.tint.value.set(dim, dim, Math.min(1, dim * 1.4));
  if (st === 'result') { W.time += 0; }
  W.frame(sim, st === 'play' ? dt * sim.timeScale : dt, rdt);
  if (wantShot > 0 && (wantShot -= rdt) <= 0) snap();
}
function snap() { const c = photo || (photo = document.createElement('canvas')), w = 720, h = Math.round(w * canvas.height / canvas.width); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } c.getContext('2d').drawImage(canvas, 0, 0, w, h); }
function demoStep(dt) { const T = sim.track, c = T.curves[sim.ci]; const k = T.K(sim.s + 6); const h = Math.abs(k) > .006 && sim.d * c.dir < T.W(sim.s) * .35; const n = Math.ceil(dt / STEP); for (let i = 0; i < n; i++) sim.update(dt / n, h); for (const e of sim.drain()) if (e.t === 'zone') W.setZone(e.zone); }
// First run only: time waits for the finger. Slide, keep holding, let go for a plate, and see that the plate brought freshness back.
function teach(rdt) {
  if (!tut) return 1; const c = sim.track.curves[sim.ci], h = $('#hint'), p = $('#hint p'), q = $('#hint small'), say = (a, b = '') => { h.classList.add('on'); if (p.textContent !== a) p.textContent = a; if (q.textContent !== b) q.textContent = b; }, ok = Math.sign(hold) === c.dir;
  if (tut === 1) { if (sim.s > c.s0 - 6 && !ok) { h.dataset.side = c.dir > 0 ? 'r' : 'l'; say(c.dir > 0 ? '右へスライドすると、右へ曲がる' : '左へスライドすると、左へ曲がる'); return .035; } if (ok) tut = 2; }
  else if (tut === 2) { h.dataset.side = ''; if (hold && sim.s > c.s1 - 9) { say('指を離すと、皿がもらえる', '今の数字の色が、皿の色'); return .05; } if (hold && sim.s > c.s0 + 4) say('そのまま、押さえておく', '数字が増えるほど、いい皿になる'); else h.classList.remove('on'); }
  else if (tut === 3) { say('皿を取ると、鮮度が戻る', 'いい皿ほど多く戻る。0で乾いて終わり'); lesson -= rdt; if (lesson > 0) return .06; h.classList.remove('on'); $('#s-play').classList.remove('lesson'); tut = 0; sim.safe = false; save.tut = 3; persist(); }
  return 1;
}
function stepSim(dt, rdt) {
  run.t += rdt; const n = Math.max(1, Math.ceil(dt / STEP)); for (let i = 0; i < n && !sim.over; i++) sim.update(dt / n, hold);
  if (fevAt && !sim.over) { fevFall -= rdt; if ((fevAt > 0 && A.running ? A.ctx.currentTime >= fevAt - .01 : fevFall <= 0)) { fevAt = 0; if (sim.feverReady) sim.startFever(); } }
  for (const e of sim.drain()) on(e); if (st !== 'play') return;
  disp = disp + (sim.score - disp) * (1 - Math.exp(-11 * rdt)); if (sim.score - disp < 1.5) disp = sim.score; ui.tick(sim, disp);
  if (run.warnedBest && !run.passed && sim.score > save.best) { run.passed = true; ui.pop('自己最高', 'big', 'ここから先は、未知の会計'); A.play('bestPass', { gain: .9, hall: .3 }); A.play('crowdCheer', { gain: .5 }); A.say('t_pass', { prio: 2 }); buzz([20, 20, 60]); }
  // continuous sound: tyres, rice, rail, air and room follow the physics
  const q = sim.drift, str = q ? clamp(Math.abs(sim.beta) * 1.2, 0, 1) * clamp(.3 + sim.strength, 0, 1) : 0, v = sim.v / 32, pan = panOf(sim.d), ts = sim.timeScale;
  A.loop('squeal', str * .30, (.86 + .16 * sim.strength + (q ? Math.min(.12, q.t * .03) : 0)) * lerp(.72, 1, ts), pan); A.loop('scrape', str * .30, v * lerp(.6, 1, ts), pan); A.loop('sizzle', q && sim.edgeMul > 1 ? .20 * sim.edgeMul : 0, 1, Math.sign(sim.d) * .7); A.loop('belt', .16, v, 0); A.loop('wind', clamp((sim.v - 30) / 26, 0, 1) * .34 + .03, .8 + v * .25, 0); A.loop('crowd', .10 + (sim.combo > 8 ? .05 : 0), 1, 0); A.loop('flame', sim.fever > 0 ? .42 : 0, 1, 0);
  A.mix(rdt, { combo: sim.combo, drift: str, pinch: sim.fresh < 27 && sim.fever <= 0, teeter: sim.teeter > 0 });
  // the sushi talks to itself on long quiet stretches
  run.chat -= rdt; if (run.chat < 0) { run.chat = 7 + Math.random() * 8; if (sim.fever <= 0 && sim.fresh > 30 && !sim.rare) A.say(Math.random() < .03 ? 's_rare' : Math.random() < .7 ? 's_mono' : 'k_chat', { prio: 0, pan: 0 }); }
}

// ---- opening the shop ---------------------------------------------------------------------
const gate = $('#gate'), bar = $('.ld i'); let pw = 0, pa = 0; const prog = () => (bar.style.width = (pw * .6 + pa * .4) * 100 + '%');
function openGate() { if (!gate.classList.contains('ready') || gate.classList.contains('open')) return; A.init(); gate.classList.add('open'); buzz(20); st = 'title'; const go = () => { A.play('gate', { gain: .95, room: .4, hall: .2 }); A.play('crowdHello', { gain: .35, when: A.now(.3) }); A.playSong('title', 'A', { delay: .55 }); A.say('t_open', { prio: 3, delay: .35, hall: .12 }); }; if (A.running) go(); else A.ctx.resume().then(go).catch(() => {}); show('title'); setTimeout(() => (gate.style.display = 'none'), 1000); if (/go=daily/.test(location.search)) act('daily'); }
async function boot() {
  applySet(); W.resize(); let au = false; A.init(true); requestAnimationFrame(frame);
  const audio = A.load((k) => { pa = k; prog(); }).then(() => A.loadMusic('title')).then(() => { au = true; ['over', 'result', nextSong(), 'record', 'rare'].reduce((p, n) => p.then(() => A.loadMusic(n)).catch(() => {}), Promise.resolve()); }).catch((e) => { console.warn('audio', e); });
  await Promise.all([W.load(BASE, (k) => { pw = k; prog(); }), document.fonts.ready.then(() => Promise.all(['Dela Gothic One', 'Yuji Boku', 'DotGothic16'].map((f) => document.fonts.load(`20px "${f}"`, '寿司曲')))).catch(() => {})]);
  W.setNeta(save.neta); W.mode = 'title'; W.begin(sim); W.fx.reduce = reduce(); W.ready = true; await Promise.race([audio, new Promise((r) => setTimeout(r, 15000))]); pa = pw = 1; prog();
  gate.classList.add('ready'); $('#sg-1').textContent = '営業中'; $('#sg-2').textContent = 'のれんをくぐる'; $('.ld').style.display = 'none';
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
boot().catch((e) => { console.error(e); $('#sg-1').textContent = '本日休業'; $('#sg-2').textContent = '読みこめませんでした。タップで再読みこみ'; gate.addEventListener('pointerdown', () => location.reload()); });
if (DEBUG) window.G = { get sim() { return sim; }, get st() { return st; }, set hold(v) { hold = v; }, get hold() { return hold; }, W, A, ui, save, act, tick, get run() { return run; }, get r() { return resultData; }, get photo() { return photo; }, perf };
