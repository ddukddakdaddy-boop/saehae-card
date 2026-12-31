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
