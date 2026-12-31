// The paint. Soft vinyl under a schoolroom window: warm sun from the upper left, a green board bouncing light, a cool rim, and shade that was baked into every fold.
import * as THREE from 'three';
export const V3 = THREE.Vector3, M4 = THREE.Matrix4; const v3 = (x = 0, y = 0, z = 0) => new V3(x, y, z), F4 = () => new THREE.Vector4(0, 0, 0, 0), arr = (n, f) => Array.from({ length: n }, f);
export const hex = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
export const U = { uSun: { value: v3(3.0, 2.55, 1.95) }, uSD: { value: v3(-.42, .72, .62).normalize() }, uSky: { value: v3(.62, .68, .74) }, uGnd: { value: v3(.40, .30, .22) }, uCam: { value: v3(0, 6, 40) }, uT: { value: 0 }, uSh: { value: null }, uSM: { value: new M4() }, uShK: { value: 1 }, uPr: { value: null }, uFogC: { value: v3(.10, .13, .11) }, uPL: { value: arr(3, () => new THREE.Vector4(0, 5, 3, .001)) }, uPC: { value: arr(3, () => v3()) } };
export const NOISE = `float h1(float n){ return fract(sin(n*127.1)*43758.5453); } float h2(vec2 p){ p = fract(p*vec2(.1031,.1030)); p += dot(p, p.yx+33.33); return fract((p.x+p.y)*p.x*37.7); } float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float n3(vec3 p){ float z = floor(p.z), f = fract(p.z); f = f*f*(3.-2.*f); return mix(n2(p.xy+z*17.3), n2(p.xy+(z+1.)*17.3), f); }`;
export const LIGHT = `precision highp sampler2DShadow; uniform vec3 uSun, uSD, uSky, uGnd, uCam, uFogC; uniform float uT, uShK; uniform sampler2DShadow uSh; uniform mat4 uSM; uniform vec4 uPL[3]; uniform vec3 uPC[3];
${NOISE}
float shadow(vec3 p, vec3 n){ vec4 q = uSM*vec4(p+n*.07,1.); vec3 c = q.xyz; if (any(lessThan(c, vec3(.002))) || any(greaterThan(c, vec3(.998)))) return 1.; c.z -= .0016; float a = 0., r = h2(gl_FragCoord.xy)*6.283; mat2 R = mat2(cos(r),-sin(r),sin(r),cos(r)); const float k = .0050; a += texture(uSh, c+vec3(R*vec2(-.9,-.3)*k,0.)); a += texture(uSh, c+vec3(R*vec2(.3,-.9)*k,0.)); a += texture(uSh, c+vec3(R*vec2(.9,.3)*k,0.)); a += texture(uSh, c+vec3(R*vec2(-.3,.9)*k,0.)); a += texture(uSh, c+vec3(R*vec2(.0,.4)*k,0.)); return mix(1., a*.2, uShK); }
vec3 env(vec3 r, float ro){ float s = mix(.04,.5,ro); vec3 c = mix(uGnd*.8, uSky*.75, smoothstep(-.5,.6,r.y)); vec2 w = vec2(r.x*1.05+.46, r.y-.50); vec2 a = abs(w); float win = smoothstep(.30+s,.30-s,a.x)*smoothstep(.34+s,.34-s,a.y)*step(-.2,r.z)*(1.-.75*smoothstep(.02+s*.3,.0,min(a.x,a.y))*(1.-ro)); return c + win*uSun*.95*(1.-ro*.55); }
vec3 lamps(vec3 p, vec3 n, float wrap){ vec3 c = vec3(0.); for (int i=0;i<3;i++){ vec3 d = uPL[i].xyz-p; float r2 = dot(d,d); float k = uPL[i].w; float a = k*k/(r2+k*k*.4); a *= smoothstep(k*5.,k*1.2,sqrt(r2)); c += uPC[i]*a*max(0.,(dot(n,d)/sqrt(r2+1e-4)+wrap)/(1.+wrap)); } return c; }`;
export const NB = 19;
const VERT = `attribute vec4 nrm, col, mat, skin; varying vec3 vP, vN, vL; varying vec4 vC; varying vec2 vUv; flat varying vec4 vM; varying float vR;
#ifdef BODY
uniform vec4 uB[${NB * 3}]; uniform float uLeg, uWide;
#endif
#ifdef BEND
uniform vec4 uBend;
#endif
void main(){ vec3 p = position, n = nrm.xyz; vL = p; vC = vec4(col.rgb*col.rgb, col.a); vM = vec4(floor(mat.x*255.+.5), mat.yzw); vUv = uv; vR = 0.;
#ifdef BODY
{ float w1 = skin.z; int i = int(skin.x*255.+.5)*3, j = int(skin.y*255.+.5)*3; vR = float(i); vec4 a = uB[i]*(1.-w1)+uB[j]*w1, b = uB[i+1]*(1.-w1)+uB[j+1]*w1, c = uB[i+2]*(1.-w1)+uB[j+2]*w1; vec4 q = vec4(p,1.); p = vec3(dot(a,q),dot(b,q),dot(c,q)); n = vec3(dot(a.xyz,n),dot(b.xyz,n),dot(c.xyz,n)); float k = smoothstep(-.50,-.86,vL.y); p.y -= uLeg*k; if (uLeg > .01 && vL.y < -.5 && vL.y > -.86) n.y *= .25; float s = smoothstep(.40,.86,abs(vL.x))*step(vL.y,.15); p.x += sign(vL.x)*uWide*s; }
#endif
#ifdef BEND
{ float a = p.x*uBend.x; p.z += (1.-cos(a))/max(.001,abs(uBend.x))*sign(uBend.x)*-1.+uBend.y*sin(p.x*7.+uBend.z)*.03; n.x += sin(a); }
#endif
mat4 M = modelMatrix;
#ifdef USE_INSTANCING
M = modelMatrix*instanceMatrix;
#endif
vec4 w = M*vec4(p,1.); vN = normalize(mat3(M)*n); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`;
const FRAG = `${LIGHT}
uniform sampler2D uPr; uniform vec4 uTint, uSpecial; uniform vec3 uCol; uniform float uEm; varying vec3 vP, vN, vL; varying vec4 vC; varying vec2 vUv; flat varying vec4 vM; varying float vR;
vec3 hue(vec3 c, float a){ vec3 k = vec3(.57735); float s = sin(a), q = cos(a); return max(c*q+cross(k,c)*s+k*dot(k,c)*(1.-q), 0.); }
void main(){
#ifdef SHADOW
gl_FragColor = vec4(1.);
#else
vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; float ty = vM.x, ro = vM.y, pa = vM.z, ao = vC.a; vec3 alb = vC.rgb*uCol, em = vec3(0.), v = normalize(uCam-vP); float me = 0., wrap = .15, coat = .55, sss = 0., fz = 0.;
if (ty > .5 && ty < 1.5) { wrap = .38; sss = 1.; coat = .75; ro = .42; } else if (ty > 1.5 && ty < 2.5) { float w = n2(vL.xy*90.)*.5+n2(vL.yz*90.)*.5; alb *= .94+.12*w; coat = .16; ro = .72; fz = .30; wrap = .22; } else if (ty > 2.5 && ty < 3.5) { coat = .5; ro = .40; fz = .22; wrap = .25; } else if (ty > 3.5 && ty < 4.5) { me = 1.; if (pa > .5) alb = mix(alb, vec3(1.,.66,.16), .35); } else if (ty > 4.5 && ty < 5.5) { em = alb*(1.2+2.4*pa)*uEm; coat = .4; } else if (ty > 5.5 && ty < 6.5) { coat = 1.; ro = max(.06,ro); } else if (ty > 6.5 && ty < 7.5) { float g = n2(vec2(vL.x*2.+vL.z*2.,vL.y*34.)); alb *= .86+.26*g; coat = .35; ro = .5; }
#ifdef PRINT
if (ty > 8.5 && ty < 9.5) { alb = texture2D(uPr, vUv).rgb; coat = .06; ro = .85; wrap = .3; }
#endif
if (uSpecial.x > .5 && uSpecial.x < 1.5) { if (ty < 1.5 && ty > .5) alb = mix(alb, alb*vec3(1.02,1.06,1.14), .6); else if (me < .5 && vR < 24. || vR > 44.) alb = hue(alb, uSpecial.y); coat = max(coat,.8); }
if (uSpecial.x > 1.5) { float l = dot(alb,vec3(.3,.6,.1)); alb = mix(vec3(.30,.17,.07), vec3(.78,.50,.24), smoothstep(.0,.8,l)); float pt = smoothstep(.45,.75,n3(vL*5.))*(1.-ao)*1.6; alb = mix(alb, vec3(.24,.52,.42), clamp(pt,0.,.75)); me = .85; ro = .38; }
float nl = dot(n,uSD), sh = nl > -.35 ? shadow(vP,n) : 0.; float d = max(0.,(nl+wrap)/(1.+wrap)); vec3 li = uSun*d*mix(sh, .5+.5*sh, sss*.25); vec3 hm = mix(uGnd, uSky, n.y*.5+.5); float deep = mix(.62,1.,smoothstep(-.5,7.,vP.y)); vec3 am = hm*(ao*.80+.20*ao*ao)*deep; vec3 lp = lamps(vP,n,.4); vec3 nv = vec3(max(dot(n,v),0.)); float f = pow(1.-nv.x,4.);
vec3 c = alb*(1.-me)*(li*.62*mix(1.,ao,.35)+am+lp); c += alb*vec3(1.,.30,.16)*sss*(.10*smoothstep(-.5,.35,nl)*(1.-smoothstep(.1,.6,nl)))*uSun*mix(.4,1.,sh); c += alb*fz*pow(1.-nv.x,2.2)*(am+uSun*.18*sh);
vec3 r = reflect(-v,n); vec3 h = normalize(v+uSD); float a2 = ro*ro+.02, nh = max(dot(n,h),0.), g = a2/(3.14*pow(nh*nh*(a2*a2-1.)+1.,2.)+.001)*a2; vec3 F = mix(vec3(.045)*coat, alb, me); float fr = f*(1.-ro*.7); vec3 sp = env(r,ro)*(F+(1.-F)*fr*.55*coat)*mix(1.,ao,.8)*mix(1.,.9,me); sp += uSun*min(g,14.)*.10*max(nl,0.)*sh*mix(vec3(coat)*.55, alb*1.6, me); c += sp; c += me*alb*am*.35;
float rim = pow(1.-nv.x,3.)*smoothstep(-.1,.7,n.x*.75+n.y*.35-n.z*.10); c += rim*vec3(.55,.80,1.)*.34*ao*(1.-fz*.6);
if (uSpecial.x > .5 && uSpecial.x < 1.5) { float q = nv.x*4.+vP.x*.6+vP.y*.5+uT*.7; c += (.5+.5*cos(q*2.+vec3(0.,2.1,4.2)))*pow(1.-nv.x,1.4)*.42; }
c += em; c = mix(c, uTint.rgb, uTint.a);
#ifdef FAR
c = mix(c, uFogC, uSpecial.w);
#endif
gl_FragColor = vec4(c,1.);
#endif
}`;
export function paint(defs = {}, own = {}) {
  const o = { uTint: { value: F4() }, uSpecial: { value: F4() }, uCol: { value: v3(1, 1, 1) }, uEm: { value: 1 }, ...(defs.BODY ? { uB: { value: new Float32Array(NB * 12) }, uLeg: { value: 0 }, uWide: { value: 0 } } : {}), ...(defs.BEND ? { uBend: { value: F4() } } : {}), ...own };
  const m = new THREE.ShaderMaterial({ uniforms: { ...U, ...o }, vertexShader: VERT, fragmentShader: FRAG, defines: { ...defs }, side: defs.TWO ? THREE.DoubleSide : THREE.FrontSide }); m.o = o; m.dm = new THREE.ShaderMaterial({ uniforms: { ...U, ...o }, vertexShader: VERT, fragmentShader: FRAG, defines: { ...defs, SHADOW: 1 }, side: THREE.DoubleSide, colorWrite: false }); return m;
}
export const PRE = { transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor };
const casters = new Set(); export const cast = (m) => (casters.add(m), m), uncast = (m) => casters.delete(m);
export class Sun {
  constructor(r, n = 1536) { this.r = r; const t = new THREE.DepthTexture(n, n); t.compareFunction = THREE.LessEqualCompare; t.minFilter = t.magFilter = THREE.LinearFilter; this.rt = new THREE.WebGLRenderTarget(n, n, { depthTexture: t, depthBuffer: true, stencilBuffer: false }); U.uSh.value = t; this.cam = new THREE.OrthographicCamera(-9.5, 9.5, 11, -11, .5, 44); this.at = v3(0, 7, 0); }
  span(w, h, at) { const c = this.cam; c.left = -w; c.right = w; c.top = h; c.bottom = -h; this.at.set(...at); }
  render(scene) { const c = this.cam, d = U.uSD.value; c.position.copy(this.at).addScaledVector(d, 22); c.up.set(0, 1, 0); c.lookAt(this.at); c.updateMatrixWorld(); c.updateProjectionMatrix(); U.uSM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    scene.updateMatrixWorld(); const r = this.r, hid = []; for (const o of scene.children) if (o.visible && !casters.has(o) && !o.userData.group) { o.visible = false; hid.push(o); } const sw = []; for (const o of casters) if (o.material.dm) { sw.push(o, o.material); o.material = o.material.dm; } const keep = U.uSh.value; U.uSh.value = null; r.setRenderTarget(this.rt); r.clear(); r.render(scene, c); U.uSh.value = keep; for (let i = 0; i < sw.length; i += 2) sw[i].material = sw[i + 1]; for (const o of hid) o.visible = true; r.setRenderTarget(null); }
}
const gz = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(u); const b = await r.arrayBuffer(), h = new Uint8Array(b, 0, 2); if (h[0] !== 31 || h[1] !== 139) return b; return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); };
export const RAW = {}; const files = {}; // RAW[file][name] = typed arrays, merged later
const cut = (b, j) => { const [p, n, c, m, s, u, f] = j.o, N = j.n, P = new Int16Array(b, p, N * 4), X = new Float32Array(N * 3), k = j.s / 32767; for (let i = 0; i < N; i++) { X[i * 3] = P[i * 4] * k; X[i * 3 + 1] = P[i * 4 + 1] * k; X[i * 3 + 2] = P[i * 4 + 2] * k; } return { ...j, P: X, N: new Int8Array(b, n, N * 4), C: new Uint8Array(b, c, N * 4), M: new Uint8Array(b, m, N * 4), S: new Uint8Array(b, s, N * 4), U: new Uint16Array(b, u, N * 2), F: j.big ? new Uint32Array(b, f, j.i) : new Uint16Array(b, f, j.i) }; };
export const load = (k) => files[k] ||= Promise.all([fetch(`data/${k}.json`).then((r) => r.json()), gz(`data/${k}.bin.gz`)]).then(([j, b]) => { const o = {}; for (const n in j.m) o[n] = cut(b, j.m[n]); return (RAW[k] = o); });
export const geom = (o) => { const g = new THREE.BufferGeometry(), A = THREE.BufferAttribute; g.setAttribute('position', new A(o.P, 3)); g.setAttribute('nrm', new A(o.N, 4, true)); g.setAttribute('col', new A(o.C, 4, true)); g.setAttribute('mat', new A(o.M, 4, true)); g.setAttribute('skin', new A(o.S, 4, true)); g.setAttribute('uv', new A(o.U, 2, true)); g.setIndex(new A(o.F, 1)); g.boundingSphere = new THREE.Sphere(v3(), 60); return g; };
// several parts become one: [raw, x, y, z, scale, bone or -1]
export function join(parts, recol) {
  let n = 0, f = 0; for (const [r] of parts) { n += r.n; f += r.F.length; } const o = { P: new Float32Array(n * 3), N: new Int8Array(n * 4), C: new Uint8Array(n * 4), M: new Uint8Array(n * 4), S: new Uint8Array(n * 4), U: new Uint16Array(n * 2), F: n > 65535 ? new Uint32Array(f) : new Uint16Array(f), n }; let i = 0, j = 0;
  for (const [r, x, y, z, s, b] of parts) { for (let k = 0; k < r.n; k++) { const a = (i + k) * 3; o.P[a] = r.P[k * 3] * s + x; o.P[a + 1] = r.P[k * 3 + 1] * s + y; o.P[a + 2] = r.P[k * 3 + 2] * s + z; } o.N.set(r.N, i * 4); o.C.set(r.C, i * 4); o.M.set(r.M, i * 4); o.S.set(r.S, i * 4); o.U.set(r.U, i * 2); if (b >= 0) for (let k = 0; k < r.n; k++) if (!r.S[k * 4]) { o.S[(i + k) * 4] = b; o.S[(i + k) * 4 + 1] = b; } for (let k = 0; k < r.F.length; k++) o.F[j + k] = r.F[k] + i; if (recol && parts[0][0] === r) recol(o, r.n); i += r.n; j += r.F.length; } return o; }
export const loadPrint = async (u) => { const t = await new THREE.TextureLoader().loadAsync(u); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.generateMipmaps = true; return t; };
export const single = (raw, defs = {}, own) => { const o = new THREE.Mesh(geom(raw), paint(defs, own)); o.frustumCulled = false; o.o = o.material.o; return o; };
