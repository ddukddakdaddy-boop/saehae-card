# 앱 시안(app/index.html)을 만든다: python3 tools/build-app.py
import os,re,json,base64,subprocess
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
R=lambda f:open('app/'+f,encoding='utf8').read()
m=json.load(open('src/motif.json'))
js='const M='+json.dumps(m,separators=(',',':'))+';\nconst B='+json.dumps({k:('data:image/jpeg;base64,'+base64.b64encode(open(f'app/band/{k}.jpg','rb').read()).decode()) if os.path.exists(f'app/band/{k}.jpg') else '' for k in ['silk','nacre','porcelain','silver','sew','wood','paper','gold','cake','clay']})+';\n'
s=R('head.css.html').replace('__FONT__',base64.b64encode(open('app/font.woff2','rb').read()).decode())+R('body.html')+'<script>\n{\n'+js+R('engine.js')+R('materials.js')+R('materials2.js')+R('app.js')+'}\n</script></body></html>\n'
open('app/index.html','w',encoding='utf8').write(s);print(len(s)//1024,'KB')
