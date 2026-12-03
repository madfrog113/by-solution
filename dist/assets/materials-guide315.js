// Expose original product facts below the catalog; category/search/detail owners remain unchanged.
function initMaterialsGuide315(){
 const main=document.querySelector('body.materials303.page-materials main#home'),catalog=document.querySelector('#catalog'),hero=document.querySelector('.material-category-hero');
 if(!main||!catalog||!hero||main.querySelector('.materials-guide315'))return;
 let products,ui;try{products=JSON.parse(document.querySelector('#product-data').textContent);ui=JSON.parse(document.querySelector('#ui-data').textContent);}catch{return;}
 if(!Array.isArray(products))return;
 const language=document.documentElement.lang||'ko',lang=language.startsWith('zh')?'zh':language.startsWith('en')?'en':'ko';
 const labels={ko:{title:'선정·구성 검토',select:'제품 선택'},en:{title:'Selection & configuration',select:'Select a product'},zh:{title:'选型与配置',select:'选择产品'}}[lang];
 const node=(tag,className,text)=>{const el=document.createElement(tag);if(className)el.className=className;if(typeof text==='string')el.textContent=text;return el;};
 const section=node('section','materials-guide315');section.setAttribute('aria-labelledby','materials-guide-title315');
 const shell=node('div','materials-guide-inner315'),heading=node('div','product-summary materials-guide-heading315'),title=node('h2','',labels.title),intro=node('p','lead',ui.note||'');title.id='materials-guide-title315';heading.append(title,intro);
 const tabs=node('div','materials-guide-tabs315');tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label',labels.select);
 const panel=node('div','materials-guide-panel315');panel.id='materials-guide-panel315';panel.setAttribute('role','tabpanel');panel.tabIndex=0;
 shell.append(heading,tabs,panel);section.append(shell);catalog.after(section);
 let category='',items=[],buttons=[],selected=-1;
 function immediate(el){el.dataset.reveal308Owner='component-immediate';return el;}
 function renderPanel(product){
  const facts=product[lang],summary=node('div','materials-guide-summary315'),features=node('div','materials-guide-features315');
  const name=immediate(node('h3','materials-guide-product315',facts.name)),description=node('p','materials-guide-description315',facts.desc),appsTitle=immediate(node('h4','',ui.apps||'')),apps=node('p','materials-guide-apps315',facts.apps);
  const featuresTitle=immediate(node('h4','',ui.features||'')),list=node('ul','');for(const text of facts.features||[])list.append(node('li','',text));
  summary.append(name,description,appsTitle,apps);features.append(featuresTitle,list);panel.replaceChildren(summary,features);panel.setAttribute('aria-labelledby','materials-guide-tab315-'+product.id);
  section.dataset.product=product.id;
 }
 function activate(index,moveFocus=false){
  if(index<0||index>=items.length)return;
  buttons.forEach((button,i)=>{button.setAttribute('aria-selected',String(i===index));button.tabIndex=i===index?0:-1;});
  if(selected!==index){selected=index;renderPanel(items[index]);}
  if(moveFocus)buttons[index].focus({preventScroll:true});
 }
 function renderCategory(next){
  if(next===category)return;
  const candidates=products.filter(product=>product.group===next&&product[lang]?.name&&product[lang]?.desc&&Array.isArray(product[lang]?.features));
  if(!candidates.length)return;
  const restoreFocus=section.contains(document.activeElement);category=next;items=candidates;buttons=[];selected=-1;tabs.replaceChildren();
  for(const [index,product]of items.entries()){
   const button=node('button','materials-guide-tab315',product[lang].name);button.type='button';button.id='materials-guide-tab315-'+product.id;button.setAttribute('role','tab');button.setAttribute('aria-controls',panel.id);button.setAttribute('aria-selected','false');button.tabIndex=-1;
   button.addEventListener('click',()=>activate(index));
   button.addEventListener('keydown',event=>{let nextIndex=index;if(event.key==='ArrowRight')nextIndex=(index+1)%items.length;else if(event.key==='ArrowLeft')nextIndex=(index+items.length-1)%items.length;else if(event.key==='Home')nextIndex=0;else if(event.key==='End')nextIndex=items.length-1;else return;event.preventDefault();activate(nextIndex,true);});
   buttons.push(button);tabs.append(button);
  }
  section.dataset.category=next;section.dataset.products=String(items.length);activate(0,restoreFocus);
 }
 renderCategory(hero.dataset.category||'cooling');if(!items.length){section.remove();return;}
 document.body.classList.add('materials-guide315-ready');
 document.dispatchEvent(new Event('materials:guide-ready'));
 const categoryChange=event=>renderCategory(event.detail?.category||hero.dataset.category);
 document.addEventListener('materials:category-change',categoryChange);
 addEventListener('pagehide',event=>{if(!event.persisted)document.removeEventListener('materials:category-change',categoryChange);},{once:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initMaterialsGuide315,{once:true});else initMaterialsGuide315();
