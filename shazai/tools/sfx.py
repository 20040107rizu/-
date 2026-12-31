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
# ---- the desk: paper, ink, a rubber stamp
W9=[420735,80448,173941]
put('ui',[mix((p(c(420735,.09,n=i),7+J(1)),0,.7),(flt(c(271010,.06),2500),.004,.25)) for i in range(4)],-23,.14)
put('no',[room(mix((p(c(80448,.2,n=i),-7),0,.9),(p(c(80448,.2,n=i+1),-9),.13,.8))) for i in range(2)],-18,.5)
put('stamp',[room(mix((p(c(80448,.25,n=i),-5),0,1.),(low(-1,.25),0,.9),(flt(c(398897,.2,n=i),700),.03,.25)),.3,.18) for i in range(3)],-13,.6)
put('paper',[mix((c(j,.9,n=k,out=.4),0,.8),(sweep(noise(.4,300,9000),700,2600)*np.hanning(int(.4*SR)),0,.3)) for j,k in ((211004,0),(270364 if False else 398897,0),(199347,0))],-17,1.)
put('unlock',[mix((p(c(80448,.25),-3),0,.7),(inst(HARP,[62,66,69,74,78,81],.2,1.,roll=.045),.05,.6),(inst(TUB,74,.2,1.4),.28,.3)) for i in range(1)],-16,1.9)
put('cloth',[flt(c(j,.6,n=k,out=.3),180) for j,k in ((381656,0),(381656,1),(396429,0),(208689,2))],-22,.6)
# ---- cameras: real shutters, one at a time and all at once
CM=[(270871,0),(270877,0),(270878,0),(157812,0),(272017,0),(61059,0),(351296,0),(157812,2)]
sh=[flt(c(i,.22,n=n,out=.08),180) for i,n in CM]; put('shutter',[mix((x,0,.9),(dec(flt(noise(.09,2500,12000)),.02),.004,.10),(dec(inst(14,96,.05,.3),.05),.01,.03)) for x in sh],-20,.3)
def burst(d,n,s): r=np.random.default_rng(s); return mix(*[(p(sh[int(r.integers(len(sh)))],r.uniform(-3,3)),r.uniform(0,d)*r.uniform(.3,1),r.uniform(.3,1)) for _ in range(n)])
put('shutters',[mix((burst(1.5,46,k),0,.8),(c(270879,1.5,at=.6+k),0,.35)) for k in (1,2)],-15,1.8)
# ---- a body under strain
put('bow',[mix((sweep(noise(.42,120,5000),1300,260,1.1)*np.hanning(int(.42*SR)),0,.7),(flt(c(381656,.4,n=i),250),.02,.5),(low(3,.14),.12,.4)) for i in range(4)],-19,.5)
put('knock',[room(mix((p(c(420735,.2,n=i),-6),0,.8),(low(1+i,.2),0,1.),(p(c(146977,.35),-1+i),0,.5)),.3,.15) for i in range(3)],-13,.6)
put('impact',[mix((p(c(j,.9,n=0),-3),0,.9),(low(-5,.5),0,1.),(p(c(321143,1.6,n=0),-2+i),.0,.55),(c(369981,1.2,n=i),.12,.35),(p(c(377526,.8,n=i),-4),.02,.4),(tk[0],0,.6)) for i,j in enumerate((332661,332668,332661))],-10,2.)
put('gulp',[flt(mix((c(320139,.45),0,.9),(low(5,.1),.05,.3)),120),flt(c(418853,.5,n=1),120)],-19,.5)
put('slip',[mix((flt(p(c(381656,.4,n=i),4),900),0,.6),(sweep(noise(.35,500,9000),900,3400)*swell(.35,1.2),0,.5),(dec(inst(105,[74+i,75+i],.12,.2,roll=.03),.12),.1,.22)) for i in range(2)],-18,.55)
put('wig',[mix((low(4,.12),0,.7),(flt(p(c(146977,.25),3),0+90,1600),0,.6),(flt(c(396429,.35),300,5000),0,.4)) for i in range(3)],-16,.4)
put('tick',[mix((inst(TUB,86,.05,.9),0,.5),(p(c(420735,.06),12),0,.5))],-20,.9)
put('in',[mix((inst(HARP,[69,74],.08,.5,roll=.02),0,.6),(dec(inst(CHOIR,74,.3,.3),.2),0,.3)) for i in range(2)],-22,.6)
put('peak',[mix((inst(TUB,[74,81],.1,1.6),0,.6),(inst(HARP,[74,78,81,86,90],.1,1.,roll=.03),0,.5),(inst(CHOIR,[74,81],.5,.6),0,.4),(low(2,.2),0,.5))],-14.5,1.8)
# ---- the room: people, chairs, power
put('murmur',[flt(c(260123,1.9,at=a,out=.8),150)*np.minimum(1,np.linspace(.2,3,int(1.9*SR))) for a in (3,8,14,18)],-20,1.9)
put('gasp',[mix((c(333397,1.5,n=0,out=.7),0,.7),(c(324895,1.4,n=0,out=.7),.02,.6)),mix((c(264376,1.5,at=1,out=.7),0,.8),(c(333412,1.2,n=0,out=.6),0,.4))],-15,1.6)
put('laugh',[c(324894,1.9,n=0,out=.8),c(346682,1.8,at=.2,out=.8),c(262981,1.9,at=.1,out=.8)],-20,1.9)
put('applause',[mix((c(432327,3.4,at=1.4,out=1.8),0,.7),(c(418897,3.,at=.6,out=1.6),0,.5)),mix((c(432330,3.4,at=1.,out=1.8),0,.8),(c(198938,3.,at=2.4,out=1.6),.1,.4)),mix((c(397434,3.4,at=1.,out=1.8),0,.5),(c(432330,3.,at=2.4,out=1.6),0,.6))],-16,3.4)
put('stand',[mix((flt(p(c(188204,.7,n=i,out=.3),-1+i),90),0,.8),(c(151892,.6,n=0),.1,.3),(low(3,.12),.02,.5)) for i in range(3)],-16,.8)
put('breaker',[room(mix((p(c(378680,.4,n=i),-4),0,.9),(low(-3,.35),0,.9),(p(c(80448,.2),-10),0,.6),(flt(c(395881,1.4,at=8),60,900)*np.linspace(1,0,int(1.4*SR)),.05,.4)),.5,.2) for i in range(2)],-13,1.6)
put('pop',[mix((dec(inst(12,72+i*3,.03,.15),.04),0,.6),(p(c(420735,.05,n=i),10),0,.4)) for i in range(5)],-23,.14)
# ---- the show
put('slate',[mix((tk[0],0,1.),(low(-4,.5),0,1.),(inst(ORCH,50,.25,.6),0,.5),(inst(STR,[38,50,57],.5,.6),0,.4),(p(c(80448,.3),-6),0,.7),(inst(TUB,62,.2,1.4),0,.25))],-12,1.7)
put('gold',[mix((inst(HARP,[62,69,74,78,81,86,90,93],.1,1.2,roll=.05),0,.6),(inst(BRASS,[62,66,69,74],.7,.5),.4,.4),(inst(TUB,[74,86],.1,1.6),.4,.35))],-14,2.3)
put('techGo',[mix((tk[0],0,1.),(tk[1],.14,.7),(tk[0],.28,1.),(inst(BRASS,[50,57,62],.5,.5),0,.5),(sweep(noise(.8,150,12000),400,5200)*swell(.8,1.4),0,.4),(inst(ORCH,62,.2,.5),.28,.4),(c(348767,1.,at=1.6),.05,.25))],-11,1.6)
put('perfHit',[mix((low(-5,.7),0,1.),(tk[0],0,.7),(inst(47,[38,50],.3,1.2),0,.7),(inst(ORGAN,[50,57,62,66,69,74],1.6,.8),0,.45),(inst(HARP,[62,66,69,74,78,81,86,90,93,98],.2,1.2,roll=.04),.05,.45),(inst(TUB,[74,81,86],.2,2.,roll=.12),.1,.3),(dec(inst(119,60,.2,1.8),.7),0,.10))],-11.5,3.)
hal=[('perfect_51',0,0)]
if HA: put('halle',[cut(f'{HA}/{f}.flac',a,d,1.1) for f,a,d in json.load(open(HA+'/halle.json'))],-13)
if HA: put('newsSting',[cut(f'{HA}/{f}.flac',a,d,.7) for f,a,d in json.load(open(HA+'/news.json'))],-13)
put('good',[mix((inst(STR,[62,66,69,74],.6,.5),0,.5),(inst(HARP,[74,78,81],.1,.8,roll=.05),0,.5),(inst(TUB,81,.1,1.),.05,.25)),mix((inst(STR,[57,64,69,73],.6,.5),0,.5),(inst(HARP,[73,76,81],.1,.8,roll=.05),0,.5),(inst(TUB,81,.1,1.),.05,.25))],-16,1.4)
put('okay',[mix((inst(0,[62,69,74],.3,.7),0,.6),(inst(45,[50,57],.1,.3),0,.5)),mix((inst(0,[62,67,71],.3,.7),0,.6),(inst(45,[50,55],.1,.3),0,.5))],-19,1.)
put('meh',[mix((inst(58,[46],.22,.05),0,.6),(inst(58,[45],.22,.05),.26,.6),(p(inst(58,[43],.7,.2),-.5),.52,.7)),mix((inst(70,[50],.2,.05),0,.6),(inst(70,[49],.2,.05),.24,.6),(inst(70,[43],.6,.2),.48,.7))],-17,1.5)
put('flame',[mix((p(c(186932,2.6,n=0,out=1.4),-2),0,1.),(c(348767,1.6,at=.3),0,.45),(low(-6,.6),0,.9),(inst(ORCH,[49,50],.4,.7),0,.5),(inst(BRASS,[38,44,49],.7,.5),0,.35)) for i in range(1)],-10.5,2.7)
put('record',[mix((inst(TPT,[69],.12,.05),0,.35),(inst(BRASS,[62,66,69],.14,.05),0,.5),(inst(BRASS,[62,66,69],.14,.05),.17,.5),(inst(BRASS,[66,69,74],.9,.6),.34,.6),(tk[1],0,.6),(tk[1],.17,.6),(tk[0],.34,.9),(dec(inst(119,60,.2,1.6),.6),.34,.10))],-13,1.9)
put('collapse',[mix((p(c(321143,3.6,n=0,out=2.),-5),0,.9),(p(c(336007,3.2,at=1.6,out=1.6),-3),.1,.5),(low(-8,.8),0,1.),(c(186932,2.6,n=0,out=1.6),.15,.6),(inst(47,[36],.4,1.4),0,.7),(c(369981,2.,n=0),.7,.4))],-10,3.8)
def loop(x,xf=.25):
    n=int(xf*SR); y=x[:-n].copy(); t=np.linspace(0,np.pi/2,n); y[:n]=x[:n]*np.sin(t)+x[-n:]*np.cos(t); return y
def flat(x,k=.75,n=6000): e=env(x,n)+.02; return norm(x/e**k)
def steady(i,d,lo=200):                      # the most even, loudest stretch of a recording
    x=raw(i); n=int(d*SR); e=env(flt(x,lo),2205)[::441]; m=n//441; b=max(range(0,max(1,len(e)-m),3),key=lambda a:np.median(e[a:a+m])/(1+2*e[a:a+m].std()/(e[a:a+m].mean()+1e-6))); return x[b*441:b*441+n]
L={}
L['room']=(loop(norm(flat(flt(steady(153135,3.8,60),70,3000),.6))),-33)
L['crowd']=(loop(norm(mix((flat(flt(steady(260123,8.,150),160,5500),.45),0,.7),(flat(flt(steady(69307,7.6,200),200,5000),.45),0,.4))),.9),-22)
L['fire']=(loop(norm(mix((flat(flt(steady(387924,5.),60),.4),0,.8),(flat(flt(steady(186924,4.8),500),.2),0,.4)))),-18)
L['creak']=(loop(norm(mix((flat(flt(steady(127555,2.6,200),160,6000),.35),0,.8),(flat(flt(steady(381656,2.6,300),350,7000),.4),0,.35)))),-19)
n=int(3.2*SR); h=mix((inst(CHOIR,[62,69,74],3.4,.2),0,.6),(inst(ORGAN,[62,69],3.4,.2),0,.25),(inst(89,[74,81],3.4,.2),0,.3))[int(.25*SR):int(.25*SR)+n+int(.4*SR)]; L['sincere']=(loop(norm(flat(h,.7,9000)),.4),-21)
n=int(.92*SR); x=np.zeros(n+SR)
for t,g,s in ((0,1.,-3),(.2,.6,-1)): q=low(s,.22)*g; k=int(t*SR); x[k:k+len(q)]+=q; q=flt(p(c(146977,.2),-7),40,300)*g*.6; x[k:k+len(q)]+=q
x[:SR-0][:len(x[n:])]+=x[n:][:SR]; L['heart']=(norm(x[:n]),-17)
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
