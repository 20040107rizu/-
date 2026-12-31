# Turns a rendered song into game music: rigid tempo grid, bar-exact seamless sections, one file per stem.
# music.py analyse <song.flac> <bpm>            -> prints the bar map (energy, harmony change, best down-beat)
# music.py cut <cfg.json> <outdir> <meta.json>  -> writes <song>_<stem>.wav + the timing table
import sys,json,os; import numpy as np, librosa, soundfile as sf, pyloudnorm
SR=44100
def load(f):
    y,r=sf.read(f,dtype='float32',always_2d=True); y=y if y.shape[1]==2 else np.repeat(y,2,1); return np.stack([librosa.resample(y[:,c],orig_sr=r,target_sr=SR,res_type='soxr_hq') for c in (0,1)],1) if r!=SR else y
def grid(y,bpm0):
    m=librosa.resample(y.mean(1),orig_sr=SR,target_sr=22050); hop=128; fr=22050/hop; o=librosa.onset.onset_strength(y=m,sr=22050,hop_length=hop,fmax=9000); t=np.arange(len(o))/fr
    bs=np.arange(bpm0*.965,bpm0*1.035,.02); sc=[abs((o*np.exp(4j*np.pi*t*b/60)).sum())+.6*abs((o*np.exp(2j*np.pi*t*b/60)).sum()) for b in bs]; bpm=bs[int(np.argmax(sc))]; T=60/bpm
    lo=librosa.onset.onset_strength(y=librosa.effects.preemphasis(m,coef=-.95),sr=22050,hop_length=hop,fmax=150); ph=np.angle((lo*np.exp(2j*np.pi*t/T)).sum())/(2*np.pi)*T%T
    # local deviation, measured on eighth notes, smoothed: used to pull the performance onto a rigid grid
    c=np.arange(2,t[-1]-2,1.); d=[]
    for x in c:
        w=np.exp(-((t-x)/3.)**2); q=(w*o*np.exp(4j*np.pi*(t-ph)/T)).sum(); d.append(np.angle(q)/(4*np.pi)*T)
    d=np.unwrap(np.array(d),period=T/2); d-=np.median(d); d=np.clip(d,-.06,.06); g=np.exp(-np.linspace(-2,2,9)**2); d=np.convolve(np.pad(d,4,'edge'),g/g.sum(),'valid'); return bpm,ph,c,d
def warp(y,c,d):                              # out(t) = in(t + dev(t)): <0.5 % speed change, inaudible as pitch
    n=len(y); t=np.arange(n)/SR; s=np.clip((t+np.interp(t,c,d))*SR,1,n-3.001); i=np.clip(s.astype(int),1,n-3); f=(s-i)[:,None]; a,b,e,g=y[i-1],y[i],y[i+1],y[i+2]
    return (b+.5*f*(e-a+f*(2*a-5*b+4*e-g+f*(3*(b-e)+g-a)))).astype('float32')
def bars(y,bpm,ph):
    m=librosa.resample(y.mean(1),orig_sr=SR,target_sr=22050); T=60/bpm; n=int((len(m)/22050-ph)/T); C=librosa.feature.chroma_cqt(y=m,sr=22050,hop_length=512); L=librosa.feature.rms(y=m,hop_length=512)[0]; fr=22050/512
    b=[C[:,int((ph+k*T)*fr):int((ph+(k+1)*T)*fr)].mean(1) for k in range(n)]; b=np.array([x/np.linalg.norm(x) for x in b]); nov=np.array([0]+[1-b[k-1]@b[k] for k in range(1,n)]); s=[nov[p::4].mean() for p in range(4)]; p=int(np.argmax(s)); return T,p,s,b,[L[int((ph+(p+4*k)*T)*fr):int((ph+(p+4*k+4)*T)*fr)].mean() for k in range((n-p)//4)]
def analyse(f,bpm0):
    y=load(f); bpm,ph,c,d=grid(y,bpm0); y=warp(y,c,d); b2,ph2,_,d2=grid(y,bpm); T,p,s,b,L=bars(y,b2,ph2); print(os.path.basename(f),f'bpm {bpm:.2f}->{b2:.2f} beat@{ph2:.3f} dev {np.ptp(d)*1000:.0f}->{np.ptp(d2)*1000:.0f}ms downbeat {p}',np.round(s,3)); t0=ph2+p*T
    B=np.array([b[p+4*k:p+4*k+4].ravel() for k in range(len(L))]); B/=np.linalg.norm(B,axis=1,keepdims=True); 
    for k,l in enumerate(L): print(f'{k:2d} {t0+k*4*T:6.2f}s '+'#'*int(l*70)+'  same as: '+' '.join(str(j) for j in range(len(L)) if j!=k and B[j]@B[k]>.93))
def seam(x,a,n,xf=.03):                       # end of the loop melts into what really precedes its start
    k=int(xf*SR); pre=int(.15*SR); z=x[a-pre:a+n+pre].copy(); w=np.sin(np.linspace(0,np.pi/2,k))[:,None]; src=x[a-k:a]; e=pre+n; z[e-k:e]=z[e-k:e]*np.sqrt(1-w**2)+src*w; z[e:e+pre]=x[a:a+pre]; return z,pre
def cut(cfg,out,mj):
    os.makedirs(out,exist_ok=True); C=json.load(open(cfg)); M={}
    for n,q in C.items():
        y=load(q['src']); bpm,ph,c,d=grid(y,q['bpm']); w=warp(y,c,d); b2,ph2,_,_=grid(w,bpm); T,p,*_=bars(w,b2,ph2); p=q.get('downbeat',p); t0=ph2+p*T; bar=4*T
        st={k:warp(sum(load(f) for f in fs),c,d) for k,fs in q['stems'].items()} if 'stems' in q else {'full':w}; tot=sum(st.values()); parts={}; segs=[]
        for P,(b0,nb) in q['parts'].items():
            if q.get('once'): a=int(b0*SR); N=int(nb*SR); nb=round(nb/bar,3)  # one-shot: seconds, not bars
            else: a=int(round((t0+b0*bar)*SR)); N=int(round(nb*bar*SR)); assert a>int(.16*SR) and a+N+.16*SR<len(tot),(n,P,a/SR,N/SR,len(tot)/SR)
            segs.append((P,a,N,nb))
        P0=segs[0]; g=10**((q.get('lufs',-15)-pyloudnorm.Meter(SR).integrated_loudness(tot[P0[1]:P0[1]+P0[2]]))/20); files=[]
        for k,x in st.items():
            pos=int(.45*SR); o=[np.zeros((int(.1*SR),2)),np.r_[[[.9,.9],[-.9,-.9]],np.zeros((pos-int(.1*SR)-2,2))]]; 
            for P,a,N,nb in segs:
                if q.get('once'): z=np.concatenate([np.zeros((int(.15*SR),2)),x[a:a+N],np.zeros((int(.2*SR),2))]).copy(); pre=int(.15*SR); f=int(.6*SR); z[pre+N-f:pre+N]*=np.linspace(1,0,f)[:,None]**1.5; z[pre+N:]=0
                else: z,pre=seam(x,a,N)
                parts[P]=dict(t=round((pos+pre)/SR-.1,5),bars=nb); o.append(z); pos+=len(z)
            z=np.concatenate(o)*1.; h=int(.4*SR); z[h:]*=g; z[h:]=np.where(np.abs(z[h:])>.8,np.sign(z[h:])*(.8+.2*np.tanh((np.abs(z[h:])-.8)/.2)),z[h:]); fn=f'{n}_{k}'; sf.write(f'{out}/{fn}.wav',z.astype('float32'),SR,subtype='PCM_16'); files.append(fn)
        M[n]=dict(bpm=round(b2,3),root=q['root'],scale=q['scale'],files=files,parts=parts); print(n,M[n],'gain',round(g,2),flush=True)
    json.dump(M,open(mj,'w'))
if sys.argv[1]=='analyse': analyse(sys.argv[2],float(sys.argv[3]))
else: cut(*sys.argv[2:5])
