// HDR post chain: MSAA scene target -> dual-filter bloom -> one composite pass (radial blur, CA, grade, ACES, grain).
import * as THREE from 'three';

const VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const mk = (frag, uniforms) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false, toneMapped: false });

export class Post {
  constructor(renderer) {
    this.r = renderer;
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null); this.quad.frustumCulled = false;
    this.scene = new THREE.Scene(); this.scene.add(this.quad);
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.levels = 5; this.bloomOn = true; this.samples = 4;
    this.first = mk(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
      void main(){ vec3 c = vec3(0.); float w = 0.;
        for(int i=0;i<4;i++){ vec2 o = vec2(float(i&1)*2.-1., float(i>>1)*2.-1.)*px; vec3 s = texture2D(t, vUv+o).rgb; if(!(s.r+s.g+s.b < 1e5)) s = vec3(0.); s = clamp(s, 0., 24.); float l = max(s.r,max(s.g,s.b)); float k = 1./(1.+l*.35); c += s*k*smoothstep(2.3,5.2,l); w += k; }
        gl_FragColor = vec4(c/w, 1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() } });
    this.down = mk(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t,vUv).rgb*4.; c += texture2D(t,vUv+px).rgb + texture2D(t,vUv-px).rgb + texture2D(t,vUv+vec2(px.x,-px.y)).rgb + texture2D(t,vUv+vec2(-px.x,px.y)).rgb; gl_FragColor = vec4(c/8.,1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() } });
    this.up = mk(`uniform sampler2D t, b; uniform vec2 px; uniform float k; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t,vUv+vec2(-px.x*2.,0.)).rgb + texture2D(t,vUv+vec2(px.x*2.,0.)).rgb + texture2D(t,vUv+vec2(0.,px.y*2.)).rgb + texture2D(t,vUv-vec2(0.,px.y*2.)).rgb;
        c += 2.*(texture2D(t,vUv+px).rgb + texture2D(t,vUv-px).rgb + texture2D(t,vUv+vec2(px.x,-px.y)).rgb + texture2D(t,vUv+vec2(-px.x,px.y)).rgb);
        gl_FragColor = vec4(texture2D(b,vUv).rgb + c/12.*k, 1.); }`, { t: { value: null }, b: { value: null }, px: { value: new THREE.Vector2() }, k: { value: 1 } });
    this.u = {
      t: { value: null }, b: { value: null }, time: { value: 0 }, bloom: { value: .5 }, blur: { value: 0 }, ca: { value: 0 }, vig: { value: 1 }, sat: { value: 1 },
      flash: { value: new THREE.Vector4(1, 1, 1, 0) }, tint: { value: new THREE.Vector3(1, 1, 1) }, lift: { value: new THREE.Vector3(0, 0, 0) }, center: { value: new THREE.Vector2(.5, .52) }, exposure: { value: 1.12 }, asp: { value: .5 }, spd: { value: 0 }, tx: { value: new THREE.Vector2() }, shp: { value: .7 }, edge: { value: new THREE.Vector4(1, .2, .15, 0) }, dof: { value: new THREE.Vector4(.5, .5, .2, 1) },
    };
    this.comp = mk(`uniform sampler2D t, b; uniform float time, bloom, blur, ca, vig, sat, exposure, asp; uniform float spd; uniform vec4 flash, dof, edge; uniform vec3 tint, lift; uniform vec2 tx; uniform float shp; uniform vec2 center; varying vec2 vUv;
      vec3 aces(vec3 x){ vec3 k = x*.92; vec3 h = 1.-exp(-(k-.62)/.38*1.)*1.; return mix(k, .62+.38*max(h,0.), step(.62,k)); }
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      void main(){
        vec2 d = vUv - center; float r2 = dot(d*vec2(asp*1.6,1.), d*vec2(asp*1.6,1.));
        vec3 c;
        if (blur > .003 || ca > .003) {
          float j = h(gl_FragCoord.xy + time) ; c = vec3(0.); float edge = smoothstep(.02,.34,r2);
          for(int i=0;i<7;i++){ float f = (float(i)+j)/7.; float s = 1. - f*blur*.13*edge; vec2 q = center + d*s; float k = ca*.012*(.25+r2*3.);
            c += vec3(texture2D(t,q+d*k).r, texture2D(t,q).g, texture2D(t,q-d*k).b); }
          c /= 7.;
        } else { c = texture2D(t, vUv).rgb; if (shp > .0) { vec3 n = texture2D(t, vUv+vec2(0.,tx.y)).rgb, s = texture2D(t, vUv-vec2(0.,tx.y)).rgb, e = texture2D(t, vUv+vec2(tx.x,0.)).rgb, w = texture2D(t, vUv-vec2(tx.x,0.)).rgb; vec3 lo = min(c, min(min(n,s),min(e,w))), hi = max(c, max(max(n,s),max(e,w))); c = clamp(c + (c - (n+s+e+w)*.25)*shp, lo, hi); } }
        if (dof.w > .01) { float k0 = texture2D(t,vUv).a*2.-1., k = max(0.,k0), nr = max(0.,-k0); for (int i=0;i<6;i++) { float g = float(i)*1.047+.3; nr = max(nr, -(texture2D(t, vUv+vec2(cos(g)/asp,sin(g))*.009).a*2.-1.)*.85); } nr *= .62; float mx = max(k,nr); if (mx > .03) { vec3 a = c; float W = 1.; float j = h(gl_FragCoord.xy)*6.283; for(int i=0;i<20;i++){ float f = float(i)+.5, r = sqrt(f/20.)*.0155*dof.w; float g = f*2.39996+j; vec4 s = texture2D(t, vUv+vec2(cos(g)/asp,sin(g))*r*mx); float q = s.a*2.-1.; vec3 o = min(s.rgb, vec3(3.4)); float w = q < 0. ? smoothstep(.02,.3,-q) : smoothstep(.0,.2,min(q,max(k,nr*nr))); a += o*w*(1.+dot(o,vec3(.45))); W += w*(1.+dot(o,vec3(.45))); } c = a/W; } }
        if(!(c.r+c.g+c.b < 1e5)) c = vec3(.02); c = max(c, 0.); vec3 bl = texture2D(b, vUv).rgb; c += bl*bloom;
        c *= exposure*tint; c = mix(vec3(dot(c,vec3(.2126,.7152,.0722))), c, sat);
        c = aces(c + lift);
        c *= mix(1., 1.-smoothstep(.10,.66,r2)*.5, vig);
        c = pow(c, vec3(1./2.2));
        c = mix(c, c*c*(3.-2.*c), .16); if(spd > .01){ float a = atan(d.y, d.x*asp*1.0), q = length(d*vec2(asp,1.)); float n = h(vec2(floor(a*46.), floor(time*22.))); float m = h(vec2(floor(a*46.)+.5, 3.)); float ln = smoothstep(.72,1.,n)*smoothstep(.30+.12*m,.62,q)*smoothstep(.5,.1,abs(fract(a*46.)-.5)); c += ln*spd*vec3(1.,.95,.8)*.55; } c = mix(c, c*edge.rgb, smoothstep(.12,.5,length(d*vec2(asp*1.5,1.)))*edge.a);
        c += (h(gl_FragCoord.xy*.7+fract(time)*61.)-.5)*.012;
        c = mix(c, flash.rgb, flash.a);
        gl_FragColor = vec4(c, 1.); }`, this.u);
  }
  resize(w, h) {
    this.dispose(); this.w = w; this.h = h; this.u.asp.value = w / h; this.u.tx.value.set(1 / w, 1 / h);
    const o = { type: THREE.HalfFloatType, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter, depthBuffer: false };
    this.main = new THREE.WebGLRenderTarget(w, h, { ...o, depthBuffer: true, samples: this.samples });
    this.d = []; this.p = []; let bw = w >> 1, bh = h >> 1;
    for (let i = 0; i < this.levels; i++) { this.d.push(new THREE.WebGLRenderTarget(Math.max(2, bw), Math.max(2, bh), o)); if (i < this.levels - 1) this.p.push(new THREE.WebGLRenderTarget(Math.max(2, bw), Math.max(2, bh), o)); bw >>= 1; bh >>= 1; }
  }
  dispose() { this.main?.dispose(); this.d?.forEach((x) => x.dispose()); this.p?.forEach((x) => x.dispose()); }
  pass(m, target) { this.quad.material = m; this.r.setRenderTarget(target); this.r.render(this.scene, this.cam); }
  // extra: picture-in-picture views [{scene,cam,x,y,w,h}] in 0..1 from the bottom left, graded together with the main picture
  render(scene, cam, extra = []) {
    const r = this.r, M = this.main; M.viewport.set(0, 0, this.w, this.h); M.scissorTest = false; r.setRenderTarget(M); r.clear(); r.render(scene, cam);
    for (const e of extra) { const x = Math.round(e.x * this.w), y = Math.round(e.y * this.h), w = Math.round(e.w * this.w), h = Math.round(e.h * this.h); M.viewport.set(x, y, w, h); M.scissor.set(x, y, w, h); M.scissorTest = true; r.setRenderTarget(M); const sh = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; r.clear(); r.render(e.scene, e.cam); r.shadowMap.autoUpdate = sh; }
    M.viewport.set(0, 0, this.w, this.h); M.scissorTest = false;
    const ac = r.autoClear; r.autoClear = false;
    let src = this.main.texture, f = this.first; f.uniforms.t.value = src; f.uniforms.px.value.set(1 / this.w, 1 / this.h); this.pass(f, this.d[0]);
    for (let i = 1; i < this.levels; i++) { const s = this.d[i - 1]; this.down.uniforms.t.value = s.texture; this.down.uniforms.px.value.set(.75 / s.width, .75 / s.height); this.pass(this.down, this.d[i]); }
    let cur = this.d[this.levels - 1];
    for (let i = this.levels - 2; i >= 0; i--) { this.up.uniforms.t.value = cur.texture; this.up.uniforms.b.value = this.d[i].texture; this.up.uniforms.px.value.set(.6 / cur.width, .6 / cur.height); this.up.uniforms.k.value = i === 0 ? .9 : 1.0; this.pass(this.up, this.p[i]); cur = this.p[i]; }
    this.u.t.value = src; this.u.b.value = cur.texture; this.pass(this.comp, null); r.autoClear = ac;
  }
}
