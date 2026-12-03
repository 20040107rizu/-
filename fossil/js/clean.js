// クリーニング: 岩をハンマーとドリルでけずって化石を取り出すミニゲーム
(function () {
  const G = 64;           // 岩のマス目（64×64）
  const PX = 384;         // 描く大きさ
  let st = null;

  function start(spId, part, area, onDone) {
    const up = Game.S.up;
    const fossil = Art.fossilCanvas(spId, part, PX);
    // 化石の形（マスごと）
    const small = document.createElement('canvas'); small.width = small.height = G;
    const sg = small.getContext('2d'); sg.drawImage(fossil, 0, 0, G, G);
    const alpha = sg.getImageData(0, 0, G, G).data;
    const isF = new Uint8Array(G * G); let nF = 0;
    for (let i = 0; i < G * G; i++) if (alpha[i * 4 + 3] > 60) { isF[i] = 1; nF++; }
    // 岩のかたまり（でこぼこの円）と厚さ
    const r = Art.rng(Art.hash(spId + part + Date.now()));
    const bumps = Array.from({ length: 7 }, () => [r() * 6.28, 1.5 + r() * 2.5, r() * 6.28]);
    const depth = new Float32Array(G * G), dmg = new Float32Array(G * G), noise = new Float32Array(G * G);
    for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) {
      const i = y * G + x, dx = x - G / 2 + 0.5, dy = y - G / 2 + 0.5, a = Math.atan2(dy, dx);
      let R = 29; for (const [p, amp, ph] of bumps) R += Math.sin(a * Math.round(p + 1) + ph) * amp * 0.5;
      const d = Math.hypot(dx, dy);
      noise[i] = r();
      if (d < R || isF[i]) depth[i] = 0.9 + r() * 0.3 + Math.sin(x * 0.3 + bumps[0][2]) * 0.3 + Math.cos(y * 0.25) * 0.25 + (isF[i] ? 0.5 : 0) + Math.max(0, (R - d) / R) * 1.1;
    }
    const time = 45 + up.time * 10;
    st = { spId, part, area, onDone, fossil, isF, nF, depth, dmg, noise, tool: 'drill', time, left: time, down: null, parts: [], shake: 0, ended: false, last: performance.now() };

    const sp = DATA.species(spId);
    document.getElementById('cleanTitle').textContent = `${DATA.PARTS[part].name}の化石（？？？）`;
    document.getElementById('cleanHint').textContent = 'ハンマーで大きくわって、ドリルで化石のまわりをていねいにけずろう。化石を強くたたくと傷がつくよ！';
    setTool('drill');
    Game.show('clean');
    sp; // 名前は取り出してからのお楽しみ
    requestAnimationFrame(loop);
  }

  function setTool(t) {
    if (!st) return;
    st.tool = t;
    document.querySelectorAll('#clean .tool').forEach(b => b.classList.toggle('on', b.dataset.tool === t));
  }

  const drillR = () => (Game.S.up.drill >= 2 ? 3.2 : 2.4);

  function hitAt(cx, cy, kind) {
    const { depth, dmg, isF } = st;
    const up = Game.S.up;
    const R = kind === 'hammer' ? 6 : drillR();
    let broke = 0;
    for (let y = Math.floor(cy - R); y <= cy + R; y++) for (let x = Math.floor(cx - R); x <= cx + R; x++) {
      if (x < 0 || y < 0 || x >= G || y >= G) continue;
      const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > R) continue;
      const i = y * G + x, k = 1 - d / R;
      const before = depth[i];
      if (kind === 'hammer') {
        if (isF[i] && before <= 0) dmg[i] = Math.min(1, dmg[i] + (up.hammer >= 2 ? 0.14 : 0.24) * (0.4 + k));
        else if (isF[i] && before < 1) dmg[i] = Math.min(1, dmg[i] + 0.05);
        depth[i] = Math.max(0, before - (1.0 + 2.0 * k));
      } else {
        if (isF[i] && before <= 0) dmg[i] = Math.min(1, dmg[i] + 0.006 * k);
        depth[i] = Math.max(0, before - 0.45 * (0.4 + k));
      }
      if (before > 0 && depth[i] === 0) broke++;
    }
    return broke;
  }

  function measure() {
    let ex = 0, hurt = 0;
    for (let i = 0; i < G * G; i++) if (st.isF[i]) { if (st.depth[i] <= 0) ex++; hurt += st.dmg[i]; }
    const exposed = ex / st.nF, health = 1 - hurt / st.nF;
    const score = Math.max(5, Math.round(100 * Math.min(1, exposed / 0.95) ** 1.3 * health ** 1.5));
    return { exposed, health, score };
  }

  function pos(e) {
    const c = document.getElementById('cleanCanvas'), b = c.getBoundingClientRect();
    return [(e.clientX - b.left) / b.width * G, (e.clientY - b.top) / b.height * G];
  }

  function onDown(e) {
    if (!st || st.ended) return;
    e.preventDefault();
    const [x, y] = pos(e);
    if (st.tool === 'hammer') {
      hitAt(x, y, 'hammer'); st.shake = 8; Sfx.play('hammer');
      for (let k = 0; k < 10; k++) st.parts.push({ x, y, vx: (Math.random() - 0.5) * 1.6, vy: -Math.random() * 1.6, life: 30 });
    } else { st.down = [x, y]; try { e.target.setPointerCapture(e.pointerId); } catch (_) {} }
  }
  function onMove(e) { if (st && st.down) { e.preventDefault(); st.down = pos(e); } }
  function onUp() { if (st) st.down = null; }

  // 岩を描く: 厚いほど暗く、まわりはぼかす
  const rockC = document.createElement('canvas'); rockC.width = rockC.height = PX;
  const shadeC = document.createElement('canvas'); shadeC.width = shadeC.height = G;
  function drawRock(ctx) {
    const { depth, noise, area } = st;
    const sg = shadeC.getContext('2d'), im = sg.createImageData(G, G);
    const base = parseInt(DATA.AREAS.find(a => a.id === area).rock.slice(1), 16);
    const tex = Art.img('rock/' + area);
    for (let i = 0; i < G * G; i++) {
      const d = depth[i];
      if (d <= 0) continue;
      const k = tex ? Math.max(0.45, 1.15 - d * 0.16) : Math.max(0.3, 1.3 - d * 0.22) * (0.85 + noise[i] * 0.3);
      const layer = Math.floor(d);
      const stripe = layer % 2 ? 0.86 : 1;
      if (tex) { im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = Math.min(255, 255 * k * stripe); }
      else { im.data[i * 4] = ((base >> 16) & 255) * k * stripe; im.data[i * 4 + 1] = ((base >> 8) & 255) * k * stripe; im.data[i * 4 + 2] = (base & 255) * k * stripe; }
      im.data[i * 4 + 3] = d < 0.35 ? 255 * d / 0.35 : 255;
    }
    sg.putImageData(im, 0, 0);
    const rg = rockC.getContext('2d');
    rg.globalCompositeOperation = 'source-over'; rg.clearRect(0, 0, PX, PX);
    rg.imageSmoothingEnabled = true;
    if (tex) {
      rg.drawImage(tex, 0, 0, PX, PX);
      rg.globalCompositeOperation = 'multiply'; rg.drawImage(shadeC, 0, 0, PX, PX);
      rg.globalCompositeOperation = 'destination-in'; rg.drawImage(shadeC, 0, 0, PX, PX);
    } else rg.drawImage(shadeC, 0, 0, PX, PX);
    rg.globalCompositeOperation = 'source-over';
    ctx.drawImage(rockC, 0, 0);
  }

  function loop(now) {
    if (!st || st.ended) return;
    const dt = Math.min(0.05, (now - st.last) / 1000); st.last = now;
    st.left -= dt;
    if (st.down) { hitAt(st.down[0], st.down[1], 'drill'); if (Math.random() < 0.3) Sfx.play('drill'); if (Math.random() < 0.4) st.parts.push({ x: st.down[0], y: st.down[1], vx: (Math.random() - 0.5) * 0.8, vy: -Math.random() * 0.8, life: 14 }); }

    const c = document.getElementById('cleanCanvas'), ctx = c.getContext('2d');
    ctx.save();
    ctx.clearRect(0, 0, PX, PX);
    if (st.shake > 0) { ctx.translate((Math.random() - 0.5) * st.shake, (Math.random() - 0.5) * st.shake); st.shake *= 0.8; if (st.shake < 0.5) st.shake = 0; }
    // 台
    ctx.fillStyle = '#2b2118'; ctx.fillRect(-10, -10, PX + 20, PX + 20);
    ctx.fillStyle = 'rgba(255,255,255,0.04)'; for (let i = 0; i < PX; i += 24) ctx.fillRect(i, 0, 12, PX);
    ctx.drawImage(st.fossil, 0, 0);
    // 傷
    const cs = PX / G;
    for (let i = 0; i < G * G; i++) if (st.isF[i] && st.dmg[i] > 0.15) {
      ctx.fillStyle = `rgba(70,30,10,${Math.min(0.75, st.dmg[i])})`;
      ctx.fillRect((i % G) * cs, Math.floor(i / G) * cs, cs, cs);
    }
    drawRock(ctx);
    // 岩のかけら
    ctx.fillStyle = '#c9b48a';
    st.parts = st.parts.filter(p => (p.x += p.vx, p.y += p.vy, p.vy += 0.12, --p.life > 0));
    for (const p of st.parts) ctx.fillRect(p.x * cs - 3, p.y * cs - 3, 6, 6);
    if (st.down && st.tool === 'drill') { ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(st.down[0] * cs, st.down[1] * cs, drillR() * cs, 0, 7); ctx.stroke(); }
    ctx.restore();

    const m = measure();
    document.getElementById('cleanTime').textContent = Math.max(0, Math.ceil(st.left));
    document.getElementById('cleanTimeBar').style.width = Math.max(0, st.left / st.time * 100) + '%';
    document.getElementById('cleanExposed').textContent = Math.round(m.exposed * 100);
    document.getElementById('cleanHealth').textContent = Math.round(m.health * 100);
    document.getElementById('cleanHealthBar').style.width = m.health * 100 + '%';
    if (st.left <= 0) return finish();
    requestAnimationFrame(loop);
  }

  async function finish() {
    if (!st || st.ended) return;
    st.ended = true; st.down = null;
    const m = measure();
    const rank = m.score >= 90 ? 'S' : m.score >= 75 ? 'A' : m.score >= 50 ? 'B' : 'C';
    const sp = DATA.species(st.spId);
    Sfx.play(m.score >= 50 ? 'found' : 'bad');
    const box = document.getElementById('cleanResult');
    box.innerHTML = '';
    const cv = Art.fossilCanvas(st.spId, st.part, 200); cv.className = 'resFossil';
    box.append(cv, Game.el('div', 'resName', `${sp.name}の${DATA.PARTS[st.part].name}`),
      Game.el('div', 'resScore', `<span class="rank r${rank}">${rank}</span> ${m.score}点`),
      Game.el('div', 'resSub', `出てきた: ${Math.round(m.exposed * 100)}%　化石の状態: ${Math.round(m.health * 100)}%`));
    const msgs = Game.addPart(st.spId, st.part, m.score);
    if (st.part === 'head' && msgs[0].includes('ふっかつ')) {
      const im = Game.el('img', 'reviveImg'); im.src = Art.creatureURL(st.spId);
      box.append(im);
      Sfx.play('win');
    }
    for (const t of msgs) box.append(Game.el('p', 'resMsg', t));
    const ok = Game.el('button', 'big', 'OK'); box.append(ok);
    box.classList.add('on');
    const done = st.onDone;
    ok.onclick = () => { box.classList.remove('on'); st = null; done && done(); };
  }

  function init() {
    const c = document.getElementById('cleanCanvas');
    c.width = c.height = PX;
    c.addEventListener('pointerdown', onDown);
    c.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    document.querySelectorAll('#clean .tool').forEach(b => b.onclick = () => { setTool(b.dataset.tool); Sfx.play('tap'); });
    document.getElementById('cleanDone').onclick = () => finish();
  }

  window.Clean = { start, init, _st: () => st, _hit: (x, y, k) => hitAt(x, y, k), _measure: () => measure() };
})();
