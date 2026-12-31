// People: skinned bodies with moving faces, rebuilt from the compact table that tools/human.py writes.
// Every bone rests axis-aligned, so a pose is simply "turn this bone by so many radians around world axes".
import * as THREE from 'three';
let bin = null, data = null;
const arr = (T, [o, n]) => new T(bin, o, n);
export async function loadPeople(url) { data = await (await fetch(url)).json(); const s = atob(data.bin), u = new Uint8Array(s.length); for (let i = 0; i < u.length; i++) u[i] = s.charCodeAt(i); bin = u.buffer; delete data.bin; return data; }
const cache = new Map();
function geometry(m) {
  if (cache.has(m)) return cache.get(m);
  const g = new THREE.BufferGeometry(), q = arr(Uint16Array, m.pos), p = new Float32Array(m.nv * 3); for (let i = 0; i < p.length; i++) p[i] = q[i] * m.sc + m.lo[i % 3];
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(arr(Int8Array, m.nrm), 3, true)); g.setAttribute('uv', new THREE.BufferAttribute(arr(Uint16Array, m.uv), 2, true));
  g.setIndex(new THREE.BufferAttribute(m.nv < 65536 ? arr(Uint16Array, m.idx) : arr(Uint32Array, m.idx), 1)); g.setAttribute('skinIndex', new THREE.BufferAttribute(arr(Uint8Array, m.ji), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(arr(Uint8Array, m.jw), 4, true));
  if (m.morph) { g.morphTargetsRelative = true; g.morphAttributes.position = Object.entries(m.morph).map(([k, [s, o, n]]) => { const d = arr(Int8Array, [o, n]), f = new Float32Array(m.nv * 3); for (let i = 0; i < n; i++) f[i] = d[i] * s; const a = new THREE.BufferAttribute(f, 3); a.name = k; return a; }); }
  cache.set(m, g); return g;
}
const E = new THREE.Euler(), Q = new THREE.Quaternion();
export class Person {
  constructor(name, mats, { scale = .1, hair = null } = {}) {
    const d = this.d = data.people.find((p) => p.name === name); this.root = new THREE.Group(); this.root.scale.setScalar(scale); this.b = {}; this.rest = {}; this.face = {}; this.faces = []; this.hair = {};
    const bones = d.bones.map(([n, , p]) => { const b = new THREE.Bone(); b.name = n; this.b[n] = b; this.rest[n] = new THREE.Vector3(...p); return b; });
    d.bones.forEach(([n, pi, p], i) => { if (pi >= 0) { const q = d.bones[pi][2]; bones[pi].add(bones[i]); bones[i].position.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]); } else { this.root.add(bones[i]); bones[i].position.set(...p); } });
    this.home = this.b.pelvis.position.clone(); this.root.updateMatrixWorld(true); const inv = d.bones.map(([, , p]) => new THREE.Matrix4().makeTranslation(-p[0], -p[1], -p[2]));
    this.skel = new THREE.Skeleton(bones, inv);
    for (const m of d.meshes) {
      if (m.mat.startsWith('hair_')) { const g = geometry(m), h = new THREE.Mesh(g, mats[m.mat]); h.castShadow = true; const p = this.rest.head; h.position.set(-p.x, -p.y, -p.z); const o = new THREE.Group(); o.add(h); this.b.head.add(o); o.visible = m.name === hair; this.hair[m.name] = o; continue; }
      const s = new THREE.SkinnedMesh(geometry(m), mats[m.mat]); s.frustumCulled = false; s.castShadow = m.mat === 'skin' || m.mat === 'suit' || m.mat === 'shoe'; s.receiveShadow = s.castShadow; s.bind(this.skel, new THREE.Matrix4()); s.bindMode = 'attached'; this.root.add(s); this[m.mat] = s;
      if (m.morph) { s.morphTargetDictionary = Object.fromEntries(Object.keys(m.morph).map((k, i) => [k, i])); s.morphTargetInfluences = Object.keys(m.morph).map(() => 0); this.faces.push(s); }
    }
    this.look = {}; this.want = {};
  }
  rot(n, x = 0, y = 0, z = 0) { this.b[n].quaternion.setFromEuler(E.set(x, y, z, 'YXZ')); }
  addRot(n, x = 0, y = 0, z = 0) { this.b[n].quaternion.premultiply(Q.setFromEuler(E.set(x, y, z, 'YXZ'))); }
  // the face eases toward what it is told to feel
  feel(o) { this.want = o; }
  tickFace(dt, k = 9) { const a = 1 - Math.exp(-k * dt); const keys = new Set([...Object.keys(this.look), ...Object.keys(this.want)]); for (const n of keys) { this.look[n] = (this.look[n] || 0) + ((this.want[n] || 0) - (this.look[n] || 0)) * a; } this.applyFace(); }
  applyFace(extra = {}) { for (const s of this.faces) for (const [n, i] of Object.entries(s.morphTargetDictionary)) s.morphTargetInfluences[i] = (this.look[n] || 0) + (extra[n] || 0); }
}
