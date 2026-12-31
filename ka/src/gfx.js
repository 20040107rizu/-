// One paint for the whole film: moonlight from behind the sleeper, skin that glows at its edges, pores and weave up close, blood seen through the skin, and a lens that blurs what is not near.
import * as THREE from 'three';
export const V3 = THREE.Vector3, C3 = (h) => new THREE.Color(h), M4 = THREE.Matrix4, Q4 = THREE.Quaternion;
const v3 = (x = 0, y = 0, z = 0) => new V3(x, y, z), arr = (n, f) => Array.from({ length: n }, f), F4 = () => new THREE.Vector4();
export const U = {
  uSun: { value: v3(1.5, 2.1, 3.3) }, uSD: { value: v3(.46, .56, -.69).normalize() }, uSky: { value: v3(.16, .22, .40) }, uGnd: { value: v3(.10, .09, .15) }, uCam: { value: v3() }, uT: { value: 0 },
  uSh: { value: null }, uSM: { value: new M4() }, uShK: { value: 1 }, uPr: { value: null }, uDet: { value: null }, uWall: { value: v3(.5, .5, .6) }, uFogC: { value: v3(.05, .08, .16) }, uFogK: { value: .10 }, uFoc: { value: new THREE.Vector4(.5, .25, 1, 0) },
  uPL: { value: arr(4, () => new THREE.Vector4(0, 1, 0, .001)) }, uPC: { value: arr(4, () => v3()) }, uVein: { value: arr(6, () => new THREE.Vector4(0, -9, 0, .1)) }, uVK: { value: arr(6, () => 0) }, uBite: { value: arr(8, () => new THREE.Vector4(0, -9, 0, 0)) }, uHand: { value: new THREE.Vector4(0, -9, 0, 0) }, uHandD: { value: new THREE.Vector4(0, 1, .3, 1) }, uSpot: { value: new THREE.Vector4(0, -9, 0, 0) }, uSpotD: { value: new THREE.Vector4(0, -1, 0, .9) },
};
export const NOISE = `float h1(float n){ return fract(sin(n*127.1)*43758.5453); } float h2(vec2 p){ p = fract(p*vec2(.1031,.1030)); p += dot(p, p.yx+33.33); return fract((p.x+p.y)*p.x*37.7); } float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float n3(vec3 p){ float z = floor(p.z), f = fract(p.z); f = f*f*(3.-2.*f); return mix(n2(p.xy+z*17.3), n2(p.xy+(z+1.)*17.3), f); }`;
export const LIGHT = `precision highp sampler2DShadow; uniform vec3 uSun, uSD, uSky, uGnd, uCam, uWall, uFogC; uniform float uT, uShK, uFogK; uniform sampler2DShadow uSh; uniform mat4 uSM; uniform vec4 uPL[4], uFoc; uniform vec3 uPC[4];
${NOISE}
float coc(vec3 p){ float d = distance(uCam,p); float c = d < uFoc.x ? -clamp((uFoc.x-d)/(uFoc.x*.62),0.,1.) : clamp((d-uFoc.x-uFoc.y)/(uFoc.x*4.6), 0., 1.); return .5+.5*c*uFoc.z; }
float shadow(vec3 p, vec3 n){ vec4 q = uSM*vec4(p+n*.014,1.); vec3 c = q.xyz; if (any(lessThan(c, vec3(.002))) || any(greaterThan(c, vec3(.998)))) return 1.; c.z -= .0010; float a = 0., r = h2(gl_FragCoord.xy)*6.283; mat2 R = mat2(cos(r),-sin(r),sin(r),cos(r)); const float k = .0024; a += texture(uSh, c+vec3(R*vec2(-.9,-.3)*k,0.)); a += texture(uSh, c+vec3(R*vec2(.3,-.9)*k,0.)); a += texture(uSh, c+vec3(R*vec2(.9,.3)*k,0.)); a += texture(uSh, c+vec3(R*vec2(-.3,.9)*k,0.)); a += texture(uSh, c+vec3(R*vec2(.0,.4)*k,0.)); return mix(1., a*.2, uShK); }
vec3 env(vec3 r, float ro){ float s = mix(.05,.6,ro); vec3 c = mix(uGnd*1.1, uSky*uWall*1.6, smoothstep(-.35,.45,r.y)); vec2 w = vec2(r.x*1.1-.42, r.y-.46); vec2 a = abs(w); float win = smoothstep(.34+s,.34-s,a.x)*smoothstep(.36+s,.36-s,a.y)*step(r.z,.2)*(1.-.8*smoothstep(.02+s*.3,.0,min(a.x,a.y))*(1.-ro)); return c + win*uSun*.42*(1.-ro*.6); }
vec3 lamps(vec3 p, vec3 n, float wrap){ vec3 c = vec3(0.); for (int i=0;i<4;i++){ vec3 d = uPL[i].xyz-p; float r2 = dot(d,d); float k = uPL[i].w; float a = k*k/(r2+k*k*.35); a *= smoothstep(k*6.,k*1.5,sqrt(r2)); c += uPC[i]*a*max(0.,(dot(n,d)/sqrt(r2+1e-4)+wrap)/(1.+wrap)); } return c; }
vec3 fogit(vec3 c, vec3 p){ float d = distance(uCam,p); return mix(c, uFogC, 1.-exp(-uFogK*max(0.,d-.4))); }`;
const VERT = `attribute vec4 nrm, col, mat, skin; varying vec3 vP, vN, vL, vR; varying vec4 vC; varying vec2 vUv; flat varying vec4 vM; varying float vPat;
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
uniform mat4 uB[14];
#endif
#ifdef ABD
uniform float uFull;
#endif
uniform float uT; uniform vec3 uCam;
void main(){ vec3 p = position, n = nrm.xyz; vL = p; vR = n; vC = vec4(col.rgb*col.rgb, col.a); vM = vec4(floor(mat.x*255.+.5), mat.yzw); vUv = uv; vPat = aA.z; vec3 t = aC;
if (vM.x < 3.5 || vM.x > 5.5 && vM.x < 6.5) vC.rgb *= mix(vec3(1.), t, vM.z);
#ifdef ABD
{ float z = clamp(p.z/.52,0.,1.), k = sin(min(1.,z*1.12)*3.1416); p.xy *= 1.+uFull*1.55*k; p.z *= 1.+uFull*.32; p.y -= uFull*.075*k; n.z *= 1.-.4*uFull; n = normalize(n); }
#endif
#ifdef RIG
float w1 = skin.z*1.; int b0 = int(skin.x*255.+.5), b1 = int(skin.y*255.+.5); vec3 p1 = p, n1 = n; bone(b0,1.,p,n); if (w1 > .01) { bone(b1,1.,p1,n1); p = mix(p,p1,w1); n = mix(n,n1,w1); }
#endif
#ifdef BODY
{ float w1 = skin.z; mat4 M = uB[int(skin.x*255.+.5)]*(1.-w1) + uB[int(skin.y*255.+.5)]*w1;
#ifdef HAIR
 p.xyz += nrm.xyz*0.;
#endif
 p = (M*vec4(p,1.)).xyz; n = mat3(M)*n; }
#endif
mat4 M = modelMatrix;
#ifdef USE_INSTANCING
M = modelMatrix*instanceMatrix;
#endif
vec4 w = M*vec4(p,1.); vN = normalize(mat3(M)*n); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`;
const FRAG = `${LIGHT}
uniform sampler2D uPr, uDet; uniform vec4 uFx, uVein[6], uBite[8], uHand, uHandD, uSpot, uSpotD; uniform float uVK[6]; uniform float uEm, uFade; varying vec3 vP, vN, vL, vR; varying vec4 vC; varying vec2 vUv; flat varying vec4 vM; varying float vPat;
#ifdef ABD
uniform float uFull;
#endif
#ifdef FLOOR
uniform float uFl; uniform vec3 uFc, uFd;
#endif
#ifdef WALLP
uniform float uWp; uniform vec3 uWa, uWb, uWc;
#endif
float cap2(vec2 p, vec2 a, vec2 b){ p -= a; b -= a; return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.)); }
float handsdf(vec2 p){ float d = length(p*vec2(1.,.86))-.40; d = min(d, cap2(p,vec2(-.28,.25),vec2(-.40,.86))-.105); d = min(d, cap2(p,vec2(-.09,.32),vec2(-.12,1.02))-.11); d = min(d, cap2(p,vec2(.10,.32),vec2(.15,.99))-.11); d = min(d, cap2(p,vec2(.27,.24),vec2(.40,.80))-.095); d = min(d, cap2(p,vec2(-.28,-.10),vec2(-.72,.34))-.12); return min(d, cap2(p,vec2(0.,-.2),vec2(0.,-1.7))-.24); }
vec3 bump(vec3 n, vec3 x, vec3 y, vec2 dh, float k){ vec3 r1 = cross(y,n), r2 = cross(n,x); float det = dot(x,r1); vec3 g = sign(det)*(dh.x*r1+dh.y*r2)*k; return normalize(abs(det)*n-g); }
vec3 veinmap(vec3 p){ float r = 0., g = 0.; for (int i=0;i<6;i++){ if (uVK[i] < .01) continue; float d = distance(p,uVein[i].xyz)/uVein[i].w; if (d > 1.25) continue; vec3 q = p*34.+float(i)*7.; float a = n3(q), b = n3(q*2.3+4.); float l = smoothstep(.10,.0,abs(a-.5))+.75*smoothstep(.075,.0,abs(b-.5)); float pu = .62+.38*pow(.5+.5*sin(uT*7.-d*4.+float(i)),3.); r += (l*.95+.34)*smoothstep(1.1,.10,d)*uVK[i]*pu; g += smoothstep(.10,.0,abs(d-1.02))*uVK[i]*.35; } return vec3(r,g,0.); }
void main(){
#ifdef SHADOW
gl_FragColor = vec4(1.);
#else
if (uFade < .999 && h2(floor(gl_FragCoord.xy)) > uFade) discard;
vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; float ty = vM.x, ro = vM.y, pa = vM.z, ao = vC.a; vec3 alb = vC.rgb, em = vec3(0.), v = normalize(uCam-vP); float me = 0., wrap = 0., sheen = 0., sss = 0., coat = 0.; float dist = distance(uCam,vP); vec3 dx = dFdx(vP), dy = dFdy(vP);
// fine relief, seen only from very near
float near = smoothstep(1.5,.25,dist); vec3 an = abs(vR); float jt = (h2(gl_FragCoord.xy)-.5)*.16; vec3 lx = dFdx(vL), ly = dFdy(vL); vec2 q, qx, qy; if (an.y+jt > max(an.x,an.z)) { q = vL.xz; qx = lx.xz; qy = ly.xz; } else if (an.x+jt > an.z) { q = vL.zy; qx = lx.zy; qy = ly.zy; } else { q = vL.xy; qx = lx.xy; qy = ly.xy; }
#ifdef FLOOR
{ vec2 q = vP.xz; if (uFl < .5) { float x = q.x*5.5; float i = floor(x); float y = q.y*.9+h1(i)*7.; float j = floor(y); vec2 f = vec2(fract(x),fract(y)); float g = n2(vec2(q.x*70.,q.y*3.+i*9.))*.5+n2(vec2(q.x*26.,q.y*1.6+j*3.))*.5; alb = mix(uFc,uFd,g*.55+h2(vec2(i,j))*.45); float w = fwidth(x)*1.2; alb *= 1.-.55*max(smoothstep(.03+w,.0,min(f.x,1.-f.x)),smoothstep(.008+w*.2,.0,min(f.y,1.-f.y))); ro = .30+.2*g; coat = .7; }
 else if (uFl < 1.5) { vec2 t = vec2(q.x/1.45, q.y/.98); vec2 f = fract(t); vec2 id = floor(t); bool fl = mod(id.x+id.y,2.)<.5; float s = fl ? q.y : q.x; float g = n2(vec2(s*220.,(fl?q.x:q.y)*9.))*.6+.4*step(.5,fract(s*52.)); alb = mix(uFc,uFd,g*.5); vec2 e = min(f,1.-f)*vec2(1.45,.98); alb = mix(vec3(.05,.10,.06), alb, smoothstep(.030,.036,min(e.x,e.y))); ro = .7; sheen = .3; }
 else { vec2 g = q*1.7; vec2 f = min(fract(g),1.-fract(g)); float e = min(f.x,f.y); alb = mix(uFc,uFd,step(.5,h2(floor(g)))*.5); alb *= .55+.45*smoothstep(.010,.020,e); if (uFl > 2.5) { float s = fract((q.x+q.y)*2.2); alb = mix(alb, mix(vec3(.75,.42,.03),vec3(.02),step(.5,s)), step(1.35,abs(q.x))*step(abs(q.x),1.62)); } ro = .20; coat = .9; }
 ao *= .45+.55*smoothstep(.0,.6,min(2.5-abs(vP.x),vP.z+2.6)); }
#endif
#ifdef WALLP
{ vec2 q = vUv; if (uWp < .5) { float s = fract(q.x*6.); alb = mix(uWa,uWb,step(.5,s)); vec2 f = fract(vec2(q.x*6.,q.y*3.)+vec2(0.,floor(q.x*6.)*.5))-.5; alb = mix(alb,uWc,smoothstep(.09,.07,length(f*vec2(.5,1.)))*.7); } else if (uWp < 1.5) { alb = mix(uWa,uWb,n2(q*9.)*.6+n2(q*60.)*.4); } else if (uWp < 2.5) { float h = fract(q.y*1.6); alb = uWa*(.86+.14*n2(q*vec2(3.,60.))); alb = mix(alb,uWb,smoothstep(.02,.0,min(h,1.-h))); float g = fract(q.x*1.1); alb = mix(alb,uWb,smoothstep(.012,.0,min(g,1.-g))); } else { vec2 f = fract(q*vec2(1.25,1.25)); vec2 e = min(f,1.-f); alb = mix(uWa,uWb,.4*n2(q*7.)); alb *= .5+.5*smoothstep(.008,.022,min(e.x,e.y)); vec2 r = abs(e-.07); alb = mix(alb,uWc,smoothstep(.020,.014,length(r))); me = .7; ro = .42; }
 alb *= .92+.08*n2(q*140.); ao *= .5+.5*smoothstep(-.05,.7,vP.y)*smoothstep(3.45,2.6,vP.y); if (me < .5) ro = .92; }
#endif
#if !defined(FLOOR) && !defined(WALLP)
if (ty < .5) { coat = .25; } else if (ty < 1.5) { sss = pa > .5 ? .35 : 1.; wrap = .30; coat = pa > .5 ? .9 : .42; 
#ifdef GIANT
 vec2 a = q*21.; vec4 t0 = texture2D(uDet,a), t1 = texture2D(uDet,a+qx*21.), t2 = texture2D(uDet,a+qy*21.); float k = pa > .5 ? .15 : 1.; n = bump(n,dx,dy,vec2(t1.r-t0.r,t2.r-t0.r),.00095*near*k); alb *= 1.-(1.-t0.r)*.20*near*k; vec4 m = texture2D(uDet,q*2.3); alb *= mix(vec3(1.),vec3(1.06,.90,.86),(m.a-.4)*.9*k); ro = mix(ro,ro+.22*(t0.r-.6),near*k);
 for (int i=0;i<8;i++) if (uBite[i].w > .001) { vec3 d = vP-uBite[i].xyz; float r = length(d)/uBite[i].w; if (r < 1.7) { float b = smoothstep(1.,.0,r); n = normalize(n+normalize(d+n*.002)*b*(1.-b)*2.6); alb = mix(alb, alb*vec3(1.35,.42,.38), smoothstep(1.7,.2,r)*.85); alb = mix(alb, vec3(.30,.01,.01), smoothstep(.10,.05,r)); } }
 vec3 vm = veinmap(vP); em += vec3(2.7,.20,.12)*vm.x*.62 + vec3(2.6,.7,.25)*vm.y; alb = mix(alb, vec3(.8,.10,.08), clamp(vm.x*.5,0.,.7));
#endif
}
else if (ty < 2.5) { sheen = .75; wrap = .22; vec2 a = q*22.; float wf = near*(1.-smoothstep(.22,.55,max(length(dFdx(a)),length(dFdy(a)))*32.)); float t0 = texture2D(uDet,a).g; vec2 dh = vec2(texture2D(uDet,a+qx*22.).g, texture2D(uDet,a+qy*22.).g)-t0; n = bump(n,dx,dy,dh,.0042*wf); alb *= mix(.95,.74+.36*t0,wf);
#ifdef PJ
 alb = mix(alb, alb*uFx.rgb, pa*step(.01,uFx.w)); if (uFx.w > 1.5 && pa < .5) { float s = fract(vL.x*(uFx.w > 2.5 ? 34. : 17.)); float w = fwidth(vL.x)*34.; alb = mix(alb, alb*uFx.rgb, smoothstep(.5-w,.5+w,abs(s-.5)*2.)*(uFx.w > 2.5 ? .55 : .9)); }
#endif
}
else if (ty < 3.5) { sheen = .9; wrap = .25; float s = n3(vec3(vL.x*220.,vL.y*50.,vL.z*66.)); alb *= .80+.36*s; if (pa > .5 && vPat > .5) { float k = sin(vL.z*46.+sin(vL.x*22.)*1.6+vL.y*14.); if (vPat < 1.5) alb *= mix(1.,.42,smoothstep(.15,.55,k)); else { float b = n3(vL*13.+vPat*5.); alb = mix(alb, vPat < 2.5 ? vec3(.05,.045,.05) : (b>.62 ? vec3(.55,.22,.05) : vec3(.05,.045,.05)), smoothstep(.50,.56,b)); } } }
else if (ty < 4.5) { me = 1.; vec4 m = texture2D(uDet,q*3.1); ro = clamp(ro+(m.a-.5)*.35,.08,.9); alb *= .82+.3*m.b; } else if (ty < 5.5) { em = alb*(.25+pa*2.6)*uEm; } else if (ty < 6.5) { coat = 1.; }
else if (ty < 7.5) { float g = n3(vec3(vL.x*26.,vL.y*5.,vL.z*26.)), k = n3(vec3(vL.x*140.,vL.y*9.,vL.z*140.)); alb *= .70+.40*g+.18*k; coat = .5; }
else if (ty < 8.5) { alb *= .88+.20*n3(vL*30.); } else if (ty < 9.5) { vec3 t = texture2D(uPr,vUv).rgb; alb *= t; coat = .2; }
else if (ty < 10.5) { wrap = .5; sheen = .3; alb *= .86+.24*n3(vL*24.); em += alb*uSun*.16*max(0.,dot(-n,uSD));
#ifdef ABD
 float z = clamp(vL.z/.52,0.,1.); float fill = smoothstep(.02,.14,uFull*1.25-abs(z-.5)*.35); vec3 bl = mix(vec3(.36,.012,.018),vec3(.95,.05,.03),pow(1.-abs(dot(n,v)),1.4)); alb = mix(alb, bl, fill*(.45+.55*uFull)); float bk = pow(max(0.,dot(-v,uSD)*.5+.5),2.); em += vec3(1.9,.05,.03)*fill*(.10+.55*uFull)*(.35+1.1*bk)*(.8+.2*sin(uT*5.)); coat = .4+.6*fill; ro = mix(ro,.12,fill);
#endif
} else { vec3 t = texture2D(uPr,vUv).rgb; alb = vC.rgb*.5; em = vC.rgb*(.05+pa); coat = .7; }
#endif
#ifdef FACE
alb = mix(alb, vec3(.9,.14,.08), uFx.w*.45*sss);
#endif
float ndl = dot(n,uSD), nl = max((ndl+wrap)/(1.+wrap),0.), nv = max(dot(n,v),.02); float s = ndl > -wrap ? shadow(vP,n) : 0.;
// what is about to land on her
if (uHand.w > .003) { vec2 d = vP.xz-uHand.xz; float c = uHandD.x, e = uHandD.y; d = vec2(d.x*e-d.y*c, d.x*c+d.y*e)/uHandD.z; d.x *= uHandD.w; float so = mix(.55,.05,uHand.w); float k = smoothstep(so,-so*.45,handsdf(d*1.0+vec2(0.,.30)))*smoothstep(.55,.0,abs(vP.y-uHand.y)-.1); float dk = k*uHand.w; s *= 1.-dk; ao *= 1.-.78*dk; }
vec3 h = normalize(v+uSD); float nh = max(dot(n,h),0.), vh = max(dot(v,h),0.); float a = max(ro*ro,.006), a2 = a*a, dd = nh*nh*(a2-1.)+1., D = a2/(3.14159*dd*dd); vec3 F0 = mix(vec3(.04),alb,me); vec3 F = F0+(1.-F0)*pow(1.-vh,5.);
float hy = n.y*.5+.5; vec3 amb = mix(uGnd,uSky,hy); vec3 df = alb*(1.-me); vec3 sun = uSun*nl*s; if (sss > .01) { vec3 k = vec3(1.25,.62,.46); sun = mix(sun, uSun*mix(vec3(s*nl), vec3(smoothstep(-.45,1.,ndl))*k*(.30+.70*s), .42)*1.10, sss); }
vec3 L = lamps(vP,n,max(wrap,.15)); vec3 aoc = mix(vec3(ao), pow(vec3(ao), vec3(.62,.86,1.)), .7); vec3 c = df*(amb*aoc + sun*mix(1.,ao,.35) + L*mix(1.,ao,.5)); c += min(D*.25,18.)*F*uSun*max(ndl,0.)*s*mix(1.,.6,ro);
vec3 rf = reflect(-v,n); float fz = pow(1.-nv,5.); vec3 E = env(rf,ro); if (me > .5) c += E*alb*1.5*ao + L*alb*.8; else c += E*(.04+.96*fz*(1.-ro*.7))*coat*ao; c += sheen*pow(1.-nv,3.)*(alb*.7+.10)*(amb*.8+uSun*.26*s+L*.3)*ao; c += sss*alb*vec3(1.2,.42,.26)*pow(1.-nv,2.6)*(amb*.35+uSun*.26*(.25+.75*s)*smoothstep(-.3,.6,dot(-v,uSD)))*ao;
if (uSpot.w > .01) { vec3 d = vP-uSpot.xyz; float l = length(d); float k = smoothstep(uSpotD.w,uSpotD.w+.012,dot(d/l,uSpotD.xyz)); c += (alb*.9+.05)*vec3(3.4,.55,.35)*k*uSpot.w*max(.15,dot(n,-d/l)); }

#ifdef MQ
float rk = 1.;
#ifdef ABD
rk = 1.-.85*clamp(uFull*2.,0.,1.);
#endif
c += rk*vec3(.50,.72,1.15)*pow(1.-nv,1.7)*.85*(.6+uSun*.2) + alb*.30*uSky;
#endif
c += em*mix(1.,ao,.3); gl_FragColor = vec4(fogit(c,vP),coc(vP));
#endif
}`;
const casters = []; export const stat = { casters };
export function paint(defs = {}, own = {}) {
  const o = { uFx: { value: F4() }, uEm: { value: 1 }, uFade: { value: 1 }, aA: { value: F4() }, aC: { value: v3(1, 1, 1) }, uRp: { value: arr(8, F4) }, uRa: { value: arr(8, F4) }, ...own };
  const m = new THREE.ShaderMaterial({ uniforms: { ...U, ...o }, vertexShader: VERT, fragmentShader: FRAG, defines: { ...defs }, side: defs.TWO ? THREE.DoubleSide : THREE.FrontSide }); m.o = o; m.dm = new THREE.ShaderMaterial({ uniforms: { ...U, ...o }, vertexShader: VERT, fragmentShader: FRAG, defines: { ...defs, SHADOW: 1 }, side: THREE.DoubleSide, colorWrite: false }); return m;
}
export const cast = (mesh) => { casters.push(mesh); return mesh; }, uncast = (mesh) => { const i = casters.indexOf(mesh); if (i >= 0) casters.splice(i, 1); };
export class Sun { // one soft shadow map over the room
  constructor(r, n = 1536) { this.r = r; const t = new THREE.DepthTexture(n, n); t.compareFunction = THREE.LessEqualCompare; t.minFilter = t.magFilter = THREE.LinearFilter; this.rt = new THREE.WebGLRenderTarget(n, n, { depthTexture: t, depthBuffer: true, stencilBuffer: false }); U.uSh.value = t; this.cam = new THREE.OrthographicCamera(-1.75, 1.75, 1.75, -1.75, .5, 16); this.sc = new THREE.Scene(); this.sc.matrixAutoUpdate = false; this.at = v3(0, .6, .05); }
  render(scene) { const c = this.cam, d = U.uSD.value; c.position.copy(this.at).addScaledVector(d, 8); c.up.set(0, 1, 0); c.lookAt(this.at); c.updateMatrixWorld(); c.updateProjectionMatrix(); U.uSM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    scene.updateMatrixWorld(); const r = this.r, hid = []; for (const o of scene.children) if (o.visible && !casters.includes(o) && !o.userData.group) { o.visible = false; hid.push(o); } const sw = []; for (const o of casters) if (o.material.dm) { sw.push(o, o.material); o.material = o.material.dm; } const keep = U.uSh.value; U.uSh.value = null; r.setRenderTarget(this.rt); r.clear(); r.render(scene, c); U.uSh.value = keep; for (let i = 0; i < sw.length; i += 2) sw[i].material = sw[i + 1]; for (const o of hid) o.visible = true; r.setRenderTarget(null); }
}
// ---- files
const gz = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(u); const b = await r.arrayBuffer(), h = new Uint8Array(b, 0, 2); if (h[0] !== 31 || h[1] !== 139) return b; return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); };
export const MODELS = {}; const files = {};
const geo = (b, j) => { const [p, n, c, m, s, u, f] = j.o, N = j.n, P = new Int16Array(b, p, N * 4), X = new Float32Array(N * 3), k = j.s / 32767; for (let i = 0; i < N; i++) { X[i * 3] = P[i * 4] * k; X[i * 3 + 1] = P[i * 4 + 1] * k; X[i * 3 + 2] = P[i * 4 + 2] * k; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(X, 3)); g.setAttribute('nrm', new THREE.BufferAttribute(new Int8Array(b, n, N * 4), 4, true)); g.setAttribute('col', new THREE.BufferAttribute(new Uint8Array(b, c, N * 4), 4, true)); g.setAttribute('mat', new THREE.BufferAttribute(new Uint8Array(b, m, N * 4), 4, true)); g.setAttribute('skin', new THREE.BufferAttribute(new Uint8Array(b, s, N * 4), 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(b, u, N * 2), 2, true)); g.setIndex(new THREE.BufferAttribute(j.big ? new Uint32Array(b, f, j.i) : new Uint16Array(b, f, j.i), 1)); g.boundingSphere = new THREE.Sphere(v3((j.lo[0] + j.hi[0]) / 2, (j.lo[1] + j.hi[1]) / 2, (j.lo[2] + j.hi[2]) / 2), Math.hypot(j.hi[0] - j.lo[0], j.hi[1] - j.lo[1], j.hi[2] - j.lo[2]) / 2 * 1.4); return g; };
export const load = (k) => files[k] ||= Promise.all([fetch(`data/${k}.json`).then((r) => r.json()), gz(`data/${k}.bin.gz`)]).then(([j, b]) => { for (const n in j.m) MODELS[n] = { ...j.m[n], g: geo(b, j.m[n]), name: n }; return { j, b }; });
export const makeDetail = () => { const N = 512, D = new Uint8Array(N * N * 4), H = new Float32Array(N * N).fill(1), rnd = (() => { let a = 7; return () => ((a = (a * 16807) % 2147483647) / 2147483647); })(); const W = (x) => ((x % N) + N) % N;
  // pores and the little diamond creases between them
  const C = 24, cs = N / C, P = []; for (let i = 0; i < C * C; i++) P.push([(i % C - .15 + 1.3 * rnd()) * cs, (Math.floor(i / C) - .15 + 1.3 * rnd()) * cs, .2 + .8 * rnd() ** 2]); const at = (i, j) => P[((j + C) % C) * C + ((i + C) % C)]; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const ci = Math.floor(x / cs), cj = Math.floor(y / cs); let a = 1e9, b = 1e9, w = 1; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const p = at(ci + i, cj + j); let dx = Math.abs(p[0] - x), dy = Math.abs(p[1] - y); dx = Math.min(dx, N - dx); dy = Math.min(dy, N - dy); const d = Math.hypot(dx, dy); if (d < a) { b = a; a = d; w = p[2]; } else if (d < b) b = d; } H[y * N + x] = 1 - .40 * Math.max(0, 1 - (b - a) / 4.6) - .75 * w * Math.max(0, 1 - a / 3.6); }
  const oct = (f, s) => { const G = Array.from({ length: f * f }, () => rnd()); return (x, y) => { const u = x / N * f, v = y / N * f, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, p = a * a * (3 - 2 * a), q = b * b * (3 - 2 * b), g = (m, n) => G[((n + f) % f) * f + ((m + f) % f)]; return (g(i, j) * (1 - p) + g(i + 1, j) * p) * (1 - q) + (g(i, j + 1) * (1 - p) + g(i + 1, j + 1) * p) * q; }; }; const o = [oct(5), oct(11), oct(23), oct(61), oct(128)];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = y * N + x, a = o[0](x, y) * .5 + o[1](x, y) * .3 + o[2](x, y) * .2, f = o[3](x, y) * .5 + o[4](x, y) * .5; const T = 16, u = x / N * 32, v = y / N * 32, ov = (Math.floor(u) + Math.floor(v)) & 1, fu = u % 1 - .5, fv = v % 1 - .5; const we = ov ? Math.sqrt(Math.max(0, 1 - fv * fv * 4)) * (.55 + .45 * Math.cos(fu * 3.14)) : Math.sqrt(Math.max(0, 1 - fu * fu * 4)) * (.55 + .45 * Math.cos(fv * 3.14)); D[k * 4] = Math.max(0, H[k] - .12 * f) * 255; D[k * 4 + 1] = Math.min(1, we * .86 + f * .18) * 255; D[k * 4 + 2] = f * 255; D[k * 4 + 3] = a * 255; }
  const t = new THREE.DataTexture(D, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; U.uDet.value = t; };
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
