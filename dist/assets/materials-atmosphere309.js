// Three thin, bowed material layers settle once. No loop, pointer input or content ownership.
function initMaterialsAtmosphere309() {
  const main=document.querySelector('body.materials303.page-materials main#home');
  if (!main || main.querySelector('.materials-atmosphere309')) return;
  const scene=document.createElement('div');
  scene.className='materials-atmosphere309';
  scene.setAttribute('aria-hidden','true');
  const canvas=document.createElement('canvas');
  scene.append(canvas); main.prepend(scene);
  const ctx=canvas.getContext('2d',{alpha:true});
  if (!ctx) return;
  scene.dataset.ready='true';

  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const duration=3800;
  let width=1,height=1,dpr=1,elapsed=0,last=0,frame=0,visible=true,disposed=false;
  const samples=40;
  let seed=309173;
  const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  const grains=Array.from({length:100},()=>({u:random()*1.9-.95,v:random()*1.86-.93,a:.18+random()*.35,r:.35+random()*.50}));

  function point(u,v,layer,progress) {
    const compact=width<=800;
    const scale=compact?Math.min(width*.125,85):Math.min(width*.071,108);
    const x=u*3.6;
    const y=v*1.86;
    const settle=(1-progress)*(layer+1)*.27;
    const z=.43*Math.cos(u*1.85)-.16*Math.cos(v*2.2)+layer*.34+settle;
    const rx=.96, ry=-.23, rz=-.25;
    const y2=y*Math.cos(rx)-z*Math.sin(rx);
    const z2=y*Math.sin(rx)+z*Math.cos(rx);
    const x3=x*Math.cos(ry)+z2*Math.sin(ry);
    const z3=-x*Math.sin(ry)+z2*Math.cos(ry);
    const x4=x3*Math.cos(rz)-y2*Math.sin(rz);
    const y4=x3*Math.sin(rz)+y2*Math.cos(rz);
    const perspective=1+z3*.045;
    return {
      x:width*(compact?.94:.86)+x4*scale*perspective+(1-progress)*18,
      y:height*(compact?.24:.27)+y4*scale*perspective+layer*7,
      z:z3
    };
  }

  function pathFor(layer,progress,v0=-1,v1=1) {
    const path=new Path2D();
    let p=point(-1,v0,layer,progress); path.moveTo(p.x,p.y);
    for(let i=1;i<=samples;i++){p=point(-1+2*i/samples,v0,layer,progress);path.lineTo(p.x,p.y);}
    for(let i=1;i<=samples/2;i++){p=point(1,v0+(v1-v0)*i/(samples/2),layer,progress);path.lineTo(p.x,p.y);}
    for(let i=samples-1;i>=0;i--){p=point(-1+2*i/samples,v1,layer,progress);path.lineTo(p.x,p.y);}
    for(let i=samples/2-1;i>=0;i--){p=point(-1,v0+(v1-v0)*i/(samples/2),layer,progress);path.lineTo(p.x,p.y);}
    path.closePath(); return path;
  }

  function edgeFor(layer,progress,v) {
    const path=new Path2D();
    for(let i=0;i<=samples;i++){
      const p=point(-1+2*i/samples,v,layer,progress);
      if(i===0)path.moveTo(p.x,p.y);else path.lineTo(p.x,p.y);
    }
    return path;
  }

  function draw() {
    const raw=Math.min(1,elapsed/duration);
    const progress=reduced.matches?1:1-Math.pow(1-raw,4);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,width,height);
    for(const layer of [0,1,2]) {
      const shape=pathFor(layer,progress);
      const left=point(-1,1,layer,progress),right=point(1,-1,layer,progress);
      const surface=ctx.createLinearGradient(left.x,left.y,right.x,right.y);
      surface.addColorStop(0,'rgba(77,119,142,.035)');
      surface.addColorStop(.40,'rgba(80,130,155,.11)');
      surface.addColorStop(.72,'rgba(126,169,190,.20)');
      surface.addColorStop(1,'rgba(181,210,223,.25)');
      ctx.globalAlpha=.70+progress*.30;
      ctx.fillStyle=surface;ctx.fill(shape);
      ctx.lineWidth=.65;
      ctx.strokeStyle='rgba(154,200,220,.14)';ctx.stroke(shape);

      // A narrow reflection follows the bowed surface, rather than becoming a light orb.
      const reflection=ctx.createLinearGradient(left.x,left.y,right.x,right.y);
      reflection.addColorStop(0,'rgba(218,243,251,0)');
      reflection.addColorStop(.52,'rgba(218,243,251,.035)');
      reflection.addColorStop(.84,'rgba(218,243,251,.12)');
      reflection.addColorStop(1,'rgba(218,243,251,.02)');
      ctx.fillStyle=reflection;ctx.fill(pathFor(layer,progress,-.23,-.13));

      const rim=ctx.createLinearGradient(width*.42,0,width,0);
      rim.addColorStop(0,'rgba(190,226,241,0)');
      rim.addColorStop(.48,'rgba(190,226,241,.19)');
      rim.addColorStop(1,'rgba(216,239,248,.40)');
      ctx.strokeStyle=rim;ctx.lineWidth=.85;
      ctx.stroke(edgeFor(layer,progress,-1));
      ctx.stroke(edgeFor(layer,progress,1));

      if(layer===2){
        for(const grain of grains){
          const p=point(grain.u,grain.v,layer,progress);
          const hush=Math.max(0,Math.min(1,(p.x/width-.48)/.32));
          ctx.fillStyle=`rgba(196,228,241,${grain.a*hush*.65})`;
          ctx.beginPath();ctx.arc(p.x,p.y,grain.r,0,Math.PI*2);ctx.fill();
        }
      }
    }
    ctx.globalAlpha=1;
    scene.dataset.state=raw>=1||reduced.matches?'settled':'entering';
  }

  const running=()=>!disposed && visible && !document.hidden && !reduced.matches && elapsed<duration && !document.body.classList.contains('motion-passive');
  function tick(now){
    frame=0;if(!running())return;
    const interval=innerWidth<550?50:1000/30;
    if(!last||now-last>=interval){
      if(last)elapsed=Math.min(duration,elapsed+Math.min(100,now-last));
      last=now;draw();
    }
    if(running())frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);frame=0;last=0;
    if(reduced.matches||document.body.classList.contains('motion-passive'))elapsed=duration;
    draw();if(running())frame=requestAnimationFrame(tick);
  }
  function resize(){
    const rect=scene.getBoundingClientRect();width=Math.max(1,rect.width);height=Math.max(1,rect.height);
    dpr=Math.min(devicePixelRatio||1,width<700?1.25:1.5,Math.sqrt(2000000/(width*height)));
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);draw();
  }
  resize();
  const sizeObserver=new ResizeObserver(resize);sizeObserver.observe(scene);
  const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:.01});
  intersection.observe(scene);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',sync);
  addEventListener('site:motion-owner-change',sync);
  addEventListener('pageshow',sync);
  addEventListener('pagehide',event=>{
    if(event.persisted)return;
    disposed=true;cancelAnimationFrame(frame);sizeObserver.disconnect();intersection.disconnect();
    document.removeEventListener('visibilitychange',sync);reduced.removeEventListener('change',sync);
    removeEventListener('site:motion-owner-change',sync);removeEventListener('pageshow',sync);
  },{once:true});
  sync();
}

if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initMaterialsAtmosphere309,{once:true});
else initMaterialsAtmosphere309();
