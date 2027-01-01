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
TONE={'god':[(115,3.5,.7),(300,-1.5,.9),(2700,3,.8),(8500,2,.7)],'ang':[(250,-2,.9),(3200,2.5,.8),(9000,2,.7)]}; LV={'god':-14.5,'ang':-16.5}
def heaven(x): x=np.pad(x,(0,int(.9*SR))); n=int(1.1*SR); ir=R.standard_normal(n)*np.exp(-np.arange(n)/(.28*SR)); ir/=np.sqrt((ir**2).sum()); k=2**(-3/12); m=int(len(x)/k); lo=np.interp(np.arange(len(x))*k,np.arange(len(x)),x); return x+lo*.0+np.pad(sg.fftconvolve(x,ir),(int(.02*SR),0))[:len(x)]*.22
def room(x): x=np.pad(x,(0,int(.2*SR))); n=int(.2*SR); ir=R.standard_normal(n)*np.exp(-np.arange(n)/(.05*SR)); ir/=np.sqrt((ir**2).sum()); return x+np.pad(sg.fftconvolve(x,ir),(int(.012*SR),0))[:len(x)]*.12   # a small cloud
HEAD=lambda:[np.zeros(int(.1*SR)),np.r_[.9,-.9,np.zeros(int(.25*SR))]]; F={}; M={}; miss=[]
G0=json.load(open(V)); P=[(ch,k,i,t) for ch,G in G0.items() for k,L in G.items() for i,t in L]; 
for ch,k,i,t in P:
            f=f'{D}/{k}.wav' if i is None else f'{D}/{k}_{i}.wav'; cap=t
            if not os.path.exists(f): miss.append(os.path.basename(f)[:-4]); continue
            x,r=sf.read(f); x=x if x.ndim==1 else x.mean(1); x=sg.resample_poly(x,SR,r) if r!=SR else x; x=sg.sosfilt(sg.butter(3,85,'high',fs=SR,output='sos'),x)
            iv=librosa.effects.split(x,top_db=34,frame_length=1024,hop_length=256); a=max(0,iv[0][0]-int(.035*SR)); b=min(len(x),iv[-1][1]+int(.07*SR)); x=x[a:b].copy()
            if k.startswith('g_s') and k[3:].isdigit():      # the burst itself has to land on the finger: cut whatever comes before it
                h=sg.sosfilt(sg.butter(4,2500,'high',fs=SR,output='sos'),x); e=np.convolve(h*h,np.ones(1024)/1024,'same'); q=int(np.argmax(e>e.max()*.35)); x=x[max(0,q-int(.20*SR)):].copy()
            for q in TONE[ch]: x=eq(x,*q)
            x=x/np.abs(x).max(); x=comp(x); x=heaven(x) if ch=='god' else room(x); x=x*10**((LV[ch]-loud(x))/20); x=np.tanh(x*1.05/.95)*.95; n=int(.008*SR); m=int(.05*SR); x[:n]*=np.linspace(0,1,n); x[-m:]*=np.linspace(1,0,m)
            part=''; o=F.setdefault(part,[HEAD(),int(.35*SR)+2]); M.setdefault(k,[]).append([round(o[1]/SR,5),round(len(x)/SR,3),cap]+([part] if part else [])); o[0]+=[x,np.zeros(2200)]; o[1]+=len(x)+2200
for part,o in F.items(): y=np.concatenate(o[0]).astype('float32'); sf.write(O.replace('.wav',part+'.wav'),y,SR,subtype='PCM_16'); print('voice'+part,round(len(y)/SR,1),'s peak',round(float(np.abs(y).max()),2))
json.dump(M,open(J,'w'),ensure_ascii=False); print('voices',sum(map(len,M.values())),'missing',miss)
