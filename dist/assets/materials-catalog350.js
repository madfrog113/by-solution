// The opening already explains each category. Reuse its heading for the product grid.
function labelMaterialCatalog363(){
 const grid=document.querySelector('#catalog .catalog-grid'),heading=document.getElementById('material-category-title');
 if(!grid||!heading)return;
 document.querySelectorAll('.materials-catalog-intro350').forEach(node=>node.remove());
 grid.setAttribute('aria-labelledby',heading.id);
 grid.dataset.categoryIntroduction='opening-only';
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',labelMaterialCatalog363,{once:true});else labelMaterialCatalog363();
