// Quiet section feedback. All navigation remains ordinary links without JavaScript.
const jumps=[...document.querySelectorAll('.product-jump a')];
const targets=jumps.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
function updateCurrent(){
 let current=targets[0];
 for(const section of targets)if(section.getBoundingClientRect().top<210)current=section;
 jumps.forEach(a=>{const active=current&&a.getAttribute('href')==='#'+current.id;a.classList.toggle('is-current',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
}
if(jumps.length){let scheduled=false;addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{updateCurrent();scheduled=false;});}},{passive:true});updateCurrent();}

// Photo entry is owned by site-reveal308; product jump behavior above is unchanged.
