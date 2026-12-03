// Decorative category geometry. Existing category/search/detail modules remain the owners of behavior.
function initMaterials303(){
 const shapes={
  cooling:'<rect x="7" y="7" width="26" height="26" rx="3"/><path d="M13 13h14v5H13v5h14v4H13"/>',
  thermal:'<path d="m5 25 15-7 15 7-15 7ZM5 31l15 7 15-7M13 15q-3-4 0-8m7 6q-3-4 0-8m7 10q-3-4 0-8"/>',
  emi:'<path d="m20 4 14 6v11c0 8-14 15-14 15S6 29 6 21V10Z"/><path d="M11 20h5l3-6 4 12 3-6h4"/>',
  film:'<path d="m5 12 17-6 13 8-17 6ZM5 12v16l13 8V20m0 16 17-6V14M11 23l7 5 12-4"/>',
  cushion:'<path d="M5 14q5-8 10 0t10 0 10 0M5 26q5-8 10 0t10 0 10 0M8 35h24"/>'
 };
 for(const button of document.querySelectorAll('body.materials303 .filter-list [data-filter]')){
  if(button.querySelector('.material-category-icon303'))continue;
  const shape=shapes[button.dataset.filter];if(!shape)continue;
  const label=document.createElement('span');label.className='material-category-label303';
  for(const node of [...button.childNodes])if(node.nodeType===Node.TEXT_NODE)label.append(node);
  const symbol=document.createElement('span');symbol.className='material-category-icon303';symbol.setAttribute('aria-hidden','true');
  symbol.innerHTML='<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false">'+shape+'</svg>';
  button.prepend(symbol,label);
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initMaterials303,{once:true});else initMaterials303();
