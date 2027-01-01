# Cuts each rendered song to what the show needs (quiet verse -> build -> drop -> end), pulls it onto a rigid beat grid,
# puts it in its venue's air, and measures the envelopes that drive lights, screens and mouths.
# songs.py <dir with takes> <outdir> [song ...]      (cfg: tools/songs.json; stems for the mouths: <outdir>/<song>.voc.wav if present)
import sys,json,os; from scipy import signal as sg
A=sys.argv; exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'music.py')).read().split("if sys.argv[1]=='analyse'")[0])
D,O=A[1:3]; C=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'songs.json'))); R=np.random.default_rng(5); os.makedirs(O,exist_ok=True)
AIR=dict(chika=(.35,.006,.10,5200),house=(.8,.02,.11,5600),hall=(1.9,.035,.16,6500),arena=(2.1,.055,.15,5200),dome=(3.0,.09,.17,4200),fes=(.7,.13,.08,4200),space=(3.2,.04,.15,9000))
def air(y,v):
    t,pre,g,hi=AIR[v]; n=int(t*SR); e=np.exp(-np.arange(n)/(n*.2)); o=[]
    for c in (0,1): ir=R.standard_normal(n)*e; ir=sg.sosfilt(sg.butter(2,[220,hi],'band',fs=SR,output='sos'),ir); ir/=np.sqrt((ir**2).sum()); w=sg.fftconvolve(y[:,c],ir)[:len(y)]; k=int(pre*SR); o.append(y[:,c]+g*np.r_[np.zeros(k),w[:len(y)-k]])
    return np.stack(o,1)
def lim(y,c=.89):                              # look-ahead peak limiter
    a=np.abs(y).max(1); n=220; from_=np.maximum.reduceat(a,np.arange(0,len(a),n)); m=np.maximum(from_,np.maximum(np.r_[from_[1:],0],np.r_[0,from_[:-1]])); g=np.minimum(1,c/np.maximum(m,1e-6))
    for i in range(1,len(g)): g[i]=min(g[i],g[i-1]*1.02+.0)
    g=np.interp(np.arange(len(a)),np.arange(len(g))*n+n/2,g); return np.clip(y*g[:,None],-.97,.97)
def rms8(x,T,t0,nb,pre): h=T/8; i0=t0-pre*T; return np.array([np.sqrt((x[max(0,int((i0+k*h)*SR)):max(1,int((i0+(k+1)*h)*SR))]**2).mean()+1e-12) for k in range(int((nb+pre)*8))])
for n in A[3:] or C:
    q=C[n]; 
    if 'loop' in q: continue
    y=load(f"{D}/{q['src']}.flac"); bpm,ph,c,d=grid(y,q['bpm']); y=warp(y,c,d); bpm,ph,_,_=grid(y,bpm); T=60/bpm
    if 'pb' not in q: q['pb']=bars(y,bpm,ph)[1]
    at=lambda bar: ph+(q['pb']+4*bar)*T
    Q=q['seq']; a=at(Q[0][0]); pre=min(.9,a); tail=2.6; xf=int(.014*SR); w=np.sin(np.linspace(0,np.pi/2,xf))[:,None]; o=[y[int((a-pre)*SR):int(a*SR)]]; q['a']=0; nbar=0   # pieces of the take, joined on bar lines
    for j,(b0,b1) in enumerate(Q):
        i0=int(at(b0)*SR); N=int((b1-b0)*4*T*SR); c=y[i0:i0+N].copy(); nbar+=b1-b0
        if j<len(Q)-1: k=int(at(Q[j+1][0])*SR); c[-xf:]=c[-xf:]*np.sqrt(1-w**2)+y[k-xf:k]*w
        else: c=np.concatenate([c,y[i0+N:i0+N+int(tail*SR)]])
        o.append(c)
    z=np.concatenate(o); q.setdefault('end',nbar); end=a+nbar*4*T; z=np.pad(z,((0,max(0,int((end-a+pre+tail)*SR)-len(z))),(0,0)))
    f=int(pre*SR); z[:f]*=(np.linspace(0,1,f)**2)[:,None]; f=int(2.2*SR); z[-f:]*=np.linspace(1,0,f)[:,None]**1.5
    dr=int((q['drop']*4*T+pre)*SR); lufs=pyloudnorm.Meter(SR).integrated_loudness
    if q.get('soft'): k=int(.01*SR); z[:dr]*=10**(q['soft']/20)                       # the quiet part stays under the chorus
    z=air(z,q['v']); z=z*10**((q.get('lufs',-13.2)-lufs(z[dr:]))/20); z=lim(z); nb=(q['end']-q['a'])*4; pr=2.
    m=z.mean(1); vf=f'{O}/{n}.voc.wav'; lo=sg.sosfilt(sg.butter(4,140,'low',fs=SR,output='sos'),m); hi=sg.sosfilt(sg.butter(4,5000,'high',fs=SR,output='sos'),m); vo=sf.read(vf)[0] if os.path.exists(vf) else sg.sosfilt(sg.butter(3,[500,3000],'band',fs=SR,output='sos'),m); vo=vo.mean(1) if vo.ndim>1 else vo
    if os.path.exists(vf): vo=vo[int(.45*SR):]
    E={}
    for k,x in (('lo',lo),('vo',vo),('hi',hi)): e=rms8(x,T,pre,nb+4,pr); E[k]=np.clip(e/np.percentile(e,97)*92,0,99).astype(int).tolist()
    h=np.concatenate([np.zeros((int(.1*SR),2)),[[.9,.9],[-.9,-.9]],np.zeros((int(.35*SR)-2,2))]); sf.write(f'{O}/{n}.wav',np.concatenate([h,z]).astype('float32'),SR)
    b=lambda k:(q[k]-q['a'])*4; K=[]
    for u,v_,t in q.get('lines',[]):               # seconds in the take -> beats in the cut
        o_=0
        for b0,b1 in Q:
            if at(b0)-.3<=u<at(b1)-.3: K.append([round(((u-at(b0))/T+o_*4)*4)/4,round(((min(v_,at(b1))-at(b0))/T+o_*4)*4)/4,t.replace('|','/')]); break
            o_+=b1-b0
    json.dump(dict(bpm=round(float(bpm),3),t0=round(.35+pre,5),build=b('build'),drop=b('drop'),out=b('out'),end=b('end'),env=dict(pre=pr,**E),cards=sorted(K)),open(f'{O}/{n}.json','w'),ensure_ascii=False,separators=(',',':'))
    print(n,q['src'],f'bpm {bpm:.2f} {len(z)/SR:.1f}s build {b("build")} drop {b("drop")} out {b("out")} end {b("end")}',f'chorus {(q["out"]-q["drop"])*4*T:.1f}s LUFS {lufs(z):.1f} peak {np.abs(z).max():.2f}',flush=True)
