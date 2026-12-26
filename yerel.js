// Telefon sürümü: kayıtlar yalnızca bu telefonda (localStorage) durur, Claude ve hesap gerekmez.
{
window.YEREL=true;
const KEY='ing-kayit',COL=['ogrenilen','hatalar','testler','ayar','kartlar','gunluk','profil','rakip'],L={};
let D={};try{D=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
COL.forEach(c=>D[c]=D[c]||{});
const put=()=>localStorage.setItem(KEY,JSON.stringify(D)),copy=x=>JSON.parse(JSON.stringify(x));
const col=c=>({docs:Object.entries(D[c]||{}).map(([id,d])=>({id,data:()=>copy(d)}))}),say=c=>(L[c]||[]).forEach(f=>f(col(c)));
const db={collection:c=>({onSnapshot(f){(L[c]=L[c]||[]).push(f);setTimeout(()=>f(col(c)))}}),
 doc:p=>{const[c,id]=p.split('/');return{
  onSnapshot(f){const g=()=>f({exists:!!D[c][id],data:()=>copy(D[c][id])});(L[c]=L[c]||[]).push(g);setTimeout(g)},
  async set(d){const o=D[c][id];D[c][id]=copy(d);window.ING?.kayit?.(c,id,o,d);try{put()}catch(e){if(o)D[c][id]=o;else delete D[c][id];throw e}say(c)},
  async delete(){delete D[c][id];put();say(c)}}}};
window.ING={db,put,D:()=>D,day(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}};
const S=window.speechSynthesis,tts=S?{speak:(t,o)=>new Promise((ok,no)=>{S.cancel();const u=new SpeechSynthesisUtterance(t),v=S.getVoices().filter(x=>/^en/i.test(x.lang));u.lang='en-US';u.rate=o?.rate||.85;const w=v.find(x=>/US/i.test(x.lang))||v[0];if(w)u.voice=w;u.onend=ok;u.onerror=no;S.speak(u)})}:null;
window.claude={use:async n=>n==='db'?db:n==='tts'?tts:null};
navigator.storage?.persist?.().catch(()=>{});
navigator.serviceWorker?.register('sw.js').catch(()=>{});
let bip=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();bip=e;kur()});addEventListener('appinstalled',()=>{bip=null;kur()});
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent),INST=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
let gec=0;try{gec=localStorage.getItem('ing-yuklemeden')}catch{}
const R=document.documentElement,INAPP=/Instagram|FBAN|FBAV|Line\/|; wv\)/.test(navigator.userAgent);
const STEP=()=>INAPP?['Sağ üstteki menüye (üç nokta) dokun.',`"${IOS?'Safari':'Chrome'}'da aç" ya da "Tarayıcıda aç"ı seç.`,'Açılan sayfada yeniden "Telefona yükle"ye bas.']:IOS?['Sayfa Safari’de açık olsun.','Paylaş düğmesine dokun (kareden çıkan yukarı ok).','Listeyi kaydır, "Ana Ekrana Ekle"ye, sonra "Ekle"ye bas.','Uygulamayı ana ekrandaki EN simgesinden aç.']:['Chrome’un sağ üstündeki üç noktaya dokun.','"Uygulamayı yükle" ya da "Ana ekrana ekle"ye bas.','Uygulamayı ana ekrandaki EN simgesinden aç.'];
const kur=()=>{const k=document.getElementById('kur');if(k)k.hidden=INST()};
const yukle=async kutu=>{for(let i=0;!bip&&!IOS&&!INAPP&&i<10;i++)await new Promise(r=>setTimeout(r,200));
 if(bip){const e=bip;bip=null;e.prompt();const c=await e.userChoice.catch(()=>null);if(c?.outcome==='accepted'){kutu.innerHTML='<p>Yükleniyor. Birazdan ana ekranında EN simgesi çıkacak, uygulamayı oradan aç.</p>';return}}
 kutu.innerHTML='<ol style="margin:0;padding-left:22px">'+STEP().map(x=>`<li style="margin:8px 0">${x}</li>`).join('')+'</ol>'};
if(!INST()&&!gec)R.classList.add('ilk');
document.head.insertAdjacentHTML('beforeend','<style>#ilk{display:none}.ilk body>:not(#ilk){display:none!important}.ilk #ilk{display:flex;flex-direction:column;justify-content:center;gap:16px;min-height:100vh;min-height:100dvh;max-width:460px;margin:auto;padding:24px 20px}#ilk img{width:112px;height:112px;border-radius:26px;border:1px solid var(--lin)}#ilk h1{font-size:44px}#ilk p{margin:0;font-size:18px}#ilk button{width:100%;min-height:52px;font-size:18px}</style>');
addEventListener('DOMContentLoaded',()=>{
 const f=document.createElement('footer');f.className='w';f.style.paddingBottom='40px';
 f.innerHTML=`<div id="kur" class="box"><b>Telefonuna yükle</b><div id="kurs" style="margin:4px 0 10px">Kendi simgesiyle ana ekranında dursun, internetsiz de açılsın.</div><button class="go" id="kurb">Telefona yükle</button></div>
 <details class="box"><summary style="min-height:32px;cursor:pointer">Yedek</summary><p>Kayıtların yalnızca bu telefonda duruyor. Ara sıra yedeği kopyalayıp kendine gönder.</p><label for="yed">Yedek metni</label><textarea id="yed" rows="3" style="display:block;width:100%;margin:6px 0 10px;padding:10px;border-radius:6px;border:1px solid var(--lin);background:#2b0713;font-size:16px"></textarea><div class="row"><button id="yk">Yedeği kopyala</button><button id="yg">Yedekten geri yükle</button></div><p id="ym" role="status"></p></details>`;
 const k=document.createElement('section');k.id='ilk';
 k.innerHTML='<img src="icon-192.png" alt=""><h1>İngilizce öğretmeni</h1><p>Her gün 15 fiil, üçer cümle çeviri ve gün sonu testi. İnternetsiz çalışır, kayıtların telefonunda kalır.</p><div id="ilks" role="status"></div><button class="go" id="ilky">Telefona yükle</button><button id="ilkg">Yüklemeden başla</button>';
 document.body.prepend(k);k.querySelector('#ilky').onclick=()=>yukle(k.querySelector('#ilks'));
 k.querySelector('#ilkg').onclick=()=>{try{localStorage.setItem('ing-yuklemeden','1')}catch{}R.classList.remove('ilk');scrollTo(0,0)};
 document.body.append(f);kur();const $=i=>document.getElementById(i);
 $('kurb').onclick=()=>yukle($('kurs'));
 $('yk').onclick=async()=>{const t=JSON.stringify({ingilizce:1,D});$('yed').value=t;try{await navigator.clipboard.writeText(t);$('ym').textContent='Yedek kopyalandı.'}catch{$('yed').select();$('ym').textContent='Kutudaki metni kopyala.'}};
 let sor=0;$('yg').onclick=()=>{let x;try{x=JSON.parse($('yed').value)}catch{}if(!x?.ingilizce||!x.D?.ogrenilen)return $('ym').textContent='Bu metin geçerli bir yedek değil.';
  if(!sor){sor=1;return $('ym').textContent='Şimdiki kayıtların silinip yedektekiler gelecek. Onaylıyorsan düğmeye bir kez daha bas.'}
  D=x.D;COL.forEach(c=>D[c]=D[c]||{});put();location.reload()};
});
}
