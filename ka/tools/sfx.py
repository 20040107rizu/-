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
# ---- the desk of the interface: paper, wood, a relay
put('ui',[mix((p(c(420735,.09,n=i),1+J(1)),0,.7),(p(c(434143,.09),3),0,.3),(flt(p(c(273870,.2),i),500),.004,.2)) for i in range(4)],-23,.2)
put('tick',[mix((p(c(420735,.06,n=i),8),0,.7),(dec(inst(MAR,84+i,.03,.12),.04),0,.3)) for i in range(3)],-26,.12)
put('pick',[mix((p(c(420735,.08,n=i),4),0,.5),(p(c(406270+i,.12),4),0,.5),(air(.12,900,2600),0,.25)) for i in range(4)],-23,.2)
put('tap',[mix((p(c(406270+i,.12),3),0,.7),(p(c(420735,.06,n=i),2),0,.4)) for i in range(3)],-25,.2)
put('go',[mix((perc(49,.1,1.),0,.18),(low(-1,.3),0,.8),(tk[1],0,.5),(inst(PIZZ,[48,55,60,64],.15,.4),0,.5),(inst(BRASS,[60,64,67,72],.12,.2),.02,.45),(p(c(434143,.12),2),0,.3))],-15,1.)
put('page',[mix((flt(c(426815,.4,at=.3+i*.8,out=.2),400),0,.8),(p(c(244978 if i%2 else 244976,.3),5),.02,.35)) for i in range(4)],-21,.5)
put('paper',[mix((flt(c(426815,.7,at=.3+i*.9,out=.3),350),0,.7),(flt(c(405320,.6,at=.2+i*.4,out=.3),500),.08,.6),(p(c(244978,.3),4),.03,.3)) for i in range(3)],-19,.9)
put('no',[room(mix((p(c(420735,.2,n=i),-7),0,.9),(p(c(420735,.2,n=i+1),-9),.12,.8),(low(4,.12),.12,.5))) for i in range(2)],-18,.5)
put('use',[mix((air(.22,500,2400),0,.6),(p(c(406270+i,.15),0),.05,.5),(p(c(j,.3,n=0),-2),0,.4)) for i,j in enumerate((402203,402209,395264,395342))],-20,.4)
put('combo',[mix((inst(BRASS,[60+a,64+a,67+a],.12,.25),0,.7),(perc(49,.1,1.2),0,.25),(low(0,.3),0,.8),(dec(inst(XYL,[84+a],.1,.3),.12),.03,.4),(p(c(395342,.4,n=0),0),0,.4)) for a in (0,2,-2)],-14.5,1.2)
put('found',[mix((inst(TPT,[72,76,79],.1,.15),0,.45),(inst(TPT,[72,77,81],.1,.15),.11,.45),(inst(BRASS,[60,67,72,76,79,84],.5,.6),.22,.8),(perc(49,.2,1.6),.22,.35),(tk[0],.22,.7),(inst(GLK,[84,88,91,96],.2,1.2,roll=.05),.24,.35),(p(c(395342,.4,n=0),0),0,.3))],-13.5,2.)
put('chain',[mix((dec(inst(XYL,72,.1,.4),.16),0,.7),(dec(inst(GLK,84,.1,.6),.25),0,.35),(p(c(434143,.08),2),0,.25))],-19,.6)
put('idea',[mix((inst(GLK,[79],.1,1.),0,.6),(inst(GLK,[86],.2,1.4),.10,.7),(inst(HARP,[67,71,74,79],.1,1.,roll=.03),.05,.4),(p(c(420735,.08),6),0,.4))],-18,1.6)
put('unlock',[mix((inst(HARP,[60,64,67,72,76,79],.2,1.,roll=.045),0,.6),(perc(49,.2,1.4),.12,.22),(inst(BRASS,[60,64,67,72],.4,.4),.26,.5),(inst(GLK,[84,91],.2,1.4),.28,.35))],-15.5,2.)
put('stamp',[room(mix((p(c(j,.2),-8),0,1.),(low(-1,.25),0,.9),(flt(c(166963,.12),300),.0,.4),(dec(tk[1],.1),0,.5)),.3,.18) for j in (406270,406272)],-12.5,.6)
put('money',[mix((bz(32904,300,None,0,.7),0,.55),(p(c(209578,.8,n=0),1),.02,.35),(p(c(386203,.2),3+i),.0,.3)) for i in range(2)]+[mix((bz(108278,300,None,0,.8),0,.6),(p(c(386203,.2),0),.0,.3))],-19,.9)
put('sad',[mix(*tn(TROM,'g4/.6 f#4/.6 f4/.6 e4/1.6',150,.8,100,.9),(flt(noise(1.2,200,1200)*np.hanning(int(1.2*SR)),200,1200),.6,.03))],-17,2.)
put('beep',[mix((flt(inst(80,86,.06,.03),500,6500),0,.4),(flt(inst(80,86,.06,.03),500,6500),.11,.4),(p(c(420735,.05),9),0,.3))],-20,.25)
put('chime9',[song(tn(TUB,'e4/1 c4/1 d4/1 g3/2',100,.8,110,.95,1.6),tn(VIB,'e5/1 c5/1 d5/1 g4/2',100,.35,90,.95,1.4))],-15,4.6)   # the start-of-work bell
# ---- him
IN=[(419783,2.0),(419783,6.3),(429915,1.0),(108519,.4)]
put('snoreIn',[flt(c(i,1.5,at=a,out=.35),60,5500) for i,a in IN],-22,1.5)
put('snoreOut',[mix((sweep(noise(1.2,400,6000),1500-i*150,900)*np.hanning(int(1.2*SR))**.8,0,.5),(tone(1250+i*110,980+i*60,1.1,(1,.1),.012,11)*np.hanning(int(1.1*SR)),.05,.16),(flt(p(c(388549,1.2,n=i),-3),200,1800),0,.10)) for i in range(4)],-28,1.3)
put('stir',[mix((flt(c(426815,.6,at=.5+i,out=.3),250,4000),0,.4),(p(c(245194+i*5 if i else 245194,.5,n=0),-3),0,.6),(inst(PIZZ,[52+i*3,58+i*3],.1,.4),.05,.35)) for i in range(2)],-18,.8)
put('eyes',[mix((rev(perc(49,.2,1.)),0,.4),(inst(PIZZ,[84],.05,.3),1.05,.6),(inst(XYL,[96],.05,.3),1.05,.5),(inst(PIZZ,[86],.05,.3),1.25,.5),(inst(XYL,[98],.05,.3),1.25,.5),(p(c(434143,.1),4),1.05,.4),(p(c(434143,.1),6),1.25,.4))],-15,1.8)
put('upHit',[mix((perc(49,.3,2.),0,.5),(inst(BRASS,[48,60,64,67,72,76],.7,.8),0,1.),(inst(CHOIR,[60,67,72,76],.8,1.),0,.5),(inst(TIMP,[36],.3,1.),0,.8),(boomx(0,2,1.),0,.35),(inst(GLK,[84,88,91,96,100],.2,1.4,roll=.04),.05,.35))],-11.5,2.6)
put('sneeze',[mix((bz(j,120,None,s,1.3,a),0,.9),(noise(.25,700,9000)*np.exp(-np.arange(int(.25*SR))/SR/.05),.35,.12)) for j,a,s in ((431212,.2,-2),(220027,0,-3),(54505,0,-4))],-14,1.5)
put('sniff',[flt(c(j,.6,n=k,out=.15),200) for j,k in ((272031,0),(412537,0),(412537,2))],-20,.7)
put('cough',[bz(j,120,None,-1,1.4) for j in (432266,390361)],-17,1.5)
put('giggle',[bz(343991,200,None,-7,.9),bz(351170,200,None,-8,.7),mix((bz(343991,200,None,-6,.8),0,.8),(bz(351170,200,None,-7,.6),.5,.7))],-17,1.4)
# ---- cats, by the hundred
put('meow',[mew(i,s) for i,s in ((0,0),(1,1),(2,0),(3,-1),(4,2),(5,0),(6,3),(10,1))],-18,.9)
put('meowBig',[mix((flt(p(c(110010,.7,at=0.),-14),60),0,1.),(flt(p(c(430508,1.,at=0.),-12),60),.05,.5),(low(-6,.8),0,.6),(inst(TUBA,[33],.8,.4),0,.3))],-13,1.8)
put('purr',[shp(flt(flat(steady(j,1.6,60),.4),45,3000),han(1.6,.4)) for j in (395918,418160)],-20,1.6)
put('catScream',[mix((flt(p(c(j,1.1,at=a,out=.4),s),250),0,.9),(flt(p(c(389708,.9,n=0),0),400),.1,.35)) for j,a,s in ((191938,.1,0),(45199,.4,1),(316916,2.,0))],-15,1.3)
put('catFight',[mix((flt(c(316916,2.4,at=3.,out=.6),250),0,.8),(flt(c(395917,2.2,at=.4,out=.6),250),.2,.6),(mew(1,3),.6,.5),(mew(3,4),1.2,.5))],-14.5,2.6)
put('stampede',[mix((p(flt(c(j,2.6,at=a,out=.9),60,7000),3),0,.9),(flt(p(c(350425,2.4,at=1.,out=.7),6),200),.1,.5),*[(p(c(406270+k%9,.12),6+k%4),k*.055+R.uniform(0,.03),.22*np.sin(np.pi*k/40)) for k in range(40)],*[(mew(k,2+k),.3+k*.38,.4) for k in range(5)]) for j,a in ((350425,2.),(353929,6.))],-14,2.6)
put('pawDrum',[mix(*[(p(dec(tk[(k*7)%4],.12),5+R.integers(-2,4)),k*.052+R.uniform(0,.02),.4+.3*np.sin(k*.9)) for k in range(24)])],-15,1.6)
put('catSong',[song([(mew(k%4,s,.42),k*.36+(0 if k<6 else 0),.9) for k,s in enumerate((0,0,7,7,9,9,7))],tn(PIZZ,'c3/1 e4+g4/1 c3/1 e4+g4/1 f3/1 f4+a4/1 c3/1 e4+g4/1',166,.5),dr('k.h.s.h.k.h.s.h.',166,.5,.4))],-15,3.1)
# ---- alarms and calls
put('ring',[mix((flat(c(432689,1.5,at=a,out=.2),.3),0,.8),(flt(noise(1.4,3000,9000)*np.sign(np.sin(2*np.pi*22*np.arange(int(1.4*SR))/SR)),3000),0,.08)) for a in (.1,)]+[mix(*[(dec(p(c(386203,.1),6+k%2*3),.05),k*.042,.7) for k in range(26)],*[(dec(inst(BELL,88+k%2*4,.03,.2),.09),k*.042,.4) for k in range(26)])],-16,1.4)
put('ringBig',[mix(*[(p(c(386203,.3),-7+k%2*3),k*.06,.6) for k in range(24)],*[(dec(inst(TUB,64+k%2*3,.05,.5),.2),k*.06,.55) for k in range(24)],(low(-4,.5),0,.8),(flt(noise(1.5,60,300),60,300),0,.3))],-12,2.)
put('alarm',[mix(*[(flt(inst(80,[83,88],.13,.03),500,7000),k*.21,.7) for k in range(6)],*[(p(c(418898,.12,at=.3),0),k*.21,.3) for k in range(6)])],-16,1.4)
put('phone',[song(tn(MAR,'e5/.5 g5/.5 b5/.5 e6/.5 b5/.5 g5/.5 e5/.5 g5/.5 b5/1',250,.8,110,.7,.4),[(flt(noise(.35,90,260)*np.sign(np.sin(2*np.pi*70*np.arange(int(.35*SR))/SR)),80,400),t,.45) for t in (0,.55)])],-17,1.5)
put('phone2',[mix((bz(432689,250,6000,0,.9,.1),0,.8),(low(3,.2),0,.2))],-17,1.)
put('siren',[mix((flt(p(c(393667,2.4,at=a,out=.6),0),300,7000),0,.8),(tone(620,900,1.2,(1,.6,.4,.2),.0),0,.12)) for a in (.2,4.,8.)],-16.5,2.4)
put('horn',[flt(sat(mix((inst(BRASS,[50,54],.6,.15,v=127),0,.7),(inst(TPT,[50],.6,.1,v=127),0,.35),(inst(ORGAN,[38,42],.6,.15),0,.4)),2.2),160,3200),mix((bz(431841,150,None,-2,.9),0,.8),(inst(BRASS,[48,52],.5,.1,v=127),0,.4))],-15.5,1.)
put('whistle',[mix((perc(71,.18,.25),0,.8),(perc(72,.6,.3),.25,.8),(flt(noise(.2,1500,8000)*han(.2),1500),0,.10))],-18,1.2)
# ---- air, water, heat, stink
put('whoosh',[mix((p(c(j,.55,n=0),-8),0,.8),(air(.6,2000,260),0,.7),(low(0,.3),.12,.4)) for j in (402203,402209,395264,395342,395368)],-16.5,.8)
put('vacUp',[mix((flt(p(c(271460,1.4,at=.0,out=.4),0),80),0,.8),(tone(120,520,1.,(1,.5,.4,.3)),0,.25)),mix((flt(p(c(50763,1.4,at=.0,out=.4),2),80),0,.8),(tone(140,600,1.,(1,.5,.4,.3)),0,.25))],-17,1.4)
put('splash',[mix((bz(j,60,None,s,1.3),0,.9),(low(-3,.4),0,.5),(bz(425824,200,None,2,.8),.06,.4)) for j,s in ((417752,-2),(316744,-3),(425824,-4),(156672,-2))],-14.5,1.4)
put('waterpop',[mix((c(324529+k,.3,n=0),0,.6),(bz((425824,417752,386440)[k%3],200,None,3+k,.7),.01,.8)) for k in (0,1,4)],-16,.8)
put('bubble',[mix((bz(395280,120,None,-2,1.8),0,.9),(bz(388549,100,None,0,1.6),0,.4)),mix((bz(411761,120,None,0,1.8,2.),0,.9),(bz(388549,100,None,2,1.4),0,.3))],-19,1.9)
put('sizzle',[mix((bz(j,300,None,0,1.8),0,.8),(bz(417995,300,None,0,1.6,1.),.1,.4)) for j in (405755,405754,405756)],-17,1.9)
put('hot',[mix((bz(133448,200,None,-3,1.,.0),0,.5),(air(.9,300,3000,1.4),0,.6),(tone(300,900,.8,(1,.3),.02),0,.10)) for _ in range(2)],-18,1.)
put('squish',[mix((flt(p(c(j,.4,n=i),-5+i*2),80,5000),0,.9),(low(4,.15),0,.4),(p(c(166963,.12),-6),.0,.5)) for i,j in enumerate((394558,166963,166971,420552,166975))],-17,.45)
put('munch',[mix((bz(390800,150,None,-1,.8,1.+i),0,.8),(p(c(398764,.4,n=i),-2),.05,.45)) for i in range(3)],-18,.9)
put('kibble',[mix(*[(p(c(406071 if k%2 else 398768,.12,n=k%5),3+k%4),k*.045+R.uniform(0,.03),.5) for k in range(18)],(bz(406073,300,None,3,.8),0,.3)) for _ in range(3)],-19,1.1)
put('popcorn',[mix(*[(p(c(324529+[0,1,4][k%3],.09,n=0),5+(k*5)%7),R.uniform(0,1.5),R.uniform(.25,.9)) for k in range(34)],(bz(199512,400,None,0,1.6,3.),0,.4)) for _ in range(2)],-16,1.8)
put('pop',[p(c(j,.25,n=0),s) for j,s in ((324529,0),(324530,1),(324533,0),(82116,1),(82121,2))],-16,.3)
put('bang',[mix((c(j,.5,n=0),0,.9),(low(2,.3),0,.7),(noise(.2,900,9000)*np.exp(-np.arange(int(.2*SR))/SR/.03),0,.35)) for j in (82114,82110,82120)],-12.5,.7)
put('inflate',[mix((sweep(noise(.9,300,8000),900,2600)*han(.9,.4),0,.5),(tone(260,620,.9,(1,.4,.2),.0),0,.12),(bz(415971,400,None,0,.6),0,.0)) for _ in range(2)],-20,1.)
put('cork',[mix((c(434143,.3,n=0),0,1.),(low(6,.15),0,.4),(bz(386074,500,None,2,1.),.08,.25))],-15.5,1.1)
put('fuse',[mix((bz(316682,400,None,0,1.6),0,.8),(bz(410404,400,None,3,1.4),0,.3),(swell(1.5,2.)*noise(1.5,2000,9000),0,.25))],-18,1.6)
# ---- impact
put('thud',[mix((low(-4+i,.4),0,1.),(p(c(405705,.4),-8+i),0,.6),(p(c(332661,.3),2),0,.5)) for i in range(4)],-14.5,.7)
put('land',[mix((low(-6+i,.5),0,1.),(flt(p(c(73257,.6,at=6.6+i),2),80,3000),.03,.35),(p(c(245194,.5,n=0),-5+i),0,.6),(inst(PIZZ,[40+i*2],.05,.3),0,.3)) for i in range(3)],-15,.9)
put('knock',[mix((p(c(406270+i,.25),-2+i),0,.9),(low(3,.12),0,.35)) for i in range(5)],-20,.3)
put('knockOver',[mix((p(c(406270+i,.25),-6+i),0,.9),(low(-1,.25),0,.6),(p(c(398396,.5),-3+i),.02,.4),(p(c(406273+i,.2),-3),.16,.5)) for i in range(4)],-16,.7)
put('slap',[mix((p(c(j,.2,n=0),-1),0,.9),(noise(.06,900,8000)*np.exp(-np.arange(int(.06*SR))/SR/.012),0,.3),(low(5,.1),0,.4)) for j in (180753,424768,166963)],-15,.3)
put('punches',[mix(*[(p(c((180753,424768,166963)[k%3],.12,n=0),-3+k%5),k*.066,.7) for k in range(22)],*[(low(3+k%3,.1),k*.066,.5) for k in range(22)],*[(dec(p(c(386203,.1),5),.04),k*.066,.3) for k in range(22)])],-14,1.6)
put('boing',[mix((tone(f,f*1.9,.42,(1,.55,.3,.2),.16,17)*np.exp(-np.arange(int(.42*SR))/SR/.16),0,.7),(p(c(418229,.4,n=0),-3),0,.35),(low(2,.2),0,.5),(inst(PIZZ,[45+i*3],.05,.3),0,.3)) for i,f in enumerate((150,175,205,235))],-16,.6)
put('pillow',[mix((p(c(245194+(0,5,6)[i],.35,n=0),-3-i),0,.8),(low(3,.2),0,.7),(noise(.2,300,2500)*np.exp(-np.arange(int(.2*SR))/SR/.04),0,.4)) for i in range(3)],-16,.45)
put('cloth',[mix((flt(c(426815,.4,at=.3+i*.7,out=.2),200,3500),0,.4),(p(c(245194+(0,5,6)[i],.4,n=0),-1),0,.6),(air(.35,500,1500),0,.3)) for i in range(3)],-20,.5)
put('clothBig',[mix((p(c(245194+(0,5,6)[i],.6,n=0),-6),0,.8),(air(.6,300,1400),0,.7),(flt(noise(.5,150,1800)*np.abs(np.sin(np.arange(int(.5*SR))/SR*60))*han(.5),150,1800),.05,.5)) for i in range(3)],-16.5,.8)
put('curtain',[mix((p(c(171510,.6,at=2.3),2),0,.5),(air(.6,600,2600),0,.6),(inst(HARP,[60,64,67,71,74,79,83],.1,1.2,roll=.04),.15,.4))],-17,1.6)
put('crack',[mix((cc(i,.9,i-1),0,.8),(p(c(400653,.4,n=0),-4+i),0,.7),(p(c(144890,.5,n=0),-3),.02,.5)) for i in range(4)],-15,1.)
put('smash',[mix((cc(i,1.6,-3+i),0,.9),(low(-6,.7),0,1.),(p(c(420356,1.2,n=0),-6+i),.02,.4),(p(c(405705,.6),-10),0,.7),(p(c(400653,.4,n=0),-7),.0,.5)) for i in range(3)],-12,1.9)
put('debris',[mix((cc(i,1.4,i),0,.7),*[(p(c(406270+k%9,.2),-3+k%5),.15+k*.09+R.uniform(0,.05),.35*np.exp(-k*.12)) for k in range(12)]) for i in range(3)],-18,1.5)
put('glass',[mix((gl(i,.8,[-1,0,1,-2,0][i]),0,.9),(gl(i+2,.7,2),.05,.45),(tink(i,0),.22,.35),(tink(i+1,2),.38,.3),(tink(i+2,-1),.55,.22)) for i in range(5)],-14.5,1.4)
put('boom',[boomx(k,0) for k in range(4)],-10.5,2.4)
put('boomS',[boomx(k,3,1.1) for k in range(4)],-13,1.2)
put('thunder',[mix((bz(399326,30,None,0,3.2),0,1.),(low(-8,1.),0,.6)),mix((bz(399327,30,None,1,3.2),0,1.),(low(-7,1.),0,.6))],-12.5,3.3)
put('cannon',[mix((p(c(186951,1.4,at=0.),0),0,.9),(low(-3,.6),0,1.),(air(.5,1800,300),.02,.5)) for _ in range(1)]+[mix((p(c(186925,1.4,at=0.),0),0,.9),(low(-4,.6),0,1.))],-12,1.4)
put('sonic',[mix((boomx(1,-3,2.6),.12,1.),(air(.5,300,9000,1.5),0,.6),(rev(perc(49,.2,.5)),0,.3),(bz(388200,40,None,-4,2.),.1,.5))],-9.5,2.8)
# ---- engines, sky, beams
put('rocket',[mix((flt(p(c(404436,2.,at=a,out=.8),-9),60),0,.6),(shp(flat(flt(p(steady(387924,2.4,40),-3),35,5000),.4),np.linspace(1,.3,int(2.4*SR))),0,.9),(low(-6,.8),0,.8),(noise(2.2,300,7000)*np.linspace(1,0,int(2.2*SR))**1.5,0,.3)) for a in (1.,4.)],-13,2.4)
put('meteorFall',[mix((sweep(noise(1.3,120,9000),4200,260)*np.linspace(.15,1,int(1.3*SR))**1.4,0,.8),(tone(1500,190,1.3,(1,.4,.2),.01,9)*np.linspace(.2,1,int(1.3*SR)),0,.14),(shp(flat(p(steady(387924,1.6,60),2),.4),swell(1.3,1.5)),0,.45)) for _ in range(2)],-15.5,1.4)
put('gravOff',[mix((tone(520,70,1.3,(1,.4,.3)),0,.4),(inst(HARP,[84,81,76,72,69,64,60,57],.1,.8,roll=.07),0,.4),(air(1.2,2400,200),0,.4))],-16,1.7)
put('gravOn',[mix((tone(70,420,.6,(1,.4,.3)),0,.4),(low(-5,.6),.55,1.),(p(c(405705,.4),-8),.56,.6))],-14,1.4)
put('ufo',[mix((tone(420,640,1.7,(1,.3,.12),.09,6.5),0,.5),(inst(THER,[76],1.5,.4),0,.3),(inst(CHOIR,[64,68,71],1.3,.6),0,.35),(tone(105,160,1.7,(1,.6),.09,6.5),0,.4))],-16.5,2.1)
put('ufoGo',[mix((tone(500,2600,.8,(1,.3,.1),.06,14),0,.5),(air(.8,500,6000,1.2),0,.6),(inst(GLK,[96],.1,1.),.7,.4))],-17,1.7)
put('beam',[mix((tone(880,1320,1.1,(1,.5,.3,.2),.03,22)*han(1.1,.4),0,.35),(inst(CEL,[84,88,92,96],.1,1.,roll=.06),0,.5),(air(1.,1500,6000),0,.3)) for _ in range(1)]+[mix((tone(990,1480,1.,(1,.5,.3,.2),.03,24)*han(1.,.4),0,.35),(inst(CEL,[86,90,94,98],.1,1.,roll=.05),0,.5),(air(1.,1500,6000),0,.3))],-18,1.5)
put('laser',[mix((tone(f,f*.12,.28,(1,.6,.4,.3)),0,.6),(bz(389706,500,None,6,.3),0,.3),(low(4,.12),0,.3)) for f in (2400,2900,2000,3300)],-17.5,.35)
put('zap',[mix((bz(341612,200,None,0,.7,.2),0,.6),(bz(396240,300,None,2,.6),0,.6),(tone(1800,300,.3,(1,.8,.6,.5)),0,.25))],-16,.8)
put('alien',[song([(p(c(416085,.5,n=k%2),5+s),k*.17,.5) for k,s in enumerate((0,5,-2,7,3))],[(tone(f,f*q,.16,(1,.5,.3),.08,20),k*.17,.3) for k,(f,q) in enumerate(((500,1.5),(700,.6),(420,1.8),(900,.7),(560,1.3)))])],-17,1.)
put('alienCry',[song([(tone(900-k*60,500-k*30,.34,(1,.5,.35),.07,9),k*.36,.5) for k in range(4)],[(bz(395280,300,None,5,.4),k*.36,.2) for k in range(4)])],-17,1.6)
put('five',[song([(inst(EP,[mid(n),mid(n)-12],.42,.7),k*.52,.7) for k,n in enumerate(('c5','e5','b4','g4','d5'))],[(inst(OCAR,[mid(n)+12],.4,.3),k*.52,.4) for k,n in enumerate(('c5','e5','b4','g4','d5'))],[(inst(TUBA,[mid(n)-24],.42,.3),k*.52+.0,.5) for k,n in enumerate(('c5','e5','b4','g4','d5'))])],-15,3.4)
put('wareware',[(lambda x:flt(norm(x*(1+.8*np.sign(np.sin(2*np.pi*13*np.arange(len(x))/SR)))),150,5000))(song([(p(c(416085,.32,n=k%3),s),k*.24,.7) for k,s in enumerate((-2,-2,0,-2,3,0,-2,-5))],[(inst(DIST,[38],1.9,.2),0,.12)]))],-17,2.2)
put('servo',[mix((tone(f,f*q,d,(1,.6,.5,.35,.2)),0,.16),(bz(388555,300,None,2+i,d+.1),0,.6),(p(c(420735,.06),2),d,.5)) for i,(f,q,d) in enumerate(((280,1.5,.28),(420,.7,.24),(320,1.8,.34)))],-20,.5)
put('robo',[mix((dec(inst(80,[72+a],.07,.04),.2),0,.35),(dec(inst(80,[79+a],.07,.04),.2),.09,.35),(dec(inst(80,[76+a],.1,.04),.2),.18,.35),(bz(388558,300,None,4,.3),0,.5)) for a in (0,3,-2)],-19,.5)
put('spaceHush',[mix((flt(noise(3.6,40,400)*han(3.6,.6),40,400),0,.25),(inst(CHOIR,[57,64,69,76],2.4,1.),0,.4),(inst(CEL,[88],.2,1.4),.4,.25),(inst(CEL,[95],.2,1.4),1.3,.2),(inst(CEL,[83],.2,1.4),2.1,.2))],-19,3.8)
# ---- the rest of the props
put('taiko',[mix((tk[i%4],0,1.),(low(-3+i,.5),0,.6),(p(c(406270,.1),-6),0,.2)) for i in range(4)],-13,1.2)
put('taikoFast',[mix(*[(dec(tk[k%4],.10),k/26.,.45+.25*np.sin(k*.5)) for k in range(66)],*[(low(-1,.3),k*.31,.7) for k in range(8)],(noise(2.5,300,3000)*np.linspace(.1,.7,int(2.5*SR)),0,.05))],-12.5,2.8)
put('bass',[mix((low(-7+i,.9),0,1.),(tone(62-i*4,38,.8,(1,.35,.2)),0,.8),(p(c(332661,.4),-6),0,.5),(flt(noise(.7,60,700)*np.exp(-np.arange(int(.7*SR))/SR/.15),60,700),0,.25)) for i in range(2)],-11.5,1.)
put('kapon',[mix((p(c(406272,.4),3),0,.9),(dec(inst(WOOD,72,.1,.5),.12),0,.5),(bz(425824,300,None,0,.5),.0,.15))],-15,.6); S['kapon']=[room(np.pad(x,(0,int(1.*SR))),1.2,.55) for x in S['kapon']]
put('gong',[mix((p(c(375530,4.,n=0,out=2.6),-5),0,.9),(inst(TUB,[43],.5,3.),0,.5),(low(-6,.9),0,.8),(p(c(405029,3.,at=.0,out=1.8),-9),.0,.35))],-11,4.2)
put('moku',[mix((dec(inst(WOOD,60+k*2,.05,.3),.1),0,.8),(p(c(406274,.2),-3),0,.5)) for k in range(3)],-16,.4)
put('copier',[mix((flat(bz(388610,120,None,0,1.7),.3),0,.8),*[(p(c(244978 if k%2 else 244976,.2),4+k%3),.2+k*.10,.5) for k in range(14)],(tone(180,260,1.6,(1,.5,.4,.3)),0,.12))],-16.5,1.9)
put('tvLoud',[mix((flt(c(262983,2.,at=3.,out=.5),300,5000),0,.7),(flt(song(tn(TPT,'c5/.5 e5/.5 g5/1',180,.7)),300,5000),0,.5),(noise(.15,800,7000),0,.2))],-15.5,2.2)
put('click',[mix((p(c(420735,.08,n=0),0),0,1.),(p(c(273870,.1),-2),0,.4))],-19,.12)
put('count',[song([(flt(inst(80,79,.1,.05),400,5000),k*.5,.6) for k in range(3)],[(p(c(406270,.1),2),k*.5,.4) for k in range(3)],[(flt(inst(80,91,.35,.05),400,5000),1.5,.7)])],-17,2.)
put('rewind',[mix((rev(perc(49,.2,.9)),0,.3),*[(p(c(420735,.05,n=k%3),4+k*.5),k*.05,.6) for k in range(20)],(rev(inst(HARP,[60,64,67,72,76,79,84],.1,.7,roll=.05)),.1,.6),(air(1.,4000,300),0,.4))],-16,1.4)
put('sparkle',[mix((inst(GLK,[84+a,88+a,91+a,96+a],.1,1.2,roll=.05),0,.6),(bz(398496,800,None,3,1.),.05,.3)) for a in (0,2,5)],-19,1.5)
put('poof',[mix((air(.4,1400,300),0,.8),(low(5,.15),0,.4),(noise(.3,300,4000)*np.exp(-np.arange(int(.3*SR))/SR/.08),0,.5)) for _ in range(3)],-18,.5)
put('applause',[mix((c(418897,2.6,at=.6,out=1.2),0,.7),(c(397435,2.4,at=3,out=1.),.1,.5))],-18,2.8)
put('crowd',[mix((c(397434,2.6,at=1.,out=1.2),0,.8),(c(267246,2.4,n=0,out=1.),.1,.4)),mix((c(267247,2.6,n=0,out=1.2),0,.8),(c(397435,2.4,at=2.,out=1.),.1,.4))],-16.5,2.9)
put('fireS',[mix((bz(166550,60,None,-4,1.2),0,.8),(shp(flat(p(steady(387924,1.2,60),-2),.4),han(1.2,.5)),0,.6),(low(-2,.4),0,.5))],-15,1.4)
put('firework',[mix((bz(422079,60,None,0,1.6),0,.9),(low(-4,.5),0,.7),(bz(388205,60,None,0,1.8,4.),.1,.4))],-13.5,2.)
put('homerun',[mix((p(c(406272,.3),1),0,1.),(c(82114,.2,n=0),0,.5),(low(0,.3),0,.6),(c(397434,2.8,at=1.,out=1.2),.25,.7),(inst(BRASS,[60,64,67,72],.6,.5),.25,.45))],-13,3.2)
put('fanfareS',[song(tn(TPT,'c5/.33 c5/.33 c5/.34 g5/2',190,.7,120,.8,.4),tn(BRASS,'-/1 c4+e4+g4/2',190,.7,120,.8,.4),dr('ssskc',190,.3333,.6))],-14.5,1.7)
# ---- the band, and everybody else who plays
put('brass',[song(tn(BRASS,a,150,.8,122),tn(TUBA,b,150,.7,120),dr('k.s.k.s.c.......',150,.25,.8)) for a,b in (('g4+c5+e5/.5 g4+c5+e5/.5 a4+d5+f5/.5 b4+d5+g5/.5 c5+e5+g5/2','c3/1 g2/1 c2/2'),('e5+c5/.33 e5+c5/.33 e5+c5/.34 g5+d5/1 c5+e5+c6/2','c3/1 g2/1 c2/2'),('c5+e5/.5 d5+f5/.5 e5+g5/1 g4+b4+d5+g5/2','c3/1 e3/1 g2/2'))],-14,2.4)
put('march',[song(tn(TPT,'c5/.75 d5/.25 c5/1 a4/1 a4/.75 g4/.25 a4/.75 bb4/.25 a4/2',132,.7,118),tn(BRASS,'a4/.75 bb4/.25 a4/1 f4/1 f4/.75 e4/.25 f4/.75 g4/.25 f4/2',132,.45),tn(TUBA,'f2/1 c3/1 f2/1 c3/1 f2/1 c3/1 f2/1',132,.7),dr('k.h.s.hsk.h.s.hsk.h.s.hskc......',132,.25,.7))],-14,3.6)
put('gallop',[song(tn(BRASS,'d5/.5 f5/.5 e5/.5 d5/.5 g5/1 g5/1 g5/.5 a5/.5 e5/.5 f5/.5 d5/1 d5/1 d5/.5 f5/.5 e5/.5 d5/.5 c5/.5 c6/.5 b5/.5 a5/.5 g5/.5 f5/.5 e5/.5 d5/.5 c5/1',208,.7,118,.8,.15),tn(PICC,'d6/.5 f6/.5 e6/.5 d6/.5 g6/1 g6/1 g6/.5 a6/.5 e6/.5 f6/.5 d6/1 d6/1',208,.25,100,.8,.1),tn(TUBA,'g2/1 g3/1 c3/1 g3/1 c3/1 g3/1 g2/1 g3/1 g2/1 g3/1 c3/1 g3/1 g2/1 g3/1 c3/1',208,.6),dr('k.s.k.s.k.s.k.s.k.s.k.s.k.s.kc',208,.5,.6))],-14,4.6)
put('sports',[song(tn(TPT,'c5/.25 c5/.25 c5/.5 c5/.25 c5/.25 c5/.5 c5/.25 c5/.25 f5/.5 g5/.5 a5/.5 c5/.25 c5/.25 c5/.5 c5/.25 c5/.25 f5/.5 a5/.25 a5/.25 g5/.5 e5/.5 c5/.5 f5/1',150,.75,120,.7,.15),tn(BRASS,'-/3 f4+a4/.5 f4+a4/.5 f4+a4/.5 -/1.5 f4+a4/.5 e4+g4/.5 e4+g4/.5 e4+g4/.5 f4+a4+c5/1',150,.5),tn(TUBA,'f2/.5 f3/.5 f2/.5 f3/.5 f2/.5 f3/.5 f2/.5 f3/.5 f2/.5 f3/.5 f2/.5 f3/.5 c3/.5 c3/.5 c3/.5 f2/1',150,.5),dr('k.s.k.s.k.s.k.s.k.s.k.s.k.s.kc',150,.25,.6))],-14,4.)
put('waltz',[song(tn(STR,'d4/1 f#4/1 a4/1 a4/2 a5/.5 -/.5 a5/.5 -/1.5 f#5/.5 -/.5 f#5/.5 -/1.5',178,.8,112,.95,.4),tn(HARP,'-/3 d3/1 f#4+a4/1 f#4+a4/1 d3/1 f#4+a4/1 f#4+a4/1 d3/1 f#4+a4/1 f#4+a4/1',178,.6),tn(CEL,'-/5 a6/.5 -/.5 a6/.5 -/1.5 f#6/.5 -/.5 f#6/.5',178,.3))],-16.5,4.4)
put('lullaby',[song(tn(MBOX,'e5/.5 e5/.5 g5/2 e5/.5 e5/.5 g5/2 e5/.5 g5/.5 c6/1 b5/1 a5/1 a5/1 g5/1.5',150,.9,100,.95,1.2),tn(HARP,'-/1 c4/1 e4+g4/1 -/1 c4/1 e4+g4/1 -/1 c4/1 e4+g4/1 -/1 g3/1 f4+b4/1',150,.35,80))],-18.5,5.2)
put('rock',[song(tn(DIST,'e2+b2+e3/.75 e2+b2+e3/.25 g2+d3+g3/.5 a2+e3+a3/1 e2+b2+e3/.5 a#2+f3/.25 a2+e3/.75 g2+d3+g3/.5 e2+b2+e3/2',138,.8,125,.92,.3),tn(33,'e2/.75 e2/.25 g2/.5 a2/1 e2/.5 a#2/.25 a2/.75 g2/.5 e2/2',138,.7),dr('k.h.s.hkk.k.s.hhk...c...',138,.25,1.))],-13,3.9)
put('club',[song(tn(SYB,'c2/.5 -/.25 c2/.25 -/.5 c2/.5 eb2/.5 -/.25 eb2/.25 -/.5 f2/.5 c2/.5 -/.25 c2/.25 -/.5 c2/.5 bb1/.5 -/.25 bb1/.25 g1/1',128,.8,120,.8,.1),tn(SAW,'-/.5 c4+eb4+g4/.25 -/.75 c4+eb4+g4/.25 -/.75 c4+eb4+ab4/.25 -/.75 c4+f4+a4/.25 -/.75 c4+eb4+g4/.25 -/.75 d4+g4+bb4/.5',128,.35,110,.7,.2),dr('k.h.k.h.k.h.k.h.k.h.k.h.k.h.k.h.|....p.......p.......p.......p...',128,.25,1.))],-13,4.)
put('electro',[song(tn(SAW,'c5/.25 g5/.25 c6/.25 g5/.25 bb4/.25 f5/.25 bb5/.25 f5/.25 ab4/.25 eb5/.25 ab5/.25 eb5/.25 g4/.25 d5/.25 g5/.25 b5/.25 c5+eb5+g5/1',126,.4,110,.7,.2),tn(SYB,'c2/1 bb1/1 ab1/1 g1/1 c2/1',126,.8),tn(CEL,'c6/.5 eb6/.5 d6/.5 f6/.5 eb6/.5 g6/.5 f6/.5 d6/.5 c6/1',126,.35),dr('k.h.s.h.k.h.s.h.k.....',126,.25,.8))],-14.5,3.6)
put('matsuri',[song(tn(FLU,'d5/.5 e5/.5 g5/1 a5/.5 g5/.5 e5/1 d5/.5 e5/.5 g5/.5 e5/.5 d5/.5 b4/.5 a4/1',132,.6,115,.9,.2,12),tn(SHAM,'d4/.5 d4/.5 g4/.5 g4/.5 a4/.5 g4/.5 e4/.5 e4/.5 d4/.5 e4/.5 g4/.5 e4/.5 d4/.5 b3/.5 a3/1',132,.6),dr('x..xx.x.x..xx.x.x..xx.x.x...x',132,.25,.8),dr('..b...b...b...b...b...b...b.',132,.25,.25))],-14,3.9)
put('parade',[song(tn(XYL,'c6/.5 e6/.5 g6/.5 e6/.5 f6/.5 d6/.5 b5/.5 g5/.5 c6/.5 e6/.5 g6/.5 c7/.5 a6/.5 f6/.5 g6/1',140,.5,110,.7,.2),tn(BRASS,'c5+e5/1.5 g4+c5/.5 a4+d5/1 g4+b4/1 c5+e5/1.5 e5+g5/.5 f5+a5/1 e5+g5+c6/1',140,.6,112),tn(TUBA,'c3/1 g2/1 d3/1 g2/1 c3/1 e3/1 f2/.5 g2/.5 c2/1',140,.6),dr('k.hhs.hhk.hhs.hhk.hhs.hhk.s.c',140,.25,.7),tn(GLK,'-/4 g7/.5 e7/.5 c7/.5 g6/.5',140,.3))],-14.5,4.2)
put('phoneBand',[song(tn(TPT,'e5/.5 g5/.5 b5/.5 e6/.5 b5/.5 g5/.5 e5/.5 g5/.5 b5/1',170,.6,118,.7,.2),tn(CLAR,'e4/.5 g4/.5 b4/.5 e5/.5 b4/.5 g4/.5 e4/.5 g4/.5 b4/1',170,.5),tn(TUBA,'e3/1 b2/1 e3/1 b2/1 e2/1',170,.6),dr('k.s.k.s.k.s.kc',170,.5,.6),tn(XYL,'-/5 e6/.5 g6/.5 b6/.5 e7/1',170,.35))],-15,3.)
L={}
def eng(i,d,lo,s=0,hi=5200): x=p(steady(i,(d+.4)*2**(s/12)+.05,lo),s); return loop(norm(flat(flt(x,38,hi),.7,9000)),.35)
def trim(*xs): n=min(len(x) for x,_ in xs); return norm(sum(x[:n]*g for x,g in xs))
def drone(d,f,h): n=int(d*SR); t=np.arange(n)/SR; k=round(f*d)/d; return norm(sum(a*np.sin(2*np.pi*k*(i+1)*t) for i,a in enumerate(h)))
L['ufoL']=(trim((drone(3.,220,(1,.4,.2))*(1+.5*np.sin(2*np.pi*6*np.arange(int(3*SR))/SR)),.4),(drone(3.,111,(1,.6,.3)),.5),(loop(flt(noise(3.4,400,3000),400,3000),.4),.12)),-23)
L['vacL']=(trim((eng(271460,3.,80,0,8000),.9),(eng(50764,3.,80,2,8000),.35)),-20)
L['fanL']=(trim((eng(398820,3.,60,0,7000),.6),(eng(344887,3.,80,2,7000),.7)),-20)
L['windL']=(loop(norm(mix((flat(flt(steady(344887,4.6,60),110,5000),.5),0,.8),(flat(flt(steady(422866,4.6,100),200,4000),.5),0,.45)))),-17.5)
L['hoseL']=(trim((eng(387955,3.,100,-3,9000),.7),(eng(395105,3.,60,-2,8000),.7)),-17)
L['rainL']=(loop(norm(flat(flt(steady(382752,5.,200),250,9000),.5))),-20)
L['quakeL']=(loop(norm(mix((flt(R.standard_normal(int(4.*SR)),26,120),0,.9),(flat(flt(p(steady(431390,2.6,30),-7),30,400),.6)[:int(4.*SR)],0,.4),(flat(flt(steady(51105,3.9,300),300,6000),.6),0,.12)))),-16)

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
