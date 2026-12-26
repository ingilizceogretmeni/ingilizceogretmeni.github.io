// Kayıt, puan, seviye, seri, rozet ve yarış. Hepsi telefondaki kayıttan hesaplanır, sunucu yoktur.
{
const {db,put,day}=ING,D=()=>ING.D(),$=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const LV=[[0,'Çaylak'],[250,'Çırak'],[1000,'Gezgin'],[2500,'Konuşkan'],[5000,'Usta'],[9000,'Tercüman'],[15000,'Efsane']];
const hedef=()=>D().ayar.genel?.hedef||15,G=()=>D().gunluk,bos=()=>({y:0,t:0,h:0,p:0,test:null});
const kay=(iso,n)=>{const d=new Date(iso+'T12:00');d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const pzt=iso=>kay(iso,-((new Date(iso+'T12:00').getDay()+6)%7));
// Eski kayıt varsa günlükleri bir kez ondan kur
if(!Object.keys(G()).length){for(const x of Object.values(D().ogrenilen)){const g=G()[x.tarih]=G()[x.tarih]||bos();g.y++;if(!x.yanlis)g.h++;g.p+=x.yanlis?10:15}
 for(const[k,t]of Object.entries(D().testler))if(t.bitti){const g=G()[k]=G()[k]||bos();g.test=t.puan;g.p+=t.puan*4}}
const seri=()=>{let k=day(),n=0;if(!G()[k])k=kay(k,-1);while(G()[k]){n++;k=kay(k,-1)}return n};
const enSeri=()=>{let m=0,n=0,o=null;for(const k of Object.keys(G()).sort()){n=o&&kay(o,1)===k?n+1:1;m=Math.max(m,n);o=k}return m};
const top=f=>Object.values(G()).reduce((a,g)=>a+(f(g)||0),0),puan=()=>top(g=>g.p);
const sev=p=>{let i=LV.findLastIndex?LV.findLastIndex(l=>p>=l[0]):LV.reduce((a,l,j)=>p>=l[0]?j:a,0);return{i,ad:LV[i][1],alt:LV[i][0],ust:LV[i+1]?.[0]}};
const hafta=(b,son)=>{let y=0,p=0;for(let i=0;i<7;i++){const k=kay(b,i),g=G()[k];if(g&&(!son||k<=son)){y+=g.y;p+=g.p}}return{y,p}};
const RZ=()=>{const w=Object.keys(D().ogrenilen).length,s=enSeri(),T=Object.values(D().testler).filter(t=>t.bitti);return[
 ['İlk adım','İlk fiilini öğren',w,1],['Günün galibi','Bir günde hedefini tamamla',Math.max(0,...Object.values(G()).map(g=>g.y)),hedef()],['Temiz iş','20 fiili hatasız çevir',top(g=>g.h),20],
 ['Üç gün üst üste','3 gün ara vermeden çalış',s,3],['Haftalık seri','7 gün ara vermeden çalış',s,7],['Demir irade','30 gün ara vermeden çalış',s,30],
 ['İlk sınav','Bir gün sonu testi bitir',T.length,1],['Tam puan','Testte hiç yanlış yapma',Math.max(0,...T.map(t=>t.puan===t.sorular.length?1:0)),1],['Hafıza ustası','50 tekrarı doğru yap',top(g=>g.t),50],
 ['Elli fiil','50 fiil öğren',w,50],['Yüz fiil','100 fiil öğren',w,100],['Yarı yol','500 fiil öğren',w,500],['Bin fiil','1000 fiil öğren',w,1000]].map(r=>({ad:r[0],ne:r[1],v:Math.min(r[2],r[3]),m:r[3],ok:r[2]>=r[3]}))};
let Q=[],busy=0;const toast=t=>{Q.push(t);if(busy)return;busy=1;const go=()=>{const x=Q.shift(),e=$('tst');if(!x){busy=0;e.className='';return}e.textContent=x;e.className='on';setTimeout(go,2600)};go()};
// Veri her kaydedildiğinde puanı işler
ING.kayit=(c,id,o,d)=>{
 if(c!=='ogrenilen'&&c!=='testler')return;
 const once=new Set(RZ.son||[]),l0=sev(puan()).i,k=day(),g=G()[k]||bos();let p=0,ne='';
 if(c==='ogrenilen'&&!o){g.y++;p=10;if(!d.yanlis){g.h++;p+=5}ne=d.yanlis?'':' Hatasız.';if(g.y===hedef()){p+=30;ne=' Günlük hedef tamam!'}}
 else if(c==='ogrenilen'){if(d.adim>0){g.t++;p=5}else p=1}
 else if(d.bitti&&!o?.bitti){g.test=d.puan;p=d.puan*4+(d.puan===d.sorular.length?20:0);ne=' Test bitti.'}
 if(!p)return;g.p+=p;G()[k]=g;setTimeout(()=>{put();toast('+'+p+' puan.'+ne);
  const l=sev(puan());if(l.i>l0)toast('Yeni seviye: '+l.ad);const r=RZ().filter(x=>x.ok).map(x=>x.ad);r.filter(x=>!once.has(x)).forEach(x=>toast('Yeni rozet: '+x));RZ.son=r;serit()})};
RZ.son=RZ().filter(x=>x.ok).map(x=>x.ad);
const serit=()=>{const e=$('pro'),p=D().profil.ben;if(!e)return;e.hidden=!p;if(!p)return;const x=puan(),l=sev(x);e.innerHTML=`<b class="av">${E(p.ad.slice(0,1).toLocaleUpperCase('tr'))}</b><span><b>${E(p.ad)}</b><br><span class="dim">${l.ad}, ${x} puan, ${seri()} gün seri</span></span>`};
// Skor kodu: ad, hafta, puan, fiil, seri
const kod=()=>{const h=hafta(pzt(day())),t=JSON.stringify([D().profil.ben?.ad||'Oyuncu',pzt(day()),h.p,h.y,seri()]);return btoa(String.fromCharCode(...new TextEncoder().encode(t))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const coz=s=>{try{const m=String(s).match(/skor-([\w-]+)/);const a=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
 if(typeof a[0]!=='string'||!/^\d{4}-\d\d-\d\d$/.test(a[1])||![2,3,4].every(i=>Number.isInteger(a[i])&&a[i]>=0&&a[i]<1e5))return null;return{ad:a[0].slice(0,20),h:a[1],p:a[2],y:a[3],s:a[4]}}catch{return null}};
const ekle=s=>{const x=coz(s);if(!x)return null;if(x.ad===D().profil.ben?.ad)return{ben:1};const id=x.ad.toLocaleLowerCase('tr');D().rakip[id]=x;put();return x};
const bar=(ad,v,m,c,son)=>`<div style="margin:10px 0"><div class="row" style="justify-content:space-between"><span>${ad}</span><b>${son}</b></div><div class="bar"><i style="width:${m?Math.min(100,v/m*100):0}%;background:${c}"></i></div></div>`;
window.ILERLEME=el=>{
 const x=puan(),l=sev(x),b=pzt(day()),bu=hafta(b),gun=Math.round((new Date(day()+'T12:00')-new Date(b+'T12:00'))/864e5),gec=hafta(kay(b,-7),kay(b,-7+gun)),bas=D().profil.ben?.tarih>b?D().profil.ben.tarih:b,temp=hedef()*(Math.round((new Date(day()+'T12:00')-new Date(bas+'T12:00'))/864e5)+1),R=RZ(),m=Math.max(bu.y,temp,gec.y,1);
 const lig=[{ad:(D().profil.ben?.ad||'Sen')+' (sen)',p:bu.p,y:bu.y,s:seri(),h:b,ben:1},...Object.entries(D().rakip).map(([id,r])=>({...r,id,p:r.h===b?r.p:0,y:r.h===b?r.y:0,eski:r.h!==b}))].sort((a,c)=>c.p-a.p);
 const fark=bu.y-temp,gunler=Array.from({length:7},(_,i)=>G()[kay(b,i)]?.y||0),gm=Math.max(hedef(),...gunler);
 el.innerHTML=`<div class="ing"><section class="box"><h2>${l.ad}</h2>${bar(x+' puan',x-l.alt,(l.ust||x+1)-l.alt,'var(--sub)',l.ust?`${LV[l.i+1][1]} için ${l.ust-x} puan`:'En üst seviye')}
 <div class="say"><div><b>${Object.keys(D().ogrenilen).length}</b>fiil</div><div><b>${seri()}</b>gün seri</div><div><b>${enSeri()}</b>en uzun seri</div></div></section>
 <section class="box"><h2>Bu haftanın yarışı</h2><p>${fark===0?'Tempo ile berabersin.':fark>0?`Tempo’nun ${fark} fiil önündesin.`:`Tempo ${-fark} fiil önde. Yakalayabilirsin.`}</p>
 ${bar('Sen',bu.y,m,'var(--sub)',bu.y+' fiil')}${bar('Tempo',temp,m,'var(--bad)',temp+' fiil')}${gec.y||hafta(kay(b,-7)).y?bar('Geçen haftaki sen',gec.y,m,'var(--ok)',gec.y+' fiil'):''}
 <p class="dim">Tempo sanal rakibin: her gün hedefini (${hedef()} fiil) eksiksiz yapar. Yarış pazartesi sıfırlanır.</p>
 <div class="gun">${gunler.map((v,i)=>`<div><span>${v||''}</span><i style="height:${Math.round(v/gm*70)+3}px;${v>=hedef()?'background:var(--sub)':''}"></i>${['Pt','Sa','Ça','Pe','Cu','Ct','Pz'][i]}</div>`).join('')}</div></section>
 <section class="box"><h2>Arkadaş ligi</h2><ol class="lig">${lig.map((r,i)=>`<li class="${r.ben?'ben':''}"><b>${i+1}</b><span>${E(r.ad)}${r.eski?'<br><span class="dim">bu haftaki skoru gelmedi</span>':''}</span><b>${r.p} puan</b>${r.ben?'':`<button data-sil="${E(r.id)}" aria-label="${E(r.ad)} listeden çıkar">Çıkar</button>`}</li>`).join('')}</ol>
 <button class="go" id="mey">Meydan oku</button><p class="dim">Skorun link olarak gider. Arkadaşın da uygulamasından sana kendi linkini yollasın, aşağıya yapıştır.</p>
 <label for="skr">Arkadaşının skor linki</label><textarea id="skr" rows="1"></textarea><button id="skb" style="margin-top:8px">Lige ekle</button><p id="skm" role="status"></p></section>
 <section class="box"><h2>Rozetler: ${R.filter(r=>r.ok).length} / ${R.length}</h2><div class="rz">${R.map(r=>`<div class="${r.ok?'ok':''}"><svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true"><path d="M15 28 9 46l9-4 6 5 6-5 9 4-6-18z" fill="${r.ok?'#a9dcff':'#6b2340'}"/><circle cx="24" cy="19" r="17" fill="${r.ok?'#ffe14d':'#6b2340'}"/><path d="m24 9 3 6.500 7 .8-5.200 4.800 1.400 7L24 24.600 17.800 28.100l1.400-7L14 16.300l7-.8z" fill="${r.ok?'#3b0a1b':'#8a3350'}"/></svg><b>${r.ad}</b><span class="dim">${r.ne}</span><span>${r.ok?'Kazandın':r.v+' / '+r.m}</span></div>`).join('')}</div></section></div>`;
 $('mey').onclick=async()=>{const url=location.origin+location.pathname+'#skor-'+kod(),text=`İngilizce liginde bu hafta ${bu.p} puan yaptım, ${bu.y} fiil öğrendim. Beni geçebilir misin?`;
  if(navigator.share)try{return await navigator.share({text,url})}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(text+' '+url);toast('Kopyalandı. Arkadaşına yapıştırıp gönder.')}catch{$('skr').value=url}};
 $('skb').onclick=()=>{const r=ekle($('skr').value);if(!r||r.ben)return $('skm').textContent=r?'Bu senin kendi linkin.':'Bu metinde geçerli bir skor linki yok.';ILERLEME(el);toast(r.ad+' lige eklendi.')};
 el.querySelectorAll('[data-sil]').forEach(q=>q.onclick=()=>{delete D().rakip[q.dataset.sil];put();ILERLEME(el)});
};
document.head.insertAdjacentHTML('beforeend',`<style>#kayit{display:none}.kaydol:not(.ilk) body>:not(#kayit):not(#tst){display:none!important}.kaydol:not(.ilk) #kayit{display:flex;flex-direction:column;justify-content:center;gap:14px;min-height:100vh;min-height:100dvh;max-width:460px;margin:auto;padding:24px 20px}
#kayit h1{font-size:44px}#kayit input,#skr{width:100%;min-height:50px;padding:10px 12px;border-radius:6px;border:1px solid var(--lin);background:#2b0713;font-size:17px}#kayit .go{min-height:52px;font-size:18px}.hd{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.hd button[aria-pressed=true]{background:var(--sub);color:#2b0713;border-color:var(--sub);font-weight:600}
#pro{display:flex;gap:10px;align-items:center;padding-bottom:10px;line-height:1.3}#pro[hidden]{display:none}.av{display:grid;place-items:center;flex:none;width:42px;height:42px;border-radius:50%;background:var(--sub);color:#2b0713;font-size:20px}
#tst{position:fixed;left:16px;right:16px;bottom:24px;max-width:420px;margin:auto;padding:14px 18px;border-radius:8px;background:var(--sub);color:#2b0713;font-weight:600;text-align:center;opacity:0;transform:translateY(20px);transition:.25s;pointer-events:none;z-index:9}#tst.on{opacity:1;transform:none}
.ing{display:grid;gap:12px;padding-bottom:20px}.ing .box{margin:0;padding:18px 16px}.ing h2{font-size:30px;margin-bottom:4px}.ing p{margin:6px 0}.bar{height:14px;background:#2b0713;border-radius:7px;overflow:hidden}.bar i{display:block;height:100%;border-radius:7px}
.say{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}.say b{display:block;font:700 38px/1 "Barlow Condensed",sans-serif;color:var(--sub)}
.gun{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;height:118px;text-align:center;font-size:14px;margin-top:12px}.gun i{display:block;background:var(--lin);border-radius:4px 4px 0 0}
.lig{list-style:none;padding:0;margin:8px 0 14px}.lig li{display:flex;gap:12px;align-items:center;min-height:48px;border-bottom:1px solid var(--lin);padding:6px 4px}.lig span{flex:1}.lig .ben{color:var(--sub)}.lig button{padding:4px 10px}
.rz{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:18px 12px;margin-top:12px}.rz>div{display:flex;flex-direction:column;align-items:center;text-align:center;line-height:1.35}.rz .ok>:last-child{color:var(--sub)}</style>`);
if(!D().profil.ben)document.documentElement.classList.add('kaydol');
addEventListener('DOMContentLoaded',()=>{
 let h=hedef();const k=document.createElement('section');k.id='kayit';
 k.innerHTML=`<h1>Kaydol</h1><p style="margin:0;font-size:18px">Adın ligde görünür. Şifre yok, profilin bu telefonda kalır.</p><form id="kf" style="display:grid;gap:14px"><div><label for="kad">Adın</label><input id="kad" maxlength="20" autocomplete="given-name" required></div><div>Günde kaç fiil?<div class="hd" style="margin-top:6px">${[5,10,15,20].map(n=>`<button type="button" data-n="${n}" aria-pressed="${n===h}">${n}</button>`).join('')}</div></div><button class="go">Kaydol ve başla</button></form>`;
 document.body.prepend(k);
 k.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{h=+b.dataset.n;k.querySelectorAll('[data-n]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 $('kf').addEventListener('submit',async e=>{e.preventDefault();e.stopPropagation();const ad=$('kad').value.trim();if(!ad)return;D().profil.ben={ad,tarih:day()};await db.doc('ayar/genel').set({hedef:h});document.documentElement.classList.remove('kaydol');serit();scrollTo(0,0);toast('Hoş geldin '+ad+'. İlk fiilin seni bekliyor.')});
 const t=document.createElement('div');t.id='tst';t.setAttribute('role','status');document.body.append(t);
 const p=document.createElement('div');p.id='pro';$('nav').before(p);serit();
 if(location.hash.startsWith('#skor-')){const r=ekle(location.hash);history.replaceState(null,'',location.pathname);if(r&&!r.ben)setTimeout(()=>toast(r.ad+' sana meydan okuyor: '+r.p+' puan'),800)}
});
}
