# Finishes the voice takes: trims, cleans, compresses, levels and packs them. voices.py <takes dir> <voices.json> <out.wav> <out.json>
import sys,json,os; import numpy as np, soundfile as sf, librosa, pyloudnorm
from scipy import signal as sg
SR=44100; D,V,O,J=sys.argv[1:5]; R=np.random.default_rng(3)
def eq(x,f,g,q=1.): A=10**(g/40); w=2*np.pi*f/SR; a=np.sin(w)/(2*q); b=np.array([1+a*A,-2*np.cos(w),1-a*A]); d=np.array([1+a/A,-2*np.cos(w),1-a/A]); return sg.lfilter(b/d[0],d/d[0],x)
def comp(x,th=-24,ra=3.2,at=.004,re=.09):
    e=np.abs(x); y=np.zeros_like(e); a,r=np.exp(-1/(at*SR)),np.exp(-1/(re*SR)); s=0.
    for i in range(0,len(e),8): m=e[i:i+8].max(); k=a**8 if m>s else r**8; s=m+(s-m)*k; y[i:i+8]=s
    d=20*np.log10(y+1e-6); return x*10**(np.minimum(0,(th-d)*(1-1/ra))/20)
def loud(x):
    m=pyloudnorm.Meter(SR,block_size=.1); y=np.pad(x,(0,max(0,int(.45*SR)-len(x)))); w=y.copy()
    for f in m._filters.values(): w=f.apply_filter(w)
    c=np.r_[0,np.cumsum(w*w)]; k=int(.3*SR); e=(c[k:]-c[:-k])/k; return -0.691+10*np.log10(np.percentile(e,92)+1e-12)
TONE={'taisho':[(180,-2,1),(2600,3.5,.8),(5200,1.5,1)],'sushi':[(120,2,.8),(420,-2,1),(2300,3,.8),(6500,1.5,1)],'kyaku':[(250,-2,1),(3200,2,.8)]}; LV={'taisho':-17,'sushi':-17,'kyaku':-19}
out=[np.zeros(int(.1*SR)),np.r_[.9,-.9,np.zeros(int(.25*SR))]]; pos=sum(map(len,out)); M={}; miss=[]
for ch,G in json.load(open(V)).items():
    for k,L in G.items():
        for i,(t,cap) in enumerate(L):
            f=f'{D}/{k}_{i}.wav'
            if not os.path.exists(f): miss.append(f'{k}_{i}'); continue
            x,r=sf.read(f); x=x if x.ndim==1 else x.mean(1); x=sg.resample_poly(x,SR,r) if r!=SR else x; x=sg.sosfilt(sg.butter(3,85,'high',fs=SR,output='sos'),x)
            iv=librosa.effects.split(x,top_db=34,frame_length=1024,hop_length=256); a=max(0,iv[0][0]-int(.012*SR)); b=min(len(x),iv[-1][1]+int(.07*SR)); x=x[a:b].copy()
            for q in TONE[ch]: x=eq(x,*q)
            x=x/np.abs(x).max(); x=comp(x); x=x*10**((LV[ch]-loud(x))/20); x=np.tanh(x*1.05/.95)*.95; n=int(.008*SR); m=int(.05*SR); x[:n]*=np.linspace(0,1,n); x[-m:]*=np.linspace(1,0,m)
            M.setdefault(k,[]).append([round(pos/SR,5),round(len(x)/SR,3),cap]); out+=[x,np.zeros(2200)]; pos+=len(x)+2200
y=np.concatenate(out).astype('float32'); sf.write(O,y,SR,subtype='PCM_16'); json.dump(M,open(J,'w'),ensure_ascii=False); print('voices',sum(map(len,M.values())),'total',round(len(y)/SR,1),'s peak',round(float(np.abs(y).max()),2),'missing',miss)
