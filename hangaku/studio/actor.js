// How a president bends: one number (0..180 degrees) becomes a whole-body pose.
// 0-95 from the hips, 95-140 down onto the knees, beyond that the forehead goes looking for the floor below the floor.
import * as THREE from 'three'; import { clamp, lerp, smooth } from '../src/rng.js';
const V = () => new THREE.Vector3(), D = Math.PI / 180, q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), pq = new THREE.Quaternion(), rq = new THREE.Quaternion(), e1 = new THREE.Euler();
const A = V(), B = V(), C = V(), T = V(), X = V(), P = V(), M1 = new THREE.Matrix4(), M2 = new THREE.Matrix4(), Ro = V(), Sc = V();
// keyframes along the angle: hip height & back shift (model units), hip pitch, spine pitch, neck, feet back, knee width, hand target (side, up, forward), hand flatness
const K = [
  { a: 0, y: 0, z: 0, hip: 0, sp: 0, nk: 0, fz: 0, fy: 0, toe: 0, h: [2.15, 6.9, .25], fl: 0 },
  { a: 15, y: 0, z: -.22, hip: 9, sp: 5, nk: 4, fz: 0, fy: 0, toe: 0, h: [2.05, 6.75, .5], fl: 0 },
  { a: 45, y: -.05, z: -.75, hip: 31, sp: 14, nk: 6, fz: 0, fy: 0, toe: 0, h: [1.8, 6.1, .85], fl: 0 },
  { a: 90, y: -.2, z: -1.35, hip: 64, sp: 28, nk: 8, fz: 0, fy: 0, toe: 0, h: [1.35, 4.6, .8], fl: 0 },
  { a: 106, y: -2.9, z: -1.5, hip: 60, sp: 30, nk: 2, fz: -1.2, fy: .5, toe: 40, h: [1.7, 2.6, 2.2], fl: .4 },
  { a: 122, y: -6.2, z: -2.2, hip: 62, sp: 34, nk: 0, fz: -4.9, fy: .45, toe: 78, h: [2.1, .25, 4.0], fl: 1 },
  { a: 135, y: -6.9, z: -2.3, hip: 76, sp: 38, nk: 4, fz: -5.4, fy: .35, toe: 82, h: [2.3, .22, 4.4], fl: 1 },
  { a: 150, y: -5.2, z: -1.2, hip: 98, sp: 40, nk: 6, fz: -5.2, fy: .5, toe: 60, h: [2.6, .22, 4.2], fl: 1 },
  { a: 172, y: -1.1, z: .2, hip: 134, sp: 30, nk: 2, fz: -3.4, fy: .7, toe: 38, h: [2.7, .2, 2.4], fl: 1 },
  { a: 180, y: -.5, z: .5, hip: 142, sp: 30, nk: 0, fz: -3.0, fy: .8, toe: 38, h: [2.8, .2, 2.0], fl: 1 } ];
const mixK = (a) => { let i = 0; while (i < K.length - 2 && K[i + 1].a < a) i++; const p = K[i], q = K[i + 1], t = smooth((a - p.a) / (q.a - p.a)), l = clamp((a - p.a) / (q.a - p.a), 0, 1), u = a < 95 ? l : t; const o = {}; for (const k in p) o[k] = k === 'h' ? p.h.map((v, j) => lerp(v, q.h[j], u)) : lerp(p[k], q[k], u); return o; };
function aim(p, up, lo, end, tg, pole) { // two-bone reach in root space
  const u = p.b[up], l = p.b[lo], r = p.rest; p.root.updateMatrixWorld(true); p.root.matrixWorld.decompose(P, rq, Sc); const s = Sc.x;
  u.matrixWorld.decompose(A, q1, Ro); const l1 = r[lo].distanceTo(r[up]) * s, l2 = r[end].distanceTo(r[lo]) * s; T.copy(tg).multiplyScalar(s).applyQuaternion(rq).add(P); X.copy(T).sub(A); let d = X.length(); const m = (l1 + l2) * .9995; d = clamp(d, Math.abs(l1 - l2) * 1.05, m); X.normalize();
  const ca = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), pl = B.copy(pole).applyQuaternion(rq); pl.addScaledVector(X, -pl.dot(X)).normalize(); C.copy(X).multiplyScalar(ca * l1).addScaledVector(pl, Math.sqrt(1 - ca * ca) * l1); const kn = C.clone().add(A), end2 = X.clone().multiplyScalar(d).add(A);
  const set = (b, from, to, dir) => { const rd = V().copy(r[to]).sub(r[from]).normalize().applyQuaternion(rq); q1.setFromUnitVectors(rd, dir).multiply(rq); b.parent.getWorldQuaternion(pq); b.quaternion.copy(pq.invert().multiply(q1)); b.updateMatrixWorld(true); };
  set(u, up, lo, C.normalize()); set(l, lo, end, end2.sub(kn).normalize());
}
const basis = (f, n) => { const z = f.clone().normalize(), x = V().crossVectors(n, z).normalize(), y = V().crossVectors(z, x); return M1.makeBasis(x, y, z).clone(); };
export class Actor {
  constructor(p, o = {}) { this.p = p; this.o = o; this.ang = 0; this.t = Math.random() * 9; this.shake = 0; this.breath = 1; this.offs = { x: 0, y: 0, z: 0, yaw: 0, roll: 0, pitch: 0 }; this.prone = 0; this.lookY = 0; this.lookX = 0; this.sink = 0;
    this.hb = {}; for (const s of ['l', 'r']) { const r = p.rest, f = V().copy(r['middle_01_' + s]).sub(r['hand_' + s]), a = V().copy(r['index_01_' + s]).sub(r['pinky_01_' + s]); const n = V().crossVectors(f, a); if (s === 'r') n.negate(); this.hb[s] = basis(f, n); } }
  pose(ang, dt = 0) {
    const p = this.p, b = p.b, k = mixK(clamp(ang, 0, 180)), pr = this.prone; if (this.o.seat) { k.y = -4.5; k.z = 0; k.hip = -4; k.sp = 14; k.fz = 4.1; } this.t += dt; this.ang = ang; const br = Math.sin(this.t * 1.7) * .012 * this.breath, tr = this.shake, n = (i) => Math.sin(this.t * (31 + i * 5.3) + i * 2) * tr;
    const hip = lerp(k.hip, 88, pr) * D, sp = lerp(k.sp, 2, pr) * D, o = this.offs; const flat = clamp((ang - 118) / 12, 0, 1);
    b.pelvis.position.set(p.home.x, lerp(p.home.y + k.y * (p.home.y / 9.4), 1.25, pr), p.home.z + lerp(k.z, -1.5, pr)); p.rot('pelvis', hip + n(1) * .006, 0, n(2) * .004);
    p.rot('spine_01', sp * .36 + br); p.rot('spine_02', sp * .36 + br); p.rot('spine_03', sp * .28, n(3) * .008); const nod = this.lookX; p.rot('neck_01', k.nk * D * .6 + nod * .45, this.lookY * .45, 0); p.rot('head', k.nk * D * .4 + nod * .55 + n(4) * .012, this.lookY * .55, n(5) * .012);
    if (pr > 0) p.addRot('head', -.5 * pr);
    p.rot('clavicle_l', 0, 0, .05 * flat); p.rot('clavicle_r', 0, 0, -.05 * flat);
    const ay = p.rest.foot_l.y, w = 1 + flat * .5;
    for (const s of ['l', 'r']) { const m = s === 'l' ? 1 : -1; const fx = p.rest['foot_' + s].x * lerp(.72, 1, flat) * (this.o.wide || 1);
      T.set(fx, lerp(ay + k.fy, .5, pr), p.rest['foot_' + s].z + lerp(k.fz, -10.2, pr)); aim(p, 'thigh_' + s, 'calf_' + s, 'foot_' + s, T.clone(), V().set(m * .12 * w, flat * -.6 * (1 - clamp((ang - 150) / 20, 0, 1)), 1)); this.world('foot_' + s, q2.setFromEuler(e1.set(lerp(k.toe, 80, pr) * D, m * .16, 0)));
      const sag = this.o.arms === 'front' ? 1 : 0, hx = lerp(k.h[0], .32, sag * (1 - k.fl)), hz = lerp(k.h[2], k.h[2] + .75, sag * (1 - k.fl)) + this.p.home.z; T.set(m * lerp(hx, 1.7, pr) + n(6 + m) * .05, lerp(k.h[1], .22, pr) + n(8 + m) * .05 * (1 - k.fl), lerp(hz, 12.2, pr) + n(7) * .05); if (this.reachK) T.lerp(this.reach[s], this.reachK);
      aim(p, 'upperarm_' + s, 'lowerarm_' + s, 'hand_' + s, T.clone(), V().set(m * lerp(.5, 1, k.fl), 0, -1 + k.fl * .6));
      // palms: against the trousers, then flat on the ground
      const f = V().set(-m * .25 * k.fl, -1 + k.fl * 1.02, k.fl).normalize(), nn = V().set(-m * (1 - k.fl), -k.fl, .001).normalize(); if (!this.reachK) this.handTo(s, f, nn); const cu = lerp(.32, .04, k.fl) + Math.abs(n(9)) * .1; for (const g of ['index', 'middle', 'ring', 'pinky']) this.curl(g, s, cu); }
    p.root.position.set(o.x, o.y + this.sink, o.z); p.root.rotation.set(o.pitch, o.yaw, o.roll, 'YXZ');
  }
  world(n, q) { const b = this.p.b[n]; b.parent.getWorldQuaternion(pq); this.p.root.getWorldQuaternion(rq); b.quaternion.copy(pq.invert().multiply(rq).multiply(q)); b.updateMatrixWorld(true); }
  handTo(s, f, n) { M2.copy(this.hb[s]).transpose(); q1.setFromRotationMatrix(M1.copy(basis(f, n)).multiply(M2)); this.world('hand_' + s, q1.clone()); }
  curl(g, s, a) { const r = this.p.rest, ax = V().copy(r['index_01_' + s]).sub(r['pinky_01_' + s]).normalize().multiplyScalar(s === 'l' ? 1 : -1); for (const i of ['_01_', '_02_', '_03_']) { const b = this.p.b[g + i + s]; if (b) b.quaternion.setFromAxisAngle(ax, a * (s === 'l' ? 1 : -1)); } }
}
