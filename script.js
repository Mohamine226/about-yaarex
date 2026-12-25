const v=document.querySelector('video'),p=document.getElementById('pause'),h=document.querySelector('header'),panel=document.querySelector('.panel'),btns=document.querySelectorAll('[data-m]');
let cur=null;
function show(m){cur=m;panel.hidden=!m;panel.classList.toggle('all',m==='all');h.classList.toggle('open',!!m);
btns.forEach(b=>b.setAttribute('aria-expanded',b.dataset.m===m));
panel.querySelectorAll('[data-g]').forEach(g=>g.hidden=m!=='all'&&g.dataset.g!==m)}
btns.forEach(b=>b.onmouseenter=b.onfocus=b.onclick=()=>show(b.dataset.m));
h.onmouseleave=()=>show(null);
document.addEventListener('click',e=>{if(!h.contains(e.target))show(null)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){show(null);document.activeElement.blur()}});
const d=document.getElementById('drawer');
document.getElementById('burger').onclick=()=>d.showModal();
document.getElementById('close').onclick=()=>d.close();
d.onclick=e=>{if(e.target===d)d.close()};
matchMedia('(min-width:761px)').onchange=e=>{if(e.matches)d.close()};
if(p){p.onclick=()=>{v.paused?v.play():v.pause()};
v.onplay=()=>{p.textContent='||';p.setAttribute('aria-label','Mettre la vidéo en pause')};
v.onpause=()=>{p.textContent='▶';p.setAttribute('aria-label','Lire la vidéo')};}
