// One independently controlled, lower-page atmosphere. No hero, stage or pointer ownership.
function initBodyAtmosphere315(){
 const main=document.querySelector('body.page-equipment.equipment-gallery-page main#home,body.page-materials.materials303 main#home');
 if(!main||main.querySelector('.body-atmosphere315-canvas'))return;
 const equipmentDark367=document.body.classList.contains('equipment-dark367'),lightEquipment=document.body.classList.contains('equipment-light335')&&!equipmentDark367,materials=document.body.classList.contains('page-materials'),lang=document.documentElement.lang||'ko';
 const labels=lang.startsWith('en')?{pause:'Pause page background animation',play:'Play page background animation'}:lang.startsWith('zh')?{pause:'暂停页面背景动画',play:'播放页面背景动画'}:{pause:'페이지 배경 움직임 일시정지',play:'페이지 배경 움직임 재생'};
 const canvas=document.createElement('canvas');canvas.className='body-atmosphere315-canvas';canvas.setAttribute('aria-hidden','true');canvas.setAttribute('role','presentation');canvas.dataset.pointerInfluence='none';
 const control=document.createElement('button');control.type='button';control.className='body-atmosphere315-toggle';control.setAttribute('aria-pressed','false');control.setAttribute('aria-label',labels.pause);control.title=labels.pause;
 control.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>';
 document.body.classList.add('body-atmosphere315-page');main.classList.add('body-atmosphere315-main');main.append(canvas);
 for(const node of main.querySelectorAll(materials?'#catalog':'.hero295-category-shell,.equipment-photo-gallery,#equipment-adoption'))node.classList.add('body-atmosphere315-content');
 function hostControl(){
  const toolbar=materials?main.querySelector('.catalog-toolbar301'):null;
  if(toolbar){toolbar.classList.add('body-atmosphere315-toolbar');control.dataset.host='toolbar';if(control.parentElement!==toolbar)toolbar.insertBefore(control,toolbar.firstChild);}
  else if(!materials){control.dataset.host='section';if(control.parentElement!==main)main.append(control);}
 }
 hostControl();
 const ctx=canvas.getContext('2d',{alpha:true});if(!ctx){canvas.remove();control.remove();main.dataset.atmosphere315='unavailable';return;}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let width=1,height=1,dpr=1,elapsed=0,last=0,frame=0,visible=false,paused=false,disposed=false,suspended=false;
 let lowerY=Infinity,endY=-Infinity,mainY=0,mainBottom=-Infinity,openingEnd=Infinity,boundary=null,footer=null,hostPauseControl=null,geometryVersion=0,points=[],seed=315173;
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 function createParticles(){
  seed=315173;const count=equipmentDark367?(width<700?240:640):(width<700?1500:3200);points=[];
  for(let i=0;i<count;i++){
   if(equipmentDark367){points.push({x:random()*2-1,y:(Math.floor(random()*5)/4-.5)*1.7,z:random()*.3-.15,phase:random()*Math.PI*2,ink:.55+random()*.45,size:.42+random()*.8});continue;}
   if(materials){const x=random()*2-1,y=random()*2-1;points.push({x,y,z:Math.sin(x*2+y)*.24,phase:random()*Math.PI*2,ink:.55+random()*.45,size:.42+random()*1.10});continue;}
   const azimuth=random()*Math.PI*2,latitude=Math.acos(random()*2-1),radius=random()<.58?.74+random()*.26:Math.cbrt(random())*.96;
   const edge=1+.11*Math.sin(azimuth*3+latitude*2),s=Math.sin(latitude);
   points.push({x:Math.cos(azimuth)*s*radius*edge,y:Math.cos(latitude)*radius*.77,z:Math.sin(azimuth)*s*radius*.62,
    phase:random()*Math.PI*2,ink:.55+random()*.45,size:.42+random()*1.10});
  }
  canvas.dataset.pointCount=String(count);
 }
 function draw(){
  const t=reduced.matches?0:elapsed/1000,compact=width<700,scale=Math.max(width*(compact?.9:.62),height*.72);
  const yaw=t*.035-.24,tilt=.12+Math.sin(t*.08)*.045,cy=Math.cos(yaw),sy=Math.sin(yaw),ct=Math.cos(tilt),st=Math.sin(tilt),projected=[];
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);canvas.dataset.glassLayers='0';canvas.dataset.coverage='balanced-full-width';
  for(const p of points){
   if(equipmentDark367){const light=clamp((p.z+.15)/.3,0,1),px=width*.5+(p.x+.018*Math.sin(t*.12+p.phase))*width*.6,py=height*.52+p.y*height*.55+Math.sin(p.x*2.4+t*.08+p.phase*.05)*height*.12;projected.push({x:px,y:py,z:p.z,r:p.size,a:(.035+light*.10)*p.ink,light});continue;}
   if(materials){
    const x=p.x+.024*Math.sin(t*.19+p.phase),y=p.y+.034*Math.cos(t*.16+p.phase*.3),depth=p.z+.035*Math.sin(t*.12+p.phase),light=clamp((depth+.45)/.9,0,1);
    const px=width*.50+(x*.56+y*.18)*width,py=height*.52+(y*.60-x*.19)*height+Math.sin(x*2+t*.13)*height*.055;
    const hush=.80+.20*clamp(px/width,0,1);projected.push({x:px,y:py,z:depth,r:p.size*(.70+light*.62),a:(.045+light*.19)*p.ink*hush,light});continue;
   }
   const flow=.065*Math.sin(p.y*3.2+t*.16+p.phase*.16),x=p.x+flow,y=p.y+.045*Math.sin(p.x*3.1+t*.12),z=p.z;
   const rx=x*cy+z*sy,rz=-x*sy+z*cy,ry=y*ct-rz*st,depth=y*st+rz*ct,perspective=1+depth*.16;
   const px=width*.50+rx*scale*perspective,py=height*.53+ry*scale*perspective;
   const hush=.80+.20*clamp(px/width,0,1),light=clamp((depth+.70)/1.4,0,1);
   projected.push({x:px,y:py,z:depth,r:p.size*(.74+light*.65),a:(.045+light*.22)*p.ink*hush,light});
  }
  projected.sort((a,b)=>a.z-b.z);
  for(const p of projected){if(p.x<-4||p.x>width+4||p.y<-4||p.y>height+4)continue;
   const r=Math.round(lightEquipment?98+p.light*30:111+p.light*68),g=Math.round(lightEquipment?108+p.light*30:166+p.light*57),b=Math.round(lightEquipment?126+p.light*30:187+p.light*45);
   ctx.fillStyle='rgba('+r+','+g+','+b+','+p.a.toFixed(3)+')';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
  }
  canvas.dataset.elapsed=String(Math.round(elapsed));canvas.dataset.renderer=equipmentDark367?'sparse-engineering-streams':materials?'full-width-woven-particles':'full-width-particle-volume';
 }
 const hostPaused=()=>hostPauseControl?.getAttribute('aria-pressed')==='true',effectivePaused=()=>paused||hostPaused();
 const heroQuiet=()=>!materials&&scrollY<openingEnd-height*.12;
 const running=()=>!disposed&&!suspended&&visible&&!heroQuiet()&&!effectivePaused()&&!reduced.matches&&!document.hidden&&document.hasFocus()&&!document.body.classList.contains('motion-passive');
 function state(){return disposed?'disposed':reduced.matches?'static':effectivePaused()?'paused':!visible?'offscreen':heroQuiet()?'hero-idle':document.hidden?'hidden':!document.hasFocus()?'unfocused':document.body.classList.contains('motion-passive')?'passive':'running';}
 function watchHost(){const next=document.querySelector(materials?'.materials-stage-pause313':'.hero295-pause');if(next===hostPauseControl)return;hostPauseObserver.disconnect();hostPauseControl=next;if(next)hostPauseObserver.observe(next,{attributes:true,attributeFilter:['aria-pressed']});}
 function controlState(){const stopped=effectivePaused(),label=stopped?labels.play:labels.pause;control.setAttribute('aria-pressed',String(stopped));control.setAttribute('aria-label',label);control.title=label;control.querySelector('path').setAttribute('d',stopped?'m9 6 9 6-9 6Z':'M9 6v12M15 6v12');canvas.dataset.ownPaused=String(paused);canvas.dataset.hostPaused=String(hostPaused());}
 function reconcile(paint=false){
  const active=running();canvas.dataset.running=String(active);canvas.dataset.state=state();control.hidden=reduced.matches;controlState();
  if(!active){cancelAnimationFrame(frame);frame=0;last=0;if(paint)draw();}
  else {if(paint)draw();if(!frame){last=0;frame=requestAnimationFrame(tick);}}
 }
 function tick(now){
  frame=0;if(!running()){reconcile();return;}
  const interval=1000/(width<700?18:24);
  if(!last||now-last>=interval){if(last)elapsed+=Math.min(100,now-last);last=now;draw();}
  frame=requestAnimationFrame(tick);
 }
 // Scroll uses cached document geometry; no bounding-box reads occur in the loop.
 function gate(){
  const scroll=scrollY,top=clamp(lowerY-scroll,0,height),bottom=clamp(endY-scroll,0,height),next=bottom-top>2;
  canvas.style.clipPath='inset('+top.toFixed(2)+'px 0 '+(height-bottom).toFixed(2)+'px 0)';
  const openingBottom=clamp(openingEnd-scroll,0,height),fadeStart=Math.max(0,openingBottom-64),fadeEnd=Math.min(height,openingBottom+96);
  const mask=openingBottom>0?'linear-gradient(180deg,rgba(0,0,0,.52) 0,rgba(0,0,0,.52) '+fadeStart.toFixed(2)+'px,#000 '+fadeEnd.toFixed(2)+'px,#000 100%)':'none';
  canvas.style.maskImage=mask;canvas.style.webkitMaskImage=mask;canvas.dataset.zone=scroll<openingEnd?'opening':scroll>=mainBottom?'footer':'body';canvas.dataset.openingMaskEnd=openingBottom.toFixed(2);
  canvas.dataset.clipTop=top.toFixed(2);canvas.dataset.clipBottom=bottom.toFixed(2);canvas.dataset.active=String(next);
  const changed=visible!==next;visible=next;reconcile(changed);
 }
 function measure(){
  const next=main.querySelector(materials?'.materials-stage313':'.hero307-equipment')||main.querySelector('.material-category-hero');
  if(!next){lowerY=Infinity;endY=-Infinity;gate();return;}
  if(next!==boundary){if(boundary)sizeObserver.unobserve(boundary);boundary=next;boundary.classList.add('body-atmosphere315-opening');sizeObserver.observe(boundary);}
  const nextFooter=document.querySelector('footer#contact');if(nextFooter!==footer){if(footer)sizeObserver.unobserve(footer);footer=nextFooter;if(footer)sizeObserver.observe(footer);}
  const scroll=scrollY,opening=boundary.getBoundingClientRect(),box=main.getBoundingClientRect();
  mainY=box.top+scroll;mainBottom=box.bottom+scroll;openingEnd=opening.bottom+scroll;lowerY=mainY;endY=footer?footer.getBoundingClientRect().bottom+scroll:mainBottom;
  canvas.dataset.lowerY=lowerY.toFixed(2);canvas.dataset.mainBottom=mainBottom.toFixed(2);canvas.dataset.sceneEnd=endY.toFixed(2);canvas.dataset.openingEnd=openingEnd.toFixed(2);canvas.dataset.geometryVersion=String(++geometryVersion);
  if(!materials)control.style.top=(openingEnd-mainY+16).toFixed(2)+'px';hostControl();watchHost();gate();
 }
 function resize(){
  const nextWidth=Math.max(1,innerWidth),nextHeight=Math.max(1,innerHeight),changed=width!==nextWidth||height!==nextHeight;
  width=nextWidth;height=nextHeight;dpr=Math.min(devicePixelRatio||1,1.5,Math.sqrt(1500000/(width*height)));
  canvas.style.width=width+'px';canvas.style.height=height+'px';
  canvas.width=Math.max(1,Math.floor(width*dpr));canvas.height=Math.max(1,Math.floor(height*dpr));canvas.dataset.pixelCount=String(canvas.width*canvas.height);canvas.dataset.targetFps=String(width<700?18:24);
  if(changed||!points.length)createParticles();measure();draw();reconcile();
 }
 function change(){measure();reconcile(true);}
 function lifecycle(){reconcile(true);}
 function pause(){if(effectivePaused()){paused=false;if(hostPaused())hostPauseControl.click();}else paused=true;reconcile(true);}
 const hostPauseObserver=new MutationObserver(()=>reconcile(true));
 const sizeObserver=new ResizeObserver(()=>{measure();reconcile(true);});sizeObserver.observe(main);
 const structureObserver=new MutationObserver(()=>measure());structureObserver.observe(main,{childList:true});
 control.addEventListener('click',pause);addEventListener('scroll',gate,{passive:true});addEventListener('resize',resize,{passive:true});
 document.addEventListener('visibilitychange',lifecycle);document.addEventListener('materials:category-change',change);reduced.addEventListener('change',lifecycle);
 addEventListener('focus',lifecycle);addEventListener('blur',lifecycle);addEventListener('site:motion-owner-change',lifecycle);
 addEventListener('pageshow',()=>{suspended=false;change();});
 addEventListener('pagehide',event=>{suspended=true;reconcile();if(event.persisted)return;disposed=true;cancelAnimationFrame(frame);sizeObserver.disconnect();structureObserver.disconnect();hostPauseObserver.disconnect();control.removeEventListener('click',pause);removeEventListener('scroll',gate);removeEventListener('resize',resize);document.removeEventListener('visibilitychange',lifecycle);document.removeEventListener('materials:category-change',change);reduced.removeEventListener('change',lifecycle);removeEventListener('focus',lifecycle);removeEventListener('blur',lifecycle);removeEventListener('site:motion-owner-change',lifecycle);},{once:false});
 main.dataset.atmosphere315='ready';resize();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initBodyAtmosphere315,{once:true});else initBodyAtmosphere315();
