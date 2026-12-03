// Hide only the decorative motion controls, including controls created after load.
function hideMotionControls326(){
 const selector='button.hero295-pause,button.workshop-motion-toggle,button.intro-motion-toggle,button.material-art-toggle,button.body-atmosphere315-toggle,button[data-footer315-control]';
 function hide(button){if(button.dataset.motion326Hidden)return;button.dataset.motion326Hidden='true';button.style.setProperty('display','none','important');button.setAttribute('aria-hidden','true');button.tabIndex=-1;}
 function scan(node){if(!(node instanceof Element))return;if(node.matches(selector))hide(node);node.querySelectorAll(selector).forEach(hide);}
 scan(document.body);
 const observer=new MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes)scan(node);});observer.observe(document.body,{childList:true,subtree:true});
 addEventListener('pagehide',event=>{if(!event.persisted)observer.disconnect();});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hideMotionControls326,{once:true});else hideMotionControls326();
