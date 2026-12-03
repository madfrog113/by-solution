// A single same-origin tab owns continuous motion, including embedded browsers that
// keep background documents visible. Any real interaction resumes the selected page.
let motionOwner=true;
try{
 const channel=new BroadcastChannel('by-solution-visible-motion'),token=crypto.randomUUID();let latest=0,lastOwner=token;
 const own=active=>{if(motionOwner===active&&document.body.classList.contains('motion-passive')===!active)return;motionOwner=active;document.body.classList.toggle('motion-passive',!active);dispatchEvent(new Event('site:motion-owner-change'))};
 const claim=()=>{const stamp=Math.max(Date.now(),latest+1);latest=stamp;lastOwner=token;own(true);channel.postMessage({type:'claim',token,stamp})};
 channel.onmessage=event=>{const m=event.data;if(m?.type==='claim'&&m.token!==token&&typeof m.token==='string'&&Number.isFinite(m.stamp)&&(m.stamp>latest||m.stamp===latest&&m.token>lastOwner)){latest=m.stamp;lastOwner=m.token;own(false)}};
 const intent=()=>{if(!motionOwner)claim()};
 for(const name of ['pointerdown','pointermove','wheel','keydown'])addEventListener(name,intent,{passive:true});
 addEventListener('focus',claim);addEventListener('pageshow',claim);document.addEventListener('visibilitychange',()=>{if(!document.hidden)claim()});
 if(!document.hidden)claim();
}catch{}
// Pause decorative CSS work outside the viewport; one observer serves all sections.
const blocks=[...new Set(document.querySelectorAll('main>section,.equipment-sourcing-intro,.equipment-photo-gallery,.material-category-hero,.engineering-services'))];
for(const block of blocks)block.classList.add('motion-block');
const blockObserver=new IntersectionObserver(entries=>{for(const entry of entries)entry.target.classList.toggle('motion-block-active',entry.isIntersecting)},{rootMargin:'120px 0px'});blocks.forEach(block=>blockObserver.observe(block));
let scrollTimer=0;addEventListener('scroll',()=>{if(!document.body.classList.contains('page-is-scrolling'))document.body.classList.add('page-is-scrolling');clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>document.body.classList.remove('page-is-scrolling'),160)},{passive:true});
const syncVisibility=()=>document.body.classList.toggle('page-is-hidden',document.hidden||!document.hasFocus()||document.body.classList.contains('motion-passive'));document.addEventListener('visibilitychange',syncVisibility);addEventListener('focus',syncVisibility);addEventListener('blur',syncVisibility);addEventListener('site:motion-owner-change',syncVisibility);syncVisibility();
// Only the first visible/static examples load at startup. Prepare the rest ahead of their turn.
const deferObserver=new IntersectionObserver(entries=>{for(const entry of entries){const map=entry.target;if(!entry.isIntersecting)continue;deferObserver.unobserve(map);const queue=[...map.querySelectorAll('img[data-deferred-src]')];const next=()=>{if(!queue.length)return;if(document.hidden||!document.hasFocus()||document.body.classList.contains('motion-passive')){const resume=()=>{if(document.hidden||!document.hasFocus()||document.body.classList.contains('motion-passive'))return;removeEventListener('focus',resume);document.removeEventListener('visibilitychange',resume);removeEventListener('site:motion-owner-change',resume);next()};addEventListener('focus',resume);document.addEventListener('visibilitychange',resume);addEventListener('site:motion-owner-change',resume);return;}const image=queue.shift();image.src=image.dataset.deferredSrc;image.removeAttribute('data-deferred-src');if(queue.length){setTimeout(()=>{if('requestIdleCallback' in window)requestIdleCallback(next,{timeout:350});else next()},100)}};next()}},{rootMargin:'100px 0px'});document.querySelectorAll('.china-equipment-map').forEach(map=>deferObserver.observe(map));
