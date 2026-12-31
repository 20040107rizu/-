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
put('ui',[mix((dec(tink(i,2),.05),0,.30),(p(c(420735,.08,n=i),3),0,.7),(flt(p(c(273870,.2),i),600),.003,.15)) for i in range(4)],-24,.18)
put('pick',[mix((dec(inst(GLK,84+i*2,.03,.3),.09),0,.4),(p(c(420735,.08,n=i),4),0,.6)) for i in range(3)],-23,.25)
put('page',[mix((flt(c(426815,.4,at=.3+i*.8,out=.2),400),0,.8),(p(c(244978 if i%2 else 244976,.3),5),.02,.35)) for i in range(4)],-21,.5)
put('no',[mix((p(c(420735,.2,n=0),-7),0,.9),(dec(inst(PIZZ,[41,42],.05,.3),.12),.0,.6)),mix((p(c(420735,.2,n=1),-8),0,.9),(dec(inst(PIZZ,[40,41],.05,.3),.12),.0,.6))],-19,.4)
put('go',[mix((glide(wing(.8,430,.01),[-6,0,7,12])*np.hanning(int(.8*SR))[:len(glide(wing(.8,430,.01),[-6,0,7,12]))] if 0 else shp(glide(wing(.9,430,.008),[-7,0,6,9]),han(.62,.6)),0,.5),(tk[0],0,.7),(low(-3,.5),0,.8),(inst(STR,[50,57,62],.35,.5),.02,.35),(blade(.5,500,3500),.0,.4))],-15,1.1)
put('card',[mix((p(c(244978 if i%2 else 244976,.3),2),0,.8),(air(.18,900,2600),0,.4),(p(c(406270+i,.12),2),.03,.35)) for i in range(4)],-20,.4)
put('evolve',[mix((inst(HARP,[a,a+7,a+12,a+15,a+19,a+24],.2,1.2,roll=.05),0,.45),(inst(CHOIR,[a-12,a,a+3,a+7],.9,.9),.05,.5),(low(-5,.7),0,.9),(inst(TIMP,[38],.3,.9),0,.5),(shp(glide(wing(1.2,a*7.,.006),[0,3,7,12]),han(.9,.7)),.05,.22)) for a in (62,64)],-15,2.3)
put('gene',[mix((inst(CEL,[74+a,81+a],.1,1.1,roll=.06),0,.6),(inst(HARP,[62+a,69+a],.1,.9),0,.5),(p(c(389693,.3,n=a),2),.0,.35),(low(0,.3),0,.4)) for a in (0,2)],-17,1.3)
put('unlock',[mix((inst(HARP,[62,65,69,74,77,81],.2,1.2,roll=.05),0,.6),(inst(STR,[50,62,65,69],1.,.7),.2,.5),(inst(GLK,[86,93],.2,1.5),.30,.35),(perc(49,.2,1.6),.25,.16))],-15.5,2.6)
put('ach',[mix((inst(GLK,[86],.05,1.),0,.4),(inst(CEL,[81,86],.1,1.),.10,.5),(inst(HARP,[74,77,81],.1,.8,roll=.04),0,.4))],-18,1.3)
put('record',[song(tn(BRASS,'d4+a4+d5/.5 d4+a4+d5/.25 f4+c5+f5/.25 a4+d5+a5/2',96,.8,120,.95,.9),tn(STR,'d3/1 d3+a3+f4/2',96,.5,110,.95,.9),[(inst(TIMP,[38],.2,.9),t,.7) for t in (0,.31,.47,.62)],[(perc(49,.2,2.),.62,.35),(inst(GLK,[86,89,93,98],.2,1.6,roll=.06),.66,.35),(low(-4,.8),.62,.9)])],-13,3.4)
# ---- the night comes down
bowl=lambda s,d=4.: p(c(389523,d*2**(s/12),at=0.,out=2.2),s)
put('night',[mix((bowl(-5+a),0,.8),(inst(STR,[38+a,45+a],1.6,1.6),.1,.45),(low(-8,1.),0,.8),(inst(HARP,[62+a,69+a,74+a],.2,1.6,roll=.18),.5,.30)) for a in (0,3)],-15.5,3.8)
put('boss',[mix((p(c(365035,3.6,n=0,out=2.2),-5),0,.8),(inst(TUB,[38],.4,2.6),0,.4),(inst(BRASS,[38,44,50],1.6,.9),.25,.7),(inst(STR,[26,38,44],2.,1.),.2,.6),(low(-7,1.1),0,1.),(tk[0],.0,.8),(tk[1],1.2,.55),(tk[0],1.42,.8))],-12.5,3.9)
put('lvl',[mix((dec(inst(STR,[69,70],.25,.3),.3),0,.6),(dec(inst(PIZZ,[57,58],.05,.4),.2),0,.7),(low(2,.2),0,.4))],-18,.6)
put('rare',[mix((inst(CEL,[86,93,98,101],.1,1.8,roll=.11),0,.5),(inst(CHOIR,[62,69,74],1.6,1.),0,.5),(rev(perc(49,.2,1.)),0,.2),(bowl(2,3.),.35,.45))],-15,3.2)
put('quota',[mix((inst(TUB,[62],.3,2.4),0,.5),(inst(TUB,[69],.3,2.4),.28,.5),(inst(STR,[50,57,62,66],1.2,.9),.28,.5),(inst(HARP,[74,78,81,86],.1,1.4,roll=.06),.30,.4),(low(-3,.6),.28,.6))],-14.5,3.)
# ---- her
put('land',[mix((flt(skinhit(5,7+i),900),0,.4),*[(dec(p(c(420735,.04,n=k),9+k),.02),.012*k+R.uniform(0,.01),.25) for k in range(6)],(low(9,.08),0,.3)) for i in range(4)],-25,.2)
put('stab',[mix((tone(900+90*i,2600,.07,(1,.5,.3)),0,.35),(flt(p(c(j,.2,n=i%2),4),200,6000),.03,.7),(dec(inst(PIZZ,[81+i],.03,.2),.05),0,.35)) for i,j in enumerate((166963,394558,166971,420552))],-20,.28)
put('zip',[mix((shp(glide(wing(.6,470,.01),[-4,8,12,6]),han(.34,.45)),0,.8),(blade(.3,900,3800),0,.6),(p(c(402203 if i%2 else 402209,.25,n=0),5),0,.35)) for i in range(4)],-18,.42)
put('whiff',[mix((p(c(j,.4,n=0),0),0,.7),(blade(.35,1500,500),0,.7)) for j in (402238,402204,402203,395264)],-19,.5)
put('dodge',[mix((blade(.5,3600,260),0,.8),(bowl(12+a,1.8),.02,.30),(inst(STR,[74+a,81+a],.2,.8),.03,.25),(low(-4,.6),0,.9),(shp(glide(wing(.8,520,.01),[0,12,10,3]),han(.5,.5)),.03,.4),(rev(perc(49,.1,.4)),0,.14)) for a in (0,3,5)],-13.5,1.8)
put('hurt',[mix((skinhit(i,-4),0,.9),(low(-4,.6),0,1.),(p(c(400653,.3,n=0),8),.0,.5),(inst(STR,[41,42,47],.35,.6),.02,.5),(shp(glide(wing(.9,560,.03),[4,-3,-9,-14]),np.linspace(1,0,int(.8*SR))),.06,.45)) for i in (0,1)],-12.5,1.4)
put('shield',[mix((bowl(7,2.6),0,.6),(inst(CHOIR,[74,81],.6,1.2),0,.5),(inst(CEL,[93,98,105],.1,1.2,roll=.05),.03,.35),(blade(.5,600,4200),0,.4))],-15,2.6)
put('full',[mix((inst(TUBA,[38],.22,.2),0,.6),(flt(p(c(390800,.4,at=1.),-6),80,2500),.02,.5),(low(-2,.4),0,.8),(inst(PIZZ,[50,53],.05,.4),.0,.5),(p(c(324529,.2,n=0),-6),.16,.4))],-16,.7)
put('stuffy',[mix((flt(noise(.9,200,1800)*han(.9,.7),200,1800),0,.4),(p(c(245194,.4,n=0),-3),.0,.6),(inst(CLAR,[50,51],.4,.3),.05,.3))],-20,1.)
put('stun',[mix((bowl(-1,1.8),0,.6),(tone(180,120,.8,(1,.6,.5,.4),.12,30)*han(.8,.4),0,.4),(low(-3,.4),0,.6))],-16,1.8)
put('bank',[mix((p(c(389693,.5,n=i),-3+i),0,.8),(p(c(433887,.4,n=i),0),.09,.5),(inst(MAR,[62+a,69+a],.1,.7),0,.5),(inst(HARP,[74+a,78+a,81+a],.1,1.,roll=.05),.04,.35),(low(2,.25),0,.4)) for i,a in enumerate((0,2,5))],-15.5,1.4)
put('egg',[mix((p(c(389693,.16,n=i),7+i),0,.7),(dec(inst(MAR,86+k,.03,.3),.10),0,.45)) for i,k in enumerate((0,3,5,7))],-21,.3)
# ---- him
IN=[(419783,2.0),(419783,6.3),(429915,1.0),(432996,1.)]
put('snoreIn',[mix((flt(p(c(i,1.7,at=a,out=.4),-2),50,5000),0,1.),(flt(flat(p(c(i,1.7,at=a,out=.4),-12),.3),30,200),0,.35)) for i,a in IN],-20,1.7)
put('snoreOut',[mix((sweep(noise(1.4,300,5000),1300-i*150,700)*han(1.4,.8),0,.6),(flt(noise(1.4,40,260),40,260)*han(1.4,.8),0,.45),(tone(1050+i*90,820+i*50,1.2,(1,.1),.012,11)*han(1.2,1.),.08,.10)) for i in range(4)],-27,1.4)
put('snort',[mix((flt(p(c(j,.7,n=k,out=.2),-5),50,5500),0,.9),(low(-3,.3),0,.7),(inst(PIZZ,[47,53],.05,.3),0,.35)) for j,k in ((397236,0),(397236,1),(419783,0))],-15,.8)
put('stir',[mix((flt(c(426815,.6,at=.5+i,out=.3),150,3000),0,.4),(p(c(245194+i*5,.5,n=0),-5),0,.8),(low(-5,.5),0,.4)) for i in (0,1)],-20,.8)
put('swing',[mix((blade(1.,240,1300)*1.,0,.9),(p(c(j,.5,n=0),-9),.15,.5),(p(c(245194+5*(i%2),.5,n=0),-4),0,.45)) for i,j in enumerate((402203,402209,395264,395342))],-17.5,1.1)
put('fall',[mix((sweep(noise(.42,120,12000),2600,300)*swell(.42,1.1),0,.8),(tone(420,120,.4,(1,.4,.2))*swell(.4,1.4),0,.25),(low(-6,.4),.1,.3)) for _ in range(3)],-17.5,.45)
put('slap',[mix((skinhit(i,-5),0,1.),(skinhit(i+2,-2),.004,.5),(low(-4+i%3,.5),0,1.),(p(c(405705,.5),-4),.0,.6),(noise(.10,800,9000)*ex(.10,.016),0,.35),(p(c(369075,.8,n=0,out=.4) if 0 else c(405705,.5),-9),.03,.5)) for i in range(6)],-11.5,.9)
put('clap',[mix((skinhit(i,-6),0,1.),(skinhit(i+1,-3),.008,.8),(low(-2,.35),0,.8),(noise(.08,1200,10000)*ex(.08,.012),0,.4)) for i in range(4)],-11.5,.7)
put('thud',[mix((low(-6+i,.7),0,1.),(p(c(405705,.5),-8+i),0,.8),(p(c(245194,.4,n=0),-7),.02,.5)) for i in range(4)],-14,.9)
put('steel',[mix((p(c(414848,.8,n=0),-7+i),0,.7),(p(c(434339,.9,n=i),-9+i),0,.6),(low(-5,.6),0,1.),(p(c(405705,.5),-6),0,.5)) for i in range(3)],-11.5,1.2)
put('rocketHit',[mix((boomx(k,1,1.6),0,.9),(p(c(414848,.8,n=0),-10),0,.6),(low(-7,.8),0,1.),(flt(noise(.9,200,4000)*ex(.9,.25),200,4000),.02,.35)) for k in (0,2)],-10.5,1.8)
put('chopUp',[mix((wood(60),0,.6),(wood(64),.09,.5),(blade(.7,300,1500),.05,.8),(inst(SHAM,[50],.1,.5),0,.35)) for _ in range(2)],-18,.9)
put('chop',[mix((wood(76+i*2),0,1.),(p(c(406270+i,.2),4),0,.8),(noise(.05,2000,12000)*ex(.05,.008),0,.4),(inst(SHAM,[62+i],.05,.9),.004,.5),(low(1,.3),0,.7)) for i in range(3)],-12,1.)
put('racket',[mix((p(c(341612,.5,at=.3+i*.3),3),0,.6),(noise(.16,1500,12000)*ex(.16,.03),0,.7),(p(c(396240,.5,n=i),5),0,.6),(blade(.3,1800,500),0,.4),(low(2,.25),0,.6)) for i in range(3)],-12.5,.7)
put('pechin',[mix((skinhit(i,3),0,1.),(skinhit(i+1,6),.003,.5),(noise(.05,1500,12000)*ex(.05,.008),0,.4),(low(0,.3),0,.6),(bowl(0,3.2),.10,.16)) for i in (0,3)],-10.5,3.)
put('roll',[mix((flt(c(426815,1.3,at=.4,out=.5),90,3000),0,.6),(p(c(245194,.7,n=0),-9),0,.9),(p(c(245199,.7,n=0),-8),.35,.7),(low(-8,1.),.45,1.),(p(c(405705,.6),-9),.45,.8),(flt(noise(1.2,60,700)*han(1.2,.8),60,700),0,.5)) for _ in range(2)],-13,1.7)
put('kick',[mix((blade(.4,300,1500),0,.7),(p(c(245194+5*i,.5,n=0),-6),.08,.8),(low(-3,.4),.16,.9)) for i in range(2)],-15.5,.8)
put('twitch',[mix((p(c(245194+5*(i%2),.25,n=0),-1),0,.8),(dec(inst(PIZZ,[59+i],.04,.2),.07),0,.3)) for i in range(3)],-21,.3)
put('cloth',[mix((flt(c(426815,.5,at=.3+i*.7,out=.25),200,3000),0,.5),(p(c(245194+(0,5,6)[i],.4,n=0),-3),0,.7),(air(.35,500,1200),0,.25)) for i in range(3)],-20,.55)
put('sheet',[mix((p(c(245194+(0,5,6)[i],.7,n=0),-8),0,.8),(blade(.8,300,1100),0,.8),(flt(noise(.7,120,1600)*np.abs(np.sin(np.arange(int(.7*SR))/SR*46))*han(.7,.6),120,1600),.05,.5),(low(-6,.5),.1,.6)) for i in range(2)],-14.5,1.)
put('wake',[mix((perc(49,.2,1.8),.0,.25),(inst(BRASS,[38,44,50,56],.5,.7),0,.9),(inst(STR,[62,63,68,74],.7,.7),0,.7),(inst(TIMP,[38],.2,.9),0,.8),(low(-6,.9),0,1.),(tk[0],0,.7),(tk[1],.22,.6),(tk[0],.44,.7))],-11.5,2.)
put('down',[mix((inst(STR,[50,57],.6,.9),0,.5),(p(c(405705,.6),-9),.05,.8),(low(-7,.7),.05,.8),(sweep(noise(1.,200,3000),900,300)*han(1.,.8),.2,.35))],-17,1.6)
put('heart',[mix((low(-3+i,.16),0,1.),(low(-5+i,.2),.17,.75),(dec(p(c(332661,.12,n=0),6),.04),0,.35),(dec(p(c(332661,.12,n=0),4),.04),.17,.25)) for i in range(2)],-18,.5)
# ---- what they are each famous for
put('phone',[mix((flt(p(c(j,1.3,at=a,out=.2),-2),70,6000),0,.9),(wood(57),0,.25),(wood(57),.6,.25)) for j,a in ((426615,.2),(369720,.7))],-17.5,1.4)
put('gust',[mix((flt(p(c(419783,1.7,at=2.,out=.4),-7),30,3000),0,.7),(sweep(noise(3.4,80,5000),260,1100)*han(3.4,.5),0,.9),(flt(noise(3.4,40,300),40,300)*han(3.4,.5),0,.6),(low(-8,1.),0,.7))],-14.5,3.5)
put('moku',[room(mix((wood(62),0,1.),(low(0,.2),0,.4),(p(c(126481,.25,n=0),-9),0,.5)),.5,.25)],-15,.7)
put('katsu',[mix((p(c(365035,4.,n=0,out=2.6),-8),0,.9),(p(c(271626,2.,n=0,out=1.4),-6),0,.3),(low(-8,1.2),0,1.),(sweep(noise(1.,60,6000),2400,140)*ex(1.,.3),0,.7),(inst(BRASS,[26,38,45],.6,.8),0,.5),(tk[0],0,.8))],-10.5,3.8)
put('still',[mix((bowl(-8,4.),0,.8),(inst(SHAKU,[62],1.1,.6),.4,.30),(rev(perc(49,.2,.8)),0,.12))],-17,3.6)
put('spray',[mix((flt(p(c(164685,.8,n=0),0),500),0,.8),(flat(flt(c(344664,.9,at=0.),400),.4),.0,.5),(noise(1.3,2200,12000)*np.minimum(1,ex(1.3,.7)),.02,.45),(p(c(434143,.08),4),0,.4)) for _ in range(2)],-15.5,1.4)
put('zapOn',[mix((p(c(420735,.1,n=0),-2),0,.8),(shp(flat(flt(p(steady(341612,1.4,100),-5),90,5000),.6),swell(1.3,.5)),.05,.7),(tone(60,120,1.2,(1,.8,.7,.6,.5)),.05,.35))],-18,1.5)
put('scan',[mix((tone(420,640,.35,(1,.4,.3)),0,.22),(tone(640,960,.4,(1,.4,.3)),.18,.22),(bz(388558,300,None,-3,.9),0,.7),(p(c(420735,.1,n=1),-3),0,.5),(low(-2,.4),0,.5))],-16.5,1.)
put('locked',[mix(*[(flt(inst(80,[81,86],.05,.03),500,7000),k*.10,.6) for k in range(4)],(flt(inst(80,[86,93],.22,.05),500,7000),.40,.7),(low(-2,.3),.4,.5))],-15.5,.8)
put('rocket',[mix((flt(p(c(404436,1.4,at=5.6,out=.6),-9),60),.0,.4),(shp(flat(flt(p(steady(387924,2.2,40),-3),35,5000),.4),np.linspace(1,.35,int(2.*SR))),0,.9),(p(c(414848,.6,n=0),-5),0,.7),(low(-6,.8),0,.8),(noise(1.8,300,7000)*np.linspace(1,0,int(1.8*SR))**1.5,0,.3))],-13.5,2.)
put('jetFall',[mix((sweep(noise(.5,120,12000),3200,300)*swell(.5,1.),0,.8),(tone(900,160,.5,(1,.5,.3))*swell(.5,1.2),0,.3),(low(-6,.5),.1,.5))],-15.5,.6)
put('meow',[mew(0,-4,.8),mew(2,-3,.8),mew(3,-5,.9),mix((flt(p(c(389708,1.1,at=1.3,out=.4),-3),150),0,.9),(low(-4,.4),0,.3))],-15.5,1.2)
put('lights',[mix((p(c(420735,.2,n=0),-5),0,1.),(tone(120,38,.9,(1,.7,.5,.4)),0,.5),(low(-5,.6),.02,.7))],-16,1.1)
# ---- morning
put('rooster',[flt(c(268018,2.6,at=.6,out=.8),250,7000),flt(c(391313,1.6,at=0.,out=.6),250,7000)],-22,2.6)
put('birds',[mix((flt(c(398736,3.6,at=4.,out=1.6),900,12000),0,.7),(flt(c(414710,3.,at=.5,out=1.4),900,12000),.4,.5)),mix((flt(c(398736,3.6,at=14.,out=1.6),900,12000),0,.7),(flt(c(414710,3.,at=3.,out=1.4),900,12000),.6,.5))],-21,4.)
put('dawn',[mix((inst(STR,[50,57,62,66,69],1.8,1.4),0,.6),(inst(HARP,[62,66,69,74,78,81,86],.2,1.8,roll=.09),.1,.5),(inst(48,[74,78],1.6,1.2),.4,.25),(low(-6,.9),0,.5),(bowl(2,3.2),.0,.3))],-14.5,3.6)
# ---- the things that never stop
L={}
def drone(d,f,h): n=int(d*SR); t=np.arange(n)/SR; return norm(sum(a*np.sin(2*np.pi*f*(i+1)*t) for i,a in enumerate(h)))
def lp(x,lv): return (loop(x,.3),lv)
L['wing']=lp(norm(mix((wing(4.3,392,.010),0,.85),(BUG(4.3,1),0,.55),(flt(noise(4.3,3000,9000),3000,9000)*wobble(4.3,.2,20),0,.05))),-19)
L['suckL']=lp(norm(mix(*[(flt(p(c((394558,166963,166971,420552,166975)[k%5],.22,n=k%2),2+(k*3)%5),150,5000),k*.21+R.uniform(0,.02),.55+.15*np.sin(k)) for k in range(18)],*[(low(4,.12),k*.42,.5) for k in range(9)],(flt(noise(3.9,250,900),250,900)*np.abs(np.sin(np.pi*np.arange(int(3.9*SR))/SR/.42)),0,.14),d=3.9)),-20)
L['fan']=lp(norm(mix((flat(flt(p(steady(398820,5.,50),-1),45,6000),.5),0,.9),(flt(noise(4.4,120,2500),120,2500)*wobble(4.4,.15,9),0,.25))),-18)
L['night']=lp(norm(mix((flat(flt(steady(248103,5.,1000),700,8000),.4),0,.55),(flt(steady(428679,5.,1000),1500,9000),0,.30),(flt(noise(5.,60,500),60,500),0,.25))),-23)
L['zapL']=lp(norm(mix((flat(flt(p(steady(341612,3.4,100),-5),90,6000),.6),0,.7),(drone(3.,100,(1,.7,.6,.4,.35,.3)),0,.35),(drone(3.,100,(1,.7,.6,.4,.35,.3)),.0,.0))[:int(3.*SR)]),-20)
L['gasL']=lp(norm(mix((flt(noise(3.4,1500,10000),1500,10000)*wobble(3.4,.12,8),0,.6),(flt(noise(3.4,200,900),200,900),0,.4))),-22)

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
