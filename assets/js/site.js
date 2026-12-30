/* Artech Dev · skrip bersama semua halaman */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const WA='6283155867906';            // 0831 5586 7906 (format internasional, tanpa +)
const waLink=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const idr=new Intl.NumberFormat('id-ID');
document.documentElement.classList.add('js');

/* ===== data layanan & harga (harga mulai dari, dalam rupiah) ===== */
const SERVICES=[
  {id:'web',name:'Website & company profile',desc:'Situs cepat dan rapi yang memperkenalkan bisnis Anda, membangun kepercayaan, dan mudah diperbarui oleh tim Anda.',plans:[
    {name:'Landing page',for:'Satu halaman untuk promosi produk atau layanan',price:1500000,f:['1 halaman responsif','Form kontak atau tombol WhatsApp','SEO dasar (agar mudah ditemukan)','Animasi halus','Gratis revisi 2 bulan']},
    {name:'Company profile',for:'Situs lengkap untuk bisnis Anda',price:3500000,hot:true,f:['Hingga 6 halaman','Panel admin untuk ubah konten','Struktur siap SEO','Bantuan domain dan hosting','Gratis revisi 2 bulan']},
    {name:'Website custom',for:'Fitur khusus atau integrasi layanan lain',price:null,f:['Booking, katalog, atau blog','Desain custom','Terhubung ke layanan lain','Sesuai lingkup proyek','Gratis revisi 2 bulan']}]},
  {id:'mobile',name:'Aplikasi mobile',desc:'Aplikasi Android dan iOS dari satu basis kode, terhubung ke sistem di belakangnya.',plans:[
    {name:'Starter app',for:'Aplikasi sederhana untuk menguji ide',price:8000000,f:['Hingga 5 layar','Android dan iOS','Terhubung ke sistem dasar','Panduan rilis ke toko aplikasi','Gratis revisi 2 bulan']},
    {name:'Standard app',for:'Aplikasi lengkap dengan akun dan data',price:15000000,hot:true,f:['Hingga 12 layar','Login dan akun pengguna','Sistem di belakangnya termasuk','Diuji sebelum rilis','Gratis revisi 2 bulan']},
    {name:'App custom',for:'Alur rumit atau integrasi khusus',price:null,f:['Pembayaran, peta, atau notifikasi','Desain tampilan custom','Dashboard admin','Sesuai lingkup proyek','Gratis revisi 2 bulan']}]},
  {id:'webapp',name:'Sistem & dashboard',desc:'Panel admin, sistem pemesanan, kasir, inventaris, dan alat kerja internal yang dipakai tim Anda tiap hari.',plans:[
    {name:'Sistem dasar',for:'Satu alat sederhana pengganti spreadsheet',price:5000000,f:['Login dan peran pengguna','Hingga 3 modul','Tabel data dan pencarian','Tampilan responsif','Gratis revisi 2 bulan']},
    {name:'Sistem standar',for:'Sistem lengkap untuk operasional harian',price:12000000,hot:true,f:['Hingga 8 modul','Laporan dan ekspor','Dashboard grafik','Pelatihan dan serah terima','Gratis revisi 2 bulan']},
    {name:'Sistem custom',for:'Sistem besar dengan aturan khusus',price:null,f:['Alur kerja kompleks','Terhubung ke aplikasi lain','Desain custom','Sesuai lingkup proyek','Gratis revisi 2 bulan']}]},
  {id:'media',name:'Poster & video interaktif',desc:'Poster promosi, video motion graphic, dan konten interaktif supaya bisnis Anda lebih dilirik di media sosial dan WhatsApp.',plans:[
    {name:'Poster promosi',for:'Desain siap unggah untuk promo atau pengumuman',price:75000,f:['Desain sesuai warna brand','Ukuran feed dan status','File siap unggah','Teks ajakan yang jelas','Gratis 3x revisi']},
    {name:'Video motion graphic',for:'Video pendek yang menjelaskan produk atau layanan',price:350000,hot:true,f:['Alur cerita dan teks','Animasi bergerak','Musik latar','Versi feed atau status','Gratis 3x revisi']},
    {name:'Konten interaktif',for:'Undangan, katalog, atau presentasi yang bisa diklik',price:500000,f:['Halaman yang bisa dibuka dari tautan','Animasi dan tombol','Tombol WhatsApp','Sesuai lingkup proyek','Gratis 3x revisi']}]},
];

/* ===== header & menu ===== */
const topbar=$('.top');
if(topbar){const f=()=>topbar.classList.toggle('scrolled',scrollY>8);addEventListener('scroll',f,{passive:true});f();}
const burger=$('.burger'),menu=$('.menu');
if(burger&&menu){
  burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
  menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.classList.remove('open')});
}
$$('.yr').forEach(e=>e.textContent=new Date().getFullYear());

/* ===== reveal ===== */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>io.observe(el));

/* ===== ilustrasi gaya poster ===== */
const ART=(()=>{
  const L='#3B3D33',S='#9DB398',T='#D2704E',B='#E8D9BF',W='#FFFDF8';
  const star=(x,y,r,c)=>`<path d="M${x} ${y-r}q${r*.2} ${r*.8} ${r} ${r}q-${r*.8} ${r*.2}-${r} ${r}q-${r*.2}-${r*.8}-${r}-${r}q${r*.8}-${r*.2} ${r}-${r}z" fill="${c}"/>`;
  const leaf=(x,y,c,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0C-13-10-13-30 0-42 13-30 13-10 0 0z" fill="${c}"/><path d="M0 0v-32" stroke="${L}" stroke-width="1" opacity=".45"/></g>`;
  const bubble=(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M0 6q0-6 6-6h24q6 0 6 6v14q0 6-6 6H14l-9 8 2-8q-7 0-7-6z" fill="${c}" stroke="${L}" stroke-width="2"/><circle cx="12" cy="13" r="2" fill="${L}"/><circle cx="24" cy="13" r="2" fill="${L}"/><path d="M13 18q5 4 10 0" stroke="${L}" stroke-width="1.6" fill="none"/></g>`;
  const cup=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M0 0h26v12a13 13 0 01-26 0z" fill="${W}" stroke="${L}" stroke-width="2"/><path d="M26 4c10-2 9 13-2 11" fill="none" stroke="${L}" stroke-width="2"/><ellipse cx="13" cy="1" rx="11" ry="3" fill="#8a5a35"/><path d="M9-7c-4-5 3-7 0-12M18-7c-4-5 3-7 0-12" stroke="${B}" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`;
  const box=(x,y,w,h,f,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${L}" stroke-width="2"/>`;
  const bar=(x,y,h,c)=>`<rect x="${x}" y="${y-h}" width="9" height="${h}" rx="2" fill="${c}"/>`;
  const line=(x,y,w,c=B)=>`<rect x="${x}" y="${y}" width="${w}" height="5" rx="2.5" fill="${c}"/>`;
  const wrap=body=>`<svg viewBox="0 0 240 170"><path d="M34 120C8 82 44 22 98 34c34 8 50-20 90 0s48 76 18 104-68 4-106 16-48-2-66-34z" fill="${B}" opacity=".5"/><ellipse cx="120" cy="152" rx="98" ry="8" fill="${B}"/>${body}</svg>`;
  return {
   hero:`<svg viewBox="0 0 480 400"><path d="M62 280C14 190 84 44 204 72c74 18 112-46 194 4s98 178 34 244-150 8-236 40S96 344 62 280z" fill="${B}" opacity=".6"/><ellipse cx="240" cy="356" rx="212" ry="14" fill="${B}"/>
    ${leaf(66,346,S,-28)}${leaf(78,346,S,2)}${leaf(92,348,S,30)}${leaf(420,348,T,40)}${leaf(404,348,S,12)}
    ${box(84,82,296,208,B,16)}${box(98,96,268,180,W,6)}<circle cx="112" cy="110" r="4.5" fill="${T}"/><circle cx="126" cy="110" r="4.5" fill="#E3AE4F"/><circle cx="140" cy="110" r="4.5" fill="${S}"/>
    <path d="M98 122h268" stroke="${B}" stroke-width="2"/><rect x="108" y="132" width="58" height="134" rx="8" fill="${B}" opacity=".55"/><rect x="115" y="142" width="44" height="14" rx="5" fill="${S}"/>${line(122,168,32,W)}${line(122,186,32,W)}${line(122,204,32,W)}${line(122,222,32,W)}
    ${box(176,132,106,72,W,8)}${line(186,140,34)}${bar(188,196,18,T)}${bar(206,196,30,B)}${bar(224,196,22,S)}${bar(242,196,40,T)}${bar(260,196,48,S)}<path d="M190 172l20-12 18 8 36-24m-12-2l12 2-3 12" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    ${box(290,132,68,72,W,8)}<circle cx="324" cy="166" r="22" fill="${S}"/><path d="M324 166v-22a22 22 0 0121 29z" fill="${T}"/>
    ${box(176,212,56,52,W,8)}<circle cx="204" cy="232" r="11" fill="${S}"/><path d="M199 234q5 4 10 0" stroke="${L}" stroke-width="1.6" fill="none"/>${line(190,250,28)}${box(240,212,56,52,W,8)}<circle cx="268" cy="232" r="11" fill="${T}"/><path d="M263 234q5 4 10 0" stroke="${L}" stroke-width="1.6" fill="none"/>${line(254,250,28)}
    <path d="M62 290h340l-12 30q-4 12-18 12H92q-14 0-18-12z" fill="${W}" stroke="${L}" stroke-width="2.5"/>${line(196,296,74)}
    <g transform="rotate(9 388 268)">${box(346,180,84,166,B,18)}${box(354,190,68,146,W,10)}<rect x="374" y="194" width="28" height="7" rx="3.5" fill="${L}"/><g transform="translate(364 232) scale(1.3)">${bubble(0,0,B)}</g>${line(366,296,44,S)}${line(372,308,32)}</g>
    <g transform="translate(36 296) scale(1.7)">${cup(0,0)}</g>
    ${star(56,110,17,S)}${star(36,160,9,T)}${star(424,92,13,T)}${star(452,140,8,S)}${star(190,48,10,T)}</svg>`,
   web:wrap(leaf(36,146,S,-24)+leaf(46,146,S,14)+box(56,36,132,92,B,9)+box(64,44,116,76,W,3)+`<circle cx="71" cy="51" r="2.4" fill="${T}"/><circle cx="79" cy="51" r="2.4" fill="#E3AE4F"/><circle cx="87" cy="51" r="2.4" fill="${S}"/>`+line(72,62,44,S)+line(72,73,34)+line(72,82,40)+`<rect x="72" y="94" width="28" height="11" rx="5.5" fill="${T}"/><rect x="124" y="60" width="48" height="48" rx="6" fill="${S}" opacity=".45"/><circle cx="160" cy="72" r="6" fill="${T}"/><path d="M124 104l16-22 12 14 8-8 12 16z" fill="${S}"/>`+`<path d="M44 128h156l-6 14q-2 5-8 5H58q-6 0-8-5z" fill="${W}" stroke="${L}" stroke-width="2"/>`+line(105,132,34)+cup(196,126)+star(30,58,11,S)+star(208,40,8,T)),
   mobile:wrap(leaf(196,148,T,42)+leaf(186,148,S,8)+`<g transform="rotate(-8 90 90)">`+box(58,22,66,128,B,14)+box(64,32,54,108,W,8)+line(72,40,28,S)+box(72,52,38,28,'#EEF2E9',6)+box(72,86,38,16,W,5)+box(72,108,38,16,W,5)+`<circle cx="80" cy="66" r="7" fill="${T}"/>`+line(90,61,16)+line(90,70,12)+`</g><g transform="rotate(9 156 96)">`+box(126,34,62,120,L,14)+box(131,42,52,104,W,9)+`</g>`+bubble(139,76,B)+bubble(28,42,S)+star(206,56,10,T)+star(42,112,7,S)),
   webapp:wrap(leaf(40,148,S,-18)+box(46,28,150,100,B,9)+box(54,36,134,84,W,4)+`<rect x="54" y="36" width="30" height="84" fill="${S}" opacity=".5"/>`+line(60,46,18,W)+line(60,58,18,W)+line(60,70,18,W)+box(92,44,54,40,W,4)+bar(99,78,14,T)+bar(112,78,22,B)+bar(125,78,29,S)+`<circle cx="168" cy="63" r="15" fill="${S}"/><path d="M168 63V48a15 15 0 0114 20z" fill="${T}"/>`+box(92,92,88,20,W,4)+line(100,100,50)+`<rect x="158" y="98" width="16" height="9" rx="4" fill="${T}"/><path d="M110 128h22l4 16h-30z" fill="${W}" stroke="${L}" stroke-width="2"/>`+box(92,144,58,6,W,3)+`<g transform="translate(202 112)"><circle r="17" fill="none" stroke="${T}" stroke-width="7" stroke-dasharray="7 6.35"/><circle r="13" fill="${T}"/><circle r="5" fill="${W}"/></g>`+star(32,50,10,T)+star(214,48,8,S)),
   media:wrap(leaf(38,148,S,-22)+leaf(212,148,T,30)+`<g transform="rotate(-7 80 88)">`+box(42,28,76,112,W,8)+`<rect x="50" y="36" width="60" height="50" rx="5" fill="${S}" opacity=".55"/><circle cx="94" cy="50" r="8" fill="${T}"/><path d="M50 86l20-26 14 16 9-9 17 19z" fill="${S}"/>`+line(52,94,54,L)+line(58,105,42)+`<rect x="62" y="118" width="36" height="12" rx="6" fill="${T}"/></g>`+box(110,56,100,70,B,10)+box(117,63,86,56,W,5)+`<circle cx="160" cy="91" r="17" fill="${T}" stroke="${L}" stroke-width="2"/><path d="M155 82l15 9-15 9z" fill="${W}"/>`+line(122,134,76)+`<rect x="122" y="134" width="44" height="5" rx="2.5" fill="${T}"/><circle cx="166" cy="136.5" r="5" fill="${T}" stroke="${L}" stroke-width="1.5"/>`+star(30,46,10,T)+star(200,38,11,S)+star(128,36,6,T)),
   start:wrap(leaf(48,148,S,-20)+leaf(194,148,T,24)+`<g transform="rotate(32 120 82)"><path d="M120 22c24 20 30 56 18 92h-36c-12-36-6-72 18-92z" fill="${W}" stroke="${L}" stroke-width="2"/><circle cx="120" cy="64" r="13" fill="${S}" stroke="${L}" stroke-width="2"/><path d="M102 88l-20 22 4 18 20-16zM138 88l20 22-4 18-20-16z" fill="${T}" stroke="${L}" stroke-width="2" stroke-linejoin="round"/><path d="M108 116h24l-4 10h-16z" fill="${B}" stroke="${L}" stroke-width="2"/><path d="M110 130q10 34 20 0-10 10-20 0z" fill="#E3AE4F"/></g>`+star(52,48,11,S)+star(196,54,9,T)+star(76,112,6,T)),
   custom:wrap(leaf(40,148,S,-22)+leaf(204,148,S,20)+`<g stroke="${L}" stroke-width="2" stroke-linejoin="round"><path d="M62 52h28c-6-18 24-18 18 0h24v30c18-6 18 24 0 18v34H98c6-18-24-18-18 0H62v-30c18 6 18-24 0-18z" fill="${S}"/><g transform="rotate(14 164 92)"><path d="M154 42h22v82l-11 18-11-18z" fill="#E3AE4F"/><path d="M154 42h22v-6q0-8-11-8t-11 8z" fill="${T}"/><path d="M154 124h22" fill="none"/></g></g>`+star(46,40,9,T)+star(202,44,11,S)+star(142,34,6,T))
  };
})();
document.querySelectorAll('[data-art]').forEach(e=>e.innerHTML=ART[e.dataset.art]);

/* ===== tabel harga ===== */
const tabs=$('#tabs'),plans=$('#plans');
function pick(i,k){
  const sv=$('#svc'),pk=$('#pkg');
  if(sv&&pk){sv.value=i;fillPkg(i,k);$('#kontak').scrollIntoView({behavior:'smooth'});setTimeout(()=>$('#nama')&&$('#nama').focus({preventScroll:true}),600)}
  else{location.href='services.html#harga'}
}
function showService(i){
  const s=SERVICES[i];
  $$('button',tabs).forEach((b,k)=>b.setAttribute('aria-selected',k===i));
  $('#sdesc').textContent=s.desc;
  plans.innerHTML=s.plans.map((p,k)=>`
    <article class="plan poster${p.hot?' hot':''}" style="--i:${k}">
      <span class="rbow" aria-hidden="true"></span><span class="pbrand">Artech Dev</span>
      ${p.hot?`<span class="badge">${s.id==='media'?'REKOMENDASI':'PALING LARIS'}</span>`:''}
      <h3>${p.name}</h3><p class="for">${p.for}</p>
      <span class="part" aria-hidden="true">${ART[['start',s.id,'custom'][k]]}</span>
      <p class="price"><small>${p.price?'Mulai dari':'Harga'}</small><b>${p.price?'Rp '+idr.format(p.price):'Cek harga dulu'}</b></p>
      <ul class="ft">${p.f.map(x=>`<li>${x}</li>`).join('')}</ul>
      <button class="btn ${p.hot?'gold':'navy'}" data-pick="${i},${k}">${p.price?'Pilih paket ini':'Ceritakan kebutuhan Anda'}</button>
    </article>`).join('');
}
if(tabs&&plans){
  tabs.innerHTML=SERVICES.map((s,i)=>`<button role="tab" aria-selected="${i===0}" data-i="${i}">${s.name}</button>`).join('');
  tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)showService(+b.dataset.i)});
  plans.addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(!b)return;const [i,k]=b.dataset.pick.split(',').map(Number);pick(i,k)});
  const h=location.hash.replace('#','');const start=SERVICES.findIndex(s=>s.id===h);
  showService(start>=0?start:0);
}

/* ===== formulir konsultasi -> WhatsApp ===== */
const sv=$('#svc'),pk=$('#pkg');
function fillPkg(i,sel=0){pk.innerHTML=SERVICES[i].plans.map((p,k)=>`<option value="${k}">${p.name}</option>`).join('');pk.value=sel}
if(sv&&pk){
  sv.innerHTML=SERVICES.map((s,i)=>`<option value="${i}">${s.name}</option>`).join('');
  fillPkg(0,1);
  sv.addEventListener('change',()=>fillPkg(+sv.value,0));
  $('#form').addEventListener('submit',e=>{
    e.preventDefault();
    const st=$('#status'),nama=$('#nama').value.trim();
    if(!nama){st.textContent='Mohon isi nama Anda dulu.';$('#nama').focus();return}
    const s=SERVICES[+sv.value],p=s.plans[+pk.value],msg=$('#pesan').value.trim();
    const t=`Halo, saya ${nama}. Saya ingin konsultasi soal ${s.name} (${p.name}).\n\n${msg||'Saya ingin diskusi soal proyek saya.'}`;
    open(waLink(t),'_blank','noopener');
    st.textContent='Membuka WhatsApp dengan pesan Anda…';
  });
}

/* ===== detail / lightbox ===== */
const dlg=$('#dlg');
if(dlg){
  const body=$('.dd',dlg);
  document.addEventListener('click',e=>{
    const t=e.target.closest('[data-open],[data-zoom]');
    if(!t)return;
    const d=t.dataset;
    if(d.open!==undefined){
      body.className='dd has-info';
      body.innerHTML=`<div class="stage"><img src="${d.img}" alt="${d.title}"></div>
        <div class="info"><span class="eyebrow">${d.chip}</span><h3 style="font-size:1.6rem">${d.title}</h3><p>${d.desc}</p>
        <p style="font-size:.86rem">${d.tag}. Proyek privat, kode tidak dipublikasikan.</p>
        <a class="btn gold" href="${d.wa}" target="_blank" rel="noopener">Mau yang seperti ini? Chat kami</a></div>`;
    }else{
      body.className='dd';
      body.innerHTML=`<div class="stage"><img src="${d.zoom}" alt="${d.title||''}"></div>`;
    }
    dlg.showModal();
  });
  document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('pcard')){e.preventDefault();e.target.click()}});
  dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('.dx'))dlg.close()});
}

/* ===== kemiringan 3D halus pada kartu portofolio ===== */
if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  $$('.pcard').forEach(c=>{
    c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`translateY(-6px) perspective(900px) rotateX(${(-y*3).toFixed(2)}deg) rotateY(${(x*4).toFixed(2)}deg)`});
    c.addEventListener('pointerleave',()=>{c.style.transform=''});
  });
}



