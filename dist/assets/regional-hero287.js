const hero=document.querySelector('.regional-hero287');
if(hero){
 const lang=document.documentElement.lang.slice(0,2),reduced=matchMedia('(prefers-reduced-motion: reduce)'),slides=[...hero.querySelectorAll('[data-slide]')],buttons=[...hero.querySelectorAll('[data-index]')],pause=hero.querySelector('.regional-pause287');
 const assets=[['/assets/equipment-gallery/punching-clean.webp','/assets/equipment-gallery/fin-skiving-clean.webp'],['/assets/equipment-gallery/laser-processing-clean.webp','/assets/equipment-gallery/roll-coating-clean.webp'],['/assets/materials/thermal-pad.webp','/assets/materials/conductive-foam.webp']];
 let current=0,paused=false,visible=true,timer;
 const mayRun=()=>!paused&&visible&&!document.hidden&&!reduced.matches&&!document.body.classList.contains('motion-passive');
 function sync(){clearTimeout(timer);hero.classList.toggle('regional-running287',mayRun());if(mayRun())timer=setTimeout(()=>{select((current+1)%slides.length);},8500)}
 function select(index){current=index;hero.dataset.scene=index;slides.forEach((slide,i)=>{slide.hidden=i!==index;slide.querySelector('h1').removeAttribute('aria-hidden')});buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));hero.querySelectorAll('.regional-product287 img').forEach((img,i)=>{img.src=assets[index][i]});sync()}
 buttons.forEach(button=>button.addEventListener('click',()=>select(Number(button.dataset.index))));
 pause.addEventListener('click',()=>{paused=!paused;pause.setAttribute('aria-pressed',String(paused));pause.setAttribute('aria-label',({ko:paused?'메인 애니메이션 재생':'메인 애니메이션 일시정지',en:paused?'Play hero animation':'Pause hero animation',zh:paused?'播放主页动画':'暂停主页动画'})[lang]||'Pause hero animation');pause.innerHTML=paused?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 9 6-9 6Z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>';sync()});
 hero.addEventListener('keydown',e=>{if(e.target.closest('.regional-controls287')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();select((current+(e.key==='ArrowRight'?1:2))%3);buttons[current].focus()}});
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:.12}).observe(hero);
 for(const event of ['visibilitychange','site:motion-owner-change'])document.addEventListener(event,sync);
 addEventListener('site:motion-owner-change',sync);reduced.addEventListener('change',sync);sync();
}
