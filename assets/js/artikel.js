// geser slide: tombol, titik, dan panah keyboard
document.querySelectorAll('.car').forEach(c=>{
  const t=c.querySelector('.track'),n=t.children.length,d=c.querySelector('.dots'),p=c.querySelector('.prev'),x=c.querySelector('.next');
  d.innerHTML='<i></i>'.repeat(n);
  const at=()=>Math.round(t.scrollLeft/t.clientWidth);
  const go=i=>t.scrollTo({left:Math.max(0,Math.min(n-1,i))*t.clientWidth,behavior:'smooth'});
  const paint=()=>{const i=at();[...d.children].forEach((e,k)=>e.classList.toggle('on',k===i));p.disabled=i===0;x.disabled=i===n-1};
  p.onclick=()=>go(at()-1);x.onclick=()=>go(at()+1);
  t.addEventListener('scroll',paint,{passive:true});
  t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(at()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(at()-1)}});
  paint();
});
