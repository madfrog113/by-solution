// Only the homepage's small drifting grains, recolored for the white equipment ground.
function createWhiteParticles429(canvas){
 const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return null;
 let width=1,height=1,dpr=1,buckets=[];
 function resize(){
  const rect=canvas.getBoundingClientRect();width=rect.width;height=rect.height;dpr=Math.min(devicePixelRatio||1,1.25,Math.sqrt(1200000/(width*height)));
  canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);
  let seed=315173;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;},count=width<700?240:520;buckets=Array.from({length:6},()=>[]);
  for(let i=0;i<count;i++){const x=random(),y=random(),phase=random()*Math.PI*2,depth=random(),radius=(.38+random()*.95)*(width<700?.8:1);buckets[Math.min(5,Math.floor(depth*6))].push({x,y,phase,radius});}
  canvas.dataset.pointCount=String(count);
 }
 function draw(time){
  ctx.clearRect(0,0,width,height);ctx.fillStyle='#6e91a1';
  for(let i=0;i<buckets.length;i++){
   ctx.globalAlpha=.10+i*.027;ctx.beginPath();
   for(const p of buckets[i]){const x=((p.x+time*.0025+.008*Math.sin(time*.12+p.phase))%1)*width,y=((p.y-time*.0018+.012*Math.cos(time*.10+p.phase))%1+1)%1*height;ctx.moveTo(x+p.radius,y);ctx.arc(x,y,p.radius,0,Math.PI*2);}
   ctx.fill();
  }
  ctx.globalAlpha=1;
 }
 canvas.dataset.renderer='white-particles-only-429';canvas.dataset.pointerInfluence='none';canvas.parentElement.dataset.ready='true';
 return {resize,draw,dispose(){ctx.clearRect(0,0,width,height);buckets=[];}};
}
const main=document.querySelector('body.page-equipment main#home'),opening=main?.querySelector('.hero387-restored');
if(main&&opening){
 const host=document.createElement('div');host.className='equipment-lower-flow390';host.setAttribute('aria-hidden','true');const canvas=document.createElement('canvas');host.append(canvas);main.append(host);
 const scene=createWhiteParticles429(canvas),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let frame=0,last=0,time=0,disposed=false,visible=false;
 const paused=()=>Boolean(document.querySelector('.hero295-pause[aria-pressed="true"],.body-atmosphere315-toggle[aria-pressed="true"]'));
 const running=()=>!disposed&&visible&&!document.hidden&&document.hasFocus()&&!reduced.matches&&!paused()&&!document.body.classList.contains('motion-passive');
 function tick(now){frame=0;if(!running())return;if(!last||now-last>=50){if(last)time+=Math.min(.1,(now-last)/1000);last=now;scene?.draw(time);host.dataset.time=time.toFixed(2);}frame=requestAnimationFrame(tick);}
 function sync(){const h=innerHeight,top=Math.max(0,Math.min(h,opening.getBoundingClientRect().bottom)),footer=document.querySelector('footer'),bottom=footer?Math.max(0,Math.min(h,h-footer.getBoundingClientRect().top)):0;visible=h-top-bottom>8;host.style.clipPath='inset('+top+'px 0 '+bottom+'px 0)';const active=running();host.dataset.running=String(active);host.dataset.region='below-equipment-opening';if(active){if(!frame){last=0;frame=requestAnimationFrame(tick);}}else{cancelAnimationFrame(frame);frame=0;last=0;if(visible)scene?.draw(time);}}
 function resize(){scene?.resize();scene?.draw(time);sync();}
 const controls=[...document.querySelectorAll('.hero295-pause,.body-atmosphere315-toggle')],observer=new MutationObserver(sync);for(const control of controls)observer.observe(control,{attributes:true,attributeFilter:['aria-pressed']});
 addEventListener('scroll',sync,{passive:true});addEventListener('resize',resize,{passive:true});addEventListener('focus',sync);addEventListener('blur',sync);addEventListener('site:motion-owner-change',sync);document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);
 addEventListener('pagehide',()=>{disposed=true;cancelAnimationFrame(frame);observer.disconnect();scene?.dispose();removeEventListener('scroll',sync);removeEventListener('resize',resize);removeEventListener('focus',sync);removeEventListener('blur',sync);removeEventListener('site:motion-owner-change',sync);document.removeEventListener('visibilitychange',sync);reduced.removeEventListener('change',sync);},{once:true});resize();
}
