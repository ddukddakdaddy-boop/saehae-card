const P=(...a)=>a.map(s=>s.replace('/','\n'));
const C=[
{id:'silk',k:'bat',slug:'bok',no:9095,did:76292,end:6.6,ht:4.3,mt:5,name:'새해 인사',what:'비단 보자기와 박쥐',tap:'톡 눌러 보자기를 풀어 보세요',ph:P('새해 복/많이 받으세요','올 한 해/행복하세요','복 많이/받으세요'),m:'옛사람들에게 박쥐는 행복의 상징이었습니다. 한자어 ‘편복’의 복이 행복을 뜻하는 복⁠(福)⁠과 소리가 같기 때문입니다.',o:'조선 비단 보자기의 박쥐문'},
{id:'nacre',k:'peach',slug:'geongang',no:9978,did:70190,end:7,ht:4.5,mt:5.3,name:'건강',what:'나전과 복숭아',tap:'톡 눌러 자개를 놓아 보세요',ph:P('올해도/건강하세요','얼른/나으세요','늘/건강하세요'),m:'복숭아는 건강하게 오래 살기를 바라는 마음을 대표하는 열매였습니다.',o:'근대 나전반짇그릇의 복숭아문'},
{id:'porcelain',k:'carp',slug:'iruda',no:8843,did:63721,end:7.2,ht:4.9,mt:5.6,name:'합격과 승진',what:'청화백자와 잉어',tap:'톡 눌러 물결을 일으켜 보세요',ph:P('합격을/기원합니다','뜻하신 일/이루세요','승진을/축하합니다'),m:'거센 물살을 거슬러 용문을 뛰어넘은 잉어는 용이 된다고 합니다. ‘등용문’⁠은 여기서 나온 말입니다.',o:'조선 백자청화 접시의 잉어문'},
{id:'silver',k:'butterfly',slug:'gyeolhon',no:9470,did:80258,end:7,ht:4.3,mt:5,name:'결혼',what:'노리개와 나비',tap:'톡 눌러 노리개를 내려 보세요',ph:P('결혼을/축하합니다','두 분/행복하세요','결혼기념일/축하해요'),m:'나비는 아름다움과 부부 금슬을 상징합니다. 그래서 장신구와 가구에 널리 쓰였습니다.',o:'조선후기 노리개의 나비문'},
{id:'sew',k:'peony',slug:'gaeop',no:9958,did:69883,end:6.6,ht:3.9,mt:4.7,name:'개업',what:'쪽빛 자수와 모란',tap:'톡 눌러 꽃을 피워 보세요',ph:P('개업을/축하합니다','날마다/번창하세요','새 출발을/응원합니다'),m:'모란은 화려한 자태로 아름다움과 부귀를 상징하는 꽃이었습니다.',o:'근대 연길보의 모란문'},
{id:'wood',k:'crane',slug:'saengsin',no:8611,did:34742,end:6.8,ht:4.4,mt:5.1,name:'생신',what:'나무함과 학',tap:'톡 눌러 함을 열어 보세요',ph:P('생신을/축하드립니다','오래오래/건강하세요','생일/축하해'),m:'학과 구름은 장수를 상징하는 십장생에 듭니다. 오래도록 건강하시기를 바랍니다.',o:'조선 나무함의 구름과 학'}];
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches,by=id=>C.find(c=>c.id===id);
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const I={back:'<svg class="i" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',re:'<svg class="i" viewBox="0 0 24 24"><path d="M4.5 12a7.5 7.5 0 1 0 2.6-5.7M4.5 4v4h4"/></svg>',menu:'<svg class="i" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',x:'<svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'};
const store={get(k,d){try{return JSON.parse(localStorage.getItem('bok:'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('bok:'+k,JSON.stringify(v))}catch{}}};
/* 카드 글 */
const wid=s=>[...s].reduce((a,c)=>a+(/[\u1100-\uffff]/.test(c)?1:.55),0);
const inner=(d,v)=>{const h=v.h||d.ph[0],L=h.split('\n'),hs=Math.max(.5,Math.min(1,6.6/Math.max(...L.map(wid)),L.length>2?2/L.length:1));
 return`<canvas></canvas><span class="t to">${v.to?esc(v.to)+' 님께':''}</span><span class="t h" style="--hs:${hs.toFixed(3)}">${esc(h)}</span><span class="t m">${esc(d.m)}${v.fr?`<span class="fr">${esc(v.fr)} 드림</span>`:''}</span><span class="t c">${d.o} · 출처 문화포털 전통문양 ${d.no}</span><span class="t tap">${v.to?`<b>${esc(v.to)} 님께 온 카드</b>`:''}${d.tap}</span>`};
/* 링크: 이름과 문구는 # 뒤에만 담겨 서버로 가지 않는다 */
const enc=v=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify([v.to,v.h,v.fr])))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=s=>{try{const[a,b,c]=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt()))),z=(x,n)=>String(x||'').slice(0,n);return{to:z(a,12),h:z(b,40),fr:z(c,12)}}catch{return{to:'',h:'',fr:''}}};
const link=(d,v)=>'https://card.ddukddakdaddy.com/'+d.slug+'#'+enc(v);
/* 첫 화면 */
$('bands').innerHTML=C.map(d=>`<button class="band ${d.id}" id="b-${d.id}" style="background-image:url(${B[d.id]})"><b>${d.name}</b><small>${d.what}</small></button>`).join('');
let d=null,v=store.get('draft',{to:'',h:'',fr:''}),own=false,pv=null,rc=null,raf=0,last=0,play=false;
const show=n=>{$('home').hidden=n!=='home';$('edit').hidden=n!=='edit'};
const swap=f=>document.startViewTransition&&!still?document.startViewTransition(f):f();
const draw=()=>{const e=$('pv');e.className='card '+d.id;e.innerHTML=inner(d,v);const old=pv;pv=new Card(e,d);if(old&&old.d===d&&old.w){['bg','fl','tx','tx2','lid','plate','en','tas','sp','fl2','mini','S','k','cx','cy','done','buf'].forEach(q=>pv[q]=old[q]);pv.w=pv.cv.width=old.w;pv.h=pv.cv.height=old.h}else pv.size();pv.draw(d.end)};
const chips=()=>{$('chips').innerHTML=d.ph.map((p,i)=>`<button type="button" id="ch${i}" aria-pressed="${!own&&v.h===p}">${p.replace('\n',' ')}</button>`).join('')+`<button type="button" id="cho" aria-pressed="${own}">직접 쓰기</button>`;
 d.ph.forEach((p,i)=>$('ch'+i).onclick=()=>{own=false;v.h=p;chips();draw()});$('cho').onclick=()=>{own=true;chips();$('txt').value=v.h;$('txt').focus()};$('txt').hidden=!own};
const edit=id=>{d=by(id);own=false;v.h=d.ph[0];$('et').textContent=d.name+' 카드';$('to').value=v.to;$('fr').value=v.fr;show('edit');chips();draw();document.querySelector('.scroll').scrollTop=0};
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
$('src').innerHTML=C.map(c=>`<a href="https://www.culture.go.kr/portal/cltKnw/dsignPtt/userView.do?menuNo=200057&seq=${c.no}&did=${c.did}">${c.o} (${c.no})</a>`).join('');
const mode=m=>{if(m)document.documentElement.dataset.mode=m;else delete document.documentElement.dataset.mode;store.set('mode',m);[...$('mode').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m))};
[...$('mode').children].forEach(b=>b.onclick=()=>mode(b.dataset.m));mode(store.get('mode',''));
const ro=new ResizeObserver(()=>{if(pv&&!$('edit').hidden&&pv.size())pv.draw(d.end);if(rc&&rc.size())rc.draw(rc.t,rc.idle)});ro.observe($('stage'));ro.observe($('pv'));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&play)run()});
window.T={seek:(t,i=0)=>rc.draw(t,i),st:()=>rc&&{t:rc.t,play},recv:(id,x)=>recv(by(id),x||{to:'',h:'',fr:''},false),band(id,o){const e=$('stage');recv(by(id),{to:'',h:'',fr:''},false);rc.ov=o;rc.w=0;rc.size();rc.draw(rc.d.end)},dec,enc};
