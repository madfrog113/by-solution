import {robotEquipmentCopy} from './equipment-robot-copy369.mjs';
import {equipmentDialogCopy} from './equipment-dialog-copy244.mjs';

const words={ko:{close:'장비 설명 닫기',intro:'장비 소개',applications:'적용 공정·제품'},en:{close:'Close equipment details',intro:'Equipment overview',applications:'Applications & products'},zh:{close:'关闭设备说明',intro:'设备介绍',applications:'适用工艺与产品'}};

export function createEquipmentDialog({onOpen,onClose}){
 const ui=words[document.documentElement.lang.slice(0,2)]||words.en;
 const dialog=document.createElement('dialog');dialog.className='equipment-dialog';dialog.setAttribute('aria-labelledby','equipment-dialog-title');
 dialog.innerHTML=`<button class="equipment-dialog-close" type="button" aria-label="${ui.close}" autofocus><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button><div class="equipment-dialog-scroll"><div class="equipment-dialog-layout"><figure class="equipment-dialog-photo"><img alt=""/></figure><div class="equipment-dialog-body"><div class="equipment-dialog-heading"><h2 id="equipment-dialog-title"></h2><p class="equipment-dialog-lead"></p></div><div class="equipment-dialog-content"></div></div></div></div>`;
 document.body.append(dialog);
 const title=dialog.querySelector('h2'),lead=dialog.querySelector('.equipment-dialog-lead'),image=dialog.querySelector('img'),content=dialog.querySelector('.equipment-dialog-content'),scroll=dialog.querySelector('.equipment-dialog-scroll');
 let returnFocus=null;
 const close=()=>dialog.close();dialog.querySelector('.equipment-dialog-close').addEventListener('click',close);
 dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const box=dialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)close()});
 dialog.addEventListener('close',()=>{document.body.classList.remove('equipment-dialog-open');onClose();returnFocus?.focus({preventScroll:true})});
 function section(heading,body){const block=document.createElement('section');block.className='detail-section';const label=document.createElement('h3');label.textContent=heading;block.append(label,body);return block}
 return {
  open(anchor){
   const url=new URL(anchor.href,location.href),detail=url.origin===location.origin&&(robotEquipmentCopy[url.pathname.split('/').pop()]||equipmentDialogCopy[url.pathname.split('/').pop()]);if(!detail)return false;
   returnFocus=anchor.closest('.is-copy')?document.querySelector('.equipment-gallery-viewport'):anchor;
   title.textContent=detail.title;lead.textContent=detail.lead;image.src=anchor.querySelector('img').src;image.alt=detail.title;
   const introduction=document.createElement('p');introduction.textContent=detail.intro;
   const applications=document.createElement('ul');applications.className='detail-list';for(const text of detail.applications){const item=document.createElement('li');item.textContent=text;applications.append(item)}
   content.replaceChildren(section(ui.intro,introduction),section(ui.applications,applications));
   document.body.classList.add('equipment-dialog-open');onOpen();dialog.showModal();scroll.scrollTop=0;return true;
  }
 };
}
