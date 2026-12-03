const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const brandHeader=document.querySelector('header');const syncBrand=()=>brandHeader?.classList.toggle('scrolled',scrollY>60);addEventListener('scroll',syncBrand,{passive:true});syncBrand();
// Content is visible without JavaScript; animate once it enters the reading area.
if('IntersectionObserver' in window&&!reduced.matches){
 document.body.classList.add('motion-ready');
 const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.add('is-entered');observer.unobserve(target)}}),{threshold:.08});
 document.querySelectorAll('.motion-enter,.page-materials .catalog-card').forEach((card,i)=>{card.classList.add('motion-enter');card.style.setProperty('--enter-delay',(i%3)*.08+'s');observer.observe(card)});
}
document.querySelectorAll('.page-materials [data-filter]').forEach(button=>button.addEventListener('click',()=>{if(reduced.matches)return;requestAnimationFrame(()=>document.querySelectorAll('.catalog-card:not([hidden]).is-entered').forEach((card,i)=>card.animate([{opacity:.15,transform:'translateY(15px)'},{opacity:1,transform:'translateY(0)'}],{duration:480,delay:Math.min(i,5)*55,easing:'cubic-bezier(.2,.7,.25,1)',fill:'backwards'})))}));
const visual=document.querySelector('[data-equipment-visual]');
if(visual){
 const map=visual.querySelector('.china-equipment-map'),pause=document.querySelector('.intro-motion-toggle');let visible=false,held=false,paused=false;map.classList.add('map-enhanced');
 const sync=()=>{map.classList.toggle('map-is-running',visible&&!held&&!paused&&!document.hidden&&!reduced.matches)};
 pause?.addEventListener('click',()=>{paused=!paused;pause.setAttribute('aria-pressed',String(paused));pause.setAttribute('aria-label',pause.dataset[paused?'play':'pause']);pause.innerHTML=paused?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 9 6-9 6z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>';sync()});
 map.addEventListener('focusin',()=>{held=true;sync()});map.addEventListener('focusout',e=>{held=map.contains(e.relatedTarget);sync()});
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()},{threshold:.15}).observe(visual);document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);sync();
}
