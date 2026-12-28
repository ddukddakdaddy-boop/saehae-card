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
