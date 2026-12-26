"""Önce derle.py, sonra bu: sayfa.html + içerik -> bir üst klasör (yayındaki uygulama)."""
import os,shutil,json,hashlib,glob
os.chdir(os.path.dirname(os.path.abspath(__file__)));O=os.path.abspath('..')
s=open('sayfa.html').read()
a=s.index('<link href="https://fonts.googleapis');b=s.index('>',a)+1
F=[('Barlow',400,'barlow',''),('Barlow',500,'barlow',''),('Barlow',600,'barlow',''),('Barlow Condensed',700,'barlow-semi-condensed','')]
css='';files=[]
for fam,w,n,_ in F:
    for sub,rng in(('latin-ext','U+0100-02FF,U+1E00-1E9F,U+20A0-20C0'),('latin','U+0000-00FF,U+2000-206F,U+20AC')):
        fn=f'{n}-{sub}-{w}-normal.woff2';files.append(fn)
        css+=f"@font-face{{font-family:'{fam}';font-weight:{w};font-display:swap;src:url({fn}) format('woff2');unicode-range:{rng}}}"
head=f'''<meta name="robots" content="noindex"><meta name="theme-color" content="#3b0a1b"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-180.png"><meta name="apple-mobile-web-app-title" content="İngilizce"><style>{css}</style><script src="yerel.js"></script><script src="oyun.js"></script>'''
s=s[:a]+head+s[b:]
open(O+'/index.html','w').write(s)
for f in('yerel.js','oyun.js','kelimeler.json','kartlar.json','hikaye.json'):shutil.copy(f,O)
json.dump({"name":"İngilizce öğretmeni","short_name":"İngilizce","description":"Fiil kartları, cümle çevirisi ve gün sonu testi.","lang":"tr","id":"./","start_url":"./","scope":"./","display":"standalone","background_color":"#3b0a1b","theme_color":"#3b0a1b","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-maskable-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},open(O+'/manifest.webmanifest','w'),ensure_ascii=False,indent=1)
H=["./","index.html","yerel.js","oyun.js","kelimeler.json","kartlar.json","hikaye.json","manifest.webmanifest","icon-192.png","icon-512.png","icon-180.png"]+files
v=hashlib.sha1(b''.join(open(O+'/'+f,'rb').read() for f in H[1:])).hexdigest()[:10]
open(O+'/sw.js','w').write('''// İnternetsiz açılış: önce ağdan en yenisi, 3 saniyede gelmezse telefondaki kopya.
const V='ingilizce-%s',F=%s;
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ingilizce-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 const hit=()=>caches.open(V).then(c=>c.match(r,{ignoreSearch:true}));
 if(/\\.(woff2|png)$/.test(u.pathname))return e.respondWith(hit().then(x=>x||fetch(r)));
 e.respondWith((async()=>{const net=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put(r,y)))}return x});net.catch(()=>{});
  try{return await Promise.race([net,new Promise((_,n)=>setTimeout(()=>n(Error('yavaş')),3000))])}catch{return await hit()||(r.mode==='navigate'&&await caches.open(V).then(c=>c.match('index.html')))||net}})())});
'''%(v,json.dumps(H)))
print('sürüm',v)
