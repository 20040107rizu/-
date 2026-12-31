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
SPL=(391948,391949,398038,417786,417752,269009); FLAP=(244978,244976,244979); SW=(402238,402204,402203,402209,389458,394103,395418); BODY=(346692,346695,346693); BELLS=(383594,383631,383601,383626,323128); THUN=(434126,424136,414050)
def spl(i,d=.3,s=0): return flt(p(c(SPL[i%6],d,n=0),s),250,11000)                     # water thrown
def air(d,a,b,k=.8): return sweep(noise(d,150,12000),a,b)*han(d,k)
def pat(i,d=.12): return dec(flt(p(c((388284,399581,273869,273870)[i%4],d,n=0),-8+i%3),200,6000),d*.4)
def cloth(i,d=.25,s=0): return p(c(FLAP[i%3],d,n=0),s)                              # the canopy: tight cloth full of air
def tri(ks,d=.5): return mix((inst(GLK,ks,.05,d,roll=.055),0,.6),(inst(VIB,ks,.1,d,roll=.055),0,.6))
VIB,CLAR,TRB,FLT,PIZZ=11,71,57,73,45
# ---- the studio: soft jingles, a pen on a board
put('ui',[mix((dec(inst(MAR,76+[0,2,-2,3][i],.04,.2),.05),0,.6),(pat(i),.0,.8)) for i in range(4)],-24,.2)
put('go',[mix((cloth(0,.25),0,.9),(air(.3,600,3800),0,.5),(inst(VIB,[67,72,76,79],.2,1.,roll=.04),.03,.5),(low(0,.25),0,.6))],-14.5,1.2)
put('no',[mix((inst(CLAR,[58-i,59-i],.12,.1),0,.4),(inst(CLAR,[53-i,54-i],.2,.15),.14,.5),(low(2,.12),0,.4)) for i in range(2)],-20,.5)
put('open',[mix((p(c(390620,.12,n=0),2),0,.35),(air(.22,300,4200,.6),.02,.7),(cloth(1,.3,-2),.09,1.),(low(-1,.25),.09,.6),(spl(3,.35,3),.12,.3))],-14,.8)
put('card',[mix((air(.3,2600,500),0,.7),(cloth(2,.2,3),.18,.5),(low(1,.2),.20,.7))],-18,.6)
put('unlock',[mix((tri([72,76,79,84],1.2),0,.7),(inst(HARP,[84,88,91,96],.05,.9,roll=.04),.12,.4),(c(398496,1.4,n=0,out=.9),.1,.2))],-18,1.7)
put('stamp',[mix((p(c(431448,.3),-5),0,.8),(low(-2,.3),0,1.),(tk[1],0,.6),(cloth(0,.2,-4),.0,.4))],-12.5,.7)
put('cheer',[c(182571,2.2,n=0,out=1.),c(267247,2.4,n=0,out=1.2)],-18,2.5)
def chime4(ks,g=.55): return mix(*[(mix((inst(VIB,k,.18,1.),0,.7),(inst(GLK,k+12,.05,.8),0,.35)),.13*i,g) for i,k in enumerate(ks)])
put('warn1',[mix((chime4([79,76]),0,1.),(chime4([79,76]),.32,1.))],-18,1.3)
put('warn2',[mix((chime4([81,75,81,75],.6),0,1.),(inst(CLAR,[69,75],.1,.1),0,.2),(inst(TRB,[45,51],.35,.4),.0,.45),(tk[0],0,.7),(tk[1],.26,.6))],-15,1.4)
siren=mix(*[(sweep(noise(.02,100,200),200,200),0,0)],*[(mix((inst(62,[57+(i%2)*6,63+(i%2)*6],.17,.05),0,.35),(inst(TPT,[69+(i%2)*6],.15,.05),0,.28)),.2*i,1.) for i in range(6)])
put('warn3',[mix((siren,0,.8),(tk[0],0,1.),(tk[0],.4,1.),(tk[0],.8,1.),(inst(ORCH,[36,42,48],.9,.9),0,.55),(low(-7,.6),0,1.),(inst(STR,[84,85,90],1.1,.5),0,.18))],-11,2.3)
put('sun',[mix((inst(HARP,[60,64,67,71,74,76,79,83,86,88,91],.1,1.6,roll=.045),0,.6),(inst(STR,[60,67,72,76],1.6,1.2),.2,.4),(inst(CHOIR,[72,76,79],1.4,1.),.4,.25),(c(398495,2.4,n=0,out=1.6),.35,.18),(inst(GLK,[84,91],.1,1.2),.55,.35))],-14.5,3.2)
# ---- running in the rain
put('step',[mix((spl(i,.13,3+J(1)),0,.6),(dec(flt(p(c(332661,.12,n=i%2),4+J(1)),60,900),.03),0,.8)) for i in range(6)],-25,.16)
put('dash',[mix((spl(i,.3,-1),0,.6),(air(.24,900,4600,.7),0,.9),(cloth(i,.2,2),.02,.45),(low(4,.12),0,.4)) for i in range(4)],-17,.4)
put('bump',[mix((dec(flt(p(c(332661,.2,n=0),2+i),60,1400),.05),0,1.),(cloth(i,.14,-2),0,.4)) for i in range(3)],-22,.25)
put('splash',[mix((spl(i+2,.5,-2+i),0,.9),(pat(i),.1,.3),(low(3,.12),0,.35)) for i in range(4)],-19,.55)
# ---- a near thing: cloth, breath, a string drawn tight
put('near1',[mix((flt(p(c(SW[i%6],.22,n=0),1+J(2)),500),0,.7),(air(.14,1800+300*i,6500),.0,.5),(spl(i,.1,6),.02,.15)) for i in range(8)],-22,.26)
put('near2',[mix((flt(p(c(SW[i%6],.3,n=0),-2),250),0,.8),(air(.26,900,7500,.6),0,.7),(dec(inst(GLK,[91,96],.03,.5),.14),.05,.3),(low(3,.14),0,.5)) for i in range(4)],-17,.6)
put('plink',[mix((dec(inst(VIB,72,.1,.5),.16),0,.6),(dec(inst(HARP,72,.05,.5),.12),0,.4),(dec(pat(i),.03),0,.25)) for i in range(3)],-22,.55)
put('comboEnd',[mix((inst(PIZZ,[62-i,57-i],.05,.4,roll=.09),0,.7),(pat(i),.1,.5)) for i in range(2)],-23,.6)
put('combo',[mix((inst(BRASS,[67,72,76,79],.22,.4),0,.5),(tk[2],0,.8),(p(c(386380,.7),-2),0,.35),(inst(HARP,[79,84,88,91],.05,.7,roll=.02),.02,.4),(spl(3,.5,-2),0,.45))],-15,1.1)
# ---- somebody gets in: soft bodies, a squeezed breath, cloth pushed from below
put('enter',[mix((dec(p(c(BODY[i%3],.3,n=0),1+J(1)),.08),0,.8),(cloth(i,.16,-3+i%2),.02,.6),(dec(p(c(434143,.14,n=0),-6+i%3),.05),.03,.45),(low(2+i%2,.14),0,.6)) for i in range(5)],-17,.36)
# ---- and is thrown out again
put('fling',[mix((flt(p(c(SW[i%6],.35,n=0),-3+J(1)),160),0,.8),(air(.3,400,3600,.6),0,.7),(cloth(i,.18,1),0,.55),(spl(i,.3,0),.03,.35),(low(3+J(2),.12),0,.6)) for i in range(7)],-17,.42)
put('land',[mix((dec(p(c(BODY[i%3],.35,n=0),-1),.09),0,.9),(spl(i+3,.4,-3),.01,.75),(low(0,.2),0,.7)) for i in range(5)],-19,.5)
put('slip',[mix((sweep(noise(.3,500,9000),1200,4200)*swell(.3,.7),0,.4),(dec(inst(PIZZ,[76,83][i%2],.03,.2),.05),0,.2),(p(c(BODY[i%3],.3,n=0),0),.27,.8),(spl(i,.4,-2),.28,.9)) for i in range(3)],-19,.8)
put('crash',[mix((p(c(332661,.3,n=0),1+i),0,.9),(dec(p(c([259553,405705,402402][i%3],.4,n=0),-3),.12),0,.35),(p(c(BODY[i%3],.35,n=0),-2),.03,.8),(spl(i,.3),.08,.4)) for i in range(5)],-17,.5)
put('crashBike',[mix((p(c(365569,.9,n=i),-2),0,.6),(p(c(259553,.7,n=i),0),.05,.6),(p(c(BELLS[i],.7,n=0),1),.10,.35),(low(-1,.25),0,.8),(spl(3+i,.5,-2),.12,.5)) for i in range(3)],-15,1.1)
put('bell',[mix((c(BELLS[i%5],.42,n=0,out=.25),0,.9),(c(BELLS[i%5],.8,n=0,out=.6),.19,1.)) for i in range(4)],-20,.95)
put('clash',[mix((p(c(389632 if False else 402402,.4,n=0),3+i),0,.5),(cloth(i,.3,-3),0,1.),(p(c(390620,.15,n=i),-2),.01,.5),(low(1,.2),0,.7),(spl(3,.5,1),.03,.5)) for i in range(2)],-14,.7)
put('ram',[mix((p(c(BODY[0],.4,n=0),-4),0,1.),(low(-4,.4),0,1.),(cloth(1,.3,-4),.02,.8),(spl(4,.5,-3),.03,.6),(c(BELLS[2],.6,n=0),.04,.25))],-13,.8)
put('bark',[mix((c(q,.4,n=0),0,.9),(p(c(q,.3,n=0),-1),.24,.0 if i%2 else .75)) for i,q in enumerate((372527,110134,420450,170015))],-18,.6)
put('shakeDog',[mix(*[(p(c(FLAP[k%3],.12,n=0),5+k%2),.075*k,.7*np.sin(np.pi*(k+1)/12)) for k in range(11)],(spl(3,.6,3),.1,.5),(spl(4,.6,2),.35,.4)) for i in range(2)],-18,1.)
# ---- what lies in the street
put('item',[mix((inst(VIB,[79,86],.05,.6,roll=.05),0,.6),(pat(0),0,.4))],-24,.6)
put('got',[mix((tri([76,81,85,88],.8),0,.7),(air(.35,800,6000),0,.4),(inst(BRASS,[64,69,73],.12,.3),.17,.25),(cloth(0,.2,3),0,.4))],-16.5,1.1)
put('repair',[mix((p(c(390620,.12,n=0),2),0,.4),(air(.22,300,4200,.6),.02,.6),(cloth(1,.3,-1),.09,.9),(tri([72,76,79,84,88],1.),.12,.6),(inst(STR,[60,67,76],.4,.6),.12,.3))],-15,1.4)
put('pop',[mix((c([324529,324530,324533][i],.35,n=0),0,.8),(spl(3+i,.4,1),.02,.5)) for i in range(3)],-17,.5)
# ---- the five powers
put('spin',[mix(*[(air(.17,500+60*k,4200+350*k,.7),.085*k,.35+.05*k) for k in range(12)],(cloth(1,.3,-2),0,.9),(low(-2,.35),0,.8),(spl(4,1.,1),.05,.5),(inst(BRASS,[57,64,69],.4,.5),.0,.25))],-13,1.5)
put('giant',[mix((sweep(noise(.7,60,3000),120,1400)*swell(.7,1.6),0,.6),(inst(TRB,[33,40,45,52],.9,.6),.12,.55),(inst(TIMP,[40],.8,.8,roll=0),.55,.9),(low(-7,.8),.55,1.),(inst(ORCH,[45,52,57],.4,.9),.55,.5),(p(c(386380,.9),-6),.55,.35))],-11.5,2.1)
put('giantEnd',[mix((sweep(noise(.5,60,3000),1400,160)*np.linspace(1,0,int(.5*SR)),0,.7),(inst(TRB,[52,45],.12,.2,roll=.14),0,.4),(c(324530,.3,n=0),.42,.4))],-18,.8)
def thunder(q,d,s=0): x=p(c(q,d*1.3,n=0,out=d*.6),s); return mix((flat(x,.35),0,.8),(flt(x,30,240),0,.9))
put('thunder',[mix((dec(noise(.12,900,14000),.03),0,.9),(c(377526,.3,n=0),0,.5),(thunder(434126,3.),.02,1.),(low(-7,1.),.02,1.),(inst(TIMP,38,1.,1.),.02,.5))],-9.5,3.4)
put('bolt',[mix((dec(noise(.1,1200,14000),.025),0,.8),(c(395423,.3,n=0),0,.4),(thunder(q,2.4,i),.01,1.),(low(-5,.7),.01,.9)) for i,q in enumerate(THUN)],-12,2.6)
put('fake',[mix((cloth(0,.3,-1),0,.9),(air(.2,300,3600),0,.5),(inst(CLAR,[64,68,71],.07,.3,roll=.07),.06,.4),(p(c(434143,.15,n=0),-2),.02,.6))],-16,.8)
put('dummy',[mix((c(324529,.3,n=0),0,.5),(sweep(noise(.35,300,8000),4200,600)*np.linspace(1,0,int(.35*SR)),0,.7),(inst(CLAR,[67,71,74,79],.05,.3,roll=.06),.04,.4),(inst(PIZZ,[55,59],.05,.3),0,.4))],-16,.8)
# ---- weather and the late Cretaceous
put('gust',[mix((sweep(noise(1.7,80,5000),240,1300)*han(1.7,.7),0,.9),(flt(c(256862,1.7,at=11.2,out=.6),120),0,.5),(cloth(1,.3,-3),.5,.5),(cloth(2,.3,-2),.72,.45),(cloth(0,.3,-3),.98,.4))],-17,1.9)
def roar(i): return mix((p(c(185069,2.2,at=5.2,out=.9),-3-i),0,.9),(p(c(410343,2.3,at=1.7,out=.9),-7),.05,.9),(p(c(401715,1.5,at=.2,out=.5),-9-i),0,.8),(p(c(157890,1.2,at=.4,out=.5),-12),0,.7),(low(-8,1.),.02,.8))
put('roar',[room(sat(norm(roar(i)),1.8),.6,.3,120,4000) for i in range(2)],-10.5,3.)
put('stomp',[mix((low(-6+J(1),.6),0,1.),(p(c(332668,.7,n=0),-6),0,.8),(inst(TIMP,36+i%2,.3,.6),0,.4),(spl(3+i,.7,-5),.02,.6),(dec(flt(p(c(389432,.4),-7),80,2500),.12),0,.4)) for i in range(4)],-13,1.)
put('biteAim',[mix((p(c(401715,.9,at=.2,out=.3),-5+i),0,.7),(sweep(noise(.8,150,6000),260,2400)*swell(.8,1.5),0,.6),(inst(STR,[70,71,76],.7,.2),0,.3)) for i in range(2)],-15.5,1.)
put('bite',[mix((dec(p(c(395423,.4,n=i),-7),.1),0,.9),(dec(p(c(80448,.4,n=0),-5),.12),0,.7),(low(-6,.5),0,1.),(cloth(i,.3,-5),.01,.7),(p(c([398764,398768][i],.4,n=0),-6),.02,.5),(spl(4,.6,-4),.04,.5)) for i in range(2)],-11.5,.9)
# ---- the frame gives up
put('over',[mix((p(c(264154,.8,n=0),-2+i),0,.7),(p(c(264135,.7,n=0),-3),.1,.5),(inst(TRB,[43,49],.35,.2),0,.4),(chime4([84,78,84],.35),0,.7)) for i in range(2)],-15.5,1.)
put('safe',[mix((air(.5,2800,400),0,.6),(tri([76,79,84],.8),.05,.6),(cloth(0,.25),0,.5))],-19,1.)
put('break',[mix((p(c(395423,.4,n=0),-3),0,.9),(p(c(377526,.4,n=1),-5),.07,.7),(p(c(402402,.7),-6),.04,.6),(p(c(397449,.6,n=0),-3),.05,.7),(p(c(389805,.7,n=0),-2),.12,.5),(cloth(1,.4,-6),.0,1.),(low(-7,.8),0,1.),(inst(ORCH,[38,44,45],.4,1.2),.02,.5),(spl(4,.9,-4),.2,.6),(p(c(365569,.8,n=1),-6),.35,.25))],-10,2.)
L={}
L['rain']=(loop(norm(mix((flat(flt(steady(427549,6.2,300),160,9000),.6),0,.7),(flat(flt(steady(420469,6.2,300),200,9000),.7),0,.6),(flat(flt(steady(382752,6.2,300),900,9000),.6),0,.3))),.6),-25)
def patter(d):                               # drops on stretched vinyl, right above the ear
    y=np.zeros(int(d*SR)); G=np.random.default_rng(5)
    for k in range(int(d*46)): q=pat(int(G.integers(8)),.10); q=p(q,G.uniform(-4,7))*G.uniform(.08,.5)**1.4; a=int(G.uniform(0,len(y)-len(q))); y[a:a+len(q)]+=q
    return y
L['storm']=(loop(norm(mix((patter(5.4),0,1.),(flat(flt(steady(398737,5.4,300),200,5000),.7),0,.25))),.5),-26)
L['mob']=(loop(norm(mix((flat(flt(steady(350425,4.2,60),60,5000),.6),0,.8),(flat(flt(steady(353929,4.2,60),80,6000),.6),0,.5),(flat(flt(steady(220817,4.2,200),300,4500),.6),0,.22))),.4),-20)
L['creak']=(loop(norm(mix((flat(flt(p(steady(264154,2.6,100),-3),100,4000),.6),0,.8),(flat(flt(p(steady(264135,2.6,100),-5),100,3000),.6),0,.5))),.3),-23)
L['wind']=(loop(norm(flat(flt(mix((steady(256862,5.,100),0,.7),(steady(425044,5.,100),0,.5)),90,3500),.5)),.5),-20)
w_=np.concatenate([air(.09,700,5200,.8) for k in range(24)]); L['whirl']=(loop(norm(w_),.09),-20)
# ---- level, pack ------------------------------------------------------------------------------------------------------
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
