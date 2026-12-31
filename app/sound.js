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
