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
