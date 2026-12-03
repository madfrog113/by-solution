import {materialBlueprint} from './material-blueprints.mjs?v=235';
const hero=document.querySelector('.material-category-hero');
if(hero){
 const content=JSON.parse(document.querySelector('#material-hero-data').textContent),art=hero.querySelector('.material-hero-art-drawing'),copy=hero.querySelector('.interior-hero-copy'),control=hero.querySelector('.material-art-toggle'),buttons=[...document.querySelectorAll('[data-filter]')],reduced=matchMedia('(prefers-reduced-motion: reduce)');
 hero.dataset.materialLanding368=String(Boolean(content.landing));
 let active='',visible=false,paused=false,copyMotion=null,artMotion=null;
 const setText=(node,text)=>{node.replaceChildren(...text.split('\n').flatMap((line,i)=>i?[document.createElement('br'),document.createTextNode(line)]:[document.createTextNode(line)]))};
 function select(category,animate=true,force=false){
  if(!content.categories[category]||(active===category&&!force))return;
  active=category;const item=hero.dataset.materialLanding368==='true'?content.landing:content.categories[category];
  hero.dataset.category=category;
  hero.querySelector('h1').textContent=item.title;setText(hero.querySelector('.interior-lead'),item.lead);setText(hero.querySelector('.material-opening-description'),item.description);
  art.innerHTML=materialBlueprint(category);
  copyMotion?.cancel();artMotion?.cancel();
  if(animate&&!reduced.matches&&!document.body.classList.contains('materials301')){
   copyMotion=copy.animate([{opacity:.2,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:520,easing:'cubic-bezier(.2,.65,.3,1)'});
   artMotion=art.animate([{opacity:0,transform:'translateY(15px) scale(.96)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:680,easing:'cubic-bezier(.2,.65,.3,1)'});
  }
  sync();
 }
 function sync(){hero.classList.toggle('material-art-running',visible&&!paused&&!document.hidden&&!reduced.matches);control.hidden=reduced.matches;}
 document.addEventListener('materials:category-change',event=>{select(event.detail.category,true,true);});
 buttons.forEach(button=>button.addEventListener('click',event=>{
  const category=button.dataset.filter;
  select(category,false,true);
  if(content.categories[category])history.replaceState(null,'','#'+category);
  if(event.isTrusted){requestAnimationFrame(()=>requestAnimationFrame(()=>{const grid=document.querySelector('.materials-unified368 #catalog .materials-stage313')||document.querySelector('#catalog .materials-catalog-intro350')||document.querySelector('#catalog .catalog-grid'),header=document.querySelector('body>header');if(grid){const breathingRoom=document.body.classList.contains('materials-unified368')?32:innerWidth<700?40:56,top=grid.getBoundingClientRect().top+scrollY-(header?.getBoundingClientRect().height||88)-breathingRoom;window.scrollTo({top:Math.max(0,top),behavior:reduced.matches?'instant':'smooth'});}}));}
 }));
 window.addEventListener('hashchange',()=>{const button=buttons.find(item=>item.dataset.filter===location.hash.slice(1));if(button&&button.getAttribute('aria-pressed')!=='true')button.click()});
 control.addEventListener('click',()=>{paused=!paused;control.setAttribute('aria-pressed',String(paused));control.setAttribute('aria-label',paused?content.play:content.pause);control.innerHTML=paused?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 9 6-9 6z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>';sync()});
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:.15}).observe(hero);
 document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',()=>{copyMotion?.cancel();artMotion?.cancel();sync()});
 select(buttons.find(button=>button.getAttribute('aria-pressed')==='true')?.dataset.filter||'cooling',false);sync();
}
