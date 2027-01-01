// Bundles src/ and copies public/ into dist/. `--serve` starts a local server on :5173.
import { build } from 'esbuild';
import { cpSync, mkdirSync, rmSync, readdirSync, statSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join, relative, extname } from 'node:path';
import { createServer } from 'node:http';
import { createHash } from 'node:crypto';
const root = new URL('..', import.meta.url).pathname, dist = join(root, 'dist');
rmSync(dist, { recursive: true, force: true }); mkdirSync(dist, { recursive: true });
cpSync(join(root, 'public'), dist, { recursive: true });
{ const L = readFileSync(join(root, 'CREDITS.md'), 'utf8').trim().split('\n'), T = L.filter((l) => l[0] === '|').slice(2).map((l) => l.split('|').slice(1, 4).map((x) => x.trim().replace(/`/g, ''))), P = L.slice(1).filter((l) => l && l[0] !== '|'); // the credits page is the licence file itself
  writeFileSync(join(root, 'src/credits.js'), 'export const CREDITS = ' + JSON.stringify(T.map(([a, b, c]) => `<div class="cd"><b>${a.replace(/（番号は.*?）/, '')}</b><span>${b}</span><i>${c}</i></div>`).join('') + P.map((x) => `<p>${x.replace(/`/g, '').replace(/（tools.*?）/, '')}</p>`).join('')) + ';\n'); }
await build({ entryPoints: [join(root, 'src/main.js')], bundle: true, minify: true, format: 'esm', target: 'es2022', splitting: true, entryNames: 'app', chunkNames: 'chunk-[name]', outdir: dist, legalComments: 'none' });
{ const p = join(dist, 'index.html'), f = join(root, 'tools/splash.html'); writeFileSync(p, readFileSync(p, 'utf8').replace('<!--SPLASH-->', existsSync(f) ? readFileSync(f, 'utf8').trim() : '').replaceAll('<!--LOGO-->', readFileSync(join(root, 'tools/logo.svg'), 'utf8'))); }
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [relative(dist, p)]; });
const files = walk(dist).filter((f) => f !== 'sw.js'); const h = createHash('sha1'); for (const f of files.sort()) h.update(f).update(readFileSync(join(dist, f)));
if (existsSync(join(dist, 'sw.js'))) { const v = h.digest('hex').slice(0, 10); const core = files.filter((f) => f !== 'index.html' && !/(icons\/(og|splash|shot|mask|mono)|chunk-rapier)/.test(f)); writeFileSync(join(dist, 'sw.js'), readFileSync(join(dist, 'sw.js'), 'utf8').replace('__VERSION__', v).replace('__FILES__', JSON.stringify(['./', ...core]))); }
console.log('dist', files.length, 'files', (files.reduce((a, f) => a + statSync(join(dist, f)).size, 0) / 1e6).toFixed(2), 'MB');
if (process.argv.includes('--serve')) {
  const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
  createServer((q, s) => { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; const f = join(dist, p); if (!f.startsWith(dist) || !existsSync(f)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': T[extname(f)] || 'application/octet-stream' }); s.end(readFileSync(f)); }).listen(+process.env.PORT || 5173, '127.0.0.1', () => console.log('http://127.0.0.1:' + (process.env.PORT || 5173)));
}
