# Turns a rendered song into game music: rigid tempo grid, bar-exact seamless sections, one file per stem.
# music.py analyse <song.flac> <bpm>            -> prints the bar map (energy, harmony change, best down-beat)
# Generated songs keep an exact tempo but now and then skip half a beat, so a part is given in eighth notes counted
# from `ph` seconds at exactly `bpm`, and may be spliced from several runs: parts: {A:[[first eighth, count],...]}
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
def flat(y,bpm,ph,sm=1.6):                     # the player drags and pushes a little: pull every eighth onto the given grid
    m=librosa.resample(y.mean(1),orig_sr=SR,target_sr=22050); T=60/bpm; o=librosa.onset.onset_strength(y=m,sr=22050,hop_length=128,fmax=9000); t=np.arange(len(o))*128/22050; c=np.arange(1.,t[-1]-1,.5); d=[]
    for x in c: w=np.exp(-((t-x)/sm)**2); d.append(np.angle((w*o*np.exp(4j*np.pi*(t-ph)/T)).sum())/(4*np.pi)*T)
    d=np.unwrap(np.array(d),period=T/2); g=np.exp(-np.linspace(-2,2,7)**2); d=np.convolve(np.pad(d,3,'edge'),g/g.sum(),'valid'); return warp(y,c,d)
def bars(y,bpm,ph):
    m=librosa.resample(y.mean(1),orig_sr=SR,target_sr=22050); T=60/bpm; n=int((len(m)/22050-ph)/T); C=librosa.feature.chroma_cqt(y=m,sr=22050,hop_length=512); L=librosa.feature.rms(y=m,hop_length=512)[0]; fr=22050/512
    b=[C[:,int((ph+k*T)*fr):int((ph+(k+1)*T)*fr)].mean(1) for k in range(n)]; b=np.array([x/np.linalg.norm(x) for x in b]); nov=np.array([0]+[1-b[k-1]@b[k] for k in range(1,n)]); s=[nov[p::4].mean() for p in range(4)]; p=int(np.argmax(s)); return T,p,s,b,[L[int((ph+(p+4*k)*T)*fr):int((ph+(p+4*k+4)*T)*fr)].mean() for k in range((n-p)//4)]
def analyse(f,bpm0):
    y=load(f); bpm,ph,c,d=grid(y,bpm0); y=warp(y,c,d); b2,ph2,_,d2=grid(y,bpm); T,p,s,b,L=bars(y,b2,ph2); print(os.path.basename(f),f'bpm {bpm:.2f}->{b2:.2f} beat@{ph2:.3f} dev {np.ptp(d)*1000:.0f}->{np.ptp(d2)*1000:.0f}ms downbeat {p}',np.round(s,3)); t0=ph2+p*T
    B=np.array([b[p+4*k:p+4*k+4].ravel() for k in range(len(L))]); B/=np.linalg.norm(B,axis=1,keepdims=True); 
    for k,l in enumerate(L): print(f'{k:2d} {t0+k*4*T:6.2f}s '+'#'*int(l*70)+'  same as: '+' '.join(str(j) for j in range(len(L)) if j!=k and B[j]@B[k]>.93))
def seam(x,a,n,xf=.03):                       # end of the loop melts into what really precedes its start
    k=int(xf*SR); pre=int(.15*SR); z=x[a-pre:a+n+pre].copy(); w=np.sin(np.linspace(0,np.pi/2,k))[:,None]; src=x[a-k:a]; e=pre+n; z[e-k:e]=z[e-k:e]*np.sqrt(1-w**2)+src*w; z[e:e+pre]=x[a:a+pre]; return z,pre
def splice(x,runs,h,ph,xf=.012):              # joins runs of eighths, each entered a hair early under a short crossfade
    P=int(.3*SR); x=np.concatenate([np.zeros((P,2),'float32'),x,np.zeros((P,2),'float32')]); at=lambda i:int(round((ph+i*h)*SR))+P; k=int(xf*SR); pre=int(.15*SR)
    out=[x[at(runs[0][0])-pre:at(runs[0][0])]]; w=np.sin(np.linspace(0,np.pi/2,k))[:,None]
    for j,(i,n) in enumerate(runs):
        z=x[at(i):at(i+n)].copy(); nx=runs[(j+1)%len(runs)][0]; z[-k:]=z[-k:]*np.sqrt(1-w**2)+x[at(nx)-k:at(nx)]*w; out.append(z)
    L=sum(len(o) for o in out[1:]); out.append(x[at(runs[0][0]):at(runs[0][0])+pre]); return np.concatenate(out),pre,L
def cut(cfg,out,mj):
    os.makedirs(out,exist_ok=True); C=json.load(open(cfg)); M={}
    for n,q in C.items():
        st={k:sum(load(f) for f in fs) for k,fs in q['stems'].items()} if 'stems' in q else {'full':load(q['src'])}; bpm=q['bpm']; st={k:flat(x,bpm,q['ph']) for k,x in st.items()} if q.get('flat') else st; h=30/bpm; parts={}; files=[]; Z={k:[] for k in st}
        for P,v in q['parts'].items():
            for k,x in st.items():
                if q.get('once'):             # one-shot: [start s, length s]
                    a=int(v[0]*SR); N=int(v[1]*SR); pre=int(.15*SR); z=np.concatenate([np.zeros((pre,2)),x[a:a+N],np.zeros((int(.2*SR),2))]); f=int(.6*SR); z[pre+N-f:pre+N]*=np.linspace(1,0,f)[:,None]**1.5; bars=round(N/SR/(8*h),3)
                else: z,pre,N=splice(x,v,h,q['ph']); bars=sum(r[1] for r in v)/8; assert bars==int(bars) and abs(N/SR-bars*8*h)<.001; bars=int(bars)
                Z[k].append((P,z,pre,bars,N))
        A=[z[0][1][z[0][2]:z[0][2]+z[0][4]] for z in Z.values()]; g=10**((q.get('lufs',-15)-pyloudnorm.Meter(SR).integrated_loudness(sum(A)))/20)
        for k,zs in Z.items():
            pos=int(.45*SR); o=[np.zeros((int(.1*SR),2)),np.r_[[[.9,.9],[-.9,-.9]],np.zeros((pos-int(.1*SR)-2,2))]]   # a click marks time zero, whatever the codec delay
            for P,z,pre,bars,N in zs: parts[P]=dict(t=round((pos+pre)/SR-.1,5),bars=bars); o.append(z); pos+=len(z)
            z=np.concatenate(o)*1.; c=int(.4*SR); z[c:]*=g; z[c:]=np.where(np.abs(z[c:])>.8,np.sign(z[c:])*(.8+.2*np.tanh((np.abs(z[c:])-.8)/.2)),z[c:]); fn=f'{n}_{k}'; sf.write(f'{out}/{fn}.wav',z.astype('float32'),SR); files.append(fn)
        M[n]=dict(bpm=bpm,root=q['root'],scale=q['scale'],files=files,parts=parts); print(n,parts,'gain',round(g,2),flush=True)
    json.dump(M,open(mj,'w'))
if sys.argv[1]=='analyse': analyse(sys.argv[2],float(sys.argv[3]))
else: cut(*sys.argv[2:5])
