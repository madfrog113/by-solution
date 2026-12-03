const panel=document.querySelector('body.journey-home #about,body.equipment-gallery-page .equipment-sourcing-intro');
if(panel){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let queued=false;
 function update(){
  queued=false;
  const header=document.querySelector('header'),mid=(header?.offsetHeight||88)/2,box=panel.getBoundingClientRect();
  document.body.classList.toggle('over-network',box.top<=mid&&box.bottom>mid);
  document.body.classList.toggle('network-after-intro',box.bottom<=mid);
  document.body.classList.toggle('network-motion-paused',document.hidden||reduced.matches);
 }
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(update)}};
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('pageshow',schedule);document.addEventListener('visibilitychange',schedule);reduced.addEventListener('change',schedule);new ResizeObserver(schedule).observe(panel);update();
}
