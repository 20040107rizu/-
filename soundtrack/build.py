# build.py <dir with the rendered mp3s and dur.json> <fonts dir> : writes docs/music
import json,os,sys,shutil,subprocess,re; from tracks import ALBUMS
S,F=sys.argv[1:3]; H=os.path.dirname(os.path.abspath(__file__)); L=json.load(open(H+'/lyrics.json')); O=H+'/../docs/music'; D=json.load(open(S+'/dur.json')); os.makedirs(O+'/fonts',exist_ok=True)
ks=[f'{g}/{k}' for g,*_,t in ALBUMS for k,_,_ in t]; assert len(ks)==len(set(ks)) and set(ks)==set(D),set(ks)^set(D); assert set(L)<=set(ks)
J=[dict(k=g,n=n,by=by,b=b,c=c,t=[dict(k=k,n=t,s=s,d=D[f'{g}/{k}'],**({'l':L[f'{g}/{k}']} if f'{g}/{k}' in L else {})) for k,t,s in T]) for g,n,by,b,c,T in ALBUMS]
js=open(H+'/app.js').read().replace('__ALBUMS__',json.dumps(J,ensure_ascii=False)); open(O+'/app.js','w').write(js); shutil.copy(H+'/index.html',O+'/index.html')
shutil.rmtree(O+'/audio',ignore_errors=True)
for k in ks: os.makedirs(os.path.dirname(f'{O}/audio/{k}'),exist_ok=True); shutil.copy(f'{S}/out/{k}.mp3',f'{O}/audio/{k}.mp3')
t=''.join(sorted(set(js+open(H+'/index.html').read())|set(map(chr,range(32,127)))))
for o,f in (('dela','DelaGothicOne.ttf'),('zen','ZenMaruGothic-Bold.ttf')): subprocess.run([sys.executable,'-m','fontTools.subset',f'{F}/{f}','--text='+t,'--flavor=woff2','--layout-features=*',f'--output-file={O}/fonts/{o}.woff2'],check=True)
json.dump(dict(name='全曲集',short_name='全曲集',id='/music/',start_url='./',scope='./',display='standalone',background_color='#16111f',theme_color='#16111f',icons=[dict(src=f'icons/icon-{s}.png',sizes=f'{s}x{s}',type='image/png') for s in (192,512)]+[dict(src='icons/mask-512.png',sizes='512x512',type='image/png',purpose='maskable')]),open(O+'/manifest.webmanifest','w'),ensure_ascii=False)
print(len(ks),'songs',round(sum(D.values())/60,1),'min')
