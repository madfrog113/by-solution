import {createEquipmentDialog} from './equipment-dialog.mjs?v=382';
const section=document.querySelector('.equipment-photo-gallery');
if(section){
 const viewport=section.querySelector('.equipment-gallery-viewport'),track=section.querySelector('.equipment-gallery-track'),originals=[...track.children],reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let autoPosition=null,cycle=0,frame=0,last=0,visible=false,touching=false,focused=false,keyboardInput=false,paused=false,modalOpen=false,dragging=false,pointer=null,startX=0,startScroll=0,suppressClick=false,manualUntil=0;
 const details=createEquipmentDialog({onOpen:()=>{modalOpen=true;sync()},onClose:()=>{modalOpen=false;sync()}});
 originals.forEach((card,i)=>{card.style.setProperty('--equipment-phase',(-i*1.3)+'s');card.querySelectorAll('img').forEach(image=>image.loading='eager')});
 const duplicate=()=>originals.map(card=>{const clone=card.cloneNode(true);clone.classList.add('is-copy');clone.setAttribute('aria-hidden','true');clone.removeAttribute('id');clone.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));clone.querySelectorAll('a,button').forEach(a=>a.tabIndex=-1);clone.querySelectorAll('img').forEach(i=>i.loading='lazy');return clone;});
 const before=duplicate(),after=duplicate();track.prepend(...before);track.append(...after);
 const measure=()=>{const old=cycle;cycle=originals[0].offsetLeft-before[0].offsetLeft;const phase=old?((viewport.scrollLeft-old)%old+old)%old:0;viewport.scrollLeft=cycle+phase;autoPosition=null;};measure();
 const target=originals.find(e=>'#'+e.id===location.hash);if(target)viewport.scrollLeft=target.offsetLeft-before[0].offsetLeft;
 document.querySelectorAll('.equipment-category[href^="#"]').forEach(link=>link.addEventListener('click',event=>{const target=originals.find(card=>'#'+card.id===link.getAttribute('href'));if(!target)return;event.preventDefault();manualUntil=performance.now()+2400;autoPosition=null;const box=target.getBoundingClientRect(),view=viewport.getBoundingClientRect();viewport.scrollLeft+=box.left-view.left-(viewport.clientWidth-box.width)/2;history.pushState(null,'',link.getAttribute('href'));target.scrollIntoView({block:'center',inline:'nearest',behavior:reduced.matches?'auto':'smooth'});}));
 const wrap=()=>{if(!cycle||dragging)return;if(viewport.scrollLeft<cycle)viewport.scrollLeft+=cycle;else if(viewport.scrollLeft>=cycle*2)viewport.scrollLeft-=cycle;};
 const running=()=>visible&&!document.hidden&&!reduced.matches&&!document.body.classList.contains('motion-passive')&&document.hasFocus()&&!paused&&!modalOpen&&!focused&&!dragging&&!touching;
 function step(now){frame=0;if(!running()){last=0;return;}const dt=last?Math.min((now-last)/1000,.08):0;last=now;if(now>manualUntil){if(autoPosition===null)autoPosition=viewport.scrollLeft;autoPosition+=45*dt;if(cycle)autoPosition=cycle+((autoPosition-cycle)%cycle+cycle)%cycle;viewport.scrollLeft=autoPosition;}else autoPosition=null;frame=requestAnimationFrame(step);}
 function sync(){autoPosition=null;cancelAnimationFrame(frame);frame=0;last=0;section.classList.toggle('gallery-is-paused',!running());if(running())frame=requestAnimationFrame(step);}
 function move(direction){manualUntil=performance.now()+900;const distance=originals[1].offsetLeft-originals[0].offsetLeft;viewport.scrollTo({left:viewport.scrollLeft+direction*distance,behavior:reduced.matches?'auto':'smooth'});setTimeout(wrap,950);}
 section.classList.add('gallery-ready');
 // Pointer hover never interrupts the leftward flow. Keyboard readers can still hold a link.
 const keyboardTarget=target=>keyboardInput&&(target?.matches('.equipment-photo-card a:focus-visible,.equipment-gallery-viewport:focus-visible')||false);
 document.addEventListener('keydown',e=>{if(e.key==='Tab'||(['ArrowLeft','ArrowRight'].includes(e.key)&&section.contains(document.activeElement))){keyboardInput=true;section.classList.add('gallery-keyboard-mode');focused=keyboardTarget(document.activeElement);sync();}});
 document.addEventListener('pointerdown',()=>{keyboardInput=false;focused=false;section.classList.remove('gallery-keyboard-mode');sync();},{passive:true});
 section.addEventListener('focusin',e=>{focused=keyboardTarget(e.target);sync();});section.addEventListener('focusout',e=>{focused=keyboardTarget(e.relatedTarget);sync();});
 const endTouch=()=>{touching=false;manualUntil=performance.now()+1000;sync();};
 viewport.addEventListener('touchstart',()=>{touching=true;sync();},{passive:true});viewport.addEventListener('touchend',endTouch,{passive:true});viewport.addEventListener('touchcancel',endTouch,{passive:true});
 viewport.addEventListener('keydown',e=>{if(e.target!==viewport)return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}else if(e.code==='Space'){e.preventDefault();paused=!paused;sync()}});
 viewport.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;pointer=e.pointerId;startX=e.clientX;startScroll=viewport.scrollLeft;suppressClick=false;});
 viewport.addEventListener('pointermove',e=>{if(pointer!==e.pointerId)return;const dx=e.clientX-startX;if(!dragging&&Math.abs(dx)>5){dragging=true;suppressClick=true;viewport.setPointerCapture(e.pointerId);viewport.classList.add('is-dragging');sync();}if(dragging){e.preventDefault();viewport.scrollLeft=startScroll-dx;}});
 const release=()=>{pointer=null;dragging=false;viewport.classList.remove('is-dragging');manualUntil=performance.now()+1000;wrap();sync();};viewport.addEventListener('pointerup',release);viewport.addEventListener('pointercancel',release);viewport.addEventListener('lostpointercapture',release);viewport.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopPropagation();suppressClick=false;}},true);
 track.addEventListener('click',e=>{const anchor=e.target.closest('.equipment-photo-card a');if(!anchor||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;if(details.open(anchor))e.preventDefault()});
 viewport.addEventListener('scroll',()=>{if(!dragging&&performance.now()>manualUntil)wrap();},{passive:true});new ResizeObserver(measure).observe(viewport);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:.15}).observe(section);
 addEventListener('site:motion-owner-change',sync);addEventListener('focus',sync);addEventListener('blur',sync);document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);sync();
}
