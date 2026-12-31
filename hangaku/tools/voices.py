# Finishes the voice takes: trims, cleans, compresses, levels and packs them. voices.py <takes dir> <voices.json> <out.wav> <out.json>
import sys,json,os,re,subprocess; import numpy as np, soundfile as sf, librosa, pyloudnorm
from scipy import signal as sg
SR=44100; D,V,O,J=sys.argv[1:5]; R=np.random.default_rng(3)
def brisk(x,r):
    if r<1.02: return x
    q=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={r:.3f}','-f','f32le','-'],input=x.astype('float32').tobytes(),capture_output=True,check=True).stdout
    return np.frombuffer(q,'float32').astype(float).copy()
def eq(x,f,g,q=1.): A=10**(g/40); w=2*np.pi*f/SR; a=np.sin(w)/(2*q); b=np.array([1+a*A,-2*np.cos(w),1-a*A]); d=np.array([1+a/A,-2*np.cos(w),1-a/A]); return sg.lfilter(b/d[0],d/d[0],x)
def comp(x,th=-24,ra=3.2,at=.004,re=.09):
    e=np.abs(x); y=np.zeros_like(e); a,r=np.exp(-1/(at*SR)),np.exp(-1/(re*SR)); s=0.
    for i in range(0,len(e),8): m=e[i:i+8].max(); k=a**8 if m>s else r**8; s=m+(s-m)*k; y[i:i+8]=s
    d=20*np.log10(y+1e-6); return x*10**(np.minimum(0,(th-d)*(1-1/ra))/20)
def loud(x):
    m=pyloudnorm.Meter(SR,block_size=.1); y=np.pad(x,(0,max(0,int(.45*SR)-len(x)))); w=y.copy()
    for f in m._filters.values(): w=f.apply_filter(w)
    c=np.r_[0,np.cumsum(w*w)]; k=int(.3*SR); e=(c[k:]-c[:-k])/k; return -0.691+10*np.log10(np.percentile(e,92)+1e-12)
TONE={'musen':[(200,2,.8),(1700,3,.8),(3000,2.5,.8)],'tencho':[(260,1.5,.8),(2400,3,.8)],'housou':[(300,-4,1),(1500,3,.7),(3400,3,.8)],'obasan':[(300,-1.5,1),(2800,3,.8)]}; LV={'musen':-15.5,'tencho':-15,'housou':-18,'obasan':-17}
def alien(x):                                 # a throat much larger than the person: the voice over its own shadow
    n=int(.25*SR); y=np.pad(x,(0,n)).astype('float32'); lo=librosa.effects.pitch_shift(y,sr=SR,n_steps=-6); l2=librosa.effects.pitch_shift(y,sr=SR,n_steps=-3); z=.62*y+.55*l2+.5*lo; o=z.copy()
    for d,g in ((.041,.22),(.073,.16),(.119,.1)): k=int(d*SR); o[k:]+=z[:-k]*g
    return o
HEAD=lambda:[np.zeros(int(.1*SR)),np.r_[.9,-.9,np.zeros(int(.25*SR))]]; F={}; M={}; miss=[]   # one file for the cast, one per chapter for the headlines and the officer
G0=json.load(open(V)); P=[(ch,k,i,t) for ch,G in G0.items() for k,L in G.items() for i,t in enumerate(L)]; 
for ch,k,i,t in P:
            f=f'{D}/{k}.wav' if i is None else f'{D}/{k}_{i}.wav'; cap=t
            if not os.path.exists(f): miss.append(os.path.basename(f)[:-4]); continue
            x,r=sf.read(f); x=x if x.ndim==1 else x.mean(1); x=sg.resample_poly(x,SR,r) if r!=SR else x; x=sg.sosfilt(sg.butter(3,85,'high',fs=SR,output='sos'),x)
            iv=librosa.effects.split(x,top_db=34,frame_length=1024,hop_length=256); a=max(0,iv[0][0]-int(.012*SR)); b=min(len(x),iv[-1][1]+int(.07*SR)); x=x[a:b].copy()
            if ch!='housou': x=brisk(x,min(1.18,max(1.,len(x)/SR/(1.0 if k[:3] in('m_c','m_t','m_d') else 2.2))))   # orders are short
            for q in TONE[ch]: x=eq(x,*q)
            if ch=='musen': x=sg.sosfilt(sg.butter(2,[260,5200],'band',fs=SR,output='sos'),x); x=np.tanh(x/np.abs(x).max()*2.4); n0=np.random.default_rng(1).standard_normal(len(x)); x=x+.02*sg.sosfilt(sg.butter(2,[900,4500],'band',fs=SR,output='sos'),n0); q=int(.03*SR); tail=.10*sg.sosfilt(sg.butter(2,[1200,5000],'band',fs=SR,output='sos'),np.random.default_rng(2).standard_normal(q)); x=np.r_[tail,x,tail]
            if ch=='housou': x=sg.sosfilt(sg.butter(2,[380,5200],'band',fs=SR,output='sos'),x); y=np.pad(x,(0,int(.4*SR))); [y.__setitem__(slice(int(d*SR),int(d*SR)+len(x)),y[int(d*SR):int(d*SR)+len(x)]+g*x) for d,g in ((.063,.35),(.127,.22),(.21,.12))]; x=y
            x=x/np.abs(x).max(); x=comp(x); x=x*10**((LV[ch]-loud(x))/20); x=np.tanh(x*1.05/.95)*.95; n=int(.008*SR); m=int(.05*SR); x[:n]*=np.linspace(0,1,n); x[-m:]*=np.linspace(1,0,m)
            part='' if i is not None else '_'+re.sub(r'\d','',k[2:]); o=F.setdefault(part,[HEAD(),int(.35*SR)+2]); M.setdefault(k,[]).append([round(o[1]/SR,5),round(len(x)/SR,3),cap]+([part] if part else [])); o[0]+=[x,np.zeros(2200)]; o[1]+=len(x)+2200
for part,o in F.items(): y=np.concatenate(o[0]).astype('float32'); sf.write(O.replace('.wav',part+'.wav'),y,SR,subtype='PCM_16'); print('voice'+part,round(len(y)/SR,1),'s peak',round(float(np.abs(y).max()),2))
json.dump(M,open(J,'w'),ensure_ascii=False); print('voices',sum(map(len,M.values())),'missing',miss)
