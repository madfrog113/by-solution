// Pause offscreen, in background tabs, and during keyboard use of a source link.
const map=document.querySelector('.china-equipment-map');
if(map){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let visible=false,focused=false;
 map.classList.add('map-enhanced');
 const sync=()=>map.classList.toggle('map-is-running',visible&&!document.hidden&&!reduced.matches&&!focused);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:.2}).observe(map);
 map.addEventListener('focusin',()=>{focused=true;sync();});
 map.addEventListener('focusout',event=>{focused=map.contains(event.relatedTarget);sync();});
 document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);sync();
}
