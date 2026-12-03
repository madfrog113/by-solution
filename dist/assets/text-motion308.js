// One authored line sequence; native default content remains visible if JavaScript fails.
function initTextMotion308(){
 if(document.documentElement.dataset.textMotion304)return;
 // Category/search pages have their own single typography owner in materials304.js.
 if(document.body.classList.contains('materials301'))return;
 if(!Element.prototype.animate||!('IntersectionObserver' in window))return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),groups=[],live=new Set(),byAnchor=new Map();
 const small=()=>innerWidth<600;
 const own=element=>{element.classList.remove('brand-heading','brand-copy');element.classList.add('type304-managed');};
 const paused=()=>Boolean(document.querySelector('.hero295-pause[aria-pressed="true"],.workshop-motion-toggle[aria-pressed="true"]'));
 function wrap(line,masked){
  const span=document.createElement('span');span.className='type304-piece';span.append(...line.childNodes);line.append(span);
  if(masked)line.classList.add('type304-mask');
  return span;
 }
 function pieces(heading,masked){
  own(heading);
  const existing=[...heading.querySelectorAll('.motion-text')];
  if(existing.length)return existing.map(line=>wrap(line,masked));
  const direct=[...heading.children];
  if(direct.length&&direct.every(node=>node.tagName==='SPAN'))return direct.map(line=>wrap(line,masked));
  // Only authored BRs become rows; natural CJK/English wrapping stays inside each row.
  const rows=heading.innerHTML.split(/<br\s*\/?\s*>/i);heading.replaceChildren();
  return rows.map((html,i)=>{const line=document.createElement('span');line.className='type304-line';line.innerHTML=html;if(i)heading.append(document.createTextNode('\n'));heading.append(line);return wrap(line,masked);});
 }
 function add(anchor,items){
  if(!anchor||!items.length)return;
  const record={anchor,items,seen:false,version:0,animations:new Set()};groups.push(record);byAnchor.set(anchor,record);
 }
 function heading(selector,style,follow=[]){
  for(const element of document.querySelectorAll(selector)){
   const items=pieces(element,style==='mask').map((node,i)=>({node,style,delay:(style==='hero'?300:0)+Math.min(i*(style==='hero'?200:style==='mask'?100:110),300),order:i}));
   for(const node of follow.flatMap(selector=>[...element.parentElement.querySelectorAll(selector)])){own(node);items.push({node,style:style==='hero'?'hero-support':'copy',delay:style==='hero'?500:80,order:0});}
   add(element,items);
  }
 }
 heading('.hero295-home .hero295-copy h1','hero',['.hero295-intro']);
 heading('.hero295-equipment .hero295-copy h1,.hero295[data-hero295="equipment"] .hero295-copy h1','focus',['.hero295-intro']);
 // The workflow section has a coordinated left/right entrance in site-reveal308.
 // Service headlines share the site's short-title letter sequence.
 // The equipment gallery introduction rises together in site-reveal308.
 for(const node of document.querySelectorAll('.equipment-guidance-heading.motion-enter,.equipment-support-grid>.motion-enter'))node.classList.add('type304-static-parent');
 heading('#equipment-guidance-title253','rise');
 // Card labels and footer/forms stay immediately readable; the service diagrams own their motion.
 const clearMasks=record=>record.items.forEach(({node})=>node.parentElement?.classList.remove('type304-active-mask'));
 function settle(reason='static'){
  for(const record of groups){
   clearMasks(record);
   if(!record.animations.size)continue;
   record.version++;
   for(const animation of record.animations)animation.cancel();
   record.animations.clear();record.anchor.dataset.typeMotion304=reason;
  }
  live.clear();
 }
 function frames(style,order){
  if(style==='hero')return [{opacity:0,transform:`translate3d(${small()?-24:-50}px,0,0)`},{opacity:1,transform:'translate3d(0,0,0)'}];
  if(style==='hero-support')return [{opacity:0,transform:`translate3d(${small()?24:50}px,0,0)`},{opacity:1,transform:'translate3d(0,0,0)'}];
  if(style==='mask')return [{opacity:.5,transform:'translate3d(0,88%,0)'},{opacity:1,transform:'translate3d(0,0,0)'}];
  if(style==='opposed'){const x=(order%2?1:-1)*(small()?18:44);return [{opacity:.12,transform:`translate3d(${x}px,0,0)`},{opacity:1,transform:'translate3d(0,0,0)'}];}
  if(style==='focus')return [{opacity:.45,filter:`blur(${small()?.8:1.4}px)`,transform:'translate3d(0,6px,0)'},{opacity:1,filter:'blur(0)',transform:'translate3d(0,0,0)'}];
  if(style==='curtain')return [{opacity:.12,transform:`translate3d(${small()?-18:-36}px,0,0)`,clipPath:'inset(0 78% 0 0)'},{opacity:1,transform:'translate3d(0,0,0)',clipPath:'inset(0 0% 0 0)'}];
  return [{opacity:0,transform:`translate3d(0,${small()?24:40}px,0)`},{opacity:1,transform:'translate3d(0,0,0)'}];
 }
 function play(record){
  if(record.seen)return;record.seen=true;
  if(reduced.matches||document.hidden||paused()||document.body.classList.contains('motion-passive')){record.anchor.dataset.typeMotion304='static';return;}
  record.anchor.dataset.typeMotion304='entering';const version=++record.version,started=[];
  try{
   for(const {node,style,delay,order} of record.items){
    const slowEquipment=document.body.classList.contains('equipment-gallery-page')&&!record.anchor.closest('[data-hero295]');
    const duration=(style==='hero'||style==='hero-support'?1500:style==='mask'?1250:style==='opposed'?1000:style==='copy'?950:1200)*(slowEquipment?1.5:1);
    const scrollEntry=!record.anchor.closest('[data-hero295]');
    const animation=node.animate(frames(style,order),{duration:duration*(scrollEntry?1.4:1),delay:delay*(scrollEntry?1.2:1),easing:slowEquipment?'cubic-bezier(.25,.55,.35,1)':style==='hero'||style==='hero-support'?'cubic-bezier(.4,0,.2,1)':'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
    if(style==='mask')node.parentElement.classList.add('type304-active-mask');
    record.animations.add(animation);live.add(animation);started.push(animation);
    const cleanup=()=>{record.animations.delete(animation);live.delete(animation);node.parentElement?.classList.remove('type304-active-mask');};
    animation.finished.then(cleanup,cleanup);
   }
  }catch{for(const animation of record.animations)animation.cancel();record.animations.clear();clearMasks(record);record.anchor.dataset.typeMotion304='static';return;}
  Promise.allSettled(started.map(animation=>animation.finished)).then(()=>{if(record.version===version)record.anchor.dataset.typeMotion304='complete';});
 }
 const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){const record=byAnchor.get(entry.target);if(record)play(record);observer.unobserve(entry.target);}},{threshold:.12,rootMargin:'0px 0px -4% 0px'});
 groups.forEach(record=>observer.observe(record.anchor));
 addEventListener('blur',()=>settle('static'));
 document.addEventListener('site:reveal308-settle',()=>settle('static'));
 const preference=()=>settle('static');
 reduced.addEventListener('change',preference);
 const visibility=()=>{if(document.hidden)settle('static');};document.addEventListener('visibilitychange',visibility);
 const pauseObserver=new MutationObserver(()=>{if(paused())settle('static');});
 document.querySelectorAll('.hero295-pause,.workshop-motion-toggle').forEach(button=>pauseObserver.observe(button,{attributes:true,attributeFilter:['aria-pressed']}));
 const owner=()=>{if(document.body.classList.contains('motion-passive'))settle('static');};addEventListener('site:motion-owner-change',owner);
 addEventListener('pagehide',event=>{settle('static');if(event.persisted)return;observer.disconnect();pauseObserver.disconnect();reduced.removeEventListener('change',preference);document.removeEventListener('visibilitychange',visibility);removeEventListener('site:motion-owner-change',owner);});
 document.documentElement.dataset.textMotion304='ready';
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initTextMotion308,{once:true});else initTextMotion308();
