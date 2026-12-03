const source=document.querySelector('.hero-sourcing-word'),target=document.querySelector('.dock-word'),scene=document.querySelector('.sourcing-experience');
if(source&&target&&scene){
 document.body.classList.add('scroll-flight-enabled');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),about=scene.closest('#about');
 const flyer=document.createElement('span');flyer.className='sourcing-flyer';flyer.textContent=source.textContent;flyer.setAttribute('aria-hidden','true');flyer.hidden=true;document.body.append(flyer);
 const wordContent=document.createElement('span');wordContent.className='dock-word-content';wordContent.textContent=target.textContent;target.replaceChildren(wordContent);
 const impact=document.createElement('span');impact.className='sourcing-impact';impact.setAttribute('aria-hidden','true');impact.innerHTML='<i class="impact-ripple"></i><i class="impact-ripple"></i><i class="impact-ripple"></i><i class="impact-droplet"></i><i class="impact-droplet"></i><i class="impact-droplet"></i><i class="impact-droplet"></i>';scene.querySelector('.glass-orbit-column').append(impact);
 // A scroll-linked flight has no fixed playback duration. Advance the landing
 // by one second at the reference reading scroll rate of 180 pixels/second.
 const landingAdvanceMs=1000,referenceScrollPxPerMs=.18;
 let geometry=null,queued=false,docked=false;
 const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>x*x*(3-2*x),mix=(a,b,p)=>a+(b-a)*p;
 function setDock(value){if(value===docked)return;docked=value;scene.classList.toggle('is-docked',value);about.classList.toggle('has-docked',value);scene.dispatchEvent(new CustomEvent(value?'sourcing:docked':'sourcing:undocked'));}
 function measure(){
  const a=source.getBoundingClientRect(),b=target.getBoundingClientRect(),s=getComputedStyle(source),d=getComputedStyle(target);
  const sourceY=a.top+scrollY,targetY=b.top+scrollY,aboutY=about.getBoundingClientRect().top+scrollY;
  const landingLine=innerWidth>850?.68:.58,previousEnd=Math.max(320,aboutY-(document.querySelector('header')?.offsetHeight||88)-20,targetY-innerHeight*landingLine),end=Math.max(180,previousEnd-landingAdvanceMs*referenceScrollPxPerMs);
  geometry={x:a.left,y:sourceY,tx:b.left,ty:targetY,end,releaseAt:Math.max(0,aboutY-innerHeight*.62),font:s.fontFamily,weight:s.fontWeight,size:parseFloat(s.fontSize),targetSize:parseFloat(d.fontSize),spacing:parseFloat(s.letterSpacing)||0,targetSpacing:parseFloat(d.letterSpacing)||0};
  flyer.style.fontFamily=geometry.font;flyer.style.fontWeight=geometry.weight;render();
 }
 function render(){
  queued=false;if(!geometry)return;
  document.body.classList.toggle('past-hero',scrollY>document.querySelector('.hero').offsetHeight-90);
  if(reduced.matches){source.style.visibility='';target.style.visibility='';flyer.hidden=true;setDock(true);return;}
  // Keep the settled scene stable during focus scrolling and small upward adjustments.
  const g=geometry,p=docked&&scrollY>=g.releaseAt?1:clamp(scrollY/g.end),e=1-Math.pow(1-p,2.3),moving=p>0&&p<1;
  source.style.visibility=p===0?'':'hidden';target.style.visibility=p===1?'':'hidden';flyer.hidden=!moving;
  if(moving){
   const size=mix(g.size,g.targetSize,e),y=mix(g.y-scrollY,g.ty-scrollY,e);
   flyer.style.fontSize=size+'px';flyer.style.letterSpacing=mix(g.spacing,g.targetSpacing,e)+'px';
   flyer.style.transform=`translate3d(${mix(g.x,g.tx,e)}px,${y}px,0)`;
   flyer.style.color='#e8fbff';
  }
  setDock(p===1);about.dataset.sourcingProgress=p.toFixed(3);
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(render);}}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',measure);addEventListener('pageshow',measure);reduced.addEventListener('change',measure);
 new ResizeObserver(measure).observe(scene);document.fonts.ready.then(measure);measure();
}
