# 문화포털 원본(originals/)을 조각별 벡터(src/motif.json)로 바꾼다. pip install potracer scikit-image pillow numpy
import json,math,numpy as np,potrace
from PIL import Image,ImageFilter
from skimage.measure import label,regionprops
K=4;out={}
for name,s in [('bat',9095),('peach',9978),('carp',8843),('butterfly',9470),('peony',9958),('crane',8611)]:
    im=Image.open(f'originals/{s}.png').convert('L').resize((800*K,800*K),Image.BICUBIC).filter(ImageFilter.GaussianBlur(2.2))
    a=np.array(im)<128; L=label(a,connectivity=2); P=[]
    for r in regionprops(L):
        if r.area<K*K*4: continue
        y0,x0,y1,x1=r.bbox; m=np.pad(r.image,2)
        pl=potrace.Bitmap(~m).trace(turdsize=20,alphamax=1.0,opttolerance=1.2,opticurve=True)
        f=lambda q:(round((q.x+x0-2)/K,1),round((q.y+y0-2)/K,1))
        d='';n=0
        for c in pl:
            p=f(c.start_point); d+=f'M{p[0]} {p[1]}'; q=p; ln=0
            for g in c.segments:
                pts=[g.c,g.end_point] if g.is_corner else [g.c1,g.c2,g.end_point]
                pts=[f(z) for z in pts]
                d+=('L' if g.is_corner else 'C')+' '.join(f'{x} {y}' for x,y in pts)
                for z in pts: ln+=math.dist(q,z); q=z
            d+='Z'; n=max(n,ln)
        cy,cx=r.centroid
        P.append(dict(d=d,n=round(n*1.03),x=round(cx/K,1),y=round(cy/K,1),b=[round(v/K,1) for v in (x0,y0,x1,y1)],a=round(r.area/K/K)))
    out[name]=P; print(name,len(P),sum(len(p['d']) for p in P))
json.dump(out,open('src/motif.json','w'),separators=(',',':'))
