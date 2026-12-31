// Hundreds of runners: one draw call per kind of person, every pose read from a texture of matrices.
import * as THREE from 'three'; import { U, LIGHT, uni, geo } from './gfx.js'; import { human, beast, CLIPS, DOG, FR } from './anim.js';
const NB = 26, HUM = Object.keys(CLIPS), DOGS = Object.keys(DOG);
export class Crowd {
  constructor(scene, people, beasts, atlas, cap = 300) {
    this.scene = scene; this.K = {}; const L = people.list.filter((m) => m.name !== 'ore').map((m) => [m, people.buf]).concat(beasts.list.filter((m) => m.name === 'inu').map((m) => [m, beasts.buf])); let rows = 0; const spec = L.map(([m]) => { const C = m.name === 'inu' ? DOGS : m.name === 'chari' ? ['ride', 'fly', 'down', 'walk', 'under'] : HUM.filter((c) => !['ride', 'hero', 'idle'].includes(c)); const r0 = rows, row = {}; C.forEach((c, i) => (row[c] = r0 + i * FR)); rows += C.length * FR; return { m, C, row }; }); this.rows = rows;
    const D = new Float32Array(NB * 3 * rows * 4); for (const { m, C, row } of spec) for (const c of C) for (let f = 0; f < FR; f++) { const q = m.name === 'inu' ? beast(m, DOG[c].f, f / FR) : human(m, c, f / FR); D.set(q, (row[c] + f) * NB * 12); }
    const T = (this.tex = new THREE.DataTexture(D, NB * 3, rows, THREE.RGBAFormat, THREE.FloatType)); T.minFilter = T.magFilter = THREE.NearestFilter; T.generateMipmaps = false; T.needsUpdate = true;
    this.mat = (vc, w4) => new THREE.ShaderMaterial({ uniforms: uni({ map: { value: atlas }, bt: { value: T } }), defines: { ...(vc ? { VC: 1 } : {}), ...(w4 ? { W4: 1 } : {}) }, vertexShader: `precision highp sampler2D; uniform sampler2D bt; attribute vec4 ji, jw, iA, iB, iC, iD; ${vc ? 'attribute vec4 col;' : ''} varying vec2 vUv; varying vec3 vN, vW, vL; varying vec4 vT; varying vec3 vCol;
      mat4 bone(float b, int row){ int x = int(b+.5)*3; vec4 a = texelFetch(bt, ivec2(x,row),0), c = texelFetch(bt, ivec2(x+1,row),0), d = texelFetch(bt, ivec2(x+2,row),0); return mat4(a.x,c.x,d.x,0., a.y,c.y,d.y,0., a.z,c.z,d.z,0., a.w,c.w,d.w,1.); }
      void main(){ int r0 = int(iB.x+.5), r1 = int(iB.y+.5); mat4 m = (bone(ji.x,r0)*jw.x + bone(ji.y,r0)*jw.y)*(1.-iB.z) + (bone(ji.x,r1)*jw.x + bone(ji.y,r1)*jw.y)*iB.z;
      #ifdef W4
        m += (bone(ji.z,r0)*jw.z + bone(ji.w,r0)*jw.w)*(1.-iB.z) + (bone(ji.z,r1)*jw.z + bone(ji.w,r1)*jw.w)*iB.z;
      #endif
        vec4 p = m*vec4(position,1.); vec3 n = mat3(m)*normal.xyz; p.xyz *= iB.w; float c = cos(iA.w), s = sin(iA.w); mat3 R = mat3(c,0.,-s, 0.,1.,0., s,0.,c); vec3 w = R*p.xyz + iA.xyz; vN = R*n; vW = w; vL = iC.rgb; vT = vec4(iD.rgb, iC.w); vUv = uv;
      #ifdef VC
        vCol = pow(col.rgb, vec3(2.2));
      #endif
        gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }`.replace('attribute vec4 ji', 'attribute vec4 ji'),
      fragmentShader: `uniform sampler2D map; ${LIGHT} varying vec2 vUv; varying vec3 vN, vW, vL; varying vec4 vT; varying vec3 vCol; void main(){ clipRefl(vW.y);
      #ifdef VC
        vec3 a = vCol;
      #else
        vec4 t = texture2D(map, vUv); vec3 a = t.rgb; a = mix(a, a*vT.rgb*1.25, clamp(t.a*2.-1.,0.,1.));
      #endif
        vec3 n = normalize(vN); float ao = .55+.45*smoothstep(0., .9, vW.y); vec3 c = clay(a, n, vW, vL, ao, .8); c = mix(c, vec3(1.5,1.7,2.1), vT.w); gl_FragColor = vec4(haze(c, vW), 1.); }` });
    for (const { m, C, row } of spec) { const g0 = geo(m, m.name === 'inu' ? beasts.buf : people.buf), g = new THREE.InstancedBufferGeometry(); for (const k in g0.attributes) g.setAttribute(k, g0.attributes[k]); g.setIndex(g0.index); if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(m.nv * 2), 2)); const n = ['kaisha'].includes(m.name) ? cap : Math.min(cap, 160), A = {}; for (const k of ['iA', 'iB', 'iC', 'iD']) { const a = (A[k] = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4)); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); } g.instanceCount = 0; const mesh = new THREE.Mesh(g, this.mat(!!m.col, g0.w4)); mesh.frustumCulled = false; mesh.renderOrder = 4; scene.add(mesh); this.K[m.name] = { g, A, n, i: 0, row, mesh, m }; }
    // soft contact shadows
    const sg = new THREE.InstancedBufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1]), 3)); sg.setIndex([0, 2, 1, 0, 3, 2]); this.sn = cap + 60; this.sA = new THREE.InstancedBufferAttribute(new Float32Array(this.sn * 4), 4); this.sA.setUsage(THREE.DynamicDrawUsage); sg.setAttribute('iS', this.sA); this.sg = sg; this.sh = new THREE.Mesh(sg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'attribute vec4 iS; varying vec2 v; varying float a; void main(){ v = position.xz; a = iS.w; gl_Position = projectionMatrix*viewMatrix*vec4(iS.x+position.x*iS.z, .135, iS.y+position.z*iS.z, 1.); }', fragmentShader: 'varying vec2 v; varying float a; void main(){ float d = dot(v,v); gl_FragColor = vec4(.01,.015,.03, a*pow(max(0.,1.-d),1.6)); }' })); this.sh.frustumCulled = false; this.sh.renderOrder = 3; scene.add(this.sh); this.si = 0;
  }
  begin() { for (const k in this.K) this.K[k].i = 0; this.si = 0; }
  shadow(x, z, r, a = .62) { if (this.si >= this.sn) return; this.sA.array.set([x, z, r, a], this.si++ * 4); }
  put(name, clip, phase, x, y, z, h, sc, lr, lg, lb, fl, tint) { const k = this.K[name]; if (!k || k.i >= k.n) return; const i = k.i++ * 4, r = k.row[clip] ?? k.row.want ?? 0, f = (phase - Math.floor(phase)) * FR, f0 = Math.floor(f) % FR; const { iA, iB, iC, iD } = k.A; iA.array[i] = x; iA.array[i + 1] = y; iA.array[i + 2] = z; iA.array[i + 3] = h; iB.array[i] = r + f0; iB.array[i + 1] = r + (f0 + 1) % FR; iB.array[i + 2] = f - Math.floor(f); iB.array[i + 3] = sc; iC.array[i] = lr; iC.array[i + 1] = lg; iC.array[i + 2] = lb; iC.array[i + 3] = fl; iD.array[i] = tint[0]; iD.array[i + 1] = tint[1]; iD.array[i + 2] = tint[2]; }
  end() { for (const n in this.K) { const k = this.K[n]; k.g.instanceCount = k.i; k.mesh.visible = k.i > 0; for (const a in k.A) { const b = k.A[a]; b.clearUpdateRanges(); b.addUpdateRange(0, k.i * 4); b.needsUpdate = true; } } this.sg.instanceCount = this.si; this.sA.clearUpdateRanges(); this.sA.addUpdateRange(0, this.si * 4); this.sA.needsUpdate = true; }
}
// one figure posed on the CPU: the hero and the dinosaur
export class Figure { constructor(scene, m, buf, atlas) { const g = geo(m, buf); this.m = m; this.B = new Float32Array(NB * 16); this.arr = Array.from({ length: NB }, () => new THREE.Matrix4()); if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(m.nv * 2), 2)); const vc = !!m.col; this.lamp = new THREE.Color(); this.u = { map: { value: atlas }, bones: { value: this.arr }, lamp: { value: this.lamp }, fl: { value: 0 }, M: { value: new THREE.Matrix4() } }; this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: uni(this.u), defines: vc ? { VC: 1 } : {}, vertexShader: `uniform mat4 bones[${NB}]; uniform mat4 M; attribute vec4 ji, jw; ${vc ? 'attribute vec4 col;' : ''} varying vec2 vUv; varying vec3 vN, vW, vCol; void main(){ mat4 m = bones[int(ji.x)]*jw.x + bones[int(ji.y)]*jw.y + bones[int(ji.z)]*jw.z + bones[int(ji.w)]*jw.w; m = M*m; vec4 w = m*vec4(position,1.); vN = mat3(m)*normal.xyz; vW = w.xyz; vUv = uv;
      #ifdef VC
        vCol = pow(col.rgb, vec3(2.2));
      #endif
        gl_Position = projectionMatrix*viewMatrix*w; }`, fragmentShader: `uniform sampler2D map; uniform vec3 lamp; uniform float fl; ${LIGHT} varying vec2 vUv; varying vec3 vN, vW, vCol; void main(){ clipRefl(vW.y); vec3 a;
      #ifdef VC
        a = vCol;
      #else
        a = texture2D(map, vUv).rgb;
      #endif
        vec3 n = normalize(vN); vec3 c = clay(a, n, vW, lamp, .6+.4*smoothstep(0.,.9,vW.y), .9); c = mix(c, vec3(1.6,1.8,2.2), fl); gl_FragColor = vec4(haze(c, vW), 1.); }` })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; scene.add(this.mesh); }
  pose(q) { const n = this.m.bones.length; for (let i = 0; i < n; i++) { const k = i * 12; this.arr[i].set(q[k], q[k + 1], q[k + 2], q[k + 3], q[k + 4], q[k + 5], q[k + 6], q[k + 7], q[k + 8], q[k + 9], q[k + 10], q[k + 11], 0, 0, 0, 1); } }
}
