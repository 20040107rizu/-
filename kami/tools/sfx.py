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
# ---- a god with a cold, a toy-sized world, and the weather between them
CEL,TUBA,CLAR,XYL,FLUTE,TROM,SAX,FAG,TIM=8,58,71,13,73,57,65,70,47
def pop(s,b=0): return mix((dec(p(c((389693,433887,371914)[b%3],.25,n=b),s),.12),0,.8),(dec(inst(MAR,int(72+s),.03,.4),.14),0,.5))
def snz(i,s=0,d=1.1): j=(254884,120793,121784,157297,142605,37814)[i%6]; return flt(p(c(j,d,n=0,out=.3),s),90)
def brick(i,s=0,d=.9): j=(398502,398508)[i%2]; return flt(p(c(j,d,n=i//2,out=d*.5),s),110)       # building bricks, really
def bump(i,s=0): return p(c((398507,398513,398509)[i%3],.5,n=0,out=.2),s)
def rub(i,s=0,d=1.6): return flt(p(c((132929,321143,51105,388329)[i%4],d,at=(.3,.05,1.2,.4)[i%4]+.25*(i//4),out=d*.6),s),50)     # masonry, concrete, a kitchen earthquake
def suckair(d,a,b): return rev(shp(sweep(noise(d,120,11000),b,a),ex(d,d*.45)))
def gale(d,s=0,lo=70): return flt(p(steady((344887,256862,420314)[0],d*2**(s/12)+.05,60),s),lo,7000)[:int(d*SR)]
def sub(f0,f1,d): return shp(tone(f0,f1,d,(1,.35,.12)),ex(d,d*.42))
put('ui',[mix((dec(tink(i,3),.05),0,.3),(pop(4+i,i),0,.5),(p(c(420735,.06,n=i),3),0,.5)) for i in range(4)],-23,.16)
put('go',[mix((inst(HARP,[62,66,69,74,78,81],.05,.8,roll=.035),0,.7),(air(.5,400,3200),.02,.35),(inst(GLK,[86,90],.04,.9),.18,.25))],-18,1.2)
put('no',[mix((p(c(420735,.2,n=i),-7),0,.9),(dec(inst(FAG,[41,42],.10,.2),.16),0,.6)) for i in range(2)],-19,.35)
put('no2',[mix((inst(TROM,[53,52,51],.13,.5,roll=.16),0,.8),(inst(FAG,[41],.2,.4),.32,.5),(low(-4,.5),0,.7))],-15.5,1.1)
put('tick',[mix((dec(inst(WOOD,[78+i],.02,.1),.03),0,.6),(p(c(420735,.04,n=i),7),0,.5)) for i in range(3)],-27,.06)
# the breath: three steps up, each fuller than the last
put('sniff',[mix((flt(p(c(j,.5,n=i,out=.15),s),200),0,1.),(suckair(.3,700,2200),0,.25)) for i,(j,s) in enumerate(((412537,-3),(272031,-2),(412537,-4)))],-20,.5)
for n,(d,a,b,g,ch) in enumerate(((.55,350,1500,.35,[50,57]),(.62,450,2200,.5,[52,59,62]),(.75,600,3400,.7,[54,61,64,69])),1):
    put(f'in{n}',[mix((suckair(d,a,b),0,g),(rev(shp(gale(d,-5+n*2),ex(d,d*.5))),0,.5),(inst(STR,ch,d*.8,.25)*np.linspace(.25,1,len(inst(STR,ch,d*.8,.25))),0,.30),(dec(tk[n-1],.12),0,.5),(flt(p(c((343878,344407,343878)[k],.5,n=0,out=.2),-6+n),150),.02,.45)) for k in range(3)],-20+n*1.3,.9)
put('peak',[mix((inst(GLK,[93],.04,.9),0,.5),(inst(VIB,[81,86],.05,.8,roll=.03),0,.5))],-19,.8)
put('stop',[mix((rev(perc(49,.2,1.)),0,.0),(sub(160,38,.5),0,.9),(flt(c(157432,1.2,n=0,out=.8),200,5000),0,.45),(inst(CEL,[86,93],.04,1.2,roll=.05),.02,.4),(p(c(420735,.05,n=0),2),0,.9))],-16,1.1)
# the sneeze: a real one, a cannon of air, cloth, and a hall full of brass for the good ones
put('sn1',[mix((snz((1,2,4)[i],(2,1,2)[i],.7),0,1.),(blade(.35,2600,600),.02,.5),(low(0,.25),0,.4)) for i in range(3)],-17,.8)
put('sn2',[mix((snz((0,3,2,1)[i],(-1,-2,-2,-3)[i],.9),0,1.),(blade(.6,3200,350),.0,.8),(low(-3,.5),0,.8),(flt(noise(.7,90,5000)*ex(.7,.16),90,5000),.01,.5)) for i in range(4)],-14,1.1)
put('sn3',[mix((snz((0,3,1,2)[i],(-4,-5,-5,-4)[i],1.2),0,1.),(blade(.9,3600,260),0,.9),(low(-6,.9),0,1.),(flt(noise(1.1,60,6000)*ex(1.1,.24),60,6000),.0,.7),(p(c((401609,435414)[i%2],1.4,n=0,out=.8),-3),.02,.6),(p(c(280205,.6,n=i),-3),.1,.35)) for i in range(4)],-11.5,1.7)
put('snP',[mix((snz((0,3)[i],-7,1.6),0,1.),(snz((3,0)[i],-2,1.3),.0,.5),(sub(95,24,1.9),0,1.),(low(-9,1.4),0,1.),(flt(noise(2.,40,8000)*ex(2.,.5),40,8000),0,.8),(boomx(i,-5,2.6),.03,.9),(p(c(242014,2.8,at=.4+i,out=2.),-2),.05,.6),(blade(1.6,5000,160),.0,.8),(inst(BRASS,[38,50,57,62,66,69],.9,1.2),.02,.45),(perc(49,.2,2.2),.02,.28),(inst(TIM,[38],.1,1.4),0,.7)) for i in range(2)],-8.5,3.4)
put('gust',[mix((gale(1.8,i*2-1)*ex(1.8,.7),0,.9),(sweep(noise(1.8,80,9000),2600,240)*ex(1.8,.55),0,.6),(p(c(280205,1.2,n=i,out=.6),-4),.12,.4)) for i in range(3)],-15,1.9)
put('back',[mix((flt(p(c(412537,.6,n=1,out=.2),-5),150),0,.8),(shp(tone(420,110,.6,(1,.4,.2),.06,9),ex(.6,.3)),.12,.6),(pop(-5),.58,.8),(inst(TUBA,[43,38],.12,.3,roll=.18),.55,.5)),mix((flt(p(c(412537,.6,n=3,out=.2),-6),150),0,.8),(shp(tone(380,95,.6,(1,.4,.2),.06,8),ex(.6,.3)),.12,.6),(pop(-6),.58,.8),(inst(TUBA,[42,37],.12,.3,roll=.18),.55,.5))],-16,1.2)
# the town
put('hit',[mix((bump(i,-3-(i%4)),0,.8),(p(c(W9[i%9],.35,n=0),-3-i%3),0,.6),(brick(i,-2,.4),.01,.45),(low(2+i%4,.16),0,.5)) for i in range(8)],-18,.45)
put('crush',[mix((brick(i,-3+(i%3),.9),0,.9),(rub(i,1+i%3,.9),0,.6),(p(c((144890,164472,257926,395423)[i%4],.5,n=0),-4),0,.6),(low(-2+i%3,.35),0,.8),(bump(i+1,-6),.05,.5),(brick(i+3,-6,.8),.18,.4)) for i in range(8)],-14.5,1.2)
put('crushL',[mix((rub(i,-3-(i%2),2.),0,.9),(brick(i,-7,1.3),.05,.7),(brick(i+1,-5,1.),.35,.5),(low(-7,1.),0,1.),(low(-5,.6),.22,.7),(p(c((177959,321143)[i%2],1.6,n=0,out=.9),-4),.04,.35),(flt(noise(1.6,60,900)*ex(1.6,.5),60,900),.03,.5)) for i in range(6)],-11.5,2.1)
put('thudS',[mix((bump(i,1+i%4),0,.7),(p(c(W9[(i+3)%9],.18,n=0),2),0,.5)) for i in range(8)],-22,.25)
put('thudL',[mix((bump(i,-8),0,.8),(low(-4+i,.35),0,1.),(brick(i,-4,.5),.02,.4)) for i in range(5)],-17,.55)
put('clack',[mix((p(c((398507,398513,398509)[i%3],.2,n=0),5+i),0,.7),(dec(inst(WOOD,[70+i*2],.02,.1),.04),0,.4)) for i in range(6)],-24,.14)
put('wood',[mix((p(c((144890,164472,400653,395423)[i%4],.5,n=i//4),-2),0,.9),(p(c(W9[i],.3,n=0),-5),.02,.6)) for i in range(6)],-17,.6)
put('glass',[mix((gl(i,.9,i%3),0,.7),(gl(i+2,.9,4),.06,.45),(tink(i,2),.12,.3)) for i in range(5)],-18,1.1)
put('creak',[flt(p(c((172407,394673,214885,398919)[i],1.0,n=0,out=.3),(-5,-7,-4,-6)[i]),110,4500) for i in range(4)],-22,1.)
put('leaf',[mix((flt(p(c((426815,426816,208689,211004)[i%4],.45,n=i//4),3),900),0,.8),(p(c(280205,.3,n=i),4),0,.35),(air(.2,900,3000),0,.25)) for i in range(6)],-23,.45)
put('whip',[mix((blade(.25,700+i*120,3600),0,.8),(p(c((395264,395265,395266,395342)[i%4],.3,n=0),1),0,.6)) for i in range(5)],-23,.3)
put('car',[mix((p(c((426021,346299,177959)[i%3],.6,n=i//3,out=.3),4),0,.55),(bump(i,-2),0,.7),(flt(p(c(164626,.32,at=.05,out=.1),3+i*2),300),.12,.22 if i%2 else 0.)) for i in range(5)],-19,.65)
put('moo',[flt(p(c(j,1.5,n=0,out=.4),s),90) for j,s in ((233127,1),(233133,2),(233134,0),(233130,3),(233129,2))],-16.5,1.5)
put('elephant',[mix((flt(p(c(j,1.3,n=k,out=.4),s),120,7000),0,1.),(low(-4,.4),0,.3)) for j,k,s in ((350419,0,-3),(350413,0,-2),(350415,1,-3))],-16,1.4)
put('roar',[mix((flt(p(c(j,1.7,n=0,out=.6),s),60),0,1.),(low(-7,.7),0,.4)) for j,s in ((401257,-3),(401713,-2),(401715,-4),(410343,-3),(185069,-2))],-15.5,1.9)
put('whale',[mix((tone(210,140,1.3,(1,.4,.2,.1),.03,4)*han(1.3,.5),0,.5),(tone(330,520,1.1,(1,.3,.12),.02,5)*han(1.1,.5),.8,.45),(inst(CHOIR,[54,61],1.2,.8),0,.35),(flt(c(395280,1.5,n=0,out=.8),200,3000),.1,.25))],-18,2.2)
put('planet',[mix((low(-6+i,.6),0,1.),(inst(TIM,[38+i*2],.1,.9),0,.7),(rub(i,-5,1.1),0,.5),(inst(MAR,[45+i*3],.05,.9),0,.5),(flt(c(421829,1.3,n=0,out=1.),200),0,.22)) for i in range(5)],-15,1.3)
put('ice',[mix((gl(i,.6,6+i),0,.5),(p(c((406071,406073,398764)[i%3],.5,n=0),0),0,.7),(inst(GLK,[91+i*2,96+i*2],.03,.7,roll=.03),0,.3)) for i in range(4)],-18,.9)
put('boom',[mix((boomx(i,1,1.6),0,1.),(rub(i,0,1.2),.06,.4),(gl(i,.7,0),.05,.2)) for i in range(5)],-12.5,1.8)
put('boomL',[mix((boomx(i,-4,2.6),0,1.),(sub(80,26,1.6),0,.8),(rub(i,-4,2.),.08,.5),(p(c((388329,336007,251759)[i],2.2,n=0,out=1.3),-2),.02,.7),(perc(49,.1,1.4),0,.12)) for i in range(3)],-9.5,3.)
put('nova',[mix((boomx(i,-6,2.6),0,.8),(sub(70,22,2.),0,.9),(p(c((413220,413219)[i],2.4,n=0,out=1.4),-2),0,.6),(inst(CHOIR,[54,61,66,73],1.2,1.3),.02,.5),(inst(HARP,[90,85,81,78,73,69],.05,1.4,roll=.05),.1,.45),(sweep(noise(2.,100,9000),6000,200)*ex(2.,.6),0,.5)) for i in range(2)],-10.5,3.)
put('volcano',[mix((boomx(3,-8,3.),0,1.),(sub(60,20,2.6),0,1.),(p(c(336007,4.,at=.5,out=2.5),-3),.05,.9),(rub(2,-6,3.),.1,.6),(p(c(399326,3.5,at=2.,out=2.),-3),0,.6),(inst(BRASS,[33,40,45,52],1.2,1.),.05,.4),(flt(noise(3.,40,1500)*ex(3.,1.),40,1500),0,.7))],-9,4.2)
put('suck',[mix((shp(tone(260+i*40,1100+i*120,.20,(1,.4,.2)),han(.20,.5)),0,.6),(suckair(.25,500,2600),0,.6),(pop(3+i*2,i),.19,.9)) for i in range(5)],-18,.5)
put('spit',[mix((pop(-4,i),0,1.),(blade(.35,2400,500),.01,.8),(low(-1,.3),0,.6)) for i in range(3)],-16,.6)
put('swallow',[mix((shp(tone(500+i*60,90,.30,(1,.4,.2)),ex(.30,.14)),0,.7),(low(-6,.3),.10,.7),(rev(dec(inst(GLK,[90+i*2],.03,.3),.15)),0,.25)) for i in range(4)],-20,.45)
# the music of a good sneeze
put('chime',[mix((inst(VIB,[72],.10,.9),0,.7),(inst(GLK,[84],.05,.7),0,.35),(inst(MAR,[72],.03,.4),0,.5),(inst(HARP,[72],.05,.6),0,.3))],-17,1.)
put('chainup',[mix((inst(XYL,[72,76,79,84],.03,.4,roll=.05),0,.5),(inst(BRASS,[60,64,67,72],.25,.5),.20,.7),(perc(49,.1,1.),.20,.2),(inst(TIM,[48],.1,.5),.20,.7),(inst(GLK,[91,96],.04,.9),.22,.3))],-15,1.2)
put('hitT',[mix((inst(TUB,[69],.1,1.3),0,.4),(inst(BRASS,[57,64,69,73],.18,.4),0,.7),(low(-3,.4),0,.7),(inst(GLK,[88,93],.04,.8),.04,.4))],-15,1.4)
put('ok',[mix((inst(HARP,[62,66,69,74,78,81,86],.05,1.2,roll=.045),0,.6),(inst(BRASS,[62,66,69,74],.45,.6),.22,.7),(inst(TIM,[50],.1,.8),.22,.6),(perc(49,.1,1.3),.22,.2),(inst(GLK,[93,98],.05,1.),.26,.35))],-14.5,1.8)
put('done',[mix((inst(TIM,[38],.1,1.),0,.7),(inst(BRASS,[50,57,62,66,69],.35,.5),0,.7),(inst(CHOIR,[62,66,69,74],.9,.9),.02,.45),(perc(49,.2,1.6),0,.25))],-15,1.9)
put('fail',[mix((inst(FAG,[50,49,48,45],.16,.4,roll=.24),0,.7),(inst(PIZZ,[38],.1,.5),.95,.6),(flt(p(c(399641,1.2,n=0,out=.5),-4),120,5000),.2,.4))],-17,1.6)
put('star',[mix((inst(GLK,[86],.05,1.2),0,.6),(inst(VIB,[74,78,81],.08,1.,roll=.025),0,.6),(inst(HARP,[86,93],.04,.8,roll=.05),.03,.4),(dec(tk[2],.1),0,.35))],-16,1.3)
put('rare',[mix((flt(c(399234,1.6,n=0,out=.8),700),0,.4),(inst(CEL,[74,78,81,85,88,93],.05,1.3,roll=.06),0,.7),(inst(STR,[62,69,74],.6,.6),.05,.25))],-17,1.9)
put('ach',[mix((inst(GLK,[86],.05,1.),0,.4),(inst(VIB,[81,86,90],.1,1.,roll=.05),.06,.6),(inst(PIZZ,[62,66,69],.05,.5),0,.4))],-18,1.3)
put('unlock',[mix((inst(HARP,[62,66,69,74,78,81],.2,1.2,roll=.05),0,.6),(inst(BRASS,[62,66,69,74],.7,.6),.28,.55),(inst(GLK,[86,93],.2,1.5),.30,.35),(perc(49,.2,1.4),.28,.16),(low(-2,.6),.28,.6),(flt(p(c(412537,.5,n=0,out=.2),-2),250),0,.35))],-15,2.2)
L={}
L['inhale']=(loop(norm(mix((flat(flt(steady(344887,4.6,60),140,6000),.5),0,.7),(flat(flt(p(steady(256862,4.9,100),2),200,5000),.6)[:int(4.5*SR)],0,.5),(flt(noise(4.5,700,5000),700,5000)*wobble(4.5,.25,5),0,.35)))),-17)
L['storm']=(loop(norm(mix((flat(flt(p(steady(344887,4.2,60),-4),45,2500),.5),0,.9),(flt(noise(4.2,40,500),40,500)*wobble(4.2,.2,4),0,.6)))),-16)
L['rumble']=(loop(norm(mix((flt(R.standard_normal(int(4.*SR)),30,160),0,.8),(flat(flt(p(steady(353929,4.3,40),-5),40,1400),.7)[:int(4.*SR)],0,.5)))),-20)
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
