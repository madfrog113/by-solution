// Promote the existing category introduction; retain its single heading and all cached category owners.
export function initMaterialsStage313(mini=false){
 const main=document.querySelector('body.materials303.page-materials main#home'),catalog=document.querySelector('#catalog'),hero=document.querySelector('.material-category-hero');
 const sidebar=catalog?.querySelector('.catalog-sidebar');
 if(!main||!catalog||!hero||(!mini&&main.querySelector('.materials-stage313'))||(mini&&(!sidebar||sidebar.querySelector('.material-menu-art372'))))return;
 const stage=document.createElement(mini?'div':'section');stage.className=mini?'material-menu-art372':'materials-stage313';if(mini)stage.setAttribute('aria-hidden','true');else stage.setAttribute('aria-labelledby','material-category-title');
 const scene=document.createElement('div');scene.className='materials-stage-scene313';scene.setAttribute('aria-hidden','true');
 const canvas=document.createElement('canvas');scene.append(canvas);stage.append(scene);if(mini)sidebar.append(stage);else{main.insertBefore(stage,catalog);stage.append(hero);}
 const lang=document.documentElement.lang||'ko',labels=lang.startsWith('en')?{pause:'Pause background motion',play:'Play background motion'}:lang.startsWith('zh')?{pause:'暂停背景动画',play:'播放背景动画'}:{pause:'배경 움직임 일시정지',play:'배경 움직임 재생'};
 const control=document.createElement('button');control.type='button';control.className='material-art-toggle materials-stage-pause313';control.setAttribute('aria-pressed','false');control.setAttribute('aria-label',labels.pause);control.dataset.pauseLabel=labels.pause;control.dataset.playLabel=labels.play;
 control.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>';if(!mini)stage.append(control);
 document.body.classList.add('materials-stage313-ready');
 document.body.classList.add('materials-landing369');
 const ctx=canvas.getContext('2d',{alpha:true});if(!ctx){control.hidden=true;return;}
 scene.dataset.ready='true';if(mini){stage.dataset.renderer='rotating-selected-product-382';scene.classList.add('materials-menu-scene376');}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),samples=40;
 let width=1,height=1,dpr=1,elapsed=0,last=0,frame=0,visible=false,paused=false,disposed=false,seed=309173;
 const profiles={
  cooling:{shape:'cooling-channels',layers:3,w:3.6,h:1.86,gap:.34,bend:.43,cross:.16,round:0,depth:0,ink:1},
  thermal:{shape:'thermal-pads',layers:3,w:3.05,h:1.82,gap:.48,bend:.13,cross:.055,round:.34,depth:.16,ink:1.18},
  emi:{shape:'woven-mesh',layers:1,w:3.7,h:2.18,gap:0,bend:.35,cross:.13,round:.06,depth:.035,ink:.7},
  film:{shape:'peeled-films',layers:2,w:3.6,h:1.84,gap:.30,bend:.25,cross:.08,round:.015,depth:0,ink:.75},
  cushion:{shape:'porous-foam',layers:1,w:3.10,h:1.98,gap:0,bend:.11,cross:.045,round:.3,depth:.38,ink:1.5},
  foil:{shape:'rolled-foil',layers:1,w:3.4,h:1.7,gap:0,bend:.18,cross:.08,round:0,depth:.025,ink:1.35},
  fins:{shape:'corrugated-metal',layers:1,w:3.65,h:1.9,gap:0,bend:.08,cross:.04,round:0,depth:.07,ink:1.3},
  honeycomb:{shape:'honeycomb-core',layers:1,w:3.3,h:2.05,gap:0,bend:.14,cross:.05,round:.1,depth:.24,ink:1.25}
 };
 if(mini){for(const p of Object.values(profiles)){p.layers=1;p.gap=0;}Object.assign(profiles.cooling,{bend:.18,cross:.07,depth:.10});}
 let category=Object.hasOwn(profiles,hero.dataset.category)?hero.dataset.category:'cooling',previousCategory=null,queuedCategory=null,transitionStarted=0;
 const profileKeys=Object.keys(profiles),morphDuration=1900,cycleInterval=2200;let nextCycle=1100;
 const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 const grains=Array.from({length:130},()=>({u:random()*1.9-.95,v:random()*1.86-.93,a:.18+random()*.35,r:.35+random()*.5}));
 const boundsCache=new Map(),fitCache=new Map();let artCenterX=1,artCenterY=1,artWidth=1,artHeight=1;
 function modelPoint(u,v,layer,progress,profile,offset=0,t=0){
  if(profile.morph){const {from,to,mix:m}=profile.morph,depthFraction=profile.depth?offset/profile.depth:0,a=modelPoint(u,v,Math.min(layer,from.layers-1),progress,from,depthFraction*from.depth,t),b=modelPoint(u,v,Math.min(layer,to.layers-1),progress,to,depthFraction*to.depth,t);return {x:a.x+(b.x-a.x)*m,y:a.y+(b.y-a.y)*m,z:a.z+(b.z-a.z)*m};}
  let x=u*profile.w*Math.sqrt(1-v*v*profile.round),y=v*profile.h*Math.sqrt(1-u*u*profile.round);
  let z=profile.bend*Math.cos(u*1.85)-profile.cross*Math.cos(v*2.2)+layer*profile.gap+offset;
  if(profile.shape==='peeled-films')z+=Math.pow(Math.max(0,(u-.04)/.96),2)*(layer===1?1.32:.24);
  if(profile.shape==='porous-foam')z+=.065*Math.sin(u*5+(mini?0:t*.5))*Math.cos(v*3.2);
  if(profile.shape==='woven-mesh')z+=.016*Math.sin(u*30)*Math.sin(v*24);
  if(profile.shape==='rolled-foil'){const angle=(u+1)*Math.PI*.74-1.1;x=1.75*Math.sin(angle);y=v*profile.h;z=1.25*Math.cos(angle)+offset;}
  if(profile.shape==='corrugated-metal')z+=.46*Math.pow((1+Math.cos(u*Math.PI*10))*.5,3);
  const rx=.96+(mini?.13*Math.sin(t*.62):.035*Math.sin(t*.16)),ry=-.23+(mini?.21*Math.sin(t*.48):.045*Math.sin(t*.12)),rz=-.25+(mini?.045*Math.sin(t*.38):.025*Math.sin(t*.10));
  const y2=y*Math.cos(rx)-z*Math.sin(rx),z2=y*Math.sin(rx)+z*Math.cos(rx),x3=x*Math.cos(ry)+z2*Math.sin(ry),z3=-x*Math.sin(ry)+z2*Math.cos(ry),x4=x3*Math.cos(rz)-y2*Math.sin(rz),y4=x3*Math.sin(rz)+y2*Math.cos(rz),perspective=1+z3*.045;
  return {x:x4*perspective,y:y4*perspective,z:z3};
 }
 function fit(profile){
  if(profile.morph){const a=fit(profile.morph.from),b=fit(profile.morph.to),m=profile.morph.mix;return {scale:a.scale+(b.scale-a.scale)*m,x:a.x+(b.x-a.x)*m,y:a.y+(b.y-a.y)*m};}
  if(fitCache.has(profile.shape))return fitCache.get(profile.shape);
  let box=boundsCache.get(profile.shape);
  if(!box){
   box={left:Infinity,right:-Infinity,top:Infinity,bottom:-Infinity};
   for(let layer=0;layer<profile.layers;layer++)for(let row=0;row<=12;row++)for(let col=0;col<=16;col++)for(const offset of profile.depth?[0,-profile.depth]:[0]){
    const p=modelPoint(-1+col/8,-1+row/6,layer,1,profile,offset);
    box.left=Math.min(box.left,p.x);box.right=Math.max(box.right,p.x);box.top=Math.min(box.top,p.y);box.bottom=Math.max(box.bottom,p.y);
   }
   boundsCache.set(profile.shape,box);
  }
  const value={scale:Math.min(artWidth/(box.right-box.left),artHeight/(box.bottom-box.top)),x:(box.left+box.right)/2,y:(box.top+box.bottom)/2};fitCache.set(profile.shape,value);return value;
 }
 function point(u,v,layer,progress,profile,offset=0){
  const t=reduced.matches?0:elapsed/1000,p=modelPoint(u,v,layer,progress,profile,offset,t),f=fit(profile);
  const drift=mini?.28:document.body.classList.contains('materials-unified368')?.25:1;
  return {x:artCenterX+(p.x-f.x)*f.scale+(Math.sin(t*.22)*26+Math.cos(t*.11)*7)*drift,y:artCenterY+(p.y-f.y)*f.scale+Math.sin(t*.18)*17*drift,z:p.z};
 }
 function pathFor(layer,progress,profile,v0=-1,v1=1){
  const path=new Path2D();let p=point(-1,v0,layer,progress,profile);path.moveTo(p.x,p.y);
  for(let i=1;i<=samples;i++){p=point(-1+2*i/samples,v0,layer,progress,profile);path.lineTo(p.x,p.y);}
  for(let i=1;i<=samples/2;i++){p=point(1,v0+(v1-v0)*i/(samples/2),layer,progress,profile);path.lineTo(p.x,p.y);}
  for(let i=samples-1;i>=0;i--){p=point(-1+2*i/samples,v1,layer,progress,profile);path.lineTo(p.x,p.y);}
  for(let i=samples/2-1;i>=0;i--){p=point(-1,v0+(v1-v0)*i/(samples/2),layer,progress,profile);path.lineTo(p.x,p.y);}
  path.closePath();return path;
 }
 function edgeFor(layer,progress,profile,v){const path=new Path2D();for(let i=0;i<=samples;i++){const p=point(-1+2*i/samples,v,layer,progress,profile);if(i===0)path.moveTo(p.x,p.y);else path.lineTo(p.x,p.y);}return path;}
 function surfaceLine(points,layer,progress,profile){const path=new Path2D();points.forEach(([u,v],i)=>{const p=point(u,v,layer,progress,profile);if(i)path.lineTo(p.x,p.y);else path.moveTo(p.x,p.y);});return path;}
 function sideWall(layer,progress,profile){
  const boundary=[];for(let i=0;i<=40;i++)boundary.push([-1+i/20,1]);for(let i=1;i<=20;i++)boundary.push([1,1-i/10]);
  const path=new Path2D();boundary.forEach(([u,v],i)=>{const p=point(u,v,layer,progress,profile);if(i)path.lineTo(p.x,p.y);else path.moveTo(p.x,p.y);});
  for(let i=boundary.length-1;i>=0;i--){const p=point(...boundary[i],layer,progress,profile,-profile.depth);path.lineTo(p.x,p.y);}path.closePath();
  ctx.fillStyle='rgba(90,139,158,.20)';ctx.fill(path);ctx.strokeStyle='rgba(158,207,222,.24)';ctx.lineWidth=.6;ctx.stroke(path);
 }
 function details(layer,progress,profile,t){
  if(profile.shape==='cooling-channels'){
   const uv=[];for(let row=0;row<6;row++){const dir=row%2?-1:1,v=-.66+row*.24;for(let i=0;i<=30;i++)uv.push([dir*(-.78+1.56*i/30),v]);if(row<5)for(let i=1;i<=12;i++){const a=-Math.PI/2+i*Math.PI/12;uv.push([dir*(.78+.105*Math.cos(a)),v+.12+.12*Math.sin(a)]);}}
   ctx.strokeStyle='rgba(140,206,220,.25)';ctx.lineWidth=1.15;ctx.stroke(surfaceLine(uv,layer,progress,profile));
  }else if(profile.shape==='thermal-pads'){
   for(let band=-1;band<=1;band++){const uv=Array.from({length:45},(_,i)=>{const u=-.86+1.72*i/44;return[u,band*.42+.065*Math.sin(u*4-t*.65)];});ctx.strokeStyle='rgba(150,218,223,.25)';ctx.lineWidth=1.1;ctx.stroke(surfaceLine(uv,layer,progress,profile));}
  }else if(profile.shape==='woven-mesh'){
   for(let axis=0;axis<2;axis++){const strands=axis?36:64;ctx.strokeStyle=axis?'rgba(190,224,234,.30)':'rgba(145,194,211,.24)';ctx.lineWidth=axis?.65:.55;for(let strand=0;strand<=strands;strand++){const fixed=-.96+1.92*strand/strands,uv=Array.from({length:33},(_,i)=>{const s=-.98+1.96*i/32;return axis?[s,fixed]:[fixed,s];});ctx.stroke(surfaceLine(uv,layer,progress,profile));}}
  }else if(profile.shape==='peeled-films'){
   ctx.strokeStyle='rgba(214,237,244,.32)';ctx.lineWidth=.8;ctx.stroke(surfaceLine(Array.from({length:41},(_,i)=>[.76,-.94+1.88*i/40]),layer,progress,profile));
   ctx.strokeStyle='rgba(187,225,236,.10)';for(const v of[-.4,.38])ctx.stroke(edgeFor(layer,progress,profile,v));
  }else if(profile.shape==='rolled-foil'){
   ctx.strokeStyle='rgba(211,237,245,.26)';ctx.lineWidth=.8;
   for(const u of[-.98,-.78,.82,.98])ctx.stroke(surfaceLine(Array.from({length:37},(_,i)=>[u,-.98+i*1.96/36]),layer,progress,profile));
  }else if(profile.shape==='corrugated-metal'){
   ctx.strokeStyle='rgba(201,234,244,.4)';ctx.lineWidth=.75;
   for(let ridge=0;ridge<=20;ridge++){const u=-1+ridge/10;ctx.stroke(surfaceLine(Array.from({length:25},(_,i)=>[u,-.98+i*1.96/24]),layer,progress,profile));}
  }else if(profile.shape==='honeycomb-core'){
   ctx.fillStyle='rgba(7,29,42,.35)';ctx.strokeStyle='rgba(181,220,232,.38)';ctx.lineWidth=.85;
   for(let row=0;row<8;row++)for(let col=0;col<17;col++){const u=-.88+col*.108+(row%2)*.054,v=-.83+row*.235;if(u>.94)continue;const uv=Array.from({length:7},(_,i)=>[u+Math.cos(i*Math.PI/3)*.057,v+Math.sin(i*Math.PI/3)*.132]),cell=surfaceLine(uv,layer,progress,profile);cell.closePath();ctx.fill(cell);ctx.stroke(cell);}
  }else if(profile.shape==='porous-foam'){
   ctx.fillStyle='rgba(4,25,37,.45)';ctx.strokeStyle='rgba(160,206,216,.25)';ctx.lineWidth=.55;
   for(let row=0;row<11;row++)for(let col=0;col<22;col++){const u=-.9+col*.084+(row%2)*.028,v=-.86+row*.167,r=.014+(row+col)%3*.0015,uv=Array.from({length:11},(_,i)=>[u+Math.cos(i*Math.PI/5)*r,v+Math.sin(i*Math.PI/5)*r*1.6]),pore=surfaceLine(uv,layer,progress,profile);pore.closePath();ctx.fill(pore);ctx.stroke(pore);}
  }
 }
 function render(profile,opacity,progress,t){
  if(opacity<=0)return;ctx.save();
  const sources=profile.morph?[{profile:profile.morph.from,weight:1-profile.morph.mix},{profile:profile.morph.to,weight:profile.morph.mix}]:[{profile,weight:1}],layerCount=Math.max(...sources.map(source=>source.profile.layers)),presence=(layer,test=()=>true)=>sources.reduce((sum,source)=>sum+(layer<source.profile.layers&&test(source.profile,layer)?source.weight:0),0),intro=.7+progress*.3;
  for(let layer=0;layer<layerCount;layer++){
   const layerOpacity=opacity*presence(layer);
   if(layerOpacity<=.00001)continue;
   ctx.globalAlpha=opacity*intro*presence(layer,p=>p.depth>0);if(profile.depth)sideWall(layer,progress,profile);
   const shape=pathFor(layer,progress,profile),left=point(-1,1,layer,progress,profile),right=point(1,-1,layer,progress,profile),surface=ctx.createLinearGradient(left.x,left.y,right.x,right.y);
   surface.addColorStop(0,'rgba(77,119,142,.035)');surface.addColorStop(.4,'rgba(80,130,155,.11)');surface.addColorStop(.72,'rgba(126,169,190,.20)');surface.addColorStop(1,'rgba(181,210,223,.25)');
   ctx.globalAlpha=Math.min(1,layerOpacity*(.7+progress*.3)*profile.ink);ctx.fillStyle=surface;ctx.fill(shape);ctx.globalAlpha=layerOpacity*(.7+progress*.3);ctx.lineWidth=.65;ctx.strokeStyle='rgba(154,200,220,.18)';ctx.stroke(shape);
   const reflection=ctx.createLinearGradient(left.x,left.y,right.x,right.y);reflection.addColorStop(0,'rgba(218,243,251,0)');reflection.addColorStop(.52,'rgba(218,243,251,.035)');reflection.addColorStop(.84,'rgba(218,243,251,.12)');reflection.addColorStop(1,'rgba(218,243,251,.02)');
   if(!mini){const lightShift=Math.sin(t*.7+layer*.14)*.42;ctx.fillStyle=reflection;ctx.fill(pathFor(layer,progress,profile,-.23+lightShift,-.15+lightShift));}
   const rim=ctx.createLinearGradient(width*.38,0,width,0);rim.addColorStop(0,'rgba(190,226,241,0)');rim.addColorStop(.48,'rgba(190,226,241,.19)');rim.addColorStop(1,'rgba(216,239,248,.4)');ctx.strokeStyle=rim;ctx.lineWidth=.85;ctx.stroke(edgeFor(layer,progress,profile,-1));ctx.stroke(edgeFor(layer,progress,profile,1));
   ctx.globalAlpha=opacity*intro*presence(layer,p=>p.shape==='cooling-channels');ctx.lineWidth=.45;ctx.strokeStyle='rgba(190,226,241,.055)';for(const v of[-.6,-.2,.2,.6])ctx.stroke(edgeFor(layer,progress,profile,v));
   for(const source of sources){if(layer>=source.profile.layers||source.weight<=.00001||(layer!==source.profile.layers-1&&source.profile.shape!=='peeled-films'))continue;ctx.globalAlpha=opacity*intro*source.weight;details(layer,progress,{...profile,shape:source.profile.shape},mini?0:t);}
   const grainWeight=presence(layer,(p,i)=>p.layers>1&&i===p.layers-1);ctx.globalAlpha=opacity*intro*grainWeight;
   if(grainWeight>.00001)for(const grain of grains){const p=point(grain.u,grain.v,layer,progress,profile),hush=mini?1:scene.compactViewport313.matches ? .75 :Math.max(0,Math.min(1,(p.x/width-.43)/.3));ctx.fillStyle=`rgba(196,228,241,${grain.a*hush*.65})`;ctx.beginPath();ctx.arc(p.x,p.y,grain.r,0,Math.PI*2);ctx.fill();}
  }
  ctx.restore();
 }
 function draw(){
  const raw=Math.min(1,elapsed/1200),progress=reduced.matches||mini?1:1-Math.pow(1-raw,4),t=reduced.matches?0:elapsed/1000*(mini?2:1),phase=previousCategory?Math.min(1,(elapsed-transitionStarted)/morphDuration):1,mix=phase*phase*phase*(phase*(phase*6-15)+10);
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);
  if(previousCategory&&phase<1){const from=profiles[previousCategory],to=profiles[category],profile={...to,morph:{from,to,mix}};for(const key of ['layers','w','h','gap','bend','cross','round','depth','ink'])profile[key]=from[key]+(to[key]-from[key])*mix;render(profile,1,progress,t);}else{render(profiles[category],1,progress,t);previousCategory=null;}
  scene.dataset.motion=mini?'whole-product-float':'horizontal-vertical-drift';scene.dataset.rotation=mini?'three-axis-perspective':'fixed';scene.dataset.scaleRatio=mini?'0.84':scene.compactViewport313?.matches?'0.82':'0.60';scene.dataset.sceneCategory=category;scene.dataset.shape=profiles[category].shape;scene.dataset.transition=previousCategory?'surface-morph':'settled';scene.dataset.landingCycle=String(!mini&&hero.dataset.materialLanding368==='true');if(mini)stage.dataset.category=category;
  scene.dataset.state=reduced.matches?'static':paused?'paused':running()?'running':visible?'settled':'offscreen';scene.dataset.running=String(running());scene.dataset.elapsed=String(Math.round(elapsed));scene.dataset.morphFrom=previousCategory||'';scene.dataset.morphProgress=mix.toFixed(3);scene.dataset.cycleInterval=String(cycleInterval);scene.dataset.firstTransition='1100';
  scene.dataset.transitionStyle=mini?'fixed-subject-volume-382':'continuous-layer-and-texture-377';scene.dataset.morphDuration=mini?'0':String(morphDuration);scene.dataset.queuedCategory=queuedCategory||'';
 }
 const canAnimate=()=>!disposed&&visible&&!paused&&!document.hidden&&document.hasFocus()&&!reduced.matches&&!document.body.classList.contains('motion-passive');
 const running=()=>canAnimate();
 function tick(now){frame=0;if(!running())return;const interval=innerWidth<550?50:1000/30;if(!last||now-last>=interval){if(last)elapsed+=Math.min(100,now-last);last=now;if(queuedCategory&&(!previousCategory||elapsed-transitionStarted>=morphDuration)){const next=queuedCategory;queuedCategory=null;previousCategory=null;beginMorph(next);}if(!mini&&hero.dataset.materialLanding368==='true'&&elapsed>=nextCycle){beginMorph(profileKeys[(profileKeys.indexOf(category)+1)%profileKeys.length]);nextCycle+=cycleInterval;}draw();}if(running())frame=requestAnimationFrame(tick);}
 function sync(){cancelAnimationFrame(frame);frame=0;last=0;control.hidden=reduced.matches;if(reduced.matches)previousCategory=null;draw();if(running())frame=requestAnimationFrame(tick);scene.dataset.running=String(running());}
 function beginMorph(next){if(!Object.hasOwn(profiles,next))return;if(mini){category=next;previousCategory=null;queuedCategory=null;return;}if(next===category){queuedCategory=null;return;}if(canAnimate()&&previousCategory&&elapsed-transitionStarted<morphDuration){queuedCategory=next;return;}queuedCategory=null;previousCategory=canAnimate()?category:null;category=next;transitionStarted=elapsed;}
 function categoryChange(event){beginMorph(event.detail?.category||hero.dataset.category);sync();}
 for(const button of document.querySelectorAll('[data-filter]'))button.addEventListener('click',()=>{beginMorph(button.dataset.filter);sync();},{capture:true});
 function resize(){
  const rect=scene.getBoundingClientRect();width=Math.max(1,rect.width);height=Math.max(1,rect.height);
  const compact=(scene.compactViewport313??=matchMedia('(max-width:800px)')).matches;
  if(mini){artCenterX=width*.5;artCenterY=height*.5;artWidth=Math.max(80,width-24);artHeight=height*.84;}
  else if(document.body.classList.contains('materials-unified368')){artCenterX=width*.5;artCenterY=height*.48;artWidth=Math.max(100,width-28);artHeight=height*.74;}
  else if(compact){artCenterX=width*.5;artCenterY=height*.52;artWidth=Math.max(150,width-56);artHeight=height*.76;}
  else{
   const content=Math.min(width*.88,1280),gutter=(width-content)/2,gap=Math.max(64,Math.min(96,width*.06)),column=(content-gap)/2,copy=hero.querySelector('.interior-hero-copy')?.getBoundingClientRect();
   artWidth=Math.max(180,content*.57);artHeight=Math.min(height*.63,490);artCenterX=width*.71;
   artCenterY=height*.53;
  }
  fitCache.clear();scene.dataset.layout=mini?'product-menu-miniature':'large-morphing-material-hero';scene.dataset.artBox=[artCenterX,artCenterY,artWidth,artHeight].map(v=>v.toFixed(1)).join(',');
  dpr=Math.min(devicePixelRatio||1,width<700?1.25:1.5,Math.sqrt(2000000/(width*height)));canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);draw();
 }
 control.addEventListener('click',()=>{paused=!paused;control.setAttribute('aria-pressed',String(paused));control.setAttribute('aria-label',paused?labels.play:labels.pause);control.querySelector('path').setAttribute('d',paused?'m9 6 9 6-9 6Z':'M9 6v12M15 6v12');sync();});
 resize();const sizeObserver=new ResizeObserver(resize);sizeObserver.observe(scene);const copyNode=hero.querySelector('.interior-hero-copy');if(copyNode)sizeObserver.observe(copyNode);const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:.01});intersection.observe(scene);
 document.addEventListener('materials:category-change',categoryChange);document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);addEventListener('site:motion-owner-change',sync);addEventListener('focus',sync);addEventListener('blur',sync);addEventListener('pageshow',sync);
 addEventListener('pagehide',event=>{if(event.persisted)return;disposed=true;cancelAnimationFrame(frame);sizeObserver.disconnect();intersection.disconnect();document.removeEventListener('materials:category-change',categoryChange);document.removeEventListener('visibilitychange',sync);reduced.removeEventListener('change',sync);removeEventListener('site:motion-owner-change',sync);removeEventListener('focus',sync);removeEventListener('blur',sync);removeEventListener('pageshow',sync);},{once:true});sync();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>initMaterialsStage313(),{once:true});else initMaterialsStage313();
