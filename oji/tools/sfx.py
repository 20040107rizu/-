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

def shp(x,e): n=min(len(x),len(e)); return x[:n]*e[:n]
# ---- little tunes. notes: 'c5/1 e5/.5 -/1 c4+e4+g4/2' = pitch(es) / beats
NM=dict(c=0,d=2,e=4,f=5,g=7,a=9,b=11)
def mid(n): return 12*(int(n[-1])+1)+NM[n[0]]+(1 if '#' in n else -1 if n[1:-1]=='b' else 0)
def tn(pr,s,bpm,g=1.,v=110,leg=.85,tail=.25,tr=0,t0=0.,sw=0.):
    o=[]; t=t0; B=60/bpm
    for k,w in enumerate(s.split()):
        n,l=w.split('/'); l=float(l)
        if n!='-': o.append((inst(pr,[mid(q)+tr for q in n.split('+')],max(.04,l*B*leg),tail,v),t,g*R.uniform(.92,1.05)))
        t+=l*B
    return o
def dr(pat,bpm,step=.25,g=1.,t0=0.):           # 'k'ick 's'nare 'h'at 'o'pen 'c'rash cla'p' 't'om x=taiko
    M=dict(k=36,s=38,h=42,o=46,c=49,p=39,t=45,b=56); o=[]
    for r in pat.split('|'):
        for i,ch in enumerate(r):
            if ch in M: o.append((perc(M[ch],.1,1.2 if ch=='c' else .3),t0+i*step*60/bpm,g*(.9 if ch in 'ks' else .38 if ch in 'hoc' else .6)))
            elif ch=='x': o.append((tk[i%3],t0+i*step*60/bpm,g*.8))
    return o
def song(*L,d=None): return mix(*[x for l in L for x in l],d=d)
CAT=[(418153,None),(145046,None),(110010,.0),(430508,None),(418160,.0)]
def mew(i,s=0,d=.7): q=CAT[i%5]; return flt(p(c(q[0],d*2**(s/12),n=i//5,at=q[1],out=.18),s),220)
def bz(i,lo=80,hi=8000,s=0,d=.8,at=0.): return flt(p(c(i,d,at=at,out=d*.4),s),lo,hi)
def boomx(k=0,s=0,d=2.2): j=(435414,186951,350977,434430,434431)[k%5]; return mix((p(c(j,d*.7,n=0,out=d*.4),-4+s),0,.9),(low(-7+s,.8),0,1.),(cc(k,d*.7,-3+s),.03,.45),(flt(noise(d*.8,30,240)*np.exp(-np.arange(int(d*.8*SR))/SR/.35),30,240),0,.6))
def tone(f0,f1,d,h=(1,.5,.25,.12),vib=0,vr=6): n=int(d*SR); t=np.arange(n)/SR; f=f0*(f1/f0)**(t/d)*(1+vib*np.sin(2*np.pi*vr*t)); ph=2*np.pi*np.cumsum(f)/SR; return norm(sum(a*np.sin(ph*(k+1)) for k,a in enumerate(h))*np.minimum(1,np.minimum(t/.01,(d-t)/.05)))
FLU,PICC,CLAR,XYL,MBOX,DIST,SLB,SYB,SAW,CEL,TROM,TUBA,EP,OCAR,THER=73,72,71,13,10,30,36,38,81,8,57,58,4,79,82
def wobble(d,k,f=3.): n=int(d*SR); m=max(4,int(d*f)); q=R.standard_normal(m); q[-1]=q[0]; return 1+k*np.interp(np.linspace(0,m-1,n),np.arange(m),q)
def wing(d,f0,k=.012,h=14,b=(1100,2600)):      # two wings a hair apart: a thin reed with the room's air in it
    n=int(d*SR); y=np.zeros(n)
    for q,a in ((1.,1.),(1.007,.8)):
        f=f0*q*wobble(d,k); ph=2*np.pi*np.cumsum(f)/SR
        for j in range(1,h+1): g=np.exp(-.5*(np.log2(j*f0/b[0])/.9)**2)+.8*np.exp(-.5*(np.log2(j*f0/b[1])/.5)**2)+.25/j; y+=a*g*np.sin(ph*j+j*1.7*q)
    return norm(y*wobble(d,.10,14.))
def glide(x,c): k=np.interp(np.linspace(0,1,len(x)),np.linspace(0,1,len(c)),c); p_=np.cumsum(2**(k/12)); p_=p_[p_<len(x)-1]; return np.interp(p_,np.arange(len(x)),x)
def ex(d,t): return np.exp(-np.arange(int(d*SR))/SR/t)
BUG=lambda d,s=0: flat(flt(p(steady(403714,d*2**(s/12)+.05,150),s),180,7000),.6)[:int(d*SR)]
def skinhit(i,s=0): j=(180753,424768,432910,409614,180755,166963)[i%6]; return p(c(j,.28,n=0),s)
def wood(k): return mix((dec(inst(WOOD,k,.05,.3),.1),0,.8),(p(c(406274,.2),k-66),0,.5))
def blade(d,a,b): return mix((sweep(noise(d,200,14000),a,b)*han(d,.9),0,.8),(sweep(noise(d,60,400),160,70)*han(d,.7),0,.5))
# ---- the interface: a specimen drawer, a glass slide, a pencil
# ---- the science room: wood, paper, brass, and a great deal of soft middle-aged weight
CEL,TUBA,CLAR,XYL,FLUTE,TROM,SAX,FAG,TIM=8,58,71,13,73,57,65,70,47
def pop(s,b=0): return mix((dec(p(c((389693,433887,371914)[b%3],.25,n=b),s),.12),0,.8),(dec(inst(MAR,int(72+s),.03,.4),.14),0,.5))
def belly(s,i=0,d=.4): return mix((p(c((346692,346693,346695,405705)[i%4],d,n=0),s),0,.9),(low(s,.35),0,.7),(p(c((245194,245199,245200)[i%3],.2,n=0),s),.004,.35))   # a round man meets a floor
def boing(s,d=.5): return shp(tone(150*2**(s/12),310*2**(s/12),d,(1,.6,.35,.2),.09,11),ex(d,d*.36))
def pap(i,s=0,d=.5): j=((429508,.4),(429509,.3),(426816,.5),(332112,.2),(426815,.6))[i%5]; return flt(p(c(j[0],d,at=j[1]+.35*(i//5),out=d*.4),s),180)
def snz(i,s=0,d=1.1): j=(254884,120793,121784,157297,142605,37814)[i%6]; return flt(p(c(j,d,n=0,out=.3),s),90)
def bell(k,d=1.4): return inst(TUB,k,.2,d)
put('ui',[mix((dec(tink(i,2),.05),0,.25),(p(c(420735,.08,n=i),1),0,.8),(dec(inst(MAR,79+i,.02,.2),.05),0,.35)) for i in range(4)],-23,.18)
put('start',[mix((pop(0),0,.6),(inst(MAR,[72,76,79],.05,.5,roll=.05),.02,.6),(inst(GLK,[84,91],.05,.9),.14,.35),(low(2,.25),0,.6))],-16,.9)
put('go',[mix((inst(PIZZ,[48,55,60,64],.05,.5,roll=.06),0,.7),(inst(CLAR,[76],.16,.2),.24,.35),(p(c(389432,.3,n=0),2),.24,.25))],-18,.9)
put('no',[mix((p(c(420735,.2,n=0),-7),0,.9),(dec(inst(FAG,[41,42],.10,.2),.16),0,.6)),mix((p(c(420735,.2,n=1),-8),0,.9),(dec(inst(FAG,[40,41],.10,.2),.16),0,.6))],-19,.35)
put('patOn',[mix((air(.22,500,1800),0,.4),(inst(PIZZ,[67,74],.04,.4,roll=.05),0,.7),(inst(VIB,[86],.05,.7),.09,.25))],-19,.7)
put('find',[mix((pap(i,2,.35),0,.55),(p(c(328768,.16,n=i),-6),.06,.35),(inst(VIB,[79+a,86+a],.06,.9,roll=.06),.10,.5),(inst(GLK,[91+a],.04,.8),.20,.25)) for i,a in enumerate((0,2,-2))],-19,1.1)
put('count',[mix((dec(inst(XYL,84,.02,.12),.04),0,.7),(p(c(420735,.05,n=i),6),0,.4)) for i in range(3)],-24,.12)
put('stamp',[mix((p(c(j,.3,n=0),0),0,1.),(low(-2,.3),0,.8),(p(c(406270+i,.15),-8),0,.4),(pap(i,0,.25),.05,.3)) for i,j in enumerate((400188,146977))],-14.5,.5)
put('record',[song(tn(BRASS,'f4+a4+c5/.33 f4+a4+c5/.33 f4+a4+c5/.33 a4+c5+f5/2',132,.8,120,.9,.9),tn(TROM,'f3/1 f3/2',132,.5,115,.9,.7),[(perc(49,.2,1.8),.45,.3),(inst(TIM,[41],.1,.8),.0,.5),(inst(TIM,[41],.1,.8),.45,.6),(inst(GLK,[89,93,96],.1,1.4,roll=.06),.5,.35),(flt(c(371602,2.2,at=.6,out=1.2),300),.5,.28)],d=2.9)],-14)
put('ach',[mix((inst(GLK,[84],.05,1.),0,.4),(inst(VIB,[79,84,88],.1,1.,roll=.05),.06,.6),(inst(PIZZ,[60,64,67],.05,.5),0,.4))],-18,1.3)
put('unlock',[mix((inst(HARP,[60,64,67,72,76,79],.2,1.2,roll=.05),0,.6),(inst(BRASS,[60,64,67,72],.7,.6),.28,.55),(inst(GLK,[84,91],.2,1.5),.30,.35),(perc(49,.2,1.4),.28,.16),(low(-2,.6),.28,.6))],-15,2.2)
put('stand',[mix((belly(6,i,.3),0,.6),(boing(5+i*2,.3),0,.20)) for i in range(3)],-20,.4)
put('next',[mix((dec(tink(i+1,-4),.06),0,.4),(p(c(420735,.06,n=i),4),0,.5),(air(.10,900,2200),0,.12)) for i in range(4)],-26,.18)
put('drop',[mix((p(c(j,.35,n=0),2),0,.5),(tone(520+i*30,250,.20,(1,.35,.15))*ex(.20,.09),0,.35),(dec(tink(i,-2),.05),0,.18)) for i,j in enumerate((402203,402209,402245,402238))],-21,.32)
put('thudS',[mix((belly(9+i,i,.2),0,.9),(dec(p(c(420735,.05,n=i),-2),.03),0,.3)) for i in range(6)],-20,.24)
put('thudM',[mix((belly(3+i,i,.3),0,1.),(low(4+i,.2),0,.5)) for i in range(6)],-17.5,.35)
put('thudL',[mix((belly(-4+i,i,.5),0,1.),(low(-5+i,.5),0,.9),(p(c(151892,.3,n=0),-6),.02,.20)) for i in range(5)],-14.5,.55)
put('oof',[flt(p(c(j,.45,n=0,out=.15),s),120,6000) for j,s in ((399626,2),(427972,1),(399626,5),(427972,4))],-20,.5)
# telegraphs: each has its own little sound, so that one can tell with closed eyes
put('t_roll',[mix((flt(p(c(240139,1.2,n=0,out=.4),2+i),120,6000),0,.7),(inst(FLUTE,[79-i,76-i],.18,.3,roll=.20),.05,.18)) for i in range(2)],-22,1.3)
put('t_paper',[mix((pap(i,0,.5),0,.8),(dec(inst(CLAR,[67+i*2],.08,.2),.1),.0,.2)) for i in range(4)],-20,.55)
put('t_golf',[mix((dec(inst(WOOD,[76],.03,.2),.06),0,.6),(dec(inst(WOOD,[76],.03,.2),.06),.24,.6),(dec(inst(WOOD,[81],.03,.2),.06),.48,.7),(air(.5,300,900),.2,.22)) for _ in range(2)],-21,.8)
put('t_talk',[mix((inst(SAX,[62+a,65+a,64+a][:2],.09,.12,roll=.13),0,.55),(pop(4+a,i),0,.4),(pop(7+a,i),.13,.35)) for i,a in enumerate((0,2,-2))],-21,.6)
put('t_stand',[mix((p(c((371023,117289)[i],.5,n=0),-4),0,.55),(inst(FAG,[43,46,49],.07,.2,roll=.12),0,.6)) for i in range(2)],-20,.7)
put('t_sneeze',[mix((flt(p(c(j,.7,n=0,out=.2),s),150),0,.9),(inst(STR,[64+i,65+i],.5,.2)*np.linspace(.1,1,len(inst(STR,[64+i,65+i],.5,.2))),.05,.25)) for i,(j,s) in enumerate(((272031,-2),(412537,-3),(344407,-1)))],-18.5,.9)
put('t_money',[mix((tink(k,3),k*.09,.5),(pap(k,4,.3),k*.09,.3),d=.7) for k in range(3)],-20,.7)
put('t_order',[mix((inst(TPT,[67,67,72],.07,.3,roll=.11),0,.8),(perc(38,.05,.2),0,.2),(perc(38,.05,.2),.11,.2))],-19,.8)
put('t_float',[mix((inst(FLUTE,[74,79,81],.3,.5,roll=.16),0,.5),(flt(c(399234,1.4,n=0,out=.6),900),0,.35))],-21,1.3)
put('t_zerog',[mix((tone(300,900,.9,(1,.3,.1),.05,6)*han(.9,.5),0,.5),(tone(302,905,.9,(1,.2),.05,5)*han(.9,.5),.05,.3),(flt(p(c(119015,.9,at=.1),0),200),0,.35))],-20,1.)
put('t_create',[mix((inst(CHOIR,[60,67,72],.9,.8),0,.6),(rev(perc(49,.2,1.)),0,.25),(inst(HARP,[84,88,91,96],.1,1.,roll=.08),.3,.35))],-19,1.7)
# the deeds themselves
put('x_roll',[mix((belly(1+i,i,.3),0,.6),(flt(pap(i+2,-7,.6),90,2500),0,.4),(belly(-1+i,i+1,.4),.30,.8),(p(c((371023,117289)[i%2],.3,n=0),-6),.18,.20)) for i in range(3)],-18,.8)
put('x_paper',[mix((pap(i,-1,.7),0,1.),(p(c(244976+2*(i%2),.35),-1),.02,.7),(p(c((382654,389170)[i%2],.5,n=0),-1),.05,.45),(blade(.25,500,2000),0,.3)) for i in range(4)],-16.5,.8)
put('x_golf',[mix((blade(.30,500,4200),0,1.),(p(c((402238,389458)[i%2],.35,n=0),0),0,.6)) for i in range(3)],-18,.4)
put('x_talk',[mix((flt(p(c(260121,1.2,at=1.+i*2.3,out=.5),1),200,5000),0,.35),(pop(2+i,i),0,.5),(pop(6+i,i+1),.12,.4),(inst(SAX,[60+i,64+i,62+i],.08,.15,roll=.11),0,.4)) for i in range(4)],-20,1.)
put('x_stand',[mix((boing(0+i*2,.55),0,.55),(blade(.28,250,2600),0,.7),(belly(0,i,.3),0,.7),(p(c((188204,151892)[i%2],.35,n=0),-3),0,.45),(inst(BRASS,[48+i,55+i,60+i],.10,.25),0,.45)) for i in range(3)],-15.5,.8)
put('x_sneeze',[mix((snz(i,(-2,-3,-1,-4,-3,-2)[i]),0,1.),(blade(.5,3000,300),.05,.35)) for i in range(6)],-13.5,1.1)
put('blast',[mix((flt(noise(.7,80,6000)*ex(.7,.14),80,6000),0,.7),(low(-5+i,.6),0,1.),(sweep(noise(.8,150,9000),2500,200)*ex(.8,.25),0,.6),(p(c((280205,389170)[i%2],.5,n=0),-3),.08,.35)) for i in range(3)],-15.5,.9)
put('x_money',[mix((p(c((108278,209578)[i%2],1.1,n=0,out=.5),0),0,.55),*[(pap(k,3,.3),.05+k*.10,.4) for k in range(8)],*[(tink(k,2),.1+k*.13,.25) for k in range(6)],(flt(noise(1.2,300,3500)*han(1.2,.6),300,3500),0,.25)) for i in range(2)],-16.5,1.6)
put('x_order',[mix((inst(BRASS,[60,64,67,72],.55,.7),.0,.8),(inst(TPT,[72,76,79],.55,.6),0,.4),(inst(TIM,[36],.1,1.),0,.8),(perc(49,.2,1.6),0,.25),(belly(-4,1,.5),.30,.5))],-14.5,1.7)
put('x_float',[mix((flt(c(399234,2.2,n=0,out=1.),700),0,.4),(inst(CHOIR,[67,72,76],1.6,1.),0,.4),(inst(FLUTE,[79,84,86,91],.4,.8,roll=.24),.1,.4),(sweep(noise(1.8,300,8000),500,3000)*han(1.8,.8),0,.25))],-18,2.5)
put('x_zerog',[mix((flt(p(c(119009,2.4,at=.3,out=1.2),0),150),0,.5),(tone(110,55,2.2,(1,.5,.3,.2),.04,4)*ex(2.2,1.1),0,.6),(tone(500,1500,1.4,(1,.3),.06,7)*han(1.4,.6),0,.35),(low(-8,1.),0,.7))],-15,2.6)
put('x_create',[mix((inst(CHOIR,[48,60,64,67,72,76],1.5,1.4),0,.7),(inst(ORGAN,[36,48,55,60,64],1.4,1.),0,.4),(p(c(375530,2.6,n=0,out=1.6),-3),0,.4),(inst(HARP,[72,76,79,84,88,91,96],.1,1.4,roll=.05),0,.5),(perc(49,.2,1.8),0,.25))],-13.5,3.)
put('shot',[mix((p(c(173941,.2,n=i),8),0,.7),(noise(.05,1500,12000)*ex(.05,.007),0,.6),(dec(inst(WOOD,[74+i],.02,.2),.05),0,.6),(tone(700,1900,.5,(1,.2))*han(.5,.5),.05,.18),(low(2,.2),0,.6)) for i in range(3)],-14.5,.6)
put('whiff',[mix((p(c(j,.4,n=0),0),0,.7),(blade(.35,1500,500),0,.6),(inst(FAG,[50,45],.10,.2,roll=.13),.12,.35)) for j in (402238,402204)],-20,.6)
put('pat',[mix((skinhit(i,-3),0,.9),(belly(6,i,.2),0,.7),(skinhit(i+2,-1),.17,1.),(belly(7,i+1,.2),.17,.8),(dec(inst(MAR,[67+i*2],.03,.3),.12),.17,.4)) for i in range(4)],-14,.5)
put('charge',[mix((inst(VIB,[72,79,84],.05,.8,roll=.06),0,.7),(pop(5),0,.3))],-19,1.)
put('coin',[mix((tink(i,3),0,.8),(dec(inst(GLK,96+(i%3)*2,.02,.3),.07),0,.3)) for i in range(5)],-22,.3)
put('merge',[mix((pop(0,i),0,.9),(belly(6,i,.2),0,.55),(inst(MAR,[60,67],.04,.5),0,.6),(inst(CLAR,[72],.05,.12),.02,.18),(dec(p(c((166963,166971,166975)[i%3],.2),3),.08),0,.3),(tone(260,560,.14,(1,.4,.2))*han(.14,.4),0,.35)) for i in range(5)],-15.5,.6)
put('big',[mix((inst(BRASS,[48+a,55+a,60+a],.22,.4),0,.7),(inst(TIM,[36+a],.1,.7),0,.8),(low(-4,.6),0,.8),(perc(49,.1,1.),0,.15)) for a in (0,2)],-15.5,1.)
put('chime',[mix((inst(VIB,[72],.10,.8),0,.8),(inst(GLK,[84],.05,.6),0,.3),(inst(MAR,[72],.03,.4),0,.5))],-17,1.)
put('chainup',[mix((inst(XYL,[72,76,79,84],.03,.4,roll=.05),0,.6),(inst(BRASS,[60,64,67,72],.25,.4),.20,.7),(perc(49,.1,1.),.20,.2),(inst(TIM,[48],.1,.5),.20,.6))],-15,1.1)
put('route',[mix((inst(HARP,[67+a,71+a,74+a,79+a],.05,1.,roll=.045),0,.7),(inst(VIB,[86+a],.1,1.),.16,.4),(flt(c(399233,.9,n=0,out=.5),1500),.0,.18)) for a in (0,2,-2)],-17,1.3)
put('iro',[mix((flt(c(399234,1.8,n=0,out=.9),700),0,.5),(inst(CEL,[72,76,79,83,86,91],.05,1.4,roll=.06),0,.7),(inst(CHOIR,[72,76,79],.8,.8),0,.25))],-17,2.2)
put('newtop',[mix((inst(BRASS,[60,64,67],.12,.1),0,.7),(inst(BRASS,[60,64,67],.12,.1),.16,.7),(inst(BRASS,[65,69,72,77],.6,.6),.32,.9),(inst(TIM,[41],.1,.8),.32,.8),(perc(49,.2,1.5),.32,.25),(inst(GLK,[89,93,96],.05,1.2,roll=.05),.34,.35))],-14.5,1.8)
put('hello',[mix((p(c(375533,3.,n=0,out=2.),-2),0,.6),(inst(SHAKU,[74],.7,.6),.12,.35),(inst(KOTO,[62,67,69,74,79,81,86],.05,1.4,roll=.06),.1,.6),(tk[0],0,.9),(tk[1],.18,.6),(low(-6,.9),0,.8),(inst(CHOIR,[55,62,67],1.6,1.),.1,.3))],-13.5,3.)
put('legend',[mix((tk[0],0,1.),(low(-7,1.),0,1.),(inst(BRASS,[55,62,67,71,74],.9,.8),0,.8),(inst(CHOIR,[55,62,67,71,74,79],1.4,1.2),0,.5),(perc(49,.2,2.),0,.35),(inst(HARP,[67,71,74,79,83,86,91],.1,1.5,roll=.05),.1,.5),(flt(c(371602,1.8,at=.5,out=1.),400),.2,.2))],-12.5,2.8)
put('power',[mix((inst(VIB,[67,74,79,86],.1,1.4,roll=.07),0,.6),(sweep(noise(.9,200,9000),400,4000)*han(.9,.6),0,.4),(inst(STR,[55,62,67],.8,.8),0,.35))],-18,1.8)
put('bye',[mix((inst(CLAR,[72,67,64],.12,.3,roll=.15),0,.6),(blade(.5,2500,400),.1,.35),(pop(-3),.45,.4))],-19,1.)
put('sweep',[mix((pop(3+i*2,i),0,.8),(dec(inst(XYL,[79+i*2],.02,.2),.07),0,.5)) for i in range(4)],-20,.3)
put('bang',[mix((boomx(0,-3,2.8),0,1.),(low(-10,1.6),0,1.),(low(-7,1.2),.12,.8),(inst(ORGAN,[36,43,48,55,60,64,67],2.4,1.6),.05,.5),(inst(CHOIR,[60,64,67,72,76,79],2.4,1.8),.05,.6),(perc(49,.2,2.5),0,.5),(perc(49,.2,2.5),.3,.3),(p(c(375531,4.,n=0,out=2.6),-4),0,.6),(inst(TUB,[60],.3,3.),.0,.4),(inst(TUB,[67],.3,3.),.5,.4))],-10.5,5.)
put('warn',[mix((bell(76,.9),0,.6),(bell(72,.9),.28,.6),(bell(74,.9),.56,.6),(bell(67,1.6),.84,.7),(inst(CEL,[88,84,86,79],.1,.8,roll=.28),0,.3))],-18.5,2.6)
put('h_train',[mix((flt(c(141274,3.6,at=3.,out=1.4),60,6000),0,.7),(flt(p(c(141273,1.2,n=0,out=.5),0),200),0,.4),*[(p(c(146977,.2,n=0),-3),.3+k*.62+q,.5) for k in range(5) for q in(0,.13)])],-15,3.8)
put('h_lunch',[mix((bell(79,1.2),0,.5),(bell(76,1.2),.3,.5),(bell(72,1.8),.6,.5),(p(c(389432,.4,n=0),0),1.,.4),(p(c(394911,.8,n=0),0),1.1,.3))],-17.5,2.2)
put('h_taiso',[song(tn(0,'c4+e4+g4/.5 c5/.5 g4/.5 c5/.5 e4+g4+c5/.5 e5/.5 g4+b4+g5/1',132,.8,115,.8,.4),tn(32,'c2/1 g2/1 c2/1 g2/1',132,.6,115,.6,.2),[(perc(36,.1,.2),k*.4545,.5) for k in range(4)],d=2.2)],-15.5)
put('h_bonus',[mix((p(c(209578,1.4,n=0,out=.6),0),0,.6),*[(tink(k,2+k%3),.2+k*.055,.4) for k in range(18)],(inst(BRASS,[60,64,67,72],.4,.5),.25,.6),(inst(GLK,[84,88,91,96],.05,1.,roll=.07),.3,.4))],-15.5,1.9)
put('h_trip',[mix((flt(p(c(377496,1.2,n=0,out=.4),2),150,5000),0,.45),(tone(300,1100,1.6,(1,.3),.05,6)*han(1.6,.5),.2,.3),(inst(FLUTE,[72,76,79,84,88],.2,.8,roll=.15),.3,.5),(flt(c(399234,1.8,n=0,out=.8),800),.3,.3))],-17,2.4)
put('h_meet',[mix(*[(pap(k,5,.2),k*.16,.6) for k in range(5)],(flt(c(260122,2.2,at=2.,out=1.),200,5000),0,.4),(inst(SAX,[60,64,67,69],.12,.3,roll=.15),.05,.4),(inst(PIZZ,[48,55,60],.05,.4,roll=.16),0,.5))],-17,2.3)
put('alert',[mix((inst(BRASS,[52,58],.14,.2),0,.7),(inst(BRASS,[52,58],.14,.2),.22,.7),(inst(XYL,[76,82],.04,.3),0,.5),(inst(XYL,[76,82],.04,.3),.22,.5),(low(0,.3),0,.6))],-15.5,.7)
put('tick',[mix((dec(inst(WOOD,[72],.03,.2),.05),0,.9),(low(2,.14),0,.7),(dec(inst(XYL,[64],.02,.2),.05),0,.3))],-17.5,.25)
put('over',[mix((p(c(177959,1.,n=0,out=.6),-4),.05,.25),(blade(.8,2600,200),0,.6),*[(belly(4-k,k,.35),.30+k*.17,.9) for k in range(7)],(inst(TROM,[58,57,56,55],.24,.4,roll=.28),.55,.75),(low(-8,1.),0,.8),(boing(-6,.8),1.75,.35))],-12.5,2.7)
L={}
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
