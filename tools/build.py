# 배포할 폴더(site/)를 만든다: python3 tools/build.py
import os,re,json,hashlib,shutil
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
R=lambda f:open('app/'+f,encoding='utf8').read()
H='https://card.ddukddakdaddy.com'
shutil.rmtree('site/a',ignore_errors=True);os.makedirs('site/a')
def put(name,b):
    if isinstance(b,str): b=b.encode()
    n,e=name.rsplit('.',1);p=f'a/{n}.{hashlib.sha256(b).hexdigest()[:10]}.{e}';open('site/'+p,'wb').write(b);return '/'+p
SET=dict(silk=['bat','fu','plum'],paper=['mum','bamboo','chilbo'],gold=['nabi','peony2','pair'],silver=['butterfly','phoenix','turtle'],cake=['pome','grape','lotus'],wood=['crane','deer','pine2'],nacre=['peach','pine','su'],porcelain=['carp','dragon','plum2'],sew=['peony','vine','phoenix2'],clay=['goblin','dragon2','phoenix3'],kite=['sheep','tiger','rooster'])
SLUG=dict(silk=('bok','새해','#4b1534'),paper=('gamsa','감사','#3a1a0a'),gold=('sarang','사랑','#ecb0b3'),silver=('gyeolhon','결혼 축하','#c3d8d0'),cake=('agi','아기 축하','#eabf56'),wood=('saengsin','생신 축하','#8a5029'),nacre=('geongang','건강을 바라는','#0c0a0a'),porcelain=('iruda','응원','#edf0ee'),sew=('gaeop','개업 축하','#17324a'),clay=('isa','이사 축하','#232a3a'),kite=('seol','설날','#5c9cc4'))
M=json.load(open('src/motif.json'))
F=dict(m={i:put(f'm-{i}.js','(window.MOTIF=window.MOTIF||{}).'+i+'='+json.dumps({k:M[k] for k in ks},separators=(',',':'))) for i,ks in SET.items()},
       b={i:put(f'b-{i}.jpg',open(f'app/band/{i}.jpg','rb').read()) if os.path.exists(f'app/band/{i}.jpg') else '' for i in SET})
ui,al=[put(f'font-{n}.woff2',open(f'app/font-{n}.woff2','rb').read()) for n in('ui','all')]
css=put('app.css',R('style.css').replace('__UI__',ui).replace('__ALL__',al))
js=put('app.js','{\nconst M={},F='+json.dumps(F)+';\n'+R('engine.js')+R('sound.js')+R('materials.js')+R('materials2.js')+R('materials3.js')+R('app.js')+'}\n')
def page(slug,title,desc,img,col,extra=''):
    return f'''<!DOCTYPE html>
<html lang="ko" class="{'boot' if slug else ''}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title><meta name="description" content="{desc}">
{'<meta name="robots" content="noindex">' if slug else f'<link rel="canonical" href="{H}/">'}
<meta property="og:type" content="website"><meta property="og:site_name" content="복을 보내요"><meta property="og:url" content="{H}/{slug}">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<meta property="og:image" content="{H}/{img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="{col}"><link rel="icon" href="/icon-192.png"><link rel="apple-touch-icon" href="/icon-192.png"><link rel="manifest" href="/manifest.webmanifest">
<link rel="preload" href="{ui}" as="font" type="font/woff2" crossorigin>{extra}
<link rel="stylesheet" href="{css}"></head><body>
{R('body.html')}<script src="{js}"></script></body></html>
'''
W=lambda f,s:open('site/'+f,'w',encoding='utf8').write(s)
# 익명 이용 통계는 첫 화면에만 넣는다. 카드를 받은 분이 여는 화면에는 넣지 않는다
home=page('','복을 보내요','마음에 맞는 우리 전통문양 카드를 골라 이름을 담아 보내세요','home.jpg','#a3172c','\n<script src="https://stats.ddukddakdaddy.com/t.js" data-app="bok" defer></script>').replace('href="https://ddukddakdaddy.com"','href="https://ddukddakdaddy.com/?from=app-bok"')
W('index.html',home)
# 번호 없는 주소는 처음 보낸 링크용, -1~3은 문양마다 미리보기가 다른 링크
for i,(s,t,c) in SLUG.items():
  for n in ('','-1','-2','-3'): W(s+n+'.html',page(s+n,t+' 카드가 도착했어요','톡 눌러 열어 보세요',f'p/{s}{n or "-1"}.jpg',c,f'\n<link rel="preload" href="{F["m"][i]}" as="script">'))
W('manifest.webmanifest',json.dumps(dict(id='/',name='복을 보내요',short_name='복을 보내요',description='마음에 맞는 우리 전통문양 카드',lang='ko',start_url='/',scope='/',display='standalone',background_color='#a3172c',theme_color='#a3172c',icons=[dict(src='/icon-192.png',sizes='192x192',type='image/png'),dict(src='/icon-512.png',sizes='512x512',type='image/png'),dict(src='/icon-512.png',sizes='512x512',type='image/png',purpose='maskable')]),ensure_ascii=False))
ver=hashlib.sha256((js+css+home).encode()).hexdigest()[:10];core=['/',css,js,ui,'/icon-192.png',*F['b'].values()]
W('sw.js',f'''/* 화면은 네트워크 먼저, 이름에 지문이 있는 파일(/a/)은 저장본 먼저 */
const V='bok-{ver}',CORE={json.dumps(core)},ALL={json.dumps(core+list(F['m'].values()))};
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(async ks=>{{const c=await caches.open(V);for(const k of ks)if(k!==V&&k.startsWith('bok-')){{const o=await caches.open(k);for(const r of await o.keys()){{const p=new URL(r.url).pathname;if(ALL.includes(p)&&!await c.match(r))await c.put(r,await o.match(r))}}await caches.delete(k)}}await clients.claim()}})));
addEventListener('fetch',e=>{{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 if(u.pathname.startsWith('/a/'))e.respondWith(caches.match(r).then(h=>h||fetch(r).then(s=>{{if(s.ok){{const c=s.clone();e.waitUntil(caches.open(V).then(q=>q.put(r,c)))}}return s}})));
 else if(r.mode==='navigate')e.respondWith(fetch(r).then(s=>{{if(s.ok&&!s.redirected){{const c=s.clone();e.waitUntil(caches.open(V).then(q=>q.put(u.pathname,c)))}}return s}}).catch(async()=>await caches.match(u.pathname)||await caches.match('/')))}});
''')
doc=lambda t,b:f'<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{t}</title><link rel="icon" href="/icon-192.png"><link rel="stylesheet" href="{css}"><style>html,body{{height:auto;overflow:auto}}main{{max-width:620px;margin:auto;padding:28px 20px 56px}}h1{{margin-bottom:16px}}h2{{font-size:18px;margin:28px 0 6px}}p{{margin:0 0 10px}}a{{color:inherit}}</style></head><body><main>{b}</main></body></html>'
W('privacy.html',doc('개인정보 처리방침 | 복을 보내요','''<h1>개인정보 처리방침</h1>
<p>‘복을 보내요’는 회원가입이 없고, 이름이나 연락처 같은 개인정보를 수집하거나 서버에 저장하지 않습니다.</p>
<h2>이름과 문구</h2><p>카드에 적은 받는 분, 보내는 분, 인사말은 카드 링크의 # 뒤에만 담깁니다. 이 부분은 서버로 전송되지 않습니다. 다만 링크를 가진 사람은 카드를 열어 볼 수 있으니, 주소나 전화번호 같은 정보는 적지 마세요.</p>
<h2>휴대폰에 남는 것</h2><p>보내는 분 이름과 화면 밝기, 소리 설정이 이용자의 기기에만 저장됩니다. 아래 이용 통계에 쓰는 무작위 번호도 기기에 남습니다. 브라우저의 사이트 데이터를 지우면 함께 지워집니다.</p>
<h2>익명 이용 통계</h2><p>카드를 만드는 첫 화면을 연 날마다 한 번 익명 이용 통계를 보냅니다. 보내는 정보는 이 기기에서 무작위로 만든 번호, 앱 이름, 홈 화면에 설치해 실행했는지 여부, 뚝딱대디 스토어를 거쳐 들어왔는지와 유입 경로뿐입니다. 카드에 적은 이름과 인사말은 보내지 않고 IP 주소도 저장하지 않아, 이 정보로 개인을 알아볼 수 없습니다. 받은 카드를 여는 화면에서는 통계를 보내지 않습니다. 이용자 수와 재방문을 파악해 앱을 개선하는 데만 쓰며 Cloudflare, Inc.(D1)에 저장합니다.</p>
<h2>접속 기록</h2><p>이 사이트는 Cloudflare를 통해 제공됩니다. Cloudflare는 서비스 제공과 보안을 위해 IP 주소 같은 접속 정보를 처리할 수 있습니다. 광고 도구는 쓰지 않습니다.</p>
<h2>문의</h2><p><a href="https://ddukddakdaddy.com">뚝딱대디</a>에서 문의할 수 있습니다.</p><p><a href="/">복을 보내요로 돌아가기</a></p>'''))
W('404.html',doc('카드를 찾을 수 없어요','<h1>카드를 찾을 수 없어요</h1><p>받은 링크를 다시 확인해 주세요.</p><p><a href="/">복을 보내요 열기</a></p>'))
W('_headers',"""/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: no-referrer
  Content-Security-Policy: default-src 'self'; script-src 'self' https://stats.ddukddakdaddy.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self' https://stats.ddukddakdaddy.com; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
/a/*
  Cache-Control: public, max-age=31536000, immutable
"""+''.join(f"/{p}\n  Cache-Control: public, max-age=0, must-revalidate, no-transform\n" for p in ['','privacy',*[v[0]+n for v in SLUG.values() for n in ('','-1','-2','-3')]]))  # no-transform: 다른 통계 코드가 끼어들지 못하게
if os.path.exists('site/_redirects'): os.remove('site/_redirects')
print('js',os.path.getsize('site'+js)//1024,'css',os.path.getsize('site'+css)//1024,'ui',os.path.getsize('site'+ui)//1024,'all',os.path.getsize('site'+al)//1024,{k:os.path.getsize('site'+v)//1024 for k,v in F['m'].items()})
