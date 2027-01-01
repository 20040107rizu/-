// Cut from the same silver strip: straight edges, one weight.
const S = (d, v = '0 0 48 48') => `<svg viewBox="${v}">${d}</svg>`, p = (d, c = '') => `<path d="${d}"${c ? ` class="${c}"` : ''}/>`;
export const ICON = {
  pause: S(p('M17 11v26M31 11v26')), back: S(p('M30 9L15 24l15 15')), star: S(p('M24 4l6 13 14 1.7-10 9.7 2.7 14L24 35.4 11.3 42.4 14 28.4 4 18.7 18 17z', 'f')), lock: S(p('M11 22h26v19H11z', 'f') + p('M16 22v-7c0-11 16-11 16 0v7')), check: S(p('M9 25l11 11 20-24')),
  tape: S(p('M14 4c-8 8 18 10 12 19s-20 8-10 21', 'w') + p('M24 4c-8 8 18 10 12 19s-20 8-10 21', 'w')), ticket: S(p('M4 14h40v6c-5 0-5 8 0 8v6H4v-6c5 0 5-8 0-8z', 'f') + p('M31 15v18', 'd')), shirt: S(p('M17 7L5 14l5 9 5-2.5V41h18V20.5l5 2.5 5-9-12-7c-2 6-12 6-14 0z', 'f')), pen: S(p('M21 4h6v27h-6z', 'f') + p('M20 31h8v13h-8z')), eye: S(p('M4 24c10-15 30-15 40 0-10 15-30 15-40 0z') + p('M24 17a7 7 0 110 14 7 7 0 010-14z', 'f')), up: S(p('M24 42V8M10 22L24 8l14 14')),
};
