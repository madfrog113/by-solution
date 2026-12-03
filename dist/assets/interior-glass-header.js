const header=document.querySelector('body.product-interior>header');
if(header){
 const darkPanels=[...document.querySelectorAll('main>.interior-hero,main>.equipment-photo-gallery')];
 let queued=false,lastHeight=0;
 const update=()=>{
  queued=false;
  const height=header.offsetHeight;
  if(height!==lastHeight){document.body.style.setProperty('--interior-header-height',height+'px');lastHeight=height;}
  const mid=height/2;
  const dark=darkPanels.some(panel=>{
   const box=panel.getBoundingClientRect();if(box.top>mid||box.bottom<=mid)return false;
   const color=getComputedStyle(panel).backgroundColor.match(/[\d.]+/g)?.map(Number);
   if(!color||color[3]===0)return panel.classList.contains('interior-hero');
   return color[0]*.2126+color[1]*.7152+color[2]*.0722<128;
  });
  header.classList.toggle('is-on-dark',dark);
  header.classList.toggle('scrolled',scrollY>60);
 };
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(update)}};
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule);
 addEventListener('pageshow',schedule);
 new ResizeObserver(schedule).observe(header);
 update();
}
