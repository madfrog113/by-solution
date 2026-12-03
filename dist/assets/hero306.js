// Homepage-only glass composition. Motion is autonomous; pointer position is never sampled.
const vertex = `
precision mediump float;
attribute vec2 a_uv;
uniform float u_time;
uniform float u_layer;
uniform float u_aspect;
uniform float u_compact;
varying vec2 v_uv;
varying vec3 v_normal;
varying vec3 v_position;

float curve(float t, vec4 p) {
  float s = 1. - t;
  return s*s*s*p.x + 3.*s*s*t*p.y + 3.*s*t*t*p.z + t*t*t*p.w;
}

vec3 surface(vec2 uv) {
  float t = uv.x;
  float phase = u_layer * 1.08;
  float compactCenter;
  float breadth;
  if (u_layer < .5) {
    compactCenter = curve(t, vec4(.90, .09, .61, 1.34));
    breadth = 2.85;
  } else if (u_layer < 1.5) {
    compactCenter = curve(t, vec4(.62, .32, .73, 1.13));
    breadth = 2.45;
  } else {
    compactCenter = curve(t, vec4(1.17, .65, .50, .91));
    breadth = 2.25;
  }
  // Retain the approved material's broad twisting cross-section, with a new
  // lower-left to upper-right, full-width S-shaped arrangement.
  float driver = (t-.5)*13.5;
  float x = (t-.5) * u_aspect * 15.8;
  float roll = 1.05*sin(driver*.43 + phase + u_time*.035)+.45;
  breadth *= .94 + .10*sin(t*3.6 + phase);
  float side = (uv.y-.5)*breadth;
  float y = sin(driver*.54 + phase + u_time*.09)*.92 + side*cos(roll) + (u_layer-1.)*.70;
  float z = cos(driver*.35 + phase + u_time*.065)*.78 + side*sin(roll);
  float angle = .28 + u_time * (6.28318530718 / 180.);
  vec3 desktop = vec3(x*cos(angle)-y*sin(angle),x*sin(angle)+y*cos(angle)+.82,z);

  // The phone has its own upper-scene flow, rather than a crop of the desktop fold.
  compactCenter += sin(t*4.1+phase+u_time*.075)*.025;
  vec3 compact = vec3(x,compactCenter*4.2+side*.52*cos(roll),z*.62);
  float compactAngle = u_time * (6.28318530718 / 180.);
  vec2 compactOffset = compact.xy - vec2(0.,2.1);
  compact.xy = vec2(compactOffset.x*cos(compactAngle)-compactOffset.y*sin(compactAngle),
                    compactOffset.x*sin(compactAngle)+compactOffset.y*cos(compactAngle)) + vec2(0.,2.1);
  return mix(desktop,compact,u_compact);
}

void main() {
  vec3 p = surface(a_uv);
  vec3 tangent = surface(a_uv+vec2(.001,0.))-p;
  vec3 side = surface(a_uv+vec2(0.,.001))-p;
  v_normal = normalize(cross(tangent,side));
  v_position = p;
  v_uv = a_uv;
  gl_Position = vec4(p.x*1.7/u_aspect, p.y*1.7, 0., 8.-p.z);
}`;

const fragment = `
precision mediump float;
uniform float u_layer;
uniform vec2 u_resolution;
uniform vec4 u_quiet;
varying vec2 v_uv;
varying vec3 v_normal;
varying vec3 v_position;

void main() {
  vec3 V = normalize(vec3(0.,0.,8.)-v_position);
  vec3 N = normalize(v_normal);
  if (dot(N,V)<0.) N=-N;
  float facing = clamp(dot(N,V),0.,1.);
  float fresnel = pow(1.-facing,2.15);
  vec3 reflected = reflect(-V,N);
  float softbox = pow(max(0.,1.-abs(reflected.y*.7+reflected.z*.25-.3)*1.6),6.);
  float softbox2 = pow(max(dot(N,normalize(vec3(-.6,1.2,2.))),0.),32.);
  float edge = smoothstep(.95,1.,abs(v_uv.y-.5)*2.);
  float fine = smoothstep(.994,1.,abs(v_uv.y-.5)*2.);
  float shoulder = exp(-pow((abs(v_uv.y-.5)*2.-.79)*29.,2.));

  // A soft reading pocket follows the existing text bounds; it is not a crop mask.
  vec2 screen = gl_FragCoord.xy/u_resolution;
  vec2 q = (screen-u_quiet.xy)/u_quiet.zw;
  float hush = (1.-smoothstep(.18,1.18,length(q)))*.78;
  float reflection = mix(1.,.17,hush)*mix(.43,1.,smoothstep(0.,.62,screen.x));
  vec3 tint = mix(vec3(.65,.83,.94),vec3(.88,.96,1.),u_layer*.27);
  vec3 color = mix(tint,vec3(.94,.99,1.),fresnel*.65);
  color += (softbox*.20 + softbox2*.07 + edge*.28 + fine*.20 + shoulder*.03)*reflection;
  float alpha = (.56 + fresnel*.30 + softbox*.08 + softbox2*.055 + edge*.14)*mix(1.,.56,hush);
  alpha *= mix(.94,1.,smoothstep(0.,.58,screen.x));
  alpha *= 1.-smoothstep(.82,.97,screen.y)*.86;
  float ends = smoothstep(0.,.035,v_uv.x)*(1.-smoothstep(.965,1.,v_uv.x));
  gl_FragColor = vec4(color,clamp(alpha*ends,0.,.94));
}`;

function createGlass(canvas, copy) {
  if (!canvas) return null;
  const gl = canvas.getContext('webgl', {
    alpha: true, antialias: true, premultipliedAlpha: false,
    powerPreference: 'low-power'
  });
  if (!gl) return null;
  const resources = [];
  const compile = (kind, source) => {
    const shader = gl.createShader(kind);
    if (!shader) throw Error('shader');
    resources.push(shader);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader) || 'shader');
    return shader;
  };
  const program = gl.createProgram();
  if (!program) return null;
  try {
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error('link');
    gl.useProgram(program);
    const points = [], indices = [], cols = 160, rows = 24;
    for (let i=0;i<=cols;i++) for (let j=0;j<=rows;j++) points.push(i/cols,j/rows);
    for (let i=0;i<cols;i++) for (let j=0;j<rows;j++) {
      const a=i*(rows+1)+j, b=a+rows+1;
      indices.push(a,b,a+1,b,b+1,a+1);
    }
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(points),gl.STATIC_DRAW);
    const attr = gl.getAttribLocation(program,'a_uv');
    gl.enableVertexAttribArray(attr);
    gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0);
    const index = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,index);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.DEPTH_TEST);
    const uniforms = Object.fromEntries(['time','layer','aspect','compact','resolution','quiet'].map(key=>[key,gl.getUniformLocation(program,`u_${key}`)]));
    let available = true, compact = 0, quiet = [.27,.51,.41,.42];
    canvas.dataset.renderer='webgl';
    canvas.dataset.glassStyle='luminous-ice-material-385';
    canvas.dataset.glassLayers='3';
    canvas.parentElement.dataset.ready='true';
    const lost = event => {
      event.preventDefault(); available=false;
      canvas.parentElement.dataset.ready='false';
    };
    canvas.addEventListener('webglcontextlost',lost);
    return {
      resize() {
        const rect=canvas.getBoundingClientRect();
        const area=Math.max(1,rect.width*rect.height);
        const dpr=Math.min(devicePixelRatio||1,rect.width<700?1.25:1.5,Math.sqrt(2800000/area));
        canvas.width=Math.max(1,Math.round(rect.width*dpr));
        canvas.height=Math.max(1,Math.round(rect.height*dpr));
        gl.viewport(0,0,canvas.width,canvas.height);
        compact=rect.width<=800?1:0;
        if (copy && rect.width && rect.height) {
          const box=copy.getBoundingClientRect();
          quiet=[
            (box.left-rect.left+box.width/2)/rect.width,
            1-(box.top-rect.top+box.height/2)/rect.height,
            box.width/rect.width*.5+.13,
            box.height/rect.height*.5+.11
          ];
        }
      },
      draw(time) {
        if (!available) return;
        gl.clearColor(0,0,0,0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uniforms.time,time);
        gl.uniform1f(uniforms.aspect,canvas.width/canvas.height);
        gl.uniform1f(uniforms.compact,compact);
        gl.uniform2f(uniforms.resolution,canvas.width,canvas.height);
        gl.uniform4f(uniforms.quiet,...quiet);
        for (const layer of [2,1,0]) {
          gl.uniform1f(uniforms.layer,layer);
          gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
        }
      },
      dispose() {
        canvas.removeEventListener('webglcontextlost',lost);
        gl.deleteBuffer(buffer); gl.deleteBuffer(index);
        resources.forEach(shader=>gl.deleteShader(shader));
        gl.deleteProgram(program);
      }
    };
  } catch (error) {
    console.warn('Homepage glass scene unavailable:',String(error));
    gl.deleteProgram(program);
    resources.forEach(shader=>gl.deleteShader(shader));
    return null;
  }
}

const COPY_CYCLE_MS=6000;
const hero=document.querySelector('.hero295-home[data-hero295="home"]');
if (hero) {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const controls=[...document.querySelectorAll('.hero295-pause')];
  const glass=createGlass(hero.querySelector('.hero295-glass canvas'),hero.querySelector('.hero295-copy'));
  const slides=[...hero.querySelectorAll('.hero295-rotation p')];
  const title=hero.querySelector('.hero295-copy h1'),intro=hero.querySelector('.hero295-copy .hero295-intro');
  const copyByLanguage={
    ko:[
      ['찾고, 만들고,\n현장에 맞춥니다.','장비 소싱 · 맞춤 제작 · 장비 개조','미쓰비시 PLC 외주 · 소재·부품 공급','','맞춥니다'],
      ['맞춤 제작부터,\n정교한 제어까지.','장비 맞춤 제작과 현장 개조,','미쓰비시 PLC 프로그램 개발·수정 외주','','제어'],
      ['제품에 맞게,\n공정에 맞게.','제품의 쓰임과 생산 조건을 살펴','알맞은 소재와 부품을 제안합니다.','','공정']
    ],
    en:[
      ['Find. Build.\nMake it work.','Equipment sourcing · Custom builds · Retrofits','Mitsubishi PLC services · Materials & parts','','work'],
      ['Custom builds.\nPrecise control.','Equipment modifications and retrofits,','with Mitsubishi PLC programming services.','','control'],
      ['Fit the product.\nMatch the process.','Materials and components selected','for their use and production conditions.','','process']
    ],
    zh:[
      ['寻找、制造，\n更贴合生产现场。','设备采购 · 定制制造 · 设备改造','三菱 PLC 外包 · 材料与零部件供应','','生产现场'],
      ['按需制造，\n精细控制。','设备定制制造与现场改造，','三菱 PLC 程序开发与修改外包。','','控制'],
      ['因材而选，\n贴合工艺。','结合产品用途与生产条件，','提供合适的材料和零部件。','','工艺']
    ]
  };
  const messages=copyByLanguage[document.documentElement.lang.slice(0,2)]||copyByLanguage.ko;
  const copyAnimations=new Set();
  function settleCopy(){for(const animation of copyAnimations)animation.cancel();copyAnimations.clear();}
  function paintCopy(index,animate){
    if(!title||!intro)return;
    settleCopy();const [headline,first,second,accent,displayAccent]=messages[index];
    const primary=title.querySelector('.hero320-primary')||title;
    primary.replaceChildren();for(const line of headline.split('\n')){const row=document.createElement('span');row.className='hero404-line';const at=displayAccent?line.indexOf(displayAccent):-1;if(at<0)row.textContent=line;else{const point=document.createElement('span');point.className='hero404-accent';point.textContent=displayAccent;row.append(document.createTextNode(line.slice(0,at)),point,document.createTextNode(line.slice(at+displayAccent.length)));}primary.append(row);}title.setAttribute('aria-label',headline.replace('\n',' '));
    intro.replaceChildren(document.createTextNode(first),document.createElement('br'));
    const start=second.indexOf(accent);
    if(start>=0){const key=document.createElement('span');key.className='hero316-keyword';key.textContent=accent;intro.append(document.createTextNode(second.slice(0,start)),key,document.createTextNode(second.slice(start+accent.length)));}
    else intro.append(document.createTextNode(second));
    hero.dataset.copy345Index=String(index);hero.dataset.copy345Count=String(messages.length);hero.dataset.copyCycleMs=String(COPY_CYCLE_MS);
    if(!animate||reduced.matches||!Element.prototype.animate)return;
    for(const [i,node] of [title,intro].entries()){
      const animation=node.animate([{opacity:.25,translate:'0px 20px'},{opacity:1,translate:'0px 0px'}],{duration:1000,delay:i*80,easing:'cubic-bezier(.25,.55,.35,1)',fill:'backwards'});
      copyAnimations.add(animation);animation.finished.then(()=>copyAnimations.delete(animation),()=>copyAnimations.delete(animation));
    }
  }
  let paused=false, visible=true, frame=0, last=0, elapsed=0, activeSlide=-1, disposed=false;
  const draw=()=>{
    glass?.draw(elapsed);
    const index=reduced.matches?0:Math.floor(elapsed*1000/COPY_CYCLE_MS)%messages.length;
    if (index!==activeSlide) {
      paintCopy(index,activeSlide>=0);
      activeSlide=index;
      slides.forEach((slide,i)=>{
        slide.dataset.active=String(i===index);
        slide.setAttribute('aria-hidden',String(!reduced.matches && i!==index));
      });
    }
  };
  const running=()=>!disposed && visible && !document.hidden && !paused && !reduced.matches && !document.body.classList.contains('motion-passive');
  const tick=now=>{
    frame=0;
    if (!running()) return;
    const interval=innerWidth<550?50:1000/30;
    if (!last || now-last>=interval) {
      if (last) elapsed+=Math.min((now-last)/1000,.1);
      last=now;
      draw();
    }
    frame=requestAnimationFrame(tick);
  };
  const sync=()=>{
    cancelAnimationFrame(frame); frame=0; last=0;
    if(!running())settleCopy();
    hero.dataset.running=String(running());
    draw();
    if (running()) frame=requestAnimationFrame(tick);
  };
  const resize=()=>{glass?.resize();draw();};
  resize();
  const observer=new ResizeObserver(resize);
  observer.observe(hero);
  const visibility=new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting; sync();
  },{threshold:.05});
  visibility.observe(hero);
  for (const button of controls) button.addEventListener('click',()=>{
    paused=!paused;
    for (const control of controls) {
      control.setAttribute('aria-pressed',String(paused));
      control.setAttribute('aria-label',paused?control.dataset.playLabel:control.dataset.pauseLabel);
      control.querySelector('path')?.setAttribute('d',paused?'m9 6 9 6-9 6Z':'M9 6v12M15 6v12');
    }
    sync();
  });
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',sync);
  addEventListener('site:motion-owner-change',sync);
  document.fonts?.ready.then(()=>{if(!disposed) resize();});
  addEventListener('pagehide',event=>{
    if(event.persisted) return;
    disposed=true; cancelAnimationFrame(frame);settleCopy();
    observer.disconnect(); visibility.disconnect(); glass?.dispose();
  },{once:true});
  addEventListener('pageshow',sync);
  sync();
}
