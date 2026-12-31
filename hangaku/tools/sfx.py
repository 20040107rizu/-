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

SLAP=(166963,166971,166972,166975); TP=(369915,245194,245200,245199,223374,422727); SG=328768
han=lambda d,k=.5:np.hanning(int(d*SR))**k
def tape(i,d,s=0): return flt(p(c(TP[i%6],d,n=i%3),s),700,11000)
# ---- the menus: price gun clicks and paper
put('ui',[mix((p(c(SG,.09,n=i),8+J(1)),0,.7),(flt(p(c(273870,.2),2+i),500),.004,.25)) for i in range(4)],-23,.2)
put('go',[mix((tk[2],0,.8),(p(c(SG,.2,n=0),-2),0,.7),(tape(1,.3,2),.03,.4),(low(0,.2),0,.5)),],-14,1.)
put('no',[room(mix((p(c(420735,.2,n=i),-7),0,.9),(p(c(420735,.2,n=i+1),-9),.13,.8))) for i in range(2)],-18,.5)
put('slip',[mix((c(j,.9,n=0,out=.4),0,.8),(sweep(noise(.4,300,9000),700,2600)*np.hanning(int(.4*SR)),0,.3),(low(1,.2),.36,.8)) for j in (211004,199347)],-17,1.)
put('unlock',[mix((c(398496,1.8,n=0,out=1.),0,.5),(inst(HARP,[62,66,69,74,78,81],.2,1.,roll=.045),.05,.6),(inst(TUB,74,.2,1.4),.28,.3),(inst(BRASS,[62,69,74],.3,.6),.28,.3))],-15,1.9)
# ---- the gun: spring, air, strip of paper leaving
put('shot',[mix((p(c(SG,.16,n=i%4),1+J(1.2)),0,1.),(dec(flt(p(c(431837,.3,n=0),3+i*.5),500,9000),.035),0,.5),(sweep(noise(.12,900,12000),6500,1500)*np.linspace(1,0,int(.12*SR))**2,0,.5),(tape(i,.07,5),.006,.45),(low(6+J(2),.09),0,.5)) for i in range(8)],-17.5,.26)
put('dry',[mix((p(c(390620,.09,n=i),4),0,.7),(p(c(SG,.05,n=i),12),.0,.3)) for i in range(3)],-24,.12)
put('reload',[mix((p(c(414827,.35,n=1),2),0,.6),(tape(1,.42,0)*np.linspace(.3,1,int(.42*SR))[:len(tape(1,.42,0))],.10,.55),(p(c(386842,.3,n=1),3),.42,.35),(p(c(431448,.25),2),.44,.5))],-18,.85)
put('loaded',[mix((p(c(SG,.12,n=1),-3),0,.8),(p(c(390620,.14,n=0),-2),.0,.7),(low(5,.1),0,.5),(inst(12,[88],.03,.15),.02,.15)) for i in range(2)],-18,.3)
# ---- the stick. air is squeezed out, paper meets film, the tray answers from below
def stick(i,w): # w: weight 0 light .. 2 bullseye
    th=mix((dec(flt(p(c(SLAP[i%4],.2,n=0),[3,0,-3][w]+J(1)),180,7000),.05+.02*w),.006,.9),(dec(p(c(431448,.2,n=i%2),[2,-1,-4][w]),.06),.004,.7),(low([5,1,-3][w]+J(1),[.08,.13,.22][w]),.006,[.45,.75,1.1][w]))
    film=dec(flt(p(c([389667,389548,399333][i%3],.12,n=i),2),1800,12000),.03); suck=(sweep(noise(.035,800,9000),900,6000)*swell(.035,1.5))
    return mix((suck,0,.55),(th,.028,1.),(film,.036,[.25,.3,.35][w]),(tape(i+2,.05,7),.030,[.35,.3,.3][w]))
put('hit0',[stick(i,0) for i in range(6)],-17,.3)
put('hit1',[stick(i,1) for i in range(6)],-15,.36)
put('hit2',[mix((stick(i,2),0,1.),(p(c(389432,.3),5+i%3),.03,.16)) for i in range(6)],-12.5,.5)
put('snipe',[mix((stick(i,2),0,1.),(dec(flt(p(c(431837,1.,n=0,out=.6),-3),200,7000),.22),.02,.5),(low(-5,.5),.03,.8),(sweep(noise(.5,200,9000),3800,400)*np.linspace(1,0,int(.5*SR))**1.5,.03,.3)) for i in range(3)],-11.5,.9)
put('ping',[mix((dec(inst(MAR,72,.1,.5),.10),0,.6),(dec(inst(GLK,84,.1,.6),.16),.0,.22),(dec(p(c(137774,.1,n=0),0),.03),0,.10)) for i in range(2)],-22,.5)
put('coin',[mix((p(c([400115,400112,400113,422671][i],.5,n=0),i*.7),0,.6),(p(c([400116,400113,422670,400115][i],.4,n=0),3),.045,.4)) for i in range(4)],-23,.5)
put('regi',[mix((p(c(264346,.10,n=0),-2),0,.35),(p(c(85645,.7,n=0),0),.10,.6),(p(c(388547,.5,n=0),2),.14,.4),(inst(GLK,[84,91],.05,.8),.10,.4),(p(c(426363,.3,n=0),4),.05,.5)) for i in range(2)],-15,1.1)
put('miss',[mix((dec(flt(p(c(332661,.3,n=0),4+i),100,3000),.07),0,.8),(dec(flt(p(c(389432,.2),-6-i),200,3000),.05),0,.4),(tape(i,.1,-2),.02,.3)) for i in range(3)],-19,.4)
put('teika',[mix((inst(BRASS,[52,53],.22,.2),0,.6),(inst(80,[45],.22,.05),0,.12),(tk[0],0,.7),(p(c(402402,.4),-6),0,.4)) for i in range(2)],-13,.8)
put('double',[mix((p(c(394911,.8,n=i),-2),0,.6),(low(-4,.4),0,.9),(inst(BRASS,[50,51,56],.3,.4),.02,.45),(p(c(420356,.6,n=i),-3),.0,.5),(p(c(85645,.7,n=1),-4),.15,.3)) for i in range(2)],-12.5,1.2)
put('boss',[mix((stick(1,2),0,.8),(tk[0],.03,1.),(low(-7,.6),.03,1.),(inst(ORCH,[41,42],.3,.8),.05,.6),(p(c(375531,2.,n=0,out=1.2),-5),.05,.25),(inst(STR,[84,85,90],.7,.5),.10,.3))],-10,2.)
put('bossIn',[mix((tk[0],0,1.),(tk[0],.26,1.),(inst(STR,[36,42],1.0,.6),0,.6),(inst(BRASS,[36,42,48],.8,.5),.26,.5),(p(c(192761,1.,n=0,out=.6),-5),.0,.25))],-13,1.9)
put('step',[mix((dec(flt(p(c(332661,.2,n=i),1),60,1500),.06),0,.9),(dec(flt(p(c(146977,.2),2+i),300,3000),.03),0,.2)) for i in range(4)],-23,.2)
put('want',[mix((sweep(noise(.16,300,7000),500,2600)*han(.16),0,.5),(dec(inst(MAR,[64+i*2],.05,.3),.06),.05,.5),(dec(inst(MAR,[69+i*2],.05,.3),.07),.12,.5)) for i in range(3)],-21,.45)
put('tick',[mix((dec(inst(WOOD,86,.05,.15),.025),0,.8),(p(c(406270,.06),12),0,.3)) for i in range(2)],-23,.1)
put('sold',[mix((p(c(389667,.3,n=i),2),0,.35),(inst(HARP,[72+i,76+i,79+i,84+i],.08,.7,roll=.03),.02,.55),(p(c([400112,400113,400115][i],.4,n=0),1),.10,.35)) for i in range(3)],-17,.9)
put('stolen',[mix((c([402203,402209][i],.35,n=0),0,.6),(p(c(389667,.3,n=i),-3),.05,.4),(inst(56,[58,54],.09,.2,roll=.12),.10,.4),(inst(56,[53],.3,.2),.32,.4)) for i in range(2)],-16,.95)
put('combo',[mix((inst(BRASS,[67,71,74,79],.25,.5),0,.5),(tk[2],0,.8),(p(c(386380,.7),-2),0,.4),(inst(HARP,[79,83,86,91],.05,.7,roll=.02),.02,.4))],-14,1.2)
put('break',[mix((p(c(394911,.6,n=i),2),0,.4),(inst(56,[60-i,56-i],.1,.2,roll=.1),0,.3),(low(0,.2),0,.6)) for i in range(2)],-19,.7)
put('event',[mix((tk[0],0,1.),(tk[1],.13,.8),(tk[0],.26,1.),(inst(ORCH,[52,59],.3,.7),.26,.4),(inst(BRASS,[52,59,64],.6,.5),.26,.45),(sweep(noise(.5,150,9000),500,5200)*swell(.5,.7)[::-1],.26,.35))],-13,1.7)
put('riser',[mix((sweep(noise(.77,150,14000),300,6500)*swell(.77,2.2),0,.7),(rev(p(c(375530,.77,n=0,out=.01),4)),0,.5),(np.concatenate([norm(fit(dec(tk[3],.05),int(.0963*SR)),.25+.75*j/8) for j in range(8)]),0,.45))],-15,.78)
put('fever',[mix((low(-5,.6),0,1.),(tk[0],0,.9),(p(c(386380,.8),-3),0,.7),(inst(ORCH,57,.4,.8),0,.45),(p(c(375531,2.,n=0,out=1.2),0),0,.28),(inst(BRASS,[69,73,76,81],.7,.6),0,.5),(c(182571,2.,n=0,out=1.),.05,.4))],-9.5,2.6)
put('gold',[mix((inst(GLK,[84,88,91,96],.05,1.2,roll=.05),0,.5),(inst(CHOIR,[69,73,76],.9,.8),0,.4),(inst(HARP,[69,73,76,81,85,88,93],.1,1.,roll=.03),0,.5))],-15,2.)
put('drop',[mix((low(-6,.5),0,1.),(p(c(405705,.4),-6),0,.6),(p(c(389432,.6),-5),0,.4),(tk[0],0,.8),(p(c(402402,.5),-7),.01,.5)) for i in range(2)],-13,1.)
put('rush',[mix((c(350425,2.2,n=0,out=1.),0,.6),(c(418705,1.6,n=0,out=.6),0,.35),(tk[0],0,.8),(tk[0],.2,.8),(tk[0],.4,.9))],-12,2.4)
put('heart',[mix((low(-4,.18),0,1.),(low(-6,.2),.17,.8)) for i in range(2)],-17,.5)
put('count',[mix((inst(WOOD,76,.05,.2),0,.6),(tk[3],0,.6),(p(c(264346,.12,n=0),-5),0,.3))],-16,.5)
put('end',[mix((inst(ORCH,[45,52,57],.5,1.),0,.5),(tk[0],0,1.),(low(-7,.8),0,1.),(p(c(414820,2.4,n=0,out=1.2),-2),.15,.6))],-10,2.9)
put('stamp',[mix((p(c(166963,.3),-7),0,.7),(p(c(431448,.3),-5),0,.8),(low(-2,.3),0,1.),(tk[1],0,.6))],-12,.7)
put('drum',[np.concatenate([norm(fit(dec(tk[2],.05),int(.06*SR)),.35+.65*j/14) for j in range(14)])],-17,1.)
put('chime',[mix((inst(12,[72],.25,.7),0,.6),(inst(12,[76],.25,.7),.22,.6),(inst(12,[79],.25,.8),.44,.6),(inst(12,[84],.3,1.2),.66,.6))],-20,2.1)
put('cheer',[c(182571,2.2,n=0,out=1.),c(267247,2.4,n=0,out=1.2)],-18,2.5)
L={}
L['hum']=(loop(norm(mix((flat(flt(steady(200978,4.2,60),50,1800),.5),0,.8),(flat(flt(steady(434344,4.2,60),60,1500),.5),0,.4)))),-30)
L['crowd']=(loop(norm(flat(flt(steady(346960,6.,200),200,5000),.4)),.6),-24)
L['belt']=(loop(norm(flat(flt(p(steady(148957,4.2,60),-4),80,1600),.6))) if False else loop(norm(flat(flt(steady(413908,3.6,60),90,1500),.7))),-30)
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
