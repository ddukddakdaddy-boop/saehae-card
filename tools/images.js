// 띠(app/band), 카톡 미리보기(site/p/*.jpg), 아이콘을 그린다. 먼저 build.py와 serve.py 8123, 끝나면 build.py를 다시 (playwright 필요)
const {chromium}=require('playwright'),path=require('path'),A=path.join(__dirname,'..'),U='http://127.0.0.1:8123/';
const O={silk:{S:620,x:735,y:180},nacre:{S:760,x:760,y:150},porcelain:{S:700,x:790,y:165},silver:{S:660,x:745,y:160},sew:{S:760,x:760,y:165},wood:{S:700,x:780,y:165},paper:{S:640,x:745,y:165},gold:{S:640,x:750,y:165},cake:{S:640,x:765,y:165},clay:{S:640,x:765,y:165},kite:{S:580,x:775,y:334}};
const P={silk:['bok',620],paper:['gamsa',640],gold:['sarang',660],silver:['gyeolhon',760],cake:['agi',640],wood:['saengsin',640],nacre:['geongang',660],porcelain:['iruda',630],sew:['gaeop',620],clay:['isa',620],kite:['seol',600]};
(async()=>{const b=await chromium.launch(),css='#stage{width:100%!important}.t,.bar{display:none!important}';
const job=async(w,h,f,s=1)=>{const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:s});await p.goto(U);await p.waitForTimeout(300);await p.addStyleTag({content:css});await f(p);await p.close()};
await Promise.all([
job(1000,330,async p=>{for(const k in O){await p.evaluate(([k,o])=>T.band(k,o),[k,O[k]]);await p.screenshot({path:`${A}/app/band/${k}.jpg`,type:'jpeg',quality:82})}}),
...[0,1,2].map(n=>job(1200,630,async p=>{for(const k in P){const[g,S]=P[k];await p.evaluate(([k,o,n])=>T.band(k,o,n),[k,{S:k==='silver'&&n?600:S,x:600,y:k==='silver'?(n?305:290):315},n]);await p.screenshot({path:`${A}/site/p/${g}-${n+1}.jpg`,type:'jpeg',quality:86})}})),
job(512,512,async p=>{await p.evaluate(()=>T.band('silk',{S:540,x:256,y:256}));await p.screenshot({path:A+'/site/icon-512.png'})}),
job(192,192,async p=>{await p.evaluate(()=>T.band('silk',{S:203,x:96,y:96}));await p.screenshot({path:A+'/site/icon-192.png'})})]);await b.close()})()
