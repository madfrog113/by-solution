import './workflow-clean369.js?v=373';
const root=document.querySelector('[data-workflow-intro371]'),panel=root?.querySelector('.source-crystal366');
if(panel){
 const reduced=matchMedia('(prefers-reduced-motion:reduce)'),svg=panel.querySelector('.workflow-clean369'),tabs=[...panel.querySelectorAll('[role=tab]')],center=panel.querySelector('.source-flow-center252'),layout=root.querySelector('.source-flow-layout252'),copy=[...root.querySelector('.source-flow-copy252').children],animations=new Set();
 let rail=svg?.querySelector('.workflow-clean369-rail');
 const ns='http://www.w3.org/2000/svg',defs=document.createElementNS(ns,'defs'),gradient=document.createElementNS(ns,'linearGradient');gradient.id='workflow371-silver';gradient.setAttribute('x1','15%');gradient.setAttribute('y1','5%');gradient.setAttribute('x2','80%');gradient.setAttribute('y2','95%');for(const [offset,color]of [['0%','#fbfeff'],['20%','#d8e8ef'],['46%','#8caebb'],['67%','#eff8fb'],['87%','#c7dce5'],['100%','#9ab9c8']]){const stop=document.createElementNS(ns,'stop');stop.setAttribute('offset',offset);stop.setAttribute('stop-color',color);gradient.append(stop);}defs.append(gradient);svg?.prepend(defs);rail?.setAttribute('stroke','url(#workflow371-silver)');
 // Real arc paths have exact end caps; no dashed-circle remainder or offset halo.
 gradient.setAttribute('gradientUnits','userSpaceOnUse');for(const [key,value]of Object.entries({x1:160,y1:120,x2:440,y2:480}))gradient.setAttribute(key,value);
 const rotor=document.createElementNS(ns,'g');rotor.classList.add('workflow416-rotor');
 const arc=offset=>{const shape=document.createElementNS(ns,'path'),r=183,start=offset*Math.PI/180,end=(offset+140)*Math.PI/180;shape.setAttribute('d','M '+(300+r*Math.cos(start)).toFixed(3)+' '+(300+r*Math.sin(start)).toFixed(3)+' A 183 183 0 0 1 '+(300+r*Math.cos(end)).toFixed(3)+' '+(300+r*Math.sin(end)).toFixed(3));shape.setAttribute('fill','none');shape.setAttribute('stroke','url(#workflow371-silver)');shape.setAttribute('stroke-width','14');shape.setAttribute('stroke-linecap','round');shape.classList.add('workflow-clean369-rail','workflow419-arc');return shape;};
 const first=arc(0),second=arc(180);rotor.append(first,second);rail.replaceWith(rotor);rail=first;
 root.classList.add('workflow-intro371-ready');panel.dataset.workflowStyle='clean-metal-arches-419';tabs.forEach((tab,i)=>tab.dataset.entranceOrder=String(i+1));
 for(const [kind,label]of [['country',center.querySelector('.workflow-country277')],['name',center.querySelector('.workflow-name277')]]){
  if(!label)continue;const value=label.textContent,visual=document.createElement('span'),spoken=document.createElement('span');visual.setAttribute('aria-hidden','true');spoken.className='sr-only';spoken.textContent=value;
  Array.from(value).forEach((letter,i)=>{const glyph=document.createElement('span');glyph.className='workflow387-glyph';glyph.textContent=letter;glyph.dataset.letter=letter;if(kind==='name'&&(i===0||i===4))glyph.dataset.initial='true';glyph.style.setProperty('--letter-rise',(kind==='name'&&(i===0||i===4)?4.2:(kind==='name'?1.3:.75))+'px');glyph.style.setProperty('--letter-tilt',(i%2?1:-1)*(kind==='name'&&(i===0||i===4)?4.0:.6)+'deg');glyph.style.setProperty('--letter-time',(3.2+(i%4)*.35)+'s');glyph.style.setProperty('--letter-delay',(-i*.43)+'s');visual.append(glyph);});label.replaceChildren(visual,spoken);
 }
 panel.dataset.coreMotion='rotating-arches-after-letter-assembly-416';root.dataset.letterAssembly387='pending';
 let started=false,finished=false;let entranceObserver;
 function finish(){if(finished)return;finished=true;center.querySelectorAll('[data-initial]').forEach(g=>g.dataset.assembled='true');for(const animation of animations)animation.cancel();animations.clear();root.dataset.workflowIntro371='complete';root.dataset.letterAssembly387='complete';root.dispatchEvent(new Event('workflow:intro371-complete'));entranceObserver?.disconnect();}
 function animate(node,frames,options){if(!node)return Promise.resolve();const a=node.animate(frames,{fill:'both',easing:'cubic-bezier(.16,1,.3,1)',...options,duration:options.duration*1.4,delay:(options.delay||0)*1.2});animations.add(a);return a.finished.catch(()=>{});}
 function enter(){if(started||finished)return;started=true;if(reduced.matches||document.body.classList.contains('motion-passive')){finish();return;}root.dataset.workflowIntro371='revealing';root.dataset.letterAssembly387='assembling';
  const sequence=[],letterArrivals=[];
  sequence.push(animate(layout,[{opacity:0,translate:'0px 28px'},{opacity:1,translate:'0px 0px'}],{duration:700}));
  sequence.push(animate(rotor,[{opacity:0},{opacity:1}],{duration:600,delay:60}));
  for(const [i,glyph]of [...center.querySelectorAll('.workflow387-glyph')].entries()){
   const reach=Math.min(1,panel.clientWidth/600),country=Boolean(glyph.closest('.workflow-country277')),localIndex=country?i:i-5,count=country?5:8,dx=Math.round((localIndex-(count-1)/2)*10*reach),dy=Math.round((18+(localIndex%3)*4)*reach),spin=localIndex%2?6:-6,initialScale=glyph.dataset.initial==='true'?9.2:3.0;
   const arrival=animate(glyph,[{opacity:0,transform:'translate('+dx+'px,'+dy+'px) scale('+initialScale+') rotate('+spin+'deg)'},{offset:.12,opacity:.8},{offset:.90,opacity:1,easing:'cubic-bezier(.3,0,.2,1)',transform:'translate('+(dx*.10)+'px,'+(dy*.10)+'px) scale(1.28) rotate('+(spin*.08)+'deg)'},{opacity:1,transform:'translate(0,0) scale(1) rotate(0deg)'}],{duration:700,delay:Math.min(i*8,80),easing:'linear'});sequence.push(arrival);letterArrivals.push(arrival);arrival.then(()=>{glyph.dataset.assembled='true';});
  }
  tabs.forEach((tab,i)=>{const selected=tab.getAttribute('aria-selected')==='true';sequence.push(animate(tab,[{opacity:0,scale:'.24',easing:'cubic-bezier(.22,.61,.3,1)'},{offset:.22,opacity:1,scale:selected?'1':'.9',easing:'ease-out'},{offset:.58,opacity:1,scale:selected?'1.50':'1',easing:'ease-in-out'},{opacity:1,scale:'1'}],{duration:selected?1500:650,delay:selected?0:100+i*80,easing:'linear'}));if(selected)sequence.push(animate(tab.querySelector('.workflow-figure252'),[{scale:'1'},{offset:.58,scale:'1.30'},{scale:'1'}],{duration:1500,easing:'ease-in-out'}));});
  copy.forEach((node,i)=>sequence.push(animate(node,[{opacity:0,translate:'0px 20px'},{opacity:1,translate:'0px 0px'}],{duration:650,delay:80+i*100})));
  Promise.all(letterArrivals).then(()=>{if(!finished)root.dataset.letterAssembly387='complete';});
  Promise.all(sequence).then(finish);
 }
 if(reduced.matches||!('IntersectionObserver'in window)||!Element.prototype.animate)finish();else{entranceObserver=new IntersectionObserver(([entry])=>{if(entry.isIntersecting)enter();},{threshold:.38,rootMargin:'0px 0px -12% 0px'});entranceObserver.observe(panel);}
 const selectionAnimations=new Map(),iconAnimations=new Map();
 function syncCenter(){if(!root.classList.contains('workflow-running252')||reduced.matches||document.hidden){for(const a of [...selectionAnimations.values(),...iconAnimations.values()])a.cancel();selectionAnimations.clear();iconAnimations.clear();}}
 const runningObserver=new MutationObserver(syncCenter);runningObserver.observe(root,{attributes:true,attributeFilter:['class']});
 function pop(tab){
  if(!finished||reduced.matches||document.body.classList.contains('motion-passive'))return;
  selectionAnimations.get(tab)?.cancel();
  iconAnimations.get(tab)?.cancel();const icon=tab.querySelector('.workflow-figure252');if(icon){const ia=icon.animate([{scale:'1',easing:'cubic-bezier(.22,.61,.3,1)'},{offset:.58,scale:'1.30',easing:'ease-in-out'},{scale:'1'}],{duration:1500,easing:'linear'});iconAnimations.set(tab,ia);ia.finished.catch(()=>{}).finally(()=>{if(iconAnimations.get(tab)===ia)iconAnimations.delete(tab);});}
  const a=tab.animate([{scale:'1',easing:'cubic-bezier(.22,.61,.3,1)'},{offset:.58,scale:'1.50',easing:'ease-in-out'},{scale:'1'}],{duration:1500,easing:'linear'});
  selectionAnimations.set(tab,a);tab.dataset.popCount=String(Number(tab.dataset.popCount||0)+1);
  a.finished.catch(()=>{}).finally(()=>{if(selectionAnimations.get(tab)===a)selectionAnimations.delete(tab);});
 }
 const selectedObserver=new MutationObserver(records=>{for(const record of records){const tab=record.target;if(tab.getAttribute('aria-selected')==='true')pop(tab);else{selectionAnimations.get(tab)?.cancel();selectionAnimations.delete(tab);iconAnimations.get(tab)?.cancel();iconAnimations.delete(tab);}}});
 tabs.forEach(tab=>{selectedObserver.observe(tab,{attributes:true,attributeFilter:['aria-selected']});tab.addEventListener('click',()=>{if(tab.getAttribute('aria-selected')==='true')pop(tab);});});
 reduced.addEventListener('change',syncCenter);document.addEventListener('visibilitychange',syncCenter);
 addEventListener('pagehide',()=>{selectedObserver.disconnect();runningObserver.disconnect();for(const a of [...selectionAnimations.values(),...iconAnimations.values()])a.cancel();},{once:true});
 root.addEventListener('focusin',finish,{once:true});root.addEventListener('pointerdown',finish,{once:true});reduced.addEventListener('change',()=>{if(reduced.matches)finish();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&started)finish();});addEventListener('site:motion-owner-change',()=>{if(document.body.classList.contains('motion-passive'))finish();});addEventListener('pagehide',()=>{finish();entranceObserver?.disconnect();},{once:true});
}
