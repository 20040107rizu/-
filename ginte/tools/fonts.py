# Subset the OFL fonts to exactly the glyphs the game can show. usage: fonts.py <src dir with ttf>
import sys,glob,re,subprocess,os,tempfile
CH=os.path.join(tempfile.mkdtemp(),'ch.txt')
root=os.path.join(os.path.dirname(__file__),'..'); src=sys.argv[1]
t=''.join(open(f,encoding='utf8').read() if os.path.exists(f) else '' for f in glob.glob(root+'/src/*.js')+[root+'/public/index.html',root+'/assets-src/voices.json',root+'/CREDITS.md',root+'/public/audio/meta.json'])
ch=set(t)|set(map(chr,range(32,127)))|set('　、。！？…「」『』（）・ー〜¥０１２３４５６７８９〇一二三四五六七八九十百千月日')|set(map(chr,range(0x3041,0x30ff)))
open(CH,'w',encoding='utf8').write(''.join(sorted(c for c in ch if c>=' ')))
os.makedirs(root+'/public/fonts',exist_ok=True)
for a,b in [('DelaGothicOne','dela'),('YuseiMagic','mk'),('DotGothic16','dot'),('ZenKakuGothicNew','zen')]:
    f=[x for x in glob.glob(src+'/*.ttf') if a in x][0]; o=f'{root}/public/fonts/{b}.woff2'
    subprocess.run([sys.executable,'-m','fontTools.subset',f,'--text-file='+CH+'','--flavor=woff2','--layout-features=*','--output-file='+o],check=True); print(o,os.path.getsize(o))
