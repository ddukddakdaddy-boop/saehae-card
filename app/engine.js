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
