import {HOME_MOTION_RATE} from './home-motion266.mjs';
import {meteorLight,cometLength,screenTrail} from './comet-trail253.mjs';
import {sequence,CYCLE_SECONDS,flightForRoute} from './export-sequence.mjs?v=236';
import {routes} from './export-routes.mjs?v=255';
import {routeVector} from './export-path.mjs?v=219';
import {equipmentAssets,equipmentEvents,shipmentItems} from './export-equipment272.mjs';
/* Texture-mapped Earth and geographic export routes. No animation framework. */
const host = document.querySelector('.sourcing-earth');
if(host)host.dataset.motionRate=String(HOME_MOTION_RATE);
let introVisible=false,booted=false;const renderWaiters=[];
const canPrepare=()=>introVisible&&!document.hidden&&!document.body.classList.contains('motion-passive');
const waitForView=()=>canPrepare()?Promise.resolve():new Promise(resolve=>renderWaiters.push(resolve));
if(host){
 const activate=()=>{if(!canPrepare())return;while(renderWaiters.length)renderWaiters.shift()();if(!booted){booted=true;boot().catch(()=>host.closest('.hero').classList.add('earth-fallback'))}};
 new IntersectionObserver(([entry])=>{introVisible=entry.isIntersecting;activate()}).observe(host.closest('.hero'));
 addEventListener('site:motion-owner-change',activate);document.addEventListener('visibilitychange',activate);addEventListener('pageshow',activate);addEventListener('focus',activate);
}
async function boot() {
  const canvas = host.querySelector('.earth-surface'), overlay = host.querySelector('.earth-routes');
  const gl = canvas.getContext('webgl', {alpha:true, antialias:false, powerPreference:'low-power'});
  if (!gl) throw new Error('WebGL unavailable');
  const ctx = overlay.getContext('2d'), motion = matchMedia('(prefers-reduced-motion: reduce)');
  const lang = document.documentElement.lang.slice(0,2);
  const words = {ko:['중국','한국','중국','베트남','중국','태국','중국','유럽','애니메이션 일시정지','애니메이션 재생'],en:['China','Korea','China','Vietnam','China','Thailand','China','Europe','Pause animation','Play animation'],zh:['中国','韩国','中国','越南','中国','泰国','中国','欧洲','暂停动画','播放动画']}[lang] || [];
  const DEG=Math.PI/180, tilt=23*DEG;
  const destinations={ko:{thailand:'태국',vietnam:'베트남',korea:'한국',japan:'일본',philippines:'필리핀',europe:'유럽',usa:'미국',mexico:'멕시코'},en:{thailand:'Thailand',vietnam:'Vietnam',korea:'Korea',japan:'Japan',philippines:'Philippines',europe:'Europe',usa:'USA',mexico:'Mexico'},zh:{thailand:'泰国',vietnam:'越南',korea:'韩国',japan:'日本',philippines:'菲律宾',europe:'欧洲',usa:'美国',mexico:'墨西哥'}}[lang]||{};
  const vec=([lon,lat])=>[Math.cos(lat*DEG)*Math.sin(lon*DEG),Math.sin(lat*DEG),Math.cos(lat*DEG)*Math.cos(lon*DEG)];
  for(const route of routes){route.av=vec(route.a);route.bv=vec(route.b);route.omega=Math.acos(route.av.reduce((s,v,i)=>s+v*route.bv[i],0));}
  const image = (url,priority='high') => new Promise((resolve,reject)=>{
    const im=new Image();
    im.decoding='async';
    im.fetchPriority=priority;
    im.onload=()=>resolve(im);
    im.onerror=reject;
    im.src=url;
  });
  // Start the real renderer with small copies of the same satellite textures.
  // Full-resolution textures refine this rotating globe after its first frame.
  const [night,day,outlines,clouds]=await Promise.all([
    image('/assets/earth-start-night248.jpg'),
    image('/assets/earth-start-day248.jpg'),
    fetch('/assets/china-outline.json').then(r=>r.json()),
    image('/assets/earth-start-clouds248.png')
  ]);
  await waitForView();
  let rendererReady=false;const badgeSprites=[];
  const equipmentPhotos=equipmentAssets.map((url,index)=>{const im=new Image();im.onload=()=>{badgeSprites[index]=makeBadge(im,index);if(rendererReady)requestPaint()};im.src=url;return im});
  // Static geography is prepared once, rather than rebuilt on every frame/new departure.
  function simplify(points,tolerance=.08){if(points.length<4)return points;const keep=new Set([0,points.length-1]),stack=[[0,points.length-1]],squared=tolerance*tolerance;while(stack.length){const [first,last]=stack.pop(),a=points[first],b=points[last],dx=b[0]-a[0],dy=b[1]-a[1],length=dx*dx+dy*dy;let maximum=squared,index=-1;for(let i=first+1;i<last;i++){const p=points[i],t=length?Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/length)):0,x=p[0]-a[0]-t*dx,y=p[1]-a[1]-t*dy,d=x*x+y*y;if(d>maximum){maximum=d;index=i}}if(index>=0){keep.add(index);stack.push([first,index],[index,last])}}return [...keep].sort((a,b)=>a-b).map(i=>points[i])}
  const outlineVectors=outlines.map(outline=>simplify(outline).map(vec));
  const routeSegments=512;
  for(const route of routes)route.samples=Array.from({length:routeSegments+1},(_,i)=>routeVector(route,i/routeSegments));
  const vertex=`attribute vec2 position;varying vec2 uv;void main(){uv=position;gl_Position=vec4(position,0.,1.);}`;
  const fragment=`precision highp float;
  varying vec2 uv;uniform sampler2D nightTex;uniform sampler2D dayTex;uniform sampler2D cloudTex;uniform float cloudTime;uniform float angle;uniform float tilt;
  void main(){vec2 p=uv*1.14;float rr=dot(p,p);float r=sqrt(rr);
    if(rr>1.){float a=exp(-(r-1.)*43.)*.40;gl_FragColor=vec4(vec3(.10,.44,.88)*a,a);return;}
    float z=sqrt(1.-rr);float y=p.y*cos(tilt)+z*sin(tilt);float zz=z*cos(tilt)-p.y*sin(tilt);
    float lon=atan(p.x,zz)+angle;float lat=asin(y);vec2 tex=vec2(fract(lon/6.2831853+.5),.5-lat/3.14159265);
    vec3 n=texture2D(nightTex,tex).rgb;vec3 d=texture2D(dayTex,tex).rgb;
    float light=max(n.r-n.b*.65,0.);float water=smoothstep(.015,.12,d.b-max(d.r,d.g*.82));
    vec3 terrain=vec3(.016,.037,.075)+d*vec3(.66,.78,.92)+n*vec3(.07,.13,.20)+vec3(.005,.035,.10)*water;
    vec3 normal=vec3(p.x,p.y,z);float sun=max(dot(normal,normalize(vec3(-.25,.55,1.))),0.);
    vec2 cloudUv=vec2(fract(tex.x+cloudTime*.00022),tex.y);
    float cloud=texture2D(cloudTex,cloudUv).a;
    float shadow=texture2D(cloudTex,cloudUv+vec2(.0018,-.0015)).a;
    vec3 city=vec3(.66,.83,1.)*pow(light,1.04)*3.0;
    vec3 col=terrain*(.44+.56*sun)*(1.-shadow*.14)+city*(1.-cloud*.25);float rim=pow(1.-z,3.8);
    col+=vec3(.59,.73,.88)*cloud*.30*(.28+.72*sun);
    col+=vec3(.04,.25,.56)*rim;col*=smoothstep(0.,.09,z);
    gl_FragColor=vec4(col,1.);}`;
  function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;}
  const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error('Shader linking');gl.useProgram(program);
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const textureLimit=Math.min(innerWidth<750?2048:3072,gl.getParameter(gl.MAX_TEXTURE_SIZE));
  const textures=[];
  function uploadTexture(index,im){
    let input=im;
    if(im.width>textureLimit){
      input=document.createElement('canvas');
      input.width=textureLimit;
      input.height=Math.round(im.height*textureLimit/im.width);
      input.getContext('2d').drawImage(im,0,0,input.width,input.height);
    }
    const texture=textures[index]||(textures[index]=gl.createTexture());
    gl.activeTexture(gl.TEXTURE0+index);
    gl.bindTexture(gl.TEXTURE_2D,texture);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,input);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.uniform1i(gl.getUniformLocation(program,['nightTex','dayTex','cloudTex'][index]),index);
  }
  for(const [index,texture] of [night,day,clouds].entries()) uploadTexture(index,texture);
  async function upgradeTextures(){
    await new Promise(resolve=>requestAnimationFrame(resolve));
    for(const [index,url] of [[1,'/assets/earth-day.jpg'],[0,'/assets/earth-night.jpg'],[2,'/assets/earth-clouds.png']]){
      await waitForView();
      const texture=await image(url,'low');
      await waitForView();
      uploadTexture(index,texture);
      requestPaint();
      await new Promise(resolve=>requestAnimationFrame(resolve));
    }
    host.dataset.textureQuality='full';
  }
  const angleLoc=gl.getUniformLocation(program,'angle'),cloudTimeLoc=gl.getUniformLocation(program,'cloudTime');gl.uniform1f(gl.getUniformLocation(program,'tilt'),tilt);
  let size=0,radius=0,angle=110*DEG,time=0,last=0,frame=0,visible=true,paused=motion.matches;
  let pageFocused=document.hasFocus(),tabActive=!document.body.classList.contains('motion-passive'),frameRect=null,quality=1,lastMetadata=0,frameSum=0,frameCount=0,lastQualityChange=0,terrainScale=1;
  let viewCos=Math.cos(angle),viewSin=Math.sin(angle);
  const tiltCos=Math.cos(tilt),tiltSin=Math.sin(tilt);
  const pause=host.querySelector('.earth-pause');host.after(pause);pause.hidden=false;
  // Clicking the control should not scroll the document to focus it.
  pause.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse')event.preventDefault();});
  function buttonState(){pause.setAttribute('aria-label',words[paused?9:8]);pause.setAttribute('aria-pressed',String(paused));pause.innerHTML=paused?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 9 6-9 6z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>';}
  function project(v){const x=v[0]*viewCos-v[2]*viewSin,z0=v[0]*viewSin+v[2]*viewCos,y=v[1]*tiltCos-z0*tiltSin,z=v[1]*tiltSin+z0*tiltCos;return{x:size/2+x*radius,y:size/2-y*radius,z,visible:z>0||x*x+y*y>1.003};}
  function path(points,color,width){ctx.beginPath();let pen=false;for(const p of points){if(p.visible){pen?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);pen=true;}else pen=false;}ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}
  function arc(route,t){const n=Math.max(0,Math.min(1,t))*routeSegments,i=Math.min(routeSegments-1,Math.floor(n)),p=n-i,a=route.samples[i],b=route.samples[i+1];return project([a[0]+(b[0]-a[0])*p,a[1]+(b[1]-a[1])*p,a[2]+(b[2]-a[2])*p]);}
  function label(p,text,dx,dy){
    if(p.z<.15)return;ctx.font=`500 ${size<500?11:13}px "Sourcing Round",sans-serif`;
    const w=ctx.measureText(text).width,left=p.x+dx-7,top=p.y+dy-15,rect=frameRect;
    if(rect.left+left<8||rect.left+left+w+14>innerWidth-12||rect.top+top<96||rect.top+top+24>innerHeight-8)return;
    ctx.fillStyle='rgba(4,15,31,.78)';ctx.beginPath();ctx.roundRect(left,top,w+14,24,8);ctx.fill();ctx.fillStyle='#deeeff';ctx.fillText(text,p.x+dx,p.y+dy+1);
  }
  let dragOffset=0,dragging=false,previousX=0,manualRoutes=false,manualTime=0;
  function lightSprite(){
    const im=document.createElement('canvas');
    im.width=im.height=128;
    const c=im.getContext('2d'),halo=c.createRadialGradient(64,64,0,64,64,32);
    halo.addColorStop(0,meteorLight.inner);
    halo.addColorStop(.12,meteorLight.body);
    halo.addColorStop(.29,meteorLight.halo);
    halo.addColorStop(.58,meteorLight.wash);
    halo.addColorStop(1,meteorLight.clear);
    c.fillStyle=halo;
    c.fillRect(0,0,128,128);
    const core=c.createRadialGradient(64,64,0,64,64,4.8);
    core.addColorStop(0,meteorLight.core);
    core.addColorStop(.48,meteorLight.core);
    core.addColorStop(1,'rgba(226,254,255,0)');
    c.fillStyle=core;
    c.beginPath();
    c.arc(64,64,4.8,0,Math.PI*2);
    c.fill();
    return im;
  }
  const destinationSprite=lightSprite();
  function glow(p,strength=1){if(!p.visible)return;ctx.save();ctx.globalAlpha*=strength;ctx.drawImage(destinationSprite,p.x-32,p.y-32,64,64);ctx.restore()}
  function meteorHead(route,head,ingress=0){
    glow(arc(route,head),1-ingress*.72);
  }
  function comet(route,head,ingress){
    const unit=Math.max(.72,Math.min(1.2,size/1100));
    const points=screenTrail(t=>arc(route,t),head,cometLength(size),ingress);
    if(points.length<2)return;
    const groups=[];let group=[];for(const p of points){if(p.visible)group.push(p);else if(group.length){groups.push(group);group=[]}}if(group.length)groups.push(group);
    const trace=(points,width)=>{const left=[],right=[];for(let i=0;i<points.length;i++){const p=points[i],a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)],length=Math.hypot(b.x-a.x,b.y-a.y)||1,nx=-(b.y-a.y)/length,ny=(b.x-a.x)/length,half=width*unit*Math.pow(p.q,1.15);left.push([p.x+nx*half,p.y+ny*half]);right.push([p.x-nx*half,p.y-ny*half]);}ctx.beginPath();left.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));right.reverse().forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath();ctx.fill();};
    // Brightness stays white along the body; only its width narrows into the tail.
    ctx.save();ctx.globalCompositeOperation='lighter';
    for(const points of groups){if(points.length<2)continue;
      ctx.shadowBlur=0;ctx.fillStyle=meteorLight.tailHalo;trace(points,4.2);ctx.fillStyle=meteorLight.tailAura;trace(points,2.2);
      ctx.shadowBlur=0;ctx.fillStyle=meteorLight.tailBody;trace(points,1.15);
      ctx.fillStyle=meteorLight.core;trace(points,.67);
    }ctx.restore();
  }
  function pointOnScreen(p,rect){return rect.left+p.x>=0&&rect.left+p.x<=document.documentElement.clientWidth&&rect.top+p.y>=0&&rect.top+p.y<=innerHeight}
  function equipmentBadge(event,occupied,rect){
    const transit=event.kind==='transit',p=transit?arc(routes[event.routeIndex],event.progress):project(vec(event.coord)),im=equipmentPhotos[event.photo];if((transit?!p.visible:p.z<=.04)||!pointOnScreen(p,rect)||!im.complete||!im.naturalWidth)return false;
    const diameter=(transit?Math.max(28,Math.min(36,size*.029)):Math.max(34,Math.min(46,size*.037)))*(shipmentItems[event.photo].badgeScale||1),baseX=p.x-diameter/2;
    const minX=Math.max(8,8-rect.left),maxX=Math.min(size-diameter-8,document.documentElement.clientWidth-rect.left-diameter-8),minY=Math.max(8,104-rect.top),maxY=Math.min(size-diameter-8,innerHeight-rect.top-diameter-8);
    if(maxX<minX||maxY<minY)return false;
    const clampTo=(value,min,max)=>Math.max(min,Math.min(max,value));
    const xOffsets=[0,-diameter-8,diameter+8,-diameter*2-16,diameter*2+16];
    const rows=[p.y-diameter-event.lift,p.y+14,p.y-diameter*2-event.lift-10,p.y+diameter+26];
    let slot,best;
    for(const row of rows){for(const shift of xOffsets){const x=clampTo(baseX+shift,minX,maxX),y=clampTo(row,minY,maxY);let overlap=0;
      for(const b of occupied)overlap+=Math.max(0,Math.min(x+diameter+5,b.x+b.d+5)-Math.max(x,b.x))*Math.max(0,Math.min(y+diameter+5,b.y+b.d+5)-Math.max(y,b.y));
      const candidate={x,y,d:diameter,overlap};if(!best||overlap<best.overlap)best=candidate;if(overlap===0){slot=candidate;break}
    }if(slot)break}
    // A nearby row/column keeps close European cargo visible instead of dropping it.
    if(!slot)slot=best;if(!slot)return false;
    const {x,y}=slot;occupied.push(slot);
    ctx.save();ctx.globalAlpha=event.alpha;if(!transit){ctx.strokeStyle='rgba(170,229,255,.6)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p.x,p.y-3);ctx.lineTo(x+diameter/2,y+diameter);ctx.stroke();}
    const sprite=badgeSprites[event.photo];if(sprite)ctx.drawImage(sprite,x-diameter/6,y-diameter/6,diameter*4/3,diameter*4/3);ctx.restore();return true;
  }
  // Crop, color-correct and rasterize each small cargo badge once, never in the frame loop.
  function makeBadge(im,index){
    const sprite=document.createElement('canvas');sprite.width=sprite.height=160;const paint=sprite.getContext('2d'),item=shipmentItems[index],d=120,x=20,y=20;
    const fill=paint.createLinearGradient(x,y,x+d,y+d);fill.addColorStop(0,item.badgeTone==='steel'?'rgba(54,88,115,.96)':'rgba(245,252,255,.90)');fill.addColorStop(1,item.badgeTone==='steel'?'rgba(14,41,65,.92)':'rgba(206,232,249,.70)');paint.shadowColor='#62c7ff';paint.shadowBlur=24;paint.fillStyle=fill;paint.beginPath();paint.arc(80,80,60,0,Math.PI*2);paint.fill();paint.shadowBlur=0;paint.strokeStyle='rgba(221,248,255,.8)';paint.lineWidth=2.5;paint.stroke();
    const c=item.crop||[0,0,1,1],sx=c[0]*im.naturalWidth,sy=c[1]*im.naturalHeight,sw=c[2]*im.naturalWidth,sh=c[3]*im.naturalHeight,scale=Math.min(d*(item.badgeFit||.7)/sw,d*(item.badgeFit||.7)/sh),w=sw*scale,h=sh*scale;
    paint.beginPath();paint.arc(80,80,d*(item.badgeClip||.44),0,Math.PI*2);paint.clip();paint.globalCompositeOperation=item.alpha?'source-over':'multiply';paint.filter=item.filter||'none';paint.drawImage(im,sx,sy,sw,sh,80-w/2,80-h/2,w,h);return sprite;
  }
  function draw(){
    const state=sequence(time,motion.matches),screen=host.getBoundingClientRect(),hero=host.closest('.hero').getBoundingClientRect();frameRect=screen;const metadataDue=performance.now()-lastMetadata>120||paused||dragging;angle=(state.longitude+dragOffset)*DEG;
    // Dragging changes the view, never launches another flight or loops its heads.
    const flights=state.legs;
    const routeFlights=routes.map((route,index)=>({route,index,flight:flightForRoute(time,route,motion.matches,state)}));
    viewCos=Math.cos(angle);viewSin=Math.sin(angle);
    if(metadataDue){lastMetadata=performance.now();host.dataset.phase=state.phase;host.dataset.longitude=(state.longitude+dragOffset).toFixed(2);
    host.dataset.routeHead=state.progress.toFixed(3);host.dataset.routeTail=state.tail.toFixed(3);host.dataset.routeOpacity=state.opacity.toFixed(3);
    host.dataset.manualRoutes=String(manualRoutes);host.dataset.americaRouteOpacity=flights.america.opacity.toFixed(3);
    host.dataset.manualClock=manualTime.toFixed(3);host.dataset.manualHeads=manualRoutes?[0,1,2,3].map(()=>flights.america.progress.toFixed(3)).join(','):'';
    host.dataset.americaHead=flights.america.progress.toFixed(4);host.dataset.americaTail=flights.america.tail.toFixed(4);host.dataset.flightCycle=String(Math.floor(time/CYCLE_SECONDS));}
    const left=Math.max(0,screen.left,hero.left),right=Math.min(innerWidth,screen.right,hero.right),top=Math.max(0,screen.top,hero.top),bottom=Math.min(innerHeight,screen.bottom,hero.bottom);if(right<=left||bottom<=top)return;
    gl.enable(gl.SCISSOR_TEST);gl.scissor(Math.floor((left-screen.left)*terrainScale),Math.floor((screen.bottom-bottom)*terrainScale),Math.ceil((right-left)*terrainScale),Math.ceil((bottom-top)*terrainScale));gl.uniform1f(angleLoc,angle);gl.uniform1f(cloudTimeLoc,time);gl.drawArrays(gl.TRIANGLES,0,6);ctx.clearRect(0,0,size,size);
    // The China boundary stays geographically attached to the rotating Earth.
    ctx.shadowColor='#5abfee';ctx.shadowBlur=7;
    for(const outline of outlineVectors){const pts=outline.map(project);pts.push(pts[0]);path(pts,'rgba(76,168,255,.8)',1);if(pts.every(p=>p.z>0)){ctx.fillStyle='rgba(30,132,255,.10)';ctx.fill();}}
    ctx.shadowBlur=0;
    const active=routeFlights.filter(item=>item.flight.opacity>0),visibleTransits=[];
    for(const {route,flight,index} of active){
      const head=flight.progress;
      // Every flight has a compact tapered meteor tail, rather than a retained cable.
      const tail=Math.max(0,head-(head-(flight.trailStart??flight.tail))*1.28,head-.18);
      ctx.globalAlpha=flight.opacity;
      if(head===0||flight.opacity===0)continue;
      ctx.lineCap='round';ctx.shadowBlur=0;
      if(head>tail)comet(route,head,flight.ingress||0);
      if(head<1||flight.ingress<1){
        ctx.shadowBlur=0;meteorHead(route,head,flight.ingress||0);
      }
      const movingPoint=arc(route,head);if(time%CYCLE_SECONDS>1.1&&head>.035&&head<1&&movingPoint.visible&&pointOnScreen(movingPoint,screen))visibleTransits.push(index);
      ctx.shadowBlur=0;
      if(tail===0){const source=project(route.av);if(source.z>.04){ctx.fillStyle='#c1edff';ctx.beginPath();ctx.arc(source.x,source.y,2,0,Math.PI*2);ctx.fill();}}
    }
    ctx.globalAlpha=1;
    // Destination lights remain attached to the Earth after their trails disappear.
    const labeled=new Set();let destinationLights=0;
    for(const {route,flight} of routeFlights){
      if(flight.arrival<=0)continue;
      const end=project(route.bv);end.visible=end.z>.04&&pointOnScreen(end,screen);
      if(!end.visible)continue;
      destinationLights++;
      ctx.globalAlpha=flight.arrival;
      glow(end,.84+.16*Math.cos(flight.pulseTime*3));
      const ring=(flight.pulseTime%2)/2;
      ctx.strokeStyle=`rgba(133,221,255,${(1-ring)*.38})`;ctx.lineWidth=1;
      ctx.beginPath();ctx.arc(end.x,end.y,4+ring*13,0,Math.PI*2);ctx.stroke();
      if(route.destination!=='china'&&!labeled.has(route.destination)){
        label(end,destinations[route.destination],route.destination==='korea'?-35:12,route.destination==='korea'?-16:20);
        labeled.add(route.destination);
      }
    }
    ctx.globalAlpha=1;
    if(active.length&&active.some(item=>item.flight.tail===0)){ctx.globalAlpha=Math.max(...active.map(item=>item.flight.opacity));label(project(vec([113,35])),words[6],-60,-22);ctx.globalAlpha=1;}
    let badges=0,retained=0;const priority=event=>event.kind==='arrival'?0:event.kind==='departure'?1:2,events=equipmentEvents(time,motion.matches).sort((a,b)=>priority(a)-priority(b)),occupied=[],shown=[],delivered=[],cargo=[],transitPhotos=[];for(const event of events)if(equipmentBadge(event,occupied,screen)){badges++;if(event.retained)retained++;if(event.kind==='arrival')delivered.push(event.routeIndex);if(event.kind==='transit')transitPhotos.push(event.routeIndex);shown.push(event.kind==='transit'?routes[event.routeIndex].group+':transit':event.kind);cargo.push(event.cargoType+':'+event.cargoId)}if(metadataDue){host.dataset.equipmentBadges=String(badges);host.dataset.equipmentEvents=shown.join(',');host.dataset.retainedEquipment=String(retained);host.dataset.arrivalOpacity=flights.asia.arrival.toFixed(3);host.dataset.destinationLights=String(destinationLights);host.dataset.deliveredPhotos=delivered.join(',');host.dataset.shipmentCargo=cargo.join(',');host.dataset.transitHeads=visibleTransits.join(',');host.dataset.transitPhotos=transitPhotos.join(',');}
  }

  function resize(){
    size=host.clientWidth;radius=size/2/1.14;const compact=innerWidth<750,budget=compact?500000:1250000,dpr=Math.min(devicePixelRatio||1,compact?1.2:1.35,Math.sqrt(budget)/size)*quality,overlayDpr=Math.min(devicePixelRatio||1,1.5,Math.sqrt(2200000)/size);
    const terrainPixels=Math.max(1,Math.round(size*dpr)),overlayPixels=Math.max(1,Math.round(size*overlayDpr));terrainScale=terrainPixels/size;
    if(canvas.width!==terrainPixels){canvas.width=canvas.height=terrainPixels;gl.viewport(0,0,terrainPixels,terrainPixels)}
    if(overlay.width!==overlayPixels){overlay.width=overlay.height=overlayPixels}ctx.setTransform(overlayPixels/size,0,0,overlayPixels/size,0,0);
    requestPaint();
  }
  // One scaled clock accelerates rotation, routes and cargo together; frame quality uses real elapsed time.
  function tick(now){frame=0;if(!visible||document.hidden)return;
    if(last&&!paused&&pageFocused&&tabActive){const elapsed=(now-last)/1000;if(!dragging)time+=elapsed*HOME_MOTION_RATE;if(manualRoutes)manualTime+=elapsed*HOME_MOTION_RATE;frameSum+=now-last;frameCount++;
      if(frameCount>=60){if(frameSum/frameCount>23&&quality>.58&&now-lastQualityChange>2000){quality=Math.max(.58,quality*.84);lastQualityChange=now;document.body.classList.toggle('performance-lite',quality<.8);resize()}frameCount=0;frameSum=0;}}
    last=paused?0:now;draw();if(!paused&&pageFocused&&tabActive&&!frame)frame=requestAnimationFrame(tick);
  }
  function requestPaint(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(tick)}
  function sync(){if(frame)cancelAnimationFrame(frame);frame=0;last=0;frameCount=0;frameSum=0;if(visible&&!document.hidden)requestPaint()}
  pause.addEventListener('click',()=>{paused=!paused;buttonState();sync()});
  motion.addEventListener('change',()=>{paused=motion.matches;buttonState();sync()});
  addEventListener('site:motion-owner-change',()=>{tabActive=!document.body.classList.contains('motion-passive');sync()});
  document.addEventListener('visibilitychange',()=>{pageFocused=document.hasFocus();sync()});addEventListener('focus',()=>{pageFocused=true;sync()});addEventListener('blur',()=>{pageFocused=false;sync()});
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting&&entry.intersectionRatio>.02;sync()},{threshold:[0,.02]}).observe(host.closest('.hero'));
  new ResizeObserver(resize).observe(host);
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();paused=true;sync();host.closest('.hero').classList.remove('earth-ready');pause.hidden=true;});
  host.style.touchAction='pan-y';
  host.addEventListener('pointerdown',e=>{if(e.button!==0)return;manualRoutes=true;dragging=true;previousX=e.clientX;host.setPointerCapture(e.pointerId);host.classList.add('is-dragging');requestPaint();});
  host.addEventListener('pointermove',e=>{if(!dragging)return;dragOffset-=(e.clientX-previousX)*.22;previousX=e.clientX;requestPaint();});
  const release=()=>{dragging=false;host.classList.remove('is-dragging');};
  host.addEventListener('pointerup',release);host.addEventListener('pointercancel',release);
  rendererReady=true;
  buttonState();
  resize();
  draw();
  host.dataset.textureQuality='preview';
  host.closest('.hero').classList.add('earth-ready');
  sync();
  upgradeTextures().catch(()=>{});
}
