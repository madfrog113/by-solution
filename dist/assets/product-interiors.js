// Quiet section feedback. All navigation remains ordinary links without JavaScript.
const jumps=[...document.querySelectorAll('.product-jump a')];
const targets=jumps.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
function updateCurrent(){
 let current=targets[0];
 for(const section of targets)if(section.getBoundingClientRect().top<210)current=section;
 jumps.forEach(a=>{const active=current&&a.getAttribute('href')==='#'+current.id;a.classList.toggle('is-current',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
}
if(jumps.length){let scheduled=false;addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{updateCurrent();scheduled=false;});}},{passive:true});updateCurrent();}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-revealed');observer.unobserve(entry.target);}}),{threshold:.15});
 document.querySelectorAll('.equipment-feature,.thermal-feature').forEach(el=>observer.observe(el));
}
