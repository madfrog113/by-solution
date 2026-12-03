const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const brandHeader=document.querySelector('header');const syncBrand=()=>brandHeader?.classList.toggle('scrolled',scrollY>60);addEventListener('scroll',syncBrand,{passive:true});syncBrand();
// Content/card entry is owned by site-reveal308. Header and original map behavior remain.
const visual=document.querySelector('[data-equipment-visual]');
if(visual){
 const map=visual.querySelector('.china-equipment-map'),pause=document.querySelector('.intro-motion-toggle');let visible=false,held=false,paused=false;map.classList.add('map-enhanced');
 const sync=()=>{map.classList.toggle('map-is-running',visible&&!held&&!paused&&!document.hidden&&!reduced.matches)};
 pause?.addEventListener('click',()=>{paused=!paused;pause.setAttribute('aria-pressed',String(paused));pause.setAttribute('aria-label',pause.dataset[paused?'play':'pause']);pause.innerHTML=paused?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 9 6-9 6z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>';sync()});
 map.addEventListener('focusin',()=>{held=true;sync()});map.addEventListener('focusout',e=>{held=map.contains(e.relatedTarget);sync()});
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()},{threshold:.15}).observe(visual);document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);sync();
}
