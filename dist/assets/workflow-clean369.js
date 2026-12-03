const root=document.querySelector('.source-workflow252'),panel=root?.querySelector('.source-crystal366');
if(panel){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.classList.add('workflow-clean369');svg.setAttribute('viewBox','0 0 600 600');svg.setAttribute('aria-hidden','true');
 const rail=document.createElementNS(ns,'circle');for(const [k,v] of Object.entries({cx:300,cy:300,r:183,fill:'none','stroke-width':15}))rail.setAttribute(k,v);rail.classList.add('workflow-clean369-rail');
 svg.append(rail);panel.prepend(svg);panel.dataset.crystalReady='true';panel.dataset.workflowStyle='clean-white-369';
}
