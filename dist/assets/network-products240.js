import {networkCatalog} from './network-products240.mjs';

const products=new Map(networkCatalog.products.map(product=>[product.id,product]));

// Keep supplier-photo crops inside the animated circles.
function fitPhoto(image,product){
  function apply(){
    if(!image.naturalWidth)return;
    let frame=image.parentElement;
    if(!frame.classList.contains('product-photo-window')){
      frame=document.createElement('span');
      frame.className='product-photo-window';
      image.before(frame);
      frame.append(image);
    }
    const [x,y,width,height]=product.crop;
    const ratio=image.naturalWidth*width/(image.naturalHeight*height);
    frame.style.width=(ratio>=1?100:ratio*100)+'%';
    frame.style.height=(ratio>=1?100/ratio:100)+'%';
    image.style.setProperty('--product-width',100/width+'%');
    image.style.setProperty('--product-height',100/height+'%');
    image.style.setProperty('--product-left',-x/width*100+'%');
    image.style.setProperty('--product-top',-y/height*100+'%');
  }
  image.addEventListener('load',apply,{once:true});
  if(image.complete)apply();
}

for(const item of document.querySelectorAll('.china-equipment-map[data-network240] .equipment-map-item')){
  const product=products.get(item.dataset.productId);
  if(product)fitPhoto(item.querySelector('img'),product);
}
