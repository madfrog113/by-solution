import {HOME_MOTION_RATE} from './home-motion266.mjs';
const workshop=document.querySelector('.engineering-services');
if(workshop){
 workshop.dataset.motionRate=String(HOME_MOTION_RATE);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),cards=[...workshop.querySelectorAll('.workshop-card')],control=workshop.querySelector('.workshop-motion-toggle');
 let current=1,paused=false,hovered=-1,focused=-1,timer=0;const visible=new Set();
 function select(index){current=index;cards.forEach((card,i)=>card.classList.toggle('is-playing',i===index));workshop.dataset.activeService=cards[index].querySelector('h3').textContent;}
 function sync(){clearTimeout(timer);timer=0;const running=visible.size>0&&!document.hidden&&!paused&&!reduced.matches&&!document.body.classList.contains('motion-passive')&&document.hasFocus();workshop.classList.toggle('workshop-is-paused',!running);if(!running)return;const held=focused>=0?focused:hovered;if(held>=0){select(held);return;}if(!visible.has(current))select([...visible][0]);timer=setTimeout(()=>{const choices=[...visible].sort((a,b)=>a-b);select(choices[(choices.indexOf(current)+1)%choices.length]);sync();},5400/HOME_MOTION_RATE);}
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){const index=cards.indexOf(entry.target);entry.target.classList.toggle('is-in-view',entry.isIntersecting);if(entry.isIntersecting){visible.add(index);entry.target.classList.add('is-visible');}else visible.delete(index);}sync();},{threshold:0,rootMargin:'160px 0px'});
 function motionPreference(){workshop.classList.toggle('workshop-motion',!reduced.matches);control.hidden=reduced.matches;sync();}
 cards.forEach((card,index)=>{card.classList.add('is-visible');observer.observe(card);card.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'){hovered=index;select(index);sync();}});card.addEventListener('pointerleave',()=>{hovered=-1;sync();});card.addEventListener('focusin',()=>{focused=index;select(index);sync();});card.addEventListener('focusout',event=>{if(!card.contains(event.relatedTarget)){focused=-1;sync();}});});
 control.addEventListener('click',()=>{paused=!paused;control.setAttribute('aria-pressed',String(paused));control.setAttribute('aria-label',paused?control.dataset.playLabel:control.dataset.pauseLabel);control.innerHTML=paused?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 9 6-9 6z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>';sync();});
 addEventListener('site:motion-owner-change',sync);addEventListener('focus',sync);addEventListener('blur',sync);document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',motionPreference);select(current);motionPreference();
}
