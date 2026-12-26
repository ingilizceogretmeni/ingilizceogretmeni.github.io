// Telefon sürümü: kayıtlar yalnızca bu telefonda (localStorage) durur, Claude ve hesap gerekmez.
{
window.YEREL=true;
const KEY='ing-kayit',COL=['ogrenilen','hatalar','testler','ayar','kartlar'],L={};
let D={};try{D=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
COL.forEach(c=>D[c]=D[c]||{});
const put=()=>localStorage.setItem(KEY,JSON.stringify(D)),copy=x=>JSON.parse(JSON.stringify(x));
const col=c=>({docs:Object.entries(D[c]||{}).map(([id,d])=>({id,data:()=>copy(d)}))}),say=c=>(L[c]||[]).forEach(f=>f(col(c)));
const db={collection:c=>({onSnapshot(f){(L[c]=L[c]||[]).push(f);setTimeout(()=>f(col(c)))}}),
 doc:p=>{const[c,id]=p.split('/');return{
  onSnapshot(f){setTimeout(()=>f({exists:!!D[c][id],data:()=>copy(D[c][id])}))},
  async set(d){const o=D[c][id];D[c][id]=copy(d);try{put()}catch(e){if(o)D[c][id]=o;else delete D[c][id];throw e}say(c)},
  async delete(){delete D[c][id];put();say(c)}}}};
const S=window.speechSynthesis,tts=S?{speak:(t,o)=>new Promise((ok,no)=>{S.cancel();const u=new SpeechSynthesisUtterance(t),v=S.getVoices().filter(x=>/^en/i.test(x.lang));u.lang='en-US';u.rate=o?.rate||.85;const w=v.find(x=>/US/i.test(x.lang))||v[0];if(w)u.voice=w;u.onend=ok;u.onerror=no;S.speak(u)})}:null;
window.claude={use:async n=>n==='db'?db:n==='tts'?tts:null};
navigator.storage?.persist?.().catch(()=>{});
navigator.serviceWorker?.register('sw.js').catch(()=>{});
let bip=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();bip=e;kur()});addEventListener('appinstalled',()=>{bip=null;kur()});
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent),INST=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const kur=()=>{const k=document.getElementById('kur');if(k)k.hidden=INST()};
addEventListener('DOMContentLoaded',()=>{
 const f=document.createElement('footer');f.className='w';f.style.paddingBottom='40px';
 f.innerHTML=`<div id="kur" class="box"><b>Telefonuna yükle</b><p id="kurs" style="margin:4px 0 10px">Kendi simgesiyle ana ekranında dursun, internetsiz de açılsın.</p><button class="go" id="kurb">Telefona yükle</button></div>
 <details class="box"><summary style="min-height:32px;cursor:pointer">Yedek</summary><p>Kayıtların yalnızca bu telefonda duruyor. Ara sıra yedeği kopyalayıp kendine gönder.</p><label for="yed">Yedek metni</label><textarea id="yed" rows="3" style="display:block;width:100%;margin:6px 0 10px;padding:10px;border-radius:6px;border:1px solid var(--lin);background:#2b0713;font-size:16px"></textarea><div class="row"><button id="yk">Yedeği kopyala</button><button id="yg">Yedekten geri yükle</button></div><p id="ym" role="status"></p></details>`;
 document.body.append(f);kur();const $=i=>document.getElementById(i);
 $('kurb').onclick=async()=>{if(bip){const e=bip;bip=null;e.prompt();return}$('kurs').textContent=IOS?'Safari’de Paylaş düğmesine (kareden çıkan yukarı ok) dokun, listeden “Ana Ekrana Ekle”yi seç.':'Chrome’da sağ üstteki üç noktaya dokun, “Uygulamayı yükle” ya da “Ana ekrana ekle”yi seç.'};
 $('yk').onclick=async()=>{const t=JSON.stringify({ingilizce:1,D});$('yed').value=t;try{await navigator.clipboard.writeText(t);$('ym').textContent='Yedek kopyalandı.'}catch{$('yed').select();$('ym').textContent='Kutudaki metni kopyala.'}};
 let sor=0;$('yg').onclick=()=>{let x;try{x=JSON.parse($('yed').value)}catch{}if(!x?.ingilizce||!x.D?.ogrenilen)return $('ym').textContent='Bu metin geçerli bir yedek değil.';
  if(!sor){sor=1;return $('ym').textContent='Şimdiki kayıtların silinip yedektekiler gelecek. Onaylıyorsan düğmeye bir kez daha bas.'}
  D=x.D;COL.forEach(c=>D[c]=D[c]||{});put();location.reload()};
});
}
