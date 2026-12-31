{
const M={},F={"m": {"silk": "/a/m-silk.47595d1db1.js", "paper": "/a/m-paper.a6782159c7.js", "gold": "/a/m-gold.f1cc4aacb2.js", "silver": "/a/m-silver.a8851db1b6.js", "cake": "/a/m-cake.cf179d19ab.js", "wood": "/a/m-wood.c04019f5be.js", "nacre": "/a/m-nacre.284ca33938.js", "porcelain": "/a/m-porcelain.0c91e900f4.js", "sew": "/a/m-sew.a4782aaeab.js", "clay": "/a/m-clay.9f6c3cf895.js", "kite": "/a/m-kite.77d308746c.js"}, "b": {"silk": "/a/b-silk.929c514cb3.jpg", "paper": "/a/b-paper.c9268243ff.jpg", "gold": "/a/b-gold.1b0b19b564.jpg", "silver": "/a/b-silver.fb6aa59bf4.jpg", "cake": "/a/b-cake.0336f7a8ff.jpg", "wood": "/a/b-wood.4a72b98162.jpg", "nacre": "/a/b-nacre.ea80d2d411.jpg", "porcelain": "/a/b-porcelain.6445a3b565.jpg", "sew": "/a/b-sew.86f4124502.jpg", "clay": "/a/b-clay.bb0dfd3776.jpg", "kite": "/a/b-kite.f1529ed6e0.jpg"}};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sg=(t,a,b)=>cl((t-a)/(b-a)),
 io=x=>x<.5?4*x*x*x:1-((-2*x+2)**3)/2,out=x=>1-((1-x)**3),lerp=(a,b,x)=>a+(b-a)*x;
const rnd=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c};
const prep=M=>{
/* 새 문양의 순서: 시작점에서 가까운 조각부터 */
{const T=(k,ox,oy,s0,span,e)=>{const D=M[k].map(p=>Math.hypot(p.x-ox,p.y-oy)),m=Math.max(1,...D);M[k].forEach((p,i)=>{p.s=s0+D[i]/m*span;p.e=typeof e==='number'?(p.a>3000?e*1.7:e):e(p)})};
 T('fu',250,250,1.1,.9,1.1);T('plum',400,420,1.2,1.9,.8);M.plum[0].s=1.05;M.plum[0].e=1.9;
 T('pine',580,690,.3,2.8,.75);T('su',400,400,.4,2.6,.7);M.su[0].s=.3;M.su[0].e=2.6;
 T('dragon',470,120,1.3,1.9,.9);T('plum2',400,680,2.0,1.7,.6);M.plum2.forEach(p=>{if(p.a>5000){p.s=1.2;p.e=2.3}});
 T('phoenix',400,400,1.1,.9,1.4);T('turtle',400,150,1.0,1.9,.7);
 T('deer',400,400,2,.9,1.1);T('pine2',330,640,1.9,1.4,1);
 T('mum',400,400,1.3,1.6,.7);T('bamboo',340,700,1.2,1.7,.8);M.bamboo[1].s=1.7;M.bamboo[1].e=1.9;T('chilbo',400,400,1.2,1.7,.8);
 T('nabi',620,690,1.3,1.7,.8);T('peony2',400,560,1.3,1.7,.8);T('pair',400,420,1.3,1.6,.8);M.pair[0].e=2;
 T('pome',400,460,1.4,1.7,.8);T('grape',400,440,1.4,1.7,.7);T('lotus',400,560,1.4,1.7,.8);
 T('goblin',400,340,.6,1.7,.9);T('dragon2',400,400,.6,2,.8);T('phoenix3',400,300,.6,2,.8);
 T('sheep',210,60,.4,.75,.55);T('tiger',280,90,.4,.75,.8);T('rooster',330,100,.4,.75,.6);
 const hoop={d:'M400 97A303 303 0 1 0 400 703A303 303 0 1 0 400 97ZM400 111A289 289 0 1 1 400 689A289 289 0 1 1 400 111Z',n:1960,x:400,y:400,b:[97,97,703,703],a:26000,s:.9,e:1.8};hoop.p=new Path2D(hoop.d);
 for(const k of['deer','pine2']){M[k].forEach(p=>p.bird=1);M[k].unshift({...hoop})}
 const v=M.vine[0],R=162;M.vine=[['M0 0H800V409H'+(341+R)+'A'+R+' '+R+' 0 0 0 '+(341-R)+' 409H0Z',[60,90,460,300],270,170],['M0 800H800V409H'+(341+R)+'A'+R+' '+R+' 0 0 1 '+(341-R)+' 409H0Z',[225,500,715,710],480,620],['M179 409a162 162 0 1 0 324 0a162 162 0 1 0-324 0Z',[175,243,507,575],341,409]].map(([c,b,x,y])=>({...v,clip:new Path2D(c),b,x,y}));}
{const b=M.bat;b[0].s=1.15;b[0].e=2.1;b.forEach((p,i)=>{if(i){p.s=p.a<1000?1.0+(p.y-370)/300:2.3;p.e=.8}});
 M.peach.forEach(p=>{const d=Math.hypot(p.x-255,p.y-635);p.s=.35+d/620*3;p.e=.75});
 M.carp.forEach(p=>{const r=Math.hypot(p.x-400,p.y-400);p.ring=r>205&&!(p.b[1]>225&&p.b[3]<610&&p.b[0]>175&&p.b[2]<565);
  if(p.ring){const a=(Math.atan2(p.x-400,p.y-400)/Math.PI+1)/2;p.s=.7+Math.abs(a-.5)*2.4;p.e=1.1}
  else{p.s=2.0+(605-p.y)/375*1.9;p.e=p.a>300?.8:.5}});
 M.butterfly.forEach(p=>{p.s=.9+Math.abs(p.x-400)/300*1.5;p.e=p.a>1500?1.5:.7});
 const poly='M112 430L126 396L225 333L262 333L262 285L395 285L410 332L640 332L674 396L688 432L560 440L462 452L462 552L352 552L352 452L240 442Z',b0=M.crane[0],inv=new Path2D('M0 0H800V800H0Z'+poly);
 M.crane.splice(0,1,{...b0,clip:inv,s:.9,e:2},{...b0,clip:new Path2D(poly),bird:1,s:2.1,e:1.9});M.crane.forEach((p,i)=>{if(i>1){p.s=1.2+(p.y-120)/600*1.2;p.e=.9}});}
};
const noise=(w,h,a,seed)=>{const c=mk(w,h),x=c.getContext('2d'),d=x.createImageData(c.width,c.height),r=rnd(seed);
 for(let i=0;i<d.data.length;i+=4){const v=r()>.5?255:0;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=r()*a*255}x.putImageData(d,0,0);return c};

class Card{
 constructor(el,d,st){this.el=el;this.d=d;this.st=st;this.cv=el.querySelector('canvas');this.x=this.cv.getContext('2d');this.q=s=>el.querySelector(s)}
 size(){const r=this.el.getBoundingClientRect(),q=this.q1||Math.min(devicePixelRatio||1,window.cardCap||2),w=Math.round(this.el.clientWidth*q),h=Math.round(this.el.clientHeight*q);
  if(!w||!h||(w===this.w&&h===this.h))return false;this.w=this.cv.width=w;this.h=this.cv.height=h;
  const id=this.d.id,[A,H,X,Y]={silk:[1.2,.7,.5,.32],nacre:[1.17,.7,.52,.525],porcelain:[1.19,.58,.5,.30],silver:[1.02,.5,.5,.30],sew:[1.2,.62,.5,.505],wood:[1.1,.58,.5,.295],paper:[1.12,.6,.5,.505],gold:[1.1,.56,.5,.31],cake:[1.1,.58,.5,.295],clay:[1.1,.58,.5,.295],kite:[1.0,.485,.5,.314]}[id],o=this.ov;
  this.S=Math.ceil(o?o.S:Math.min(w*A,h*H)*(this.d.z||1));this.k=this.S/800;this.cx=o?o.x:w*X;this.cy=o?o.y:this.wall?h*.5:h*(this.d.y||Y);this.fl2=this.mini=null;
  this.done=null;this['pre_'+id]();return true}
 g(c){const x=c.getContext('2d');x.setTransform(this.k,0,0,this.k,0,0);return x}
 /* 비단 */
 cloth(a,b,seed){const{w,h}=this,c=mk(w,h),x=c.getContext('2d'),G=x.createLinearGradient(0,0,w,h);
  G.addColorStop(0,a);G.addColorStop(1,b);x.fillStyle=G;x.fillRect(0,0,w,h);
  const r=rnd(seed),u=w/360;
  const s=u*92/800;for(let j=-1,y=0;y<h+60*u;j++,y+=46*u)for(let X=(j&1?-46:0)*u;X<w+90*u;X+=92*u){x.save();x.translate(X-46*u,y-46*u);x.scale(s,s);x.fillStyle='rgba(255,225,190,.055)';for(const p of M.bat)x.fill(p.p,'evenodd');x.restore()}
  for(let y=0;y<h;y+=Math.max(2,u*1.1)){x.fillStyle=r()>.5?`rgba(255,235,220,${r()*.05})`:`rgba(30,0,10,${r()*.085})`;x.fillRect(0,y,w,Math.max(1,u*.5))}
  for(let i=0;i<5;i++){const X=w*(.05+i*.24+r()*.1),W=w*(.3+r()*.16);x.save();x.translate(X,0);x.transform(1,0,-.28,1,0,0);const f=x.createLinearGradient(0,0,W,0);
   f.addColorStop(0,'rgba(255,220,210,0)');f.addColorStop(.3,'rgba(255,220,210,.05)');f.addColorStop(.42,'rgba(255,220,210,.055)');f.addColorStop(.72,'rgba(40,0,10,.075)');f.addColorStop(1,'rgba(40,0,10,0)');x.fillStyle=f;x.fillRect(0,0,W,h);x.restore()}
  return c}
 pre_silk(){this.bg=this.cloth('#b41d33','#8d1026',3);this.fl=this.cloth('#5d1a3f','#3f0f2c',8);
  const c=mk(this.S,this.S),x=this.g(c);x.lineCap='butt';
  const r=rnd(5);
  if(this.d.k!=='bat')this.satin(x);else for(const p of M.bat){const big=p.a>1000;x.save();x.clip(p.p,'evenodd');x.fillStyle='#8f5a1c';x.fillRect(90,260,620,280);
   for(const side of[-1,1]){x.save();x.beginPath();x.rect(side<0?90:400,260,310,280);x.clip();
    /* 몸에서 날개 끝으로 퍼지는 실, 땀은 벽돌처럼 엇갈림 */
    for(let i=0,n=big?230:26;i<n;i++){const v=r()*10-5;x.strokeStyle=`rgb(${232+v},${187+v},${100+v})`;x.beginPath();
     if(big){const A=-1.25+i*.0125;x.lineWidth=1;x.setLineDash([22,1.3]);x.lineDashOffset=(i%3)*7.8;
      const ox=400,oy=300+i*.9;const dx=Math.cos(A)*side,dy=Math.sin(A);for(const w of[1]){const S=[];for(let q=0;q<=340;q+=20)S.push([ox+dx*q,oy+dy*q+q*q*.0012]);x.lineWidth=2.5;S.forEach((z,j)=>j?x.lineTo(z[0],z[1]):x.moveTo(z[0],z[1]))}}
     else{const y=p.y-22+i*1.8;x.lineWidth=1.45;x.setLineDash([]);x.moveTo(378,y);x.lineTo(422,y)}
     x.stroke()}
    x.restore()}
   x.setLineDash([]);
   const G=x.createLinearGradient(0,265,0,535);G.addColorStop(0,'rgba(255,250,226,.50)');G.addColorStop(.38,'rgba(255,244,205,.10)');G.addColorStop(.6,'rgba(150,80,10,.10)');G.addColorStop(1,'rgba(96,38,0,.42)');x.fillStyle=G;x.fillRect(90,260,620,280);
   for(const X of[215,585]){const g=x.createRadialGradient(X,330,0,X,330,120);g.addColorStop(0,'rgba(255,252,232,.42)');g.addColorStop(1,'rgba(255,252,232,0)');x.fillStyle=g;x.fillRect(90,260,620,280)}
   x.strokeStyle='#f3d184';x.lineWidth=5;x.stroke(p.p);x.strokeStyle='rgba(110,55,8,.55)';x.lineWidth=1.2;x.stroke(p.p);x.restore()}
  this.tx=c}
 satin(x){const k=this.d.k,r=rnd(6);M[k].forEach((p,i)=>{const[a,b,e,f]=p.b,cx=(a+e)/2,cy=(b+f)/2,R=Math.hypot(e-a,f-b)/2+6,pk=k==='plum'&&i>0,A=k==='fu'?-.62+i*.25:i*.9;x.save();x.clip(p.p,'evenodd');x.fillStyle=pk?'#c2566a':'#8f5a1c';x.fillRect(a-3,b-3,e-a+6,f-b+6);
   x.translate(cx,cy);x.rotate(A);x.lineWidth=2.5;let j=0;for(let y=-R;y<R;y+=2.1,j++){const v=r()*10-5;x.strokeStyle=pk?`rgb(${250+v},${196+v},${192+v})`:`rgb(${232+v},${187+v},${100+v})`;x.setLineDash([22,1.3]);x.lineDashOffset=(j%3)*7.8;x.beginPath();x.moveTo(-R,y);x.lineTo(R,y);x.stroke()}
   x.setLineDash([]);x.rotate(-A);x.translate(-cx,-cy);const G=x.createLinearGradient(a,b,a+(e-a)*.3,f);G.addColorStop(0,'rgba(255,250,226,.46)');G.addColorStop(.4,'rgba(255,244,205,.08)');G.addColorStop(1,pk?'rgba(120,10,40,.30)':'rgba(96,38,0,.40)');x.fillStyle=G;x.fillRect(a-3,b-3,e-a+6,f-b+6);
   const z=p.a>20000?5:3;x.strokeStyle=pk?'#ffe3dc':'#f3d184';x.lineWidth=z;x.stroke(p.p);x.strokeStyle='rgba(110,45,8,.5)';x.lineWidth=1;x.stroke(p.p);x.restore()})}
 /* 나전 */
 pre_nacre(){const{w,h}=this,c=mk(w,h),x=c.getContext('2d');x.fillStyle='#0b0909';x.fillRect(0,0,w,h);
  let G=x.createRadialGradient(w*.78,h*.2,0,w*.78,h*.2,h*.72);G.addColorStop(0,'rgba(96,52,38,.50)');G.addColorStop(.5,'rgba(52,26,22,.28)');G.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=G;x.fillRect(0,0,w,h);
  G=x.createLinearGradient(0,h*.62,w*.9,h);G.addColorStop(0,'rgba(255,255,255,0)');G.addColorStop(.42,'rgba(190,170,165,.04)');G.addColorStop(.62,'rgba(255,255,255,0)');x.fillStyle=G;x.fillRect(0,0,w,h);
  x.fillStyle=x.createPattern(noise(160,160,.035,2),'repeat');x.fillRect(0,0,w,h);this.bg=c;
  const H=['#7fe3d2','#f6b9d6','#b3b9fb','#fff3dc','#8fd0f4','#c9f0c4','#f7cfe2'];
  this.tx=[0,1].map(v=>{const c=mk(this.S,this.S),x=this.g(c);M[this.d.k].forEach((p,i)=>{const r=rnd(i*17+4),[a,b,e,f]=p.b,A=r()*6.28+v*1.3,R=Math.max(e-a,f-b)*.62,g=x.createLinearGradient(p.x-Math.cos(A)*R,p.y-Math.sin(A)*R,p.x+Math.cos(A)*R,p.y+Math.sin(A)*R);
    let o=r()*7|0;for(let j=0;j<5;j++)g.addColorStop(j/4,H[(o+j*(v?3:2)+v)%7]);
    x.save();x.clip(p.p,'evenodd');x.fillStyle=g;x.fillRect(a-2,b-2,e-a+4,f-b+4);
    /* 큰 조각은 자개를 잘게 끊어 붙인다 */
    if(p.a>9000){const q=44;for(let Y=b-q;Y<f+q;Y+=q)for(let X=a-q;X<e+q;X+=q){const J=()=>r()*18-9;x.globalAlpha=.72;const g=x.createLinearGradient(X,Y,X+q,Y+q*(r()*2-1)),n=r()*7|0;g.addColorStop(0,H[(n+v*2)%7]);g.addColorStop(1,H[(n+3+v)%7]);x.fillStyle=g;x.beginPath();x.moveTo(X+J(),Y+J());x.lineTo(X+q+J(),Y+J());x.lineTo(X+q+J(),Y+q+J());x.lineTo(X+J(),Y+q+J());x.closePath();x.fill();x.globalAlpha=1;x.strokeStyle='rgba(20,16,22,.30)';x.lineWidth=.9;x.stroke()}}
    /* 자개 결 */
    for(let n=0;n<Math.max(4,p.a/260);n++){x.strokeStyle=n%2?'rgba(255,255,255,.30)':'rgba(60,80,130,.10)';x.lineWidth=1.5+r()*3.5;const Y=lerp(b,f,r());x.beginPath();x.moveTo(a,Y);x.bezierCurveTo(lerp(a,e,.3),Y+r()*22-11,lerp(a,e,.7),Y+r()*22-11,e,Y+r()*14-7);x.stroke()}
    /* 끊음 자국 */
    x.strokeStyle='rgba(20,16,22,.42)';x.lineWidth=1;for(let n=0;n<Math.min(5,p.a/1300);n++){const X=lerp(a,e,r()),Y=lerp(b,f,r()),q=A+1.57+r()*.5-.25,l=140;x.beginPath();x.moveTo(X-Math.cos(q)*l,Y-Math.sin(q)*l);x.lineTo(X+Math.cos(q)*l,Y+Math.sin(q)*l);x.stroke()}
    x.restore()});return c})}
 /* 청화백자 */
 pre_porcelain(){const{w,h,cx,cy,k}=this,c=mk(w,h),x=c.getContext('2d'),R=322*k;
  let G=x.createLinearGradient(0,0,w*.7,h);G.addColorStop(0,'#f8faf8');G.addColorStop(.5,'#eef2f1');G.addColorStop(1,'#e6ebeb');x.fillStyle=G;x.fillRect(0,0,w,h);
  const P=R*1.2;G=x.createRadialGradient(cx,cy,P*.86,cx,cy,P*1.14);G.addColorStop(0,'rgba(90,116,140,0)');G.addColorStop(.42,'rgba(90,116,140,.13)');G.addColorStop(.56,'rgba(255,255,255,.85)');G.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=G;x.fillRect(0,0,w,h);
  G=x.createRadialGradient(cx-P*.45,cy-P*.55,0,cx-P*.45,cy-P*.55,P*.7);G.addColorStop(0,'rgba(255,255,255,.95)');G.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=G;x.beginPath();x.arc(cx,cy,P,0,7);x.fill();
  x.fillStyle=x.createPattern(noise(180,180,.022,9),'repeat');x.fillRect(0,0,w,h);
  this.bg=c;
  const t=mk(this.S,this.S),y=this.g(t),r=rnd(21);y.fillStyle='#1c43a0';y.fillRect(0,0,800,800);
  for(let i=0;i<260;i++){const X=r()*800,Y=r()*800,q=14+r()*60,g=y.createRadialGradient(X,Y,0,X,Y,q),d=r()>.45;g.addColorStop(0,d?'rgba(9,24,84,.34)':'rgba(86,130,216,.36)');g.addColorStop(1,'rgba(40,80,170,0)');y.fillStyle=g;y.fillRect(X-q,Y-q,q*2,q*2)}
  this.tx=t}
 /* 조각들을 t만큼 그린 뒤 재료를 입힘 */
 motif(P,t,tx,o={}){const full=P.every(p=>t>=p.s+p.e),key=o.key||'a';this.done=this.done||{};
  if(full&&this.done[key])return this.done[key];
  this.buf=this.buf||{};const c=this.buf[key]&&this.buf[key].width===this.S?this.buf[key]:(this.buf[key]=mk(this.S,this.S)),x=c.getContext('2d');
  x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,c.width,c.height);x.setTransform(this.k,0,0,this.k,0,0);x.lineJoin='round';
  for(const p of P){const u=sg(t,p.s,p.s+p.e);if(u<=0)continue;const line=io(sg(u,0,.72)),fill=sg(u,.55,1);x.save();if(p.clip)x.clip(p.clip,'evenodd');
   if(o.drop){const z=1+.32*(1-out(sg(u,.45,1)));x.translate(p.x,p.y);x.scale(z,z);x.translate(-p.x,-p.y)}
   if(u<1){x.lineWidth=o.lw||2.2;x.setLineDash([p.n*line,p.n]);x.stroke(p.p);x.setLineDash([])}
   if(fill>0){if(o.stitch&&p.a>1000){const q=io(fill)*305;x.beginPath();x.rect(400-q,0,q*2,800);x.clip();x.globalAlpha=1}else x.globalAlpha=out(fill);x.fill(p.p,'evenodd')}
   x.restore()}
  x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-in';
  if(Array.isArray(tx)){x.drawImage(tx[0],0,0)}else x.drawImage(tx,0,0);
  x.globalCompositeOperation='source-over';if(full)this.done[key]=c;return c}
 put(c,dy=0){this.x.drawImage(c,this.cx-this.S/2,this.cy-this.S/2+dy)}
 draw(t,idle=0){this.t=t;const{x,w,h,d}=this;if(!w)return;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;this['dr_'+d.id](t,idle);
  const T=(s,a,b,y=10)=>{const e=this.q(s),v=out(sg(t,a,b));e.style.opacity=v;e.style.transform=v<1?`translateY(${(1-v)*y}px)`:'none'};
  T('.to',d.ht-.3,d.ht+.4);T('.h',d.ht,d.ht+.8,16);T('.m',d.mt,d.mt+.9);T('.c',d.mt+.7,d.mt+1.4,0);this.q('.tap').style.opacity=t<=0?1:1-sg(t,0,.25)}
 dr_silk(t){const{x,w,h,k,S}=this;x.drawImage(this.bg,0,0);
  if(t>1){const c=this.motif(M[this.d.k],t,this.tx,{stitch:1,lw:2.6});x.save();x.shadowColor='rgba(50,0,8,.55)';x.shadowBlur=5*k;x.shadowOffsetY=3.4*k;this.put(c);x.restore();
   const s=sg(t,4.0,5.5);if(s>0&&s<1){const b=this.sh=this.sh&&this.sh.width===S?this.sh:mk(S,S),y=b.getContext('2d');y.globalCompositeOperation='source-over';y.clearRect(0,0,S,S);y.drawImage(c,0,0);y.globalCompositeOperation='source-in';const X=lerp(-.2,1.2,io(s))*S,G=y.createLinearGradient(X-S*.12,0,X+S*.12,S*.12);G.addColorStop(0,'rgba(255,255,240,0)');G.addColorStop(.5,'rgba(255,255,240,.62)');G.addColorStop(1,'rgba(255,255,240,0)');y.fillStyle=G;y.fillRect(0,0,S,S);this.put(b)}}
  /* 보자기 네 귀 */
  const X=w/2,Y=h*.46,F=[[0,h,w,h,.42],[0,0,0,h,.28],[w,h,w,0,.16],[w,0,0,0,.02]];
  for(const[a,b,c,e,s]of F){const u=io(sg(t,s,s+.95));if(u>=1)continue;const bx=a===c?a:X,by=b===e?b:Y,q=1-u,ov=b===0&&e===0?1.07:1.02,ax=lerp(bx,X+(X-bx)*(ov-1),q),ay=lerp(by,Y+(Y-by)*(ov-1),q),v=a===c;
   const bulge=.10*q+.02;x.save();x.shadowColor=`rgba(20,0,10,${.6*Math.min(1,q*3)})`;x.shadowBlur=26*k;x.beginPath();x.moveTo(a,b);
   const nx=v?0:1,m=(i,j)=>[lerp(i,ax,.5)+(v?0:(i<X?-1:1)*w*bulge),lerp(j,ay,.5)+(v?(j<Y?-1:1)*h*bulge:0)];
   let z=m(a,b);x.quadraticCurveTo(z[0],z[1],ax,ay);z=m(c,e);x.quadraticCurveTo(z[0],z[1],c,e);x.closePath();x.fillStyle='#4b1534';x.fill();x.shadowColor='transparent';x.save();x.clip();x.drawImage(this.fl,0,0);
   const G=x.createLinearGradient(bx,by,ax,ay);G.addColorStop(0,'rgba(20,0,12,.42)');G.addColorStop(.55,'rgba(20,0,12,0)');G.addColorStop(.93,'rgba(255,214,190,.13)');G.addColorStop(1,'rgba(255,214,190,.26)');x.fillStyle=G;x.fillRect(0,0,w,h);x.restore();
   x.strokeStyle='rgba(238,200,120,.62)';x.lineWidth=1.6*k;x.setLineDash([7*k,5*k]);x.beginPath();x.moveTo(a,b);z=m(a,b);x.quadraticCurveTo(z[0],z[1],ax,ay);z=m(c,e);x.quadraticCurveTo(z[0],z[1],c,e);x.save();x.clip();x.lineWidth=16*k;x.strokeStyle='transparent';x.restore();x.stroke();x.restore()}
  const f=1-sg(t,0,.3);if(f>0){const r=74*k;x.save();x.globalAlpha=f;x.translate(X,Y);x.scale(2-f,2-f);x.shadowColor='rgba(10,0,6,.6)';x.shadowBlur=16*k;x.shadowOffsetY=6*k;x.fillStyle='#a81a30';x.beginPath();x.arc(0,0,r,0,7);x.fill();x.shadowColor='transparent';x.strokeStyle='#e6bf6c';x.lineWidth=2.6*k;x.beginPath();x.arc(0,0,r*.9,0,7);x.stroke();const z=r*1.36;x.drawImage(this.mini||(this.mini=this.full(M[this.d.k],this.tx)),-z*.665*1,-z*.665*1,z*1.33,z*1.33);x.restore()}}
 full(P,tx){const c=mk(this.S,this.S),x=this.g(c);for(const p of P)x.fill(p.p,'evenodd');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-in';x.drawImage(tx,0,0);return c}
 dr_nacre(t,idle){const{x,k,S}=this;x.drawImage(this.bg,0,0);
  const e=1-sg(t,3,4);if(e>0){x.save();x.translate(this.cx-S/2,this.cy-S/2);x.scale(k,k);x.strokeStyle=`rgba(226,196,180,${.30*e})`;x.lineWidth=1.3;for(const p of M[this.d.k])x.stroke(p.p);x.restore()}
  const c=this.motif(M[this.d.k],t,this.tx,{drop:1,lw:1.8});
  x.save();x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=4*k;x.shadowOffsetY=2*k;this.put(c);x.restore();
  /* 보는 각도에 따라 바뀌는 자개 빛 */
  const v=.5-.5*Math.cos((t*.9+idle*.9)+(this.tilt||0)*4),b=this.sh=this.sh&&this.sh.width===S?this.sh:mk(S,S),y=b.getContext('2d');y.globalCompositeOperation='source-over';y.clearRect(0,0,S,S);y.drawImage(c,0,0);y.globalCompositeOperation='source-in';y.drawImage(this.tx[1],0,0);x.globalAlpha=v;this.put(b);x.globalAlpha=1;
  for(const p of M[this.d.k]){const u=sg(t,p.s+p.e*.8,p.s+p.e*.8+.5);if(u>0&&u<1){const r=Math.sqrt(p.a)*k*(.5+u*.9),X=this.cx+(p.x-400)*k,Y=this.cy+(p.y-400)*k,G=x.createRadialGradient(X,Y,0,X,Y,r);G.addColorStop(0,`rgba(230,255,250,${.5*(1-u)})`);G.addColorStop(1,'rgba(230,255,250,0)');x.fillStyle=G;x.fillRect(X-r,Y-r,r*2,r*2)}}}
 dr_porcelain(t,idle){const{x,k,cx,cy,S,w}=this;x.drawImage(this.bg,0,0);
  const dr=1-sg(t,0,.5);if(dr>0){x.fillStyle=`rgba(28,67,160,${dr})`;x.beginPath();const r=(15+30*(1-dr))*k;x.arc(cx,cy,r,0,7);x.fill()}
  for(let i=0;i<3;i++){const u=sg(t,.08+i*.28,1.7+i*.28);if(u>0&&u<1){x.strokeStyle=`rgba(28,67,160,${.42*(1-u)})`;x.lineWidth=(5-3*u)*k;x.beginPath();x.arc(cx,cy,out(u)*330*k,0,7);x.stroke()}}
  x.globalCompositeOperation='multiply';
  const rr=io(sg(t,.6,2.6));if(rr>0){x.strokeStyle='#2a51ad';for(const[R,l]of[[318,4.2],[329,1.6]]){x.lineWidth=l*k;x.beginPath();x.arc(cx,cy,R*k,-1.57,-1.57+6.2832*rr);x.stroke()}}
  const A=this.rA=this.rA||M[this.d.k].filter(p=>p.ring),B=this.rB=this.rB||M[this.d.k].filter(p=>!p.ring);
  const a=(1-out(sg(t,.7,4)))*-.5+idle*.035;x.save();x.translate(cx,cy);x.rotate(a);x.drawImage(this.motif(A,t,this.tx,{key:'a',lw:1.4}),-S/2,-S/2);x.restore();
  const dy=(1-out(sg(t,2,4.4)))*74*k+Math.sin(idle*1.1)*3.2*k*Math.min(1,idle);if(t>1)this.put(this.motif(B,t,this.tx,{key:'b',lw:1.6}),this.d.k==='plum2'?0:dy);
  x.globalCompositeOperation='source-over'}
}
/* 효과음: 녹음 파일 없이 카드가 열리기 전에 계산해 만든다. 재료 소리 + 마지막에 가야금풍 두세 음 */
const store={get(k,d){try{return JSON.parse(localStorage.getItem('bok:'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('bok:'+k,JSON.stringify(v))}catch{}}};
const SR=32000;
const tune=(id,P,ht,end)=>{const n=Math.round((end+1.6)*SR),bus=()=>[0,0,0].map(()=>new Float32Array(n)),r=rnd(id.length*97+id.charCodeAt(0)),TAU=6.2832;let[A,B,wet]=bus();
 const put=(i,v,pan,w)=>{if(i<0||i>=n)return;A[i]+=v*(1-pan*.6);B[i]+=v*(1+pan*.6);wet[i]+=v*w};
 /* 바람, 천, 종이: 높낮이가 움직이는 고른 잡음 */
 const wind=(t,len,f0,f1,q,g,p0=0,p1=0,rough=0)=>{let a=0,b=0,z=1,zt=1;const N=len*SR|0,o=t*SR|0;for(let i=0;i<N;i++){const u=i/N,f=2*Math.sin(Math.PI*Math.min(5200,f0*(f1/f0)**u)/SR),x=r()*2-1;b+=f*a;a+=f*(x-b-q*a);if(rough){if(i%160===0)zt=1-rough+rough*r()*2;z+=(zt-z)*.012}put(o+i,a*g*z*Math.sin(Math.PI*u**.7)**2,p0+(p1-p0)*u,.35)}};
 /* 두드리는 소리: 재료마다 다른 울림 [높이, 세기, 길이] */
 const hit=(t,M,g,pan=0,w=.5,at=.0012)=>{const o=t*SR|0;for(const[f,a,d]of M){const N=Math.min(n-o,d*5*SR|0),k=TAU*f/SR,h=r()*.6;for(let i=0;i<N;i++){const s=i/SR;put(o+i,Math.sin(k*i+h)*a*g*Math.exp(-s/d)*(s<at?s/at:1),pan,w)}}};
 /* 금박 바스락 */
 const flake=(t,g,pan)=>{const N=(.002+r()*.007)*SR|0,o=t*SR|0,f=2*Math.sin(Math.PI*(2600+r()*2500)/SR);let a=0,b=0;for(let i=0;i<N*3;i++){b+=f*a;a+=f*((i<N?r()*2-1:0)-b-.35*a);put(o+i,a*g*Math.exp(-i/N),pan,.22)}};
 /* 줄 뜯는 소리 */
 const string=(t,f,g,pan=0,bend=.012)=>{const L=Math.ceil(SR/f)+2,b=new Float32Array(L*2),N=Math.min(n-(t*SR|0),3*SR),o=t*SR|0,Z=b.length;let lp=0;for(let i=0;i<L;i++){lp+=.32*((r()*2-1)-lp);b[i]=lp}
  const pk=L*.18|0,c=Float32Array.from(b.subarray(0,L));let m=0;for(let i=0;i<L;i++){b[i]=c[i]-c[(i+pk)%L]*.8;m+=b[i]/L}for(let i=0;i<L;i++)b[i]-=m;
  let w=L,y1=0,h=0;for(let i=0;i<N;i++){const s=i/SR,D=SR/(f*(1+bend*Math.exp(-s*9)+.0022*Math.sin(TAU*5.2*s)*Math.min(1,s*1.4)))-.5,q=w-D+Z*4,j=Math.floor(q),e=q-j,x=b[j%Z]*(1-e)+b[(j+1)%Z]*e,y=(x*.5+y1*.5)*.9962;y1=x;b[w%Z]=y;w++;h+=.25*(x-h);put(o+i,(h*.75+x*.25)*g*Math.min(1,s*500)*Math.min(1,(N-i)/4000),pan,.55)}};
 const wood=[[196,1,.05],[412,.6,.035],[730,.35,.02],[1240,.15,.012]],shell=f=>[[f,.8,.045],[f*1.72,.35,.028],[f*2.64,.15,.014]],silver=f=>[[f,.7,.42],[f*1.51,.42,.30],[f*2.24,.22,.16],[f*3.1,.08,.08]];
 const drop=(t,f,g,pan=0)=>{const N=.22*SR|0,o=t*SR|0;let h=0;for(let i=0;i<N;i++){const s=i/SR;h+=TAU*f*(1+1.5*(1-Math.exp(-s*26)))/SR;put(o+i,Math.sin(h)*g*Math.exp(-s*22)*Math.min(1,s*400),pan,.9)}};
 const Q={
  silk(){[[.02,.9,0,.1],[.16,.95,-.5,-.2],[.30,.9,.5,.2],[.46,.9,0,-.1]].forEach(([t,l,a,b],i)=>wind(t,l,700,1900+i*260,1.1,.30,a,b,.55));hit(.03,[[150,1,.05],[260,.4,.03]],.16);return[[0,196],[.24,293.66],[.52,392]]},
  paper(){wind(.05,.5,1500,700,1.2,.13,0,0,.5);wind(.15,2.1,240,620,.9,.30,-.1,.1,.35);for(let i=0;i<9;i++)flake(.3+r()*1.6,.16,r()*.8-.4);return[[0,220],[.34,329.63],[.68,293.66]]},
  gold(){wind(0,3.1,480,1500,1,.17,-.6,.7,.3);for(let i=0;i<190;i++){const u=Math.sqrt(-2*Math.log(1-r()*.99))*.55;const t=.03+u*1.25;flake(t,.12+r()*r()*.5,-.7+u*.75+r()*.3)}return[[0,293.66],[.22,440],[.44,587.33]]},
  silver(){wind(0,.7,900,420,1.2,.14,0,0,.3);[[.40,2093,.16],[.47,2637,.10],[.86,2349,.10],[1.02,3136,.055],[1.55,2637,.06],[2.35,2093,.035]].forEach(([t,f,g],i)=>hit(t,silver(f),g,i%2?.4:-.4,.8));return[[0,293.66],[.26,369.99],[.52,440]]},
  cake(){hit(.26,[[118,1,.075],[236,.5,.04],[520,.2,.015]],.55,0,.35);wind(.6,1,380,1100,1.1,.17,0,.3,.25);hit(1.72,wood,.10,.3);return[[0,261.63],[.2,329.63],[.4,392]]},
  wood(){hit(.02,silver(1180).map(([f,a,d])=>[f,a,d*.16]),.16);hit(.05,wood,.30);wind(.06,1.25,300,430,.7,.27,0,0,.75);hit(1.3,wood.map(([f,a,d])=>[f*.72,a,d*1.5]),.26);return[[0,174.61],[.3,261.63],[.6,349.23]]},
  nacre(){const F=[1318.5,1480,1760,1975.5,2217.5];let l=-1;P.map(p=>p.s+p.e*.7).sort((a,b)=>a-b).forEach(t=>{if(t-l<.055)return;l=t;hit(t,shell(F[r()*5|0]),.10+r()*.08,r()*1.4-.7,.6)});return[[0,220],[.28,277.18],[.56,329.63]]},
  porcelain(){drop(.02,560,.36);drop(.37,680,.16,-.4);drop(.66,610,.10,.4);wind(.1,2.6,260,520,.8,.16,-.3,.3,.4);drop(2.15,760,.12,.2);drop(2.9,860,.07,-.3);return[[0,246.94],[.26,329.63],[.52,493.88]]},
  sew(){for(let i=0;i<7;i++)wind(.08+i*.38+r()*.07,.30,1500+r()*300,3000+r()*500,1.3,.12,i%2?.35:-.35,i%2?-.1:.1,.25);return[[0,233.08],[.22,293.66],[.44,349.23]]},
  kite(){wind(.35,.55,900,1500,1.3,.11,-.3,.1,.5);wind(.95,.7,1000,1700,1.3,.12,.2,-.2,.5);wind(1.95,2.7,320,980,.9,.34,-.5,.6,.35);for(let t=2.05,g=.075;t<3.5;t+=g){g=t<2.6?g*.93:g*1.035;hit(t,[[1650,.6,.006],[2480,.35,.004],[620,.4,.012]],.07+.03*r(),.35,.4)}return[[0,196],[.22,293.66],[.44,392],[.7,440]]},
  clay(){wind(0,3.3,230,560,.9,.30,-.5,.4,.45);[[.75,1396.9,.085],[1.12,1760,.05],[2.2,1396.9,.045]].forEach(([t,f,g],i)=>hit(t,silver(f).map(([f,a,d])=>[f,a,d*2]),g,i%2?.5:.2,1,.004));return[[0,196],[.32,246.94],[.64,293.66]]}
 }[id]();
 /* 재료 소리와 가락의 크기를 따로 맞춘 뒤 더한다: 가장 큰 0.4초 기준 */
 const even=v=>{const W=SR*.4|0;let m=1e-9;for(let s=0;s+W<n;s+=W>>2){let e=0;for(let i=s;i<s+W;i++)e+=A[i]*A[i]+B[i]*B[i];m=Math.max(m,e/W/2)}const g=v/Math.sqrt(m);for(const b of[A,B,wet])for(let i=0;i<n;i++)b[i]*=g;return[A,B,wet]};
 const fx=even({sew:.036,paper:.04,gold:.055,nacre:.045,kite:.04}[id]||.05);[A,B,wet]=bus();Q.forEach(([t,f],i)=>string(ht-.05+t,f,.62-.06*i,[-.2,.05,.25,0][i]));even(.068).forEach((b,c)=>{for(let i=0;i<n;i++)b[i]+=fx[c][i]});const dry=[A,B];
 /* 작은 방의 울림 */
 const O=dry.map((d,c)=>{const o=new Float32Array(n),K=[1187,1277,1423,1559].map(k=>k+c*37);for(const k of K){const b=new Float32Array(k);let j=0,l=0;for(let i=0;i<n;i++){const y=b[j];l+=.45*(y-l);b[j]=wet[i]+l*.74;o[i]+=y*.13;if(++j===k)j=0}}for(const k of[347+c*11,113+c*7]){const b=new Float32Array(k);let j=0;for(let i=0;i<n;i++){const y=b[j],x=o[i]+y*.6;b[j]=x;o[i]=y-x*.6;if(++j===k)j=0}}for(let i=0;i<n;i++)o[i]+=d[i];return o});
 /* 끝을 부드럽게 줄이고, 튀는 소리는 둥글게 누른다 */
 const F=SR*.9;for(const o of O)for(let i=0;i<n;i++)o[i]=.6*Math.tanh(o[i]/.6)*Math.min(1,(n-1-i)/F);return O};
/* 재생: 카드를 누르는 순간 움직임과 함께 시작한다. 화면을 떠나면 멈춘다 */
let ac=null,sn=null,sb={},son=store.get('sound',true);
const hush=()=>{if(sn){const{s,g}=sn;sn=null;g.gain.setTargetAtTime(0,ac.currentTime,.03);s.stop(ac.currentTime+.2)}};
const ready=d=>{if(sb.k!==d.k)sb={k:d.k,o:tune(d.id,M[d.k],d.ht,d.end)};return sb};
const ring=(d,at=0)=>{hush();if(!son)return;try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();if(navigator.audioSession)navigator.audioSession.type='ambient'}ac.resume();const c=ready(d);if(!c.b){c.b=ac.createBuffer(2,c.o[0].length,SR);c.o.forEach((x,i)=>c.b.copyToChannel(x,i))}
 if(at>=c.b.duration)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=c.b;s.connect(g).connect(ac.destination);s.start(0,at);sn={s,g};s.onended=()=>{if(sn&&sn.s===s)sn=null}}catch{}};
/* ---- 새 재료 셋 ---- */
Object.assign(Card.prototype,{
 folds(x,seed,a,b,z=.1){const{w,h}=this,r=rnd(seed);for(let i=0;i<4;i++){const X=w*(i*.3-.1+r()*.1),W=w*(.5+r()*.25);x.save();x.translate(X,0);x.transform(1,0,-.22,1,0,0);const f=x.createLinearGradient(0,0,W,0);f.addColorStop(0,a+'0)');f.addColorStop(.42,a+z+')');f.addColorStop(.75,b+z*.5+')');f.addColorStop(1,b+'0)');x.fillStyle=f;x.fillRect(0,0,W,h);x.restore()}},
 /* 은 노리개 */
 pre_silver(){const{w,h,k,S}=this,u=w/360,c=mk(w,h),x=c.getContext('2d'),r=rnd(31);let G=x.createLinearGradient(0,0,w*.7,h);G.addColorStop(0,'#d3e4dc');G.addColorStop(1,'#b2cbc1');x.fillStyle=G;x.fillRect(0,0,w,h);this.folds(x,5,'rgba(255,255,255,','rgba(30,80,70,');
  for(let y=0;y<h;y+=Math.max(2,u)){x.fillStyle=r()>.5?`rgba(255,255,255,${r()*.05})`:`rgba(30,80,70,${r()*.022})`;x.fillRect(0,y,w,Math.max(1,u*.5))}this.bg=c;
  const K=this.d.k;if(K==='butterfly'){const first=p=>new Path2D(p.d.slice(0,p.d.indexOf('Z')+1)),big=M.butterfly.filter(p=>p.a>1500||p.b[2]-p.b[0]>380);
  const plate=mk(S,S),a=this.g(plate);G=a.createLinearGradient(100,220,700,600);G.addColorStop(0,'#f4f6f7');G.addColorStop(.3,'#aab3b8');G.addColorStop(.52,'#e9edef');G.addColorStop(.75,'#8f999f');G.addColorStop(1,'#d5dbde');a.fillStyle=G;big.forEach((p,i)=>i&&a.fill(first(p)));a.fill(M.butterfly[0].p,'evenodd');a.beginPath();a.ellipse(400,415,40,78,0,0,7);a.fill();this.plate=plate;
  const en=mk(S,S),e=this.g(en);big.forEach((p,i)=>{if(!i)return;e.save();e.clip(first(p));const up=p.y<420;G=e.createRadialGradient(400,370,20,400,370,320);if(up){G.addColorStop(0,'#2b8f8a');G.addColorStop(.55,'#1f5f97');G.addColorStop(1,'#2a3f86')}else{G.addColorStop(0,'#d8923a');G.addColorStop(.5,'#c9493f');G.addColorStop(1,'#9d2d4b')}e.fillStyle=G;e.fillRect(90,200,620,400);
   if(up){const X=p.x<400?1:-1,cx=400-X*110;for(const[R,C]of[[46,'#f0d9a0'],[15,'#d2503f']]){e.fillStyle=C;e.beginPath();e.arc(p.x<400?290:510,358,R,0,7);e.fill()}}e.restore()});this.en=en}else this.jewel(K);
  const s=mk(S,S),y=this.g(s);G=y.createLinearGradient(100,220,640,640);[['0','#ffffff'],['.18','#c3cbd0'],['.34','#f7f9fa'],['.5','#a5afb5'],['.64','#f1f4f5'],['.82','#9aa5ab'],['1','#e8ecee']].forEach(([o,C])=>G.addColorStop(+o,C));y.fillStyle=G;y.fillRect(0,0,800,800);for(let i=0;i<500;i++){y.strokeStyle=r()>.5?'rgba(255,255,255,.18)':'rgba(60,75,85,.10)';y.lineWidth=.8;const X=r()*800,Y=r()*800;y.beginPath();y.moveTo(X,Y);y.lineTo(X+30+r()*50,Y-8);y.stroke()}this.tx=s;
  this.tas=[['#d9483b','#a92a26','#f0796a'],['#e0a63a','#b47a1f','#f4cc74'],['#2f62a8','#1e437c','#5d90d0']].map((C,i)=>{const c=mk(90*k,250*k),x=c.getContext('2d'),r=rnd(40+i);x.scale(k,k);x.translate(45,0);
   for(let n=0;n<130;n++){const q=(r()-.5)*2,L=200+r()*26-Math.abs(q)*10;x.strokeStyle=C[r()>.6?1:r()>.45?2:0];x.lineWidth=1.3;x.beginPath();x.moveTo(q*11,26);x.bezierCurveTo(q*19,60,q*24,120,q*26,L);x.stroke()}
   const g=x.createLinearGradient(-14,0,14,0);g.addColorStop(0,'#8c969c');g.addColorStop(.35,'#ffffff');g.addColorStop(1,'#8c969c');x.fillStyle=g;x.beginPath();x.roundRect(-13,8,26,24,5);x.fill();x.fillStyle=C[0];x.fillRect(-13,17,26,5);return c})},
 dr_silver(t,idle){const{x,w,h,k,cx,cy,S}=this;x.drawImage(this.bg,0,0);
  const dy=-h*.43*Math.exp(-3.6*t)*Math.cos(4.6*t),sw=(.15*Math.exp(-.95*t)*Math.sin(3.1*t))*sg(t,0,.3)+.013*Math.sin(idle*1.25),lag=(.17*Math.exp(-.8*t)*Math.sin(3.1*t-.9))*sg(t,0,.5)+.022*Math.sin(idle*1.25-.8);
  const V=(X,Y)=>[(X-400)*k,cy+dy+(Y-400)*k+h*.2];x.save();x.translate(cx,-h*.2);x.rotate(sw);
  const cord=(f,W=7)=>{for(const[C,z]of[['#8f211e',W],['#d9483b',W*.72],['rgba(255,190,175,.75)',W*.2]]){x.strokeStyle=C;x.lineWidth=z*k;x.lineCap='round';x.beginPath();f();x.stroke()}};
  x.shadowColor='rgba(20,60,52,.28)';x.shadowBlur=7*k;x.shadowOffsetX=5*k;x.shadowOffsetY=9*k;
  const J={butterfly:[232,[322,566,26],[478,566,26],[400,480,92]],phoenix:[84,[318,690,34],[482,690,34],[400,714,34]],turtle:[112,[318,610,96],[482,610,96],[400,660,52]]}[this.d.k];const[a,b]=V(400,J[0]);cord(()=>{x.moveTo(-4*k,-h);x.lineTo(-4*k,b-62*k);x.moveTo(4*k,-h);x.lineTo(4*k,b-62*k)},6);
  const N=b-44*k,o=k;cord(()=>{for(const s of[-1,1]){x.moveTo(0,N);x.bezierCurveTo(s*20*o,N-46*o,s*66*o,N-26*o,s*50*o,N+4*o);x.bezierCurveTo(s*40*o,N+24*o,s*16*o,N+12*o,0,N)}x.moveTo(0,N);x.lineTo(0,b)});
  cord(()=>{x.moveTo(-15*o,N);x.lineTo(0,N-17*o);x.lineTo(15*o,N);x.lineTo(0,N+17*o);x.closePath();x.moveTo(-8*o,N-8*o);x.lineTo(8*o,N+8*o);x.moveTo(8*o,N-8*o);x.lineTo(-8*o,N+8*o)},6);
  [[...J[1],1],[...J[2],2],[...J[3],0]].forEach(([X,Y,L,i])=>{const[p,q]=V(X,Y);x.save();x.translate(p,q);x.rotate(lag-sw*.6);x.strokeStyle=['#b8332b','#b9822a','#27528f'][i];x.lineWidth=4*k;x.beginPath();x.moveTo(0,-14*k);x.lineTo(0,L*k);x.stroke();x.drawImage(this.tas[i],-45*k,(L-8)*k);x.restore()});
  const[X,Y]=V(400,400);x.drawImage(this.plate,X-S/2,Y-S/2);x.shadowColor='transparent';x.shadowBlur=x.shadowOffsetX=x.shadowOffsetY=0;
  x.globalAlpha=sg(t,1.5,3);if(t>1.5)x.drawImage(this.en,X-S/2,Y-S/2);x.globalAlpha=1;
  if(t>.8){const c=this.motif(M[this.d.k],t,this.tx,{lw:2});x.shadowColor='rgba(10,20,45,.6)';x.shadowBlur=1.6*k;x.shadowOffsetY=1.6*k;x.drawImage(c,X-S/2,Y-S/2);x.shadowColor='transparent';
   const s=sg(t,3.6,5);if(s>0&&s<1){const b=this.sh=this.sh&&this.sh.width===S?this.sh:mk(S,S),y=b.getContext('2d');y.globalCompositeOperation='source-over';y.clearRect(0,0,S,S);y.drawImage(this.plate,0,0);y.globalCompositeOperation='source-in';const Z=lerp(-.2,1.2,io(s))*S,G=y.createLinearGradient(Z-S*.1,0,Z+S*.1,S*.1);G.addColorStop(0,'rgba(255,255,255,0)');G.addColorStop(.5,'rgba(255,255,255,.6)');G.addColorStop(1,'rgba(255,255,255,0)');y.fillStyle=G;y.fillRect(0,0,S,S);x.drawImage(b,X-S/2,Y-S/2)}}
  x.restore()},
 jewel(K){const{S}=this,plate=mk(S,S),a=this.g(plate),en=mk(S,S),e=this.g(en),sh=new Path2D();let G=a.createLinearGradient(100,120,700,700);G.addColorStop(0,'#f4f6f7');G.addColorStop(.3,'#aab3b8');G.addColorStop(.52,'#e9edef');G.addColorStop(.75,'#8f999f');G.addColorStop(1,'#d5dbde');a.fillStyle=G;
  if(K==='phoenix'){sh.arc(400,400,318,0,7);a.fill(sh);for(let i=0;i<48;i++){const q=i*Math.PI/24;a.beginPath();a.arc(400+Math.cos(q)*306,400+Math.sin(q)*306,6,0,7);a.fillStyle='#f7f9fa';a.fill();a.strokeStyle='rgba(60,75,85,.55)';a.lineWidth=1.4;a.stroke()}
   e.beginPath();e.arc(400,400,292,0,7);e.clip();G=e.createRadialGradient(330,300,30,400,400,310);G.addColorStop(0,'#2f9c96');G.addColorStop(.5,'#1d6a94');G.addColorStop(1,'#223a7c');e.fillStyle=G;e.fillRect(0,0,800,800);
   e.lineWidth=2.2;for(let i=0;i<5;i++)for(let j=0;j<12+i*6;j++){const R=70+i*54,q=j/(12+i*6)*6.2832+i*.3;e.strokeStyle='rgba(214,226,230,.34)';e.beginPath();e.arc(400+Math.cos(q)*R,400+Math.sin(q)*R,15,q-1.5,q+1.5);e.stroke()}
   e.lineWidth=5;e.strokeStyle='rgba(10,25,60,.5)';e.beginPath();e.arc(400,400,292,0,7);e.stroke()}
  else{sh.ellipse(400,447,182,232,0,0,7);for(const p of M.turtle)if(p.a>2500)sh.addPath(new Path2D(p.d.slice(0,p.d.indexOf('Z')+1)));a.fill(sh);e.clip(sh);G=e.createRadialGradient(400,400,20,400,440,260);G.addColorStop(0,'#e0a63a');G.addColorStop(.38,'#3a9c78');G.addColorStop(1,'#1d5f86');e.fillStyle=G;e.fillRect(0,0,800,800);e.fillStyle='#16283a';e.fillRect(340,130,120,70)}
  this.plate=plate;this.en=en},
 /* 쪽빛 천의 색실 모란 */
 pre_sew(){const{w,h,k}=this,u=w/360,c=mk(w,h),x=c.getContext('2d'),r=rnd(12);let G=x.createRadialGradient(w*.45,h*.42,0,w*.45,h*.42,h*.75);G.addColorStop(0,'#25506f');G.addColorStop(1,'#10273c');x.fillStyle=G;x.fillRect(0,0,w,h);
  const st=Math.max(2,u*1.25);for(let y=0;y<h;y+=st){x.fillStyle=`rgba(190,220,240,${r()*.075})`;x.fillRect(0,y,w,Math.max(1,st*.42))}for(let X=0;X<w;X+=st){x.fillStyle=`rgba(4,14,26,${r()*.17})`;x.fillRect(X,0,Math.max(1,st*.42),h)}this.folds(x,9,'rgba(170,210,235,','rgba(0,8,20,',.06);this.bg=c;
  const K=this.d.k,F=this.F={peony:[362,405],vine:[341,409],phoenix2:[386,346]}[K],core=this.core={peony:4,vine:2,phoenix2:10}[K],bud=[2,5],stem=[10,11];
  const PINK=[[0,'#b3214f'],[.3,'#d94a6b'],[.68,'#f08d94'],[1,'#ffd9d2']],LEAF=[[0,'#2f6f57'],[.55,'#5a9a6b'],[1,'#a9cf93']],TAIL=[['#b3214f','#f0838c'],['#c9852a','#ffd88a'],['#2f7f6a','#a6d9a4'],['#5560b8','#b9c4f5']];
  this.sp=M[K].map((p,i)=>{const[a,b,e,f]=p.b,c=mk((e-a+8)*k,(f-b+8)*k),x=c.getContext('2d');x.scale(k,k);x.translate(4-a,4-b);x.save();if(p.clip)x.clip(p.clip,'evenodd');
   if(K==='vine'&&i===2){const q=new Path2D(p.d.slice(0,p.d.indexOf('Z')+1));x.fillStyle='#f6c3bf';x.fill(q);x.save();x.clip(q);for(let j=0;j<240;j++){const A=j/240*6.2832;x.strokeStyle=j%2?'rgba(255,245,238,.5)':'rgba(200,90,110,.22)';x.lineWidth=2;x.beginPath();x.moveTo(341,409);x.lineTo(341+Math.cos(A)*170,409+Math.sin(A)*170);x.stroke()}x.restore()}
   x.clip(p.p,'evenodd');const bird=K==='phoenix2',pet=i===core||K==='peony'&&bud.includes(i)||bird,st=K==='peony'&&stem.includes(i);
   const O=i===core||bird?F:K==='vine'?F:pet?[p.x+(i===2?0:20),f+6]:st?[p.x,b-300]:[lerp(p.x,F[0],.75),lerp(p.y,F[1],.75)];
   const R=K==='vine'?(i===2?150:460):bird?(i===core?170:370):i===4?235:Math.hypot(e-a,f-b)*(pet?1:1.25);let G=x.createRadialGradient(O[0],O[1],0,O[0],O[1],R);
   let C=pet?PINK:st?[[0,'#5f8f5a'],[1,'#5f8f5a']]:LEAF;if(bird){const q=i===core?['#c9852a','#ffe0a0']:p.y>430&&p.x<520?TAIL[i%4]:p.y<200&&p.x>380&&p.x<520?TAIL[0]:TAIL[2+i%2];C=[[0,q[0]],[.35,q[0]],[1,q[1]]]}
   C.forEach(([o,c])=>G.addColorStop(o,c));x.fillStyle=G;x.fillRect(a-4,b-4,e-a+8,f-b+8);
   /* 땀 */
   const n=i===core?420:bird||K==='vine'?300:190;for(let j=0;j<n;j++){const A=j/n*6.2832,v=r();x.strokeStyle=v>.62?'rgba(255,245,235,.26)':v>.3?'rgba(60,0,30,.13)':'rgba(255,255,255,0)';if(!pet&&v<=.62&&v>.3)x.strokeStyle='rgba(0,30,20,.20)';x.lineWidth=1.7;x.setLineDash([17,1.6]);x.lineDashOffset=(j%3)*6;x.beginPath();x.moveTo(O[0],O[1]);x.lineTo(O[0]+Math.cos(A)*420,O[1]+Math.sin(A)*420);x.stroke()}x.setLineDash([]);
   x.strokeStyle=pet?'rgba(255,228,222,.85)':'rgba(214,236,190,.65)';x.lineWidth=3.4;x.stroke(p.p);x.strokeStyle='rgba(20,10,30,.35)';x.lineWidth=1;x.stroke(p.p);x.restore();
   const d=Math.hypot(p.x-F[0],p.y-F[1]);return{c,x:a-4,y:b-4,i,s:i===core?0:st?.9:1.0+d/300*1.5,e:i===core?2.7:1.3}});this.sp.sort((a,b)=>(a.i===core)-(b.i===core))},
 dr_sew(t){const{x,k,S,cx,cy,F,core:C}=this;x.drawImage(this.bg,0,0);const fin=t>=4.2;
  const go=x=>{x.shadowColor='rgba(0,8,20,.55)';x.shadowBlur=5*k;x.shadowOffsetY=3*k;for(const s of this.sp){const u=sg(t,s.s,s.s+s.e),v=s.i===C?io(u):out(u);if(s.i!==C&&u<=0)continue;const z=s.i===C?lerp(.24,1,v):lerp(.35,1,v),A=(1-v)*(s.i===C?-1.1:-.35);x.save();x.globalAlpha=s.i===C?1:Math.min(1,u*3);x.translate(F[0]*k,F[1]*k);x.rotate(A);x.scale(z,z);x.translate(-F[0]*k,-F[1]*k);x.drawImage(s.c,s.x*k,s.y*k);x.restore()}};
  if(fin){if(!this.fl2){this.fl2=mk(S,S);go(this.fl2.getContext('2d'))}this.put(this.fl2)}else{x.save();x.translate(cx-S/2,cy-S/2);go(x);x.restore()}
  const s=sg(t,3.6,5.2);if(s>0&&s<1&&this.fl2){const b=this.sh=this.sh&&this.sh.width===S?this.sh:mk(S,S),y=b.getContext('2d');y.globalCompositeOperation='source-over';y.clearRect(0,0,S,S);y.drawImage(this.fl2,0,0);y.globalCompositeOperation='source-atop';const R=io(s)*S*.75,G=y.createRadialGradient(S*.45,S*.5,Math.max(0,R-S*.14),S*.45,S*.5,R+1);G.addColorStop(0,'rgba(255,250,240,0)');G.addColorStop(.6,'rgba(255,250,240,.36)');G.addColorStop(1,'rgba(255,250,240,0)');y.fillStyle=G;y.fillRect(0,0,S,S);this.put(b)}},
 /* 나무함 */
 plank(A,B,seed){const{w,h}=this,u=w/360,c=mk(w,h),x=c.getContext('2d'),r=rnd(seed),G=x.createLinearGradient(0,0,w,h);G.addColorStop(0,A);G.addColorStop(1,B);x.fillStyle=G;x.fillRect(0,0,w,h);
  for(let i=0;i<260;i++){const Y=r()*h*1.1-h*.05,D=(r()-.5)*16*u,l=r()>.35;x.strokeStyle=l?`rgba(24,8,0,${.05+r()*.17})`:`rgba(255,205,150,${.03+r()*.08})`;x.lineWidth=(.5+r()*r()*3.2)*u;x.beginPath();x.moveTo(-5,Y);x.bezierCurveTo(w*.3,Y+Math.sin(Y/h*9)*26*u+D,w*.65,Y-Math.sin(Y/h*7+1)*22*u,w+5,Y+D);x.stroke()}
  for(let i=0;i<700;i++){x.fillStyle=`rgba(20,6,0,${r()*.22})`;x.fillRect(r()*w,r()*h,(3+r()*9)*u,Math.max(1,.5*u))}
  const g=x.createRadialGradient(w*.35,h*.25,0,w*.5,h*.45,h*.75);g.addColorStop(0,'rgba(255,215,160,.16)');g.addColorStop(.6,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(15,4,0,.42)');x.fillStyle=g;x.fillRect(0,0,w,h);return c},
 pre_wood(){const{S}=this;this.bg=this.plank('#6e3f22','#3f2113',6);this.lid=this.plank('#9a5a2e','#6d381c',17);
  let c=mk(S,S),x=this.g(c),G=x.createLinearGradient(100,100,700,700);G.addColorStop(0,'#1d0b04');G.addColorStop(1,'#3a1b0c');x.fillStyle=G;x.fillRect(0,0,800,800);this.tx=c;
  c=mk(S,S);x=this.g(c);const r=rnd(3);G=x.createLinearGradient(100,300,640,560);G.addColorStop(0,'#fffaf0');G.addColorStop(.5,'#f3e2c2');G.addColorStop(1,'#e2c698');x.fillStyle=G;x.fillRect(0,0,800,800);for(let i=0;i<260;i++){x.strokeStyle=`rgba(150,100,50,${r()*.14})`;x.lineWidth=.8+r();const Y=270+r()*300;x.beginPath();x.moveTo(90,Y);x.lineTo(710,Y+r()*8-4);x.stroke()}this.tx2=c},
 dr_wood(t){const{x,w,h,k}=this,u=w/360;x.drawImage(this.bg,0,0);
  const A=M[this.d.k].filter(p=>!p.bird),B=M[this.d.k].filter(p=>p.bird);
  if(t>.8){x.save();x.shadowColor='rgba(255,214,160,.42)';x.shadowBlur=1.2*k;x.shadowOffsetY=2*k;x.shadowOffsetX=1.2*k;this.put(this.motif(A,t,this.tx,{key:'a',lw:2}));x.restore()}
  if(t>1.9){x.save();x.shadowColor='rgba(12,3,0,.75)';x.shadowBlur=6*k;x.shadowOffsetY=4*k;this.put(this.motif(B,t,this.tx2,{key:'b',lw:2}));x.restore()}
  const s=sg(t,3.4,5.6);if(s>0&&s<1){const X=lerp(-.5,1.5,io(s))*w,G=x.createLinearGradient(X-w*.4,0,X+w*.4,h*.25);G.addColorStop(0,'rgba(255,220,160,0)');G.addColorStop(.5,'rgba(255,220,160,.17)');G.addColorStop(1,'rgba(255,220,160,0)');x.fillStyle=G;x.fillRect(0,0,w,h)}
  const v=io(sg(t,0,1.35));if(v<1){const Y=-h*1.04*v;x.save();x.translate(0,Y);x.shadowColor='rgba(10,2,0,.8)';x.shadowBlur=22*u;x.shadowOffsetY=8*u;x.drawImage(this.lid,0,0);x.shadowColor='transparent';
   x.strokeStyle='rgba(30,10,0,.55)';x.lineWidth=2*u;x.strokeRect(16*u,16*u,w-32*u,h-32*u);x.strokeStyle='rgba(255,215,165,.22)';x.lineWidth=u;x.strokeRect(17.5*u,17.5*u,w-32*u,h-32*u);
   const X=w/2,Z=h*.44,R=54*u;x.shadowColor='rgba(15,4,0,.7)';x.shadowBlur=9*u;x.shadowOffsetY=4*u;let G=x.createLinearGradient(X-R,Z-R,X+R,Z+R);G.addColorStop(0,'#f1d792');G.addColorStop(.45,'#b98a3e');G.addColorStop(.6,'#dcb764');G.addColorStop(1,'#7d5421');x.fillStyle=G;x.beginPath();x.arc(X,Z,R,0,7);x.fill();x.shadowBlur=0;x.shadowOffsetY=0;x.shadowColor='transparent';x.strokeStyle='rgba(70,40,8,.6)';x.lineWidth=1.2*u;x.beginPath();x.arc(X,Z,R*.88,0,7);x.stroke();
   for(let i=0;i<8;i++){const a=i*.785;x.fillStyle='#7a5220';x.beginPath();x.arc(X+Math.cos(a)*R*.94,Z+Math.sin(a)*R*.94,1.5*u,0,7);x.fill()}
   x.shadowColor='rgba(30,10,0,.7)';x.shadowBlur=5*u;x.shadowOffsetY=3*u;x.strokeStyle='#e9c979';x.lineWidth=5.5*u;x.beginPath();x.arc(X,Z+15*u,24*u,-1.2,4.34);x.stroke();x.fillStyle='#c99b4c';x.beginPath();x.arc(X,Z-9*u,7*u,0,7);x.fill();x.restore()}}
});
/* ---- 재료 넷 더: 한지 등, 금박, 절편, 기와 ---- */
Object.assign(Card.prototype,{
 /* 조각마다 색을 정해 색판을 만든다 */
 tint(f){const c=mk(this.S,this.S),x=this.g(c);M[this.d.k].forEach((p,i)=>{const[a,b]=f(p,i),[X,Y,E,F]=p.b,G=x.createLinearGradient(X,Y,E,F);G.addColorStop(0,a);G.addColorStop(1,b);x.save();x.clip(p.p,'evenodd');x.fillStyle=G;x.fillRect(X-3,Y-3,E-X+6,F-Y+6);x.restore();x.strokeStyle=b;x.lineWidth=2;x.stroke(p.p)});return c},
 weave(x,a,b,seed){const{w,h}=this,u=w/360,r=rnd(seed),st=Math.max(2,u*1.2);for(let y=0;y<h;y+=st){x.fillStyle=`rgba(${a},${r()*.09})`;x.fillRect(0,y,w,Math.max(1,st*.42))}for(let X=0;X<w;X+=st){x.fillStyle=`rgba(${b},${r()*.07})`;x.fillRect(X,0,Math.max(1,st*.42),h)}},
 /* 한지 등 */
 pre_paper(){const{w,h}=this,u=w/360,c=mk(w,h),x=c.getContext('2d'),r=rnd(14);let G=x.createRadialGradient(w*.5,h*.46,0,w*.5,h*.46,h*.68);G.addColorStop(0,'#fff0c4');G.addColorStop(.45,'#fbd990');G.addColorStop(1,'#e2a052');x.fillStyle=G;x.fillRect(0,0,w,h);
  for(let i=0;i<420;i++){const X=r()*w,Y=r()*h,A=r()*6.28,L=(10+r()*46)*u,B=(r()-.5)*24*u;x.strokeStyle=r()>.42?`rgba(255,252,236,${.10+r()*.26})`:`rgba(150,84,24,${.05+r()*.13})`;x.lineWidth=(.4+r()*1.1)*u;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+Math.cos(A)*L*.5-Math.sin(A)*B,Y+Math.sin(A)*L*.5+Math.cos(A)*B,X+Math.cos(A)*L,Y+Math.sin(A)*L);x.stroke()}
  const f=6*u;if(!this.ov){x.fillStyle='#5b2f16';x.fillRect(0,0,f,h);x.fillRect(w-f,0,f,h);x.fillRect(0,0,w,f);x.fillRect(0,h-f,w,f);for(const[a,b,e,g]of[[f,0,f+16*u,0],[w-f,0,w-f-16*u,0],[0,f,0,f+16*u],[0,h-f,0,h-f-16*u]]){G=x.createLinearGradient(a,b,e,g);G.addColorStop(0,'rgba(96,44,10,.42)');G.addColorStop(1,'rgba(96,44,10,0)');x.fillStyle=G;x.fillRect(f,f,w-2*f,h-2*f)}}
  this.bg=c;const K=this.d.k;
  this.tx=this.tint((p,i)=>K==='mum'?(i===0||i===52?['#6f9347','#3d6a37']:p.x>400&&p.y<460?['#e5653a','#b8322c']:['#e79a2c','#c4601d']):K==='bamboo'?(i===1?['#7fa04a','#2f6a4b']:['#5b8d4e','#2b5f49']):Math.abs(p.x-400)>165&&p.a>9000?['#c9812a','#a3541c']:p.a>8000?['#c8402f','#96242c']:i%3?['#3f6f86','#244d6b']:['#d98a2b','#b85a1e'])},
 dr_paper(t,idle){const{x,w,h}=this;x.drawImage(this.bg,0,0);
  if(t>.7){x.save();x.globalCompositeOperation='multiply';x.globalAlpha=.9;this.put(this.motif(M[this.d.k],t,this.tx,{drop:1,lw:1.6}));x.restore()}
  /* 불빛: 심지에서 번지고, 켜진 뒤에는 아주 조금 일렁인다 */
  const g=io(sg(t,.1,2.1)),fl=t<=0?0:.035*Math.sin(t*7)*(1-sg(t,1.2,2.4))+.018*Math.sin(idle*2.1)+.012*Math.sin(idle*3.7+1),d=cl(1-g+fl*(g>0?1:0));
  if(d>0||fl){const R=h*(.16+g*1.5),G=x.createRadialGradient(w*.5,h*.46,0,w*.5,h*.46,R),a=.9*Math.max(0,d);G.addColorStop(0,`rgba(58,26,10,${a*.30})`);G.addColorStop(.5,`rgba(52,23,10,${a*.72})`);G.addColorStop(1,`rgba(40,17,9,${a})`);x.fillStyle=G;x.fillRect(0,0,w,h)}},
 /* 연지빛 천에 금박 */
 pre_gold(){const{w,h,S}=this,c=mk(w,h),x=c.getContext('2d'),r=rnd(23);let G=x.createLinearGradient(0,0,w*.8,h);G.addColorStop(0,'#f3c3c3');G.addColorStop(1,'#dc959e');x.fillStyle=G;x.fillRect(0,0,w,h);this.weave(x,'255,250,246','120,30,50',4);this.folds(x,15,'rgba(255,246,240,','rgba(130,30,55,',.14);this.bg=c;
  const s=mk(S,S),y=this.g(s);G=y.createLinearGradient(80,90,720,710);[[0,'#fbe9a8'],[.16,'#cf9a34'],[.33,'#f3d47c'],[.5,'#b97d1f'],[.66,'#f0cc6c'],[.83,'#bb8226'],[1,'#f7e09a']].forEach(([o,C])=>G.addColorStop(o,C));y.fillStyle=G;y.fillRect(0,0,800,800);
  for(let i=0;i<520;i++){const X=r()*800,Y=r()*800;y.fillStyle=r()>.5?`rgba(255,250,210,${r()*.34})`:`rgba(120,66,6,${r()*.20})`;y.beginPath();y.moveTo(X,Y);for(let j=0;j<4;j++)y.lineTo(X+(r()-.5)*56,Y+(r()-.5)*56);y.fill()}this.tx=s;
  const P=M[this.d.k];this.fk=Array.from({length:120},(_,i)=>{const[a,b,e,f]=P[i%P.length].b;return{x:lerp(a,e,.2+r()*.6),y:lerp(b,f,.2+r()*.6)}});
  /* 문양이 비쳐 보이는 금박 한 장. 잘게 나뉘어 있다가 바람결 순서대로 떨어진다 */
  const N=15,A=58,B=742,q=(B-A)/N,pt=[],on=x.createPattern?mk(8,8).getContext('2d'):0;for(let v=0;v<=N;v++)for(let u=0;u<=N;u++){const o=!u||!v||u===N||v===N,m=o?.34:.8;pt.push([A+u*q+(r()-.5)*q*m,B-(N-v)*q+(r()-.5)*q*m])}
  this.pc=[];const add=g=>{const X=g.reduce((n,a)=>n+a[0],0)/g.length,Y=g.reduce((n,a)=>n+a[1],0)/g.length;this.pc.push({g,h:g.map(a=>a.map(n=>n<A+q*.3?n-24:n>B-q*.3?n+24:n)),X,Y,s:.02+1.75*((X-A)*.62+(B-Y)*.38)/(B-A)+r()*r()*.75,e:1+r()*.6,dx:150+r()*330,dy:-70-r()*260,a:(r()-.5)*7,z:P.some(p=>on.isPointInPath(p.p,X,Y,'evenodd'))?.42:.85,c:r()*6})};
  for(let v=0;v<N;v++)for(let u=0;u<N;u++){const a=v*(N+1)+u,g=[pt[a],pt[a+1],pt[a+N+2],pt[a+N+1]],o=r();o<.3?add(g):o<.65?(add([g[0],g[1],g[2]]),add([g[0],g[2],g[3]])):(add([g[0],g[1],g[3]]),add([g[1],g[2],g[3]]))}
  const l=mk(S,S),z=this.g(l),D=new Path2D();this.pc.forEach(c=>{c.g.forEach((a,i)=>i?D.lineTo(...a):D.moveTo(...a));D.closePath()});z.save();z.clip(D);z.setTransform(1,0,0,1,0,0);z.drawImage(s,0,0);z.setTransform(this.k,0,0,this.k,0,0);
  z.globalAlpha=.55;z.fillStyle=G;z.fillRect(0,0,800,800);z.globalAlpha=1;
  for(let i=0;i<26;i++){const X=A+r()*(B-A),Y=A+r()*(B-A),L=60+r()*190,W=r()*6.28;z.strokeStyle=i%2?'rgba(255,250,215,.30)':'rgba(120,66,6,.20)';z.lineWidth=.8+r()*1.4;z.beginPath();z.moveTo(X,Y);z.quadraticCurveTo(X+Math.cos(W)*L*.5+r()*24,Y+Math.sin(W)*L*.5,X+Math.cos(W)*L,Y+Math.sin(W)*L);z.stroke()}
  for(const[o,C]of[[2,'rgba(96,50,0,.46)'],[-1.6,'rgba(255,252,225,.80)']]){z.save();z.translate(o,o);z.strokeStyle=C;z.lineWidth=2.6;for(const p of P)z.stroke(p.p);z.restore()}
  z.restore();this.lf=l;this.ls=null;
  /* 그림자는 매번 새로 흐리지 않게 미리 구워 둔다 */
  const bake=(c,C,b,o)=>{const q=mk(S,S),y=q.getContext('2d');y.shadowColor=C;y.shadowBlur=b*this.k;y.shadowOffsetY=o*this.k;y.drawImage(c,0,0);return q};this.lb=bake(l,'rgba(110,20,40,.45)',5,3);this.mt=bake(this.motif(P,99,s),'rgba(110,20,40,.42)',2.4,1.8)},
 dr_gold(t,idle){const{x,k,cx,cy,S}=this;x.drawImage(this.bg,0,0);const V=(X,Y)=>[cx+(X-400)*k,cy+(Y-400)*k];
  if(t>0){this.put(this.mt);const c=this.motif(M[this.d.k],99,this.tx);
   const s=sg(t,3.7,5.1);if(s>0&&s<1){const b=this.sh=this.sh&&this.sh.width===S?this.sh:mk(S,S),y=b.getContext('2d');y.globalCompositeOperation='source-over';y.clearRect(0,0,S,S);y.drawImage(c,0,0);y.globalCompositeOperation='source-in';const Z=lerp(-.2,1.2,io(s))*S,G=y.createLinearGradient(Z-S*.12,0,Z+S*.12,S*.12);G.addColorStop(0,'rgba(255,255,240,0)');G.addColorStop(.5,'rgba(255,255,240,.75)');G.addColorStop(1,'rgba(255,255,240,0)');y.fillStyle=G;y.fillRect(0,0,S,S);this.put(b)}}
  if(t<4){const poly=(x,g,X=0,Y=0)=>{x.beginPath();g.forEach((a,i)=>i?x.lineTo(a[0]-X,a[1]-Y):x.moveTo(a[0]-X,a[1]-Y));x.closePath()};
   if(!this.ls||t<this.lt){this.ls=this.ls||mk(S,S);const y=this.g(this.ls);y.globalCompositeOperation='copy';y.setTransform(1,0,0,1,0,0);y.drawImage(this.lb,0,0);this.pc.forEach(c=>c.off=0)}
   this.lt=t;const y=this.g(this.ls);y.globalCompositeOperation='destination-out';y.lineWidth=2.4;y.lineJoin='round';for(const c of this.pc)if(!c.off&&t>c.s){c.off=1;poly(y,c.h);y.fill();y.stroke()}
   this.put(this.ls);
   x.save();x.fillStyle=this.lp=this.lp&&this.lq===this.lf?this.lp:x.createPattern(this.lq=this.lf,'no-repeat');
   for(const c of this.pc){const u=sg(t,c.s,c.s+c.e);if(u<=0||u>=1)continue;const e=u*(.45+.55*u),W=Math.sin(u*5+c.c)*22*u,z=lerp(1,c.z,out(sg(u,0,.5)));x.save();x.globalAlpha=1-sg(u,.55,1);const[X,Y]=V(c.X+c.dx*e,c.Y+c.dy*e+W);x.translate(X,Y);x.rotate(c.a*e);x.scale(z,z*(.3+.7*Math.abs(Math.cos(u*6))));poly(x,c.g.map(a=>[a[0]*k,a[1]*k]),c.X*k,c.Y*k);x.translate(-c.X*k,-c.Y*k);x.fill();x.restore()}x.restore()}
  if(idle>0)for(let i=0;i<4;i++){const q=(idle*.45+i*.25)%1,n=Math.floor(idle*.45+i*.25),f=this.fk[(n*13+i*31)%120],[X,Y]=V(f.x,f.y),a=Math.sin(q*3.14),R=16*k*a+.1,G=x.createRadialGradient(X,Y,0,X,Y,R);G.addColorStop(0,`rgba(255,255,240,${.9*a})`);G.addColorStop(1,'rgba(255,255,240,0)');x.fillStyle=G;x.fillRect(X-R,Y-R,R*2,R*2)}},
 /* 치자빛 상의 흰 절편과 떡살 */
 pre_cake(){const{w,h,k,cx,cy,S}=this,c=mk(w,h),x=c.getContext('2d');let G=x.createLinearGradient(0,0,w*.7,h);G.addColorStop(0,'#f5d06e');G.addColorStop(1,'#e2ad3f');x.fillStyle=G;x.fillRect(0,0,w,h);this.weave(x,'255,250,220','140,80,0',8);this.folds(x,3,'rgba(255,250,225,','rgba(150,90,0,',.09);
  const R=322*k;x.save();x.shadowColor='rgba(110,62,0,.5)';x.shadowBlur=26*k;x.shadowOffsetY=13*k;x.fillStyle='#e9dfca';x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.restore();
  G=x.createRadialGradient(cx-R*.35,cy-R*.4,R*.1,cx,cy,R);G.addColorStop(0,'#fffdf7');G.addColorStop(.75,'#f8f1e3');G.addColorStop(.94,'#efe4cf');G.addColorStop(1,'#dccdb0');x.fillStyle=G;x.beginPath();x.arc(cx,cy,R,0,7);x.fill();
  x.fillStyle=x.createPattern(noise(150,150,.02,5),'repeat');x.beginPath();x.arc(cx,cy,R,0,7);x.fill();this.bg=c;
  const s=mk(S,S),y=s.getContext('2d');y.fillStyle='#f4ebda';y.fillRect(0,0,S,S);this.tx=s;const K=this.d.k;
  this.tx2=this.tint((p,i)=>K==='pome'?(i===14||i===15?['#ee8a86','#d4525e']:p.a<700&&p.y>420&&p.y<590&&p.x>180&&p.x<620?['#c23a52','#a82740']:['#a3bd77','#6f9457']):K==='grape'?([0,1,2,12,34].includes(i)?['#a3bd77','#6b9155']:['#a98bc4','#7a5a9e']):(p.y>560||Math.abs(p.x-400)>200?['#a9c480','#739a5c']:['#f6b3ae','#de6f7d']));
  this.st=M[K].map(p=>({...p,s:.1,e:.2}));
  /* 떡살 */
  const q=mk(S*1.12,S*1.12),z=q.getContext('2d'),o=S*.56,W=this.plank('#a5683a','#7a4522',27);z.save();z.beginPath();z.arc(o,o,338*k,0,7);z.clip();z.drawImage(W,0,0,W.width,W.height,0,0,S*1.12,S*2.4);z.restore();
  for(const[A,C,l]of[[334,'rgba(40,14,0,.5)',5],[326,'rgba(255,214,165,.35)',2],[250,'rgba(40,14,0,.35)',3],[246,'rgba(255,214,165,.25)',1.6]]){z.strokeStyle=C;z.lineWidth=l*k;z.beginPath();z.arc(o,o,A*k,0,7);z.stroke()}
  z.shadowColor='rgba(30,10,0,.6)';z.shadowBlur=26*k;z.shadowOffsetY=16*k;G=z.createRadialGradient(o-36*k,o-46*k,6*k,o,o,122*k);G.addColorStop(0,'#d79a62');G.addColorStop(.6,'#9a5c30');G.addColorStop(1,'#6b3818');z.fillStyle=G;z.beginPath();z.arc(o,o,112*k,0,7);z.fill();this.lid=q},
 dr_cake(t){const{x,h,k,cx,cy}=this;x.drawImage(this.bg,0,0);
  if(t>.1){const c=this.motif(this.st,t,this.tx,{key:'a',lw:1});x.save();x.shadowColor='rgba(255,255,255,.95)';x.shadowOffsetY=-2.4*k;x.shadowOffsetX=-1.6*k;x.shadowBlur=1.5*k;this.put(c);x.shadowColor='rgba(142,102,48,.62)';x.shadowOffsetY=3*k;x.shadowOffsetX=2*k;x.shadowBlur=3.4*k;this.put(c);x.restore();
   if(t>1.3){x.save();x.globalAlpha=.86;this.put(this.motif(M[this.d.k],t,this.tx2,{key:'b',lw:1.6}));x.restore()}}
  const up=io(sg(t,.6,1.7));if(up<1){const pr=Math.sin(sg(t,0,.55)*3.1416),z=1-.035*pr+.16*up,s=this.lid.width*z;x.save();x.shadowColor=`rgba(90,48,0,${.5-.25*up})`;x.shadowBlur=(22-12*pr+50*up)*k;x.shadowOffsetY=(14-8*pr+60*up)*k;x.translate(cx,cy-(h*.95)*up);x.rotate(-.22*up);x.drawImage(this.lid,-s/2,-s/2,s,s);x.restore()}},
 /* 기와에 드는 아침 해 */
 pre_clay(){const{w,h,k,cx,cy,S}=this,u=w/360,c=mk(w,h),x=c.getContext('2d'),r=rnd(19);let G=x.createLinearGradient(0,0,w*.5,h);G.addColorStop(0,'#6d777b');G.addColorStop(1,'#3b4448');x.fillStyle=G;x.fillRect(0,0,w,h);
  const q=60*u;for(let y=-q,j=0;y<h+q;y+=q*.62,j++)for(let X=(j&1?-q/2:0);X<w+q;X+=q){G=x.createLinearGradient(X-q/2,0,X+q/2,0);G.addColorStop(0,'rgba(20,28,32,.20)');G.addColorStop(.45,'rgba(200,212,214,.10)');G.addColorStop(1,'rgba(20,28,32,.20)');x.fillStyle=G;x.beginPath();x.moveTo(X-q/2,y);x.lineTo(X-q/2,y+q*.3);x.quadraticCurveTo(X,y+q*.95,X+q/2,y+q*.3);x.lineTo(X+q/2,y);x.fill();x.strokeStyle='rgba(16,22,26,.30)';x.lineWidth=1.6*u;x.beginPath();x.moveTo(X-q/2,y+q*.3);x.quadraticCurveTo(X,y+q*.95,X+q/2,y+q*.3);x.stroke()}
  G=x.createLinearGradient(0,h*.5,0,h*.68);G.addColorStop(0,'rgba(52,60,64,0)');G.addColorStop(1,'rgba(52,60,64,.72)');x.fillStyle=G;x.fillRect(0,0,w,h);
  const R=330*k;x.save();x.shadowColor='rgba(8,12,16,.7)';x.shadowBlur=30*k;x.shadowOffsetY=16*k;x.shadowOffsetX=8*k;x.fillStyle='#7d8688';x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.restore();
  G=x.createLinearGradient(cx-R,cy-R,cx+R,cy+R);G.addColorStop(0,'#b3babb');G.addColorStop(1,'#596265');x.fillStyle=G;x.beginPath();x.arc(cx,cy,R,0,7);x.fill();G=x.createLinearGradient(cx-R,cy-R,cx+R,cy+R);G.addColorStop(0,'#4c5558');G.addColorStop(1,'#7f888a');x.fillStyle=G;x.beginPath();x.arc(cx,cy,R*.885,0,7);x.fill();
  G=x.createRadialGradient(cx,cy,0,cx,cy,R*.87);G.addColorStop(0,'#737d80');G.addColorStop(1,'#646d70');x.fillStyle=G;x.beginPath();x.arc(cx,cy,R*.865,0,7);x.fill();x.save();x.beginPath();x.arc(cx,cy,R,0,7);x.clip();x.fillStyle=x.createPattern(noise(170,170,.085,7),'repeat');x.fillRect(0,0,w,h);x.restore();this.bg=c;
  const s=mk(S,S),y=this.g(s);G=y.createLinearGradient(120,120,680,680);G.addColorStop(0,'#aab2b3');G.addColorStop(1,'#828b8d');y.fillStyle=G;y.fillRect(0,0,800,800);y.setTransform(1,0,0,1,0,0);y.fillStyle=y.createPattern(noise(170,170,.08,3),'repeat');y.fillRect(0,0,S,S);this.tx=s},
 dr_clay(t,idle){const{x,w,h,k,cx,cy}=this;x.drawImage(this.bg,0,0);const g=io(sg(t,.1,3.6)),A=lerp(-2.95,-2.15,g)+.05*Math.sin(idle*.5),L=lerp(7,4.2,g)*k,X=Math.cos(A)*L,Y=Math.sin(A)*L;
  if(t>.5){const c=this.motif(M[this.d.k],t,this.tx,{lw:2});x.save();x.shadowColor='rgba(12,18,22,.8)';x.shadowBlur=3.4*k;x.shadowOffsetX=-X;x.shadowOffsetY=-Y;this.put(c);x.shadowColor=`rgba(255,${Math.round(lerp(196,240,g))},${Math.round(lerp(130,206,g))},.95)`;x.shadowBlur=1*k;x.shadowOffsetX=X*.42;x.shadowOffsetY=Y*.42;this.put(c);x.restore()}
  const d=1-g;if(d>0){x.fillStyle=`rgba(14,20,38,${.62*d})`;x.fillRect(0,0,w,h)}
  x.save();x.globalCompositeOperation='soft-light';const Z=lerp(-.5,.12,g)*w,G=x.createRadialGradient(Z,h*.02,0,Z,h*.02,h*.85);G.addColorStop(0,`rgba(255,206,128,${.95*g})`);G.addColorStop(.6,`rgba(255,190,110,${.35*g})`);G.addColorStop(1,'rgba(255,190,110,0)');x.fillStyle=G;x.fillRect(0,0,w,h);x.restore()}
});
/* ---- 설날: 새벽하늘의 방패연 ---- */
/* 시간마다 정해 둔 자리를 부드럽게 잇는다 [때, 값들...] */
const along=(K,t)=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[Math.max(0,i-1)],b=K[i],c=K[i+1],d=K[Math.min(K.length-1,i+2)],n=c[0]-b[0],u=cl((t-b[0])/n),v=u*u,w=v*u;
 return b.slice(1).map((B,j)=>{const C=c[j+1],m=b===a||b.stop?0:(C-a[j+1])/(c[0]-a[0])*n,q=c===d||c.stop?0:(d[j+1]-B)/(d[0]-b[0])*n;return(2*w-3*v+1)*B+(w-2*v+u)*m+(3*v-2*w)*C+(w-v)*q})};
const hold=a=>(a.stop=1,a);
Object.assign(Card.prototype,{
 pre_kite(){const{w,h,S}=this,u=Math.min(w/360,h/330),c=mk(w,h),x=c.getContext('2d'),r=rnd(41);
  let G=x.createLinearGradient(0,0,0,h);[[0,'#5c9cc4'],[.34,'#93c1d8'],[.56,'#d3e3e2'],[.72,'#f8e7d2'],[1,'#f9d9bd']].forEach(([o,C])=>G.addColorStop(o,C));x.fillStyle=G;x.fillRect(0,0,w,h);
  G=x.createRadialGradient(w*.2,h*.74,0,w*.2,h*.74,h*.5);G.addColorStop(0,'rgba(255,240,205,.95)');G.addColorStop(.3,'rgba(255,222,176,.5)');G.addColorStop(1,'rgba(255,214,170,0)');x.fillStyle=G;x.fillRect(0,0,w,h);
  /* 눈 덮인 먼 산 */
  for(const[Y,A,C,D]of[[.80,.050,'rgba(150,178,196,.50)','rgba(249,226,204,.10)'],[.87,.045,'rgba(132,163,186,.46)','rgba(250,232,216,.30)'],[.94,.032,'rgba(238,240,238,.96)','rgba(252,243,233,.96)']]){const f=[r()*6,r()*6,r()*6];x.beginPath();x.moveTo(0,h);for(let X=0;X<=w+4;X+=4){const q=X/w;x.lineTo(X,h*(Y-A*(.6*Math.sin(q*4.3+f[0])+.3*Math.sin(q*9.1+f[1])+.12*Math.sin(q*21+f[2]))))}x.lineTo(w,h);x.closePath();G=x.createLinearGradient(0,h*(Y-A),0,h*(Y+.10));G.addColorStop(0,C);G.addColorStop(1,D);x.fillStyle=G;x.fill()}
  x.fillStyle=x.createPattern(noise(170,170,.028,6),'repeat');x.fillRect(0,0,w,h);this.bg=c;
  /* 구름 두 자락 */
  this.en=[0,1].map(j=>{const c=mk(260*u,90*u),y=c.getContext('2d'),r=rnd(7+j*5);y.scale(u,u*.42);for(let i=0;i<26;i++){const X=46+r()*168,Q=(16+r()*30)*(1-Math.abs(X-130)/150),Y=108+(r()-.5)*56,g=y.createRadialGradient(X,Y,0,X,Y,Q*1.5);g.addColorStop(0,'rgba(255,255,255,.34)');g.addColorStop(1,'rgba(255,255,255,0)');y.fillStyle=g;y.fillRect(0,0,260,215)}return c});
  /* 한지와 댓살, 삼색 치마 */
  const L=90,R=710,T=18,B=782,p=mk(S,S),y=this.g(p),z=rnd(17);y.save();y.beginPath();y.rect(L,T,R-L,B-T);y.clip();G=y.createLinearGradient(L,T,R,B);G.addColorStop(0,'#fffdf6');G.addColorStop(1,'#f3ead8');y.fillStyle=G;y.fillRect(L,T,R-L,B-T);
  [['#c2483d','#a5342f'],['#ecc56d','#dba849'],['#2f587c','#22415f']].forEach(([a,b],i)=>{const X=L+i*(R-L)/3;G=y.createLinearGradient(0,520,0,B);G.addColorStop(0,a);G.addColorStop(1,b);y.fillStyle=G;y.fillRect(X,520,(R-L)/3+1,B-520)});
  for(let i=0;i<330;i++){const X=L+z()*(R-L),Y=T+z()*(B-T),A=z()*6.28,l=14+z()*60,q=(z()-.5)*30;y.strokeStyle=z()>.5?`rgba(255,255,255,${.12+z()*.3})`:`rgba(140,104,60,${.04+z()*.10})`;y.lineWidth=.6+z()*1.3;y.beginPath();y.moveTo(X,Y);y.quadraticCurveTo(X+Math.cos(A)*l*.5-Math.sin(A)*q,Y+Math.sin(A)*l*.5+Math.cos(A)*q,X+Math.cos(A)*l,Y+Math.sin(A)*l);y.stroke()}
  /* 휘어진 종이의 음영과 이어 붙인 자리 */
  G=y.createLinearGradient(L,0,R,0);[[0,.13],[.2,.02],[.45,0],[.8,.03],[1,.17]].forEach(([o,a])=>G.addColorStop(o,`rgba(70,50,40,${a})`));y.fillStyle=G;y.fillRect(L,T,R-L,B-T);
  y.fillStyle='rgba(60,40,30,.16)';y.fillRect(L,519,R-L,2);y.fillStyle='rgba(255,255,255,.26)';y.fillRect(L,522,R-L,1.6);
  y.restore();y.globalCompositeOperation='destination-out';y.beginPath();y.arc(400,400,88,0,7);y.fill();y.globalCompositeOperation='source-over';
  const rib=(a,b,c,d,W,o)=>{y.lineCap='round';y.strokeStyle=`rgba(116,78,34,${o*.55})`;y.lineWidth=W+3;y.beginPath();y.moveTo(a+1.5,b+2);y.lineTo(c+1.5,d+2);y.stroke();y.strokeStyle=`rgba(196,152,88,${o})`;y.lineWidth=W;y.beginPath();y.moveTo(a,b);y.lineTo(c,d);y.stroke()};
  const all=o=>{rib(L+6,T+6,R-6,B-6,5,o);rib(R-6,T+6,L+6,B-6,5,o);rib(400,T,400,B,5,o);rib(L,400,R,400,5,o)};all(.17);
  y.save();y.beginPath();y.arc(400,400,88,0,7);y.clip();all(1);y.restore();
  y.strokeStyle='rgba(120,84,44,.45)';y.lineWidth=2;y.beginPath();y.arc(400,400,88,0,7);y.stroke();y.strokeRect(L+1,T+1,R-L-2,B-T-2);rib(L,T+5,R,T+5,9,1);this.plate=p;
  const K=this.d.k,ink=['#3a3f4a','#22262f'];
  this.tx=this.tint((q,i)=>K==='sheep'?(i===3?['#d4483a','#a92a2b']:i===12||i===13||i===6?ink:i===7||i===11?['#e0694f','#c0402f']:['#e2a53a','#bd7a1f']):K==='tiger'?(i===1||i===3||i===4?ink:i===2?['#e79632','#c9661f']:['#e79632','#bf561c']):(i===2?['#d63a34','#b3242a']:i===3||i>12?ink:i===4||i===5||i===7?['#e2a53a','#bd7a1f']:i===0?['#2d6c9f','#1d3f6e']:i===1||i===10||i===12?['#3f8a72','#22594f']:i===6||i===9?['#e79632','#cb6320']:['#cf4433','#a92a2b']));
  /* 붓이 머금은 물감의 짙고 옅음 */
  {const y=this.tx.getContext('2d');y.save();y.globalCompositeOperation='source-atop';for(let i=0;i<110;i++){const X=170+z()*460,Y=20+z()*300,q=12+z()*46,D=z()>.5,g=y.createRadialGradient(X,Y,0,X,Y,q);g.addColorStop(0,D?'rgba(60,8,10,.17)':'rgba(255,214,170,.20)');g.addColorStop(1,D?'rgba(60,8,10,0)':'rgba(255,214,170,0)');y.fillStyle=g;y.fillRect(X-q,Y-q,q*2,q*2)}y.restore()}
  {const y=(this.lid=mk(S/2,S/2)).getContext('2d'),q=S/1600;y.shadowColor='rgba(18,34,72,1)';y.shadowBlur=26*q;y.shadowOffsetX=2000;y.fillRect(112*q-2000,40*q,576*q,720*q)}
  this.core=null},
 dr_kite(t,idle){const{x,w,h,k,cx,cy,S}=this,P=M[this.d.k],s=Math.min(1,idle),V=this.ov||this.wall;x.drawImage(this.bg,0,0);
  /* 구름은 천천히 흐른다 */
  const cw=this.en[0].width;[[.10,.10,.010,1],[.62,.24,.016,.8],[.30,.43,.012,.9]].forEach(([X,Y,v,z],i)=>{const q=w+cw,o=((X*w+(t*.8+idle)*v*w)%q+q)%q-cw*.6;x.globalAlpha=.9;x.drawImage(this.en[i%2],o,h*Y-cw*.17,cw*z*1.2,this.en[0].height*z*1.2)});x.globalAlpha=1;
  /* 먼동이 튼다 */
  const dk=1-io(sg(t,1.6,4.2));if(dk>0){x.fillStyle=`rgba(34,52,104,${.27*dk})`;x.fillRect(0,0,w,h)}
  /* 그림을 그릴 때는 가까이, 줄을 풀면 멀리 날았다가 돌아온다: [때, 가로, 세로, 크기, 기울기] */
  const J=234*k*1.42,[X0,Y0,Z,A0]=V?[cx,cy,1,0]:along(this.kf&&this.kw===w+h*9?this.kf:(this.kw=w+h*9,this.kf=[hold([0,w*.5,h*.415,1.04,0]),hold([.75,w*.5,h*.37+J,1.42,-.012]),hold([1.95,w*.5,h*.37+J,1.42,.012]),[2.3,w*.47,h*.70,1.12,-.10],[2.95,w*.74,h*.235,.42,.28],[3.45,w*.44,h*.12,.34,-.30],[3.95,w*.25,h*.25,.55,-.20],hold([4.9,cx,cy,1,0])]),t);
  const fly=V?0:sg(t,2,2.5),X=X0+Math.sin(idle*.7)*7*k*s,Y=Y0+(Math.sin(idle*1.13)*9+Math.sin(idle*.5)*4)*k*s,A=A0+(Math.sin(idle*.7+.8)*.026+Math.sin(idle*1.9)*.007)*s+Math.sin(t*9)*.018*fly*(1-sg(t,3.9,4.9)),z=Z*k;
  const full=P.every(p=>t>=p.s+p.e);let c=full?this.core:null;if(full&&!c){c=this.core=mk(S,S);const y=c.getContext('2d');y.drawImage(this.plate,0,0);y.globalAlpha=.94;y.drawImage(this.motif(P,t,this.tx),0,0);this.done=null}
  /* 줄: 네 귀에서 모여 한 가닥으로 */
  const C=Math.cos(A),N=Math.sin(A),at=(a,b)=>[X+((a-400)*C-(b-400)*N)*z,Y+((a-400)*N+(b-400)*C)*z],line=(on)=>{if(V&&!this.wall&&!on)return;const a=V?1:sg(t,1.9,2.4);if(a<=0)return;const n=at(400,560),g=V?1:sg(t,2.1,2.9),E=[w*1.03,this.wall?h*.86:lerp(h*.99,h*.545,sg(t,3.4,4.9))],q=(1-g)*.1+.13,W=Math.sin((t+idle)*1.6)*5*k;x.strokeStyle=`rgba(255,255,255,${.85*a})`;x.lineWidth=Math.max(1,2.2*k);x.beginPath();x.moveTo(...n);x.quadraticCurveTo(lerp(n[0],E[0],.55)+W,lerp(n[1],E[1],.55)+h*q*.5+W,...E);x.stroke();
   x.strokeStyle=`rgba(92,66,40,${.42*a})`;x.lineWidth=Math.max(.7,1.3*k*Math.sqrt(Z));for(const[i,j]of[[96,24],[704,24],[400,400],[400,690]]){x.beginPath();x.moveTo(...at(i,j));x.lineTo(...n);x.stroke()}};
  x.save();x.translate(X,Y);x.rotate(A);x.transform(1,Math.sin((t+idle)*2.3)*.008*(fly+s),0,1,0,0);
  const D=S*Z,near=1-sg(t,1.95,2.5);const o=(V?16:12+22*near)*k;x.globalAlpha=V?.26:.20+.14*near;x.drawImage(this.lid,-D/2+o*.4,-D/2+o,D,D);x.globalAlpha=1;
  x.drawImage(c||this.plate,-D/2,-D/2,D,D);if(!c&&t>.3){x.globalAlpha=.94;x.drawImage(this.motif(P,t,this.tx,{lw:2.4}),-D/2,-D/2,D,D);x.globalAlpha=1}
  x.restore();line()}
});
const P=(...a)=>a.map(s=>s.replace('/','\n'));
const C=[
{id:'silk',k:'bat',slug:'bok',no:9095,did:76292,end:6.6,ht:4.3,mt:5,name:'새해 인사',what:'비단 보자기와 박쥐',tap:'톡 눌러 보자기를 풀어 보세요',ph:P('새해 복/많이 받으세요','올 한 해/행복하세요','복 많이/받으세요'),m:'옛사람들에게 박쥐는 행복의 상징이었습니다. 한자어 ‘편복’의 복이 행복을 뜻하는 복⁠(福)⁠과 소리가 같기 때문입니다.',o:'조선 비단 보자기의 박쥐문'},
{id:'nacre',k:'peach',slug:'geongang',no:9978,did:70190,end:7,ht:4.5,mt:5.3,name:'건강',what:'나전과 복숭아',tap:'톡 눌러 자개를 놓아 보세요',ph:P('올해도/건강하세요','얼른/나으세요','늘/건강하세요'),m:'복숭아는 건강하게 오래 살기를 바라는 마음을 대표하는 열매였습니다.',o:'근대 나전반짇그릇의 복숭아문'},
{id:'porcelain',k:'carp',slug:'iruda',no:8843,did:63721,end:7.2,ht:4.9,mt:5.6,name:'합격과 승진',what:'청화백자와 잉어',tap:'톡 눌러 물결을 일으켜 보세요',ph:P('합격을/기원합니다','뜻하신 일/이루세요','승진을/축하합니다'),m:'거센 물살을 거슬러 용문을 뛰어넘은 잉어는 용이 된다고 합니다. ‘등용문’⁠은 여기서 나온 말입니다.',o:'조선 백자청화 접시의 잉어문'},
{id:'silver',k:'butterfly',slug:'gyeolhon',no:9470,did:80258,end:7,ht:4.3,mt:5,name:'결혼',what:'노리개와 나비',tap:'톡 눌러 노리개를 내려 보세요',ph:P('결혼을/축하합니다','두 분/행복하세요','결혼기념일/축하해요'),m:'나비는 아름다움과 부부 금슬을 상징합니다. 그래서 장신구와 가구에 널리 쓰였습니다.',o:'조선후기 노리개의 나비문'},
{id:'sew',k:'peony',slug:'gaeop',no:9958,did:69883,end:6.6,ht:3.9,mt:4.7,name:'개업',what:'쪽빛 자수와 모란',tap:'톡 눌러 꽃을 피워 보세요',ph:P('개업을/축하합니다','날마다/번창하세요','새 출발을/응원합니다'),m:'모란은 화려한 자태로 아름다움과 부귀를 상징하는 꽃이었습니다.',o:'근대 연길보의 모란문'},
{id:'wood',k:'crane',slug:'saengsin',no:8611,did:34742,end:6.8,ht:4.4,mt:5.1,name:'생신',what:'나무함과 학',tap:'톡 눌러 함을 열어 보세요',ph:P('생신을/축하드립니다','오래오래/건강하세요','생일/축하해'),m:'학과 구름은 장수를 상징하는 십장생에 듭니다. 오래도록 건강하시기를 바랍니다.',o:'조선 나무함의 구름과 학'}];
C.push({id:'paper',k:'mum',slug:'gamsa',no:9521,did:81328,end:6.4,ht:4,mt:4.8,name:'감사',tap:'톡 눌러 등불을 켜 보세요',ph:P('늘/고맙습니다','스승의 은혜/감사합니다','덕분에/힘이 났습니다'),m:'국화는 선비의 기상과 절개를 상징하는 사군자의 하나입니다. 한결같은 마음에 감사드립니다.',o:'조선 반닫이의 국화문'},
{id:'gold',k:'nabi',slug:'sarang',no:9555,did:81700,end:6.8,ht:4.2,mt:5,name:'사랑',tap:'톡 눌러 금박을 날려 보세요',ph:P('사랑합니다','오늘도/보고 싶어요','오래오래/함께해요'),m:'나비는 자유로운 사랑과 아름다움을 상징합니다. 그 마음을 담아 보냅니다.',o:'20세기 비단 베갯모의 나비문'},
{id:'cake',k:'pome',slug:'agi',no:5030,did:76960,end:6.6,ht:4.2,mt:5,name:'출산과 돌',tap:'톡 눌러 떡살을 찍어 보세요',ph:P('아기 탄생을/축하합니다','첫돌을/축하합니다','건강하게/자라렴'),m:'석류는 자녀가 많기를 바라는 마음을 대표하는 열매였습니다. 귀한 아기를 축복합니다.',o:'20세기 비단 댕기의 석류문'},
{id:'clay',k:'goblin',slug:'isa',no:4375,did:23233,end:6.6,ht:4.2,mt:5,name:'이사',tap:'톡 눌러 아침 해를 비춰 보세요',ph:P('새집에서/행복하세요','이사를/축하합니다','좋은 일만/가득하세요'),m:'지붕에 새긴 도깨비는 나쁜 것을 물리치고 집을 지켜 준다고 여겨졌습니다.',o:'통일신라 수막새의 귀면문'});
C.push({id:'kite',k:'sheep',slug:'seol',no:10180,did:70986,end:7.4,ht:4.8,mt:5.6,name:'설날',tap:'톡 눌러 연을 띄워 보세요',ph:P('즐거운 설날/보내세요','새해 복/많이 받으세요','세뱃돈 대신/복을 보내요'),m:'2027년은 붉은 양의 해입니다. 정초에 연을 날리며 액은 보내고 복을 맞던 마음을 전합니다.',o:'조선 효종대왕릉 석양의 양문'});
C.sort((a,b)=>{const O=['kite','silk','paper','gold','silver','cake','wood','nacre','porcelain','sew','clay'];return O.indexOf(a.id)-O.indexOf(b.id)});
/* 마음마다 문양 셋: 첫째는 위에 적은 것, 나머지는 여기 */
const N=(k,name,no,did,o,m,x={})=>({k,nm:name,no,did,o,m,...x});
const V={kite:['양',N('tiger','호랑이',9087,76145,'조선 비단 베갯모의 호랑이문','옛사람들은 정초에 호랑이 그림을 붙여 나쁜 것을 막았습니다. 올 한 해 무탈하시기를 바랍니다.'),N('rooster','닭',9564,81777,'20세기 비단 베갯모의 닭문','옛사람들은 정초에 닭 그림을 붙여 나쁜 것을 쫓았습니다. 밝은 한 해를 여시기를 바랍니다.')],
silk:['박쥐',N('fu','복',9552,81688,'20세기 비단 베갯모의 복자문','복⁠(福)⁠은 가장 대표적인 글자무늬입니다. 올 한 해 복이 가득하시기를 바랍니다.',{z:.8,y:.315}),N('plum','매화',8951,62999,'조선 비단 수저 주머니의 매화문','매화는 봄과 장수를 상징하는 꽃입니다. 새로 시작하는 한 해에 봄소식을 전합니다.',{z:.86,y:.315})],
nacre:['복숭아',N('pine','소나무',9584,69520,'조선 자수보자기의 소나무문','소나무는 장수를 상징하는 십장생의 하나입니다. 오래도록 건강하시기를 바랍니다.',{z:.98}),N('su','목숨 수',5702,43319,'조선 나무·자개 원반의 수자문','목숨 수⁠(壽)⁠ 자 무늬입니다. 옛사람들에게 장수만큼 큰 복은 없었습니다.',{z:.9,tap:'톡 눌러 자개를 놓아 보세요'})],
porcelain:['잉어',N('dragon','용',4193,67227,'창덕궁 검서청 망와의 용문','용은 복을 가져다주는 동물로 여겨졌습니다. 이제 날아오르실 차례입니다.'),N('plum2','매화',4535,63695,'조선 백자청화 접시의 매화문','매화는 선비의 기상과 절개를 상징하는 사군자의 하나입니다. 그동안의 노력이 꽃피기를 바랍니다.')],
silver:['나비',N('phoenix','봉황',10153,62798,'조선 은파란 비녀의 봉황문','봉황은 고상하고 품위 있는 새로 여겨져 왕비에 비유되었습니다. 두 분의 앞날을 축복합니다.',{z:.74,y:.305}),N('turtle','거북',10150,31712,'조선 은거북 노리개의 거북문','거북은 장수를 상징하는 십장생의 하나입니다. 두 분이 오래도록 함께하시기를 바랍니다.',{z:.76,y:.29})],
sew:['모란',N('vine','모란 덩굴',9057,75133,'조선 비단 베갯모의 모란덩굴문','덩굴에는 좋은 일이 계속되기를 바라는 뜻이 있습니다. 부귀를 상징하는 모란과 함께 전합니다.'),N('phoenix2','봉황',9613,28221,'조선 자수보의 봉황문','봉황은 태평한 시대를 미리 알리는 상서로운 새로 여겨졌습니다. 좋은 시작을 함께 기뻐합니다.',{tap:'톡 눌러 봉황을 날려 보세요'})],
wood:['학',N('deer','사슴',10141,31686,'조선 나무 자의 사슴문','사슴은 장수를 상징하는 십장생의 하나입니다. 오래도록 건강하시기를 바랍니다.'),N('pine2','소나무',8612,34744,'나무 십장생문 필통의 소나무문','소나무는 장수를 상징하는 십장생의 하나입니다. 오래도록 건강하시기를 바랍니다.')],
paper:['국화',N('bamboo','대나무',5954,'41336','조선 나무 상자의 대나무문','대나무는 선비의 기상과 절개를 상징하는 사군자의 하나입니다. 늘 곧은 마음에 감사드립니다.'),N('chilbo','칠보',8771,'67950','덕수궁 중화전 현판의 칠보문','칠보는 좋은 뜻을 담은 일곱 가지 보물입니다. 보물처럼 귀한 분께 전합니다.')],
gold:['나비',N('peony2','모란',9817,'49111','현대에 그린 모란문','모란은 화려한 자태로 아름다움과 부귀를 상징하는 꽃이었습니다. 가장 고운 꽃을 드립니다.'),N('pair','봉황 한 쌍',9980,'70385','근대 비단 베개마구리의 봉황문','봉황은 수컷 봉과 암컷 황을 함께 이르는 말입니다. 둘이라서 비로소 봉황입니다.')],
cake:['석류',N('grape','포도',9729,'28392','조선 안주궁수화조도의 포도문','포도는 자손이 많기를 바라는 마음을 담은 열매입니다. 귀한 아기를 축복합니다.'),N('lotus','연꽃',10198,'71565','조선 융릉 문인석의 연꽃문','연꽃은 꽃과 열매가 나란히 생겨나, 귀한 자손을 얻는다는 뜻을 담았습니다.')],
clay:['도깨비',N('dragon2','용',4422,'67898','덕수궁 준명당 망와의 용문','옛사람들은 기와에 용을 새겨 나쁜 것이 집에 들어오는 것을 막고자 했습니다.'),N('phoenix3','봉황',4222,'67474','창덕궁 인정문 수막새의 봉황문','봉황은 태평한 시대를 알리는 상서로운 새로, 궁궐 무늬로 많이 쓰였습니다.')]};
C.forEach(c=>{const[a,...r]=V[c.id];c.nm=a;c.n=0;c.all=[c,...r.map((x,i)=>({...c,...x,n:i+1}))];c.what=c.all.map(x=>x.nm).join(' · ')});
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches,by=id=>C.find(c=>c.id===id);
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const I={on:'<svg class="i" viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/></svg>',off:'<svg class="i" viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',back:'<svg class="i" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',re:'<svg class="i" viewBox="0 0 24 24"><path d="M4.5 12a7.5 7.5 0 1 0 2.6-5.7M4.5 4v4h4"/></svg>',menu:'<svg class="i" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',x:'<svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'};
/* 카드 글 */
const wid=s=>[...s].reduce((a,c)=>a+(/[\u1100-\uffff]/.test(c)?1:.55),0);
const inner=(d,v)=>{const h=v.h||d.ph[0],L=h.split('\n'),hs=Math.max(.5,Math.min(1,6.6/Math.max(...L.map(wid)),L.length>2?2/L.length:1));
 return`<canvas></canvas><span class="t to">${v.to?esc(v.to)+' 님께':''}</span><span class="t h" style="--hs:${hs.toFixed(3)}">${esc(h)}</span><span class="t m">${esc(d.m)}${v.fr?`<span class="fr">${esc(v.fr)} 드림</span>`:''}</span><span class="t c">${d.o} · 출처 문화포털 ${d.no}</span><span class="t tap">${v.to?`<b>${esc(v.to)} 님께 온 카드</b>`:''}${d.tap}</span>`};
/* 글자 자리: 휴대폰 글자 크기 설정에 따라 실제 크기가 달라지므로, 정해 둔 값 대신 재서 맞춘다 */
const fit=el=>{const H=el.clientHeight,W=el.clientWidth;if(!H||!el.querySelector('.h'))return;const q=s=>el.querySelector(s),set=(k,x)=>el.style.setProperty(k,x),pr=document.createElement('i');pr.className='pr';pr.textContent='가';el.append(pr);const z=pr.offsetHeight/100||1;pr.remove();
 set('--us',1/z);const h=q('.h'),m=q('.m'),c=q('.c'),to=q('.to');m.style.top='';h.style.top='';to.style.top='';
 set('--cs',1);let cs=Math.min(1,(W*.86)/Math.max(1,[c].map(e=>{const g=document.createRange();g.selectNodeContents(e);return g.getBoundingClientRect().width})[0]));set('--cs',Math.min(cs,1/z));
 const above=h.offsetTop<H*.4,need=above?H*.02:H*.022;
 /* 이름이 들어가면 제목을 조금 올리고 줄여 뜻풀이 자리를 만든다 */
 if(!above&&el.querySelector('.fr')){const hs=parseFloat(h.dataset.hs||(h.dataset.hs=h.style.getPropertyValue('--hs')));h.style.setProperty('--hs',hs*.92);to.style.top=to.offsetTop-H*.017+'px';h.style.top=h.offsetTop-H*.019+'px'}
 if(to.textContent&&to.offsetTop+to.offsetHeight>h.offsetTop-2)h.style.top=to.offsetTop+to.offsetHeight+2+'px';
 for(let ts=1;ts>.55/z;ts-=.03){set('--ts',ts);m.style.top='';const base=m.offsetTop,top=above?Math.min(base,c.offsetTop-H*.016-m.offsetHeight):Math.max(h.offsetTop+h.offsetHeight+need,Math.min(base,c.offsetTop-H*.016-m.offsetHeight));if((above?top>H*.735:true)&&top+m.offsetHeight+H*.014<=c.offsetTop){m.style.top=top+'px';break}}};
/* 링크: 이름과 문구는 # 뒤에만 담겨 서버로 가지 않는다 */
const enc=v=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify([v.to,v.h,v.fr,v.n||0])))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=s=>{try{const[a,b,c,n]=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt()))),z=(x,n)=>String(x||'').slice(0,n);return{to:z(a,12),h:z(b,40),fr:z(c,12),n:n===1||n===2?n:0}}catch{return{to:'',h:'',fr:'',n:0}}};
const link=(d,v)=>'https://card.ddukddakdaddy.com/'+d.slug+'-'+((v.n||0)+1)+'#'+enc(v);
/* 문양 파일: 마음을 고르거나 카드를 받을 때 그 마음의 것만 받는다 */
const got={},need=id=>got[id]=got[id]||new Promise((ok,no)=>{const e=document.createElement('script');e.src=F.m[id];e.onload=()=>{const add=window.MOTIF[id];for(const k in add)add[k].forEach(p=>p.p=new Path2D(p.d));
 /* 순서 정하기는 문양 전체를 가정하므로, 아직 없는 문양 자리에는 빈 것을 준다 */
 prep(new Proxy(add,{get:(o,k)=>k in o?o[k]:Array.from({length:60},()=>({d:'',x:0,y:0,a:0,n:0,b:[0,0,0,0]})),set:(o,k,v)=>(k in o&&(o[k]=v),true)}));Object.assign(M,add);ok()};e.onerror=()=>{delete got[id];e.remove();no()};document.head.append(e)});
const load=(id,f)=>need(id).then(f,()=>toast('연결이 불안정해요. 잠시 뒤 다시 눌러 주세요'));
/* 첫 화면 */
$('bands').innerHTML=C.map(d=>`<button class="band ${d.id}" id="b-${d.id}" style="background-image:url(${F.b[d.id]})"><b>${d.name}</b><small>${d.what}</small></button>`).join('');
let d=null,v=store.get('draft',{to:'',h:'',fr:''}),own=false,pv=null,rc=null,raf=0,last=0,play=false;
const show=n=>{$('home').hidden=n!=='home';$('edit').hidden=n!=='edit'};
const swap=f=>document.startViewTransition&&!still?document.startViewTransition(f):f();
const draw=()=>{const e=$('pv');e.className='card '+d.id;e.innerHTML=inner(d,v);const old=pv;pv=new Card(e,d);if(old&&old.d===d&&old.w){['bg','fl','tx','tx2','lid','plate','en','tas','sp','F','core','fk','st','kf','kw','fl2','mini','S','k','cx','cy','done','buf'].forEach(q=>pv[q]=old[q]);pv.w=pv.cv.width=old.w;pv.h=pv.cv.height=old.h}else pv.size();pv.draw(d.end);fit(e)};
const LK={kite:['#fbf5e8','#b8322c'],silk:['#a01a2d','#efc56c'],nacre:['#141011','#c5dcee'],porcelain:['#f3f6f5','#1c43a0'],silver:['#c3d8cf','#6d7f88'],sew:['#1c4059','#f08d94'],wood:['#5a321b','#f3e2c2'],paper:['#f3cd86','#a83a26'],gold:['#ecb0b3','#a86c17'],cake:['#fbf4e6','#cf5b64'],clay:['#596468','#c3cacb']};
const pats=()=>{const c=by(d.id);$('pats').innerHTML=c.all.map(x=>`<button type="button" id="pt${x.n}" aria-pressed="${x.n===d.n}"><svg viewBox="${c.id==='kite'?'170 -64 460 460':'60 60 680 680'}" style="background:${LK[c.id][0]};color:${LK[c.id][1]}" aria-hidden="true">${M[x.k].map(p=>p.clip&&x.k==='vine'?'':`<path d="${p.d}"/>`).join('')||`<path d="${M.vine[0].d}"/>`}</svg><span>${x.nm}</span></button>`).join('');
 c.all.forEach(x=>$('pt'+x.n).onclick=()=>{d=x;v.n=x.n;[...$('pats').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===x.n));draw()})};
const chips=()=>{$('chips').innerHTML=d.ph.map((p,i)=>`<button type="button" id="ch${i}" aria-pressed="${!own&&v.h===p}">${p.replace('\n',' ')}</button>`).join('')+`<button type="button" id="cho" aria-pressed="${own}">직접 쓰기</button>`;
 d.ph.forEach((p,i)=>$('ch'+i).onclick=()=>{own=false;v.h=p;chips();draw()});$('cho').onclick=()=>{own=true;chips();$('txt').value=v.h;$('txt').focus()};$('txt').hidden=!own};
const edit=id=>{d=by(id);own=false;v.h=d.ph[0];v.n=0;pats();$('et').textContent=d.name+' 카드';$('to').value=v.to;$('fr').value=v.fr;show('edit');chips();draw();document.querySelector('.scroll').scrollTop=0};
C.forEach(c=>{const b=$('b-'+c.id);b.onpointerdown=()=>need(c.id).catch(()=>{});b.onclick=()=>load(c.id,()=>{if($('home').hidden)return;go('edit',c.id);b.style.viewTransitionName='card';swap(()=>{b.style.viewTransitionName='';$('pv').style.viewTransitionName='card';edit(c.id)});setTimeout(()=>$('pv').style.viewTransitionName='',600)})});
const typed=()=>{v.to=$('to').value.trim();v.fr=$('fr').value.trim();if(own)v.h=$('txt').value.split('\n').slice(0,3).join('\n').trim()||d.ph[0];store.set('draft',{to:'',h:'',fr:v.fr});draw()};
['to','fr','txt'].forEach(i=>$(i).oninput=typed);
/* 받는 화면 */
const tick=n=>{raf=0;if(!rc||document.hidden||!play)return;const dt=Math.min(.05,(n-last)/1000||0),e=rc.d.end;last=n;
 if(rc.t<e)rc.draw(Math.min(e,rc.t+dt));else{$('also').hidden=own1;if(still||rc.d.id==='silk'||rc.d.id==='sew'||rc.d.id==='wood')return;rc.idle+=dt;rc.draw(e,rc.idle)}raf=requestAnimationFrame(tick)};
const run=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
const start=()=>{if(!rc||play)return;$('stage').className='lit';$('again').hidden=false;if(still){rc.draw(rc.d.end);ring(rc.d,rc.d.ht-.1);$('also').hidden=own1;return}play=true;ring(rc.d);run()};
let own1=false;
const recv=(c,x,own)=>{own1=own;$('recv').hidden=false;$('stage').innerHTML=`<button class="card ${c.id}" id="face" aria-label="${c.tap}">${inner(c,x)}</button><div class="bar ${c.id}">${own?`<button class="ic" id="rb" aria-label="뒤로">${I.back}</button>`:''}<button id="also" hidden>나도 보내기</button><button class="ic" id="snd"></button><button class="ic" id="again" aria-label="다시 보기" hidden>${I.re}</button></div>`;
 rc=new Card($('face'),c);rc.idle=0;rc.size();rc.draw(0);fit($('face'));play=false;$('stage').className='';$('face').onclick=start;
 const mark=()=>{$('snd').innerHTML=son?I.on:I.off;$('snd').setAttribute('aria-label',son?'소리 끄기':'소리 켜기')};mark();$('snd').onclick=()=>{son=!son;store.set('sound',son);mark();if(!son)hush();else if(rc&&play&&rc.t<rc.d.end)ring(rc.d,rc.t)};setTimeout(()=>{if(rc&&son)ready(rc.d)},120);$('face').onpointermove=e=>{if(rc&&e.pointerType==='touch')rc.tilt=e.clientX/innerWidth};
 $('again').onclick=()=>{hush();cancelAnimationFrame(raf);raf=0;play=false;rc.done=null;rc.idle=0;rc.draw(0);$('stage').className='';$('again').hidden=$('also').hidden=true;setTimeout(()=>{if(rc&&rc.t<=0)start()},450)};
 $('also').onclick=()=>{leave();show('home');try{history.replaceState({n:'home'},'','/')}catch{}document.title='복을 보내요'};if(own)$('rb').onclick=()=>history.back()};
const leave=()=>{hush();cancelAnimationFrame(raf);raf=0;play=false;rc=null;$('recv').hidden=true;$('stage').innerHTML=''};
$('open').onclick=()=>{go('recv');recv(d,v,true)};
/* 뒤로가기: 한 단계씩 */
const go=(n,a)=>{try{history.pushState({n,a},'')}catch{}};
const sheets=['send','info','wall'];
const sheet=n=>{go(n);$(n).showModal()};
addEventListener('popstate',e=>{const n=e.state?.n||'home';sheets.forEach(s=>{if(s!==n&&$(s).open)$(s).close()});if(n!=='recv')leave();if(n==='home')swap(()=>show('home'));else if(n==='edit'&&(!d||$('edit').hidden))load(e.state.a,()=>edit(e.state.a))});
sheets.forEach(s=>{$(s).addEventListener('cancel',e=>{e.preventDefault();history.back()});$(s).onclick=e=>{if(e.target===$(s))history.back()}});
$('eb').onclick=()=>history.back();
let tm;const toast=s=>{$('toast').textContent=s;$('toast').className='on';clearTimeout(tm);tm=setTimeout(()=>$('toast').className='',2200)};
/* 보내기: 휴대폰의 공유 창을 열고, 없으면 복사할 수 있게 한다 */
const note=()=>`${v.to?v.to+' 님, ':''}${v.fr?v.fr+'입니다. ':''}마음을 담은 카드를 보냅니다.`;
$('go').onclick=async()=>{const u=link(d,v),m=note();if(navigator.share){try{await navigator.share({text:m,url:u});return}catch(e){if(e.name==='AbortError')return}}
 $('msg').textContent=m+'\n'+u;sheet('send')};
$('copy').onclick=async()=>{const x=$('msg').textContent;try{await navigator.clipboard.writeText(x);toast('복사했어요. 카톡에 붙여 넣으세요')}catch{const g=document.createRange();g.selectNodeContents($('msg'));const q=getSelection();q.removeAllRanges();q.addRange(g);toast(document.execCommand('copy')?'복사했어요. 카톡에 붙여 넣으세요':'글을 길게 눌러 복사해 주세요')}};
/* 배경화면 */
const wall=()=>{const e=document.createElement('div');e.className='card '+d.id;e.style.cssText='position:fixed;left:-9999px;top:0;width:360px;height:780px';e.innerHTML=inner(d,v);document.body.append(e);const c=new Card(e,d);c.wall=true;c.q1=3;c.size();c.draw(d.end);return new Promise(ok=>c.cv.toBlob(b=>{e.remove();ok(b)},'image/jpeg',.93))};
let wu='';$('wp').onclick=()=>{sheet('wall');$('wimg').removeAttribute('src');$('wsave').hidden=true;setTimeout(async()=>{const b=await wall();if(wu)URL.revokeObjectURL(wu);wu=URL.createObjectURL(b);$('wimg').src=wu;$('wsave').href=wu;$('wsave').download='복을보내요-'+d.nm+'.jpg';$('wsave').hidden=false},60)};
/* 앱으로 설치 */
let ip=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ip=e;$('inst').hidden=false});addEventListener('appinstalled',()=>$('inst').hidden=true);
$('ib').onclick=async()=>{if(!ip)return;ip.prompt();await ip.userChoice;ip=null;$('inst').hidden=true};
/* 안내, 밝기 */
$('menu').onclick=()=>sheet('info');
$('src').innerHTML=C.flatMap(c=>c.all).map(c=>`<a href="https://www.culture.go.kr/portal/cltKnw/dsignPtt/userView.do?menuNo=200057&seq=${c.no}&did=${c.did}">${c.o} (${c.no})</a>`).join('');
const mode=m=>{if(m)document.documentElement.dataset.mode=m;else delete document.documentElement.dataset.mode;store.set('mode',m);[...$('mode').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m))};
[...$('mode').children].forEach(b=>b.onclick=()=>mode(b.dataset.m));mode(store.get('mode',''));
const ro=new ResizeObserver(()=>{if(pv&&!$('edit').hidden&&pv.size()){pv.draw(d.end);fit($('pv'))}if(rc&&rc.size()){rc.draw(rc.t,rc.idle);fit($('face'))}});ro.observe($('stage'));ro.observe($('pv'));
document.fonts?.ready.then(()=>{if(rc)fit($('face'));if(pv&&!$('edit').hidden)fit($('pv'))});
document.addEventListener('visibilitychange',()=>{if(document.hidden)hush();else if(play){run();if(rc&&rc.t<rc.d.end)ring(rc.d,rc.t)}});
if(/^(localhost|127\.)/.test(location.hostname)){window.CARDS=C;window.T={need,seek:(t,i=0)=>rc.draw(t,i),st:()=>rc&&{t:rc.t,play,ring:!!sn,ac:ac&&ac.state,son},snd:()=>ready(rc.d).o.map(x=>[...x]),recv:(id,x,n=0)=>need(id).then(()=>recv(by(id).all[n],x||{to:'',h:'',fr:''},false)),band:(id,o,n=0)=>need(id).then(()=>{recv(by(id).all[n],{to:'',h:'',fr:''},false);rc.ov=o;rc.w=0;rc.size();rc.draw(rc.d.end)}),dec,enc}}
/* 받은 링크로 들어왔으면 카드부터. # 없는 주소는 처음 보냈던 새해 카드 그대로 */
/* 주소 끝의 -1~3은 문양 번호. 카톡 미리보기가 고른 문양으로 나오게 한다 */
const[slug,num]=location.pathname.replace(/^\/|\/$|\.html$/g,'').split('-'),got0=C.find(c=>c.slug===slug);
if(got0){$('home').hidden=true;$('recv').hidden=false;const x=location.hash.length>1?dec(location.hash.slice(1)):{to:'',h:slug==='iruda'&&!num?got0.ph[1]:'',fr:'',n:num==='2'||num==='3'?num-1:0};
 const run0=()=>need(got0.id).then(()=>recv(got0.all[x.n],x,false),()=>{$('stage').innerHTML='<button class="retry">연결이 불안정해요.<br>눌러서 다시 열기</button>';$('stage').firstChild.onclick=run0});run0()}
document.documentElement.classList.remove('boot');
if('serviceWorker'in navigator&&isSecureContext)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
}
