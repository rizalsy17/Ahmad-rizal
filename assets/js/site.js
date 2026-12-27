/* Artech Dev · skrip bersama semua halaman */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const WA='6283155867906';            // 0831 5586 7906 (format internasional, tanpa +)
const waLink=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const idr=new Intl.NumberFormat('id-ID');
document.documentElement.classList.add('js');

/* ===== data layanan & harga (harga mulai dari, dalam rupiah) ===== */
const SERVICES=[
  {id:'web',name:'Website & company profile',desc:'Situs cepat dan rapi yang memperkenalkan bisnis Anda, membangun kepercayaan, dan mudah diperbarui oleh tim Anda.',plans:[
    {name:'Landing page',for:'Satu halaman untuk promosi produk atau layanan',price:1500000,f:['1 halaman responsif','Form kontak atau tombol WhatsApp','SEO dasar (agar mudah ditemukan)','Animasi halus']},
    {name:'Company profile',for:'Situs lengkap untuk bisnis Anda',price:3500000,hot:true,f:['Hingga 6 halaman','Panel admin untuk ubah konten','Struktur siap SEO','Bantuan domain dan hosting']},
    {name:'Website custom',for:'Fitur khusus atau integrasi layanan lain',price:null,f:['Booking, katalog, atau blog','Desain custom','Terhubung ke layanan lain','Sesuai lingkup proyek']}]},
  {id:'mobile',name:'Aplikasi mobile',desc:'Aplikasi Android dan iOS dari satu basis kode, terhubung ke sistem di belakangnya.',plans:[
    {name:'Starter app',for:'Aplikasi sederhana untuk menguji ide',price:8000000,f:['Hingga 5 layar','Android dan iOS','Terhubung ke sistem dasar','Panduan rilis ke toko aplikasi']},
    {name:'Standard app',for:'Aplikasi lengkap dengan akun dan data',price:15000000,hot:true,f:['Hingga 12 layar','Login dan akun pengguna','Sistem di belakangnya termasuk','Diuji sebelum rilis']},
    {name:'App custom',for:'Alur rumit atau integrasi khusus',price:null,f:['Pembayaran, peta, atau notifikasi','Desain tampilan custom','Dashboard admin','Sesuai lingkup proyek']}]},
  {id:'webapp',name:'Sistem & dashboard',desc:'Panel admin, sistem pemesanan, kasir, inventaris, dan alat kerja internal yang dipakai tim Anda tiap hari.',plans:[
    {name:'Sistem dasar',for:'Satu alat sederhana pengganti spreadsheet',price:5000000,f:['Login dan peran pengguna','Hingga 3 modul','Tabel data dan pencarian','Tampilan responsif']},
    {name:'Sistem standar',for:'Sistem lengkap untuk operasional harian',price:12000000,hot:true,f:['Hingga 8 modul','Laporan dan ekspor','Dashboard grafik','Pelatihan dan serah terima']},
    {name:'Sistem custom',for:'Sistem besar dengan aturan khusus',price:null,f:['Alur kerja kompleks','Terhubung ke aplikasi lain','Desain custom','Sesuai lingkup proyek']}]},
  {id:'api',name:'API & backend',desc:'Layanan data (API) dan database yang rapi dan tetap stabil saat pengguna dan fitur bertambah.',plans:[
    {name:'API dasar',for:'API kecil untuk aplikasi atau website',price:3000000,f:['Hingga 10 layanan data (endpoint)','Login dan keamanan akses','Desain database','Dokumentasi API']},
    {name:'Backend standar',for:'Backend kokoh untuk produk yang tumbuh',price:8000000,hot:true,f:['Hingga 30 layanan data','Peran dan izin pengguna','Antrean untuk tugas latar belakang','Pengujian dan peluncuran']},
    {name:'Backend custom',for:'Trafik tinggi atau sistem kompleks',price:null,f:['Arsitektur yang bisa membesar','Terhubung ke layanan pihak ketiga','Pemantauan dan perawatan','Sesuai lingkup proyek']}]},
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
    <article class="plan${p.hot?' hot':''}" style="--i:${k}">
      ${p.hot?'<span class="badge">PALING LARIS</span>':''}
      <h3>${p.name}</h3><p class="for">${p.for}</p>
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

/* ===== filter portofolio ===== */
const filters=$('#filters');
if(filters){
  filters.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    $$('button',filters).forEach(x=>x.setAttribute('aria-pressed',x===b));
    $$('.pcard').forEach(w=>w.classList.toggle('off',b.dataset.f!=='all'&&w.dataset.cat!==b.dataset.f));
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



