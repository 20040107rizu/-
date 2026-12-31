// Shared by everything that is drawn: the road's bend, the lamps that fly past, and what a shiny surface sees of them.
import * as THREE from 'three';
export const U = {
  uS: { value: 0 }, uStorm: { value: 0 }, uB: { value: new THREE.Vector4() }, uTime: { value: 0 }, uLamp: { value: new THREE.Vector4(1, .62, .3, 1) }, uLampG: { value: new THREE.Vector4(32, 8.4, 6.4, 1) }, uNeon: { value: 1 }, uTun: { value: 0 }, uFlash: { value: 0 }, uFog: { value: new THREE.Color(.02, .02, .05) }, uFogD: { value: .006 }, uWet: { value: 1 }, uTR: { value: new THREE.Vector4(-1e5, -1e5, -1e5, -1e5) },
  uTail: { value: new THREE.Vector4(1, .05, .02, 0) }, uTailP: { value: new THREE.Vector3(0, .8, 2.2) },
};
export const BEND = `uniform vec4 uB; vec3 bend(vec3 p){ float d = max(0., -p.z-6.), e = max(0., p.z-3.); p.x += uB.x*d*d + uB.y*d*d*d + uB.x*e*e*.6; p.y += uB.z*d*d + uB.w*d*d*d; return p; }`;
export const NOISE = `float h1(float n){ return fract(sin(n*127.1)*43758.5453); } float h2(vec2 p){ p = fract(p*vec2(.1031,.1030)); p += dot(p, p.yx+33.33); return fract((p.x+p.y)*p.x*37.7); } float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); } float fbm(vec2 p){ return n2(p)*.5+n2(p*2.03+7.1)*.25+n2(p*4.1+3.7)*.125+n2(p*8.3+1.3)*.0625; } vec3 hue(float h){ return .5+.5*cos(6.28318*(h+vec3(0.,.33,.67))); }`;
export const LIGHTS = `
uniform float uS, uTime, uNeon, uTun, uFlash; uniform vec4 uLamp, uLampG, uTail; uniform vec3 uTailP;
// lamps stand on both sides every uLampG.x metres, uLampG.y high, uLampG.z out
vec3 roadLight(vec3 p, vec3 N, float wrap){ float G = uLampG.x, z0 = p.z - mod(p.z - uS, G); vec3 c = vec3(0.); for(int i=0;i<2;i++){ for(int j=0;j<2;j++){ vec3 L = vec3(j==0?-uLampG.z:uLampG.z, uLampG.y, z0+float(i)*G) - p; float d2 = dot(L,L); L *= inversesqrt(d2); c += uLamp.rgb * max(0., (dot(N,L)+wrap)/(1.+wrap)) * 46./(d2+18.); } }
  float n = p.z - uS; for(int j=0;j<2;j++){ float sd = j==0?-1.:1.; float k = floor((n+sd*7.)/26.); vec3 col = pow(hue(h1(k+sd*31.)), vec3(1.6)); vec3 L = normalize(vec3(sd*9.,2.6, (k+.5)*26.-sd*7.-n)); c += col*uNeon*max(0.,(dot(N,L)+wrap)/(1.+wrap))*.55*smoothstep(26.,0.,abs((k+.5)*26.-sd*7.-n)*1.7); }
  c += vec3(.75,.85,1.2)*uFlash*(.4+max(0.,N.y)); return c*uLamp.a; }
vec3 roadRefl(vec3 p, vec3 R, float ro){ vec3 c = vec3(0.); float G = uLampG.x; if(R.y>.03){ float t = (uLampG.y-p.y)/R.y; vec3 q = p+R*t; float dz = mod(q.z-uS+G*.5,G)-G*.5, dx = abs(q.x)-uLampG.z; float w = .28+ro*t*.5; float a = max(0.,1.-length(vec2(dx/(w+.55),dz/(w+1.1*uLampG.w)))); c += uLamp.rgb*a*a*7.5/(1.+t*.05); }
  if(uNeon>.01 && abs(R.x)>.05){ float sd = sign(R.x), t = (sd*13.-p.x)/R.x; vec3 q = p+R*t; if(q.y>0.&&q.y<26.){ float z = q.z-uS+sd*7.; float k = floor(z/13.); float f = z/13.-k; float r = h1(k+sd*31.); float y0 = 2.+r*9., hh = 2.5+h1(k*3.+sd)*8.; float e = .05+ro*.5; float a = smoothstep(0.,e,f-.18)*smoothstep(0.,e,.62-f)*smoothstep(-e*8.,e*8.,q.y-y0)*smoothstep(-e*8.,e*8.,y0+hh-q.y); vec3 col = pow(hue(h1(k*7.+sd*3.)),vec3(1.6)); c += col*a*uNeon*(1.1+r*1.6)*smoothstep(150.,20.,t)*.8; } }
  c += vec3(.8,.9,1.3)*uFlash*.5*smoothstep(-.1,.6,R.y); return c*uLamp.a; }
`;
// Give a stock material the bend of the road, and optionally the passing lamps.
export function road(m, { lit = true, refl = .6, vert = '', frag = '', pre = '', vpre = '', uni = {}, key = '' } = {}) {
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U, uni);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\n${BEND}\nuniform float uS,uTime; varying vec3 vWp; ${vpre}`).replace('#include <project_vertex>', `
      vec4 mvPosition = vec4(transformed,1.);
      #ifdef USE_INSTANCING
        mvPosition = instanceMatrix*mvPosition;
      #endif
      vec4 wp_ = modelMatrix*mvPosition; ${vert} vWp = wp_.xyz; wp_.xyz = bend(wp_.xyz); mvPosition = viewMatrix*wp_; gl_Position = projectionMatrix*mvPosition;`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\n${NOISE}\n${LIGHTS}\nuniform vec3 uFog; uniform float uFogD; varying vec3 vWp; ${pre}`).replace('#include <opaque_fragment>', `
      ${lit ? `{ vec3 wn = inverseTransformDirection(normal, viewMatrix), wv = normalize(vWp-cameraPosition); outgoingLight += diffuseColor.rgb*roadLight(vWp,wn,.1)*.55*(1.-metalnessFactor*.6); float fr = ${refl.toFixed(2)}*(.06+.94*pow(clamp(1.-max(0.,-dot(wv,wn)),0.,1.),4.)+metalnessFactor*.5); outgoingLight += roadRefl(vWp,reflect(wv,wn),roughnessFactor)*fr*(1.-roughnessFactor); }` : ''}
      ${frag}
      { float fd = length(vWp-cameraPosition); outgoingLight = mix(uFog, outgoingLight, exp(-fd*fd*uFogD*uFogD)); }
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'road' + key + lit + refl + vert.length + frag.length + pre.length + vpre.length; return m;
}
