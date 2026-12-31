// One paint for the whole film: skin that lets light in, cloth with a nap, metal and glaze, a soft morning sun, and up to four lamps that move.
import * as THREE from 'three';
export const V3 = THREE.Vector3, C3 = (h) => new THREE.Color(h), M4 = THREE.Matrix4, Q4 = THREE.Quaternion;
const v3 = (x = 0, y = 0, z = 0) => new V3(x, y, z), arr = (n, f) => Array.from({ length: n }, f);
export const U = {
  uSun: { value: v3(3.1, 2.75, 2.2) }, uSD: { value: v3(-.45, .78, .44).normalize() }, uSky: { value: v3(.62, .72, .86) }, uGnd: { value: v3(.52, .40, .30) }, uCam: { value: v3() }, uT: { value: 0 },
  uSh: { value: null }, uSM: { value: new M4() }, uShK: { value: 1 }, uPr: { value: null }, uWall: { value: v3(.8, .72, .6) },
  uPL: { value: arr(4, () => new THREE.Vector4(0, 1, 0, .001)) }, uPC: { value: arr(4, () => v3()) }, uDisco: { value: new THREE.Vector4(0, 2.4, 0, 0) }, uFrost: { value: 0 }, uWet: { value: 0 }, uFogC: { value: v3(.7, .8, .9) }, uFogK: { value: 0 }, uTrem: { value: 0 },
};
export const NOISE = `float h1(float n){ return fract(sin(n*127.1)*43758.5453); } float h2(vec2 p){ p = fract(p*vec2(.1031,.1030)); p += dot(p, p.yx+33.33); return fract((p.x+p.y)*p.x*37.7); } float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float n3(vec3 p){ float z = floor(p.z), f = fract(p.z); f = f*f*(3.-2.*f); return mix(n2(p.xy+z*17.3), n2(p.xy+(z+1.)*17.3), f); }`;
export const LIGHT = `precision highp sampler2DShadow; uniform vec3 uSun, uSD, uSky, uGnd, uCam, uWall, uFogC; uniform float uT, uShK, uFrost, uWet, uFogK; uniform sampler2DShadow uSh; uniform mat4 uSM; uniform vec4 uPL[4]; uniform vec3 uPC[4]; uniform vec4 uDisco;
${NOISE}
float shadow(vec3 p, vec3 n){ vec4 q = uSM*vec4(p+n*.018,1.); vec3 c = q.xyz; if (any(lessThan(c, vec3(.002))) || any(greaterThan(c, vec3(.998)))) return 1.; c.z -= .0011; float a = 0., r = h2(gl_FragCoord.xy)*6.283; mat2 R = mat2(cos(r),-sin(r),sin(r),cos(r)); const float k = .0021; a += texture(uSh, c+vec3(R*vec2(-.9,-.3)*k,0.)); a += texture(uSh, c+vec3(R*vec2(.3,-.9)*k,0.)); a += texture(uSh, c+vec3(R*vec2(.9,.3)*k,0.)); a += texture(uSh, c+vec3(R*vec2(-.3,.9)*k,0.)); a += texture(uSh, c+vec3(R*vec2(.0,.4)*k,0.)); return mix(1., a*.2, uShK); }
vec3 env(vec3 r, float ro){ float s = mix(.06,.6,ro); vec3 c = mix(uGnd*uWall*1.1, uWall*(uSky*.9+.15), smoothstep(-.35,.25,r.y)); c = mix(c, uSky*1.5+uSun*.12, smoothstep(.35,.9,r.y)); vec2 w = abs(vec2(r.x*1.1+.35, r.y-.38)); float win = smoothstep(.30+s,.30-s,w.x)*smoothstep(.24+s,.24-s,w.y)*step(r.z,.6)*(1.-.75*smoothstep(.02+s*.3,.0,min(w.x,w.y))*(1.-ro)); return c + win*(uSun*.75+uSky*.9)*(1.-ro*.6); }
vec3 lamps(vec3 p, vec3 n, float wrap){ vec3 c = vec3(0.); for (int i=0;i<4;i++){ vec3 d = uPL[i].xyz-p; float r2 = dot(d,d); float k = uPL[i].w; float a = k*k/(r2+k*k*.35); a *= smoothstep(k*5.,k*1.5,sqrt(r2)); c += uPC[i]*a*max(0.,(dot(n,d)/sqrt(r2+1e-4)+wrap)/(1.+wrap)); }
  if (uDisco.w > .01) { vec3 d = p-uDisco.xyz; float L = length(d); d /= L; float a = atan(d.x,d.z)*9./3.14159+uT*.55, b = acos(clamp(d.y,-1.,1.))*9./3.14159; vec2 id = floor(vec2(a,b)), f = fract(vec2(a,b))-.5; float s = h2(mod(id,vec2(18.,64.))+3.); float m = smoothstep(.36,.20,length(f))*step(.42,s); vec3 h = .55+.45*cos(6.283*(s*3.+vec3(0.,.33,.67))+uT*1.3); c += h*m*uDisco.w*3.4/(1.+L*.18)*(.35+.65*max(0.,dot(n,-d))); }
  return c; }
vec3 fogit(vec3 c, vec3 p){ return mix(c, uFogC, clamp(uFogK*(.35+.65*smoothstep(3.,.0,p.y)),0.,.96)); }`;
const VERT = `attribute vec4 nrm, col, mat, skin; varying vec3 vP, vN, vL; varying vec4 vC; varying vec2 vUv; flat varying vec4 vM; varying float vPat;
#ifdef INST
attribute vec4 aA; attribute vec3 aC;
#else
uniform vec4 aA; uniform vec3 aC;
#endif
#ifdef RIG
uniform vec4 uRp[8], uRa[8];
void bone(int b, float w, inout vec3 p, inout vec3 n){ vec4 a = uRa[b], q = uRp[b]; if (abs(q.w) < .0001 || w < .004) return; if (dot(a.xyz,a.xyz) < .01) { p.z += .030*aA.y*sin(aA.x*1.+a.w)*smoothstep(.40,.0,length(p.xy-q.xy)); return; } float t = abs(q.w) > 50. ? aA.x : q.w*aA.y*sin(aA.x+a.w); t *= w; float s = sin(t), c = cos(t); vec3 k = a.xyz, d = p-q.xyz; p = q.xyz + d*c + cross(k,d)*s + k*dot(k,d)*(1.-c); n = n*c + cross(k,n)*s + k*dot(k,n)*(1.-c); }
#endif
#ifdef BODY
uniform mat4 uB[10];
#endif
#ifdef WALL
uniform sampler2D uPcs; mat4 pcs(float i){ int y = int(i+.5); return mat4(texelFetch(uPcs,ivec2(0,y),0),texelFetch(uPcs,ivec2(1,y),0),texelFetch(uPcs,ivec2(2,y),0),texelFetch(uPcs,ivec2(3,y),0)); } attribute float pid;
#endif
uniform float uTrem, uT; uniform vec4 uJig;
void main(){ vec3 p = position, n = nrm.xyz; vL = p; vC = vec4(col.rgb*col.rgb, col.a); vM = vec4(floor(mat.x*255.+.5), mat.yzw); vUv = uv; vPat = aA.z; vec3 t = aC;
if (vM.x < 3.5 || vM.x > 5.5 && vM.x < 6.5) vC.rgb *= mix(vec3(1.), t, vM.z);
#ifdef RIG
float w1 = skin.z*1.; int b0 = int(skin.x*255.+.5), b1 = int(skin.y*255.+.5); vec3 p1 = p, n1 = n; bone(b0,1.,p,n); if (w1 > .01) { bone(b1,1.,p1,n1); p = mix(p,p1,w1); n = mix(n,n1,w1); }
#endif
#ifdef BODY
{ float w1 = skin.z; mat4 M = uB[int(skin.x*255.+.5)]*(1.-w1) + uB[int(skin.y*255.+.5)]*w1; p = (M*vec4(p,1.)).xyz; n = mat3(M)*n; }
#endif
#ifdef INST
{ float s = aA.w; p.y *= 1.+s; p.xz *= 1.-s*.5; }
#endif
mat4 M = modelMatrix;
#ifdef USE_INSTANCING
M = modelMatrix*instanceMatrix;
#endif
#ifdef WALL
M = M*pcs(pid);
#endif
vec4 w = M*vec4(p,1.); vN = normalize(mat3(M)*n);
#ifdef JELLY
w.xyz += uJig.xyz*sin(p.y*18.+uT*34.)*uJig.w; 
#endif
vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`;
const FRAG = `${LIGHT}
uniform sampler2D uPr; uniform vec4 uFx; uniform float uEm, uFade; varying vec3 vP, vN, vL; varying vec4 vC; varying vec2 vUv; flat varying vec4 vM; varying float vPat;
#ifdef FLOOR
uniform float uFl; uniform vec4 uCr[4]; uniform vec3 uFc, uFd;
#endif
void main(){
#ifdef SHADOW
gl_FragColor = vec4(1.);
#else
if (uFade < .999 && h2(floor(gl_FragCoord.xy)) > uFade) discard;
vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; float ty = vM.x, ro = vM.y, pa = vM.z, ao = vC.a; vec3 alb = vC.rgb, em = vec3(0.), v = normalize(uCam-vP); float me = 0., wrap = 0., sheen = 0., sss = 0., coat = 0.;
#ifdef FLOOR
{ vec2 q = vP.xz; if (uFl < .5) { float x = q.x*5.5; float i = floor(x); float y = q.y*.9+h1(i)*7.; float j = floor(y); vec2 f = vec2(fract(x),fract(y)); float g = n2(vec2(q.x*70.,q.y*3.+i*9.))*.5+n2(vec2(q.x*26.,q.y*1.6+j*3.))*.5; alb = mix(uFc,uFd,g*.55+h2(vec2(i,j))*.45); float w = fwidth(x)*1.2; alb *= 1.-.55*max(smoothstep(.03+w,.0,min(f.x,1.-f.x)),smoothstep(.008+w*.2,.0,min(f.y,1.-f.y))); ro = .34+.2*g; coat = .5; }
 else if (uFl < 1.5) { vec2 g = q*3.2; float a = n2(q*42.), p = 0.; vec2 c = fract(g)-.5; float r = length(c); p = smoothstep(.02,.0,abs(r-.36)-.02)+smoothstep(.12,.10,r)+smoothstep(.03,.0,abs(abs(c.x)+abs(c.y)-.5)-.015); alb = mix(uFc,uFd,clamp(p,0.,1.)*.75)*(.80+.34*a); ro = .95; sheen = .5; }
 else if (uFl < 2.5) { float a = n2(q*60.)*.5+n2(q*150.)*.5; alb = mix(uFc,uFd,step(.985,fract(q.x*1.7))+.6*a); ro = .95; }
 else if (uFl < 3.5) { vec2 t = vec2(q.x/1.15, q.y/ .92); vec2 f = fract(t); vec2 id = floor(t); bool fl = mod(id.x+id.y,2.)<.5; float s = fl ? q.y : q.x; float g = n2(vec2(s*220.,(fl?q.x:q.y)*9.))*.6+.4*step(.5,fract(s*52.)); alb = mix(uFc,uFd,g*.5); vec2 e = min(f,1.-f)*vec2(1.15,.92); float ed = min(e.x, e.y); alb = mix(vec3(.05,.10,.06), alb, smoothstep(.028,.034,ed)); ro = .75; sheen = .2; }
 else { vec2 g = q*2.1; vec2 f = min(fract(g),1.-fract(g)); float e = min(f.x,f.y); alb = mix(uFc,uFd,step(.5,h2(floor(g)))*.5); alb *= .55+.45*smoothstep(.012,.024,e); em += vec3(.10,.7,.9)*smoothstep(.020,.008,abs(e-.05))*.5*step(.7,h2(floor(g)+9.)); ro = .22; coat = .8; }
 for (int i=0;i<4;i++) if (uCr[i].w > .01) { vec2 d = vP.xz-uCr[i].xy; float r = length(d)/uCr[i].z, a = atan(d.y,d.x); float k = abs(fract(a*1.75+n2(d*7.)*.35+h1(float(i))*3.)-.5); float ln = smoothstep(.055,.0,k*r)*smoothstep(1.5+.5*sin(a*5.),.2,r); alb *= 1.-uCr[i].w*max(ln*.85, .72*smoothstep(1.,.15,r+n2(d*9.)*.3)); }
 ao *= .55+.45*smoothstep(.0,.35,min(1.86-abs(vP.x),vP.z+2.12)); }
#else
if (ty < .5) { coat = .25; } else if (ty < 1.5) { sss = 1.; wrap = .35; coat = .30; float e = n2(vL.xy*900.+vL.z*300.); alb *= .97+.05*e; }
else if (ty < 2.5) { sheen = .55; wrap = .18; float w = sin(vL.x*1100.)*sin(vL.y*1100.+vL.z*1100.); alb *= .97+.03*w*smoothstep(.004,.0005,length(fwidth(vL)));
#ifdef STRIPE
 float s = step(.5,fract(vL.x*13.)); alb = mix(alb, alb*vec3(uFx.x,uFx.y,uFx.z)*1., s*vM.z*step(.3,uFx.w));
#endif
}
else if (ty < 3.5) { sheen = .9; wrap = .25; float s = n3(vec3(vL.x*120.,vL.y*30.,vL.z*36.)); alb *= .84+.30*s; if (pa > .5 && vPat > .5) { float k = sin(vL.z*46.+sin(vL.x*22.)*1.6+vL.y*14.); if (vPat < 1.5) alb *= mix(1.,.42,smoothstep(.15,.55,k)); else { float b = n3(vL*13.+vPat*5.); alb = mix(alb, vPat < 2.5 ? vec3(.05,.045,.05) : (b>.62 ? vec3(.55,.22,.05) : vec3(.05,.045,.05)), smoothstep(.50,.56,b)); } } }
else if (ty < 4.5) { me = 1.; } else if (ty < 5.5) { em = alb*(.25+pa*2.6)*uEm; } else if (ty < 6.5) { coat = 1.; }
else if (ty < 7.5) { float g = n3(vec3(vL.x*26.,vL.y*5.,vL.z*26.)), k = n3(vec3(vL.x*140.,vL.y*9.,vL.z*140.)); alb *= .74+.36*g+.16*k; coat = .35; }
else if (ty < 8.5) { alb *= .88+.20*n3(vL*30.); em = vec3(3.2,.75,.12)*pa*(.75+.35*sin(uT*5.+vL.x*20.)); } else if (ty < 9.5) { vec3 t = texture2D(uPr,vUv).rgb; alb *= t; coat = .2; }
else if (ty < 10.5) { wrap = .5; sheen = .25; alb *= .86+.24*n3(vL*24.); em += alb*uSun*.10*max(0.,dot(-n,uSD)); } else { vec3 t = texture2D(uPr,vUv).rgb; alb = t*.12; em = t*t*(.5+pa*1.9)*uEm*(.94+.06*sin(vL.y*900.+uT*9.)); coat = .7; }
#endif
#ifdef FACE
{ float up = smoothstep(-.12,.12,vL.y); alb = mix(alb, vec3(.018,.016,.015), uFx.y*smoothstep(.20,.75,n3(vL*16.)+.35*uFx.y)*.92); alb = mix(alb, vec3(.30,.55,.10), uFx.z*smoothstep(.45,.62,n3(vL*22.)+uFx.z*.25)*smoothstep(.0,.05,vL.z)*(1.-step(2.5,ty)*step(ty,3.5))); alb = mix(alb, vec3(1.,.18,.10)*.7, uFx.w*.55*sss); }
#endif
float fin = step(abs(vP.x),1.95)*step(-2.25,vP.z)*step(vP.y,2.85); float fr = uFrost < .01 ? 0. : fin*smoothstep(.30,.85,uFrost*1.25-(n3(vP*7.)*.30+n3(vP*23.+3.)*.30+n3(vP*71.)*.22)); fr *= .55+.45*n3(vP*130.); if (fr > 0.) { alb = mix(alb, vec3(.72,.88,1.), fr*.8); ro = mix(ro,.25,fr); coat = max(coat,fr); me *= 1.-fr*.6; float s = step(.985,h2(floor(vP.xz*260.)+floor(vP.y*260.))); em += s*fr*.6; }
float wt = clamp(max(uWet, uFx.x*0.
#ifdef FACE
 +uFx.x
#endif
),0.,1.); alb *= 1.-.30*wt*(1.-me); ro = mix(ro,min(ro,.14),wt*.85); coat = max(coat,wt*.9);
float ndl = dot(n,uSD), nl = max((ndl+wrap)/(1.+wrap),0.), nv = max(dot(n,v),.02); float s = ndl > -wrap ? shadow(vP,n) : 0.; vec3 h = normalize(v+uSD); float nh = max(dot(n,h),0.), vh = max(dot(v,h),0.); float a = max(ro*ro,.006), a2 = a*a, dd = nh*nh*(a2-1.)+1., D = a2/(3.14159*dd*dd); vec3 F0 = mix(vec3(.04),alb,me); vec3 F = F0+(1.-F0)*pow(1.-vh,5.);
float hy = n.y*.5+.5; vec3 amb = mix(uGnd,uSky,hy); vec3 df = alb*(1.-me); vec3 sun = uSun*nl*s; if (sss > .5) { vec3 k = vec3(1.,.62,.50); sun = uSun*mix(vec3(s*nl), vec3(smoothstep(-.35,1.,ndl))*k*(.35+.65*s), .38)*1.10; amb = mix(amb, amb*vec3(1.08,.99,.94), .8); }
vec3 L = lamps(vP,n,max(wrap,.15)); vec3 aoc = mix(vec3(ao), pow(vec3(ao), vec3(.62,.86,1.)), .7); vec3 c = df*(amb*aoc + sun*mix(1.,ao,.35) + L*mix(1.,ao,.5)); c += min(D*.25,18.)*F*uSun*max(ndl,0.)*s*mix(1.,.6,ro);
vec3 rf = reflect(-v,n); float fz = pow(1.-nv,5.); vec3 E = env(rf,ro); if (me > .5) c += E*alb*1.35*ao + L*alb*.7; else c += E*(.04+.96*fz*(1.-ro*.7))*coat*ao; c += sheen*pow(1.-nv,3.2)*(alb*.7+.12)*(amb*.8+uSun*.22*s+L*.3)*ao; c += sss*alb*vec3(1.,.35,.22)*pow(1.-nv,3.)*(amb*.35+uSun*.12*s);
c += em*mix(1.,ao,.3); gl_FragColor = vec4(fogit(c,vP),1.);
#endif
}`;
const casters = []; export const stat = { casters };
const F4 = () => new THREE.Vector4();
export function paint(defs = {}, own = {}) {
  const o = { uFx: { value: F4() }, uEm: { value: 1 }, uFade: { value: 1 }, uJig: { value: F4() }, aA: { value: F4() }, aC: { value: v3(1, 1, 1) }, uRp: { value: arr(8, F4) }, uRa: { value: arr(8, F4) }, ...own };
  const m = new THREE.ShaderMaterial({ uniforms: { ...U, ...o }, vertexShader: VERT, fragmentShader: FRAG, defines: { ...defs }, side: defs.TWO ? THREE.DoubleSide : THREE.FrontSide }); m.o = o; m.dm = new THREE.ShaderMaterial({ uniforms: { ...U, ...o }, vertexShader: VERT, fragmentShader: FRAG, defines: { ...defs, SHADOW: 1 }, side: THREE.DoubleSide, colorWrite: false }); return m;
}
export const cast = (mesh) => { casters.push(mesh); return mesh; }, uncast = (mesh) => { const i = casters.indexOf(mesh); if (i >= 0) casters.splice(i, 1); };
export class Sun { // one soft shadow map over the room
  constructor(r, n = 1536) { this.r = r; const t = new THREE.DepthTexture(n, n); t.compareFunction = THREE.LessEqualCompare; t.minFilter = t.magFilter = THREE.LinearFilter; this.rt = new THREE.WebGLRenderTarget(n, n, { depthTexture: t, depthBuffer: true, stencilBuffer: false }); U.uSh.value = t; this.cam = new THREE.OrthographicCamera(-2.9, 2.9, 3.0, -2.6, .5, 16); this.sc = new THREE.Scene(); this.sc.matrixAutoUpdate = false; this.at = v3(0, .8, -.1); }
  render(scene) { const c = this.cam, d = U.uSD.value; c.position.copy(this.at).addScaledVector(d, 8); c.up.set(0, 1, 0); c.lookAt(this.at); c.updateMatrixWorld(); c.updateProjectionMatrix(); U.uSM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    scene.updateMatrixWorld(); const r = this.r, hid = []; for (const o of scene.children) if (o.visible && !casters.includes(o) && !o.userData.group) { o.visible = false; hid.push(o); } const sw = []; for (const o of casters) if (o.material.dm) { sw.push(o, o.material); o.material = o.material.dm; } const keep = U.uSh.value; U.uSh.value = null; r.setRenderTarget(this.rt); r.clear(); r.render(scene, c); U.uSh.value = keep; for (let i = 0; i < sw.length; i += 2) sw[i].material = sw[i + 1]; for (const o of hid) o.visible = true; r.setRenderTarget(null); }
}
// ---- files
const gz = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(u); const b = await r.arrayBuffer(), h = new Uint8Array(b, 0, 2); if (h[0] !== 31 || h[1] !== 139) return b; return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); };
export const MODELS = {}; const files = {};
const geo = (b, j) => { const [p, n, c, m, s, u, f] = j.o, N = j.n, P = new Int16Array(b, p, N * 4), X = new Float32Array(N * 3), k = j.s / 32767; for (let i = 0; i < N; i++) { X[i * 3] = P[i * 4] * k; X[i * 3 + 1] = P[i * 4 + 1] * k; X[i * 3 + 2] = P[i * 4 + 2] * k; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(X, 3)); g.setAttribute('nrm', new THREE.BufferAttribute(new Int8Array(b, n, N * 4), 4, true)); g.setAttribute('col', new THREE.BufferAttribute(new Uint8Array(b, c, N * 4), 4, true)); g.setAttribute('mat', new THREE.BufferAttribute(new Uint8Array(b, m, N * 4), 4, true)); g.setAttribute('skin', new THREE.BufferAttribute(new Uint8Array(b, s, N * 4), 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(b, u, N * 2), 2, true)); g.setIndex(new THREE.BufferAttribute(j.big ? new Uint32Array(b, f, j.i) : new Uint16Array(b, f, j.i), 1)); g.boundingSphere = new THREE.Sphere(v3((j.lo[0] + j.hi[0]) / 2, (j.lo[1] + j.hi[1]) / 2, (j.lo[2] + j.hi[2]) / 2), Math.hypot(j.hi[0] - j.lo[0], j.hi[1] - j.lo[1], j.hi[2] - j.lo[2]) / 2 * 1.4); return g; };
export const load = (k) => files[k] ||= Promise.all([fetch(`data/${k}.json`).then((r) => r.json()), gz(`data/${k}.bin.gz`)]).then(([j, b]) => { for (const n in j.m) MODELS[n] = { ...j.m[n], g: geo(b, j.m[n]), name: n }; return { j, b }; });
export const loadPrint = async () => { const t = await new THREE.TextureLoader().loadAsync('data/print.webp'); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.generateMipmaps = true; U.uPr.value = t; };
const rig = (m, o) => { if (!m.rig) return; for (const k in m.rig) { const r = m.rig[k]; o.uRp.value[+k].set(r[0], r[1], r[2], r[6]); o.uRa.value[+k].set(r[3], r[4], r[5], r[7]); } };
export const single = (name, defs = {}) => { const m = MODELS[name], mt = paint({ ...(m.rig ? { RIG: 1 } : {}), ...defs }); rig(m, mt.o); const o = new THREE.Mesh(m.g, mt); o.frustumCulled = false; o.model = m; o.o = mt.o; return o; };
export class Pool { // many of the same thing
  constructor(scene, name, n) { const m = MODELS[name]; this.name = name; this.max = n; const g = m.g.clone(); this.A = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage); this.C = new THREE.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3).setUsage(THREE.DynamicDrawUsage); g.setAttribute('aA', this.A); g.setAttribute('aC', this.C); const mt = paint({ INST: 1, ...(m.rig ? { RIG: 1 } : {}) }); rig(m, mt.o); this.m = new THREE.InstancedMesh(g, mt, n); this.m.frustumCulled = false; this.m.count = 0; this.m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.o = mt.o; this.n = 0; scene.add(this.m); cast(this.m); }
  begin() { this.n = 0; }
  put(mat, ph = 0, amp = 0, pat = 0, sq = 0, c = null) { const i = this.n; if (i >= this.max) return; this.n++; mat.toArray(this.m.instanceMatrix.array, i * 16); const a = this.A.array; a[i * 4] = ph; a[i * 4 + 1] = amp; a[i * 4 + 2] = pat; a[i * 4 + 3] = sq; const k = this.C.array; if (c) { k[i * 3] = c[0]; k[i * 3 + 1] = c[1]; k[i * 3 + 2] = c[2]; } else k[i * 3] = k[i * 3 + 1] = k[i * 3 + 2] = 1; }
  end() { const c = this.m.count = this.n; this.m.visible = c > 0; if (c) { this.m.instanceMatrix.needsUpdate = this.A.needsUpdate = this.C.needsUpdate = true; } }
}
// a little builder for boxes and slabs made on the spot
export class Build {
  constructor() { this.p = []; this.n = []; this.c = []; this.m = []; this.u = []; this.b = []; this.f = []; this.k = 0; }
  face(pts, nn, col, mat, id = 0, uv = null, ao = null) { pts.forEach((q, i) => { this.p.push(...q); this.n.push(nn[0] * 127, nn[1] * 127, nn[2] * 127, 0); this.c.push(col[0] * 255, col[1] * 255, col[2] * 255, (ao ? ao[i] : 1) * 255); this.m.push(...mat, 0); this.u.push(...(uv ? uv[i] : [0, 0])); this.b.push(id); }); for (let i = 2; i < pts.length; i++) this.f.push(this.k, this.k + i - 1, this.k + i); this.k += pts.length; }
  box(x, y, z, w, h, d, col, mat, id = 0) { const a = [x - w / 2, y - h / 2, z - d / 2], b = [x + w / 2, y + h / 2, z + d / 2], P = (i, j, k) => [i ? b[0] : a[0], j ? b[1] : a[1], k ? b[2] : a[2]]; const F = (q, n) => this.face(q.map((v) => P(...v)), n, col, mat, id); F([[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], [0, 0, 1]); F([[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]], [0, 0, -1]); F([[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]], [1, 0, 0]); F([[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]], [-1, 0, 0]); F([[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]], [0, 1, 0]); F([[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], [0, -1, 0]); }
  geo() { const g = new THREE.BufferGeometry(), A = THREE.BufferAttribute; g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('nrm', new A(new Int8Array(this.n.map(Math.round)), 4, true)); g.setAttribute('col', new A(new Uint8Array(this.c.map((v) => Math.max(0, Math.min(255, Math.round(v))))), 4, true)); g.setAttribute('mat', new A(new Uint8Array(this.m), 4, true)); g.setAttribute('skin', new A(new Uint8Array(this.k * 4), 4, true)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('pid', new THREE.Float32BufferAttribute(this.b, 1)); g.setIndex(this.f); return g; }
}
export const hex = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
export const MT = { plain: (r = .6, p = 0) => [0, r * 255, p * 255], cloth: (r = .85, p = 0) => [2, r * 255, p * 255], metal: (r = .3) => [4, r * 255, 0], glow: (p = .5) => [5, 100, p * 255], gloss: (r = .2) => [6, r * 255, 0], wood: (r = .5) => [7, r * 255, 0], plaster: () => [8, 230, 0], print: (r = .6) => [9, r * 255, 0], screen: (p = .8) => [11, 50, p * 255] };
