# 앱 글꼴: python3 tools/font.py PretendardVariable.ttf
import re,subprocess,sys
R=lambda f:open('app/'+f,encoding='utf8').read()
ch=''.join(sorted(set(re.sub(r'\s','',R('body.html')+R('app.js')))|{' '}|set(map(chr,range(32,127)))|{bytes([a,b]).decode('euc-kr') for a in range(0xb0,0xc9) for b in range(0xa1,0xff)}));open('app/chars.txt','w').write(ch)
subprocess.run(['pyftsubset',''+sys.argv[1]+'','--text-file=app/chars.txt','--flavor=woff2','--output-file=app/font.woff2','--layout-features=*'],check=True)
