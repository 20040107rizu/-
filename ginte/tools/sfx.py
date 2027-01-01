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
# ---- a concert: pneumatic cannons, silver film in the air, twelve to fifty thousand throats
def crowd(d,s=0,hi=9000): return flt(p(steady(130568,d*2**(s/12)+.05,200),s),110,hi)[:int(d*SR)]
def ch(i,d,at=0.,s=0,hi=9000): x=raw(i); k=2**(s/12); return norm(flt(p(x[int(at*SR):int((at+d*k)*SR)+2],s),110,hi))
def swl(d,a,r): n=int(d*SR); t=np.arange(n)/SR; return np.minimum(1,(t/a)**1.4)*np.exp(-np.maximum(0,t-a)/r)
foil=lambda i,d,s=0: flt(p(c((389667,398897,13842,13845)[i%4],d,n=i,out=d*.5),s),1800)
def rustle(i,d=.35): return norm(mix((foil(i,d,4),0,1.),(foil(i+1,d*.8,7),.03,.7),(flt(noise(d,5000,15000)*ex(d,d*.25),5000),0,.25)))
slapF=lambda i,s=0: flt(p(c(W9[i%9],.2,n=0),s),180)
put('ui',[mix((p(c(W9[i],.1,n=0),5),0,.45),(flt(p(c(398897,.09,n=i),2),900),0,.7),(dec(inst(MAR,[69+i],.02,.2),.05),0,.25)) for i in range(4)],-23,.16)
put('tear',[mix((flt(p(c(256307,.5,n=i,out=.1),2+i),500),0,1.),(flt(c(137256,.35,n=i),900),.03,.5),(slapF(i,2),.0,.3)) for i in range(3)],-17,.6)
put('ticket',[mix((flt(p(c(398897,.35,n=i),1),300),0,.7),(slapF(i+2,-4),.10,.7),(low(4,.15),.10,.4)) for i in range(3)],-19,.5)
put('paper',[mix((flt(p(c((13842,13845,398897)[i%3],.4,n=i),0),400),0,.9),(blade(.25,900,3000),0,.3)) for i in range(4)],-21,.4)
put('cloth',[mix((blade(.3,500+i*80,1800),0,.7),(flt(p(c((395336,395341,395339,395352)[i],.3,n=0),-4),90,5000),0,.8),(flt(p(c(13843,.2,n=i),-3),200,4000),.03,.35)) for i in range(4)],-22,.4)
put('stamp',[mix((low(1,.25),0,.9),(p(c((164583,164585,164582)[i%3],.3,n=0),2),0,.9),(slapF(i,-5),0,.5),(flt(p(c(398897,.15,n=i),-3),300),.05,.25)) for i in range(3)],-15.5,.45)
put('jump',[mix((blade(.28,420,1700+i*200),0,.7),(flt(p(c((164582,164583,164585)[i%3],.2,n=0),3),90,3000),0,.55),(flt(p(c((395336,395339,395341,395352)[i%4],.3,n=0),-2),200),.02,.45)) for i in range(5)],-21,.35)
put('land',[mix((flt(p(c((164582,164583,164585)[i%3],.3,n=0),-3+i),50,2500),0,.9),(low(2+i%3,.16),0,.55),(slapF(i,-7),.005,.35)) for i in range(5)],-21,.3)
put('reach',[mix((blade(.18,1500+i*200,4200),0,.8),(flt(p(c((395264,395265,395266,395342)[i%4],.22,n=0),3),500),0,.55)) for i in range(4)],-22,.25)
put('catch',[mix((slapF(i,1+i%4),0,.9),(rustle(i,.30),.005,.95),(flt(p(c((395336,395341)[i%2],.15,n=0),4),400),0,.3),(dec(inst(GLK,[88+(0,3,5,7)[i%4]],.02,.5),.14),.012,.20),(low(6,.10),0,.35)) for i in range(8)],-15.5,.5)
put('foil',[rustle(i+j,.28+.05*i) for i,j in ((0,0),(1,1),(2,0),(3,2),(4,3),(5,1))],-23,.5)
put('streamer',[mix((sweep(noise(1.1,2500,15000),9000,3500)*np.exp(-np.arange(int(1.1*SR))/SR/.4),0,.5),(foil(i,.9,3),0,.7),(foil(i+2,.9,6),.15,.6),(foil(i+1,.7,0),.35,.5)) for i in range(4)],-20,1.2)
put('chime',[mix((inst(VIB,[76,83],.05,.9,roll=.03),0,.6),(inst(GLK,[88,95],.03,.8,roll=.03),.03,.35),(rustle(1,.25),0,.3),(inst(HARP,[76,83,88],.04,.6,roll=.03),0,.4))],-18,1.1)
put('both',[mix((slapF(i,0),0,.8),(slapF(i+3,3),.035,.8),(rustle(i,.35),.01,.9),(inst(BRASS,[64+i,71+i,76+i],.10,.35),.02,.45),(inst(GLK,[88+i,95+i],.03,.8,roll=.03),.03,.35),(low(0,.3),0,.6)) for i in range(3)],-14,.9)
put('push',[mix((flt(p(c((164582,164583,164585)[i%3],.3,n=0),-6),45,1800),0,1.),(flt(p(c(13843,.3,n=i),-5),150,3500),0,.5),(low(-2+i,.25),0,.8)) for i in range(4)],-17,.4)
put('heart',[mix((low(-8,.3),0,1.),(dec(inst(TAIKO,[45],.1,.3),.1),0,.4),(low(-10,.35),.21,.8)) for i in range(1)],-17,.7)
put('clap1',[mix((c(178889,.25,n=i),0,.0),*[(slapF(k+i,R.uniform(-1,4)),R.uniform(0,.018),R.uniform(.4,.8)) for k in range(7)],(ch(432327,.22,2.6+i*.3),.0,.25)) for i in range(5)],-19,.3)
put('claps',[mix(*[(slapF(k*7+i,R.uniform(-5,5)),abs(R.normal(0,.022)),R.uniform(.2,.7)) for k in range(46)],(shp(ch((277019,277021,432327)[i%3],.34,1.9+i*.4),ex(.34,.10)),0,.5)) for i in range(5)],-16.5,.5)
put('applause',[mix((shp(ch(a,5.6,b,s),swl(5.6,.5,3.)),0,1.),(shp(crowd(5.6,-1),swl(5.6,.4,2.)),0,.45)) for a,b,s in ((277019,.9,0),(277021,.9,-1))],-18,5.6)
# short answers from the seats around you
put('cheer',[mix((shp(ch(a,1.6,b,s),swl(1.6,.12,.5)),0,1.),(shp(crowd(1.6,i-1),swl(1.6,.2,.5)),0,.5)) for i,(a,b,s) in enumerate(((397434,.9,0),(182825,.5,1),(221567,1.0,-1),(333404,.35,0),(182571,.5,1)))],-20,1.6)
# the whole house
def roar(i,d,s): 
    e=swl(d,.35,d*.36); a=crowd(d,s); b=crowd(d,s-3); g=ch((397434,182825,221567)[i%3],min(d,5.),.5,s-1); g=shp(g,swl(len(g)/SR,.3,1.6)); return mix((shp(a,e),0,.8),(shp(b,e),.03,.7),(g,.05,.55),(flt(noise(d,300,3200),300,3200)*e,0,.13))
put('roar',[roar(i,d,s) for i,(d,s) in enumerate(((4.6,0),(4.2,-1),(4.8,-2)))],-14.5,4.8)
# the whole hall calling for more, one bar of 120 bpm: every take of the word, thirty-odd people at once
def chant(k,d,N=42,spr=.045,al=None):
    import glob; T=[]
    for f in sorted(glob.glob(f'{HA}/ct_{k}_*.wav')):
        x,r=sf.read(f); x=x if x.ndim==1 else x.mean(1); x=sg.resample_poly(x,SR,r); e=env(x); q=np.nonzero(e>e.max()*.12)[0]; T.append(norm(x[max(0,q[0]-200):q[-1]+2000]))
    L_=[]
    for j in range(N):
        x=T[j%len(T)]; s_=R.uniform(-4.5,3.5); y=p(x,s_); 
        if al: y=sg.resample(y,int(al*SR*R.uniform(.96,1.04)))
        L_.append((flt(fade(y,.01,.05),160,5200),abs(R.normal(0,spr)),R.uniform(.35,1.)))
    y=mix(*L_); n=int(1.4*SR); ir=R.standard_normal(n)*np.exp(-np.arange(n)/(.3*SR)); ir=flt(ir,250,4200); ir/=np.sqrt((ir**2).sum()); y=norm(y); w=sg.fftconvolve(y,ir); return fit(mix((y,0,.8),(w,.03,.55)),int(d*SR))
if HA: 
    put('encore',[mix((chant('encore',1.9,al=.92+i*.02),0,1.),(crowd(1.9,-3)*han(1.9,.4)[:int(1.9*SR)],0,.10)) for i in range(3)],-14.5,1.9)
    put('oi',[chant('oi',.9,spr=.02) for i in range(4)],-17,.9); put('foo',[chant('foo',1.6,spr=.06) for i in range(2)],-17,1.6); put('hey',[chant('hey',.9,spr=.02) for i in range(3)],-17,.9); put('yell',[chant('yell',1.8,N=18,spr=.25) for i in range(3)],-18,1.8)
put('murmur',[mix((shp(ch(a,3.,b,-1),han(3.,.4)),0,1.)) for a,b in ((260123,2.),(260122,9.))],-27,3.)
# pneumatic launchers: a hard low report, a slab of air, the film leaving the barrel, the hall answering
def launch(i): return mix((p(c((336005,336011,198335,198340)[i%4],1.2,n=0,out=.6),-4-i%2),0,.75),(low(-6,.7),0,1.),(sub(120,34,.8),0,.9),(boomx(i,0,1.4),0,.5),(flt(c(90143,1.,n=0,out=.6),500),.01,.6),(sweep(noise(1.4,300,14000),5200,700)*ex(1.4,.38),.0,.6),(foil(i,.9,2),.10,.45),(foil(i+1,.9,5),.30,.4))
put('boom',[launch(i) for i in range(4)],-12,2.2)
put('gas',[mix((flt(c(90143,1.25,n=0,out=.8),300),0,.8),(sweep(noise(1.9,400,13000),6500,1800)*swl(1.9,.02,.5),0,.9),(flt(c(234782,1.3,at=.2,out=.6),600),.05,.35),(low(-3+i,.3),0,.5)) for i in range(3)],-17,1.9)
put('fire',[mix((flt(p(c(109747,1.0,n=0,out=.6),-5+i),50,5000),0,.6),(flt(p(c(249809,1.,n=i,out=.5),-5+i),50,6000),0,1.),(flt(noise(1.1,60,900),60,900)*swl(1.1,.05,.32),0,1.),(sweep(noise(1.1,200,8000),500,2200)*swl(1.1,.08,.28),0,.5),(low(-8,.6),0,.8)) for i in range(3)],-15,1.3)
put('sparks',[mix((flt(c((198329,198331)[i%2],1.6,at=.25,out=.9),1500),0,.5),(flt(noise(2.,3500,14000),3500)*swl(2.,.15,.7)*(1+.6*np.abs(R.standard_normal(int(2.*SR)))),0,.5),(foil(i,1.,8),.1,.3)) for i in range(2)],-22,2.)
L={}
a=crowd(5.2,-2); L['crowd']=(loop(norm(mix((flat(a,.8),0,.8),(flat(ch(242861,5.2,8.,-1),.8)[:int(5.1*SR)],0,.6),(flat(crowd(5.2,-5),.8),0,.5)))),-22)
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
