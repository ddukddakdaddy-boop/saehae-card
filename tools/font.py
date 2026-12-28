# 앱 글꼴 둘: 화면에 늘 쓰는 글자(font-ui), 직접 쓰는 문구용 한글 전체(font-all)
# python3 tools/font.py PretendardVariable.ttf  (pip install fonttools brotli)
import re,subprocess,sys,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
R=lambda f:open('app/'+f,encoding='utf8').read()
ui=set(re.sub(r'\s','',R('body.html')+R('app.js')))|set(map(chr,range(32,127)))
al={bytes([a,b]).decode('euc-kr') for a in range(0xb0,0xc9) for b in range(0xa1,0xff)}|set('♥♡★☆～…·ㅋㅎㅠㅜ')
for n,c in(('ui',ui),('all',al-ui)):
    open('/tmp/chars.txt','w').write(''.join(sorted(c)))
    subprocess.run(['pyftsubset',sys.argv[1],'--text-file=/tmp/chars.txt','--flavor=woff2',f'--output-file=app/font-{n}.woff2','--layout-features=*'],check=True)
