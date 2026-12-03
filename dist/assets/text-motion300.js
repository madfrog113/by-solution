// An authored sourcing statement, then restrained section entrances. No scroll loop.
function initTextMotion300(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),groups=[],live=new Set();
 if(!Element.prototype.animate||!('IntersectionObserver' in window))return;
 const small=()=>innerWidth<600;
 const own=element=>{element.classList.remove('brand-heading','brand-copy');element.classList.add('motion300-managed');};
 function pieces(heading){
  own(heading);
  const existing=[...heading.querySelectorAll('.motion-text')];
  if(existing.length)return existing.map(line=>{const span=document.createElement('span');span.className='motion300-piece';span.append(...line.childNodes);line.append(span);return span;});
  const direct=[...heading.children];
  if(direct.length&&direct.every(node=>node.tagName==='SPAN'))return direct.map(line=>{const span=document.createElement('span');span.className='motion300-piece';span.append(...line.childNodes);line.append(span);return span;});
  const lines=heading.innerHTML.split(/<br\s*\/?\s*>/i);heading.replaceChildren();
  return lines.map((html,i)=>{const line=document.createElement('span'),span=document.createElement('span');line.className='motion300-line';span.className='motion300-piece';span.innerHTML=html;line.append(span);if(i)heading.append(document.createTextNode('\n'));heading.append(line);return span;});
 }
 function group(anchor,items){if(anchor&&items.length)groups.push({anchor,items,seen:false});}
 function heading(selector,style='soft',follow=[]){
  for(const element of document.querySelectorAll(selector)){
   const items=pieces(element).map((node,i)=>({node,style,delay:i*110,order:i}));
   for(const node of follow.flatMap(s=>[...element.parentElement.querySelectorAll(s)])){own(node);items.push({node,style:'copy',delay:180,order:0});}
   group(element,items);
  }
 }
 heading('.hero295-copy h1','soft',['.hero295-intro']);
 heading('.source-flow-heading252','opposed');
 heading('.workshop-heading h2','soft');
 // Parent components continue their own icon/category behavior; only text enters.
 for(const node of document.querySelectorAll('.workshop-heading>p')){own(node);group(node,[{node,style:'copy',delay:120,order:0}]);}
 for(const [i,node] of [...document.querySelectorAll('.workshop-card h3')].entries())group(node,[{node,style:'copy',delay:i*65,order:0}]);
 heading('.equipment-gallery-heading h2','left');
 for(const node of document.querySelectorAll('.equipment-gallery-heading>p'))group(node,[{node,style:'copy',delay:120,order:0}]);
 for(const node of document.querySelectorAll('.equipment-guidance-heading.motion-enter,.equipment-support-grid>.motion-enter'))node.classList.add('motion300-static-parent');
 heading('#equipment-guidance-title253','opposed');
 for(const [i,node] of [...document.querySelectorAll('.equipment-support-grid h3')].entries())group(node,[{node,style:'copy',delay:i*65,order:0}]);
 // Material category changes already have a native transition; enter the first view only.
 const material=document.querySelector('.material-category-hero');
 if(material){
  const items=[...material.querySelectorAll('h1,.interior-lead,.material-opening-description')].map((node,i)=>{own(node);return {node,style:i?'copy':'soft',delay:i*100,order:0};});group(material.querySelector('h1'),items);
 }
 function settle(){for(const animation of live)animation.cancel();live.clear();}
 function play(record){
  if(record.seen)return;record.seen=true;record.anchor.dataset.motion300='seen';
  if(reduced.matches||document.hidden||document.querySelector('.hero295-pause[aria-pressed="true"]')){record.anchor.dataset.motion300='static';return;}
  record.anchor.dataset.motion300='entering';const started=[];
  for(const {node,style,delay,order} of record.items){
   const direction=style==='opposed'?(order%2?1:-1):style==='left'?-1:0;
   const x=direction*(small()?14:28),y=style==='copy'?7:style==='soft'?9:0;
   const blur=style==='soft'?(small()?1.4:2.4):0,duration=style==='copy'?620:style==='soft'?1050:820;
   const animation=node.animate([{opacity:style==='copy'?.38:.22,transform:'translate3d('+x+'px,'+y+'px,0)',filter:'blur('+blur+'px)'},{opacity:1,transform:'translate3d(0,0,0)',filter:'blur(0)'}],{duration,delay,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
   live.add(animation);started.push(animation);animation.finished.then(()=>live.delete(animation),()=>live.delete(animation));
  }
  Promise.allSettled(started.map(animation=>animation.finished)).then(()=>{record.anchor.dataset.motion300='complete';});
 }
 const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){const record=groups.find(item=>item.anchor===entry.target);if(record)play(record);observer.unobserve(entry.target);}},{threshold:.15,rootMargin:'0px 0px -7% 0px'});
 groups.forEach(record=>observer.observe(record.anchor));
 reduced.addEventListener('change',settle);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)settle();});
 document.addEventListener('materials:category-change',()=>{if(material)settle();});
 for(const button of document.querySelectorAll('.hero295-pause,.workshop-motion-toggle'))button.addEventListener('click',()=>queueMicrotask(()=>{if(button.getAttribute('aria-pressed')==='true')settle();}));
 addEventListener('pagehide',()=>{settle();observer.disconnect();},{once:true});
 document.documentElement.dataset.textMotion300='ready';
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initTextMotion300,{once:true});else initTextMotion300();
