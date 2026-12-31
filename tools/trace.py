# 문화포털 원본(originals/)을 조각별 벡터(src/motif.json)로 바꾼다. pip install potracer scikit-image pillow numpy
import json,math,re,numpy as np,potrace
from PIL import Image,ImageFilter
from skimage.measure import label,regionprops
# 둥근 틀 안에 들어가는 문양은 가운데로 옮기고 반지름을 맞춘다
FIT=dict(dragon=290,plum2=292,phoenix=268,deer=276,pine2=276,pome=286,grape=272,lotus=270,goblin=262,dragon2=268,phoenix3=268)
# 방패연 위쪽 칸(가로, 세로)에 맞추는 문양
BOX=dict(sheep=(430,262),tiger=(430,262),rooster=(430,272))
K=4;out={}
def fit(P,R):
    x0,y0=min(p['b'][0] for p in P),min(p['b'][1] for p in P);x1,y1=max(p['b'][2] for p in P),max(p['b'][3] for p in P);cx,cy=(x0+x1)/2,(y0+y1)/2
    N=[tuple(map(float,q.split())) for p in P for q in re.findall(r'-?[\d.]+ -?[\d.]+',p['d'])];z=R/max(math.hypot(a-cx,b-cy) for a,b in N)
    X=lambda v:round((v-cx)*z+400,1);Y=lambda v:round((v-cy)*z+400,1)
    for p in P:
        p['d']=re.sub(r'(-?[\d.]+) (-?[\d.]+)',lambda m:f'{X(float(m[1]))} {Y(float(m[2]))}',p['d']);p['x']=X(p['x']);p['y']=Y(p['y']);b=p['b'];p['b']=[X(b[0]),Y(b[1]),X(b[2]),Y(b[3])];p['n']=round(p['n']*z);p['a']=round(p['a']*z*z)
def box(P,W,H,cy=166):
    x0,y0=min(p['b'][0] for p in P),min(p['b'][1] for p in P);x1,y1=max(p['b'][2] for p in P),max(p['b'][3] for p in P);z=min(W/(x1-x0),H/(y1-y0))
    X=lambda v:round((v-(x0+x1)/2)*z+400,1);Y=lambda v:round((v-(y0+y1)/2)*z+cy,1)
    for p in P:
        p['d']=re.sub(r'(-?[\d.]+) (-?[\d.]+)',lambda m:f'{X(float(m[1]))} {Y(float(m[2]))}',p['d']);p['x']=X(p['x']);p['y']=Y(p['y']);b=p['b'];p['b']=[X(b[0]),Y(b[1]),X(b[2]),Y(b[3])];p['n']=round(p['n']*z);p['a']=round(p['a']*z*z)
for name,s in [('bat',9095),('peach',9978),('carp',8843),('butterfly',9470),('peony',9958),('crane',8611),
  ('fu',9552),('plum',8951),('pine',9584),('su',5702),('dragon',4193),('plum2',4535),('phoenix',10153),('turtle',10150),('vine',9057),('phoenix2',9613),('deer',10141),('pine2',8612),
  ('mum',9521),('bamboo',5954),('chilbo',8771),('nabi',9555),('peony2',9817),('pair',9980),('pome',5030),('grape',9729),('lotus',10198),('goblin',4375),('dragon2',4422),('phoenix3',4222),('sheep',10180),('tiger',9087),('rooster',9564)]:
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
    if name=='dragon2': P=[p for p in P if math.hypot(p['x']-400,p['y']-400)<285]
    if name in FIT: fit(P,FIT[name])
    if name in BOX: box(P,*BOX[name])
    out[name]=P; print(name,len(P),sum(len(p['d']) for p in P))
json.dump(out,open('src/motif.json','w'),separators=(',',':'))
