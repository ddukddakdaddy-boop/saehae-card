const P=(...a)=>a.map(s=>s.replace('/','\n'));
const C=[
{id:'silk',k:'bat',slug:'bok',no:9095,did:76292,end:6.6,ht:4.3,mt:5,name:'새해 인사',what:'비단 보자기와 박쥐',tap:'톡 눌러 보자기를 풀어 보세요',ph:P('새해 복/많이 받으세요','올 한 해/행복하세요','복 많이/받으세요'),m:'옛사람들에게 박쥐는 행복의 상징이었습니다. 한자어 ‘편복’의 복이 행복을 뜻하는 복⁠(福)⁠과 소리가 같기 때문입니다.',o:'조선 비단 보자기의 박쥐문'},
{id:'nacre',k:'peach',slug:'geongang',no:9978,did:70190,end:7,ht:4.5,mt:5.3,name:'건강',what:'나전과 복숭아',tap:'톡 눌러 자개를 놓아 보세요',ph:P('올해도/건강하세요','얼른/나으세요','늘/건강하세요'),m:'복숭아는 건강하게 오래 살기를 바라는 마음을 대표하는 열매였습니다.',o:'근대 나전반짇그릇의 복숭아문'},
{id:'porcelain',k:'carp',slug:'iruda',no:8843,did:63721,end:7.2,ht:4.9,mt:5.6,name:'합격과 승진',what:'청화백자와 잉어',tap:'톡 눌러 물결을 일으켜 보세요',ph:P('합격을/기원합니다','뜻하신 일/이루세요','승진을/축하합니다'),m:'거센 물살을 거슬러 용문을 뛰어넘은 잉어는 용이 된다고 합니다. ‘등용문’⁠은 여기서 나온 말입니다.',o:'조선 백자청화 접시의 잉어문'},
{id:'silver',k:'butterfly',slug:'gyeolhon',no:9470,did:80258,end:7,ht:4.3,mt:5,name:'결혼',what:'노리개와 나비',tap:'톡 눌러 노리개를 내려 보세요',ph:P('결혼을/축하합니다','두 분/행복하세요','결혼기념일/축하해요'),m:'나비는 아름다움과 부부 금슬을 상징합니다. 그래서 장신구와 가구에 널리 쓰였습니다.',o:'조선후기 노리개의 나비문'},
{id:'sew',k:'peony',slug:'gaeop',no:9958,did:69883,end:6.6,ht:3.9,mt:4.7,name:'개업',what:'쪽빛 자수와 모란',tap:'톡 눌러 꽃을 피워 보세요',ph:P('개업을/축하합니다','날마다/번창하세요','새 출발을/응원합니다'),m:'모란은 화려한 자태로 아름다움과 부귀를 상징하는 꽃이었습니다.',o:'근대 연길보의 모란문'},
{id:'wood',k:'crane',slug:'saengsin',no:8611,did:34742,end:6.8,ht:4.4,mt:5.1,name:'생신',what:'나무함과 학',tap:'톡 눌러 함을 열어 보세요',ph:P('생신을/축하드립니다','오래오래/건강하세요','생일/축하해'),m:'학과 구름은 장수를 상징하는 십장생에 듭니다. 오래도록 건강하시기를 바랍니다.',o:'조선 나무함의 구름과 학'}];
/* 마음마다 문양 셋: 첫째는 위에 적은 것, 나머지는 여기 */
const N=(k,name,no,did,o,m,x={})=>({k,nm:name,no,did,o,m,...x});
const V={silk:['박쥐',N('fu','복',9552,81688,'20세기 비단 베갯모의 복자문','복⁠(福)⁠은 가장 대표적인 글자무늬입니다. 올 한 해 복이 가득하시기를 바랍니다.',{z:.8,y:.315}),N('plum','매화',8951,62999,'조선 비단 수저 주머니의 매화문','매화는 봄과 장수를 상징하는 꽃입니다. 새로 시작하는 한 해에 봄소식을 전합니다.',{z:.86,y:.315})],
nacre:['복숭아',N('pine','소나무',9584,69520,'조선 자수보자기의 소나무문','소나무는 장수를 상징하는 십장생의 하나입니다. 오래도록 건강하시기를 바랍니다.',{z:.98}),N('su','목숨 수',5702,43319,'조선 나무·자개 원반의 수자문','목숨 수⁠(壽)⁠ 자 무늬입니다. 옛사람들에게 장수만큼 큰 복은 없었습니다.',{z:.9,tap:'톡 눌러 자개를 놓아 보세요'})],
porcelain:['잉어',N('dragon','용',4193,67227,'창덕궁 검서청 망와의 용문','용은 복을 가져다주는 동물로 여겨졌습니다. 이제 날아오르실 차례입니다.'),N('plum2','매화',4535,63695,'조선 백자청화 접시의 매화문','매화는 선비의 기상과 절개를 상징하는 사군자의 하나입니다. 그동안의 노력이 꽃피기를 바랍니다.')],
silver:['나비',N('phoenix','봉황',10153,62798,'조선 은파란 비녀의 봉황문','봉황은 수컷인 봉과 암컷인 황을 함께 이르는 말입니다. 품위 있고 상서로운 새로 여겨졌습니다.',{z:.74,y:.305}),N('turtle','거북',10150,31712,'조선 은거북 노리개의 거북문','거북은 장수를 상징하는 십장생의 하나입니다. 두 분이 오래도록 함께하시기를 바랍니다.',{z:.76,y:.29})],
sew:['모란',N('vine','모란 덩굴',9057,75133,'조선 비단 베갯모의 모란덩굴문','덩굴에는 좋은 일이 계속되기를 바라는 뜻이 있습니다. 부귀를 상징하는 모란과 함께 전합니다.'),N('phoenix2','봉황',9613,28221,'조선 자수보의 봉황문','봉황은 태평한 시대를 미리 알리는 상서로운 새로 여겨졌습니다. 좋은 시작을 함께 기뻐합니다.',{tap:'톡 눌러 봉황을 날려 보세요'})],
wood:['학',N('deer','사슴',10141,31686,'조선 나무 자의 사슴문','사슴은 장수를 상징하는 십장생의 하나입니다. 오래도록 건강하시기를 바랍니다.'),N('pine2','소나무',8612,34744,'나무 십장생문 필통의 소나무문','소나무는 장수를 상징하는 십장생의 하나입니다. 오래도록 건강하시기를 바랍니다.')]};
C.forEach(c=>{const[a,...r]=V[c.id];c.nm=a;c.n=0;c.all=[c,...r.map((x,i)=>({...c,...x,n:i+1}))];c.what=c.all.map(x=>x.nm).join(' · ')});
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches,by=id=>C.find(c=>c.id===id);
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const I={back:'<svg class="i" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',re:'<svg class="i" viewBox="0 0 24 24"><path d="M4.5 12a7.5 7.5 0 1 0 2.6-5.7M4.5 4v4h4"/></svg>',menu:'<svg class="i" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',x:'<svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'};
const store={get(k,d){try{return JSON.parse(localStorage.getItem('bok:'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('bok:'+k,JSON.stringify(v))}catch{}}};
/* 카드 글 */
const wid=s=>[...s].reduce((a,c)=>a+(/[\u1100-\uffff]/.test(c)?1:.55),0);
const inner=(d,v)=>{const h=v.h||d.ph[0],L=h.split('\n'),hs=Math.max(.5,Math.min(1,6.6/Math.max(...L.map(wid)),L.length>2?2/L.length:1));
 return`<canvas></canvas><span class="t to">${v.to?esc(v.to)+' 님께':''}</span><span class="t h" style="--hs:${hs.toFixed(3)}">${esc(h)}</span><span class="t m">${esc(d.m)}${v.fr?`<span class="fr">${esc(v.fr)} 드림</span>`:''}</span><span class="t c">${d.o} · 출처 문화포털 전통문양 ${d.no}</span><span class="t tap">${v.to?`<b>${esc(v.to)} 님께 온 카드</b>`:''}${d.tap}</span>`};
/* 링크: 이름과 문구는 # 뒤에만 담겨 서버로 가지 않는다 */
const enc=v=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify([v.to,v.h,v.fr,v.n||0])))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=s=>{try{const[a,b,c,n]=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt()))),z=(x,n)=>String(x||'').slice(0,n);return{to:z(a,12),h:z(b,40),fr:z(c,12),n:n===1||n===2?n:0}}catch{return{to:'',h:'',fr:'',n:0}}};
const link=(d,v)=>'https://card.ddukddakdaddy.com/'+d.slug+'#'+enc(v);
/* 첫 화면 */
$('bands').innerHTML=C.map(d=>`<button class="band ${d.id}" id="b-${d.id}" style="background-image:url(${B[d.id]})"><b>${d.name}</b><small>${d.what}</small></button>`).join('');
let d=null,v=store.get('draft',{to:'',h:'',fr:''}),own=false,pv=null,rc=null,raf=0,last=0,play=false;
const show=n=>{$('home').hidden=n!=='home';$('edit').hidden=n!=='edit'};
const swap=f=>document.startViewTransition&&!still?document.startViewTransition(f):f();
const draw=()=>{const e=$('pv');e.className='card '+d.id;e.innerHTML=inner(d,v);const old=pv;pv=new Card(e,d);if(old&&old.d===d&&old.w){['bg','fl','tx','tx2','lid','plate','en','tas','sp','fl2','mini','S','k','cx','cy','done','buf'].forEach(q=>pv[q]=old[q]);pv.w=pv.cv.width=old.w;pv.h=pv.cv.height=old.h}else pv.size();pv.draw(d.end)};
const LK={silk:['#a01a2d','#efc56c'],nacre:['#141011','#c5dcee'],porcelain:['#f3f6f5','#1c43a0'],silver:['#c3d8cf','#6d7f88'],sew:['#1c4059','#f08d94'],wood:['#5a321b','#f3e2c2']};
const pats=()=>{const c=by(d.id);$('pats').innerHTML=c.all.map(x=>`<button type="button" id="pt${x.n}" aria-pressed="${x.n===d.n}"><svg viewBox="60 60 680 680" style="background:${LK[c.id][0]};color:${LK[c.id][1]}" aria-hidden="true">${M[x.k].map(p=>p.clip&&x.k==='vine'?'':`<path d="${p.d}"/>`).join('')||`<path d="${M.vine[0].d}"/>`}</svg><span>${x.nm}</span></button>`).join('');
 c.all.forEach(x=>$('pt'+x.n).onclick=()=>{d=x;v.n=x.n;[...$('pats').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===x.n));draw()})};
const chips=()=>{$('chips').innerHTML=d.ph.map((p,i)=>`<button type="button" id="ch${i}" aria-pressed="${!own&&v.h===p}">${p.replace('\n',' ')}</button>`).join('')+`<button type="button" id="cho" aria-pressed="${own}">직접 쓰기</button>`;
 d.ph.forEach((p,i)=>$('ch'+i).onclick=()=>{own=false;v.h=p;chips();draw()});$('cho').onclick=()=>{own=true;chips();$('txt').value=v.h;$('txt').focus()};$('txt').hidden=!own};
const edit=id=>{d=by(id);own=false;v.h=d.ph[0];v.n=0;pats();$('et').textContent=d.name+' 카드';$('to').value=v.to;$('fr').value=v.fr;show('edit');chips();draw();document.querySelector('.scroll').scrollTop=0};
C.forEach(c=>$('b-'+c.id).onclick=()=>{go('edit',c.id);$('b-'+c.id).style.viewTransitionName='card';swap(()=>{$('b-'+c.id).style.viewTransitionName='';$('pv').style.viewTransitionName='card';edit(c.id)});setTimeout(()=>$('pv').style.viewTransitionName='',600)});
const typed=()=>{v.to=$('to').value.trim();v.fr=$('fr').value.trim();if(own)v.h=$('txt').value.split('\n').slice(0,3).join('\n').trim()||d.ph[0];store.set('draft',{to:'',h:'',fr:v.fr});draw()};
['to','fr','txt'].forEach(i=>$(i).oninput=typed);
/* 받는 화면 */
const tick=n=>{raf=0;if(!rc||document.hidden||!play)return;const dt=Math.min(.05,(n-last)/1000||0),e=rc.d.end;last=n;
 if(rc.t<e)rc.draw(Math.min(e,rc.t+dt));else{$('also').hidden=false;if(still||rc.d.id==='silk'||rc.d.id==='sew'||rc.d.id==='wood')return;rc.idle+=dt;rc.draw(e,rc.idle)}raf=requestAnimationFrame(tick)};
const run=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
const start=()=>{if(!rc||play)return;$('again').hidden=false;if(still){rc.draw(rc.d.end);$('also').hidden=false;return}play=true;run()};
const recv=(c,x,own)=>{$('recv').hidden=false;$('stage').innerHTML=`<button class="card ${c.id}" id="face" aria-label="${c.tap}">${inner(c,x)}</button><div class="bar ${c.id}">${own?`<button class="ic" id="rb" aria-label="뒤로">${I.back}</button>`:''}<button id="also" hidden>나도 보내기</button><button class="ic" id="again" aria-label="다시 보기" hidden>${I.re}</button></div>`;
 rc=new Card($('face'),c);rc.idle=0;rc.size();rc.draw(0);play=false;$('face').onclick=start;$('face').onpointermove=e=>{if(rc&&e.pointerType==='touch')rc.tilt=e.clientX/innerWidth};
 $('again').onclick=()=>{cancelAnimationFrame(raf);raf=0;play=false;rc.done=null;rc.idle=0;rc.draw(0);$('again').hidden=$('also').hidden=true;setTimeout(()=>{if(rc&&rc.t<=0)start()},450)};
 $('also').onclick=()=>own?history.back():(leave(),show('home'));if(own)$('rb').onclick=()=>history.back()};
const leave=()=>{cancelAnimationFrame(raf);raf=0;play=false;rc=null;$('recv').hidden=true;$('stage').innerHTML=''};
$('open').onclick=()=>{go('recv');recv(d,v,true)};
/* 뒤로가기: 한 단계씩 */
const go=(n,a)=>{try{history.pushState({n,a},'')}catch{}};
const sheets=['send','info','wall'];
const sheet=n=>{go(n);$(n).showModal()};
addEventListener('popstate',e=>{const n=e.state?.n||'home';sheets.forEach(s=>{if(s!==n&&$(s).open)$(s).close()});if(n!=='recv')leave();if(n==='home')swap(()=>show('home'));else if(n==='edit'&&(!d||$('edit').hidden))edit(e.state.a)});
sheets.forEach(s=>{$(s).addEventListener('cancel',e=>{e.preventDefault();history.back()});$(s).onclick=e=>{if(e.target===$(s))history.back()}});
$('eb').onclick=()=>history.back();
let tm;const toast=s=>{$('toast').textContent=s;$('toast').className='on';clearTimeout(tm);tm=setTimeout(()=>$('toast').className='',2200)};
/* 보내기 */
$('go').onclick=()=>{const u=link(d,v),m=`${v.to?v.to+' 님, ':''}${v.fr?v.fr+'입니다. ':''}마음을 담은 카드를 보냅니다.`;$('msg').textContent=m;sheet('send');
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(m+'\n'+u);toast('복사했어요')}catch{toast('복사하지 못했어요')}}};
/* 배경화면 */
const wall=()=>{const e=document.createElement('div');e.className='card '+d.id;e.style.cssText='position:fixed;left:-9999px;top:0;width:360px;height:780px';e.innerHTML=inner(d,v);document.body.append(e);const k=window.cardCap;window.cardCap=3;const q=devicePixelRatio;const c=new Card(e,d);c.wall=true;c.size();c.draw(d.end);window.cardCap=k;const u=c.cv.toDataURL('image/jpeg',.92);e.remove();return u};
$('wp').onclick=()=>{sheet('wall');$('wimg').removeAttribute('src');setTimeout(()=>$('wimg').src=wall(),60)};
/* 안내, 밝기 */
$('menu').onclick=()=>sheet('info');
$('src').innerHTML=C.flatMap(c=>c.all).map(c=>`<a href="https://www.culture.go.kr/portal/cltKnw/dsignPtt/userView.do?menuNo=200057&seq=${c.no}&did=${c.did}">${c.o} (${c.no})</a>`).join('');
const mode=m=>{if(m)document.documentElement.dataset.mode=m;else delete document.documentElement.dataset.mode;store.set('mode',m);[...$('mode').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m))};
[...$('mode').children].forEach(b=>b.onclick=()=>mode(b.dataset.m));mode(store.get('mode',''));
const ro=new ResizeObserver(()=>{if(pv&&!$('edit').hidden&&pv.size())pv.draw(d.end);if(rc&&rc.size())rc.draw(rc.t,rc.idle)});ro.observe($('stage'));ro.observe($('pv'));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&play)run()});
window.T={seek:(t,i=0)=>rc.draw(t,i),st:()=>rc&&{t:rc.t,play},recv:(id,x,n=0)=>recv(by(id).all[n],x||{to:'',h:'',fr:''},false),band(id,o){const e=$('stage');recv(by(id),{to:'',h:'',fr:''},false);rc.ov=o;rc.w=0;rc.size();rc.draw(rc.d.end)},dec,enc};
