# 카드별 받는 화면(site/)과 시안 모음(preview.html)을 만든다: python3 tools/build.py
import re,json,os,base64
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
t=open('src/tpl.html',encoding='utf8').read()
font=base64.b64encode(open('src/pretendard-subset.woff2','rb').read()).decode(); M=json.load(open('src/motif.json'))
O='site'; os.makedirs(O,exist_ok=True)
open('preview.html','w',encoding='utf8').write(t.replace('__MOTIF__',open('src/motif.json').read()).replace('__FONT__',font))
def r(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:70]); return s.replace(a,b)
for id,k,slug in [('silk','bat','bok'),('nacre','peach','geongang'),('porcelain','carp','iruda')]:
    s=t
    u=f'https://card.ddukddakdaddy.com/{slug}'
    s=re.sub(r'<title>.*?</title>\n<meta name="claude:search"[^>]*>',lambda m:f'''<title>새해 카드가 도착했어요</title>
<meta name="robots" content="noindex">
<meta name="description" content="톡 눌러 열어 보세요">
<meta property="og:type" content="website"><meta property="og:url" content="{u}">
<meta property="og:title" content="새해 카드가 도착했어요"><meta property="og:description" content="톡 눌러 열어 보세요">
<meta property="og:image" content="https://card.ddukddakdaddy.com/{slug}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="theme-color" content="{dict(silk='#4b1534',nacre='#0c0a0a',porcelain='#f4f7f5')[id]}"><link rel="icon" href="data:,">''',s,flags=re.S)
    s=re.sub(r'<main>.*?</main>\n','',s,flags=re.S)
    s=r(s,'<dialog id="dlg" aria-label="카드"><div id="stage"></div></dialog>','<main id="stage"></main>')
    s=r(s,'main{max-width:1080px;margin:auto;padding-block:32px 56px}\n','')
    s=re.sub(r'dialog\{[^}]*\}\n','html,body{overflow:hidden;background:#0b0b0c}\n',s)
    s=r(s,'justify-content:space-between','justify-content:flex-end')
    s=re.sub(r'<button id="back".*?</button>','',s,count=1)
    s=r(s," $('back').onclick=close};","};"); s=r(s," if(!$('dlg').open)$('dlg').showModal();\n",'')
    a=s.index("$('row').innerHTML=C.map"); b=s.index("const ro=new ResizeObserver"); s=s[:a]+s[b:]
    s=r(s,"{paint();if(cur&&cur.size())","{if(cur&&cur.size())")
    a=s.index("const shut=()=>"); b=s.index("document.addEventListener('visibilitychange'"); s=s[:a]+s[b:]
    s=r(s,"ro.observe($('row'));\n",''); s=r(s,"{paint();route()}",f"open('{id}')")
    # 이 카드의 문양만 싣기
    a=s.index("{const b=M.bat;b[0].s"); b=s.index("const noise="); blk=s[a:b]
    ls=blk.split('\n'); pick={'bat':'{'+ls[0][1:]+'}','peach':'{'+ls[1].strip()+'}','carp':'{'+'\n'.join(ls[2:]).strip()}[k]
    s=s[:a]+pick+'\n'+s[b:]
    s=s.replace('__MOTIF__',json.dumps({k:M[k]},separators=(',',':'))).replace('__FONT__',font)
    open(f'{O}/{slug}.html','w',encoding='utf8').write(s); print(slug,len(s)//1024,'KB')
open(O+'/_redirects','w').write('/ /bok 302\n')
open(O+'/_headers','w').write('/*\n  X-Robots-Tag: noindex\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n')
open(O+'/404.html','w',encoding='utf8').write('<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>카드를 찾을 수 없어요</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#4b1534;color:#ffeccd;font:600 18px/1.6 sans-serif;text-align:center"><p>카드를 찾을 수 없어요.<br>받은 링크를 다시 확인해 주세요.</p>')
