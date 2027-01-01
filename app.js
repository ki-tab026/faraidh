// Kepala dan kaki web Faraidh, dipakai di semua halaman
(function(){
 const halaman=document.body.dataset.halaman||'index';

 const menu=[
  ['index','Beranda','index.html'],
  ['muqaddimah','Muqaddimah','muqaddimah.html'],
  ['bab1','Bab 1','bab1.html'],
  ['bab2','Bab 2','bab2.html'],
  ['bab3','Bab 3','bab3.html'],
  ['bab4','Bab 4','bab4.html'],
  ['bab5','Bab 5','bab5.html'],
  ['bab6','Bab 6','bab6.html'],
  ['bab7','Bab 7','bab7.html'],
  ['bab8','Bab 8','bab8.html'],
  ['bab9','Bab 9','bab9.html'],
  ['bab10','Bab 10','bab10.html'],
  ['bab11','Bab 11','bab11.html'],
  ['bab12','Bab 12','bab12.html'],
  ['bab13','Bab 13','bab13.html'],
  ['bab14','Bab 14','bab14.html'],
  ['kalkulator','Kalkulator','kalkulator.html'],
  ['latihan','Latihan','latihan.html']
 ];

 const manifes=document.createElement('link');
 manifes.rel='manifest';
 manifes.href='manifest.json';
 document.head.appendChild(manifes);

 const warna=document.createElement('meta');
 warna.name='theme-color';
 warna.content='#14532d';
 document.head.appendChild(warna);

 const ikon=document.createElement('link');
 ikon.rel='icon';
 ikon.type='image/png';
 ikon.href='logo.png';
 document.head.appendChild(ikon);

 const gaya=document.createElement('style');
 gaya.textContent=`
 .kepala-web{background:linear-gradient(135deg,#052e16,#14532d 60%,#166534);color:#fff;box-shadow:0 10px 24px rgba(0,0,0,.25)}
 .kepala-atas{max-width:64rem;margin:0 auto;padding:14px 16px 10px;display:flex;align-items:center;gap:12px}
 .logo-faraidh{display:inline-flex;align-items:center;gap:9px;color:#fff;font-weight:900;font-size:22px;letter-spacing:.12em;white-space:nowrap}
 .logo-faraidh img{width:42px;height:42px;border-radius:999px;object-fit:cover;border:2px solid #fbbf24}
 .tombol-kalkulator{display:inline-flex;align-items:center;gap:7px;background:#f59e0b;color:#14532d;font-weight:800;font-size:14px;padding:8px 16px;border-radius:999px;margin-right:auto;box-shadow:0 6px 14px rgba(0,0,0,.25);white-space:nowrap}
 .tombol-kalkulator.aktif{background:#fff;color:#14532d}
 .arab-kepala{font-size:28px;font-weight:700;color:#fde68a;white-space:nowrap}
 .menu-web{max-width:64rem;margin:0 auto;padding:0 12px 14px;display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}
 .menu-web::-webkit-scrollbar{display:none}
 .menu-web a{flex:none;color:#fff;font-weight:700;font-size:14px;padding:8px 16px;border-radius:999px;background:rgba(255,255,255,.14)}
 .menu-web a.aktif{background:#f59e0b;color:#14532d}
 .kaki-web{text-align:center;padding:26px 16px 34px;color:#64748b;font-size:14px}
 .kaki-web .arab{font-size:24px;color:#15803d;font-weight:700}
 @media(max-width:640px){.arab-kepala{display:none}}
 `;
 document.head.appendChild(gaya);

 const kepala=document.getElementById('kepala-web');
 if(kepala){
  kepala.innerHTML=`
  <header class="kepala-web">
   <div class="kepala-atas">
    <a class="logo-faraidh" href="index.html"><img src="logo.png" alt="Logo Faraidh"> FARAIDH</a>
    <a class="tombol-kalkulator${halaman==='kalkulator'?' aktif':''}" href="kalkulator.html"><i class="fa-solid fa-calculator"></i> Kalkulator</a>
    <span class="arab arab-kepala">الْفَرَائِضُ</span>
   </div>
   <nav class="menu-web">
    ${menu.map(m=>`<a href="${m[2]}" class="${halaman===m[0]?'aktif':''}">${m[1]}</a>`).join('')}
   </nav>
  </header>`;
  const aktif=kepala.querySelector('.menu-web a.aktif');
  if(aktif)aktif.scrollIntoView({inline:'center',block:'nearest'});
 }

 const kaki=document.getElementById('kaki-web');
 if(kaki){
  kaki.innerHTML=`
  <footer class="kaki-web">
   <img src="logo.png" alt="Logo Faraidh" style="width:84px;height:84px;border-radius:999px;object-fit:cover;border:3px solid #fbbf24;margin:0 auto 10px;display:block">
   <p class="arab">متممة التحفة السنية في أحوال الورثة الأربعينية</p>
   <p class="mt-1">Mutammimatut Tuhfatis Saniyyah fi Ahwalil Waratsatil Arba'iniyyah</p>
   <p>Karangan Syaikh Ali Zainal Abidin bin al-Husaini asy-Syabrawi asy-Syafi'i al-Azhari</p>
  </footer>`;
 }
})();

if('serviceWorker' in navigator){
 navigator.serviceWorker.register('sw.js');
}
