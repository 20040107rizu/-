// What she may turn into. Every change is small; a night is long.
export const EVO = { // rarity 0 common 1 rare 2 legendary, max level, what it says at each level, how it changes her
  spd: { n: '高速はばたき', r: 0, m: 4, d: '飛ぶ速さ +15%', f: (s) => { s.spd *= 1.15; } },
  hush: { n: 'しのび羽', r: 0, m: 4, d: '羽音 −22%', f: (s) => { s.noise *= .78; } },
  suck: { n: '極太ストロー', r: 0, m: 4, d: '吸血の速さ +22%', f: (s) => { s.suck *= 1.22; } },
  cap: { n: 'のびる腹', r: 0, m: 4, d: 'はらの容量 +25%', f: (s) => { s.cap *= 1.25; } },
  lite: { n: '軽い胃ぶくろ', r: 0, m: 3, d: '満腹でも重くなりにくい', f: (s) => { s.weigh *= .72; } },
  numb: { n: 'しびれ唾液', r: 0, m: 3, d: '吸っても、かゆくなりにくい', f: (s) => { s.itch *= .78; } },
  leap: { n: 'バネの脚', r: 0, m: 2, d: '緊急離脱の勢い +25%', f: (s) => { s.leap *= 1.25; } },
  grip: { n: 'どっしり重心', r: 0, m: 2, d: '風に流されにくい', f: (s) => { s.wind *= .5; } },
  eye: { n: '複眼スロー', r: 1, m: 2, d: '手がせまると、時間がゆっくりになる', f: (s) => { s.slow += .22; } },
  vein: { n: '血管の地図', r: 1, m: 2, d: '太い血管が1つ増え、量も多い', f: (s) => { s.veins += 1; s.stock *= 1.2; } },
  twin: { n: 'ふたごのたまご', r: 1, m: 2, d: 'たまごの数 +25%', f: (s) => { s.egg *= 1.25; } },
  thrill: { n: '危険中毒', r: 1, m: 2, d: 'ギリギリ回避の倍率 +0.5', f: (s) => { s.thrill += .5; } },
  heal: { n: '脚が、生えた', r: 1, m: 9, d: '脚が2本もどる', f: () => {}, now: 'heal', need: (g) => g.legs < g.s.legs },
  deep: { n: '布団の住人', r: 1, m: 2, d: '布団に長くひそめて、警戒も早く下がる', f: (s) => { s.hide *= 1.5; s.calm *= 1.4; } },
  shell: { n: 'ご先祖の守り', r: 1, m: 2, d: '一晩に一度、平手をすり抜ける', f: (s) => { s.shield += 1; } },
  drip: { n: '空中産卵', r: 1, m: 2, d: '飛びながら、少しずつ得点が確定', f: (s) => { s.drip += .045; } },
  moon: { n: '月の子', r: 1, m: 1, d: '月明かりの中では、速くて静か', f: (s) => { s.moon = 1; } },
  last: { n: '背水の一匹', r: 2, m: 1, d: '脚が2本だけのとき、たまご2倍', f: (s) => { s.last = 1; } },
  ghost: { n: '分身の術', r: 2, m: 1, d: '離脱すると分身が残り、手をだます', f: (s) => { s.decoy = 1; } },
  gold: { n: '金の針', r: 2, m: 1, d: '太い血管から吸う量が2倍', f: (s) => { s.gold = 2; } },
  time: { n: '終わらない夏', r: 2, m: 1, d: '夜が12秒長くなる', f: (s) => { s.night += 12; } },
};
export const base = () => ({ spd: 1, noise: 1, suck: 1, cap: 30, weigh: 1, itch: 1, leap: 1, wind: 1, slow: 0, veins: 0, stock: 1, egg: 1, thrill: 0, hide: 1, calm: 1, shield: 0, drip: 0, moon: 0, last: 0, decoy: 0, gold: 1, night: 0, legs: 3 });
export const GENE = [ // what stays in the blood between lives
  { k: 'spd', n: '飛行速度', d: 1.06 }, { k: 'noise', n: '静音性', d: .92 }, { k: 'suck', n: '吸血速度', d: 1.08 }, { k: 'cap', n: '最大容量', d: 1.10 }];
export const COST = [600, 1500, 3500, 7000, 13000];
export const KIND = {
  ie: { n: 'アカイエカ', d: 'くせのない、ふつうの蚊', need: null, tint: null, f: () => {} },
  shima: { n: 'ヒトスジシマカ', d: '速い。でも、うるさい', need: ['neda', '会社員の夜をこえる'], tint: [.42, .46, .56, .75], f: (s) => { s.spd *= 1.2; s.noise *= 1.3; } },
  oo: { n: 'トワダオオカ', d: 'おおぐい。脚は遅い', need: ['yama', '力士の夜をこえる'], tint: [.18, .62, .72, .72], f: (s) => { s.cap *= 1.45; s.spd *= .88; } },
  yurei: { n: 'ユウレイカ', d: 'とても静か。脚は4本', need: ['gen', '達人の夜をこえる'], tint: [1.5, 1.65, 1.9, .8], f: (s) => { s.noise *= .55; s.itch *= .85; s.legs = 2; } },
  meka: { n: 'メカモスキート', d: '離脱が速く、守り1つ。静かではない', need: ['robo', 'ロボットの夜をこえる'], tint: [1.5, 1.02, .25, .8], f: (s) => { s.leap *= 1.35; s.shield += 1; s.noise *= 1.2; } },
};
export function draw(g, R, n = 3) { const L = Object.keys(EVO).filter((k) => (g.up[k] || 0) < EVO[k].m && (!EVO[k].need || EVO[k].need(g))), W = (k) => [10, 4.6, 1.5][EVO[k].r] * (k === 'heal' ? 2.2 : 1), o = []; while (o.length < n && L.length) { const k = R.weighted(L.map((x) => [x, W(x)])); o.push(k); L.splice(L.indexOf(k), 1); } return o; }
