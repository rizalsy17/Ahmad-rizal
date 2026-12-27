/* Showcase: aplikasi dummy. Semua data contoh, tidak ada server. */
(()=>{
const root=document.getElementById('sc');
if(!root)return;
const stage=root.querySelector('#scStage'),info=root.querySelector('#scInfo'),nav=root.querySelector('#scNav');
const rp=n=>'Rp '+n.toLocaleString('id-ID');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let el,state,draw;
const toast=t=>{el.querySelector('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;el.append(d);setTimeout(()=>d.remove(),2600)};
const side=(name,items)=>`<aside class="side"><b>${name}</b>${items.map(([k,l])=>`<button data-a="page" data-v="${k}" aria-current="${state.page===k}">${l}</button>`).join('')}</aside>`;
const stat=(l,v)=>`<div class="stat"><small>${l}</small><b>${v}</b></div>`;

const APPS={
pos:{name:'Kasir (POS)',color:'#CB603C',url:'kasir.contoh.id',desc:'Kasir untuk mencatat transaksi penjualan, lengkap dengan keranjang dan riwayat.',try:['Klik produk','Atur jumlah','Bayar','Lihat riwayat'],
  init:()=>({page:'sell',cart:{},sales:[{no:'INV-001',total:58000,qty:3}],q:''}),
  menu:[['Kopi Susu',18000,'☕'],['Teh Melati',10000,'🍵'],['Roti Bakar',16000,'🍞'],['Nasi Goreng',25000,'🍛'],['Es Jeruk',9000,'🍊'],['Donat',8000,'🍩'],['Mie Ayam',17000,'🍜'],['Jus Alpukat',15000,'🥑']],
  view(s){const m=this.menu,ids=Object.keys(s.cart),total=ids.reduce((a,i)=>a+m[i][1]*s.cart[i],0);
    const main=s.page==='sell'?`<div class="cols"><div class="tiles">${m.map((p,i)=>`<button class="tile" data-a="add" data-v="${i}"><div class="pic">${p[2]}</div>${p[0]}<span>${rp(p[1])}</span></button>`).join('')}</div>
      <div class="box"><h4>Keranjang</h4>${ids.length?ids.map(i=>`<div class="line"><div>${m[i][0]}<br><small>${rp(m[i][1]*s.cart[i])}</small></div><div><button class="b o s" data-a="dec" data-v="${i}" aria-label="Kurangi">−</button> ${s.cart[i]} <button class="b o s" data-a="add" data-v="${i}" aria-label="Tambah">+</button></div></div>`).join(''):'<p style="color:var(--muted);padding:1rem 0">Belum ada produk.</p>'}
      <div class="total"><span>Total</span><span>${rp(total)}</span></div><button class="b" style="width:100%" data-a="pay" ${total?'':'disabled'}>Bayar</button></div></div>`
    :`<div class="stats">${stat('Transaksi',s.sales.length)}${stat('Omzet hari ini',rp(s.sales.reduce((a,x)=>a+x.total,0)))}</div><div class="box tbl"><table><tr><th>No</th><th>Item</th><th>Total</th><th>Status</th></tr>${s.sales.map(x=>`<tr><td>${x.no}</td><td>${x.qty}</td><td>${rp(x.total)}</td><td><span class="badge2">Lunas</span></td></tr>`).join('')}</table></div>`;
    return `<div class="app">${side('Toko Sinar',[['sell','Kasir'],['hist','Riwayat']])}<div class="main">${main}</div></div>`},
  act(s,a,v){if(a==='add')s.cart[v]=(s.cart[v]||0)+1;
    if(a==='dec'&&--s.cart[v]<1)delete s.cart[v];
    if(a==='pay'){const ids=Object.keys(s.cart),total=ids.reduce((t,i)=>t+this.menu[i][1]*s.cart[i],0);const no='INV-00'+(s.sales.length+1);s.sales.unshift({no,total,qty:ids.reduce((t,i)=>t+s.cart[i],0)});s.cart={};return no+' lunas '+rp(total)}}},

inv:{name:'Inventaris',color:'#56704F',url:'stok.contoh.id',desc:'Pantau stok barang, barang masuk dan keluar, serta peringatan stok menipis.',try:['Tambah atau kurangi stok','Cari barang','Tambah barang','Cek riwayat'],
  init:()=>({page:'stok',q:'',log:[['Semen 40kg','+20'],['Cat Tembok 5L','−3']],items:[['Semen 40kg',64,62000],['Cat Tembok 5L',7,135000],['Paku 5cm (kg)',42,18000],['Pipa PVC 3in',3,74000],['Keramik 40x40',0,58000],['Kuas 4in',25,14000]]}),
  rows(s){return s.items.map((x,i)=>[x,i]).filter(([x])=>x[0].toLowerCase().includes(s.q.toLowerCase())).map(([x,i])=>`<tr><td><b>${esc(x[0])}</b></td><td>${x[1]}</td><td>${rp(x[2])}</td><td><span class="badge2 ${x[1]===0?'bad':x[1]<10?'warn':''}">${x[1]===0?'Habis':x[1]<10?'Menipis':'Aman'}</span></td><td><button class="b o s" data-a="mv" data-v="${i}:-1" aria-label="Keluar">−</button> <button class="b o s" data-a="mv" data-v="${i}:1" aria-label="Masuk">+</button></td></tr>`).join('')||'<tr><td colspan="5">Tidak ada barang.</td></tr>'},
  view(s){const main=s.page==='stok'?`<div class="stats">${stat('Jenis barang',s.items.length)}${stat('Nilai stok',rp(s.items.reduce((a,x)=>a+x[1]*x[2],0)))}${stat('Perlu restok',s.items.filter(x=>x[1]<10).length)}</div>
      <div class="row"><input class="in" style="max-width:16rem" placeholder="Cari barang…" data-in="q" value="${esc(s.q)}" aria-label="Cari barang"><form data-f="new" style="display:flex;gap:.4rem"><input class="in" name="n" placeholder="Nama barang baru" required maxlength="30" aria-label="Nama barang baru"><button class="b">Tambah</button></form></div>
      <div class="box tbl"><table><thead><tr><th>Barang</th><th>Stok</th><th>Harga</th><th>Status</th><th>Aksi</th></tr></thead><tbody id="rows">${this.rows(s)}</tbody></table></div>`
    :`<h4>Riwayat keluar masuk</h4><div class="box">${s.log.map(([n,q])=>`<div class="line"><span>${esc(n)}</span><b>${q}</b></div>`).join('')}</div>`;
    return `<div class="app">${side('Jaya Bangunan',[['stok','Stok barang'],['log','Riwayat']])}<div class="main">${main}</div></div>`},
  act(s,a,v){if(a==='mv'){const [i,d]=v.split(':').map(Number),x=s.items[i];if(x[1]+d<0)return 'Stok sudah habis';x[1]+=d;s.log.unshift([x[0],d>0?'+1':'−1'])}
    if(a==='new'){s.items.push([v.n.trim(),0,10000]);return 'Barang ditambahkan'}},
  input(s){el.querySelector('#rows').innerHTML=this.rows(s)}},

book:{name:'Web Booking',color:'#B07A1E',url:'menginap.contoh.id',desc:'Tamu memilih penginapan, mengisi tanggal, melihat total, lalu konfirmasi.',try:['Pilih kamar','Ubah jumlah malam','Kirim pesanan'],
  init:()=>({sel:1,night:2,name:'',done:null}),
  rooms:[['Tenda Pinus',450000,'⛺'],['Kabin Kayu',850000,'🏡'],['Rumah Pohon',1200000,'🌳'],['Dome Bintang',950000,'🌌']],
  view(s){const r=this.rooms[s.sel];return `<div class="app full" style="--c:#8F5F10;--soft:#F8EBD0"><div class="main"><div class="row"><h4>Teduh · Pilih tempat menginap</h4><span class="badge2">Tersedia</span></div>
    <div class="cols"><div class="tiles">${this.rooms.map((x,i)=>`<button class="tile" data-a="sel" data-v="${i}" aria-pressed="${i===s.sel}"><div class="pic">${x[2]}</div>${x[0]}<span>${rp(x[1])}/malam</span></button>`).join('')}</div>
    <div class="box">${s.done?`<h4>Pesanan terkirim ✓</h4><p style="margin:.6rem 0 1rem">Atas nama <b>${esc(s.done.name)}</b><br>${s.done.room}, ${s.done.night} malam<br>Total <b>${rp(s.done.total)}</b></p><button class="b o" data-a="again">Pesan lagi</button>`
    :`<h4>${r[0]}</h4><div class="line"><span>Jumlah malam</span><div><button class="b o s" data-a="n" data-v="-1" aria-label="Kurangi malam">−</button> ${s.night} <button class="b o s" data-a="n" data-v="1" aria-label="Tambah malam">+</button></div></div>
    <form data-f="order" style="display:grid;gap:.6rem;margin-top:.8rem"><label class="f">Nama pemesan<input class="in" name="name" required maxlength="30" placeholder="Nama Anda"></label><div class="total"><span>Total</span><span>${rp(r[1]*s.night)}</span></div><button class="b">Konfirmasi pesanan</button></form>`}</div></div></div></div>`},
  act(s,a,v){if(a==='sel'){s.sel=+v;s.done=null}if(a==='n')s.night=Math.min(14,Math.max(1,s.night+ +v));
    if(a==='order'){const r=this.rooms[s.sel];s.done={name:v.name,room:r[0],night:s.night,total:r[1]*s.night}}if(a==='again')s.done=null}},

desa:{name:'Sistem Desa',color:'#3F7A52',url:'desa.contoh.id',desc:'Data warga dan layanan surat: warga mengajukan, petugas memproses.',try:['Ajukan surat','Setujui sebagai petugas','Lihat ringkasan'],
  init:()=>({page:'home',list:[['Sari Wulandari','Surat Domisili','Selesai'],['Budi Santoso','Surat Usaha','Diproses']]}),
  view(s){const wait=s.list.filter(x=>x[2]==='Diproses').length;const main=s.page==='home'?`<h4>Desa Sukamaju</h4><div class="stats">${stat('Penduduk','3.812')}${stat('Kepala keluarga','1.104')}${stat('Surat menunggu',wait)}</div>
    <form class="box" data-f="req" style="display:grid;gap:.6rem"><h4>Ajukan surat</h4><label class="f">Nama warga<input class="in" name="n" required maxlength="30"></label><label class="f">Jenis surat<select class="in" name="j"><option>Surat Domisili</option><option>Surat Usaha</option><option>Surat Pengantar</option></select></label><button class="b">Kirim pengajuan</button></form>`
    :`<h4>Antrean surat (petugas)</h4><div class="box tbl"><table><tr><th>Warga</th><th>Surat</th><th>Status</th><th></th></tr>${s.list.map((x,i)=>`<tr><td>${esc(x[0])}</td><td>${x[1]}</td><td><span class="badge2 ${x[2]==='Selesai'?'':'warn'}">${x[2]}</span></td><td>${x[2]==='Selesai'?'':`<button class="b s" data-a="ok" data-v="${i}">Setujui</button>`}</td></tr>`).join('')}</table></div>`;
    return `<div class="app" style="--c:#3F7A52;--soft:#E3F0E4">${side('Desa Sukamaju',[['home','Layanan warga'],['adm','Petugas']])}<div class="main">${main}</div></div>`},
  act(s,a,v){if(a==='req'){s.list.unshift([v.n,v.j,'Diproses']);return 'Pengajuan terkirim, cek menu Petugas'}if(a==='ok'){s.list[v][2]='Selesai';return 'Surat disetujui'}}},

sent:{name:'Analisis Sentimen',color:'#7A5C8E',url:'sentimen.contoh.id',desc:'Umpan balik mahasiswa dikelompokkan jadi positif, netral, atau negatif.',try:['Tulis umpan balik','Lihat grafik berubah'],
  init:()=>({list:[['Penjelasan dosen jelas dan mudah dipahami','pos'],['Materinya bagus, contohnya menarik','pos'],['Tugas terlalu banyak dan membingungkan','neg'],['Kelas dimulai sesuai jadwal','net'],['Sangat sabar menjawab pertanyaan','pos']]}),
  view(s){const n=k=>s.list.filter(x=>x[1]===k).length,p=Math.round(n('pos')/s.list.length*100),m=Math.round(n('neg')/s.list.length*100);const L={pos:['Positif',''],net:['Netral','warn'],neg:['Negatif','bad']};
    return `<div class="app full" style="--c:#6D4F82;--soft:#F0E8F4"><div class="main"><h4>Performa Dosen · Semester Ganjil</h4><div class="cols"><div style="display:grid;gap:.7rem;align-content:start"><form class="box" data-f="fb" style="display:grid;gap:.6rem"><label class="f">Umpan balik baru<input class="in" name="t" required maxlength="120" placeholder="Contoh: dosennya ramah dan jelas"></label><button class="b">Analisis</button></form>
    <div class="box">${s.list.map(([t,k])=>`<div class="line"><span>${esc(t)}</span><span class="badge2 ${L[k][1]}">${L[k][0]}</span></div>`).join('')}</div></div>
    <div class="box"><div class="donut" style="background:conic-gradient(#6D9A62 0 ${p}%,#D9694A ${p}% ${p+m}%,#E3C27A ${p+m}% 100%)"><b>${p}%</b></div>${['pos','net','neg'].map(k=>`<div style="margin-top:.7rem"><div class="row"><span>${L[k][0]}</span><b>${n(k)}</b></div><div class="meter"><i style="width:${n(k)/s.list.length*100}%"></i></div></div>`).join('')}</div></div></div></div>`},
  act(s,a,v){if(a==='fb'){const t=v.t.toLowerCase();let good=(t.match(/bagus|jelas|baik|ramah|sabar|mudah|menarik|seru|suka|membantu/g)||[]).length,bad=(t.match(/buruk|bingung|membingungkan|lambat|telat|sulit|bosan|membosankan|kurang|terlalu/g)||[]).length;if(/(tidak|kurang|gak|nggak) (bagus|jelas|baik|ramah|sabar|mudah|menarik|suka|membantu)/.test(t)){bad+=2;good=0}const k=good>bad?'pos':bad>good?'neg':'net';s.list.unshift([v.t,k]);return 'Hasil: '+{pos:'positif',net:'netral',neg:'negatif'}[k]}}},

comp:{name:'Company Profile',color:'#56704F',url:'perusahaan.contoh.id',desc:'Website profil perusahaan: beranda, layanan, dan formulir kontak.',try:['Pindah menu','Kirim pesan'],
  init:()=>({page:'home'}),
  view(s){const b={home:`<div class="hero2"><div><h4>Mitra pengadaan yang tepat waktu</h4><p style="color:var(--muted);margin-bottom:1rem">Kami memasok peralatan kantor dan perlengkapan umum untuk bisnis Anda.</p><button class="b" data-a="page" data-v="kontak">Minta penawaran</button></div><div class="art"></div></div><div class="cards3">${[['850+','Proyek selesai'],['12','Tahun pengalaman'],['40+','Mitra pemasok']].map(x=>stat(x[1],x[0])).join('')}</div>`,
    layanan:`<div class="cards3">${[['🖨️','Alat kantor','Printer, kertas, dan perlengkapan harian.'],['🔧','Peralatan teknik','Perkakas dan suku cadang.'],['🚚','Pengiriman','Antar tepat jadwal ke lokasi.']].map(x=>`<div class="box"><div style="font-size:2rem">${x[0]}</div><h4>${x[1]}</h4><p style="color:var(--muted)">${x[2]}</p></div>`).join('')}</div>`,
    kontak:`<form class="box" data-f="msg" style="display:grid;gap:.6rem;margin:1.3rem;max-width:28rem"><h4>Hubungi kami</h4><label class="f">Nama<input class="in" name="n" required></label><label class="f">Pesan<textarea class="in" name="m" rows="3" required></textarea></label><button class="b">Kirim</button></form>`}[s.page];
    return `<div class="app full web"><div><nav><b style="color:var(--c)">PT Contoh Mulia</b><div>${[['home','Beranda'],['layanan','Layanan'],['kontak','Kontak']].map(([k,l])=>`<button data-a="page" data-v="${k}" aria-current="${s.page===k}">${l}</button>`).join('')}</div></nav>${b}</div></div>`},
  act(s,a,v){if(a==='msg'){s.page='home';return 'Pesan '+v.n+' terkirim (contoh)'}}},

mob:{name:'Aplikasi Kampus',color:'#A8482A',url:'',phone:true,desc:'Aplikasi mobile untuk ujian dan fasilitas kampus.',try:['Kerjakan kuis','Pinjam ruang','Lihat nilai'],
  init:()=>({page:'ujian',q:-1,ans:null,score:0,last:null,room:[['Lab Komputer 2',false],['Ruang Diskusi A',false],['Aula Utama',true]]}),
  quiz:[['Perintah SQL untuk mengambil data adalah…',['SELECT','PUSH','FETCHALL'],0],['HTML dipakai untuk…',['Mengelola server','Menyusun halaman web','Mengompres gambar'],1],['Struktur data yang bersifat LIFO adalah…',['Queue','Stack','Tree'],1]],
  view(s){let body;
    if(s.q>=0){const [t,o,c]=this.quiz[s.q];body=`<small style="font-weight:800;color:var(--c)">Soal ${s.q+1} dari ${this.quiz.length}</small><div class="meter"><i style="width:${(s.q+1)/this.quiz.length*100}%"></i></div><b style="font-size:1.05rem">${t}</b>${o.map((x,i)=>`<button class="opt ${s.ans===null?'':i===c?'ok':i===s.ans?'no':''}" data-a="ans" data-v="${i}">${x}</button>`).join('')}${s.ans===null?'':'<button class="b" data-a="next">Lanjut</button>'}`}
    else if(s.page==='ujian')body=`${s.last===null?'':`<div class="stat"><small>Nilai terakhir</small><b>${s.last}</b></div>`}<div class="item"><div><b>Kuis Basis Data</b><small>3 soal · hari ini</small></div><button class="b s" data-a="start">Mulai</button></div><div class="item"><div><b>Algoritma</b><small>Rabu, 10.30 · Ruang A-101</small></div><span class="badge2 warn">Terjadwal</span></div><div class="item"><div><b>Jaringan</b><small>Jumat, 13.00 · Lab 2</small></div><span class="badge2 warn">Terjadwal</span></div>`;
    else if(s.page==='ruang')body=s.room.map(([n,u],i)=>`<div class="item"><div><b>${n}</b><small>${u?'Sedang dipakai':'Tersedia'}</small></div><button class="b s ${u?'o':''}" data-a="book" data-v="${i}">${u?'Batalkan':'Pinjam'}</button></div>`).join('');
    else body=`<div class="item"><div><b>Dimas Pratama</b><small>Informatika · Semester 5</small></div><span style="font-size:1.8rem">🎓</span></div><div class="stats">${stat('IPK','3,62')}${stat('Kuis terakhir',s.last??'-')}</div>`;
    return `<div class="mob"><header><small>Halo, Dimas</small><h4>${s.q>=0?'Kuis Basis Data':{ujian:'Jadwal ujian',ruang:'Fasilitas kampus',profil:'Profil'}[s.page]}</h4></header><div class="body">${body}</div><div class="tabs2">${[['ujian','Ujian'],['ruang','Fasilitas'],['profil','Profil']].map(([k,l])=>`<button data-a="page" data-v="${k}" aria-current="${s.page===k}">${l}</button>`).join('')}</div></div>`},
  act(s,a,v){if(a==='page'){s.q=-1}
    if(a==='start'){s.q=0;s.score=0;s.ans=null}
    if(a==='ans'&&s.ans===null){s.ans=+v;if(+v===this.quiz[s.q][2])s.score++}
    if(a==='next'){s.ans=null;if(++s.q>=this.quiz.length){s.q=-1;s.last=Math.round(s.score/this.quiz.length*100);return 'Selesai. Nilai '+s.last}}
    if(a==='book'){s.room[v][1]=!s.room[v][1];return s.room[v][1]?'Ruang dipinjam':'Peminjaman dibatalkan'}}}
};

const saved={};let id;
const open=k=>{
  id=APPS[k]?k:'pos';const app=APPS[id];state=saved[id]||(saved[id]=app.init());
  nav.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.id===id));
  info.innerHTML=`<div><h2>${app.name}</h2><p>${app.desc}</p><ul>${app.try.map(t=>`<li>${t}</li>`).join('')}</ul></div><div class="row"><button class="btn line sm" id="scReset" type="button">Ulang dari awal</button><a class="btn gold sm" target="_blank" rel="noopener" href="https://wa.me/6283155867906?text=${encodeURIComponent('Halo, saya lihat demo '+app.name+' dan mau yang seperti ini.')}">Mau yang seperti ini</a></div>`;
  stage.innerHTML=app.phone?'<div class="phone"><div id="scApp"></div></div>':`<div class="win"><div class="bar2"><i></i><i></i><i></i><span>${app.url}</span></div><div id="scApp"></div></div>`;
  el=stage.querySelector('#scApp');el.style.position='relative';
  draw=()=>{el.innerHTML=app.view(state)};draw();
};
const run=(a,v)=>{const app=APPS[id];if(a==='page')state.page=v;const msg=app.act(state,a,v);draw();if(msg)toast(msg)};
nav.innerHTML=Object.entries(APPS).map(([k,a])=>`<button type="button" role="tab" data-id="${k}" style="--c:${a.color}"><i></i>${a.name}</button>`).join('');
nav.addEventListener('click',e=>{const b=e.target.closest('button');if(b){history.replaceState(null,'','#'+b.dataset.id);open(b.dataset.id)}});
info.addEventListener('click',e=>{if(e.target.closest('#scReset')){delete saved[id];open(id)}});
stage.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)run(b.dataset.a,b.dataset.v)});
stage.addEventListener('submit',e=>{e.preventDefault();run(e.target.dataset.f,Object.fromEntries(new FormData(e.target)))});
stage.addEventListener('input',e=>{const k=e.target.dataset.in;if(k){state[k]=e.target.value;APPS[id].input(state)}});
addEventListener('hashchange',()=>open(location.hash.slice(1)));
open(location.hash.slice(1));
})();
