import json,sys
D,O=sys.argv[1:3]; q=lambda f,bpm,ph,a,n,root,l: dict(src=f'{D}/{f}.flac',bpm=bpm,ph=ph,flat=1,root=root,scale=[0,2,4,7,9],lufs=l,parts=dict(A=[[a*8,n*8]]))
json.dump(dict(title=q('title_2',100.,.054,8,16,11,-16.5),menu=q('menu_1',90.01,.192,4,16,2,-18),after=q('after_2',85.02,.663,4,16,7,-18)),open(O,'w'))
