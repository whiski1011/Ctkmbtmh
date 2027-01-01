import re,base64,os,json,hashlib,zipfile
from PIL import Image,ImageDraw,ImageFont
S='src/';O='out/ctkm/';os.makedirs(O,exist_ok=True)
rd=lambda f:open(S+f,encoding='utf-8').read();b6=lambda f,m:f'data:{m};base64,'+base64.b64encode(open(S+f,'rb').read()).decode()
css=re.sub(r'url\(([\w-]+\.woff2)\)',lambda m:'url('+b6(m[1],'font/woff2')+')',rd('style.css'))
js=rd('data.js')+rd('ton.js')+rd('calc.js')+rd('hinh.js')+rd('app.js')
pwa='<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-180.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="CTKM Guide">'
h=rd('index.html').replace('<!--PWA-->',pwa).replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')
h=re.sub(r'<meta name="claude:search"[^>]*>\n','',h)
h=h.replace('<script src="data.js"></script><script src="ton.js"></script><script src="calc.js"></script><script src="hinh.js"></script><script src="app.js"></script>','<script>'+js+"\nif('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})</script>")
open(O+'index.html','w',encoding='utf-8').write(h)
im=Image.new('RGB',(512,512),'#8b0012');d=ImageDraw.Draw(im)
P=[(140,86),(372,86),(372,112),(426,140),(426,372),(372,400),(372,426),(140,426),(140,400),(86,372),(86,140),(140,112)];d.line(P+P[:2],fill='#ebcb9f',width=9,joint='curve')
d.ellipse((168,168,226,226),outline='#ebcb9f',width=20);d.ellipse((286,286,344,344),outline='#ebcb9f',width=20);d.line((334,172,178,340),fill='#ebcb9f',width=22)
for n in(180,192,512):im.resize((n,n),Image.LANCZOS).save(O+f'icon-{n}.png')
json.dump(dict(name='BTMH CTKM Guide',short_name='CTKM Guide',lang='vi',start_url='./',scope='./',display='standalone',background_color='#fdfaf3',theme_color='#4a0008',icons=[dict(src='icon-192.png',sizes='192x192',type='image/png'),dict(src='icon-512.png',sizes='512x512',type='image/png',purpose='any maskable')]),open(O+'manifest.webmanifest','w'),ensure_ascii=False)
import shutil
for f in('zxing.js','zxing.wasm'):shutil.copy(S+f,O+f)
v=hashlib.sha256(h.encode()).hexdigest()[:10]
open(O+'sw.js','w').write("const C='ctkm-%s',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];\nself.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));\nself.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ctkm-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));\nself.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;if(/zxing\\.(js|wasm)$/.test(r.url)){e.respondWith(caches.open('zx-3.1.9').then(c=>c.match(r).then(x=>x||fetch(r).then(y=>{if(y.ok)c.put(r,y.clone());return y}))));return}const hit=()=>caches.open(C).then(c=>r.mode==='navigate'?c.match('./'):c.match(r));e.respondWith(r.mode==='navigate'?fetch(r,{cache:'no-cache'}).then(x=>x.ok?x:hit()).catch(hit):hit().then(x=>x||fetch(r)))});\n"%v)
with zipfile.ZipFile('out/BTMH_CTKM_Guide_GitHub.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in sorted(os.listdir(O)):z.write(O+f,f)
