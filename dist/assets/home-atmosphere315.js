// A dim continuation of the body particle volume. The approved glass remains primary.
function initHomeAtmosphere315(){
 const homeHero=document.querySelector('.hero295-home[data-hero295="home"]'),equipmentHero=document.querySelector('.hero387-restored[data-hero295="equipment"]'),hero=homeHero||equipmentHero;
 if(!hero||document.querySelector('.home-atmosphere315-canvas'))return;
 const canvas=document.createElement('canvas');
 canvas.className='home-atmosphere315-canvas';canvas.setAttribute('aria-hidden','true');canvas.setAttribute('role','presentation');canvas.dataset.pointerInfluence='none';
 if(equipmentHero)equipmentHero.prepend(canvas);else document.body.prepend(canvas);
 const ctx=canvas.getContext('2d',{alpha:true});
 if(!ctx){canvas.remove();return;}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),controls=[...document.querySelectorAll('.hero295-pause')];
 let width=1,height=1,dpr=1,elapsed=0,last=0,frame=0,visible=false,disposed=false,suspended=false,points=[],seed=315173;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 const sprite=document.createElement('canvas');sprite.width=sprite.height=24;
 const spriteContext=sprite.getContext('2d',{alpha:true});
 if(spriteContext){
  const soft=spriteContext.createRadialGradient(12,12,0,12,12,12);
  soft.addColorStop(0,'rgba(154,191,213,.95)');soft.addColorStop(.34,'rgba(154,191,213,.76)');soft.addColorStop(1,'rgba(154,191,213,0)');
  spriteContext.fillStyle=soft;spriteContext.fillRect(0,0,24,24);
 }
 function createParticles(){
  seed=315173;const count=width<700?1200:2600;points=[];
  for(let i=0;i<count;i++){
   const azimuth=random()*Math.PI*2,latitude=Math.acos(random()*2-1),radius=random()<.58?.74+random()*.26:Math.cbrt(random())*.96;
   const edge=1+.11*Math.sin(azimuth*3+latitude*2),s=Math.sin(latitude);
   points.push({field:i%3!==0,fx:random(),fy:random(),x:Math.cos(azimuth)*s*radius*edge,y:Math.cos(latitude)*radius*.77,z:Math.sin(azimuth)*s*radius*.62,phase:random()*Math.PI*2,ink:.55+random()*.45,size:.42+random()*1.10});
  }
  canvas.dataset.pointCount=String(count);
 }
 function draw(){
  const t=reduced.matches?0:elapsed/1000,scale=Math.max(width*.64,height*.76);
  const yaw=t*.035-.24,cy=Math.cos(yaw),sy=Math.sin(yaw),turn=t*Math.PI*2/180,ct=Math.cos(turn),st=Math.sin(turn);
  let leftCount=0,rightCount=0;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);ctx.fillStyle='#9abfd5';
  for(const p of points){
   const depth=p.z,light=clamp((depth+.70)/1.4,0,1);
   let px,py;
   if(p.field){
    px=((p.fx+t*.0025+.008*Math.sin(t*.12+p.phase))%1)*width;
    py=((p.fy-t*.0018+.012*Math.cos(t*.10+p.phase)+1)%1)*height;
   }else{
    const x=(p.x*cy+p.z*sy+.055*Math.sin(p.y*3+t*.16))*scale;
    const y=(p.y+.04*Math.sin(p.x*3+t*.12))*scale;
    px=width*.5+x*ct+y*st;py=height*.5-x*st+y*ct;
   }
   if(px<-5||px>width+5||py<-5||py>height+5)continue;
   if(px<width*.25)leftCount++;if(px>width*.75)rightCount++;
   const radius=p.size*(.72+light*.52);
   ctx.globalAlpha=(.08+light*.26)*p.ink;
   if(spriteContext&&radius>.8)ctx.drawImage(sprite,px-radius*1.25,py-radius*1.25,radius*2.5,radius*2.5);
   else {ctx.beginPath();ctx.arc(px,py,radius*.8,0,Math.PI*2);ctx.fill();}
  }
  ctx.globalAlpha=1;canvas.dataset.elapsed=String(Math.round(elapsed));canvas.dataset.renderer='continuous-full-width-particles';
  canvas.dataset.coverage=equipmentHero?'equipment-opening':'all-home-sections';canvas.dataset.leftPoints=String(leftCount);canvas.dataset.rightPoints=String(rightCount);
  canvas.dataset.intensity='enhanced-329';canvas.dataset.rotationDirection='counterclockwise';canvas.dataset.rotationPeriod='180';canvas.dataset.turnRadians=turn.toFixed(6);
 }
 const paused=()=>controls.some(control=>control.getAttribute('aria-pressed')==='true');
 const running=()=>!disposed&&!suspended&&visible&&!paused()&&!reduced.matches&&!document.hidden&&document.hasFocus()&&!document.body.classList.contains('motion-passive');
 function state(){return disposed?'disposed':suspended?'suspended':reduced.matches?'static':paused()?'paused':!visible?'offscreen':document.hidden?'hidden':!document.hasFocus()?'unfocused':document.body.classList.contains('motion-passive')?'passive':'running';}
 function reconcile(paint=false){
  const active=running();canvas.dataset.running=String(active);canvas.dataset.state=state();
  if(!active){cancelAnimationFrame(frame);frame=0;last=0;if(paint)draw();}
  else {if(paint)draw();if(!frame){last=0;frame=requestAnimationFrame(tick);}}
 }
 function tick(now){
  frame=0;if(!running()){reconcile();return;}
  const interval=1000/(width<700?18:24);
  if(!last||now-last>=interval){if(last)elapsed+=Math.min(100,now-last);last=now;draw();}
  frame=requestAnimationFrame(tick);
 }
 function resize(){
  const nextWidth=Math.max(1,document.documentElement.clientWidth),nextHeight=Math.max(1,equipmentHero?equipmentHero.getBoundingClientRect().height:innerHeight),changed=width!==nextWidth||height!==nextHeight;
  width=nextWidth;height=nextHeight;dpr=Math.min(devicePixelRatio||1,width<700?1.25:1.5,Math.sqrt(1000000/(width*height)));
  canvas.width=Math.max(1,Math.floor(width*dpr));canvas.height=Math.max(1,Math.floor(height*dpr));
  canvas.dataset.pixelCount=String(canvas.width*canvas.height);canvas.dataset.targetFps=String(width<700?18:24);
  if(changed||!points.length)createParticles();draw();reconcile();
 }
 const lifecycle=()=>reconcile(true);
 const sizeObserver=new ResizeObserver(resize);sizeObserver.observe(document.documentElement);
 const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;reconcile(true);},{threshold:.02});intersection.observe(equipmentHero||document.body);
 const pauseObserver=new MutationObserver(lifecycle);
 for(const control of controls)pauseObserver.observe(control,{attributes:true,attributeFilter:['aria-pressed']});
 document.addEventListener('visibilitychange',lifecycle);reduced.addEventListener('change',lifecycle);
 addEventListener('focus',lifecycle);addEventListener('blur',lifecycle);addEventListener('site:motion-owner-change',lifecycle);
 const show=()=>{suspended=false;resize();reconcile(true);};addEventListener('pageshow',show);
 addEventListener('pagehide',event=>{
  suspended=true;reconcile();if(event.persisted)return;
  disposed=true;canvas.dataset.state='disposed';sizeObserver.disconnect();intersection.disconnect();pauseObserver.disconnect();
  document.removeEventListener('visibilitychange',lifecycle);reduced.removeEventListener('change',lifecycle);
  removeEventListener('focus',lifecycle);removeEventListener('blur',lifecycle);removeEventListener('site:motion-owner-change',lifecycle);removeEventListener('pageshow',show);
 });
 hero.dataset.homeAtmosphere315='ready';resize();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initHomeAtmosphere315,{once:true});else initHomeAtmosphere315();
