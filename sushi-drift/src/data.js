// Neta (cars), titles, achievements, causes of death. All text is player-facing Japanese.
export const NETA = {
  maguro: { name: '鮪', yomi: 'まぐろ', tex: 'neta_maguro', mesh: 'n_maguro', base: 'shari', sheen: 0xff5060, desc: '赤身。基本にして頂点。くせがない。', spec: { grip: 1, turn: 1, dry: 1, score: 1 }, bars: [3, 3, 3], need: null },
  tamago: { name: '玉子', yomi: 'たまご', tex: 'neta_tamago', mesh: 'n_tamago', base: 'shari', belt: 1, wingY: .16, sheen: 0xffe080, rough: .42, coat: .5, desc: '海苔のシートベルトを標準装備。安定感は抜群だが、稼ぎは控えめ。', spec: { grip: 1.3, turn: .97, dry: .82, score: .85 }, bars: [5, 4, 2], need: { total: 15000 } },
  salmon: { name: 'サーモン', yomi: 'さーもん', tex: 'neta_salmon', mesh: 'n_salmon', base: 'shari', sheen: 0xffb080, desc: '脂で滑る。滑るから、稼げる。', spec: { grip: .78, turn: 1.05, dry: 1, score: 1.18 }, bars: [2, 3, 4], need: { total: 50000 } },
  ebi: { name: '海老', yomi: 'えび', tex: 'neta_ebi', mesh: 'n_ebi', base: 'shari', jiggle: 1.5, sheen: 0xffc0a0, wing: false, desc: '尻尾がリアウイング。曲がりすぎに注意。', spec: { grip: 1.05, turn: 1.10, dry: .95, score: 1.12 }, bars: [3, 4, 3], need: { ach: 'flip3' } },
  kappa: { name: 'かっぱ巻き', yomi: 'かっぱまき', mesh: 'n_kappa', base: null, wing: false, roll: 1, jiggle: 0, desc: '円柱。タイヤという概念に最も近い寿司。', spec: { grip: .9, turn: 1, dry: .72, score: 1 }, bars: [3, 5, 3], need: { total: 120000 } },
  ikura: { name: 'いくら', yomi: 'いくら', mesh: 'n_ikura', base: 'gunkan', wingY: .10, jiggle: .5, magnet: 1, desc: '仲間を呼ぶ。道に落ちたいくらが寄ってくる。', spec: { grip: 1, turn: 1, dry: 1.12, score: 1.05, magnet: 1 }, bars: [3, 2, 4], need: { ikura: 500 } },
  anago: { name: '穴子', yomi: 'あなご', tex: 'neta_anago', mesh: 'n_anago', base: 'shari', rough: .22, wingY: .02, sheen: 0xc06020, desc: '長い。とにかく長い。甘いタレでグリップが利く。', spec: { grip: 1.35, turn: .93, dry: .9, score: 1.1 }, bars: [5, 3, 3], need: { rareSeen: 1 } },
  otoro: { name: '大トロ', yomi: 'おおとろ', tex: 'neta_otoro', mesh: 'n_otoro', base: 'shari', jiggle: 1.7, sheen: 0xffd0c8, desc: 'すぐ溶ける。だが伝票の桁が変わる。', spec: { grip: .85, turn: 1.04, dry: 1.38, score: 1.5 }, bars: [2, 1, 5], need: { best: 60000 } },
  uni: { name: '雲丹', yomi: 'うに', mesh: 'n_uni', base: 'gunkan', wingY: .10, jiggle: .8, desc: 'とろける操縦性。レア演出に好かれる体質。', spec: { grip: .95, turn: 1.02, dry: 1.2, score: 1.28 }, bars: [3, 2, 4], need: { ach: 'fever3' } },
  hamburg: { name: 'ハンバーグ', yomi: 'はんばーぐ', tex: 'neta_hamburg', mesh: 'n_hamburg', base: 'shari', wingY: .18, rough: .5, coat: .45, sheen: 0x804020, desc: '寿司かどうかで店が割れた。重い。強い。', spec: { grip: 1.18, turn: .96, dry: .78, score: 1.12 }, bars: [4, 5, 3], need: { deaths: 6 } },
  pudding: { name: 'プリン', yomi: 'ぷりん', mesh: 'n_pudding', base: null, wingY: .30, jiggle: 2.6, desc: '寿司ではない。だが回っている。', spec: { grip: .72, turn: 1.12, dry: .95, score: 1.35 }, bars: [1, 3, 5], need: { total: 600000 } },
  gold: { name: '金箔鮪', yomi: 'きんぱくまぐろ', tex: 'neta_gold', mesh: 'n_gold', base: 'shari', metal: .92, rough: .24, coat: .4, bump: 2, desc: '味は同じ。値段だけが違う。', spec: { grip: 1.05, turn: 1.03, dry: 1.1, score: 1.7 }, bars: [3, 2, 5], need: { best: 150000 } },
};
export const NETA_KEYS = Object.keys(NETA);

export const TITLES = [ // by best bill
  [0, '皿洗い'], [1000, '出前持ち'], [3500, '見習い'], [8000, 'シャリ炊き三年'], [15000, '握り八年'], [28000, '二番板'], [45000, '板前'], [70000, '回転の申し子'], [100000, '曲がり大将'], [150000, '遠心力を忘れた者'], [220000, '寿司そのもの'], [350000, '銀河の一貫'],
];
export const titleOf = (best) => { let t = TITLES[0]; for (const x of TITLES) if (best >= x[0]) t = x; return t[1]; };

export const DEATHS = {
  outside: { name: '遠心力', text: '曲がりきれず、醤油へ。', stamp: '落' }, inside: { name: '曲がりすぎ', text: '攻めすぎた。悔いはない。', stamp: '攻' },
  hashi: { name: 'お客様', text: '食べられた。寿司としては正しい。', stamp: '食' }, dry: { name: '乾燥', text: 'カピカピになり、下げられた。', stamp: '乾' },
  bump: { name: '追突', text: '前方不注意。皿が三枚割れた。', stamp: '突' }, soku: { name: '即落ち', text: '開店から5秒。', stamp: '早' },
  shoumei: { name: '停電', text: '暗くて見えなかった。店のせい。', stamp: '暗' }, moetsuki: { name: '燃え尽き', text: '炙りの直後、気が抜けた。', stamp: '灰' },
  shinkansen: { name: 'よそ見', text: '新幹線を見ていて落ちた。', stamp: '旅' }, tuna: { name: '本マグロの気迫', text: '一本に見とれ、レーンを忘れた。', stamp: '鮪' },
  record: { name: '満足死', text: '自己ベストを抜いた、その瞬間だった。', stamp: '満' },
};
export function classify(sim, best) {
  const o = sim.over; if (o.cause === 'dry') return 'dry'; if (o.cause === 'hashi') return 'hashi'; if (o.cause === 'bump') return 'bump';
  if (sim.t < 5.5) return 'soku'; if (best > 5000 && sim.score > best && sim.score < best * 1.06) return 'record';
  if (o.rare === 'blackout') return 'shoumei'; if (o.rare === 'shinkansen') return 'shinkansen'; if (o.rare === 'tuna') return 'tuna';
  if (sim.lastFeverEnd !== undefined && sim.t - sim.lastFeverEnd < 3) return 'moetsuki'; return o.cause;
}

export const ACH = {
  first: ['初めての一貫', '寿司を曲げる'], kin1: ['金の皿', '金皿を1枚積む'], kin10: ['金皿の塔', '金皿を累計10枚'], combo10: ['十皿連続', '10コンボ'], combo30: ['止まらない回転', '30コンボ'],
  flip3: ['切り返しの極意', '1回のドリフトで2回切り返す'], long: ['長いおつきあい', '6秒以上曲がり続ける'], save1: ['まだ落ちてない', 'ギリギリから生還'], save5: ['崖っぷちの常連', '1プレイで5回生還'],
  hashi5: ['箸をよける寿司', '1プレイで5回ニアミス'], fever1: ['炙られて一人前', '炙りフィーバーに入る'], fever3: ['三度炙り', '1プレイで3回フィーバー'], tuna: ['一本来た', '本マグロ降臨に遭遇'], train: ['特急レーン', '新幹線に遭遇'], dark: ['営業停電中', '停電に遭遇'],
  d1000: ['千メートルの一貫', '1000m走る'], d3000: ['隣町の寿司', '3000m走る'], deaths6: ['死因コレクター', '死因を6種類集める'], daily: ['日替わり常連', 'デイリーを3日遊ぶ'], pudding: ['寿司とは', 'プリンで1万円を超える'],
};

export const DAILY = [
  { id: 'hashi', name: '満席の日', desc: '箸がやたら多い', mod: { hashi: 1 } }, { id: 'narrow', name: '節約の日', desc: 'レーンが細い', mod: { narrow: 1 } }, { id: 'dry', name: '乾燥注意報', desc: '乾くのが速い', mod: { dry: 1.45 } },
  { id: 'wasabi', name: 'わさび祭り', desc: 'わさびが山ほど出る', mod: { wasabi: 1 } }, { id: 'rare', name: '大将の気まぐれ', desc: '珍事が起きやすい', mod: { rare: 1 } },
];
export function dailyInfo(now = new Date()) {
  const d = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate(); let h = Math.imul(d, 2654435761) >>> 0; h = (h ^ (h >>> 15)) >>> 0; const rule = DAILY[h % DAILY.length]; const keys = NETA_KEYS; const neta = keys[(h >>> 8) % keys.length];
  return { key: String(d), seed: h, rule, neta, targets: [8000, 25000, 60000] };
}
