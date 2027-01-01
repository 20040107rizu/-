# render.py <list.json: g,k,f(take)> <out dir>
# uncut takes -> listening masters: silence trimmed, abrupt ends faded, -14 LUFS, true-peak safe, MP3
import json,os,subprocess,sys,numpy as np,soundfile as sf,pyloudnorm
from scipy import signal as sg
from concurrent.futures import ProcessPoolExecutor as P
O=sys.argv[2]+'/out'; os.makedirs(O,exist_ok=True)
CUT={'neru/title':61.6}          # a stray blip after the real ending
def go(a):
    n=f"{a['g']}/{a['k']}"; os.makedirs(f'{O}/{a["g"]}',exist_ok=True)
    y,sr=sf.read(a['f']+'.flac',always_2d=True); y=y[:int(CUT.get(n,999)*sr)]; y=np.repeat(y,2,1) if y.shape[1]==1 else y
    w=int(.05*sr); m=len(y)//w; E=20*np.log10(np.sqrt((y[:m*w]**2).mean(1).reshape(m,w).mean(1))/np.sqrt((y**2).mean())+1e-6); on=np.where(E>-42)[0]
    s=max(0,on[0]*w-int(.04*sr)); e=min(len(y),(on[-1]+1)*w+int(.15*sr)); y=y[s:e].copy(); end=E[max(0,on[-1]-7):on[-1]+1].mean(); slope=E[max(0,on[-1]-60):on[-1]-25].max()-end
    f=3.5 if end>-17 else .4; k=min(int(f*sr),len(y)); y[-k:]*=(np.cos(np.linspace(0,np.pi/2,k))**(1.3 if f>1 else 1))[:,None]
    g=10**((-14-pyloudnorm.Meter(sr).integrated_loudness(y))/20); y=y*g
    # look-ahead limiter on 4x peaks
    pk=np.abs(sg.resample_poly(y,4,1,axis=0)).max(1)[:len(y)*4].reshape(-1,4).max(1); need=np.minimum(1,.87/np.maximum(pk,1e-9)); from scipy.ndimage import minimum_filter1d,uniform_filter1d
    L=int(.006*sr); gr=minimum_filter1d(need,2*L+1); R=int(.05*sr); gr=np.minimum(uniform_filter1d(gr,L*2+1),uniform_filter1d(minimum_filter1d(need,R),R//2)); y=y*gr[:,None]
    t=f'{O}/{n}.wav'; sf.write(t,y.astype('float32'),sr,subtype='FLOAT'); subprocess.run(['ffmpeg','-v','error','-y','-i',t,'-ar','44100','-c:a','libmp3lame','-b:a','160k','-map_metadata','-1',f'{O}/{n}.mp3'],check=True); os.remove(t)
    return n,round(len(y)/sr,2),round(end,1),f,round(float(20*np.log10(g)),1),round(float(20*np.log10(gr.min())),1),round(float(np.abs(y).max()),2)
if __name__=='__main__':
    A=json.load(open(sys.argv[1])); 
    with P(4) as p:
        R=[]
        for r in p.map(go,A): R.append(r); print(*r,flush=True)
    json.dump({r[0]:r[1] for r in R},open(sys.argv[2]+'/dur.json','w'))
