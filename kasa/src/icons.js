// Forecast-map symbols, drawn by hand as paths on a 100 x 100 grid.

const umb = (x = 0, y = 0, s = 1, f = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M50 10v6M14 50a36 35 0 0 1 72 0c-4-6-10-6-14 0-4-7-18-7-22 0-4-7-18-7-22 0-4-6-10-6-14 0z" fill="${f}" stroke="${f}" stroke-width="4" stroke-linejoin="round"/><path d="M50 48v32a8 8 0 0 1-16 0" fill="none" stroke="${f}" stroke-width="6" stroke-linecap="round"/></g>`;
const man = (x, y, s, f = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${f}" stroke="${f}" stroke-linecap="round" stroke-linejoin="round"><circle cx="52" cy="20" r="11" stroke="none"/><path d="M50 36 44 60 58 74 52 92M44 60 32 74 18 72M50 38 32 46 26 58M50 38 66 50 78 44" fill="none" stroke-width="10"/></g>`;
const BODY = {
  spin: umb(12, 22, .76) + '<path d="M16 40C10 16 40 4 62 8M84 40c3 12-1 20-6 26" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M58-1 72 11 56 18zM88 62 72 76 70 58z" fill="#fff"/>',
  giant: umb(-2, -6, 1.04) + '<path d="M80 92V66M69 76l11-12 11 12M20 92V66M9 76l11-12 11 12" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>',
  thunder: '<path d="M58 6 22 54h22L34 94l44-54H54z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>',
  fake: umb(-4, 2, .86) + '<path d="M66 60q0-12 12-12t12 11q0 8-8 11-4 2-4 7" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="78" cy="89" r="5" fill="#fff"/>',
  dummy: man(-10, 4, .84, '#ffffff88') + man(18, 4, .84),
};
const COL = { spin: ['#28b4ff', '#0b63c8'], giant: ['#ff6a4a', '#c81e1e'], thunder: ['#ffc928', '#e07a00'], fake: ['#b070ff', '#6a2ad0'], dummy: ['#3ad88a', '#0f8a58'] };
const wrap = (b, v = '0 0 100 100') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}">${b}</svg>`; let gid = 0;
const cloud = (f = '#fff', y = 0) => `<path transform="translate(0 ${y})" d="M26 58a17 17 0 0 1 2-34 24 24 0 0 1 45-3 18.500 18.500 0 0 1 3 37z" fill="${f}"/>`; const drops = (n, s = 0, c = '#5cc8ff') => Array.from({ length: n }, (_, i) => `<path d="M${22 + i * 56 / (n - 1)} ${68 + (i % 2) * 6}l${-6 - s} ${18}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`).join('');
const W = { yudachi: '<circle cx="70" cy="24" r="17" fill="#ffb020"/>' + cloud('#fff', 4) + drops(3), ooame: cloud('#dfe9f5') + drops(5), raiu: cloud('#aebfd6', -4) + '<path d="M52 50 36 76h13l-6 20 24-30H53l8-16z" fill="#ffd21a"/>' + drops(2), boufu: cloud('#c8d6e6', -4) + '<path d="M10 66h52a9 9 0 1 0-9-10M18 80h62a9 9 0 1 1-9 10" fill="none" stroke="#5cc8ff" stroke-width="7" stroke-linecap="round"/>', yoru: '<path d="M78 8a22 22 0 1 0 14 34A19 19 0 0 1 78 8z" fill="#ffe27a"/>' + cloud('#8fa4c8', 6) + drops(5), tenki: '<g stroke="#ffb020" stroke-width="6" stroke-linecap="round"><circle cx="50" cy="38" r="19" fill="#ffb020"/><path d="M50 6v6M18 38h6M76 38h6M27 15l4 4M73 15l-4 4"/></g>' + drops(4) };
export const SVG = {
  disc: (k) => { const [a, b] = COL[k], g = 'g' + gid++; return `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 100 100"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="100" height="100" fill="#fff"/><circle cx="50" cy="50" r="44" fill="url(#${g})"/><g transform="translate(20 20) scale(.6)">${BODY[k]}</g></svg>`; },
  power: (k) => wrap(BODY[k]), weather: (k) => wrap(W[k]), col: (k) => COL[k], umb: (f) => wrap(umb(0, 0, 1, f)), drop: wrap('<path d="M50 6C66 34 80 48 80 64a30 30 0 0 1-60 0C20 48 34 34 50 6z" fill="#38b8ff"/><path d="M34 62a16 16 0 0 0 12 16" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>'),
};
