// Everything you see during play. Reads the simulation, never changes it.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Post } from './post.js';
import { ZONE } from './zones.js';
import { NETA } from './data.js';
import { rng, clamp, lerp, damp, smooth } from './rng.js';

const V3 = THREE.Vector3, C = (h) => new THREE.Color(h);
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new V3(), S = new V3(), UP = new V3(0, 1, 0);
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
const ROWS = 150, ROW = 1.7, BACK = 26;      // sliding window of lane geometry
const CHUNK = 20, AHEAD = 230;

class Pool {           // instanced prop; every material part shares one matrix buffer
  constructor(world, parts, cap, { layer = 1, shadow = false } = {}) {
    this.cap = cap; this.free = Array.from({ length: cap }, (_, i) => cap - 1 - i);
    this.attr = new THREE.InstancedBufferAttribute(new Float32Array(cap * 16), 16); this.attr.setUsage(THREE.DynamicDrawUsage);
    this.meshes = parts.map(([g, m]) => { const x = new THREE.InstancedMesh(g, m, cap); x.instanceMatrix = this.attr; x.frustumCulled = false; if (layer) x.layers.enable(1); world.scene.add(x); return x; });
    this.max = 0;
  }
  add(m) { if (!this.free.length) return -1; const i = this.free.pop(); m.toArray(this.attr.array, i * 16); this.max = Math.max(this.max, i + 1); this.meshes.forEach((x) => (x.count = this.max)); this.attr.needsUpdate = true; return i; }
  set(i, m) { m.toArray(this.attr.array, i * 16); this.attr.needsUpdate = true; }
  del(i) { if (i < 0) return; ZERO.toArray(this.attr.array, i * 16); this.free.push(i); this.attr.needsUpdate = true; }
}
const trs = (x, y, z, ry = 0, sx = 1, sy = sx, sz = sx, rx = 0, rz = 0) => M4.compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), S.set(sx, sy, sz));

export class World {
  constructor(canvas, quality) {
    this.canvas = canvas;
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
    this.r.toneMapping = THREE.NoToneMapping; this.r.outputColorSpace = THREE.LinearSRGBColorSpace; this.r.info.autoReset = false;
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(62, 0.5, 0.3, 420); this.mirror = new THREE.PerspectiveCamera();
    this.mirror.layers.set(1);
    this.post = new Post(this.r);
    this.fx = { trauma: 0, flash: 0, flashC: [1, 1, 1], reduce: false, freeze: 0 };
    this.time = 0; this.quality = quality ?? 2;
    this.zone = null; this.zc = {}; this.black = 0;
    this.camState = { yaw: 0, x: 0, z: 0, y: 4, roll: 0, fov: 62, init: false };
    this.mode = 'title';
  }
  setQuality(q) { this.quality = q; this.resize(); }
  resize() {
    const w = innerWidth, h = innerHeight, q = this.quality;
    const pr = Math.min(devicePixelRatio || 1, this.pr || [1, 1.5, 2][q]) * (this.scaleK || 1);
    this.r.setPixelRatio(pr); this.r.setSize(w, h, false);
    const W = Math.round(w * pr), H = Math.round(h * pr);
    this.post.samples = q === 0 ? 0 : 4; this.post.resize(W, H);
    this.refl?.dispose(); const k = [0.25, 0.36, 0.5][q];
    this.refl = new THREE.WebGLRenderTarget(Math.round(W * k), Math.round(H * k), { type: THREE.HalfFloatType });
    this.refl.texture.generateMipmaps = q > 0; if (q > 0) this.refl.texture.minFilter = THREE.LinearMipmapLinearFilter;
    if (this.laneU) { this.laneU.tRefl.value = this.refl.texture; }
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    this.wide = w / h > 0.8;
  }
  async load(base, onProgress) {
    const tl = new THREE.TextureLoader(); let done = 0; const names = ['lane', 'lane_n', 'lane_r', 'nori', 'yunomi', 'chochin', 'chevron', 'neon_sushi', 'neon_kaiten', 'neon_nigiri', 'neon_sake', 'neon_24', 'plate_shiro', 'plate_ao', 'plate_aka', 'plate_kuro', 'plate_kin', ...new Set(Object.values(NETA).map((n) => n.tex).filter(Boolean))];
    const tick = () => onProgress?.(++done / (names.length + 1));
    this.tex = {};
    // the models travel as text: some hosts hand out .glb only as a download
    const g = fetch(base + 'models.json').then((r) => r.json()).then((j) => { const t = atob(j.glb), u = new Uint8Array(t.length); for (let i = 0; i < u.length; i++) u[i] = t.charCodeAt(i); return new GLTFLoader().parseAsync(u.buffer, ''); }).then((x) => { tick(); return x; });
    await Promise.all(names.map(async (n) => { const t = await tl.loadAsync(`${base}tex/${n}.webp`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (!/_n$|_r$/.test(n)) t.colorSpace = THREE.SRGBColorSpace; this.tex[n] = t; tick(); }));
    this.geo = {}; this.gmat = {};
    (await g).scene.traverse((o) => { if (o.isMesh) { const key = o.parent && o.parent.name && o.parent.type === 'Group' && o.parent.parent ? o.parent.name : o.name; (this.geo[key] ||= []).push([o.geometry, o.material.name]); } });
    this.build();
  }
  // ------------------------------------------------------------------ materials
  envMap() {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d');
    let g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#141a3a'); g.addColorStop(.42, '#2c1c40'); g.addColorStop(.52, '#5a2430'); g.addColorStop(.56, '#120a10'); g.addColorStop(1, '#050306'); x.fillStyle = g; x.fillRect(0, 0, 512, 256);
    const glow = (px, py, rx, ry, col) => { x.save(); x.translate(px, py); x.scale(rx, ry); const q = x.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, col); q.addColorStop(.55, col); q.addColorStop(1, 'transparent'); x.fillStyle = q; x.fillRect(-1, -1, 2, 2); x.restore(); };
    glow(256, 34, 150, 15, '#fff6e6'); glow(90, 62, 34, 26, '#ffd9a8'); glow(420, 58, 40, 20, '#a8ccff');
    for (let i = 0; i < 9; i++) glow(28 + i * 57, 112 + (i % 2) * 6, 13, 15, ['#ff5a30', '#ffb050', '#ff3a50'][i % 3]);
    x.lineWidth = 5; for (const [a, b, w, col] of [[150, 92, 80, '#30c8ff'], [330, 88, 70, '#ff40a0'], [10, 96, 60, '#60ff70']]) { x.strokeStyle = col; x.strokeRect(a, b, w, 16); }
    const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace;
    const pm = new THREE.PMREMGenerator(this.r); const e = pm.fromEquirectangular(t).texture; t.dispose(); pm.dispose(); return e;
  }
  mats() {
    const T = this.tex, std = (o) => new THREE.MeshStandardMaterial(o), m = {};
    m.rice = std({ color: 0xf6f3ea, roughness: .38, vertexColors: true, envMapIntensity: .9 }); m.riceLow = m.rice;
    m.nori = std({ map: T.nori, roughness: .55, side: THREE.DoubleSide, envMapIntensity: .8 });
    m.ceramic = std({ color: 0xf0ebdc, roughness: .15 });
    m.ikura = std({ color: 0xff4a0c, roughness: .06, emissive: 0xff2a04, emissiveIntensity: .32, envMapIntensity: 1.7 });
    m.nucleus = std({ color: 0xff0800, emissive: 0xff3010, emissiveIntensity: 1.4 });
    m.uni = std({ color: 0xf09a18, roughness: .4 }); m.kyuri = std({ color: 0x9be04a, roughness: .3 }); m.kyuriskin = std({ color: 0x0c4416, roughness: .35 });
    m.pudding = std({ color: 0xffce58, roughness: .22, envMapIntensity: .8 }); m.caramel = std({ color: 0x3a0e02, roughness: .08 });
    m.ebitail = std({ color: 0xc81c0c, roughness: .22 }); m.baran = std({ color: 0x12b03a, roughness: .28, side: THREE.DoubleSide, emissive: 0x0a5a1c, emissiveIntensity: .35 });
    m.pick = std({ color: 0xd8b070, roughness: .5 }); m.pickball = std({ color: 0xff1818, roughness: .15, emissive: 0xff0808, emissiveIntensity: .7 });
    m.plate_side = std({ color: 0x9aa0b4, roughness: .2 }); for (const p of ['shiro', 'ao', 'aka', 'kuro', 'kin']) m['plate_' + p] = std({ map: T['plate_' + p], roughness: p === 'kin' ? .24 : .14, metalness: p === 'kin' ? .75 : 0 });
    m.yunomi = std({ map: T.yunomi, roughness: .2 }); m.yunomi_in = std({ color: 0xeee6cc, roughness: .2 }); m.tea = std({ color: 0x6a8a18, roughness: .04 });
    m.soyglass = std({ color: 0x2a0a04, roughness: .05, envMapIntensity: 1.6, emissive: 0x240a02, emissiveIntensity: .7 }); m.soycap = std({ color: 0xe01408, roughness: .2, emissive: 0x500402, emissiveIntensity: .5 }); m.soylabel = std({ color: 0xf6dc88, roughness: .5, emissive: 0x6a4a10, emissiveIntensity: .5 });
    m.chochin = std({ map: T.chochin, roughness: .7, emissive: 0xffffff, emissiveMap: T.chochin, emissiveIntensity: 1.25 });
    m.blackwood = std({ color: 0x0c0a0c, roughness: .3 }); m.wasabi = std({ color: 0x88c040, roughness: .6, vertexColors: true }); m.snow = std({ color: 0xe8ecf6, roughness: .7, vertexColors: true });
    m.gari = std({ color: 0xffa890, roughness: .3, side: THREE.DoubleSide, emissive: 0x702018, emissiveIntensity: .25 });
    m.lacquer = std({ color: 0x9a0408, roughness: .08, envMapIntensity: 1.8 }); m.hashitip = std({ color: 0x180c0a, roughness: .15 });
    m.tubwood = std({ color: 0xb07a40, roughness: .6 }); m.copper = std({ color: 0xc86030, roughness: .22, metalness: 1 });
    m.tuna = std({ color: 0xffffff, roughness: .14, vertexColors: true, envMapIntensity: 1.8 }); m.yfin = std({ color: 0xffb810, roughness: .3, emissive: 0x704000, emissiveIntensity: .5 }); m.dfin = std({ color: 0x080c1c, roughness: .25 });
    m.eyewhite = std({ color: 0xf4f2ea, roughness: .08 }); m.pupil = std({ color: 0x020204, roughness: .03 }); m.gill = std({ color: 0x384050, roughness: .4 });
    m.shinwhite = std({ color: 0xf0f2fa, roughness: .08, envMapIntensity: 1.4 }); m.shinblue = std({ color: 0x0a2ab8, roughness: .12, emissive: 0x0a30ff, emissiveIntensity: .35 }); m.shinglass = std({ color: 0x05070c, roughness: .03 });
    m.shinwin = std({ color: 0xffe0a0, emissive: 0xffc060, emissiveIntensity: 1.8 }); m.headlight = std({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 6 });
    m.skin = std({ color: 0xb87048, roughness: .55 }); m.whitecloth = std({ color: 0xd4d8e8, roughness: .85 }); m.hachimaki = std({ color: 0xf4f4fa, roughness: .8 }); m.hair = std({ color: 0x08080a, roughness: .45 });
    this.m = m;
  }
  parts(name, over = {}) { return (this.geo[name] || []).map(([g, n]) => [g, over[n] || this.m[n] || this.m.ceramic]); }
  obj(name, over) { const g = new THREE.Group(); for (const [a, b] of this.parts(name, over)) { const x = new THREE.Mesh(a, b); x.layers.enable(1); g.add(x); } return g; }

  build() {
    const s = this.scene, T = this.tex; this.mats(); if (this.geo.egg) this.geo.egg = [[new THREE.SphereGeometry(1, 28, 18), this.geo.egg[0][1]]];   // round even when it fills the screen
    s.environment = this.envMap(); this.envK = .9;
    s.fog = new THREE.FogExp2(0x201020, 0.0115); s.background = null;
    this.hemi = new THREE.HemisphereLight(0x8090ff, 0x40141a, .55); this.sun = new THREE.DirectionalLight(0xffd0a0, 2.1); this.lamp = new THREE.PointLight(0xff6a30, 0, 26, 1.6); this.fire = new THREE.PointLight(0xff7a18, 0, 22, 1.5);
    this.rim = new THREE.DirectionalLight(0x60a0ff, 1.2);
    for (const l of [this.hemi, this.sun, this.lamp, this.fire, this.rim]) { l.layers.enableAll(); s.add(l); if (l.target) { l.target.layers?.enableAll?.(); s.add(l.target); } }
    this.buildSky(); this.buildLane(); this.buildPools(); this.buildSushi(); this.buildFx(); this.resize();
  }
  buildSky() {
    this.skyU = { top: { value: C(0) }, haze: { value: C(0) }, fog: { value: C(0) }, time: { value: 0 }, dark: { value: 0 }, off: { value: 0 }, asp: { value: 1 } };
    const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: this.skyU, vertexShader: 'varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * vec4(mat3(modelViewMatrix)*position, 1.); gl_Position = p.xyww; }',
      fragmentShader: `uniform vec3 top, haze, fog; uniform float time, dark, off; varying vec3 d;
      float h(vec2 p){ return fract(sin(dot(p, vec2(41.3,289.1)))*45758.5453); }
      vec3 bokeh(vec2 uv, float n, float sz){ vec2 g = uv*n; vec2 id = floor(g), f = fract(g)-.5; float r = h(id), rad = sz*(.5+.5*h(id+3.)); vec2 o = (vec2(h(id+7.), h(id+13.))-.5)*2.*max(0., .455-rad); float d = length(f-o);
        float e = smoothstep(rad, rad*.82, d)*(.55+.45*smoothstep(rad*.6, rad, d)); float on = step(.62, r)*(.75+.25*sin(time*(1.+r*2.)+r*40.)); float c = h(id+21.);
        vec3 col = c<.4 ? vec3(1.,.36,.12) : c<.62 ? vec3(1.,.72,.28) : c<.8 ? vec3(.24,.62,1.) : vec3(1.,.22,.5); return col*e*on; }
      void main(){ vec3 v = normalize(d); float y = v.y; float a = atan(v.x, -v.z);
        vec3 c = mix(fog*1.05, top, smoothstep(.0,.42,y)); c += haze*exp(-abs(y-.03)*9.)*.42;
        float m = smoothstep(.0,.05,y)*(1.-smoothstep(.14,.34,y));
        c += (bokeh(vec2(a*1.6+off*.4, y*1.6), 8., .36)*.42 + bokeh(vec2(a*1.6+off+3., y*1.6), 15., .32)*.30)*m;
        c *= 1.-dark*.93; if (y < 0.) c = mix(fog*(1.-dark*.9), c, exp(y*30.));
        gl_FragColor = vec4(c,1.); }` });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), m); this.sky.frustumCulled = false; this.sky.renderOrder = -10; this.sky.layers.enable(1); this.scene.add(this.sky);
  }
  buildLane() {
    const T = this.tex; T.lane.repeat.set(1, 1);
    const strip = (cols) => { const n = ROWS * cols, g = new THREE.BufferGeometry(); const a = (k, sz) => { const b = new THREE.BufferAttribute(new Float32Array(n * sz), sz); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, b); }; a('position', 3); a('normal', 3); a('uv', 2); const ix = []; for (let i = 0; i < ROWS - 1; i++) for (let j = 0; j < cols - 1; j++) { const p = i * cols + j; ix.push(p, p + 1, p + cols, p + 1, p + cols + 1, p + cols); } g.setIndex(ix); return g; };
    this.laneU = { tRefl: { value: null }, mRefl: { value: new THREE.Matrix4() }, kRefl: { value: 1 }, wet: { value: 1 }, edgeC: { value: C(0xff3010) }, uTime: { value: 0 }, fever: { value: 0 } };
    const lm = new THREE.MeshStandardMaterial({ map: T.lane, normalMap: T.lane_n, roughnessMap: T.lane_r, roughness: .85, metalness: .55, envMapIntensity: .5, normalScale: new THREE.Vector2(.9, .9) });
    lm.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.laneU);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 mRefl; varying vec4 vR; varying vec2 vL;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvR = mRefl * vec4(position,1.); vL = uv;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tRefl; uniform float kRefl, uTime, fever; uniform vec3 edgeC; varying vec4 vR; varying vec2 vL;')
        .replace('#include <opaque_fragment>', `
        { vec2 q = vR.xy / vR.w; vec3 nn = normalize(normal); vec2 o = (texture2D(normalMap, vNormalMapUv).xy*2.-1.);
          float ro = roughnessFactor; float vz = clamp(length(vViewPosition)*.02,0.,1.);
          vec3 rf = vec3(0.); float w = 0.; for(int i=0;i<6;i++){ float t = (float(i)-1.5); vec2 p = q + o*.045 + vec2(0., t*(.004+.016*ro)); float g = exp(-t*t*.18); rf += min(textureLod(tRefl, p, ro*3.2).rgb, vec3(9.))*g; w += g; } rf /= w;
          float cosv = clamp(dot(normalize(vViewPosition), nn),0.,1.); float fr = .10 + .90*pow(1.-cosv, 3.2);
          outgoingLight = outgoingLight*(1.-fr*.35*kRefl) + rf*fr*kRefl*(1.15-ro*.75);
          float e = abs(vL.x-.5)*2.; outgoingLight += edgeC*(smoothstep(.90,1.,e)*.30 + smoothstep(.55,1.,e)*.05)*(1.+fever*1.5);
        }
        #include <opaque_fragment>`);
    };
    this.lane = new THREE.Mesh(strip(5), lm); this.lane.frustumCulled = false; this.scene.add(this.lane);
    this.edgeM = new THREE.MeshBasicMaterial({ color: 0xff4020, fog: true });
    this.sideM = new THREE.MeshStandardMaterial({ color: 0x1a1c26, roughness: .3, metalness: .7 });
    this.edges = [-1, 1].map(() => { const x = new THREE.Mesh(strip(3), this.edgeM); x.frustumCulled = false; this.scene.add(x); return x; });
    this.sides = [-1, 1].map(() => { const x = new THREE.Mesh(strip(3), this.sideM); x.frustumCulled = false; this.sideM.side = THREE.DoubleSide; this.scene.add(x); return x; });
    this.fireU = { time: { value: 0 }, k: { value: 0 } };
    const fm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: this.fireU, vertexShader: 'varying vec2 vUv; varying float z; void main(){ vUv = uv; vec4 p = modelViewMatrix*vec4(position,1.); z = -p.z; gl_Position = projectionMatrix*p; }',
      fragmentShader: `uniform float time, k; varying vec2 vUv; varying float z; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec2 p = vec2(vUv.x*1.4, vUv.y*1.6 - time*2.6); float f = n(p*vec2(1.,1.))*.6 + n(p*2.3+7.)*.3 + n(p*5.1)*.15; float a = smoothstep(vUv.y*1.05, vUv.y*1.05+.42, f*(1.15-vUv.y*.2)) * k; vec3 c = mix(vec3(1.,.10,.01), vec3(1.,.50,.08), a*a)*a*1.25; c += vec3(1.,.7,.3)*pow(a,7.)*.45; gl_FragColor = vec4(c*exp(-z*.011)*smoothstep(1.,.75,vUv.y), 1.); }` });
    this.fires = [-1, 1].map(() => { const x = new THREE.Mesh(strip(2), fm); x.frustumCulled = false; x.visible = false; x.renderOrder = 5; x.layers.enable(1); this.scene.add(x); return x; });
    // soy sea
    this.seaU = { col: { value: C(0) }, haze: { value: C(0) }, time: { value: 0 }, fogC: { value: C(0) }, snow: { value: 0 }, dark: { value: 0 } };
    const sm = new THREE.ShaderMaterial({ uniforms: this.seaU, vertexShader: 'varying vec3 w; void main(){ vec4 p = modelMatrix*vec4(position,1.); w = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }',
      fragmentShader: `uniform vec3 col, haze, fogC; uniform float time, snow, dark; varying vec3 w; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec3 v = normalize(cameraPosition-w); vec2 p = w.xz; float e = .35; float a = n(p*.55+time*.35)+.5*n(p*1.3-time*.5); float dx = n((p+vec2(e,0.))*.55+time*.35)+.5*n((p+vec2(e,0.))*1.3-time*.5)-a; float dz = n((p+vec2(0.,e))*.55+time*.35)+.5*n((p+vec2(0.,e))*1.3-time*.5)-a;
        vec3 nn = normalize(vec3(-dx*.55, 1., -dz*.55)); vec3 r = reflect(-v, nn); float f = .06+.94*pow(1.-max(dot(v,nn),0.),4.); float band = smoothstep(.05,.0,abs(r.y-.10))*.7+smoothstep(.30,.0,abs(r.y-.05))*.5; float gl = pow(max(0.,dot(r,normalize(vec3(.3,.45,-.8)))),90.);
        vec3 c = col*(.5+.5*a) + haze*band*f*1.5 + vec3(1.,.8,.55)*gl*1.3*(1.-snow); float gr = h(floor(p*3.)); c = mix(c, col*(.55+.5*n(p*.25)+.16*n(p*3.)), snow); 
        float z = length(cameraPosition-w); c = mix(fogC, c*(1.-dark*.85), exp(-z*z*.00012)); gl_FragColor = vec4(c,1.); }` });
    this.sea = new THREE.Mesh(new THREE.PlaneGeometry(700, 700).rotateX(-Math.PI / 2), sm); this.sea.position.y = -7; this.scene.add(this.sea);
  }
  buildPools() {
    const p = (n, cap, over, o) => new Pool(this, this.parts(n, over), cap, o), R0 = { layer: 0 }, m = this.m;
    this.pools = {
      yunomi: p('yunomi', 90), shoyu: p('shoyu', 44), hangiri: p('hangiri', 34, {}, R0), chochin: p('chochin', 44), post: p('post', 44), wasabi: p('wasabi', 26, {}, R0), rice: p('wasabi', 26, { wasabi: m.snow }, R0), gari: p('gari', 9, {}, R0), hedge: p('hedge', 90, {}, R0),
      plate_shiro: p('plate', 70, { plate_top: m.plate_shiro }, R0), plate_ao: p('plate', 70, { plate_top: m.plate_ao }, R0), plate_aka: p('plate', 70, { plate_top: m.plate_aka }, R0), plate_kuro: p('plate', 40, { plate_top: m.plate_kuro }, R0), plate_kin: p('plate', 40, { plate_top: m.plate_kin }, R0),
      ikura: p('egg', 130), nucleus: p('nucleus', 130, {}, { layer: 0 }),
    };
    this.pools.chochin.meshes.forEach((x) => (x.renderOrder = 1));
    this.neonM = {}; const pl = (w, h) => new THREE.PlaneGeometry(w, h);
    const neon = (n, w, h, cap) => { const mt = new THREE.MeshBasicMaterial({ map: this.tex[n], blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide, color: C(0xffffff).multiplyScalar(1.7) }); this.neonM[n] = mt; this.pools[n] = new Pool(this, [[pl(w, h), mt]], cap); };
    neon('neon_sushi', 1, 2, 14); neon('neon_kaiten', 3, 1, 10); neon('neon_nigiri', 1.6, 1.6, 12); neon('neon_sake', .7, 2.1, 12); neon('neon_24', 2, 1, 10);
    const bg = new THREE.MeshStandardMaterial({ color: 0x07070c, roughness: .4 }); this.pools.board = new Pool(this, [[new THREE.BoxGeometry(1, 1, .12), bg]], 60);
    // chevron boards flow towards the bend
    this.chevU = { time: { value: 0 } }; const cm = new THREE.MeshBasicMaterial({ map: this.tex.chevron, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide, color: C(0xffffff).multiplyScalar(1.8) });
    cm.onBeforeCompile = (sh) => { sh.uniforms.time = this.chevU.time; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vPh;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPh = float(gl_InstanceID);'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float time; varying float vPh;').replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.rgb *= .35 + 1.3*pow(.5+.5*sin(time*9. + vPh*1.3), 3.);'); };
    this.pools.chevron = new Pool(this, [[pl(1, 1), cm]], 80);
    this.signs = []; // zone gates
    this.chunks = new Map(); this.itemInst = new Map();
    this.hashi = [0, 1].map(() => { const g = new THREE.Group(), L = this.obj('hashiL'), R = this.obj('hashiR'); g.add(L, R); g.L = L; g.R = R; g.visible = false; this.scene.add(g); return g; });
    const ring = new THREE.RingGeometry(.86, 1, 48).rotateX(-Math.PI / 2), disc = new THREE.CircleGeometry(1, 32).rotateX(-Math.PI / 2);
    this.warn = [0, 1].map(() => { const g = new THREE.Group(); g.a = new THREE.Mesh(ring, new THREE.MeshBasicMaterial({ color: 0xff2030, transparent: true, depthWrite: false })); g.b = new THREE.Mesh(disc, new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, depthWrite: false, opacity: .5 })); g.add(g.a, g.b); g.visible = false; g.position.y = .04; this.scene.add(g); return g; });
    this.traffic = { tamago: [], pudding: [], yunomi: [] };
    for (const k of Object.keys(this.traffic)) for (let i = 0; i < 3; i++) { const g = new THREE.Group(); const pl2 = this.obj('plate', { plate_top: this.m.plate_shiro }); pl2.scale.setScalar(1.75); g.add(pl2);
      if (k === 'tamago') { const t = this.sushiBody('tamago', true); t.position.y = .3; t.rotation.y = .5; g.add(t); } else if (k === 'pudding') { const t = this.obj('n_pudding'); t.position.y = .3; g.add(t); } else { const t = this.obj('yunomi'); t.position.y = .3; t.scale.setScalar(.95); g.add(t); }
      g.visible = false; this.scene.add(g); this.traffic[k].push(g); }
    this.wasabiO = [0, 1, 2].map(() => { const g = new THREE.Group(); const a = this.obj('wasabi', { wasabi: this.m.wasabi }); a.scale.set(1.25, .95, 1.25); const h = new THREE.Mesh(new THREE.RingGeometry(1.5, 1.9, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: C(0x60ff30).multiplyScalar(2), transparent: true, opacity: .8, depthWrite: false })); h.position.y = .06; g.add(a, h); g.h = h; g.visible = false; this.scene.add(g); return g; });
    this.tuna = this.obj('tuna'); this.tuna.visible = false; this.scene.add(this.tuna); this.tunaL = new THREE.PointLight(0xbfe0ff, 0, 26, 1.6); this.scene.add(this.tunaL);
    this.train = [0, 1, 2, 3, 4].map((i) => { const g = this.obj(i ? 'train_car' : 'train_head'); g.scale.setScalar(1.45); g.visible = false; this.scene.add(g); if (i) { const t = this.sushiBody(['maguro', 'ebi', 'salmon', 'ikura'][i - 1], true); t.scale.setScalar(.8); t.position.y = 2.1; g.add(t); } return g; });
    this.taisho = this.obj('taisho'); this.taisho.traverse((o) => o.isMesh && o.layers.set(0)); this.scene.add(this.taisho);
  }
  // ------------------------------------------------------------------ sushi
  netaMat(key) {
    const n = NETA[key]; this.nm ||= {};
    return (this.nm[key] ||= new THREE.MeshPhysicalMaterial({ map: this.tex[n.tex], bumpMap: this.tex[n.tex], bumpScale: n.bump ?? 1.2, roughness: n.rough ?? .34, metalness: n.metal ?? 0, clearcoat: n.coat ?? .9, clearcoatRoughness: .12, sheen: n.metal ? 0 : .5, sheenColor: C(n.sheen ?? 0xff8070), sheenRoughness: .5, vertexColors: true, envMapIntensity: 1.15 }));
  }
  sushiBody(key, low = false) {
    const n = NETA[key], g = new THREE.Group(), body = new THREE.Group(), top = new THREE.Group(); g.add(body, top); g.body = body; g.top = top;
    const nm = n.tex ? { neta: this.netaMat(key) } : {};
    if (n.base === 'shari') body.add(this.obj('shari')); else if (n.base === 'gunkan') { body.add(this.obj('gunkan'), this.obj('gunkan_rice')); }
    if (n.mesh) top.add(this.obj(n.mesh, nm)); if (n.belt) body.add(this.obj('belt'));
    return g;
  }
  buildSushi() {
    this.sushi = new THREE.Group(); this.sway = new THREE.Group(); this.sushi.add(this.sway); this.scene.add(this.sushi);
    this.wing = this.obj('wing'); this.lights = [-1, 1].map((s) => { const g = this.obj('egg', { ikura: new THREE.MeshStandardMaterial({ color: 0xff2000, emissive: 0xff1804, emissiveIntensity: 1.6, roughness: .08 }) }); g.scale.setScalar(.15); g.position.set(s * .40, .52, 1.13); return g; });
    const hl = new THREE.MeshStandardMaterial({ color: 0xffc060, emissive: 0xffa838, emissiveIntensity: 3.4, roughness: .1 }); this.heads = [-1, 1].map((s) => { const g = this.obj('egg', { ikura: hl }); g.scale.setScalar(.14); g.position.set(s * .36, .48, -1.12); return g; });
    const sc = document.createElement('canvas'); sc.width = sc.height = 128; const x = sc.getContext('2d'), gr = x.createRadialGradient(64, 64, 8, 64, 64, 64); gr.addColorStop(0, 'rgba(0,0,0,.85)'); gr.addColorStop(.45, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 4.6).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false, fog: false })); this.shadow.position.y = .03; this.shadow.renderOrder = 2; this.scene.add(this.shadow);
    // headlight pool on the lane
    const lc = document.createElement('canvas'); lc.width = 128; lc.height = 256; const y = lc.getContext('2d'); y.save(); y.scale(1, 2); for (const cx of [48, 80]) { const lg = y.createRadialGradient(cx, 88, 2, 64, 64, 63); lg.addColorStop(0, 'rgba(255,205,130,.75)'); lg.addColorStop(.35, 'rgba(255,170,80,.26)'); lg.addColorStop(1, 'rgba(255,120,40,0)'); y.fillStyle = lg; y.fillRect(0, 0, 128, 128); } y.restore();
    this.beam = new THREE.Mesh(new THREE.PlaneGeometry(5, 11).rotateX(-Math.PI / 2).translate(0, 0, -6.2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(lc), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .30, fog: false })); this.beam.position.y = .035; this.scene.add(this.beam);
    this.jig = { x: 0, vx: 0, z: 0, vz: 0, q: 0, vq: 0 }; this.setNeta('maguro');
  }
  setNeta(key) {
    if (this.netaKey === key) return; this.netaKey = key; const n = NETA[key];
    this.sway.clear(); this.bodyG = this.sushiBody(key); this.sway.add(this.bodyG, ...this.lights, ...this.heads);
    if (n.wing !== false) this.bodyG.top.add(this.wing); this.wing.position.y = n.wingY ?? 0;
  }
  // ------------------------------------------------------------------ particles, trails, marks
  buildFx() {
    const N = (this.PN = 420), g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.pa = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); this.pb = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); this.pc = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4);
    for (const a of [this.pa, this.pb, this.pc]) a.setUsage(THREE.DynamicDrawUsage); g.setAttribute('a', this.pa); g.setAttribute('b', this.pb); g.setAttribute('c', this.pc); g.instanceCount = N;
    // a: xyz size / b: rgb alpha (premult; alpha 0 = additive) / c: kind, rot, stretch, seed
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation,
      vertexShader: 'attribute vec4 a,b,c; varying vec2 u; varying vec4 col; varying vec2 k; void main(){ u = position.xy; col = b; k = c.xw; vec4 p = viewMatrix*vec4(a.xyz,1.); float s = sin(c.y), q = cos(c.y); vec2 o = position.xy*vec2(1.,c.z); o = vec2(o.x*q-o.y*s, o.x*s+o.y*q); p.xy += o*a.w; gl_Position = projectionMatrix*p; }',
      fragmentShader: `varying vec2 u; varying vec4 col; varying vec2 k; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ float r = length(u); if (r > 1.) discard; float m;
        if (k.x < .5) { float q = n(u*1.7+k.y*31.)*.6+n(u*3.9+k.y*17.)*.4; m = smoothstep(1.,.15,r+ (q-.5)*.9)*(.45+q*.75)*smoothstep(1.,.55,r); }      // puff
        else if (k.x < 1.5) m = pow(1.-r,2.2)*1.6;                                                                            // glow
        else if (k.x < 2.5) { m = smoothstep(1.,.72,r); vec2 l = u-vec2(-.3,.35); m *= .75+1.8*smoothstep(.42,.0,length(l)); }   // drop
        else m = smoothstep(.16,.0,abs(r-.82));                                                                             // ring
        gl_FragColor = col*m; }` });
    this.pm = new THREE.Mesh(g, m); this.pm.frustumCulled = false; this.pm.renderOrder = 8; this.scene.add(this.pm); this.pp = Array.from({ length: N }, () => ({ l: 0 })); this.pi = 0;
    // tumbling rice
    const GN = (this.GN = 150); this.grain = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 9).scale(.055, .05, .13), new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: .35, emissive: 0x504840 }), GN); this.grain.frustumCulled = false; this.grain.layers.enable(1); this.scene.add(this.grain); this.gp = Array.from({ length: GN }, () => ({ l: 0 })); this.gi = 0; for (let i = 0; i < GN; i++) this.grain.setMatrixAt(i, ZERO);
    // light ribbons from the ikura tail lamps
    this.TN = 46; this.trails = [0, 1].map(() => { const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.TN * 6), 3)); g2.setAttribute('color', new THREE.BufferAttribute(new Float32Array(this.TN * 6), 3)); const ix = []; for (let i = 0; i < this.TN - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g2.setIndex(ix); const t = new THREE.Mesh(g2, new THREE.MeshBasicMaterial({ vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false })); t.frustumCulled = false; t.renderOrder = 6; t.layers.enable(1); t.h = []; this.scene.add(t); return t; });
    // soy skid marks
    const K = (this.KN = 260); const kg = new THREE.BufferGeometry(); kg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(K * 12), 3)); kg.setAttribute('color', new THREE.BufferAttribute(new Float32Array(K * 16), 4)); const ki = []; for (let i = 0; i < K; i++) ki.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 1, i * 4 + 3, i * 4 + 2); kg.setIndex(ki); this.skid = new THREE.Mesh(kg, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide })); this.skid.frustumCulled = false; this.skid.renderOrder = 1; this.scene.add(this.skid); this.ki = 0; this.kl = [null, null];
  }
  part(o) { const p = this.pp[(this.pi = (this.pi + 1) % this.PN)]; p.x = o.x; p.y = o.y; p.z = o.z; p.vx = o.vx || 0; p.vy = o.vy || 0; p.vz = o.vz || 0; p.l = p.L = o.life || .5; p.s = o.s || .3; p.g = o.grow || 0; p.r = o.r; p.gg = o.g; p.b = o.b; p.a = o.a ?? 1; p.add = o.add ? 0 : 1; p.k = o.kind || 0; p.rot = o.rot ?? Math.random() * 6.3; p.st = o.st || 1; p.gv = o.grav || 0; p.dr = o.drag || 0; p.sd = Math.random(); }
  rice(x, y, z, vx, vy, vz) { const p = this.gp[(this.gi = (this.gi + 1) % this.GN)]; Object.assign(p, { x, y, z, vx, vy, vz, l: 1.5, a: Math.random() * 6, b: Math.random() * 6, w: 6 + Math.random() * 14, f: 0 }); }
  shake(t) { this.fx.trauma = Math.min(1, this.fx.trauma + t); }
  flash(a, c = [1, 1, 1]) { if (this.fx.reduce) a *= .25; this.fx.flash = Math.max(this.fx.flash, a); this.fx.flashC = c; }

  // ------------------------------------------------------------------ run management
  begin(sim) {
    for (const [, c] of this.chunks) this.freeChunk(c); this.chunks.clear(); for (const [, i] of this.itemInst) { this.pools.ikura.del(i[0]); this.pools.nucleus.del(i[1]); } this.itemInst.clear();
    this.sim = sim; this.T = sim.track; this.wr = rng(sim.seed ^ 0x77); this.nextChunk = Math.floor((sim.s - 40) / CHUNK); this.camState.init = false; this.death = null; this.signs.forEach((g) => { this.scene.remove(g); g.tex.dispose(); }); this.signs = [];
    this.pp.forEach((p) => (p.l = 0)); this.gp.forEach((p) => (p.l = 0)); this.trails.forEach((t) => (t.h.length = 0)); this.kl = [null, null]; this.skid.geometry.attributes.color.array.fill(0); this.skid.geometry.attributes.color.needsUpdate = true;
    this.tuna.visible = false; this.train.forEach((t) => (t.visible = false)); this.sushi.visible = true; this.fireK = 0; this.black = 0; this.zoneT = 1; this.setZone(sim.zone, true); this.fx.trauma = 0; this.fx.freeze = 0; this.dry = 0; this.hop = 0; this.hopV = 0; this.squash = 0; this.squashV = 0;
  }
  setZone(z, now) { const c = ZONE[z]; this.zt = c; if (now || !this.zc.fog) this.zc = { fog: C(c.fog), sky: C(c.sky), haze: C(c.haze), edge: C(c.edge), ground: C(c.ground), key: C(c.key), snow: z === 'ginshari' ? 1 : 0 }; this.zoneKey = z; }
  clearOf(x, z, min) { const T = this.T; for (let i = Math.max(0, (this.sim.s - 70) | 0); i < T.n; i += 5) { const dx = T.x[i] - x, dz = T.z[i] - z; if (dx * dx + dz * dz < min * min) return false; } return true; }
  spawnChunk(ci) {
    const T = this.T, s0 = ci * CHUNK, r = this.wr, c = { i: ci, a: [] }; if (s0 < 0) return c; const zk = T.zoneAt(s0), z = ZONE[zk], PL = this.pools;
    const add = (n, ...a) => { const i = PL[n].add(trs(...a)); if (i >= 0) c.a.push([n, i]); };
    const o = {}, near = (n, side, off, ds = 0) => { const w = T.W(s0 + ds); T.pos(s0 + ds, side * (w + off), o); return o; };
    // lantern posts, hanging over the lane edge
    if (r() < z.lantern) for (const side of r() < .5 * z.lantern ? [-1, 1] : [r() < .5 ? -1 : 1]) { const q = near('', side, 1.5, r.range(0, 8)); if (this.clearOf(q.x, q.z, 5.4)) { const ry = -q.h + (side > 0 ? Math.PI : 0); add('post', q.x, -.4, q.z, ry, 1.25); const lx = q.x - Math.cos(q.h) * side * 1.5, lz = q.z - Math.sin(q.h) * side * 1.5; add('chochin', lx, 3.55, lz, r() * 6, 1.05); (c.lamps ||= []).push([lx, 4, lz]); } }
    // low hedge of plastic grass, the kind that comes with every sushi pack
    for (const cu of T.curves) { if (cu.s1 < s0 || cu.s0 > s0 + CHUNK) continue; for (let s = Math.max(s0, cu.s0 - 4); s < Math.min(s0 + CHUNK, cu.s1 + 2); s += 4.4) { const w = T.W(s); T.pos(s, -cu.dir * (w + 1.7), o); if (!this.clearOf(o.x, o.z, w + 1.2)) continue; if (Math.floor(s / 4.4) % 2) { add('board', o.x, 1.35, o.z, -o.h, 1.9, 1.9, 1); add('chevron', o.x + Math.sin(-o.h) * .1, 1.35, o.z + Math.cos(-o.h) * .1, -o.h, 1.8 * cu.dir, 1.8, 1); } else add('hedge', o.x, -.15, o.z, -o.h + Math.PI / 2 * .85, .95, 1.15, .95); } }
    // skyline
    const sum = z.props.reduce((a, p) => a + p[1], 0);
    for (let k = 0; k < (this.quality ? 5 : 3); k++) {
      let q = r() * sum, kind = z.props[0][0]; for (const p of z.props) if ((q -= p[1]) <= 0) { kind = p[0]; break; }
      const side = k % 2 ? 1 : -1, off = kind === 'neon' ? r.range(5, 12) : r.range(7, 34), p = near('', side, off, r() * CHUNK), y = -7, ry = r() * 6.3; if (!this.clearOf(p.x, p.z, kind === 'neon' ? 9 : 10.5)) continue; const far = off / 34;
      if (kind === 'yunomi') { const sc = r.range(2, 3.4) * (1 + far * .6), n = 1 + Math.floor(r() * (2.4 + far * 2)); for (let i = 0; i < n; i++) add('yunomi', p.x + (r() - .5) * .3 * i, y + i * 1.98 * sc, p.z, ry + i * 2, sc * (1 - i * .04)); }
      else if (kind === 'shoyu') add('shoyu', p.x, y, p.z, ry, r.range(3.2, 5.4) * (1 + far * .5));
      else if (kind === 'hangiri') { const sc = r.range(2.6, 4.4), n = 1 + Math.floor(r() * 3); for (let i = 0; i < n; i++) add('hangiri', p.x, y + i * sc * 1.02, p.z, ry, sc * (1 - i * .06)); }
      else if (kind === 'plates') { const sc = r.range(2, 3.2), n = 6 + Math.floor(r() * 9), nm = 'plate_' + r.pick(['shiro', 'ao', 'aka', 'aka', 'kuro', 'kin']); for (let i = 0; i < n; i++) add(nm, p.x + (r() - .5) * .16 * sc, y + i * .30 * sc, p.z + (r() - .5) * .16 * sc, r() * 6, sc); }
      else if (kind === 'wasabi' || kind === 'rice') { const sc = r.range(6, 11) * (1 + far * .9); if (this.clearOf(p.x, p.z, sc * 1.05 + 5)) add(kind, p.x, y - 1, p.z, ry, sc, sc * r.range(.8, 1.35), sc); }
      else if (kind === 'gari') { const sc = r.range(5, 8); if (this.clearOf(p.x, p.z, sc * 1.5 + 6)) add('gari', p.x, y, p.z, ry, sc); }
      else if (kind === 'hedge') add('hedge', p.x, y, p.z, ry, r.range(3, 5));
      else if (kind === 'neon') { const n = r.pick(['neon_sushi', 'neon_sushi', 'neon_kaiten', 'neon_nigiri', 'neon_nigiri', 'neon_sake', 'neon_24']), sc = r.range(2.4, 4), hh = { neon_sushi: 2, neon_kaiten: 1, neon_nigiri: 1.6, neon_sake: 2.1, neon_24: 1 }[n], ww = { neon_sushi: 1, neon_kaiten: 3, neon_nigiri: 1.6, neon_sake: .7, neon_24: 2 }[n]; const yy = r.range(1.5, 6) + hh * sc / 2, f = -p.h + side * -.35; add('board', p.x - Math.sin(f) * .25, yy, p.z - Math.cos(f) * .25, f, ww * sc * 1.04, hh * sc * 1.04, 1); add(n, p.x, yy, p.z, f, sc); add('board', p.x - Math.sin(f) * .3, (yy - 7) / 2 - 1, p.z - Math.cos(f) * .3, f, .35, yy + 7, 1); }
    }
    return c;
  }
  freeChunk(c) { for (const [n, i] of c.a) this.pools[n].del(i); }
  gate(s, zone) {     // expressway-style sign over the lane at each new district
    const z = ZONE[zone], cv = document.createElement('canvas'); cv.width = 1024; cv.height = 384; const x = cv.getContext('2d'); x.fillStyle = '#0a4a2c'; x.beginPath(); x.roundRect(6, 6, 1012, 372, 40); x.fill(); x.lineWidth = 10; x.strokeStyle = '#f4f8f0'; x.beginPath(); x.roundRect(20, 20, 984, 344, 30); x.stroke(); x.fillStyle = '#f6faf2'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '150px "Dela Gothic One"'; x.fillText(z.name, 512, 158, 900); x.font = '54px "Dela Gothic One"'; x.fillText(z.en + '  ↑', 512, 292, 860);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const g = new THREE.Group(); g.tex = t; const w = this.T.W(s) + 1.6; const b = new THREE.Mesh(new THREE.BoxGeometry(9.2, 3.45, .2), [this.m.blackwood, this.m.blackwood, this.m.blackwood, this.m.blackwood, new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .55, roughness: .4 }), this.m.blackwood]); b.position.y = 8.6; g.add(b);
    for (const sx of [-1, 1]) { const po = new THREE.Mesh(new THREE.CylinderGeometry(.16, .2, 17, 10), this.m.copper); po.position.set(sx * w, 1.6, -.1); g.add(po); } const bar = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, w * 2, 8).rotateZ(Math.PI / 2), this.m.copper); bar.position.set(0, 10, -.25); g.add(bar);
    g.traverse((o) => o.isMesh && o.layers.enable(1)); const p = this.T.pos(s); g.position.set(p.x, 0, p.z); g.rotation.y = -p.h; g.s = s; this.scene.add(g); this.signs.push(g);
  }
  // ------------------------------------------------------------------ per frame
  laneRows(sim) {
    const T = this.T, base = Math.floor((sim.s - BACK) / ROW) * ROW, L = this.lane.geometry.attributes, belt = this.belt || 0, o = {}, fv = this.fireK;
    const E0 = this.edges.map((e) => e.geometry.attributes), S0 = this.sides.map((e) => e.geometry.attributes), F0 = this.fires.map((e) => e.geometry.attributes);
    for (let i = 0; i < ROWS; i++) {
      const s = Math.max(0, Math.min(T.n - 2, base + i * ROW)), w = T.W(s); T.pos(s, 0, o); const cx = Math.cos(o.h), cz = Math.sin(o.h);
      for (let j = 0; j < 5; j++) { const k = i * 5 + j, d = (j / 4 * 2 - 1) * w; L.position.setXYZ(k, o.x + cx * d, 0, o.z + cz * d); L.normal.setXYZ(k, 0, 1, 0); L.uv.setXY(k, j / 4, (s - belt) / 9.5); }
      for (let e = 0; e < 2; e++) { const sg = e * 2 - 1, a = E0[e], b = S0[e]; const pt = (A, k, d, y, u, v) => { A.position.setXYZ(k, o.x + cx * d * sg, y, o.z + cz * d * sg); A.uv.setXY(k, u, v); };
        pt(a, i * 3, w - .02, .02, 0, s); pt(a, i * 3 + 1, w + .11, .13, 0, s); pt(a, i * 3 + 2, w + .22, .02, 0, s);
        pt(b, i * 3, w + .2, .03, 0, s); pt(b, i * 3 + 1, w + .34, -.5, 0, s); pt(b, i * 3 + 2, w - .5, -1.2, 0, s); for (let j = 0; j < 3; j++) b.normal.setXYZ(i * 3 + j, cx * sg, .2, cz * sg);
        if (fv > .01) { const f = F0[e]; pt(f, i * 2, w + .1, 0, s * .5, 0); pt(f, i * 2 + 1, w + .55, 3.4 * fv, s * .5, 1); } }
    }
    for (const A of [L, ...E0, ...S0, ...(fv > .01 ? F0 : [])]) { A.position.needsUpdate = A.uv.needsUpdate = true; if (A.normal) A.normal.needsUpdate = true; }
  }
  pose(sim, dt) {
    const T = this.T, p = T.pos(sim.s, sim.d), g = this.sushi, D = this.death, J = this.jig, n = NETA[this.netaKey];
    const yaw = -(p.h + sim.phi + sim.beta); this.squashV += (-this.squash * 190 - this.squashV * 13) * dt; this.squash += this.squashV * dt; this.hopV -= 34 * dt; this.hop += this.hopV * dt; if (this.hop < 0) { if (this.hopV < -3) { this.squashV -= 3.4; } this.hop = 0; this.hopV = 0; }
    // the topping lags behind the rice
    const latA = (sim.om * sim.v) * .012 + sim.betaV * .035, tz = (sim.boost || 0) * .006; J.vx += ((-latA) * 60 - J.x * 160 - J.vx * 9) * dt; J.x += J.vx * dt; J.vq += (sim.betaV * -3.2 - J.q * 150 - J.vq * 8) * dt; J.q += J.vq * dt; J.vz += (tz * 90 - J.z * 150 - J.vz * 10) * dt; J.z += J.vz * dt; const jl = n.jiggle ?? 1; const jx = clamp(J.x * jl, -.34, .34), jz = clamp(J.z * jl, -.2, .3);
    if (!D) {
      g.position.set(p.x, this.hop + .015, p.z); g.rotation.set(0, yaw, 0, 'YXZ');
      const over = Math.max(0, Math.abs(sim.d) - T.W(sim.s) + .1) * Math.sign(sim.d), roll = clamp(-sim.om * .10 - sim.beta * .13, -.32, .32) - over * .55; this.rollS = damp(this.rollS || 0, roll, 14, dt); this.sway.rotation.set(-J.z * .25, 0, 0); g.rotation.z = 0;
      // roll about the travel direction, not the nose
      Q.setFromAxisAngle(P.set(Math.sin(p.h), 0, -Math.cos(p.h)), -this.rollS); g.quaternion.premultiply(Q);
      if (n.roll) { this.spin = (this.spin || 0) + sim.v * dt * .5 * Math.sin(sim.beta); this.bodyG.rotation.z = 0; this.bodyG.position.set(0, .6, 0); this.bodyG.children.forEach((c) => (c.position.y = -.6)); this.bodyG.rotation.z = this.spin; }
    } else this.poseDeath(sim, dt, p);
    const sq = 1 + this.squash; this.sway.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq)); const tp = this.bodyG.top; if (!n.roll) { tp.position.set(jx * .6, Math.abs(jx) * .08, jz * .5); tp.rotation.set(jz * .25, J.q * .10 * jl, -jx * .55); }
    this.shadow.position.set(g.position.x, .03, g.position.z); this.shadow.rotation.y = g.rotation.y; const hs = clamp(1 - g.position.y * .12, 0, 1); this.shadow.material.opacity = hs * (D && D.cause.includes('side') ? 0 : 1); this.shadow.scale.setScalar(1 + g.position.y * .1);
    this.beam.position.set(g.position.x, .035, g.position.z); this.beam.rotation.y = yaw; this.beam.material.opacity = D ? 0 : lerp(.22, .85, this.black);
    return p;
  }
  poseDeath(sim, dt, p) {
    const D = this.death, g = this.sushi; D.t += dt;
    if (D.cause === 'inside' || D.cause === 'outside') { D.vy -= 26 * dt; D.x += D.vx * dt; D.z += D.vz * dt; D.y += D.vy * dt; g.position.set(D.x, D.y, D.z); g.rotation.set(D.t * 5.2, D.yaw + D.t * 2, D.t * 3.6 * D.side); if (D.y < -6.6 && !D.splash) { D.splash = 1; D.onSplash?.(); for (let i = 0; i < 46; i++) { const a = Math.random() * 6.3, v = 2 + Math.random() * 7; this.part({ x: D.x, y: -6.6, z: D.z, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 7 + Math.random() * 12, grav: 26, life: 1.2, s: .12 + Math.random() * .28, r: .16, g: .05, b: .015, a: .95, kind: 2 }); } for (let i = 0; i < 4; i++) this.part({ x: D.x, y: -6.4, z: D.z, life: .9, s: .6, grow: 7 + i * 3, r: .9, g: .5, b: .2, add: 1, kind: 3, a: .5 }); } if (D.splash) g.position.y = -30; }
    else if (D.cause === 'hashi') { const k = smooth((D.t - .22) / 1.1); g.position.set(D.x, k * k * 26, D.z); g.rotation.set(Math.sin(D.t * 13) * .16 * (1 - k), D.yaw, Math.sin(D.t * 10) * .2); const h = this.hashi[D.h]; if (h) { h.visible = true; h.position.set(D.x, k * k * 26 + .45, D.z); h.L.position.x = -.5; h.R.position.x = .5; } }
    else { D.v = damp(D.v, 0, 3, dt); D.s = Math.min(this.T.n - 3, D.s + D.v * dt); const q = this.T.pos(D.s, sim.d); g.position.set(q.x, .015, q.z); g.rotation.set(0, D.yaw + D.v * .01, 0); this.dry = damp(this.dry, 1, 3, dt); }
  }
  die(o) { const T = this.T, sim = this.sim, p = T.pos(sim.s, sim.d), h = p.h + sim.phi; this.death = { cause: o.cause, t: 0, x: p.x, y: 0, z: p.z, yaw: -(p.h + sim.phi + sim.beta), vx: Math.sin(h) * sim.v * .8, vz: -Math.cos(h) * sim.v * .8, vy: 5, side: Math.sign(sim.d) || 1, v: sim.v, s: sim.s, h: this.lastHashi || 0, splash: 0 }; if (this.death.cause === 'bump') this.death.cause = 'dry'; return this.death; }

  camera(sim, dt, p) {
    const c = this.camState, T = this.T, cam = this.cam, red = this.fx.reduce;
    if (this.mode === 'menu') { const a = -p.h + Math.PI + this.time * .55, R = this.wide ? 8 : 8.6; cam.position.set(p.x + Math.sin(a) * R, 3.3, p.z + Math.cos(a) * R); cam.up.set(0, 1, 0); cam.lookAt(p.x, this.wide ? .4 : -.75, p.z); cam.fov = 44; cam.updateProjectionMatrix(); c.init = false; return; }
    if (this.mode === 'title') {
      const t = this.time * .16; const a = -p.h + 2.75 + Math.sin(t) * .75, R = 7.4 + Math.sin(t * .7) * .5; const x = p.x + Math.sin(a) * R, z = p.z + Math.cos(a) * R, y = 2.3 + Math.sin(t * .9) * .6; cam.position.set(x, y, z); cam.up.set(Math.sin(t * .8) * .06, 1, 0); cam.lookAt(p.x, this.wide ? 1.2 : .75, p.z); cam.fov = 48; cam.updateProjectionMatrix(); c.init = false; return;
    }
    const D = this.death; const look = sim.s + 9; const q = T.pos(Math.min(look, T.n - 2), sim.d * .55); const dirYaw = p.h + sim.phi * .75 + sim.beta * .10; if (!c.init) { c.yaw = p.h; c.init = true; c.y = 4.4; c.roll = 0; c.fov = 60; c.lx = q.x; c.lz = q.z; c.dist = 11; }
    let dy = dirYaw - c.yaw; c.yaw += dy * (1 - Math.exp(-5.2 * dt)); const spd = clamp((sim.v - 28) / 22, 0, 1.2), fv = this.fireK;
    c.dist = damp(c.dist, 6.5 - spd * .7 + (sim.teeter > 0 ? -2.2 : 0), sim.teeter > 0 ? 12 : 3, dt); c.roll = damp(c.roll, red ? 0 : -sim.beta * .085 - sim.om * .02, 5, dt); c.fov = damp(c.fov, (this.wide ? 50 : 63) + spd * 13 + fv * 4 - (sim.teeter > 0 ? 12 : 0), 5, dt); c.y = damp(c.y, sim.teeter > 0 ? 3.1 : 4.55 - spd * .5, 5, dt);
    let tx = p.x, tz = p.z, ty = 0; if (D) { const k = clamp(D.t * 1.2, 0, 1); tx = lerp(p.x, this.sushi.position.x, .6); tz = lerp(p.z, this.sushi.position.z, .6); ty = clamp(this.sushi.position.y, -6, 14) * .55 * k; if (D.cause === 'dry') { tx = this.sushi.position.x; tz = this.sushi.position.z; c.dist = damp(c.dist, 4.2, 3, dt); c.y = damp(c.y, 2.4, 3, dt); } }
    const sx = -Math.sin(c.yaw), sz = Math.cos(c.yaw); let x = tx + sx * c.dist, z = tz + sz * c.dist; const out = red ? 0 : -sim.beta * .9; x += Math.cos(c.yaw) * out; z += Math.sin(c.yaw) * out;
    this.fx.trauma = Math.max(0, this.fx.trauma - dt * 1.7); const tr = this.fx.trauma ** 2 * (red ? .2 : 1), t = this.time * 31; const n = (k) => Math.sin(t * 1.1 + k * 7) * .6 + Math.sin(t * 2.3 + k * 3) * .4;
    cam.position.set(x + n(1) * tr * .7, c.y + n(2) * tr * .6 + Math.max(0, ty * .6), z + n(3) * tr * .7); const fx = tx + Math.sin(c.yaw) * 6.2, fz = tz - Math.cos(c.yaw) * 6.2; const lx = lerp(fx, q.x, D ? 0 : .35), lz = lerp(fz, q.z, D ? 0 : .35); const dd = D ? clamp(D.t * 2, 0, .85) : 0;
    cam.up.set(0, 1, 0); cam.lookAt(lerp(lx, this.sushi.position.x, dd), lerp(.9, clamp(this.sushi.position.y, -7, 16), dd), lerp(lz, this.sushi.position.z, dd)); cam.rotateZ(c.roll + n(4) * tr * .06); cam.fov = c.fov; cam.updateProjectionMatrix();
  }
  props(sim, dt) {
    const T = this.T; while (this.nextChunk * CHUNK < sim.s + AHEAD && this.nextChunk * CHUNK < T.n - 60) { this.chunks.set(this.nextChunk, this.spawnChunk(this.nextChunk)); this.nextChunk++; }
    for (const [i, c] of this.chunks) if ((i + 1) * CHUNK < sim.s - 34) { this.freeChunk(c); this.chunks.delete(i); }
    // district gates
    const zi = Math.floor((sim.s + 150) / 430); for (let k = Math.max(0, zi - 1); k <= zi; k++) { const gs = k === 0 ? 58 : k * 430 + 2; if (gs > sim.s - 10 && gs < sim.s + 160 && !this.signs.some((g) => g.s === gs)) this.gate(gs, T.zoneAt(k * 430 + 5)); }
    this.signs = this.signs.filter((g) => { if (g.s < sim.s - 14) { this.scene.remove(g); g.tex.dispose(); return false; } return true; });
    // nearest lantern lights the sushi: the street seems to stream past
    let best = 1e9, bl = null; for (const [, c] of this.chunks) if (c.lamps) for (const l of c.lamps) { const d = (l[0] - this.sushi.position.x) ** 2 + (l[2] - this.sushi.position.z) ** 2; if (d < best) { best = d; bl = l; } } if (bl) this.lamp.position.set(bl[0], bl[1], bl[2]); this.lamp.intensity = bl ? 160 * (1 - this.black) * smooth(1 - Math.sqrt(best) / 24) : 0;
    // lane items
    const o = {}, items = T.items; let hi = 0, wi = 0; const tc = { tamago: 0, pudding: 0, yunomi: 0 }; for (const h of this.hashi) if (!this.death || this.death.cause !== 'hashi' || this.hashi[this.death.h] !== h) h.visible = false; for (const w of this.warn) w.visible = false; for (const w of this.wasabiO) w.visible = false; for (const k in this.traffic) for (const g of this.traffic[k]) g.visible = false;
    for (let i = sim.itemI; i < items.length; i++) {
      const it = items[i]; if (it.s > sim.s + 150) break;
      if (it.type === 'ikura') {
        let q = this.itemInst.get(it); if (it.got) { if (q) { this.pools.ikura.del(q[0]); this.pools.nucleus.del(q[1]); this.itemInst.delete(it); } continue; }
        T.pos(it.s, it.d, o); let y = .62 + Math.sin(this.time * 3 + it.s * .4) * .12; if (it.rain) { it.y = it.y === undefined ? 16 : Math.max(.6, it.y - dt * 15); y = it.y; } const sc = .46; trs(o.x, y, o.z, 0, sc); if (!q) { q = [this.pools.ikura.add(M4), this.pools.nucleus.add(M4)]; if (q[0] >= 0) this.itemInst.set(it, q); } else { this.pools.ikura.set(q[0], M4); trs(o.x + Math.sin(this.time * 2 + it.s) * .1, y + .06, o.z, 0, sc); if (q[1] >= 0) this.pools.nucleus.set(q[1], M4); }
      } else if (it.type === 'hashi') {
        if (hi < 2 && it.st && !(this.death?.cause === 'hashi' && it !== this.lastHashiIt)) { const h = this.hashi[hi], w = this.warn[hi]; T.pos(it.s, it.d, o); const e = sim.t - it.t0; w.visible = it.st === 1; w.position.set(o.x, .05, o.z); const wr = lerp(3.4, 1.5, clamp(e / 1.1, 0, 1)); w.a.scale.setScalar(wr); w.a.material.opacity = .5 + .5 * Math.sin(this.time * 24); w.a.material.color.setRGB(3, .15, .2); w.b.scale.setScalar(1.5); w.b.material.opacity = .28 + e * .25;
          if (!(this.death && this.death.cause === 'hashi' && this.death.h === hi)) { h.visible = true; const k = it.st >= 2 ? clamp((sim.t - it.t1) / .13, 0, 1) : 0; const hov = 9 + Math.sin(this.time * 5) * .4 - clamp(e, 0, 1) * 1.5; h.position.set(o.x, it.st >= 2 ? lerp(hov, .02, k * k) + (sim.t - it.t1 > .75 ? (sim.t - it.t1 - .75) * 34 : 0) : hov, o.z); h.rotation.y = -o.h; const op = it.st >= 2 ? lerp(.9, .42, clamp((sim.t - it.t1) / .3, 0, 1)) : .55 + .35 * Math.abs(Math.sin(this.time * 14)); h.L.position.x = -op; h.R.position.x = op; if (k >= 1 && !it.hitFx) { it.hitFx = 1; this.shake(.42); this.ringAt(o.x, .1, o.z, 1, .5, .3); this.burstSparks(o.x, .1, o.z, 14); } }
          it.slot = hi; hi++; }
      } else if (it.type === 'traffic' && it.d !== null) {
        const a = this.traffic[it.kind], g = a[tc[it.kind]++]; if (!g) continue; g.visible = true; T.pos(it.s, it.d, o); if (it.hit) { const e = sim.t - it.hitT, sd = Math.sign(it.d - sim.d) || 1; g.position.set(o.x + Math.cos(o.h) * sd * e * 9, Math.sin(Math.min(e * 2, 3.14)) * 3 - Math.max(0, e - .7) * 14, o.z + Math.sin(o.h) * sd * e * 9); g.rotation.set(e * 6, e * 5, e * 7); } else { g.position.set(o.x, .02, o.z); g.rotation.set(0, -o.h, 0); }
      } else if (it.type === 'wasabi' && !it.got) { const g = this.wasabiO[wi++]; if (!g) continue; g.visible = true; T.pos(it.s, it.d, o); g.position.set(o.x, .02, o.z); g.rotation.y = this.time * 1.5; g.h.scale.setScalar(1 + .15 * Math.sin(this.time * 8)); }
    }
    for (const [it, q] of this.itemInst) if (it.s < sim.s - 14) { this.pools.ikura.del(q[0]); this.pools.nucleus.del(q[1]); this.itemInst.delete(it); }
    this.rare(sim, dt);
  }
  rare(sim, dt) {
    const R = sim.rare?.type, T = this.T, o = {}; this.tunaL.intensity = damp(this.tunaL.intensity, R === 'tuna' ? 170 : 0, 5, dt); this.black = damp(this.black, R === 'blackout' ? 1 : 0, 6, dt);
    if (R === 'tuna' || this.tuna.visible) { if (!this.tuna.visible) { this.tuna.visible = true; this.tn = { y: 30, vy: 0, s: 16.5, out: 0 }; } const t = this.tn; if (R !== 'tuna') { t.out += dt; t.s += dt * 34 * t.out; t.y += t.out * dt * 18; if (t.out > 1.8) { this.tuna.visible = false; return; } } else { t.vy -= 60 * dt; t.y += t.vy * dt; if (t.y < 0) { if (t.vy < -12) { this.shake(1); this.onTunaLand?.(); T.pos(sim.s + t.s, 0, o); this.ringAt(o.x, .2, o.z, 2, 1.2, .5, 9); for (let i = 0; i < 30; i++) this.part({ x: o.x + (Math.random() - .5) * 5, y: .5, z: o.z + (Math.random() - .5) * 5, vx: (Math.random() - .5) * 16, vy: 6 + Math.random() * 10, vz: (Math.random() - .5) * 16, grav: 26, life: .9, s: .11, r: .5, g: .7, b: 1, a: .6, kind: 2 }); } t.y = 0; t.vy = Math.abs(t.vy) > 12 ? -t.vy * .22 : 0; } }
      const k = T.K(sim.s + t.s), w = T.W(sim.s + t.s), d = Math.sin(this.time * 1.3) * w * .35; T.pos(sim.s + t.s, d, o); this.tnYaw = damp(this.tnYaw || 0, clamp(k * 30, -1, 1) * .9 + Math.cos(this.time * 1.3) * .25, 4, dt); this.tuna.position.set(o.x, t.y + 1.75, o.z); this.tuna.scale.setScalar(1.75); this.tuna.rotation.set(0, -(o.h + this.tnYaw), Math.sin(this.time * 9) * .09); this.tuna.rotation.y += Math.sin(this.time * 11) * .07; this.tunaL.position.set(o.x, t.y + 5, o.z + 2); if (t.y < .2 && Math.random() < .5) this.part({ x: o.x + (Math.random() - .5) * 2, y: .3, z: o.z, vx: (Math.random() - .5) * 6, vy: 2 + Math.random() * 4, vz: (Math.random() - .5) * 6, grav: 16, life: .55, s: .07, r: .6, g: .8, b: 1, a: .45, kind: 2 }); }
    if (R === 'shinkansen' || this.train[0].visible) { if (!this.train[0].visible) this.trS = -52; const lead = R === 'shinkansen' ? 26 : 90; this.trS += (R === 'shinkansen' ? (lead - this.trS) * .55 * dt + 4 * dt : 40 * dt); this.train.forEach((g, i) => { const s = sim.s + this.trS - i * 7.7; g.visible = s > 2 && s < T.n - 4 && this.trS < 120; if (!g.visible) { if (i === 0 && this.trS >= 120) this.train.forEach((q) => (q.visible = false)); return; } T.pos(s, -(T.W(s) + 3.3), o); g.position.set(o.x, -.1 + Math.sin(this.time * 20 + i) * .02, o.z); g.rotation.y = -o.h; }); if (this.trS > 119) this.train.forEach((q) => (q.visible = false)); }
  }
  ringAt(x, y, z, r, g, b, grow = 5) { this.part({ x, y, z, life: .45, s: .4, grow, r, g, b, add: 1, kind: 3, a: .8, rot: 0 }); }
  burstSparks(x, y, z, n, col = [1, .7, .3]) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, v = 3 + Math.random() * 9; this.part({ x, y, z, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 2 + Math.random() * 7, grav: 18, life: .3 + Math.random() * .4, s: .05 + Math.random() * .07, r: col[0] * 3, g: col[1] * 3, b: col[2] * 3, add: 1, kind: 1 }); } }
  riceBurst(n, k = 1) { const p = this.sushi.position; for (let i = 0; i < n; i++) this.rice(p.x + (Math.random() - .5), p.y + .5, p.z + (Math.random() - .5), (Math.random() - .5) * 11 * k, 3 + Math.random() * 7 * k, (Math.random() - .5) * 11 * k); }
  emitters(sim, dt) {
    if (this.mode === 'title' && !sim.drift) { /* gentle steam only */ }
    const T = this.T, p = this.sushi.position, h = T.H(sim.s) + sim.phi, yaw = h + sim.beta, bx = -Math.sin(yaw), bz = Math.cos(yaw), rx = Math.cos(yaw), rz = Math.sin(yaw), vx = Math.sin(h) * sim.v, vz = -Math.cos(h) * sim.v, D = this.death; const str = sim.drift && !D ? clamp(Math.abs(sim.beta) * 1.4, 0, 1) * clamp(.35 + sim.strength, 0, 1) : 0; this.em = (this.em || 0) + dt * (this.quality ? 1 : .55);
    const zc = this.zc; while (this.em > .016) { this.em -= .016;
      if (str > .15) { for (const s of [-1, 1]) { const x = p.x + bx * 1.05 + rx * s * .45, z = p.z + bz * 1.05 + rz * s * .45; const e = sim.edgeMul >= 3 ? 1 : 0; this.part({ x, y: .22, z, vx: vx * .28 + (Math.random() - .5) * 3 - rx * sim.dir * 2, vy: 1 + Math.random() * 1.6, vz: vz * .28 + (Math.random() - .5) * 3 - rz * sim.dir * 2, drag: 2, life: .5 + Math.random() * .45, s: .30, grow: 2.3, r: lerp(.62, 1.1, e), g: lerp(.58, .42, e), b: lerp(.60, .20, e), a: .30 * str }); }
        if (Math.random() < .55 * str) this.rice(p.x + bx, .4, p.z + bz, vx * .55 + bx * 5 + (Math.random() - .5) * 6 - rx * sim.dir * 6, 2.5 + Math.random() * 5, vz * .55 + bz * 5 + (Math.random() - .5) * 6 - rz * sim.dir * 6);
        if (Math.random() < .8 * str) this.part({ x: p.x + bx * .9, y: .1, z: p.z + bz * .9, vx: vx * .5 - rx * sim.dir * (3 + Math.random() * 6), vy: 1.5 + Math.random() * 4, vz: vz * .5 - rz * sim.dir * (3 + Math.random() * 6), grav: 20, life: .55, s: .05 + Math.random() * .07, r: .16, g: .05, b: .01, a: .95, kind: 2 });
        if (sim.edgeMul >= 2) for (let k = 0; k < sim.edgeMul; k++) this.part({ x: p.x + bx * .8 + rx * Math.sign(sim.d) * .5, y: .1, z: p.z + bz * .8 + rz * Math.sign(sim.d) * .5, vx: vx * .4 + bx * 9 + (Math.random() - .5) * 8, vy: 1 + Math.random() * 6, vz: vz * .4 + bz * 9 + (Math.random() - .5) * 8, grav: 20, life: .28 + Math.random() * .3, s: .05, st: 2.5, r: 4, g: sim.edgeMul >= 3 ? 1.2 : 2.6, b: .5, add: 1, kind: 1 }); }
      if (this.fireK > .1 && !D) for (let k = 0; k < 3; k++) { const s = Math.random() * 2 - 1; this.part({ x: p.x + bx * (.2 + Math.random()) + rx * s * .6, y: .5 + Math.random() * .7, z: p.z + bz * (.2 + Math.random()) + rz * s * .6, vx: vx * .72 + bx * 3, vy: 1.6 + Math.random() * 3, vz: vz * .72 + bz * 3, life: .26 + Math.random() * .22, s: .26, grow: -.5, r: 1.1, g: .27, b: .03, add: 1, a: .24 * this.fireK }); }
      if (this.zoneKey === 'ginshari' && Math.random() < .5) { const q = T.pos(Math.min(T.n - 3, sim.s + 10 + Math.random() * 30), (Math.random() - .5) * 26); this.part({ x: q.x, y: 9 + Math.random() * 4, z: q.z, vx: -2, vy: -4, vz: 1, life: 2.4, s: .055, st: 2, r: 1.2, g: 1.25, b: 1.4, a: .8, kind: 2 }); } else if (Math.random() < .22) { const q = T.pos(Math.min(T.n - 3, sim.s + 12 + Math.random() * 34), (Math.random() - .5) * 30); this.part({ x: q.x, y: -2 + Math.random() * 9, z: q.z, vx: (Math.random() - .5), vy: .6 + Math.random(), vz: 0, life: 2, s: .045 + Math.random() * .05, r: zc.edge.r * 1.6, g: zc.edge.g * 1.6, b: zc.edge.b * 1.6, add: 1, kind: 1 }); }
      if (this.dry > .2 && D && Math.random() < .3) this.part({ x: p.x + (Math.random() - .5), y: .8, z: p.z + (Math.random() - .5), vy: .5, life: 1, s: .3, grow: 1, r: .3, g: .22, b: .16, a: .2 }); }
    // ribbons
    for (let i = 0; i < 2; i++) { const t = this.trails[i], s = i * 2 - 1, H = t.h; const x = p.x + bx * 1.13 + rx * s * .4, z = p.z + bz * 1.13 + rz * s * .4, y = p.y + .52; H.unshift([x, y, z, D ? 0 : .10 + str * .9 + this.fireK * .5]); if (H.length > this.TN) H.pop(); const a = t.geometry.attributes, tier = sim.drift?.tier ?? -1, col = this.fireK > .3 ? [1.8, .6, .10] : [[2.2, .14, .06], [2, .5, .5], [.4, 1, 3], [3, .3, .5], [2.6, .5, 2.6], [3, 2, .4]][tier + 1]; for (let j = 0; j < this.TN; j++) { const q = H[Math.min(j, H.length - 1)], f = (1 - j / this.TN) ** 1.6 * q[3], wd = .055 + .05 * str; a.position.setXYZ(j * 2, q[0], q[1] - wd, q[2]); a.position.setXYZ(j * 2 + 1, q[0], q[1] + wd, q[2]); for (let e = 0; e < 2; e++) a.color.setXYZ(j * 2 + e, col[0] * f, col[1] * f, col[2] * f); } a.position.needsUpdate = a.color.needsUpdate = true;
      // skid marks
      const L = this.kl[i]; if (str > .3 && p.y < .3) { const q = [p.x + bx * .9 + rx * s * .42, p.z + bz * .9 + rz * s * .42]; if (L && (q[0] - L[0]) ** 2 + (q[1] - L[1]) ** 2 > .16) { const k = (this.ki = (this.ki + 1) % this.KN), A = this.skid.geometry.attributes, nx = q[1] - L[1], nz = -(q[0] - L[0]), l = Math.hypot(nx, nz) || 1, wx = nx / l * .16, wz = nz / l * .16; [[L[0] - wx, L[1] - wz], [L[0] + wx, L[1] + wz], [q[0] - wx, q[1] - wz], [q[0] + wx, q[1] + wz]].forEach((v, m) => { A.position.setXYZ(k * 4 + m, v[0], .022, v[1]); A.color.setXYZW(k * 4 + m, .035, .010, .004, .62 * str); }); A.position.needsUpdate = A.color.needsUpdate = true; this.kl[i] = q; } else if (!L) this.kl[i] = q; } else this.kl[i] = null; }
    // integrate
    for (let i = 0; i < this.PN; i++) { const q = this.pp[i], a = this.pa.array, b = this.pb.array, c = this.pc.array, j = i * 4; if (q.l <= 0) { a[j + 3] = 0; b[j] = b[j + 1] = b[j + 2] = b[j + 3] = 0; continue; } q.l -= dt; const dr = Math.exp(-q.dr * dt); q.vx *= dr; q.vz *= dr; q.vy = q.vy * dr - q.gv * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; q.s = Math.max(.01, q.s + q.g * dt); const t = clamp(q.l / q.L, 0, 1), f = q.a * (q.k === 0 ? Math.min(1, t * 1.3) * Math.min(1, (1 - t) * 8 + .3) : Math.min(1, t * 2.2)); a[j] = q.x; a[j + 1] = q.y; a[j + 2] = q.z; a[j + 3] = q.s; b[j] = q.r * f; b[j + 1] = q.gg * f; b[j + 2] = q.b * f; b[j + 3] = f * q.add; c[j] = q.k; c[j + 1] = q.rot; c[j + 2] = q.st; c[j + 3] = q.sd; } this.pa.needsUpdate = this.pb.needsUpdate = this.pc.needsUpdate = true;
    for (let i = 0; i < this.GN; i++) { const q = this.gp[i]; if (q.l <= 0) { if (!q.off) { q.off = 1; this.grain.setMatrixAt(i, ZERO); } continue; } q.off = 0; q.l -= dt; q.vy -= 24 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.y < .06 && q.vy < 0 && q.y > -.6 && q.f < 2) { q.y = .06; q.vy *= -.35; q.vx *= .6; q.vz *= .6; q.w *= .5; q.f++; } q.a += q.w * dt; trs(q.x, q.y, q.z, q.b, Math.min(1, q.l * 4) * 1.15, undefined, undefined, q.a, 0); this.grain.setMatrixAt(i, M4); } this.grain.instanceMatrix.needsUpdate = true;
  }
  mood(sim, dt) {
    const z = this.zt, c = this.zc, k = 1 - Math.exp(-1.6 * dt), B = this.black, F = this.fireK; for (const n of ['fog', 'sky', 'haze', 'edge', 'ground', 'key']) c[n].lerp(C(z[n]), k); c.snow = lerp(c.snow, this.zoneKey === 'ginshari' ? 1 : 0, k);
    this.fireK = damp(this.fireK, sim.fever > 0 && !this.death ? 1 : 0, sim.fever > 0 ? 8 : 4, dt); this.fires.forEach((f) => (f.visible = this.fireK > .01)); this.fireU.k.value = this.fireK; this.fireU.time.value = this.time;
    const hot = C(0x5a1604), fog = this.scene.fog.color.copy(c.fog).lerp(hot, F * .6).multiplyScalar(1 - B * .92); this.r.setClearColor(fog, 1); this.skyU.fog.value.copy(c.fog).lerp(hot, F * .6); this.skyU.top.value.copy(c.sky).lerp(C(0x200402), F * .7); this.skyU.haze.value.copy(c.haze).lerp(C(0xff5010), F * .7); this.skyU.time.value = this.time; this.skyU.dark.value = B; this.skyU.off.value = -this.camState.yaw * .0;
    this.seaU.col.value.copy(c.ground); this.seaU.haze.value.copy(c.haze).lerp(C(0xff5010), F * .7).multiplyScalar(1 - B); this.seaU.fogC.value.copy(fog); this.seaU.time.value = this.time; this.seaU.snow.value = c.snow; this.seaU.dark.value = B;
    const pulse = 1 + (this.beat || 0) * .55; this.edgeM.color.copy(c.edge).lerp(C(0xff8020), F).multiplyScalar((2.1 - F * .7) * pulse); if (this.pinch > .01) this.edgeM.color.lerp(C(0xff0010).multiplyScalar(3 * (0.5 + 0.5 * Math.sin(this.time * 12))), this.pinch * .8); this.laneU.edgeC.value.copy(this.edgeM.color).multiplyScalar(.45); this.laneU.fever.value = F; this.laneU.kRefl.value = this.quality === 0 ? .8 : 1;
    this.scene.environmentIntensity = this.envK * lerp(1, .10, B) * z.amb; this.hemi.intensity = .55 * lerp(1, .12, B); this.sun.color.copy(c.key); this.sun.intensity = 2.1 * lerp(1, .06, B); this.rim.intensity = 1.3 * lerp(1, .25, B) * (1 - F * .85); this.fire.intensity = 17 * F * (.8 + .2 * Math.sin(this.time * 31)); this.fire.position.copy(this.sushi.position); this.fire.position.y += 1.6; const sp = this.sushi.position; this.sun.position.set(sp.x + 9, sp.y + 18, sp.z + 9); this.sun.target.position.copy(sp); this.rim.position.set(sp.x - 10, 7, sp.z - 14); this.rim.target.position.copy(sp);
    const fl = B > .02 ? .06 + (Math.random() < .06 ? .5 : 0) : 1; this.m.chochin.emissiveIntensity = lerp(1.25, 1.25 * fl, B) * (1 + (this.beat || 0) * .25); for (const n in this.neonM) this.neonM[n].color.setScalar(lerp(1.7 * (1 + (this.beat || 0) * .4), .08, B)); this.m.ikura.emissiveIntensity = lerp(.32, 1.2, B);
    const hue = this.dry * .75 + clamp((27 - sim.fresh) / 27, 0, 1) * .3; const nm = this.nm?.[this.netaKey]; if (nm) { nm.color.setRGB(1 - hue * .35, 1 - hue * .55, 1 - hue * .6); nm.clearcoat = (NETA[this.netaKey].coat ?? .9) * (1 - hue); nm.roughness = (NETA[this.netaKey].rough ?? .34) + hue * .5; nm.emissive.setRGB(F * .07, F * .012, 0); }
    const u = this.post.u; const spd = clamp((sim.v - 31) / 20, 0, 1); u.time.value = this.time % 97; u.blur.value = this.mode === 'title' || this.fx.reduce ? 0 : clamp(spd * .9 + F * .35 + (sim.teeter > 0 ? .5 : 0), 0, 1.4); u.ca.value = this.fx.reduce ? 0 : clamp(this.fx.trauma * .9 + F * .25 + (sim.teeter > 0 ? .8 : 0) + (this.tsun || 0), 0, 1.5); this.tsun = damp(this.tsun || 0, 0, 2, dt); u.sat.value = damp(u.sat.value, this.death ? .55 : sim.teeter > 0 ? .45 : this.pinch > .5 ? .85 : 1.08, 9, dt); u.bloom.value = lerp(.52, .34, F) + (this.beat || 0) * .10; this.fx.flash = Math.max(0, this.fx.flash - dt * 3.4); u.flash.value.set(...this.fx.flashC, this.fx.flash); u.vig.value = 1 + (this.pinch || 0) * .5;
    if (this.wide) u.center.value.set(.5, .5);
  }
  mirrorPass() {
    const c = this.cam, v = this.mirror; c.updateMatrixWorld(); v.projectionMatrix.copy(c.projectionMatrix); const p = c.position, d = c.getWorldDirection(P); const tx = p.x + d.x, ty = -(p.y + d.y), tz = p.z + d.z; S.set(0, 1, 0).applyQuaternion(c.quaternion); v.up.set(S.x, -S.y, S.z).negate(); v.position.set(p.x, -p.y, p.z); v.up.set(S.x, -S.y, S.z); v.lookAt(tx, ty, tz); v.updateMatrixWorld(); v.matrixWorldInverse.copy(v.matrixWorld).invert();
    // sampled by projecting the lane point with the mirrored camera (x is flipped by the handedness change)
    const m = this.laneU.mRefl.value; m.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1); m.multiply(v.projectionMatrix).multiply(v.matrixWorldInverse);
    // oblique near plane: nothing below the lane may leak in
    const pl = this._pl ||= new THREE.Plane(), q = this._v4 ||= new THREE.Vector4(), n = new V3(0, 1, 0); pl.setFromNormalAndCoplanarPoint(n, new V3(0, .02, 0)); pl.applyMatrix4(v.matrixWorldInverse); const cp = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), pm = v.projectionMatrix, e = pm.elements; q.set((Math.sign(cp.x) + e[8]) / e[0], (Math.sign(cp.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); cp.multiplyScalar(2 / cp.dot(q)); e[2] = cp.x; e[6] = cp.y; e[10] = cp.z + 1; e[14] = cp.w; v.projectionMatrixInverse.copy(pm).invert();
    const r = this.r; r.setRenderTarget(this.refl); r.clear(); r.render(this.scene, v);
  }
  frame(sim, dt, rdt) {
    this.time += rdt; this.belt = (this.belt || 0) - dt * 5.5; this.T = sim.track; this.laneU.uTime.value = this.time; this.chevU.time.value = this.time;
    this.pinch = damp(this.pinch || 0, sim.fresh < 27 && sim.fever <= 0 && !this.death ? 1 : 0, 5, rdt); this.beat = Math.max(0, (this.beat || 0) - rdt * 5);
    this.laneRows(sim); const p = this.pose(sim, dt); this.props(sim, dt); this.emitters(sim, dt); this.camera(sim, rdt, p); this.mood(sim, rdt);
    this.sea.position.x = this.cam.position.x; this.sea.position.z = this.cam.position.z; const cs = this.camState;
    // the master watches from the fog, always on the horizon
    const mt = this.taisho, my = T_H(this.T, sim.s + 60); mt.visible = this.quality > 0 && this.black < .5; const mx = this.cam.position.x + Math.sin(my) * 120 + Math.cos(my) * 34, mz = this.cam.position.z - Math.cos(my) * 120 + Math.sin(my) * 34; mt.position.x = damp(mt.position.x, mx, this.mInit ? .9 : 1e3, rdt); mt.position.z = damp(mt.position.z, mz, this.mInit ? .9 : 1e3, rdt); this.mInit = 1; mt.position.y = -14 + Math.sin(this.time * .7) * .6; mt.scale.setScalar(13); mt.rotation.y = Math.atan2(mt.position.x - this.cam.position.x, mt.position.z - this.cam.position.z);
    this.r.info.reset(); if (this.quality >= 0) this.mirrorPass(); this.post.render(this.scene, this.cam);
  }
}
const T_H = (T, s) => T.H(Math.min(s, T.n - 2));
