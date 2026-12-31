// Skin that sweats and flushes, suits that crease where the body folds, hair cards.
import * as THREE from 'three';
const N3 = `float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const hook = (m, u, vert, frag, key) => { m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRest;' + (vert.head || '')).replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest=position;' + (vert.body || '')); let f = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vRest;' + N3 + frag.head); for (const [k, v] of Object.entries(frag.at)) f = f.replace(k, k + '\n' + v); s.fragmentShader = f; }; m.customProgramCacheKey = () => key; m.u = u; return m; };
export function skin(map, normalMap, { tone = 1, alien = 0 } = {}) {
  const u = { sweat: { value: 0 }, flush: { value: 0 }, tm: { value: 0 }, headY: { value: 14 }, alien: { value: alien }, tone: { value: tone } };
  const m = new THREE.MeshPhysicalMaterial({ map, normalMap, normalScale: new THREE.Vector2(1.1, 1.1), roughness: .54, metalness: 0, envMapIntensity: .75, sheen: .35, sheenRoughness: .5, sheenColor: new THREE.Color(.9, .35, .25) });
  return hook(m, u, {}, { head: 'uniform float sweat,flush,tm,headY,alien,tone;float gBead;', at: {
    '#include <map_fragment>': `{ vec3 c=diffuseColor.rgb*tone; float cheek=exp(-pow(length((vRest-vec3(sign(vRest.x)*.62,headY,.9))*vec3(1.2,1.1,.6)),2.)*1.6);
      c=mix(c,c*vec3(1.35,.62,.55),clamp(flush*(.35+cheek),0.,.8)); c=mix(c,c*vec3(.86,.93,1.06),clamp(-flush,0.,1.)*.8);
      if(alien>.5){ float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(.13,.2,.2),vec3(.55,.72,.62),smoothstep(.05,.75,l)); c*=.85+.3*n3(vRest*5.); } diffuseColor.rgb=c; }
      vec3 bp=vRest*vec3(6.5,6.5-0.,6.5)+vec3(0.,tm*.22,0.); vec3 bi=floor(bp); float bh=h31(bi); vec3 bo=vec3(h31(bi+7.),h31(bi+13.),h31(bi+29.))*.5+.25; float bd=length(fract(bp)-bo); gBead=step(1.-sweat*.42,bh)*smoothstep(.24*bh,.1*bh,bd)*step(9.,vRest.y);`,
    '#include <roughnessmap_fragment>': 'roughnessFactor=mix(roughnessFactor,.2,clamp(sweat*.75*smoothstep(.25,.75,n3(vRest*2.3)),0.,1.)); roughnessFactor=mix(roughnessFactor,.04,gBead);',
    '#include <normal_fragment_maps>': 'normal=normalize(normal+gBead*(vec3(dFdx(gBead),dFdy(gBead),0.)*-1.4));' } }, 'skin');
}
export const SUITS = {
  kon: { name: '反省の紺', col: [.045, .06, .11], pat: 0, tie: [.12, .13, .2] }, sumi: { name: '喪に服す黒', col: [.012, .012, .014], pat: 0, tie: [.01, .01, .01] }, hai: { name: '中間管理の灰', col: [.2, .21, .23], pat: 1, tie: [.35, .06, .08] }, stripe: { name: '強気のストライプ', col: [.05, .05, .07], pat: 2, tie: [.55, .42, .08] },
  check: { name: '昭和のチェック', col: [.28, .17, .09], pat: 3, tie: [.1, .25, .16] }, shiro: { name: '白装束', col: [.86, .86, .84], pat: 0, tie: [.8, .8, .8] }, kin: { name: '反省の色が見えない金', col: [.75, .47, .1], pat: 4, tie: [.7, .1, .1] }, uchu: { name: '宇宙礼装', col: [.32, .36, .45], pat: 5, tie: [.1, .5, .75] } };
export function suit(map, normalMap, o = SUITS.kon, waist = 9.6) {
  const u = { bend: { value: 0 }, col: { value: new THREE.Vector3(...o.col) }, tie: { value: new THREE.Vector3(...o.tie) }, pat: { value: o.pat }, waist: { value: waist }, tm: { value: 0 } };
  const m = new THREE.MeshPhysicalMaterial({ map, normalMap, normalScale: new THREE.Vector2(1.2, 1.2), roughness: .78, metalness: 0, envMapIntensity: .55, sheen: .5, sheenRoughness: .45, sheenColor: new THREE.Color(.25, .27, .33) });
  hook(m, u, {}, { head: `uniform float bend,pat,waist,tm;uniform vec3 col,tie; float gJ;
    float crease(vec3 p){ float a=abs(p.x), w=0.; float d=p.y-waist; float belly=exp(-d*d*.55)*smoothstep(-.6,.6,p.z+.2);
      float n=n3(p*vec3(.9,.7,.9))*2.4; w+=sin(p.y*5.2+n*4.5+a*1.7)*belly*bend*.55; w+=sin(p.y*4.5+p.x*2.+n*3.)*.32*exp(-pow(p.y-waist-1.8,2.)*.35)*(.35+bend*.5);
      float arm=smoothstep(1.9,2.6,a); w+=sin((a*.8-p.y*1.1)*3.2+n*5.)*.2*arm*(.3+n3(p*1.7)); float leg=smoothstep(waist-1.5,waist-2.6,p.y); w+=sin(p.y*2.6+n*5.)*.2*leg*exp(-pow(p.y-4.8,2.)*.35)*1.4; return w; }`, at: {
    '#include <map_fragment>': `{ vec3 t=diffuseColor.rgb; float l=dot(t,vec3(.333)); float white=smoothstep(.22,.5,l); vec2 uw=vec2(vMapUv.x,1.-vMapUv.y); float reg=step(.34,uw.x)*step(uw.x,.492)*step(uw.y,.186)*(1.-step(.425,uw.x)*step(.09,uw.y)); float isTie=reg*step(.355,uw.x)*step(uw.x,.415)*step(.055,uw.y)*step(uw.x+uw.y*.32,.438); float shoe=step(.725,uw.x)*step(.465,uw.y)*step(uw.y,.72); gJ=(1.-white)*(1.-reg)*(1.-shoe); vec3 c=col*(.55+l*7.);
      vec2 q=vec2(vRest.x+vRest.z*.4,vRest.y); if(pat>.5&&pat<1.5) c*=.86+.28*step(.5,fract((q.x+q.y)*9.))*step(.5,fract((q.x-q.y)*9.)); else if(pat<2.5&&pat>1.5) c+=vec3(.2,.2,.24)*smoothstep(.93,.97,fract(q.x*3.6)); else if(pat>2.5&&pat<3.5){ c*=1.+.55*step(.7,fract(q.x*1.7))-.35*step(.7,fract(q.y*1.7)); c+=vec3(.12,.06,0.)*smoothstep(.95,.98,fract(q.x*1.7+.3)); }
      else if(pat>4.5) c*=.7+.6*step(.92,fract(q.y*1.4+.1));
      vec3 tc=mix(tie,tie*2.+.12,smoothstep(.3,.6,l)); vec3 sh=vec3(.8,.82,.86)*smoothstep(0.,.6,l+.25); diffuseColor.rgb=mix(mix(mix(c,sh,max(white,reg)),tc,isTie),vec3(.012)+t*.35,shoe); }`,
    '#include <roughnessmap_fragment>': 'if(pat>3.5&&pat<4.5) roughnessFactor=mix(.75,.26,gJ);',
    '#include <metalnessmap_fragment>': 'if(pat>3.5) metalnessFactor=gJ*.9;',
    '#include <normal_fragment_maps>': `{ float c0=crease(vRest); vec3 px=dFdx(vViewPosition),py=dFdy(vViewPosition); vec3 r1=cross(py,normal),r2=cross(normal,px); float dt=dot(px,r1); vec3 g=sign(dt)*(dFdx(c0)*r1+dFdy(c0)*r2); float gl=length(g); g*=min(1.,1.3*abs(dt)/max(gl*.085,1e-6)); normal=normalize(abs(dt)*normal+g*.05);
      float wv=sin(vRest.x*150.)*sin(vRest.y*150.); normal=normalize(normal+vec3(wv,wv,0.)*.03*gJ); }` } }, 'suit');
  m.dress = (s) => { u.col.value.set(...s.col); u.tie.value.set(...s.tie); u.pat.value = s.pat; }; return m;
}
export const card = (map, col = 0xffffff, o = {}) => new THREE.MeshStandardMaterial({ map, color: col, roughness: .5, envMapIntensity: .6, alphaTest: .35, side: THREE.DoubleSide, ...o });
