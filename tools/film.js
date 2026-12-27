// 카톡용 영상(media/): node tools/film.js silk|nacre|porcelain (playwright, ffmpeg 필요)
const {chromium}=require('playwright'),{spawn}=require('child_process');
const id=process.argv[2],END={silk:6.6,nacre:7,porcelain:7.2}[id],N={silk:'1_비단_새해복',nacre:'2_나전_건강',porcelain:'3_청화백자_성취'}[id],O=require('path').join(__dirname,'..')+'/';
(async()=>{const b=await chromium.launch(),F=30,T=.8+END+2.4,n=Math.round(T*F),W=3,buf=[];let next=0,wr=0;
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',''+F,'-c:v','mjpeg','-i','-','-vf','format=yuv420p','-c:v','libx264','-crf','19','-preset','medium','-movflags','+faststart',O+'media/'+N+'.mp4'],{stdio:['pipe','inherit','inherit']});
const worker=async()=>{const p=await b.newPage({viewport:{width:360,height:640},deviceScaleFactor:3});await p.addInitScript(()=>{window.cardCap=3});await p.goto('file://'+O+'preview.html#'+id);await p.waitForSelector('#face');await p.evaluate(()=>document.body.classList.add('film'));
 while(next<n){const i=next++,s=i/F-.8;await p.evaluate(([t,i])=>seekCard(t,i),[Math.max(0,Math.min(END,s)),Math.max(0,s-END)]);buf[i]=await p.screenshot({type:'jpeg',quality:95});while(buf[wr]){ff.stdin.write(buf[wr]);buf[wr]=null;wr++}
  if(i===n-1)await p.screenshot({path:O+'media/'+N+'.png'})}};
await Promise.all(Array.from({length:W},worker));ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log(id,n,wr);await b.close()})()
