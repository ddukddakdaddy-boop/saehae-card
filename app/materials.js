/* ---- 새 재료 셋 ---- */
Object.assign(Card.prototype,{
 folds(x,seed,a,b,z=.1){const{w,h}=this,r=rnd(seed);for(let i=0;i<4;i++){const X=w*(i*.3-.1+r()*.1),W=w*(.5+r()*.25);x.save();x.translate(X,0);x.transform(1,0,-.22,1,0,0);const f=x.createLinearGradient(0,0,W,0);f.addColorStop(0,a+'0)');f.addColorStop(.42,a+z+')');f.addColorStop(.75,b+z*.5+')');f.addColorStop(1,b+'0)');x.fillStyle=f;x.fillRect(0,0,W,h);x.restore()}},
 /* 은 노리개 */
 pre_silver(){const{w,h,k,S}=this,u=w/360,c=mk(w,h),x=c.getContext('2d'),r=rnd(31);let G=x.createLinearGradient(0,0,w*.7,h);G.addColorStop(0,'#d3e4dc');G.addColorStop(1,'#b2cbc1');x.fillStyle=G;x.fillRect(0,0,w,h);this.folds(x,5,'rgba(255,255,255,','rgba(30,80,70,');
  for(let y=0;y<h;y+=Math.max(2,u)){x.fillStyle=r()>.5?`rgba(255,255,255,${r()*.05})`:`rgba(30,80,70,${r()*.022})`;x.fillRect(0,y,w,Math.max(1,u*.5))}this.bg=c;
  const first=p=>new Path2D(p.d.slice(0,p.d.indexOf('Z')+1)),big=M.butterfly.filter(p=>p.a>1500||p.b[2]-p.b[0]>380);
  const plate=mk(S,S),a=this.g(plate);G=a.createLinearGradient(100,220,700,600);G.addColorStop(0,'#f4f6f7');G.addColorStop(.3,'#aab3b8');G.addColorStop(.52,'#e9edef');G.addColorStop(.75,'#8f999f');G.addColorStop(1,'#d5dbde');a.fillStyle=G;big.forEach((p,i)=>i&&a.fill(first(p)));a.fill(M.butterfly[0].p,'evenodd');a.beginPath();a.ellipse(400,415,40,78,0,0,7);a.fill();this.plate=plate;
  const en=mk(S,S),e=this.g(en);big.forEach((p,i)=>{if(!i)return;e.save();e.clip(first(p));const up=p.y<420;G=e.createRadialGradient(400,370,20,400,370,320);if(up){G.addColorStop(0,'#2b8f8a');G.addColorStop(.55,'#1f5f97');G.addColorStop(1,'#2a3f86')}else{G.addColorStop(0,'#d8923a');G.addColorStop(.5,'#c9493f');G.addColorStop(1,'#9d2d4b')}e.fillStyle=G;e.fillRect(90,200,620,400);
   if(up){const X=p.x<400?1:-1,cx=400-X*110;for(const[R,C]of[[46,'#f0d9a0'],[15,'#d2503f']]){e.fillStyle=C;e.beginPath();e.arc(p.x<400?290:510,358,R,0,7);e.fill()}}e.restore()});this.en=en;
  const s=mk(S,S),y=this.g(s);G=y.createLinearGradient(100,220,640,640);[['0','#ffffff'],['.18','#c3cbd0'],['.34','#f7f9fa'],['.5','#a5afb5'],['.64','#f1f4f5'],['.82','#9aa5ab'],['1','#e8ecee']].forEach(([o,C])=>G.addColorStop(+o,C));y.fillStyle=G;y.fillRect(0,0,800,800);for(let i=0;i<500;i++){y.strokeStyle=r()>.5?'rgba(255,255,255,.18)':'rgba(60,75,85,.10)';y.lineWidth=.8;const X=r()*800,Y=r()*800;y.beginPath();y.moveTo(X,Y);y.lineTo(X+30+r()*50,Y-8);y.stroke()}this.tx=s;
  this.tas=[['#d9483b','#a92a26','#f0796a'],['#e0a63a','#b47a1f','#f4cc74'],['#2f62a8','#1e437c','#5d90d0']].map((C,i)=>{const c=mk(90*k,250*k),x=c.getContext('2d'),r=rnd(40+i);x.scale(k,k);x.translate(45,0);
   for(let n=0;n<130;n++){const q=(r()-.5)*2,L=200+r()*26-Math.abs(q)*10;x.strokeStyle=C[r()>.6?1:r()>.45?2:0];x.lineWidth=1.3;x.beginPath();x.moveTo(q*11,26);x.bezierCurveTo(q*19,60,q*24,120,q*26,L);x.stroke()}
   const g=x.createLinearGradient(-14,0,14,0);g.addColorStop(0,'#8c969c');g.addColorStop(.35,'#ffffff');g.addColorStop(1,'#8c969c');x.fillStyle=g;x.beginPath();x.roundRect(-13,8,26,24,5);x.fill();x.fillStyle=C[0];x.fillRect(-13,17,26,5);return c})},
 dr_silver(t,idle){const{x,w,h,k,cx,cy,S}=this;x.drawImage(this.bg,0,0);
  const dy=-h*.43*Math.exp(-3.6*t)*Math.cos(4.6*t),sw=(.15*Math.exp(-.95*t)*Math.sin(3.1*t))*sg(t,0,.3)+.013*Math.sin(idle*1.25),lag=(.17*Math.exp(-.8*t)*Math.sin(3.1*t-.9))*sg(t,0,.5)+.022*Math.sin(idle*1.25-.8);
  const V=(X,Y)=>[(X-400)*k,cy+dy+(Y-400)*k+h*.2];x.save();x.translate(cx,-h*.2);x.rotate(sw);
  const cord=(f,W=7)=>{for(const[C,z]of[['#8f211e',W],['#d9483b',W*.72],['rgba(255,190,175,.75)',W*.2]]){x.strokeStyle=C;x.lineWidth=z*k;x.lineCap='round';x.beginPath();f();x.stroke()}};
  x.shadowColor='rgba(20,60,52,.28)';x.shadowBlur=7*k;x.shadowOffsetX=5*k;x.shadowOffsetY=9*k;
  const[a,b]=V(400,232);cord(()=>{x.moveTo(-4*k,-h);x.lineTo(-4*k,b-62*k);x.moveTo(4*k,-h);x.lineTo(4*k,b-62*k)},6);
  const N=b-44*k,o=k;cord(()=>{for(const s of[-1,1]){x.moveTo(0,N);x.bezierCurveTo(s*20*o,N-46*o,s*66*o,N-26*o,s*50*o,N+4*o);x.bezierCurveTo(s*40*o,N+24*o,s*16*o,N+12*o,0,N)}x.moveTo(0,N);x.lineTo(0,b)});
  cord(()=>{x.moveTo(-15*o,N);x.lineTo(0,N-17*o);x.lineTo(15*o,N);x.lineTo(0,N+17*o);x.closePath();x.moveTo(-8*o,N-8*o);x.lineTo(8*o,N+8*o);x.moveTo(8*o,N-8*o);x.lineTo(-8*o,N+8*o)},6);
  [[322,566,1],[478,566,2],[400,480,0]].forEach(([X,Y,i])=>{const[p,q]=V(X,Y),L=i?26:92;x.save();x.translate(p,q);x.rotate(lag-sw*.6);x.strokeStyle=['#b8332b','#b9822a','#27528f'][i];x.lineWidth=4*k;x.beginPath();x.moveTo(0,-14*k);x.lineTo(0,L*k);x.stroke();x.drawImage(this.tas[i],-45*k,(L-8)*k);x.restore()});
  const[X,Y]=V(400,400);x.drawImage(this.plate,X-S/2,Y-S/2);x.shadowColor='transparent';x.shadowBlur=x.shadowOffsetX=x.shadowOffsetY=0;
  x.globalAlpha=sg(t,1.5,3);if(t>1.5)x.drawImage(this.en,X-S/2,Y-S/2);x.globalAlpha=1;
  if(t>.8){const c=this.motif(M.butterfly,t,this.tx,{lw:2});x.shadowColor='rgba(10,20,45,.6)';x.shadowBlur=1.6*k;x.shadowOffsetY=1.6*k;x.drawImage(c,X-S/2,Y-S/2);x.shadowColor='transparent';
   const s=sg(t,3.6,5);if(s>0&&s<1){const b=this.sh=this.sh&&this.sh.width===S?this.sh:mk(S,S),y=b.getContext('2d');y.globalCompositeOperation='source-over';y.clearRect(0,0,S,S);y.drawImage(this.plate,0,0);y.globalCompositeOperation='source-in';const Z=lerp(-.2,1.2,io(s))*S,G=y.createLinearGradient(Z-S*.1,0,Z+S*.1,S*.1);G.addColorStop(0,'rgba(255,255,255,0)');G.addColorStop(.5,'rgba(255,255,255,.6)');G.addColorStop(1,'rgba(255,255,255,0)');y.fillStyle=G;y.fillRect(0,0,S,S);x.drawImage(b,X-S/2,Y-S/2)}}
  x.restore()},
 /* 쪽빛 천의 색실 모란 */
 pre_sew(){const{w,h,k}=this,u=w/360,c=mk(w,h),x=c.getContext('2d'),r=rnd(12);let G=x.createRadialGradient(w*.45,h*.42,0,w*.45,h*.42,h*.75);G.addColorStop(0,'#25506f');G.addColorStop(1,'#10273c');x.fillStyle=G;x.fillRect(0,0,w,h);
  const st=Math.max(2,u*1.25);for(let y=0;y<h;y+=st){x.fillStyle=`rgba(190,220,240,${r()*.075})`;x.fillRect(0,y,w,Math.max(1,st*.42))}for(let X=0;X<w;X+=st){x.fillStyle=`rgba(4,14,26,${r()*.17})`;x.fillRect(X,0,Math.max(1,st*.42),h)}this.folds(x,9,'rgba(170,210,235,','rgba(0,8,20,',.06);this.bg=c;
  const F=[362,405],bud=[2,5],stem=[10,11];
  this.sp=M.peony.map((p,i)=>{const[a,b,e,f]=p.b,c=mk((e-a+8)*k,(f-b+8)*k),x=c.getContext('2d');x.scale(k,k);x.translate(4-a,4-b);x.save();x.clip(p.p,'evenodd');const pet=i===4||bud.includes(i);
   const O=i===4?F:pet?[p.x+(i===2?0:20),f+6]:stem.includes(i)?[p.x,b-300]:[lerp(p.x,F[0],.75),lerp(p.y,F[1],.75)];
   const R=i===4?235:Math.hypot(e-a,f-b)*(pet?1:1.25);let G=x.createRadialGradient(O[0],O[1],0,O[0],O[1],R);
   (pet?[[0,'#b3214f'],[.3,'#d94a6b'],[.68,'#f08d94'],[1,'#ffd9d2']]:stem.includes(i)?[[0,'#5f8f5a'],[1,'#5f8f5a']]:[[0,'#2f6f57'],[.55,'#5a9a6b'],[1,'#a9cf93']]).forEach(([o,C])=>G.addColorStop(o,C));x.fillStyle=G;x.fillRect(a-4,b-4,e-a+8,f-b+8);
   /* 땀 */
   const n=i===4?420:190;for(let j=0;j<n;j++){const A=j/n*6.2832,v=r();x.strokeStyle=v>.62?'rgba(255,245,235,.26)':v>.3?'rgba(60,0,30,.13)':'rgba(255,255,255,0)';if(!pet&&v<=.62&&v>.3)x.strokeStyle='rgba(0,30,20,.20)';x.lineWidth=1.7;x.setLineDash([17,1.6]);x.lineDashOffset=(j%3)*6;x.beginPath();x.moveTo(O[0],O[1]);x.lineTo(O[0]+Math.cos(A)*420,O[1]+Math.sin(A)*420);x.stroke()}x.setLineDash([]);
   x.strokeStyle=pet?'rgba(255,228,222,.85)':'rgba(214,236,190,.65)';x.lineWidth=3.4;x.stroke(p.p);x.strokeStyle='rgba(20,10,30,.35)';x.lineWidth=1;x.stroke(p.p);x.restore();
   const d=Math.hypot(p.x-F[0],p.y-F[1]);return{c,x:a-4,y:b-4,i,s:i===4?0:i===11||i===10?.9:1.0+d/300*1.5,e:i===4?2.7:1.3}});this.sp.sort((a,b)=>(a.i===4)-(b.i===4))},
 dr_sew(t){const{x,k,S,cx,cy}=this;x.drawImage(this.bg,0,0);const fin=t>=4.2;
  const go=x=>{x.shadowColor='rgba(0,8,20,.55)';x.shadowBlur=5*k;x.shadowOffsetY=3*k;for(const s of this.sp){const u=sg(t,s.s,s.s+s.e),v=s.i===4?io(u):out(u);if(s.i!==4&&u<=0)continue;const z=s.i===4?lerp(.24,1,v):lerp(.35,1,v),A=(1-v)*(s.i===4?-1.1:-.35);x.save();x.globalAlpha=s.i===4?1:Math.min(1,u*3);x.translate(362*k,405*k);x.rotate(A);x.scale(z,z);x.translate(-362*k,-405*k);x.drawImage(s.c,s.x*k,s.y*k);x.restore()}};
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
  const A=M.crane.filter(p=>!p.bird),B=M.crane.filter(p=>p.bird);
  if(t>.8){x.save();x.shadowColor='rgba(255,214,160,.42)';x.shadowBlur=1.2*k;x.shadowOffsetY=2*k;x.shadowOffsetX=1.2*k;this.put(this.motif(A,t,this.tx,{key:'a',lw:2}));x.restore()}
  if(t>1.9){x.save();x.shadowColor='rgba(12,3,0,.75)';x.shadowBlur=6*k;x.shadowOffsetY=4*k;this.put(this.motif(B,t,this.tx2,{key:'b',lw:2}));x.restore()}
  const s=sg(t,3.4,5.6);if(s>0&&s<1){const X=lerp(-.5,1.5,io(s))*w,G=x.createLinearGradient(X-w*.4,0,X+w*.4,h*.25);G.addColorStop(0,'rgba(255,220,160,0)');G.addColorStop(.5,'rgba(255,220,160,.17)');G.addColorStop(1,'rgba(255,220,160,0)');x.fillStyle=G;x.fillRect(0,0,w,h)}
  const v=io(sg(t,0,1.35));if(v<1){const Y=-h*1.04*v;x.save();x.translate(0,Y);x.shadowColor='rgba(10,2,0,.8)';x.shadowBlur=22*u;x.shadowOffsetY=8*u;x.drawImage(this.lid,0,0);x.shadowColor='transparent';
   x.strokeStyle='rgba(30,10,0,.55)';x.lineWidth=2*u;x.strokeRect(16*u,16*u,w-32*u,h-32*u);x.strokeStyle='rgba(255,215,165,.22)';x.lineWidth=u;x.strokeRect(17.5*u,17.5*u,w-32*u,h-32*u);
   const X=w/2,Z=h*.44,R=54*u;x.shadowColor='rgba(15,4,0,.7)';x.shadowBlur=9*u;x.shadowOffsetY=4*u;let G=x.createLinearGradient(X-R,Z-R,X+R,Z+R);G.addColorStop(0,'#f1d792');G.addColorStop(.45,'#b98a3e');G.addColorStop(.6,'#dcb764');G.addColorStop(1,'#7d5421');x.fillStyle=G;x.beginPath();x.arc(X,Z,R,0,7);x.fill();x.shadowBlur=0;x.shadowOffsetY=0;x.shadowColor='transparent';x.strokeStyle='rgba(70,40,8,.6)';x.lineWidth=1.2*u;x.beginPath();x.arc(X,Z,R*.88,0,7);x.stroke();
   for(let i=0;i<8;i++){const a=i*.785;x.fillStyle='#7a5220';x.beginPath();x.arc(X+Math.cos(a)*R*.94,Z+Math.sin(a)*R*.94,1.5*u,0,7);x.fill()}
   x.shadowColor='rgba(30,10,0,.7)';x.shadowBlur=5*u;x.shadowOffsetY=3*u;x.strokeStyle='#e9c979';x.lineWidth=5.5*u;x.beginPath();x.arc(X,Z+15*u,24*u,-1.2,4.34);x.stroke();x.fillStyle='#c99b4c';x.beginPath();x.arc(X,Z-9*u,7*u,0,7);x.fill();x.restore()}}
});
