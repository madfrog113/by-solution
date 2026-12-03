// One entry owner for static content. Hero/category typography and scene clocks stay independent.
function initSiteReveal308(){
 if(document.documentElement.dataset.siteReveal308)return;
 document.documentElement.dataset.siteReveal308='ready';
 document.documentElement.dataset.reveal308Revision='385';
 document.documentElement.dataset.reveal308Style='wellang-rise';
 const main=document.querySelector('main');if(!main||!Element.prototype.animate||!('IntersectionObserver'in window))return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),records=[],byNode=new Map(),live=new Set(),orders=new WeakMap();
 const protectedScene='[data-hero295],.hero295,.china-equipment-map,#equipment-gallery,.equipment-gallery-track,.equipment-gallery-viewport,[data-equipment-gallery],.gallery-track,.gallery-rail,.workshop-stage,.regional-network-products,.map-products';
 const excludedText='header,footer,button,summary,dialog,[role="dialog"],table,[role="tab"],.site-menu,.product-jump,.sr-only,[data-workflow-intro371]';
 const composite='[data-reveal308-owner="universal-card"]';
 const paused=()=>Boolean(document.querySelector('.hero295-pause[aria-pressed="true"],.workshop-motion-toggle[aria-pressed="true"],.intro-motion-toggle[aria-pressed="true"],.material-art-toggle[aria-pressed="true"]'));
 const passive=()=>document.hidden||!document.hasFocus()||document.body.classList.contains('motion-passive');
 const small=()=>innerWidth<600;
 // These classes exclusively owned legacy entry effects; their interactive/scene modules remain loaded.
 for(const node of main.querySelectorAll('.motion-enter,.brand-visual')){
  if(node.closest(protectedScene))continue;
  node.classList.remove('motion-enter','brand-visual');
 }
 function own(node,type){
  node.dataset.reveal308Owner=type;
  if(type==='universal-text')node.classList.add('reveal308-heading');
  if(type==='universal-image')node.classList.add('reveal308-image');
 }
 function titlePieces(node){
  const label=node.textContent.trim();
  if(reduced.matches||label.length>64||node.querySelector('a,button,abbr,code')||!node.matches('h1,h2'))return [];
  const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT),texts=[],pieces=[];
  while(walker.nextNode())texts.push(walker.currentNode);
  const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter(document.documentElement.lang||'ko',{granularity:'grapheme'}):null;
  for(const text of texts){
   const fragment=document.createDocumentFragment();
   for(const word of text.textContent.split(/(\s+)/)){
    if(!word)continue;if(/^\s+$/.test(word)){fragment.append(document.createTextNode(word));continue;}
    const group=document.createElement('span');group.className='reveal308-word';if(/[\u1100-\u11ff\u3130-\u318f\uac00-\ud7af\u3400-\u9fff]/.test(word))group.classList.add('reveal308-cjk');group.setAttribute('aria-hidden','true');
    const glyphs=segmenter?[...segmenter.segment(word)].map(item=>item.segment):Array.from(word);
    for(const glyph of glyphs){const span=document.createElement('span');span.className='reveal308-char';span.textContent=glyph;group.append(span);pieces.push(span);}
    fragment.append(group);
   }
   text.replaceWith(fragment);
  }
  node.setAttribute('aria-label',label);return pieces;
 }
 let headingOrder=0,groupOrder=0,copyCount=0;
 function add(node,kind,pieces=[]){
  const anchor=kind==='image'?(node.closest('figure,.browse-picture,.product-media,.product-photo')||node):node;
  const parent=(kind==='card'?node.parentElement:node.closest('section,article,.product-overview'))||main,index=orders.get(parent)||0;orders.set(parent,index+1);
  const peers=kind==='card'?[...parent.children].filter(item=>item.dataset.group===node.dataset.group):[],cardIndex=Math.max(0,peers.indexOf(node));
  const record={node,anchor,kind,pieces,direction:(kind==='title'||kind==='small')?(headingOrder++%2?1:-1):-1,seen:false,inView:false,ready:kind!=='image'||node.complete,version:0,animation:null,delay:kind==='card'?Math.min((cardIndex%4)*140,420):kind==='small'?Math.min((index%4)*70,210):kind==='copy'?Math.min((index%4)*90,270):kind==='group'?Math.min((groupOrder++%4)*100,300):kind==='image'?Math.min((index%3)*120,240):0};
  records.push(record);byNode.set(node,record);
  if(kind==='image'&&!record.ready){node.addEventListener('load',()=>{record.ready=true;if(record.inView)play(record);},{once:true});node.addEventListener('error',()=>{record.ready=true;record.seen=true;node.dataset.reveal308State='static';observer.unobserve(node);},{once:true});}
  return record;
 }
 function card(node){
  if(!node||byNode.has(node)||!node.textContent.trim()||node.closest(protectedScene)||node.closest('dialog,[role="dialog"]'))return;
  own(node,'universal-card');
  for(const child of node.querySelectorAll('h1,h2,h3,h4,p,img')){child.classList.remove('brand-heading','brand-copy');own(child,'card-content');}
  return add(node,'card');
 }
 // Diagram and copy share the same gentle upward entrance, with one owner per item.
 const workflow=main.querySelector('.source-flow-layout252');
 if(workflow&&!workflow.closest('[data-workflow-intro371]')){
  const figure=workflow.querySelector('.source-cycle-panel252'),copy=workflow.querySelector('.source-flow-copy252');
  const parts=[figure,...(copy?[...copy.children]:[])].filter(Boolean);own(workflow,'workflow-group');
  for(const node of parts){own(node,'workflow-content');node.classList.remove('brand-heading','brand-copy');}
  for(const node of workflow.querySelectorAll('h1,h2,h3,h4,p')){own(node,'workflow-content');node.classList.remove('brand-heading','brand-copy');}
  if(innerWidth>900)add(workflow,'workflow',parts);else for(const node of parts)add(node,'workflow',[node]);
 }
 // The gallery introduction rises as one composition, with no competing text wipe.
 for(const node of main.querySelectorAll('.equipment-gallery-heading')){
  own(node,'gallery-heading');
  for(const child of node.querySelectorAll('h2,p')){child.classList.remove('brand-heading','brand-copy');own(child,'gallery-content');}
  add(node,'gallery');
 }
 // The gallery viewport enters as a whole; its internal track keeps its own clock.
 for(const node of main.querySelectorAll('.equipment-gallery-viewport')){own(node,'universal-gallery');add(node,'gallery');}
 // Move a card as one composition, independently of its internal icon, hover or scene clock.
 for(const node of main.querySelectorAll('.workshop-grid>.workshop-card,.equipment-support-grid>.adoption-card253,.catalog-grid>.catalog-card,.detail-columns>div,.process-list>li,.feature-list>li,.reference-model,.materials-guide-panel315'))card(node);
 for(const node of document.querySelectorAll('footer.footer315 .footer-heading,footer.footer315 .footer-block'))card(node);
 for(const node of main.querySelectorAll('h1,h2,h3,h4')){
  if(node.closest('[data-reveal308-owner="workflow-group"],[data-reveal308-owner="gallery-heading"]'))continue;
  if(node.closest(composite)){own(node,'card-content');continue;}
  if(!node.textContent.trim()){own(node,'empty-immediate');continue;}
  if(node.closest(excludedText)||node.querySelector('button,summary')){own(node,'control-immediate');continue;}
  if(node.closest('[role="tabpanel"]')){own(node,'component-immediate');continue;}
  if(node.matches('.type304-managed')||node.closest('.type304-managed')){own(node,'text308');continue;}
  if(document.body.classList.contains('materials301')&&node.closest('.material-category-hero')){own(node,'materials308');continue;}
  if(node.closest(protectedScene)){own(node,node.matches('.hero295-copy h1')?'text308':'scene-immediate');continue;}
  node.classList.remove('brand-heading','brand-copy');own(node,'universal-text');add(node,/^H[123]$/.test(node.tagName)?'title':'small',titlePieces(node));
 }
 // A process card now enters as one composition, like the main service cards.
 for(const link of main.querySelectorAll('.equipment-category-list>.equipment-category')){
  if(link.closest(protectedScene)||link.closest(excludedText))continue;
  card(link);
 }
 function copy(node){
  if(byNode.has(node)||!node.textContent.trim()||node.matches('.product-model,.catalog-empty301'))return;
  if(node.closest(composite)||node.closest('[data-reveal308-owner="workflow-group"]'))return;
  if(node.closest(excludedText)||node.closest(protectedScene)||node.closest('[role="tabpanel"],details,.material-category-hero,.type304-managed,[data-reveal308-owner="universal-group"]'))return;
  if(node.dataset.reveal308Owner)return;
  node.classList.remove('brand-copy');own(node,'universal-copy');add(node,'copy');copyCount++;
 }
 // Introductions and a bounded set of body explanations follow their own headings.
 for(const node of main.querySelectorAll('.product-summary>p:not(.product-model),.interior-hero-copy>.interior-description,.workshop-heading>p,.workshop-copy>.workshop-description,.equipment-guidance-heading>p:not(.adoption-eyebrow262),.adoption-card253>p'))copy(node);
 for(const section of main.querySelectorAll('.detail-section')){
  const first=[...section.querySelectorAll('p')].find(node=>!node.closest('table,details,dialog,[role="dialog"]'));
  if(first)copy(first);
 }
 for(const node of main.querySelectorAll('.detail-section .detail-columns>p:first-of-type,.detail-section .research-block>p:first-of-type,.detail-section .process-item>p:first-of-type,.detail-section li>p:first-of-type'))copy(node);
 // Remaining body paragraphs use a block fade; long text is never split into glyphs.
 for(const node of main.querySelectorAll('p'))copy(node);
 for(const image of main.querySelectorAll('img')){
  if(image.closest(composite)){own(image,'card-content');continue;}
  if(image.closest(protectedScene)||image.closest('dialog,[role="dialog"]')||image.getAttribute('aria-hidden')==='true'){own(image,'scene-immediate');continue;}
  own(image,'universal-image');add(image,'image');
 }
 const targets=record=>record.pieces.length?record.pieces:[record.node];
 const state=(record,value)=>{record.node.dataset.reveal308State=value;for(const node of record.pieces)node.dataset.reveal308State=value;};
 function clear(record){for(const node of targets(record))node.classList.remove('reveal308-active');live.delete(record);record.animation=null;}
 function finish(record,reason='static'){
  if(!record.animation)return;
  record.version++;record.animation.cancel();clear(record);state(record,reason);
 }
 function settle(){for(const record of [...live])finish(record);document.dispatchEvent(new Event('site:reveal308-settle'));}
 function keyframes(record,node=record.node){
  const style=getComputedStyle(node),opacity=Number.isFinite(Number(style.opacity))?Number(style.opacity):1;
  if(record.kind==='workflow'){
   const rest=style.translate==='none'?'0px 0px':style.translate;
   return [{opacity:0,translate:`0px ${small()?28:48}px`},{offset:.76,opacity:opacity*.96,translate:'0px 4px'},{opacity,translate:rest}];
  }
  if(record.kind==='title'||record.kind==='small'){
   return [{opacity:0,translate:`0px ${small()?24:44}px`},{opacity,translate:'0px 0px'}];
  }
  if(record.kind==='copy'||record.kind==='group'){
   return [{opacity:0,translate:`0px ${small()?20:32}px`},{opacity,translate:'0px 0px'}];
  }
  if(record.kind==='gallery'){
   return [{opacity:opacity*.08,translate:`0px ${small()?28:48}px`},{offset:.76,opacity:opacity*.96,translate:'0px 4px'},{opacity,translate:'0px 0px'}];
  }
  if(node.matches('.equipment-category,.adoption-card262'))return [{opacity:0,'--equipment383-y':small()?'32px':'56px'},{opacity,'--equipment383-y':'0px'}];
  if(record.kind==='card'&&node.matches('.workshop-card')){
   const rest=style.translate==='none'?'0px 0px':style.translate;
   return [{opacity:0,translate:`0px ${small()?32:56}px`},{opacity,translate:rest}];
  }
  if(record.kind==='card'||record.kind==='figure'){
   const rest=style.translate==='none'?'0px 0px':style.translate;
   return [{opacity:0,translate:`0px ${small()?28:48}px`},{opacity,translate:rest}];
  }
  const rest=style.translate==='none'?'0px 0px':style.translate;
  return [{opacity:0,translate:`0px ${small()?28:48}px`},{opacity,translate:rest}];
 }
 function play(record){
  if(record.seen||!record.ready)return;
  if(passive())return;
  if(reduced.matches||paused()||record.node.contains(document.activeElement)){record.seen=true;state(record,'static');observerFor(record).unobserve(record.node);return;}
  record.seen=true;observerFor(record).unobserve(record.node);state(record,'entering');
  const version=++record.version;
  try{
   const animations=[];
   record.animation={cancel(){for(const animation of animations)animation.cancel();}};
   for(const [i,node] of targets(record).entries()){
    const equipmentCard=node.matches('.equipment-category,.adoption-card262'),slowEquipment=document.body.classList.contains('equipment-gallery-page')&&!equipmentCard,baseDuration=equipmentCard?1450:record.kind==='workflow'?1700:record.kind==='title'?1150:record.kind==='small'?1050:record.kind==='copy'||record.kind==='group'?1100:record.kind==='gallery'?1450:record.kind==='card'?1450:1300;
    const animation=node.animate(keyframes(record,node),{duration:baseDuration*(slowEquipment?1.4:1)*1.4,delay:(record.delay+(record.kind==='workflow'?Math.min(i*110,330):record.kind==='group'?Math.min(i*90,180):record.kind==='title'&&record.pieces.length?Math.min(i*25,480):0))*1.2,easing:'cubic-bezier(.25,.55,.35,1)',fill:'backwards'});
    animation.finished.catch(()=>{});animations.push(animation);
   }
   record.animation.finished=Promise.all(animations.map(animation=>animation.finished));
   for(const node of targets(record))node.classList.add('reveal308-active');live.add(record);
   record.animation.finished.then(()=>{if(record.version!==version)return;clear(record);state(record,'complete');},()=>{if(record.version===version){clear(record);state(record,'static');}});
  }catch{record.animation?.cancel();clear(record);state(record,'static');}
 }
 const onEntries=entries=>{for(const entry of entries){const record=byNode.get(entry.target);if(!record)continue;record.inView=entry.isIntersecting;if(entry.isIntersecting)play(record);else if(record.animation)finish(record);}};
 const observer=new IntersectionObserver(onEntries,{threshold:.08,rootMargin:'0px 0px -8% 0px'});
 const createWorkflowObserver=()=>new IntersectionObserver(onEntries,{threshold:.08,rootMargin:`0px 0px -${Math.round(innerHeight*.30)}px 0px`});
 let workflowObserver=workflow?createWorkflowObserver():null,workflowHeight=innerHeight;
 const observerFor=record=>record.kind==='workflow'&&workflowObserver?workflowObserver:observer;
 const resizeWorkflow=()=>{if(!workflowObserver||Math.abs(innerHeight-workflowHeight)<2)return;workflowHeight=innerHeight;workflowObserver.disconnect();workflowObserver=createWorkflowObserver();for(const record of records)if(record.kind==='workflow'&&!record.seen){record.inView=false;workflowObserver.observe(record.node);}};
 addEventListener('resize',resizeWorkflow,{passive:true});
 function observeRecord(record){
  const box=record.node.getBoundingClientRect();
  state(record,!reduced.matches&&box.width>0&&box.top>=innerHeight*(record.kind==='workflow' ? .64 : .88)?'pending':'waiting');
  observerFor(record).observe(record.node);
 }
 records.forEach(observeRecord);
 const resume=()=>{if(passive())return;for(const record of records)if(record.inView)play(record);};
 const onPreference=()=>{settle();resume();};reduced.addEventListener('change',onPreference);
 const onVisibility=()=>{if(document.hidden)settle();else resume();};document.addEventListener('visibilitychange',onVisibility);
 const owner=()=>{if(document.body.classList.contains('motion-passive'))settle();else resume();};addEventListener('site:motion-owner-change',owner);
 addEventListener('blur',settle);addEventListener('focus',resume);
 const pauseObserver=new MutationObserver(()=>{if(paused())settle();else resume();});document.querySelectorAll('.hero295-pause,.workshop-motion-toggle,.intro-motion-toggle,.material-art-toggle').forEach(node=>pauseObserver.observe(node,{attributes:true,attributeFilter:['aria-pressed']}));
 const focus=event=>{for(const record of [...live])if(record.node.contains(event.target)||record.node.closest('a,button')?.contains(event.target))finish(record);};document.addEventListener('focusin',focus);
 const category=()=>{settle();requestAnimationFrame(()=>{for(const record of records){if(record.kind==='card'&&record.node.matches('.catalog-card')){record.seen=false;record.inView=false;observeRecord(record);}else if(!record.seen&&record.kind==='image')observer.observe(record.node);}});};
 document.addEventListener('materials:category-change',category);
 const guide=()=>{
  const section=main.querySelector('.materials-guide315');if(!section)return;
  const title=section.querySelector('.materials-guide-heading315 h2'),intro=section.querySelector('.materials-guide-heading315>p'),panel=section.querySelector('.materials-guide-panel315'),added=[];
  if(title&&!byNode.has(title)){own(title,'universal-text');added.push(add(title,'title'));}
  if(intro&&!byNode.has(intro)){own(intro,'universal-copy');added.push(add(intro,'copy'));}
  const panelRecord=card(panel);if(panelRecord)added.push(panelRecord);
  added.forEach(observeRecord);
  document.documentElement.dataset.reveal308Targets=String(records.length);
 };
 document.addEventListener('materials:guide-ready',guide);guide();
 addEventListener('pagehide',event=>{settle();for(const record of records)if(!record.seen)state(record,'static');if(event.persisted)return;observer.disconnect();workflowObserver?.disconnect();removeEventListener('resize',resizeWorkflow);pauseObserver.disconnect();reduced.removeEventListener('change',onPreference);document.removeEventListener('visibilitychange',onVisibility);removeEventListener('site:motion-owner-change',owner);removeEventListener('blur',settle);removeEventListener('focus',resume);document.removeEventListener('focusin',focus);document.removeEventListener('materials:category-change',category);document.removeEventListener('materials:guide-ready',guide);});
 document.documentElement.dataset.reveal308Targets=String(records.length);
 document.documentElement.dataset.reveal308Copies=String(copyCount);
 document.documentElement.dataset.reveal308Groups=String(groupOrder);
 document.documentElement.dataset.reveal308Cards=String(records.filter(record=>record.kind==='card').length);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initSiteReveal308,{once:true});else initSiteReveal308();
