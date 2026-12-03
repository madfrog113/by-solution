import {materialBlueprint} from './material-blueprints.mjs?v=235';
const hero=document.querySelector('.material-category-hero');
if(hero){
 const content=JSON.parse(document.querySelector('#material-hero-data').textContent),art=hero.querySelector('.material-hero-art-drawing'),copy=hero.querySelector('.interior-hero-copy'),control=hero.querySelector('.material-art-toggle'),buttons=[...document.querySelectorAll('[data-filter]')],reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let active='',visible=false,paused=false,copyMotion=null,artMotion=null;
 const setText=(node,text)=>{node.replaceChildren(...text.split('\n').flatMap((line,i)=>i?[document.createElement('br'),document.createTextNode(line)]:[document.createTextNode(line)]))};
 function select(category,animate=true){
  if(!content.categories[category]||active===category)return;
  active=category;const item=content.categories[category];
  hero.dataset.category=category;
  hero.querySelector('h1').textContent=item.title;setText(hero.querySelector('.interior-lead'),item.lead);setText(hero.querySelector('.material-opening-description'),item.description);
  art.innerHTML=materialBlueprint(category);
  copyMotion?.cancel();artMotion?.cancel();
  if(animate&&!reduced.matches){
   copyMotion=copy.animate([{opacity:.2,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:520,easing:'cubic-bezier(.2,.65,.3,1)'});
   artMotion=art.animate([{opacity:0,transform:'translateY(15px) scale(.96)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:680,easing:'cubic-bezier(.2,.65,.3,1)'});
  }
  sync();
 }
 function sync(){hero.classList.toggle('material-art-running',visible&&!paused&&!document.hidden&&!reduced.matches);control.hidden=reduced.matches;}
 document.addEventListener('materials:category-change',event=>select(event.detail.category));
 buttons.forEach(button=>button.addEventListener('click',event=>{
  const category=button.dataset.filter;
  if(content.categories[category])history.replaceState(null,'','#'+category);
  if(event.detail>0&&window.scrollY>70){window.scrollTo({top:0,behavior:reduced.matches?'auto':'smooth'})}
 }));
 window.addEventListener('hashchange',()=>{const button=buttons.find(item=>item.dataset.filter===location.hash.slice(1));if(button&&button.getAttribute('aria-pressed')!=='true')button.click()});
 control.addEventListener('click',()=>{paused=!paused;control.setAttribute('aria-pressed',String(paused));control.setAttribute('aria-label',paused?content.play:content.pause);control.innerHTML=paused?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 9 6-9 6z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>';sync()});
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:.15}).observe(hero);
 document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',()=>{copyMotion?.cancel();artMotion?.cancel();sync()});
 select(buttons.find(button=>button.getAttribute('aria-pressed')==='true')?.dataset.filter||'cooling',false);sync();
}
