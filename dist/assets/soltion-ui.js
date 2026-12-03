(() => {
 const menu=document.querySelector('#mobile-menu');
 const button=document.querySelector('.menu-button');
 const close=()=>{menu.hidden=true;button.setAttribute('aria-expanded','false');button.setAttribute('aria-label',button.dataset.openLabel);document.body.classList.remove('menu-open')};
 button?.addEventListener('click',()=>{const open=menu.hidden;menu.hidden=!open;button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?button.dataset.closeLabel:button.dataset.openLabel);document.body.classList.toggle('menu-open',open)});
 menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){close();button.focus()}});
 matchMedia('(min-width:851px)').addEventListener('change',e=>{if(e.matches)close()});
 document.querySelector('.language-switch')?.addEventListener('change',e=>location.assign(e.target.value));

 const dataNode=document.querySelector('#product-data');
 if(!dataNode)return;
 const data=JSON.parse(dataNode.textContent),ui=JSON.parse(document.querySelector('#ui-data').textContent),heroes=JSON.parse(document.querySelector('#material-hero-data').textContent);
 const lang=document.documentElement.lang,buttons=[...document.querySelectorAll('[data-filter]')],cards=[...document.querySelectorAll('.catalog-card')],hero=document.querySelector('.material-category-hero');
 const dialog=document.querySelector('#product-dialog');let previousFocus;
 const multiline=(node,text)=>node.replaceChildren(...text.split('\n').flatMap((line,i)=>i?[document.createElement('br'),document.createTextNode(line)]:[document.createTextNode(line)]));
 const select=category=>{
  if(!heroes.categories[category])category='cooling';
  let count=0;cards.forEach(card=>{card.hidden=card.dataset.group!==category;if(!card.hidden)count++});
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===category)));
  const item=heroes.categories[category];hero.dataset.category=category;hero.querySelector('h1').textContent=item.title;multiline(hero.querySelector('.interior-lead'),item.lead);multiline(hero.querySelector('.material-opening-description'),item.description);
  document.querySelector('#result-count').textContent=count+' '+ui.count;
  import('/assets/material-blueprints.mjs?v=235').then(m=>{hero.querySelector('.material-hero-art-drawing').innerHTML=m.materialBlueprint(category)}).catch(()=>{hero.querySelector('.material-hero-art-drawing').replaceChildren()});
 };
 buttons.forEach(b=>b.addEventListener('click',()=>{select(b.dataset.filter);history.replaceState(null,'','#'+b.dataset.filter)}));
 addEventListener('hashchange',()=>select(location.hash.slice(1)));select(location.hash.slice(1));
 document.querySelectorAll('[data-product]').forEach(b=>b.addEventListener('click',()=>{
  const product=data.find(p=>p.id===b.dataset.product);if(!product)return;const p=product[lang]||product.ko;previousFocus=b;
  document.querySelector('#dialog-title').textContent=p.name;document.querySelector('#dialog-en').textContent=product.enName;document.querySelector('#dialog-desc').textContent=p.desc;document.querySelector('#dialog-apps').textContent=p.apps;
  document.querySelector('#dialog-features').replaceChildren(...p.features.map(text=>{const li=document.createElement('li');li.textContent=text;return li}));
  const img=document.querySelector('#dialog-image');img.src=product.image||'/assets/materials/'+product.id+'.webp';img.alt=p.name;
  dialog.querySelector('.dialog-note').hidden=product.group==='cooling';dialog.showModal();document.body.classList.add('dialog-open');
 }));
 document.querySelector('#dialog-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()});
 dialog.addEventListener('close',()=>{document.body.classList.remove('dialog-open');previousFocus?.focus()});
})();
