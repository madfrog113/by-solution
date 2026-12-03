const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const flow=document.querySelector('.process-flow');
if(flow){
 const steps=[...flow.querySelectorAll('.process-step')],scene=flow.closest('.sourcing-experience'),markers=[...(scene?.querySelectorAll('.china-marker')||[])];
 const tip=document.createElement('div');tip.className='process-hover-tip';tip.id='process-hover-tip';tip.role='tooltip';tip.hidden=true;document.body.append(tip);
 const descriptions=steps.map(step=>{const description=step.querySelector('.process-description');description?.setAttribute('aria-hidden','true');return description?.textContent||''});
 let current=0,timer=0,visible=false,pointerOnFlow=false,tipHovered=false,hoverIndex=-1,focusIndex=-1,pinnedIndex=-1,tipIndex=-1,hideTimer=0,fadeTimer=0,positionFrame=0;
 function select(index){current=index;flow.classList.toggle('is-at-start',index===0);flow.style.setProperty('--flow-progress',String(index/(steps.length-1)));steps.forEach((step,i)=>{step.classList.toggle('is-active',i===index);step.setAttribute('aria-pressed',String(i===index));});markers.forEach(marker=>marker.classList.toggle('is-active',Number(marker.dataset.stage)===index));}
 function sync(){clearInterval(timer);timer=0;const held=pointerOnFlow||tipHovered||focusIndex>=0||pinnedIndex>=0,ready=!document.body.classList.contains('journey-home')||scene?.classList.contains('is-docked'),running=visible&&ready&&!document.hidden&&!held&&!reduced.matches&&!document.body.classList.contains('motion-passive')&&document.hasFocus();flow.toggleAttribute('data-held',held);flow.classList.toggle('is-running',running);scene?.classList.toggle('is-running',running);if(running)timer=setInterval(()=>select((current+1)%steps.length),3000);}
 function positionTip(){positionFrame=0;if(tipIndex<0||tip.hidden)return;const anchor=steps[tipIndex].getBoundingClientRect(),box=tip.getBoundingClientRect(),width=document.documentElement.clientWidth,margin=12,minimumTop=Math.max(margin,(document.querySelector('header')?.getBoundingClientRect().bottom||0)+10),maximumTop=innerHeight-box.height-margin;
  const above=anchor.top-box.height-13,below=anchor.bottom+13;let top=tipIndex<2?above:below;if(top<minimumTop)top=below;if(top>maximumTop)top=above;top=Math.max(minimumTop,Math.min(maximumTop,top));const left=Math.max(margin,Math.min(width-box.width-margin,anchor.left+anchor.width/2-box.width/2));
  tip.style.left=left+'px';tip.style.top=top+'px';tip.style.setProperty('--tip-arrow',Math.max(16,Math.min(box.width-16,anchor.left+anchor.width/2-left))+'px');tip.dataset.side=top+box.height<=anchor.top?'above':'below';
 }
 function schedulePosition(){if(tipIndex>=0&&!positionFrame)positionFrame=requestAnimationFrame(positionTip);}
 function showTip(index){clearTimeout(hideTimer);clearTimeout(fadeTimer);tipIndex=index;select(index);tip.textContent=descriptions[index];steps.forEach((step,i)=>{if(i===index)step.setAttribute('aria-describedby',tip.id);else step.removeAttribute('aria-describedby');});tip.hidden=false;positionTip();requestAnimationFrame(()=>{if(tipIndex===index)tip.classList.add('is-visible')});sync();}
 function hideTip(){clearTimeout(hideTimer);tipIndex=-1;tipHovered=false;tip.classList.remove('is-visible');steps.forEach(step=>step.removeAttribute('aria-describedby'));clearTimeout(fadeTimer);fadeTimer=setTimeout(()=>{if(tipIndex<0)tip.hidden=true},180);sync();}
 function closeIfUnused(){clearTimeout(hideTimer);hideTimer=setTimeout(()=>{if(hoverIndex<0&&focusIndex<0&&pinnedIndex<0&&!tipHovered)hideTip()},140);}
 steps.forEach((step,i)=>{
  step.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'){hoverIndex=i;showTip(i)}});
  step.addEventListener('pointerleave',()=>{hoverIndex=-1;closeIfUnused()});
  step.addEventListener('focusin',()=>{if(step.matches(':focus-visible')){focusIndex=i;showTip(i)}});
  step.addEventListener('focusout',()=>{focusIndex=-1;closeIfUnused();sync()});
  step.addEventListener('click',event=>{const tap=event.pointerType==='touch'||matchMedia('(hover: none)').matches||innerWidth<=850;if(tap){if(pinnedIndex===i){pinnedIndex=-1;hoverIndex=-1;hideTip()}else{pinnedIndex=i;showTip(i)}}else showTip(i)});
 });
 flow.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'){pointerOnFlow=true;sync()}});
 flow.addEventListener('pointerleave',()=>{pointerOnFlow=false;hoverIndex=-1;closeIfUnused();sync()});
 tip.addEventListener('pointerenter',()=>{tipHovered=true;clearTimeout(hideTimer);sync()});tip.addEventListener('pointerleave',()=>{tipHovered=false;closeIfUnused();sync()});
 document.addEventListener('pointerdown',event=>{if(!steps.some(step=>step.contains(event.target))&&!tip.contains(event.target)){pinnedIndex=-1;hoverIndex=-1;focusIndex=-1;hideTip()}});
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&tipIndex>=0){pinnedIndex=hoverIndex=focusIndex=-1;hideTip()}});
 scene?.addEventListener('sourcing:docked',()=>{select(tipIndex>=0?tipIndex:0);sync()});scene?.addEventListener('sourcing:undocked',()=>{hideTip();sync()});
 select(0);new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible){pinnedIndex=hoverIndex=focusIndex=-1;hideTip()}sync()},{threshold:.2}).observe(scene||flow);
 addEventListener('scroll',schedulePosition,{passive:true});addEventListener('resize',schedulePosition);addEventListener('site:motion-owner-change',sync);addEventListener('focus',sync);addEventListener('blur',sync);document.addEventListener('visibilitychange',()=>{if(document.hidden)hideTip();sync()});reduced.addEventListener('change',sync);
}
// Progressive enhancement: content stays readable without JavaScript or motion.
const elements=document.querySelectorAll('.capability-grid article,.offer-visual,.offer-row,.offer-intake,.machine-link,.all-product,.catalog-card,.detail-intro,.detail-section');
if(!reduced.matches){const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-seen');reveal.unobserve(entry.target);}}),{threshold:.12});elements.forEach(el=>{el.classList.add('motion-enter');reveal.observe(el);});}
