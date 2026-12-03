// Sole owner of materials heading/icon/copy motion; categories and search stay immediately usable.
function initMaterials308(){
 const hero=document.querySelector('.material-category-hero');if(!hero||hero.dataset.materialsMotion304)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),copy=hero.querySelector('.interior-hero-copy'),heading=hero.querySelector('h1'),cards=[...document.querySelectorAll('.catalog-card')],search=document.querySelector('.catalog-search301 input'),count=document.querySelector('#result-count'),empty=document.querySelector('.catalog-empty301');
 const row=document.createElement('div');row.className='material-title-row301';heading.before(row);const symbol=document.createElement('span');symbol.className='material-symbol301';symbol.setAttribute('aria-hidden','true');row.append(symbol,heading);
 const shapes={cooling:'<rect x="10" y="11" width="44" height="42" rx="4"/><path d="M20 21h24v8H20v8h24v7H20"/>',thermal:'<path d="m8 42 24-11 24 11-24 11ZM8 50l24 11 24-11M20 26q-5-6 0-12m12 9q-5-6 0-12m12 15q-5-6 0-12"/>',emi:'<path d="m32 7 23 9v17c0 13-23 24-23 24S9 46 9 33V16Z"/><path d="M18 32h7l5-9 7 18 4-9h6"/>',film:'<path d="m10 18 27-8 17 12-27 8ZM10 18v26l17 12V30m0 26 27-8V22M17 33l10 7 20-6"/>',cushion:'<path d="M8 22q8-13 16 0t16 0 16 0M8 42q8-13 16 0t16 0 16 0M12 55h40"/><circle cx="32" cy="32" r="3"/>'};
 for(const button of document.querySelectorAll('[data-filter]')){const arrow=document.createElementNS('http://www.w3.org/2000/svg','svg');arrow.classList.add('filter301-arrow');arrow.setAttribute('viewBox','0 0 24 24');arrow.setAttribute('fill','none');arrow.setAttribute('stroke','currentColor');arrow.setAttribute('stroke-width','1.6');arrow.setAttribute('aria-hidden','true');arrow.innerHTML='<path d="M6 18 18 6M7 6h11v11"/>';button.append(arrow);}
 for(const card of cards){const button=card.querySelector('.material-tile'),name=button.querySelector('.browse-label>span').textContent.trim(),text=card.dataset.search||'',start=text.indexOf(name),rest=start>=0?text.slice(start+name.length).trim():'',sentence=rest.match(/^(.+?[。.!?])/);if(sentence){const description=document.createElement('span');description.className='material-summary301';description.textContent=sentence[1];button.append(description);}}
 const active=new Set();let version=0;
 const state=value=>{hero.dataset.materialsMotion301=value;hero.dataset.materialsMotion304=value;};
 const paused=()=>Boolean(document.querySelector('.hero295-pause[aria-pressed="true"],.material-art-toggle[aria-pressed="true"]'));
 function ownText(){for(const node of copy.querySelectorAll('h1,.interior-lead,.material-opening-description'))node.classList.remove('brand-heading','brand-copy');}
 function filter(){const term=(search?.value||'').trim().toLocaleLowerCase(),category=hero.dataset.category;let total=0;for(const card of cards){const matches=!term||(card.dataset.search||'').toLocaleLowerCase().includes(term);card.dataset.searchHidden=String(!matches);if(card.dataset.group===category&&matches)total++;}count.textContent=count.textContent.replace(/\d+/,String(total));empty.hidden=total!==0;}
 function settle(){version++;for(const animation of active)animation.cancel();active.clear();state('static');}
 function enter(initial=false){
  settle();ownText();symbol.innerHTML='<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+(shapes[hero.dataset.materialLanding368==='true'?'film':hero.dataset.category]||shapes.cooling)+'</svg>';filter();
  if(!Element.prototype.animate||reduced.matches||document.hidden||paused()||document.body.classList.contains('motion-passive'))return;
  const current=++version,nodes=[symbol,heading,...copy.querySelectorAll('.material-opening-description')];
  if(initial)nodes.push(document.querySelector('.catalog-sidebar'));
  const animations=[];state('entering');
  try{
   nodes.filter(Boolean).forEach((node,i)=>{
    const isTitle=node===heading,isCopy=i===2;
    const start={opacity:.12,transform:`translate3d(${innerWidth<600?-18:-38}px,0,0)`};
    const end={opacity:1,transform:'translate3d(0,0,0)'};
    if(isTitle){start.clipPath=initial?'inset(0 78% 0 0)':'inset(0 55% 0 0)';end.clipPath='inset(0 0% 0 0)';}
    const animation=node.animate([start,end],{duration:isCopy?700:950,delay:isCopy?130:Math.min(i*80,160),easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
    active.add(animation);animations.push(animation);animation.finished.then(()=>active.delete(animation),()=>active.delete(animation));
   });
  }catch{settle();return;}
  Promise.allSettled(animations.map(animation=>animation.finished)).then(()=>{if(current===version)state('complete');});
 }
 search?.addEventListener('input',filter);
 document.addEventListener('materials:category-change',()=>queueMicrotask(()=>enter()));
 reduced.addEventListener('change',settle);
 addEventListener('blur',settle);
 document.addEventListener('site:reveal308-settle',settle);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)settle();});
 addEventListener('site:motion-owner-change',()=>{if(document.body.classList.contains('motion-passive'))settle();});
 const pauseObserver=new MutationObserver(()=>{if(paused())settle();});document.querySelectorAll('.hero295-pause,.material-art-toggle').forEach(button=>pauseObserver.observe(button,{attributes:true,attributeFilter:['aria-pressed']}));
 addEventListener('pagehide',()=>{settle();pauseObserver.disconnect();},{once:true});
 enter(true);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initMaterials308,{once:true});else initMaterials308();
