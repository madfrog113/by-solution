const root=document.querySelector('.source-workflow252');
if(root){
 const tabs=[...root.querySelectorAll('[role=tab]')],panels=[...root.querySelectorAll('[role=tabpanel]')],toggle=root.querySelector('.workflow-toggle252'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let current=0,visible=false,hovered=false,focused=false,paused=false,timer=0;
 root.classList.add('workflow-enhanced252');
 function select(index){
  current=(index+tabs.length)%tabs.length;root.dataset.flowStep=String(current);
  tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===current));tab.tabIndex=i===current?0:-1;});
  panels.forEach((panel,i)=>{panel.hidden=i!==current;});
 }
 function sync(){
  clearInterval(timer);timer=0;
  const running=visible&&!paused&&!hovered&&!focused&&!document.hidden&&document.hasFocus()&&!reduced.matches&&!document.body.classList.contains('motion-passive');
  root.classList.toggle('workflow-running252',running);root.classList.toggle('workflow-paused252',paused);
  if(running)timer=setInterval(()=>select(current+1),5200);
 }
 tabs.forEach((tab,i)=>{
  tab.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')select(i);});
  tab.addEventListener('focus',()=>select(i));
  tab.addEventListener('click',()=>{select(i);sync();});
  tab.addEventListener('keydown',event=>{
   let index;
   if(event.key==='ArrowRight'||event.key==='ArrowDown')index=current+1;
   else if(event.key==='ArrowLeft'||event.key==='ArrowUp')index=current-1;
   else if(event.key==='Home')index=0;
   else if(event.key==='End')index=tabs.length-1;
   else return;
   event.preventDefault();select(index);tabs[current].focus();
  });
 });
 const diagram=root.querySelector('.source-cycle-panel252');
 diagram.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'){hovered=true;sync();}});
 diagram.addEventListener('pointerleave',()=>{hovered=false;sync();});
 root.addEventListener('focusin',event=>{focused=tabs.includes(event.target);sync();});
 root.addEventListener('focusout',event=>{focused=tabs.includes(event.relatedTarget);sync();});
 toggle.hidden=false;
 toggle.addEventListener('click',()=>{paused=!paused;toggle.setAttribute('aria-pressed',String(paused));toggle.setAttribute('aria-label',paused?toggle.dataset.playLabel:toggle.dataset.pauseLabel);sync();});
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:.2}).observe(root);
 document.addEventListener('visibilitychange',sync);addEventListener('focus',sync);addEventListener('blur',sync);addEventListener('site:motion-owner-change',sync);reduced.addEventListener('change',sync);
 select(0);sync();
}
