// 첫 화면 재료 띠(app/band/*.jpg): node tools/bands.js 뒤에 build-app.py를 다시 실행 (playwright 필요)
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),A=path.join(__dirname,'..','app');fs.mkdirSync(A+'/band',{recursive:true});
const O={silk:{S:620,x:735,y:180},nacre:{S:760,x:760,y:150},porcelain:{S:700,x:790,y:165},silver:{S:660,x:745,y:160},sew:{S:760,x:760,y:165},wood:{S:700,x:780,y:165},paper:{S:640,x:745,y:165},gold:{S:640,x:750,y:165},cake:{S:640,x:765,y:165},clay:{S:640,x:765,y:165}};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1000,height:330}});await p.goto('file://'+A+'/index.html');await p.addStyleTag({content:'#stage{width:100%!important}.t,.bar{display:none!important}'});
for(const k in O){await p.evaluate(([k,o])=>T.band(k,o),[k,O[k]]);await p.screenshot({path:`${A}/band/${k}.jpg`,type:'jpeg',quality:82})}await b.close()})()
