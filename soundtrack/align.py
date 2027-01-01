# Forced alignment of what is really sung: kana -> phonemes -> CTC Viterbi inside a window -> time of every phrase.
import json,re,numpy as np
K={}
def row(c,s,v='aiueo'): K.update({k:([c,x] if c else [x]) for k,x in zip(s,v)})
for c,s in dict(k='かきくけこ',g='がぎぐげご',s='さ すせそ',z='ざ ずぜぞ',t='た  てと',d='だ  でど',n='なにぬねの',h='はひ へほ',b='ばびぶべぼ',p='ぱぴぷぺぽ',m='まみむめも',r='らりるれろ').items(): row(c,s)
row('','あいうえお'); K.update({'し':['sh','i'],'じ':['j','i'],'ち':['ch','i'],'つ':['ts','u'],'ふ':['f','u'],'や':['y','a'],'ゆ':['y','u'],'よ':['y','o'],'わ':['w','a'],'を':['o'],'ん':['N'],'っ':['cl'],'ぢ':['j','i'],'づ':['z','u']}); K.pop(' ',None)
Y=dict(zip('ゃゅょ','auo')); G=dict(き='ky',ぎ='gy',に='ny',ひ='hy',び='by',ぴ='py',み='my',り='ry',し='sh',じ='j',ち='ch'); S=dict(zip('ぁぃぅぇぉ','aiueo'))
def ph(t):
    o=[];i=0
    while i<len(t):
        c=t[i]; n=t[i+1] if i+1<len(t) else ''
        if n in Y and n and c in G: o+=[G[c],Y[n]]; i+=2; continue
        if n in S and n and c in K: o+=K[c][:-1]+([S[n]]); i+=2; continue
        if c=='ー': o.append(next(x for x in reversed(o) if x in 'aiueo'))
        elif c in K: o+=K[c]
        elif c not in '　 。、': raise Exception('no phoneme for '+c+' in '+t)
        i+=1
    return o
class Em:
    def __init__(s,npz,vocab):
        z=np.load(npz); s.V=json.load(open(vocab)); n=min(len(z['v']),len(z['x'])); a=(z['v'][:n].astype(float)+z['x'][:n])/2; V=s.V
        for u,l in (('I','i'),('U','u')): a[:,V[l]]+=a[:,V[u]]        # devoiced vowels count as the vowel
        b=a[:,[0,V['pau'],V['sil']]].sum(1); a[:,0]=b; s.L=np.log(np.maximum(a,2e-4)); s.n=len(a)
    def fit(s,words,a,b):                # words: list of phoneme lists -> [(t0,t1,mean posterior)]
        V=s.V; f0=max(0,int(a*50)); f1=min(s.n,int(b*50)); E=s.L[f0:f1]; T=len(E); seq=[V[p] for w in words for p in w]; M=len(seq)
        st=[0]; [st.extend((c,0)) for c in seq]; N=len(st); D=np.full((T,N),-1e9); B=np.zeros((T,N),int); D[0,0]=E[0,0]; D[0,1]=E[0,st[1]]
        for t in range(1,T):
            for j in range(N):
                c=[D[t-1,j],D[t-1,j-1] if j else -1e9,D[t-1,j-2] if j>1 and st[j]!=0 and st[j]!=st[j-2] else -1e9]; k=int(np.argmax(c)); D[t,j]=c[k]+E[t,st[j]]*(1 if st[j] else .55); B[t,j]=k
        j=N-1 if D[T-1,N-1]>=D[T-1,N-2] else N-2; sc=D[T-1,j]; P=[]
        for t in range(T-1,-1,-1): P.append(j); j-=B[t,j]
        P=P[::-1]; R=[]; i=0; at=[[t for t in range(T) if P[t]==2*q+1] for q in range(M)]
        for w in words:
            q=at[i:i+len(w)]; fr=[max(np.exp(E[t,seq[i+k]]) for t in x) if x else 0 for k,x in enumerate(q)]; fl=[t for x in q for t in x]; R.append((f0/50+min(fl)/50,f0/50+max(fl)/50+.04,float(np.mean(fr)))); i+=len(w)
        return R,sc
def kana(w): return ''.join(chr(ord(c)-96) if 'ァ'<=c<='ヶ' else c for c in w)
if __name__=='__main__':                 # align.py <dir with em_*.npz> <vocab.json>
    import sys; out={}; k=None
    for l in open('lyrics.txt'):
        l=l.rstrip()
        if re.match(r'# \w+/\w+$',l): k=l[2:]; out[k]=[]; e=Em(f"{sys.argv[1]}/em_{k.replace('/','_')}.npz",sys.argv[2]); print(l); continue
        if not l or l[0]=='#': continue
        a,b,*w=l.split(); w=[(x.split('=')+[None])[:2] for x in w]; r,_=e.fit([ph(y or kana(x)) for x,y in w],float(a),float(b))
        for i in range(len(r)-1): r[i]=(r[i][0],min(r[i][1],r[i+1][0]),r[i][2])
        out[k].append([[round(p,2),round(q,2),x] for (x,_),(p,q,_) in zip(w,r)]); print('  '+' '.join(f'{x}{p:.1f}-{q:.1f}{"!!" if c<.2 else "!" if c<.3 else ""}' for (x,_),(p,q,c) in zip(w,r)))
    for k,v in out.items():
        for x,y in zip(v,v[1:]): assert y[0][0]>=x[-1][1]-.15,(k,x,y)
    json.dump(out,open('lyrics.json','w'),ensure_ascii=False,separators=(',',':'))
