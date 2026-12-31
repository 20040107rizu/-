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

SLAP=(166963,166971,166972,166975)
def jel(k,st=0,g=1.): # flesh that has not decided where to stop: wet slap, slowed, with a wobbling band of water under it
    x=flt(p(c(SLAP[k%4],.55,n=0,out=.4),-5+st),70,2600); n=int(.55*SR); t=np.arange(n)/SR; w=flt(p(c(418853,.7,n=k,out=.4),-6+st),60,900); w=fit(w,n)*(.5+.5*np.sin(2*np.pi*(7.5+k*.6)*t+k))*np.exp(-t/.22); return mix((x,0,.55),(w,.02,.9*g),(dec(flt(p(c(102695,.4,at=2+k),-4),200,2400),.12),.0,.25))
put('ui',[mix((p(c(420735,.09,n=i),7+J(1)),0,.7),(flt(p(c(273870,.2),2+i),500),.004,.3)) for i in range(4)],-23,.2)
put('go',[mix((tk[2],0,.8),(p(c(420735,.12),-2),0,.6),(flt(p(c(386801,1.2,n=0),2),90),.02,.6))],-15,1.2)
put('no',[room(mix((p(c(420735,.2,n=i),-7),0,.9),(p(c(420735,.2,n=i+1),-9),.13,.8))) for i in range(2)],-18,.5)
put('slip',[mix((c(j,.9,n=0,out=.4),0,.8),(sweep(noise(.4,300,9000),700,2600)*np.hanning(int(.4*SR)),0,.3),(low(1,.2),.36,.8)) for j in (211004,199347)],-17,1.)
put('unlock',[mix((c(398496,1.8,n=0,out=1.),0,.5),(inst(HARP,[62,66,69,74,78,81],.2,1.,roll=.045),.05,.6),(inst(TUB,74,.2,1.4),.28,.3))],-16,1.9)
# ---- the pudding
put('jiggle',[jel(i,[0,2,-2,1,-1,3][i]) for i in range(6)],-19,.6)
put('splat',[mix((p(c(402402,.55,n=0),-4+i*1.5),0,.9),(p(c(SLAP[i%4],.6,n=0,out=.3),-7+i),.01,.8),(flt(p(c(SLAP[(i+1)%4],.4),-12),40,500),0,.7),(flt(p(c(335749,1.2,at=.2+i*.4,out=.6),-3),300),.12,.35)) for i in range(5)],-12.5,1.2)
put('collapse',[mix((low(-7,.8),0,1.),(p(c(402402,.6),-10),0,.8),(jel(0,-5),.02,.8),(p(c(SLAP[1],.8),-14),.10,.9),(jel(2,-7),.22,.7),(p(c(SLAP[3],.8),-9),.34,.7),(p(c(402402,.5),-6),.46,.5),(flt(p(c(335749,2.4,at=.3,out=1.2),-4),250),.4,.4),(inst(47,[33],.4,1.6),0,.5)),mix((low(-9,.8),0,1.),(p(c(SLAP[2],.9),-12),0,.9),(jel(1,-6),.05,.8),(p(c(402402,.6),-8),.16,.8),(jel(4,-4),.3,.7),(p(c(SLAP[0],.8),-11),.42,.7),(flt(p(c(52295,2.2,at=.5,out=1.),-5),250),.4,.4),(inst(47,[33],.4,1.6),0,.5))],-10,2.6)
put('creak',[mix((flt(p(steady(127555,1.1,200),-3+i*2),150,5000)*swell(1.1,.6)[:int(1.1*SR)][:len(p(steady(127555,1.1,200),-3+i*2))] if False else flt(steady(127555,1.1,200),150,5000)*np.linspace(.4,1,int(1.1*SR)),0,.6),(jel(i,-3),0,.6),(inst(STR,[37+i,43+i,49+i],1.,.3)*np.linspace(.2,1,int(1.3*SR))[:len(inst(STR,[37+i,43+i,49+i],1.,.3))] if False else inst(STR,[37+i,43+i,49+i],1.,.3),0,.45)) for i in range(2)],-16,1.4)
put('save',[mix((jel(1,3),0,.6),(sweep(noise(.3,200,8000),400,2600)*np.hanning(int(.3*SR)),0,.4),(inst(HARP,[64,67,71,76,79,83],.12,1.1,roll=.035),.10,.6),(inst(BRASS,[64,71,76],.3,.5),.12,.35),(tk[1],.10,.8),(c(398496,1.4,n=0,out=.9),.14,.25)),mix((jel(3,3),0,.6),(sweep(noise(.3,200,8000),400,2600)*np.hanning(int(.3*SR)),0,.4),(inst(HARP,[66,69,73,78,81,85],.12,1.1,roll=.035),.10,.6),(inst(BRASS,[66,73,78],.3,.5),.12,.35),(tk[1],.10,.8),(c(398496,1.4,n=0,out=.9),.14,.25))],-13.5,1.8)
put('puchin',[mix((p(c(257926,.3),4),0,1.),(p(c(434143,.4,n=0),2),.0,.7),(jel(0,-2),.10,.9),(p(c(402402,.5),-3),.12,.6),(inst(HARP,[69,74,78,81],.1,1.,roll=.03),.14,.5))],-11,1.5)
put('gasp',[mix((c(333397,1.2,n=0,out=.6),0,.7),(c(324895,1.2,n=0,out=.6),.02,.6)),c(264376,1.2,at=1,out=.6)],-19,1.3)
put('cherry',[mix((p(c(273869,.5),3+i*2),0,.7),(inst(12,[88-i*3],.05,.3),0,.4),(inst(12,[83-i*3],.05,.3),.12,.4)) for i in range(2)],-18,.7)
put('got',[mix((inst(HARP,[n,n+4,n+7,n+12],.1,.8,roll=.04),0,.6),(p(c(273868,.6),i*2),0,.5),(inst(TUB,n+12,.1,1.),.1,.25)) for i,n in enumerate((69,71,74))],-16,1.3)
# ---- the car
SK=raw(426021); sk=lambda a,d,w=.5: fit(SK[int(a*SR):],int(d*SR))*np.hanning(int(d*SR))**w
put('skid',[mix((flt(p(sk(a,.55),s),500,7000),0,.8),(flt(noise(.3,900,5000)*np.hanning(int(.3*SR)),900),0,.2),(low(2,.14),.02,.4)) for a,s in ((.15,0),(.35,2),(.55,-2),(.75,1),(.3,-1))],-18,.6)
put('skidLong',[mix((flt(p(fit(SK[int(.1*SR):],int(1.4*SR))*np.linspace(1,.2,int(1.4*SR)),-1),300,7000),0,.9),(flt(c(367434,1.6,n=0,out=.8),300),.05,.5))],-14,1.8)
put('crash',[mix((c(426021,2.2,at=1.35,out=1.),0,.9),(low(-6,.7),0,1.),(p(c(420356,1.6,n=0),-3),.03,.6),(p(c(402402,.6),-7),.10,.8),(jel(0,-6),.16,.7),(p(c(SLAP[1],.8),-12),.28,.8),(p(c(321143,1.8,n=0,out=1.),-4),.05,.4))],-9.5,2.6)
put('start',[mix((flt(c(339137,2.,n=0,out=.7),70),0,.9),(flt(p(c(386801,1.8,n=0,out=.7),-2),70),.05,.6),(tk[0],0,.5))],-14,2.2)
put('whoosh',[mix((p(c(j,.55,n=0),-5),0,.8),(flt(p(c(339136,1.,n=0,out=.4),-3+i),80,3500),0,.55),(sweep(noise(.45,120,5000),2200,350)*np.hanning(int(.45*SR)),0,.5)) for i,j in enumerate((402203,402209,395264,395342,402238))],-16,.9)
put('near',[mix((inst(12,[81],.05,.25),0,.5),(inst(HARP,[81,88],.05,.5,roll=.03),0,.6),(p(c(389690,.5),4),0,.35))],-19,.7)
put('horn',[flt(sat(mix((inst(BRASS,[a,b],d,.12,v=127),0,.8),(inst(TPT,[a],d,.1,v=127),0,.5)),2.5),350,3600) for a,b,d in ((66,70,.45),(69,73,.3),(63,67,.7),(57,61,.6))],-18,.9)
put('jump',[mix((c(386801,1.4,n=0,out=.6),0,.7),(sweep(noise(.9,150,9000),350,3600)*swell(.9,.5)[::-1],0,.6),(low(0,.3),0,.8),(inst(ORCH,[52],.15,.5),0,.3))],-13,1.5)
put('land',[mix((low(-6,.5),0,1.),(p(c(369981,.7,n=i),-6),0,.6),(jel(i,-4,1.3),.03,1.),(p(c(188204,.5,n=i),-3),0,.5),(flt(p(sk(.3,.4,1),0),500),.02,.35)) for i in range(3)],-12,1.2)
put('cone',[mix((p(c(146977,.35),-1),0,.8),(p(c(332661,.5),3),0,.8),(p(c(80448,.2,n=i),-4),0,.6),(p(c(79014,.4,n=i),0),.05,.3),(flt(p(c(432422,.8,n=i,out=.4),-2),300),.15,.4)) for i in range(2)],-12,1.1)
# ---- the weather
put('thunder',[mix((flt(p(c(418970,4.,n=0,out=2.5),-6),30,5000),0,.9),(flt(p(c(336007,4.,at=a,out=2.6),-9),30,1800),.15,.8),(dec(noise(.35,900,9000),.05),0,.55),(dec(noise(.5,400,6000),.09),.07,.4)) for a in (1.6,6.)],-12,4.)
put('boom',[mix((p(c(j,1.8,n=0,out=1.),-4),0,.9),(low(-6,.6),0,1.),(p(c(321143,1.5,n=i,out=.8),-5),.03,.5)) for i,j in enumerate((434430,435414,434431))],-11,2.)
put('wave',[mix((flt(p(c(166963,1.,n=0,out=.6),-6),80),0,.8),(sweep(noise(1.2,200,9000),2500,500)*swell(1.2,.6)[::-1],0,.7),(p(c(128093,1.6,at=6,out=.9),0),0,.6))],-14,1.8)
# ---- the road office
put('chime',[mix((inst(12,[76],.3,.9),0,.6),(inst(TUB,[76],.2,1.),0,.2),(inst(12,[72],.3,1.1),.32,.6),(inst(TUB,[72],.2,1.2),.32,.2))],-19,1.6)
put('alarm',[mix(*[(flt(sat(inst(80,[88],.05,.03),1.6),800,5000),k*.09,.6) for k in range(3)])],-22,.35)
put('stage',[mix((tk[0],0,1.),(inst(ORCH,[52,59],.3,.7),0,.4),(inst(BRASS,[64,71,76],.6,.6),0,.5),(sweep(noise(.7,150,9000),500,5200)*swell(.7,.7)[::-1],0,.35),(dec(inst(119,60,.2,1.8),.7),0,.08))],-14,1.8)
# ---- the guest
sc=lambda s,d=1.4:mix((p(c(387957,d,n=0,out=.8),s),0,.6),(p(c(429148,1.2,n=0,out=.6),s-3),.05,.5))
put('chase',[mix((tk[0],0,1.),(tk[0],.22,1.),(inst(STR,[36,42,48],.9,.6),0,.6),(inst(BRASS,[36,42],.9,.5),0,.5),(sc(-4),.2,.6))],-13,2.)
put('spoonUp',[mix((sc(0),0,.9),(inst(STR,[85,86],.7,.1)*np.linspace(.2,1,len(inst(STR,[85,86],.7,.1))),0,.35),(sweep(noise(.7,300,9000),500,4000)*swell(.7,1.6),0,.4))],-15,1.4)
put('spoonMiss',[mix((p(c(j,.6,n=0),-7),0,.9),(sweep(noise(.4,150,7000),2600,300)*np.hanning(int(.4*SR)),0,.7),(p(c(398396,.7),-3),.12,.35),(p(c(389432,.6),-5),.2,.4)) for j in (395265,402204)],-14,.9)
put('spoonHit',[mix((p(c(389432,.8),-8),0,.8),(p(c(406718,1.2,n=0),-9),0,.4),(jel(0,0,1.4),.03,1.),(p(c(402402,.5),-2),.02,.8),(flt(p(c(418853,.8,n=1),-2),100),.25,.5))],-12,1.3)
put('rewind',[mix((sweep(noise(.6,300,10000),900,5000)*np.hanning(int(.6*SR)),0,.5),(rev(p(c(102695,.7,at=4),5)),0,.4),(p(c(420735,.1),-4),.6,.7))],-19,.8)

L={}
def eng(i,d,lo): x=steady(i,d+.3,lo); return loop(norm(flat(flt(x,45,6500),.7,9000)),.3)
L['engine']=(norm(mix((eng(428457,2.6,60),0,.9),(flt(eng(370277,2.6,60),60,1400),0,.5))[:int(2.55*SR)]),-19)
L['road']=(loop(norm(mix((flt(np.random.default_rng(3).standard_normal(int(3.6*SR)),70,900),0,.9),(flat(flt(steady(413908,3.6,60),60,1200),.7),0,.5)))),-22)
L['wind']=(loop(norm(mix((flat(flt(steady(280205,4.2,60),120,5000),.5),0,.8),(flat(flt(steady(422866,4.2,100),200,4000),.5),0,.4)))),-20)
L['rain']=(loop(norm(flat(flt(steady(382752,6.,200),250,9000),.5))),-22)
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
