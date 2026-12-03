import {HOME_MOTION_RATE} from './home-motion266.mjs';
// One shared playhead keeps clockwise arrows, stage colors and explanations aligned.
const root=document.querySelector('.source-workflow252');
if(root){
 const tabs=[...root.querySelectorAll('[role=tab]')];
 const panels=[...root.querySelectorAll('[role=tabpanel]')];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const stageDuration=3000/HOME_MOTION_RATE,cycleDuration=stageDuration*tabs.length;
 root.dataset.motionRate=String(HOME_MOTION_RATE);root.dataset.cycleDuration=String(cycleDuration);
 const clock=root.querySelector('.workflow-rotation261').animate(
  [{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],
  {duration:cycleDuration,iterations:Infinity,easing:'linear'}
 );
 clock.pause();clock.currentTime=0;
 let current=-1,visible=false,focused=false,paused=false,running=false,timer=0;
 root.classList.add('workflow-enhanced252');
 const phase=()=>((Number(clock.currentTime)||0)%cycleDuration+cycleDuration)%cycleDuration;
 function paint(){
  const index=Math.floor(phase()/stageDuration);
  if(index===current)return;
  current=index;root.dataset.flowStep=String(current);
  tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===current));tab.tabIndex=i===current?0:-1;});
  panels.forEach((panel,i)=>{panel.hidden=i!==current;});
 }
 function schedule(){
  clearTimeout(timer);timer=0;
  if(running)timer=setTimeout(()=>{paint();schedule();},Math.max(20,stageDuration-phase()%stageDuration+8));
 }
 function sync(){
  const next=visible&&!paused&&!focused&&!document.hidden&&document.hasFocus()&&!reduced.matches&&!document.body.classList.contains('motion-passive');
  if(next!==running){running=next;if(running)clock.play();else clock.pause();}
  root.classList.toggle('workflow-running252',running);
  root.classList.toggle('workflow-paused252',paused);
  paint();schedule();
 }
 function choose(index){
  clock.currentTime=((index+tabs.length)%tabs.length)*stageDuration;
  paint();schedule();
 }
 tabs.forEach((tab,i)=>{
  tab.setAttribute('aria-keyshortcuts','Space');
  tab.addEventListener('focus',()=>{focused=tab.matches(':focus-visible');choose(i);sync();});
  tab.addEventListener('click',()=>{choose(i);sync();});
  tab.addEventListener('keydown',event=>{
   if(event.key===' '){event.preventDefault();paused=!paused;focused=false;sync();return;}
   let index;
   if(event.key==='ArrowRight'||event.key==='ArrowDown')index=current+1;
   else if(event.key==='ArrowLeft'||event.key==='ArrowUp')index=current-1;
   else if(event.key==='Home')index=0;
   else if(event.key==='End')index=tabs.length-1;
   else return;
   event.preventDefault();focused=true;choose(index);tabs[current].focus();sync();
  });
 });
 root.addEventListener('focusout',event=>{if(!tabs.includes(event.relatedTarget)){focused=false;sync();}});
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:.2}).observe(root);
 document.addEventListener('visibilitychange',sync);
 addEventListener('focus',sync);addEventListener('blur',sync);addEventListener('site:motion-owner-change',sync);
 reduced.addEventListener('change',sync);
 paint();sync();
}
