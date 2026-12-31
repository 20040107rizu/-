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
def low(s=0,d=.35): return dec(flt(p(c(400997,.5,n=0),s),35,220),d*.4)     # real deep thump
tk=[inst(TAIKO,k,.3,.9,120) for k in (45,48,52,55)]
S={}; LVL={}
def put(n,xs,lv=-16,mx=None): S[n]=[fade(np.asarray(x[:int(mx*SR)] if mx else x),.001,.04) for x in xs]; LVL[n]=lv
W9=[406270,406271,406272,406273,406274,406275,406276,406277,406278]; J=lambda a:R.uniform(-a,a)
# ---- interface: a wooden tag, a lacquer button, a sliding door, paper --------------------------------
put('down_tag',[room(mix((p(c(W9[i],.16),4+J(1)),0,.9),(flt(p(c(W9[i+3],.1),11),900),.004,.35),(flt(c(420117,.05,at=1+i),1500),0,.12)),.12) for i in range(5)],-20,.28)
put('up_tag',[room(mix((p(c(W9[i+4],.12),9+J(1)),0,.6),(flt(c(W9[i],.06),2500),.012,.3)),.1,.08) for i in range(5)],-25,.22)
put('down_go',[room(mix((p(c(W9[i],.25),-5),0,.7),(dec(tk[1],.12),0,.8),(p(c(383201,.2),-3),.0,.25),(flt(c(166963,.12),700),.004,.25)),.2) for i in range(4)],-15,.5)
put('up_go',[room(mix((dec(inst(WOOD,72+i,.1,.3),.08),0,.5),(p(c([166971,166972,166975,166963][i],.25),2),.0,.65),(c(389690,.18),.0,.3)),.2) for i in range(4)],-16,.5)
put('down_slide',[mix((flt(p(c(432422,.12,at=2+i*1.7),2),500,7000),0,.6),(p(c(W9[i],.08),7),.01,.5)) for i in range(4)],-22,.25)
put('up_slide',[mix((p(c(W9[i+5],.12),3),0,.8),(flt(c(420117,.05,at=3+i),1200),0,.2)) for i in range(4)],-23,.22)
put('down_paper',[mix((flt(c(426815,.22,n=i),400),0,.8),(p(c(W9[i],.06),12),0,.25)) for i in range(3)],-22,.3)
put('up_paper',[mix((flt(c(405320,.22,n=i),500),0,.7),(c([397608,397609,397608][i],.2),.03,.4)) for i in range(3)],-22,.35)
put('deny',[room(mix((p(c(W9[i],.2),-9),0,.9),(p(c(W9[i+2],.2),-11),.11,.8),(dec(inst(SHAM,45,.1,.2),.06),0,.4))) for i in range(2)],-18,.5)
put('pickNeta',[room(mix((c([166963,166975][i],.25),0,.6),(inst(SHAM,[57,64,69],.4,.5,roll=.03),.02,.5),(p(c(273868,.2),3),.05,.3),(dec(tk[2],.1),0,.5)),.3,.2) for i in range(2)],-15,1.1)
put('wipe',[mix((sweep(c(389805,.5,at=.1*i),500,2600,1.2)*np.hanning(int(.5*SR)),0,.8),(sweep(noise(.46,200,9000),300,3000)*np.hanning(int(.46*SR)),0,.4),(flt(c(420117,.35,at=2+i),600)*np.hanning(int(.35*SR)),.08,.2),(p(c(W9[i],.1),1),.40,.3)) for i in range(3)],-20,.62)
put('gate',[room(mix((sweep(c(389805,.9,at=.1),300,2200,1.4)*swell(.9,.6),0,.6),(flt(p(c(432422,.8,at=3),-6),120,3500),.05,.55),(p(c(264135,.6),-2),.1,.25),(p(c(406270,.3),-7),.72,1.),(dec(tk[0],.3),.72,.7),(c(398496,1.4),.3,.22),(c(399234,1.8,at=.2),.5,.12)),.5,.25)],-14,2.6)
put('count',[room(mix((p(c(W9[i],.2),8+J(.3)),0,.6),(dec(inst(WOOD,79+i,.1,.4),.05),0,.8),(p(c(W9[i+4],.12),14),.0,.35),(flt(tk[3],60,900)[:9000],0,.3)),.35,.22) for i in range(3)],-15,.6)
put('go',[room(mix((tk[1],0,.9),(low(-2),0,.6),(inst(SHAM,[45,52,57,64],.5,.6,roll=.012),.0,.5),(c([389458,402203,402204][i],.4),.0,.35),(p(c(W9[i],.2),5),0,.4)),.5,.25) for i in range(3)],-12,1.3)
# ---- driving ---------------------------------------------------------------------------------------------
put('chirp',[mix((dec(flt(p(c(j,.32,n=k),q),500,8000),.12,.03),0,.8),(flt(p(c(432422,.12,at=1+i*2.3),-3),200,3000),0,.4),(low(6,.1),0,.4),(dec(flt(c(398886,.14,at=i*2+1),900),.05),.0,.3)) for i,(j,k,q) in enumerate([(367434,0,2),(426021,0,1),(79014,0,-5),(79014,1,-3),(367434,1,4),(267904,0,-7)])],-19,.4)
put('grip',[mix((low(3+i,.16),0,.9),(p(c(405705,.25),-2+i),0,.5),(flt(c([402203,402204,402209,395265,389690][i],.24),500),.0,.35),(flt(c(398886,.12,at=2+i),1200),.03,.25)) for i in range(5)],-18,.4)
put('tier',[mix((dec(inst(MAR,72,.1,.5),.12),0,.6),(dec(inst(KOTO,84,.1,.6),.16),.0,.5),(p(c(404477,.3),2+i),0,.16),(flt(p(c(389432,.2),7),2500),.0,.2)) for i in range(3)],-20,.6)
put('flip',[mix((c([395264,395265,395266,395342][i],.35),0,.6),(sweep(noise(.3,200,9000),600,3800)*np.hanning(int(.3*SR)),0,.4),(low(1,.2),.1,.7),(p(c([267904,79014,367434,426021][i],.25,n=1),1),.09,.35),(dec(tk[3],.1),.1,.5)) for i in range(4)],-15,.55)
put('rail',[mix((c([389432,404477,395264,398396][i],.3),0,.4),(p(c(420356,.35,n=i),4),0,.5),(low(4,.16),0,.7),(flt(c(396240,.25,at=.3*i),2000),0,.3)) for i in range(4)],-15,.5)
put('teeter',[mix((rev(dec(inst(SHAKU,81,.5,.3),.35))[:int(.4*SR)],0,.35),(dec(p(c(264135,.8),-4),.4,.2),.02,.7),(dec(p(c(264154,.45),-7),.2,.1),.25,.6),(dec(tk[0],.25),0,.8),(flt(c([344407,343878,333396][i],.5),200),.0,.35),(flt(c(273870,.3),500),.4,.12)) for i in range(3)],-13,1.1)
put('save',[mix((tk[1],0,1.),(low(-3,.4),0,.8),(inst(ORCH,57+[0,3,5][i],.25,.5),0,.4),(p(c(420356,.6),2),0,.22),(dec(inst(CYM,60,.1,1.,bank=0),.3),0,.08),(inst(KOTO,[69,72,76,81,84],.3,.9,roll=.035),.04,.42),(c([389458,402245,402238][i],.5),0,.3)) for i in range(3)],-11,1.6)
put('near',[mix((sweep(c([395368,395342,402657,402209,59995,389690][i],.3),900,4200,1.6),0,.7),(sweep(noise(.26,300,12000),4200,700)*np.hanning(int(.26*SR)),0,.7),(p(c([387957,429148][i%2],.4),3),.02,.12),(flt(low(2,.1),40,300),.05,.35)) for i in range(6)],-17,.42)
put('wasabi',[mix((p(c([198374,54505][i%2],.7),2-i),.0,.35),(sweep(noise(.7,400,14000),700,7000)*np.exp(-np.arange(int(.7*SR))/SR/.25),0,.5),(c(434143,.25),0,.6),(low(0,.3),0,.7),(inst(ORCH,60,.12,.4),0,.3),(dec(flt(c(405753,.6),1500),.2),0,.3)) for i in range(2)],-12,1.)
put('ikura',[mix((dec(inst(MAR,60,.08,.5),.13),0,.7),(dec(inst(KOTO,72,.08,.5),.10),0,.28),(flt(p(c([273868,273869,273870,410335,388284][i],.16),-2+i*.7),300),0,.35),(flt(c(371914,.12),200,2500),0,.2)) for i in range(5)],-21,.42)
put('combo',[mix((dec(inst(KOTO,60,.1,.8),.22),0,.8),(dec(inst(MAR,72,.1,.4),.1),0,.25),(flt(p(c(404477,.2),0),1500),0,.08)) for i in range(3)],-21,.7)
put('comboEnd',[mix((dec(inst(SHAM,57,.1,.3),.09),0,.5),(dec(inst(SHAM,52,.1,.3),.1),.1,.5),(flt(p(c(389432,.3),-5),300,3500),0,.3)) for i in range(2)],-21,.5)
# plates: heavier china, more of it, richer room, a bell and finally gold
CL=[389432,406717,406718,406719,394911,418513]
put('plate0',[mix((p(c(389432,.3),1+i-2),0,.7),(p(c(W9[i],.12),-2),0,.4),(flt(c(406717,.2,n=i),800),.03,.2)) for i in range(5)],-19,.35)
put('plate1',[mix((p(c([406717,406718,406719,389432,406717][i],.4,n=i),0),0,.7),(p(c(W9[i],.14),-4),0,.5),(low(5,.1),0,.4),(dec(inst(MAR,76,.1,.4),.1),0,.2)) for i in range(5)],-17,.5)
put('plate2',[mix((p(c([406718,406719,418513,406718,406719][i],.5,n=i),-2),0,.7),(p(c(W9[i],.2),-6),0,.6),(low(2,.2),0,.7),(dec(tk[2],.12),0,.4),(dec(inst(KOTO,[76,81],.1,.7,roll=.05),.25),.02,.3)) for i in range(5)],-14.5,.8)
put('plate3',[mix((p(c([406719,418513,394911,406718][i],.7,n=i),-4),0,.7),(p(c(W9[i],.25),-9),0,.7),(low(-1,.35),0,.9),(dec(tk[1],.25),0,.6),(dec(c(421829,1.4,at=0),.4),.0,.25),(inst(KOTO,[69,76,81,84],.1,.9,roll=.04),.03,.35),(p(c(157432,.9),4),0,.12)) for i in range(4)],-12.5,1.3)
put('plate4',[mix((p(c([406719,394911,418513][i],.8,n=i),-3),0,.55),(low(-4,.5),0,1.),(tk[0],0,.8),(p(c([375530,375533,411370][i],2.2,n=0,out=1.),5),0,.32),(inst(GLK,[81,84,88,93],.1,1.,roll=.045),.05,.2),(inst(KOTO,[57,64,69,72,76,81,84,88],.1,1.,roll=.03),.0,.4),(c([400112,400113,423339][i],.7),.12,.22),(c([400115,400116,364848][i],.7),.24,.2),(dec(c(399234,1.6,at=.3),.6),.1,.18)) for i in range(3)],-11,2.2)
# ---- hazards ----------------------------------------------------------------------------------------------
put('hashiWarn',[mix((p(c(W9[i],.1),12),0,.5),(p(c(W9[i+1],.1),13),.09,.55),(p(c(W9[i+2],.1),14),.18,.65),(sweep(noise(.75,150,6000),2600,420)*swell(.75,1.4),0,.45),(rev(dec(inst(SHAKU,86,.3,.4),.3))*.8,.0,.25)) for i in range(3)],-17,.85)
put('hashiStab',[mix((p(c(W9[i],.3),-7),.02,1.),(p(c(W9[i+3],.25),-4),.035,.7),(low(-2,.35),.02,1.),(c([395265,395266,389690][i],.2),0,.5),(p(c(394911,.4,n=i),0),.05,.3),(dec(tk[0],.15),.02,.6)) for i in range(3)],-11.5,.75)
put('crash',[mix((p(c([389804,401619,420356][i],1.,n=0),-1),0,.7),(p(c(394911,.9,n=i),-2),.02,.6),(low(-3,.4),0,1.),(p(c(405705,.4),-5),0,.6),(c(418513,.8,n=i),.12,.4),(flt(c(398886,.5,at=4+i),700),.08,.2)) for i in range(3)],-11,1.3)
put('smash',[mix((p(c([401619,389804,420356,401619][i],.7,n=i),1),0,.6),(low(0,.25),0,.8),(dec(p(c([434430,434431,435414,434431][i],1.),3),.25),0,.45),(c([386379,386380,386385,386379][i],.6),.02,.45),(dec(tk[2],.12),0,.5)) for i in range(4)],-12.5,.95)
put('grab',[mix((p(c(406271,.2),-3),.0,1.),(p(c(406274,.2),1),.03,.9),(low(-4,.4),0,1.),(c(398397 if False else 402402,.4),.03,.5),(p(c(382673,.35),-2),.05,.35),(c(402245,.7),.28,.5),(dec(inst(ORCH,50,.2,.5),.3),0,.45))],-10.5,1.2)
put('fall',[mix((np.concatenate([p(norm(flt(raw(422866)[int(k*SR):int((k+.12)*SR)],250)),7-j*2.0) for j,k in enumerate(np.arange(1,2.0,.1))])*np.linspace(1,.4,sum(len(p(raw(422866)[int(k*SR):int((k+.12)*SR)],7-j*2.0)) for j,k in enumerate(np.arange(1,2.0,.1)))),0,.0),(sweep(noise(1.2,150,9000),2600,300)*np.linspace(.4,1,int(1.2*SR)),0,.5),(dec(p(c(264135,.6),3),.2),0,.4),(c(402238,.9),.02,.5),(dec(inst(SHAM,69,.1,.4),.12),0,.45),(dec(inst(SHAM,64,.1,.4),.12),.09,.45),(dec(inst(SHAM,57,.1,.6),.2),.18,.5))],-15,1.3)
put('splash',[mix((p(c(j,1.4,at=a),q),0,.8),(p(c(402402,.5),-6),0,.6),(low(-5,.5),0,.9),(p(c(388284,.9),-4),.15,.35),(p(c(273869,.4),-3),.5,.3),(p(c(273868,.4),0),.72,.22),(p(c(371914,.4),-7),.05,.5)) for j,a,q in [(410335,0,-4),(423488,3,-7),(411034,.1,-6)]],-11.5,1.7)
put('dry',[mix((c(398764,.9),0,.35),(p(c(398768,1.2),-3),.05,.45),(p(c(406336,.9),-2),.15,.45),(sweep(noise(1.4,150,4000),1400,260)*np.linspace(1,0,int(1.4*SR)),0,.3),(dec(inst(SHAKU,62,.7,.6),.6),.1,.3),(dec(p(c(264135,.7),-8),.3),.3,.35))],-15,1.7)
# ---- show pieces ----------------------------------------------------------------------------------------------
put('pinch',[mix((dec(tk[0],.2),0,.9),(dec(tk[0],.2),.2,.7),(inst(SHAM,[56,57],.1,.5),0,.5),(inst(SHAM,[56,57],.1,.5),.2,.5),(p(c(434627,.7),-2),0,.25)) for i in range(2)],-15,.9)
put('riser',[mix((sweep(noise(.77,150,14000),300,6500)*swell(.77,2.2),0,.7),(rev(p(c(375530,.77,n=0,out=.01),4)),0,.5),(rev(dec(inst(CYM,60,.1,.67),.3)),0,.3),(rev(dec(c(386380,.77),.4)),0,.3),(np.concatenate([norm(fit(dec(tk[3],.05),int(.0963*SR)),.25+.75*j/8) for j in range(8)]),0,.45))],-15,.78)
put('feverHit',[mix((low(-5,.6),0,1.),(tk[0],0,.9),(p(c(386380,.8),-3),0,.7),(p(c(418970,1.6,n=0),0),0,.45),(inst(ORCH,57,.4,.8),0,.45),(p(c(375531,2.,n=0,out=1.2),0),0,.28),(dec(inst(CYM,48,.1,1.4),.6),0,.05))],-9.5,2.4)
put('ignite',[mix((p(c([386162,386164][i],1.6),-3),0,.8),(p(c([386379,386380][i],.8),-2),0,.6),(flt(c(177888,1.6,at=2),80),.1,.4),(low(-3,.4),0,.7)) for i in range(2)],-12,1.8)
put('steam',[mix((dec(c([405753,405754,405755][i],1.6),.5,.1),0,.7),(dec(flt(noise(1.3,1500,12000)),.35),0,.35),(p(c(406073,.4),-3),.02,.2)) for i in range(2)],-17,1.6)
put('gong',[mix((p(c(375531,4.,n=0,out=2.6),-3),0,.8),(tk[0],0,.8),(low(-6,.7),0,.8),(inst(SHAKU,[64],1.2,.8),.35,.25))],-11,4.)
put('tunaLand',[mix((low(-7,.7),0,1.),(p(c(405705,.5),-9),0,.8),(p(c(402402,.6),-7),0,.6),(p(c(389804,1.2),-3),.03,.3),(tk[0],0,.7),(p(c(383201,.5),-6),0,.5),(p(c(410335,1.),-6),.05,.5),(p(c(434430,1.6),-2),0,.4))],-9,1.9)
tr=c(417660,5.5,at=1.5,out=2.); put('train',[mix((c(141273,2.2,n=0,out=1.),0,.5),(tr*np.minimum(1,np.linspace(.15,2.4,len(tr))),.4,.8),(flt(p(tr,-5),30,300),.4,.4))],-13,5.6)
put('powerDown',[mix((c(146234,1.8,n=0,out=1.),0,.6),(p(c(406270,.3),-10),0,1.),(low(-2,.3),0,.7),(np.concatenate([p(norm(raw(434344)[int((1+j*.05)*SR):int((1+j*.05+.08)*SR)]),-j*1.6)*(1-j/16) for j in range(15)]),.02,.5),(dec(c(396240,.6),.2),0,.35))],-13,2.)
put('powerUp',[mix((p(c(406272,.2),-8),0,.9),(dec(c(396240,.5,at=.5),.12),.02,.4),(p(c(406272,.2),-7),.22,.8),(flt(c(434344,1.,at=2),80)*np.minimum(1,swell(1.,.5)),.22,.35),(inst(KOTO,[69,76,81],.2,.7,roll=.05),.25,.35))],-15,1.4)
put('zone',[mix((inst(KOTO,k,.4,1.4,roll=.045),0,.7),(dec(c(415136,2.4,at=0),.9),0,.3),(dec(c(399234,2.,at=.2+i),.8),0,.12)) for i,k in enumerate([[57,60,64,69,72,76],[57,64,69,71,76,81],[52,57,64,67,69,76]])],-17,2.2)
put('bestPass',[mix((inst(TPT,[69],.12,.05),0,.3),(inst(BRASS,[69,72,76],.12,.05),0,.5),(inst(BRASS,[69,72,76],.12,.05),.16,.5),(inst(BRASS,[72,76,81],.6,.5),.32,.6),(tk[1],0,.7),(tk[1],.16,.7),(tk[0],.32,.9),(low(-3),.32,.7),(dec(c(399234,1.8,at=.2),.7),.32,.2))],-12,1.7)
# ---- people ---------------------------------------------------------------------------------------------------
put('crowdOh',[c(397317,1.9,n=0,out=.8),c(397317,1.8,at=1.6,out=.8),c(267248,1.9,n=0,out=.9),c(403057,1.8,n=0,out=.8)],-20,1.9)
put('crowdCheer',[mix((c(267246,3.,n=0,out=1.4),0,.8),(c(418897,2.6,at=.6,out=1.2),.1,.35)),mix((c(267247,3.,n=0,out=1.4),0,.8),(c(397435,2.8,at=3,out=1.2),0,.5)),mix((c(397435,3.,at=8,out=1.4),0,.8),(c(418897,2.6,at=2.2,out=1.2),.1,.35))],-17,3.)
put('crowdGasp',[mix((c(324895,1.4,n=0,out=.6),0,.8),(c([333396,333412,343878][i],.9),.02,.4)) for i in range(3)],-17,1.5)
put('crowdHello',[mix((c(421168,3.,at=2,out=1.2),0,.6),(c(381375,1.8,n=0,out=.9),.4,.25),(c(406717,.8),.9,.2))],-21,3.)
# ---- the bill --------------------------------------------------------------------------------------------------
put('print',[mix((c(345054,1.3,at=a,out=.12),0,.8),(c(378331,1.,at=1.+a,out=.1),.1,.35),(c(390864,.35,n=0),1.05,.45)) for a in (.8,2.2)],-17,1.45)
put('tick',[mix((p(c(W9[i],.06),12),0,.5),(p(c(400115,.07),6),0,.22),(dec(inst(MAR,84,.05,.2),.03),0,.3)) for i in range(5)],-24,.12)
put('register',[mix((c(209578,1.5,n=0,out=.6),0,.7),(p(c(434627,.9),3),.02,.3),(c(400112,.7),.12,.3),(c(423336,.6),.22,.25),(low(3,.12),0,.4)),mix((c(108278,1.4,n=0,out=.6),0,.7),(p(c(434627,.9),3),.02,.3),(c(400113,.7),.14,.3),(low(3,.12),0,.4))],-14.5,1.6)
put('stamp',[room(mix((p(c(j,.2),-8),0,1.),(low(-1,.25),0,.9),(flt(c(166963,.12),0+300),.0,.4),(flt(c(426815,.25,n=i),700),.03,.25),(dec(tk[1],.1),0,.5)),.3,.18) for i,j in enumerate([406270,406272,406275])],-12,.6)
put('ach',[mix((inst(KOTO,[76,81,83,88],.15,.9,roll=.06),0,.7),(dec(c(415137,1.6,at=0),.5),.1,.28),(p(c(406271,.12),6),0,.35)),mix((inst(KOTO,[72,76,81,84],.15,.9,roll=.06),0,.7),(dec(c(415137,1.6,at=0),.5),.1,.28),(p(c(406273,.12),6),0,.35))],-17,1.5)
put('unlock',[mix((p(c(432422,.4,at=4),-3),0,.4),(p(c(406270,.25),-4),.3,.9),(tk[2],.3,.6),(inst(SHAM,[57,64,69,76],.15,.8,roll=.05),.34,.6),(dec(c(399234,1.8,at=.3),.6),.34,.22),(p(c(434143,.25),0),.3,.4))],-14.5,1.9)
put('titleUp',[mix((tk[1],0,.7),(tk[1],.18,.7),(tk[0],.36,1.),(inst(BRASS,[57,64,69],.14,.05),0,.45),(inst(BRASS,[59,64,71],.14,.05),.18,.45),(inst(BRASS,[60,64,69,76],.8,.5),.36,.55),(inst(SHAKU,[81],.8,.5),.36,.35),(p(c(375533,2.,n=0,out=1.2),3),.36,.25),(inst(GLK,[81,88,93],.1,.9,roll=.05),.36,.2))],-12.5,2.4)
put('shutter',[mix((p(c(397608,.1),4),0,.6),(p(c(406277,.08),9),.0,.6),(p(c(406278,.08),6),.07,.6),(flt(c(390864,.3),1000),.1,.15))],-19,.35)
# ---- loops --------------------------------------------------------------------------------------------------------
def loop(x,xf=.25):
    n=int(xf*SR); y=x[:-n].copy(); t=np.linspace(0,np.pi/2,n); y[:n]=x[:n]*np.sin(t)+x[-n:]*np.cos(t); return y
def flat(x,k=.75,n=6000): e=env(x,n)+.02; return norm(x/e**k)
def steady(i,d,lo=200):                      # the most even, loudest stretch of a recording
    x=raw(i); n=int(d*SR); e=env(flt(x,lo),2205)[::441]; m=n//441; b=max(range(0,max(1,len(e)-m),3),key=lambda a:np.median(e[a:a+m])/(1+2*e[a:a+m].std()/(e[a:a+m].mean()+1e-6))); return x[b*441:b*441+n]
L={}
L['squeal']=(loop(norm(mix((flat(flt(steady(367434,1.5,700),350,7500),.8),0,.8),(flat(flt(p(steady(426021,1.3,700),-4),300,5000),.8),0,.35)))[:int(1.5*SR)]),-20)
L['scrape']=(loop(norm(mix((flat(flt(steady(398886,2.4),500,9000),.6),0,.7),(flat(flt(steady(420117,2.4),250,5000),.7),0,.6),(flat(flt(steady(432422,2.4),90,900),.8),0,.5)))),-22)
L['sizzle']=(loop(norm(mix((flat(flt(steady(341937,2.4),900),.5),0,.7),(flat(flt(steady(396240,2.4),2500),.4),0,.4)))),-22)
b=mix((flat(flt(steady(434344,3.6,40),45,900),.8),0,.6),(flat(flt(steady(432422,3.6),70,500),.7),0,.5))[:int(3.45*SR)]
for j in range(12): 
    q=p(c(W9[j%9],.06),-6+j%3)*.10; k=int(j*.2833*SR); b[k:k+len(q)]+=q[:len(b[k:k+len(q)])]; q=p(c(406717,.12,n=j%3),0)*.035; k=int((j*.2833+.1)*SR); b[k:k+len(q)]+=q[:len(b[k:k+len(q)])]
L['belt']=(loop(norm(b)),-24)
L['wind']=(loop(norm(mix((flat(flt(steady(422864,3.),120,5000),.6),0,.2),(flt(R.standard_normal(3*SR),90,900)*.25,0,.8)))),-22)
L['crowd']=(loop(norm(mix((flat(flt(steady(421168,6.5),150,5000),.4),0,.7),(flat(flt(steady(363712,6.1),200,6000),.4),0,.4))),.8),-27)
L['flame']=(loop(norm(mix((flat(steady(177888,3.),.4),0,.7),(flat(flt(steady(386384,1.4),200),.5),0,.0)))),-19)
B=60/150; n=int(B*8*SR); x=np.zeros(n+SR)
def add(q,t,g): k=int(t*SR); x[k:k+len(q)]+=q[:len(x)-k]*g
for b in range(8):
    add(dec(tk[0],.13),b*B,.9 if b%2==0 else .45); add(dec(tk[0],.1),b*B+B*.5,.35 if b%2==0 else 0)
    for s in range(4): add(dec(inst(WOOD,84 if s==0 else 77,.05,.1),.03),b*B+s*B/4,.20 if s==0 else .10)
    add(dec(inst(SHAM,[45,46][b//4],.08,.2),.08),b*B,.35); add(dec(inst(SHAM,[45,46][b//4],.08,.2),.06),b*B+B*.75,.25)
add(rev(dec(p(c(375530,1.5,n=0),2),.7)),B*8-1.5,.3); x[:SR]+=x[n:n+SR]; L['pinch']=(norm(x[:n]),-19)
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
