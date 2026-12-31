# Builds every sound effect: 2-6 layers each (real CC0 recordings + sampled instruments), shaped, mixed, 1-8 variations.
# usage: sfx.py <wavdir with FSD50K clips> <soundfont.sf3> <out.wav> <out.json>
import sys,types,json,os; sys.modules['pyaudio']=types.ModuleType('pyaudio')
import numpy as np, soundfile as sf, tinysoundfont, pyloudnorm
from scipy import signal as sg
SR=44100; W,SF,OUT,OJ=sys.argv[1:5]; R=np.random.default_rng(7); cache={}
def raw(i):
    if i not in cache:
        x,r=sf.read(f'{W}/{i}.wav',dtype='float32'); x=x if x.ndim==1 else x.mean(1); x=sg.resample_poly(x,SR,r) if r!=SR else x; x=x-x.mean(); cache[i]=x/(np.abs(x).max()+1e-9)
    return cache[i]
def env(x,n=256): return np.sqrt(np.convolve(x*x,np.ones(n)/n,'same'))
def fade(x,a=.002,b=.02):
    x=x.copy(); na=min(len(x),int(a*SR)); nb=min(len(x),int(b*SR))
    if na: x[:na]*=np.linspace(0,1,na)
    if nb: x[-nb:]*=np.linspace(1,0,nb)**1.5
    return x
def hits(i,thr=.18,gap=.09):
    x=raw(i); e=env(x); d=np.maximum(0,e[220:]-e[:-220]); d/=d.max(); o=[]; k=0
    while k<len(d):
        if d[k]>thr: o.append(max(0,k-180)); k+=int(gap*SR)
        else: k+=40
    return o
def c(i,d=.6,at=None,n=0,out=None):      # at=None -> n-th strongest onset
    x=raw(i)
    if at is None:
        h=hits(i); e=env(x,2048); h=sorted(h,key=lambda k:-e[k:k+4000].max()) or [int(np.argmax(np.abs(x)))]; a=h[n%len(h)]
    else: a=int(at*SR)
    y=x[a:a+int(d*SR)]; y=y/(np.abs(y).max()+1e-9); return fade(y,.002,out if out is not None else min(.12,d*.5))
def p(x,s): 
    k=2**(s/12); n=int(len(x)/k); return np.interp(np.arange(n)*k,np.arange(len(x)),x).astype('float32')
def flt(x,lo=None,hi=None,o=2):
    if lo: x=sg.sosfilt(sg.butter(o,lo,'high',fs=SR,output='sos'),x)
    if hi: x=sg.sosfilt(sg.butter(o,min(hi,SR*.49),'low',fs=SR,output='sos'),x)
    return x
def pk(x,f,g,q=1.):
    A=10**(g/40); w=2*np.pi*f/SR; a=np.sin(w)/(2*q); b=[1+a*A,-2*np.cos(w),1-a*A]; d=[1+a/A,-2*np.cos(w),1-a/A]; return sg.lfilter(np.array(b)/d[0],np.array(d)/d[0],x)
def dec(x,t,h=0.): n=np.arange(len(x))/SR; return x*np.where(n<h,1,np.exp(-(n-h)/t))
def swell(d,k=2.5): return np.linspace(0,1,int(d*SR))**k
def fit(x,n): return np.pad(x,(0,max(0,n-len(x))))[:n]
def sat(x,g=2.): return np.tanh(x*g)/np.tanh(g)
def rev(x): return x[::-1].copy()
def norm(x,v=1.): return x*v/(np.abs(x).max()+1e-9)
def mix(*L,d=None):
    L=[(l+(0,1.))[:3] if isinstance(l,tuple) else (l,0,1.) for l in L]; n=max(int(a*SR)+len(x) for x,a,g in L); y=np.zeros(n)
    for x,a,g in L: k=int(a*SR); y[k:k+len(x)]+=x*g
    return y if d is None else fade(y[:int(d*SR)],.0,.06)
def noise(d,lo,hi): return norm(flt(R.standard_normal(int(d*SR)),lo,hi))
def sweep(x,f0,f1,bw=.7):                 # moving band-pass, for air and whooshes
    n=1024; y=np.zeros(len(x)+n); w=np.hanning(n)
    for i in range(0,len(x)-n,n//2):
        k=i/len(x); f=f0*(f1/f0)**k; X=np.fft.rfft(x[i:i+n]*w); fr=np.fft.rfftfreq(n,1/SR)+1; X*=np.exp(-(np.log2(fr/f)/bw)**2); y[i:i+n]+=np.fft.irfft(X)
    return y[:len(x)]
syn=tinysoundfont.Synth(gain=-3,samplerate=SR); fid=syn.sfload(SF)
def inst(pr,keys,d=.5,tail=.5,v=110,bank=0,roll=0):
    syn.program_select(0,fid,bank,pr,bank==128); keys=[keys] if np.isscalar(keys) else keys; out=[]
    for k in keys:
        syn.noteon(0,int(k),v)
        if roll: out.append(np.frombuffer(syn.generate(int(roll*SR)),'float32').reshape(-1,2).copy())
    out.append(np.frombuffer(syn.generate(int(d*SR)),'float32').reshape(-1,2).copy())
    for k in keys: syn.noteoff(0,int(k))
    out.append(np.frombuffer(syn.generate(int(tail*SR)),'float32').reshape(-1,2).copy()); syn.sounds_off(0); syn.generate(4410)
    x=np.concatenate(out).mean(1); return norm(fade(x,.001,.08))
KOTO,SHAM,SHAKU,TAIKO,TIMP,ORCH,BRASS,TPT,MAR,GLK,BELL,WOOD,CYM=107,106,77,116,47,55,61,56,12,9,14,115,119
def room(x,t=.25,g=.12,lo=250,hi=6500): n=int(t*SR); ir=R.standard_normal(n)*np.exp(-np.arange(n)/(n*.22)); ir=flt(ir,lo,hi); ir/=np.sqrt((ir**2).sum()); return mix(x,(sg.fftconvolve(x,ir),.006,g))
def low(s=0,d=.35): return dec(flt(p(c(332661,.5,n=0),s),35,220),d*.4)     # real deep thump
tk=[inst(TAIKO,k,.3,.9,120) for k in (45,48,52,55)]
S={}; LVL={}
def put(n,xs,lv=-16,mx=None): S[n]=[fade(np.asarray(x[:int(mx*SR)] if mx else x),.001,.04) for x in xs]; LVL[n]=lv
W9=[406270,406271,406272,406273,406274,406275,406276,406277,406278]; J=lambda a:R.uniform(-a,a)

CHOIR,ORGAN,STR,TUB,HARP=52,19,48,14,46; HA=sys.argv[5] if len(sys.argv)>5 else None
def cut(f,a,d,out=.5): x,r=sf.read(f,dtype='float32',always_2d=True); x=x.mean(1)[int(a*r):int((a+d)*r)]; x=sg.resample_poly(x,SR,r); return norm(fade(x,.01,out))
def loop(x,xf=.25):
    n=int(xf*SR); y=x[:-n].copy(); t=np.linspace(0,np.pi/2,n); y[:n]=x[:n]*np.sin(t)+x[-n:]*np.cos(t); return y
def flat(x,k=.75,n=6000): e=env(x,n)+.02; return norm(x/e**k)
def steady(i,d,lo=200):                      # the most even, loudest stretch of a recording
    x=raw(i); n=int(d*SR); e=env(flt(x,lo),2205)[::441]; m=n//441; b=max(range(0,max(1,len(e)-m),3),key=lambda a:np.median(e[a:a+m])/(1+2*e[a:a+m].std()/(e[a:a+m].mean()+1e-6))); return x[b*441:b*441+n]

han=lambda d,k=.5:np.hanning(int(d*SR))**k
VIB,PIZZ,TRB=11,45,57; SQ=raw(426021); CP=raw(178889); LG=raw(367434)
def sk(x,a,d,w=.5): return fit(x[int(a*SR):],int(d*SR))*np.hanning(int(d*SR))**w
def air(d,a,b,k=.8): return sweep(noise(d,150,12000),a,b)*np.hanning(int(d*SR))**k
def perc(k,d=.3,t=.4): return inst(0,k,d,t,127,128)
GLASS=((389793,.0),(203372,0.),(203374,0.),(371091,0.),(389804,0.))
def gl(i,d=.8,s=0): g=GLASS[i%5]; return p(c(g[0],d,at=g[1],out=d*.5),s)
def tink(k,s=0): return flt(p(c([400112,400113,423339,400115,364848][k%5],.6),s),1200)
def cc(i,d,s): return p(c(132929,d,at=[0.,.05,3.2][i%3],out=d*.6),s)             # masonry coming apart
# ---- the front desk: a button with a relay behind it, stamps, a ticket machine
put('ui',[mix((p(c(420735,.09,n=i),3+J(1)),0,.7),(p(c(434143,.09),5),0,.35),(flt(p(c(273870,.2),2+i),500),.004,.2)) for i in range(4)],-23,.2)
put('go',[mix((perc(36),0,.5),(p(c(386203,.3),-6),0,.6),(flt(p(c(393663,.6,at=.45,out=.35),0),300),.03,.55),(inst(BRASS,[45,52,57],.10,.12),.0,.45))],-15,.9)
put('no',[room(mix((p(c(420735,.2,n=i),-7),0,.9),(p(c(420735,.2,n=i+1),-9),.13,.8),(low(4,.12),.13,.5))) for i in range(2)],-18,.5)
put('open',[mix((p(c(386203,.25),-3+i),0,.5),(p(c(406270+i,.2),-5),.03,.7),(air(.3,500,2600),0,.3)) for i in range(3)],-20,.5)
put('chime',[mix(*[(inst(VIB,k,.35,1.3),j*.30,.55) for j,k in enumerate((67,72,76,79))],*[(inst(TUB,k,.2,1.3),j*.30,.12) for j,k in enumerate((67,72,76,79))])],-20,2.7)
put('stamp',[room(mix((p(c(j,.2),-8),0,1.),(low(-1,.25),0,.9),(flt(c(166963,.12),300),.0,.4),(flt(c(426815,.25,n=i),700),.03,.25),(dec(tk[1],.1),0,.5)),.3,.18) for i,j in enumerate([406270,406272,406275])],-12.5,.6)
put('receipt',[mix((c(345054,.9,at=a,out=.12),0,.8),(c(378331,.8,at=1.+a,out=.1),.1,.35),(c(390864,.35,n=0),.85,.5)) for a in (.8,2.2)],-18,1.2)
put('unlock',[mix((p(c(386203,.3),-4),0,.5),(perc(49,.2,1.4),.10,.22),(inst(HARP,[60,64,67,72,76,79],.2,1.,roll=.045),.08,.6),(inst(BRASS,[60,64,67],.35,.4),.10,.4),(inst(TUB,79,.2,1.4),.34,.25))],-15.5,1.9)
put('shutter',[mix((p(c(390864,.2,n=i),2),0,.7),(p(c(420735,.1,n=i),8),.0,.6),(p(c(420735,.1,n=i+1),4),.07,.6),(air(.22,3500,700),0,.3)) for i in range(2)],-18,.4)
put('cheer',[mix((c(267246,2.8,n=0,out=1.4),0,.8),(c(418897,2.4,at=.6,out=1.2),.1,.35),(perc(49,.2,1.4),0,.12)),mix((c(267247,2.8,n=0,out=1.4),0,.8),(c(397435,2.6,at=3,out=1.2),0,.5))],-17.5,2.9)
# ---- winding up and letting go
put('ratchet',[mix((p(c(386203,.12),-4+i*.7),0,.7),(p(c(171510,.13,at=2.26+i*.41),-3),0,.6),(low(6,.08),0,.25)) for i in range(5)],-20,.2)
put('launch',[mix((low(-5,.6),0,.9),(flt(p(c(386801,1.5,n=0,out=.7),-7+i),45,4200),0,.9),(flt(p(c(340654,1.3,at=.1,out=.6),-5),50,3500),.02,.6),(flt(c(393663,1.1,at=.45,out=.7),200),.03,.45),(p(c(332661,.4),-6),0,.7)) for i in range(3)],-12,1.8)
put('screech',[mix((flt(p(sk(x,a,d,.4),s),320,7500),0,.9),(flt(p(sk(CP,.6+i*.3,d*.9),-3),200,3000),0,.4),(noise(d*.8,700,4500)*np.hanning(int(d*.8*SR)),0,.14)) for i,(x,a,d,s) in enumerate(((SQ,0,.9,-4),(LG,.6,1.,-6),(SQ,.4,.8,-6),(LG,2.6,.9,-7),(CP,3.9,1.,-4)))],-16,1.1)
put('brake',[mix((flt(c(388568,.6,at=a,out=.35),250),0,.8),(flt(p(sk(x,b,.6),s),350,6500),.02,.6),(low(-2,.2),0,.6)) for a,x,b,s in ((0,LG,1.,-6),(.2,SQ,.1,-5),(.1,CP,4.2,-5))],-16,.8)
put('horn',[flt(sat(mix((inst(BRASS,[a,b],d,.15,v=127),0,.7),(inst(TPT,[a],d,.1,v=127),0,.35),(inst(ORGAN,[a-12,b-12],d,.15),0,.4)),2.2),180,3200) for a,b,d in ((50,54,.75),(48,52,.55))],-17,1.)
put('beep',[mix((flt(inst(80,81,.055,.03),500,5500),0,.35),(dec(inst(MAR,81,.05,.15),.05),0,.6),(p(c(420735,.05),9),0,.3))],-24,.16)
put('back',[mix((flt(c(196567,.42,at=0.,out=.05),500,5000),0,.7),(flt(c(197166,.4,at=0.,out=.1),400),0,.3))],-23,.5)
put('whistle',[mix((perc(71,.18,.25),0,.8),(flt(noise(.2,1500,8000)*np.hanning(int(.2*SR)),1500),0,.10)),mix((perc(72,.5,.3),0,.8),(perc(71,.1,.2),.0,.3))],-19,.9)
# ---- a tall thing that does not want to lean
put('creak',[mix((flt(p(c(73257,1.5,at=a,out=.7),s),60,3500),0,.9),(p(c(264135,.9,n=0,out=.4),-9+i),.05,.4),(flt(p(c(172407,1.1,at=.8+i*.8,out=.5),-5),120,4000),.0,.45)) for i,(a,s) in enumerate(((6.6,2),(9.,0),(11.1,1),(7.3,-2)))],-16,1.5)
put('paper',[mix((flt(c(426815,.7,at=.3+i*.9,out=.3),350),0,.7),(flt(c(405320,.6,at=.2+i*.4,out=.3),500),.08,.6),(p(c(244978 if i%2 else 244976,.3),4),.03,.3),(p(c(406270+i,.15),-2),.12,.35)) for i in range(4)],-20,.9)
put('whoosh',[mix((p(c(j,.55,n=0),-8),0,.8),(air(.6,2000,260),0,.7),(low(0,.3),.12,.5)) for j in (402203,402209,395264,395342)],-16,.8)
put('thud',[mix((low(-4+i,.4),0,1.),(p(c(405705,.4),-8+i),0,.6),(cc(1,.5,-2+i),0,.35),(p(c(332661,.3),2),0,.5)) for i in range(4)],-14.5,.7)
put('crash',[mix((c(346299,1.5,at=3.42,out=.8),0,.55),(low(-7,.8),0,1.),(cc(i,1.7,-3+i),0,.8),(p(c(420356,1.4,n=0),-6+i),.02,.4),(p(c(321143,1.7,n=i,out=1.),-3),.04,.45),(p(c(405705,.6),-10),0,.7),(gl(i,.8,-2),.05,.35)) for i in range(3)],-10,2.2)
put('glass',[mix((gl(i,.8,[-1,0,1,-2,0][i]),0,.9),(gl(i+2,.7,2),.05,.45),(tink(i,0),.22,.35),(tink(i+1,2),.38,.3),(tink(i+2,-1),.55,.22),(tink(i+3,3),.75,.14)) for i in range(5)],-14.5,1.4)
put('metal',[mix((p(c(177959,1.2,at=.2,out=.7),-4+i*2),0,.7),(p(c(398396,.9),-7+i),0,.4),(low(-5,.4),0,.7),(flt(p(c(420356,1.,n=i),-8),90),.0,.5)) for i in range(3)],-14,1.4)
put('snow',[mix((flt(p(c(402402,.4,n=0),-2+i*2),300),0,.7),(flt(c(420552,.35,n=i),300),0,.6),(noise(.35,1200,8000)*np.exp(-np.arange(int(.35*SR))/SR/.09),0,.35),(low(1,.25),0,.7)) for i in range(3)],-14,.7)
put('bump',[mix((p(c(332661,.2),6+i*2),0,.6),(p(c(420356,.25,n=i),8+i),0,.35),(p(c(146977,.2),2+i),0,.4)) for i in range(5)],-20,.35)
put('land',[mix((low(-7,.7),0,1.),(p(c(369981,.7,n=i),-8),0,.6),(cc(1,.7,-4),0,.45),(flt(p(sk(SQ,.3,.5,1),-6),300),.03,.35),(flt(p(c(73257,.9,at=6.8),2),80,3000),.08,.35),(p(c(388568,.5),0),.1,.2)) for i in range(3)],-12,1.3)
put('sigh',[mix((flt(c(393663,1.6,at=.45,out=1.),180),0,.8),(flt(p(c(388568,.9,at=.0,out=.6),-2),200),.0,.4),(p(c(406270,.2),-9),0,.5)) for _ in (0,)],-18,1.8)
put('stop',[mix((low(-3,.4),0,.8),(flt(c(393663,1.4,at=.45,out=.9),180),.06,.7),(p(c(386203,.3),-7),0,.6),(perc(49,.2,1.4),.0,.14),(inst(BRASS,[55,60,64,67],.25,.5),.0,.4))],-14,1.7)
# ---- the end of a building
put('topple',[mix((flt(p(c(73257,1.6,at=6.4,out=.5),1),60,3500),0,.9),(flt(p(c(172407,1.5,at=.8,out=.4),-4),100),.1,.5),(noise(1.5,40,260)*swell(1.5,2.2),0,.8),(sweep(noise(1.4,120,6000),300,1800)*swell(1.4,2.),.1,.4))],-12.5,1.7)
put('boom',[mix((p(c(j,1.8,n=0,out=1.),-5),0,.8),(low(-7,.8),0,1.),(cc(i,1.8,-4),.02,.7),(p(c(251759,1.4,at=0.,out=.8),-4),0,.6)) for i,j in enumerate((434430,435414,434431))],-10.5,2.4)
put('fallw',[mix((sweep(noise(1.4,120,9000),2400,220)*np.linspace(.3,1,int(1.4*SR)),0,.8),(flt(p(c(344887,1.4,at=1.),3),200)*np.linspace(.2,1,len(flt(p(c(344887,1.4,at=1.),3),200))),0,.6),(p(c(73257,1.,at=9.1,out=.4),4),0,.25))],-15,1.5)
put('splash',[mix((p(c(316744,1.6,at=0.,out=.9),-7),0,.9),(p(c(156672,1.2,at=.2,out=.6),-8),.04,.6),(low(-8,.8),0,1.),(p(c(402402,.6),-10),0,.6),(p(c(410335,1.4),-9),.12,.5))],-11,2.4)
put('hole',[mix((rev(dec(p(c(375531,1.8,n=0,out=1.2),-9),.9)),0,.6),(sweep(noise(1.9,60,9000),5000,90)*swell(1.9,.8),0,.8),(rev(low(-9,1.)),.8,.8),(rev(inst(CHOIR,[36,37,43],1.,.8)),0,.4))],-12,2.1)
put('quake',[mix((p(c(431390,2.6,at=0.,out=.8),-5),0,.8),(noise(2.4,28,140)*np.hanning(int(2.4*SR))**.4,0,.9),(tink(0,-6),.2,.12),(tink(1,-7),.5,.12),(tink(3,-5),.9,.10),(flt(p(c(73257,1.8,at=9.,out=.7),0),70,2500),.3,.4))],-12.5,2.7)

L={}
def eng(i,d,lo,s=0): x=p(steady(i,(d+.4)*2**(s/12)+.05,lo),s); return loop(norm(flat(flt(x,38,5200),.7,9000)),.35)
def trim(*xs): n=min(len(x) for x,_ in xs); return norm(sum(x[:n]*g for x,g in xs))
L['engine']=(trim((eng(406194,3.,50,-4),.9),(flt(eng(385932,3.,60,-9),50,1300),.55),(flt(eng(163117,1.9,40,-3),35,300).repeat(1) if False else flt(eng(433866,3.,50,-3),45,900),.45)),-18)
L['screech']=(trim((loop(norm(flat(flt(p(np.concatenate([LG[int(.8*SR):int(4.*SR)]]),-5),280,7000),.8)),.3),.8),(loop(norm(flat(flt(p(CP[int(.7*SR):int(4.2*SR)],-4),180,4200),.7)),.3),.6),(loop(norm(flat(flt(p(np.tile(sk(SQ,.05,1.3,.35),3),-6),350,7000),.6)),.3),.35)),-17)
L['roll']=(loop(norm(mix((flt(R.standard_normal(int(3.6*SR)),45,620),0,.9),(flat(flt(steady(413908,3.6,60),60,1200),.7),0,.5)))),-22)
L['creakl']=(trim((loop(norm(flat(flt(p(c(73257,5.6,at=6.3,out=.01),1),60,3500),.55)),.4),.8),(loop(norm(flat(flt(p(c(172407,4.8,at=.6,out=.01),-6),100,3800),.6)),.4),.5)),-19)
L['wind']=(loop(norm(mix((flat(flt(steady(344887,4.6,60),110,5000),.5),0,.8),(flat(flt(steady(422866,4.6,100),200,4000),.5),0,.45)))),-19)
L['rain']=(loop(norm(flat(flt(steady(382752,6.,200),250,9000),.5))),-22)
L['rumble']=(loop(norm(mix((flt(R.standard_normal(int(4.*SR)),26,120),0,.9),(flat(flt(p(steady(431390,2.6,30),-7),30,400),.6)[:int(4.*SR)],0,.4)))),-18)

_b=60/150/4; L['pinch']=(fit(mix(*[(dec(flt(tk[k%2],50,900),.09)[:int(.3*SR)],k*2*_b,.9 if k%4==0 else .5) for k in range(8)],*[(dec(noise(.06,5000,14000),.016),k*_b,.16 if k%2 else .26) for k in range(16)],*[(dec(inst(PIZZ,[40],.05,.3),.12),k*_b,.35) for k in (3,6,11,14)]),int(16*_b*SR))[:int(16*_b*SR)],-21)

def loud(x):                                 # K-weighted, on the loudest 400 ms
    m=pyloudnorm.Meter(SR,block_size=.1); y=fit(x,max(len(x),int(.4*SR))); w=y.copy()
    for f in m._filters.values(): w=f.apply_filter(w)
    c_=np.r_[0,np.cumsum(w*w)]; k=int(.2*SR); e=(c_[k:]-c_[:-k])/k; return -0.691+10*np.log10(e.max()+1e-12)
def level(x,lv):
    x=flt(x,32); x=x*10**((lv-loud(x))/20); a=np.abs(x).max(); return np.tanh(x/.95)*.95 if a>.6 else x
out=[np.zeros(int(.1*SR)),np.r_[.9,-.9,np.zeros(int(.25*SR))]]; pos=len(out[0])+len(out[1]); org=int(.1*SR); meta={'sfx':{},'loops':{}}; rep=[]
for n,xs in S.items():
    meta['sfx'][n]=[]
    for x in xs:
        y=fade(level(x,LVL[n]),.0005,.03); thr=np.abs(y).max()*.0015; q=np.nonzero(np.abs(y)>thr)[0]; y=fade(y[max(0,q[0]-40):q[-1]+1],.0004,.03); meta['sfx'][n].append([round((pos)/SR,5),round(len(y)/SR,4)]); out+= [y,np.zeros(1100)]; pos+=len(y)+1100; rep.append((n,len(y)/SR,np.abs(y).max()))
for n,(x,lv) in L.items():
    y=level(x,lv); m=int(.12*SR); meta['loops'][n]=[round((pos+m)/SR,5),round(len(y)/SR,5)]; z=np.concatenate([y[-m:],y,y[:m]]); out+=[z,np.zeros(1100)]; pos+=len(z)+1100
y=np.concatenate(out).astype('float32'); print('total',round(len(y)/SR,1),'s; peak',np.abs(y).max(),'names',len(S),'clips',len(rep),'loops',len(L))
sf.write(OUT,y,SR,subtype='PCM_16'); json.dump(meta,open(OJ,'w')); 
for n in S: r=[q for q in rep if q[0]==n]; print(f"{n}:{len(r)}x{max(q[1] for q in r):.2f}s pk{max(q[2] for q in r):.2f}",end='  ')
