// A fresh materials visit opens at its introduction. Category clicks retain the catalog.
(() => {
 if('scrollRestoration' in history)history.scrollRestoration='manual';
 const start=event=>{if(!event?.persisted)window.scrollTo({top:0,left:0,behavior:'instant'});};
 addEventListener('pageshow',start);
 if(document.readyState==='complete')start();
})();
