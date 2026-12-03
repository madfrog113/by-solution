// Geometry and glass shaders are reused from the approved design. No pointer input.
const vertex = "\nprecision mediump float;\nattribute vec2 a_uv;\nuniform float u_time;\nuniform float u_layer;\nuniform float u_aspect;\nvarying vec2 v_uv;\nvarying vec3 v_normal;\nvarying vec3 v_position;\nvec3 surface(vec2 uv){\n float x=(uv.x-.5)*13.;\n float phase=u_layer*1.05;\n float twist=1.05*sin(x*.43+phase)+.45;\n float width=(uv.y-.5)*2.25;\n float y=sin(x*.51+phase+u_time*.12)*.72+width*cos(twist)+(u_layer-1.)*.7;\n float z=cos(x*.35+phase+u_time*.09)*.72+width*sin(twist);\n float a=.39;\n return vec3(x*cos(a)-y*sin(a)+1.55,x*sin(a)+y*cos(a)+1.45,z);\n}\nvoid main(){\n vec3 p=surface(a_uv);\n vec3 tangent=surface(a_uv+vec2(.001,0.))-p;\n vec3 side=surface(a_uv+vec2(0.,.001))-p;\n v_normal=normalize(cross(tangent,side));\n v_position=p;\n v_uv=a_uv;\n float distance=8.-p.z;\n gl_Position=vec4(p.x*1.7/u_aspect,p.y*1.7,0.,distance);\n}",
  fragment = "\nprecision mediump float;\nuniform float u_layer;\nvarying vec2 v_uv;\nvarying vec3 v_normal;\nvarying vec3 v_position;\nvoid main(){\n vec3 V=normalize(vec3(0.,0.,8.)-v_position);\n vec3 N=normalize(v_normal);\n if(dot(N,V)<0.)N=-N;\n float facing=clamp(dot(N,V),0.,1.);\n float fresnel=pow(1.-facing,2.15);\n vec3 reflected=reflect(-V,N);\n float softbox=pow(max(0.,1.-abs(reflected.y*.7+reflected.z*.25-.3)*1.6),6.);\n float softbox2=pow(max(dot(N,normalize(vec3(-.6,1.2,2.))),0.),32.);\n float edge=smoothstep(.945,1.,abs(v_uv.y-.5)*2.);\n float fine=smoothstep(.993,1.,abs(v_uv.y-.5)*2.);\n float shoulder=exp(-pow((abs(v_uv.y-.5)*2.-.78)*32.,2.));\n vec3 tint=mix(vec3(.16,.38,.46),vec3(.57,.71,.9),u_layer*.27);\n vec3 color=mix(tint,vec3(.78,.94,1.),fresnel*.8);\n color+=softbox*.85+softbox2*.58+edge*.33+fine*.28+shoulder*.055;\n float alpha=.32+fresnel*.5+softbox*.32+softbox2*.22+edge*.25;\n float ends=smoothstep(0.,.075,v_uv.x)*(1.-smoothstep(.92,1.,v_uv.x));\n gl_FragColor=vec4(color,clamp(alpha*ends,0.,.85));\n}";
const chinaOutline = "M445.9 394.7L436.7 391.5L436.4 382.6L441.9 377.9L454.2 374.9L460.6 375.2L463.1 379.2L458.2 383.7L455.6 389.7L445.9 394.7ZM118.7 143.6L117.8 137.6L125.5 134.9L115.4 116.9L137.6 112.7L143.3 110.4L151.4 91.8L173.6 95.2L179.9 90.5L180.4 80.1L189.7 79.1L198.2 72.2L202.6 71.3L205.6 78.6L215.0 84.1L230.9 88.0L238.7 96.4L234.4 108.5L238.4 113.0L251.7 114.8L266.8 116.3L280.3 122.7L287.2 123.9L292.3 133.5L298.9 139.7L311.3 139.4L334.4 141.7L349.3 140.3L360.3 141.8L376.9 148.2L390.4 148.2L395.4 151.4L408.4 145.8L426.5 142.2L443.3 141.8L456.4 138.1L464.5 132.6L472.3 129.1L470.5 125.6L466.9 121.6L472.8 114.9L479.1 115.9L490.6 118.0L501.8 112.5L518.8 108.4L527.0 101.6L534.9 98.6L551.2 97.2L560.0 98.4L561.3 94.7L551.1 87.4L542.1 84.1L533.5 87.9L522.5 86.3L516.1 87.6L513.2 83.4L521.1 73.0L526.6 65.2L540.0 69.1L555.8 62.5L555.7 57.9L565.8 46.9L572.1 43.6L571.9 37.8L565.8 35.4L575.0 30.2L589.0 28.3L603.8 28.0L620.6 31.1L630.4 35.0L637.3 45.4L641.5 49.9L645.4 56.3L649.6 66.5L669.1 69.8L682.3 77.2L686.9 87.0L703.9 87.0L713.6 82.9L732.1 79.8L726.2 89.2L721.9 93.0L718.0 104.4L710.5 114.5L696.9 112.7L687.3 116.3L690.2 125.2L688.6 137.5L682.9 137.8L683.0 143.1L675.7 137.0L671.3 142.8L654.0 147.3L655.7 152.7L646.1 152.4L640.7 149.1L633.0 156.5L620.7 162.1L611.6 168.7L595.9 171.8L587.7 176.6L575.6 179.5L581.6 174.6L579.2 170.6L588.1 163.6L582.2 158.2L572.4 161.8L559.8 169.1L552.9 175.8L541.9 176.3L536.2 181.1L542.1 188.2L551.2 189.9L551.6 194.5L560.5 197.6L573.0 190.1L583.0 194.2L590.2 194.5L592.0 199.9L576.2 202.8L570.9 208.4L560.0 213.7L554.3 220.9L566.3 226.7L570.7 236.9L577.6 246.4L585.2 254.4L585.0 262.1L578.0 265.0L580.6 270.5L587.2 273.7L585.5 282.2L582.7 290.5L576.4 291.4L568.2 302.6L559.2 316.3L548.8 328.7L533.4 338.3L517.8 347.1L505.2 348.3L498.3 352.9L494.4 349.5L488.1 354.7L472.4 359.9L460.6 361.5L456.8 372.5L450.6 373.1L447.6 365.5L450.3 361.5L435.3 358.2L430.0 359.9L418.7 357.2L413.4 352.9L415.1 346.9L404.9 345.0L399.5 341.1L389.9 346.7L379.1 347.9L370.1 347.8L364.1 350.4L358.3 351.9L360.0 363.8L354.0 363.5L353.0 361.1L352.7 356.8L344.5 359.8L339.6 357.9L331.3 354.0L334.6 345.3L327.5 343.3L324.8 333.7L313.0 335.5L314.3 323.1L324.9 314.4L325.4 305.9L325.0 297.9L320.2 295.4L316.4 289.3L309.9 290.1L297.8 288.5L301.6 284.2L296.3 277.7L288.3 282.1L278.9 279.5L266.0 286.1L255.8 293.9L246.8 295.2L241.9 292.4L236.0 292.1L228.0 289.7L221.9 292.4L214.5 300.1L213.6 291.9L206.7 294.1L193.7 293.1L181.0 290.7L171.9 286.1L163.2 284.1L159.5 279.1L153.2 277.6L141.9 270.8L132.9 267.6L128.2 270.1L112.7 262.8L101.7 256.2L98.5 244.8L106.6 246.2L106.9 240.9L102.5 235.5L103.6 227.1L91.6 214.9L73.2 210.7L69.8 202.7L61.6 197.8L59.6 194.8L57.9 188.9L58.3 184.9L51.5 182.5L47.8 183.5L45.0 173.9L48.2 171.5L46.6 169.1L57.3 164.2L65.0 162.2L76.9 163.5L81.1 156.9L95.5 155.7L99.5 151.5L117.1 145.9L118.7 143.6Z";
function createGlass(canvas) {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: true,
    premultipliedAlpha: false,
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
    const points = [],
      indices = [],
      cols = 176,
      rows = 30;
    for (let i = 0; i <= cols; i++) for (let j = 0; j <= rows; j++) points.push(i / cols, j / rows);
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const a = i * (rows + 1) + j,
        b = a + rows + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
    const attr = gl.getAttribLocation(program, 'a_uv');
    gl.enableVertexAttribArray(attr);
    gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);
    const index = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.DEPTH_TEST);
    const uniforms = {
      time: gl.getUniformLocation(program, 'u_time'),
      layer: gl.getUniformLocation(program, 'u_layer'),
      aspect: gl.getUniformLocation(program, 'u_aspect')
    };
    let available = true;
    canvas.dataset.renderer = 'webgl';
    canvas.parentElement.dataset.ready = 'true';
    canvas.addEventListener('webglcontextlost', e => {
      e.preventDefault();
      available = false;
      canvas.parentElement.dataset.ready = 'false';
    });
    return {
      resize() {
        const rect = canvas.getBoundingClientRect(),
          dpr = Math.min(devicePixelRatio || 1, rect.width < 700 ? 1.25 : 1.5);
        canvas.width = Math.max(1, Math.round(rect.width * dpr));
        canvas.height = Math.max(1, Math.round(rect.height * dpr));
        gl.viewport(0, 0, canvas.width, canvas.height);
      },
      draw(time) {
        if (!available) return;
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uniforms.time, time);
        gl.uniform1f(uniforms.aspect, canvas.width / canvas.height);
        for (const layer of [2, 1, 0]) {
          gl.uniform1f(uniforms.layer, layer);
          gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
        }
      },
      dispose() {
        gl.deleteBuffer(buffer);
        gl.deleteBuffer(index);
        resources.forEach(shader => gl.deleteShader(shader));
        gl.deleteProgram(program);
      }
    };
  } catch (error) {
    console.warn('Glass scene unavailable:', String(error));
    gl.deleteProgram(program);
    resources.forEach(shader => gl.deleteShader(shader));
    return null;
  }
}
function createMap2D(element) {
  const ctx = element.getContext('2d', {
    alpha: true
  });
  if (!ctx) return null;
  const outline = new Path2D(chinaOutline);
  let randomState = 74129;
  const random = () => {
    randomState = randomState * 1664525 + 1013904223 >>> 0;
    return randomState / 4294967296;
  };
  const points = [];
  for (let attempts = 0; points.length < 2500 && attempts < 18000; attempts++) {
    const x = 45 + random() * 688,
      y = 28 + random() * 367;
    if (ctx.isPointInPath(outline, x, y)) points.push({
      x,
      y,
      z: random(),
      phase: random() * Math.PI * 2,
      size: .45 + random() * .85
    });
  }
  let width = 1,
    height = 1,
    dpr = 1,
    time = 0,
    last = 0,
    frame = 0,
    dirty = true,
    visible = true,
    disposed = false;
  const paint = () => {
    ctx.clearRect(0, 0, width, height);
    const scale = width * .94 / 688;
    const mapWidth = 688 * scale,
      mapHeight = 367 * scale;
    const left = (width - mapWidth) / 2,
      top = (height - mapHeight) / 2;
    // Quiet strands curve around the map; no pointer input or scrolling drives them.
    ctx.lineWidth = .55;
    for (let i = 0; i < 48; i++) {
      const n = i / 47,
        drift = Math.sin(time * .12 + n * 2.1) * height * .018;
      ctx.strokeStyle = `rgba(150,204,224,${.03 + Math.sin(n * Math.PI) * .075})`;
      ctx.beginPath();
      ctx.moveTo(-width * .12, height * (.94 + n * .22));
      ctx.bezierCurveTo(width * (.08 + n * .18), height * (-.22 + n * .18) + drift, width * (.65 + n * .16), height * (1.2 - n * .62) + drift, width * 1.13, height * (-.24 + n * .5));
      ctx.stroke();
      if (i % 4 === 0) {
        const u = (time * .055 + i * .137) % 1,
          v = 1 - u;
        const x = v * v * v * (-width * .12) + 3 * v * v * u * width * (.08 + n * .18) + 3 * v * u * u * width * (.65 + n * .16) + u * u * u * width * 1.13;
        const y = v * v * v * height * (.94 + n * .22) + 3 * v * v * u * (height * (-.22 + n * .18) + drift) + 3 * v * u * u * (height * (1.2 - n * .62) + drift) + u * u * u * height * (-.24 + n * .5);
        ctx.fillStyle = 'rgba(184,229,245,.28)';
        ctx.beginPath();
        ctx.arc(x, y, .9, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.save();
    ctx.translate(left - 45 * scale, top - 28 * scale);
    ctx.scale(scale, scale);
    ctx.fillStyle = 'rgba(81,156,181,.035)';
    ctx.fill(outline);
    ctx.strokeStyle = 'rgba(151,213,230,.36)';
    ctx.lineWidth = .7 / scale;
    ctx.stroke(outline);
    ctx.restore();
    const count = width < 550 ? 1050 : points.length;
    for (let i = 0; i < count; i++) {
      const p = points[i],
        depth = .56 + p.z * .44;
      const breathe = Math.sin(time * .34 + p.phase) * .15;
      const x = left + (p.x - 45) * scale + Math.sin(time * .15 + p.phase) * 1.15;
      const y = top + (p.y - 28) * scale + Math.cos(time * .17 + p.phase) * 1.05;
      ctx.globalAlpha = Math.min(1, Math.max(.16, (.37 + p.z * .4 + breathe) * depth) * (width < 550 ? 1.15 : 1));
      ctx.fillStyle = p.z > .87 ? '#d9f5ff' : '#87bfd4';
      ctx.beginPath();
      ctx.arc(x, y, Math.max(width < 550 ? .65 : .48, p.size * Math.min(1.1, scale) * depth), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    // A small number of floating points provide depth outside the geographic silhouette.
    for (let i = 0; i < 26; i++) {
      const a = i * 2.399963,
        rx = width * (.39 + .07 * Math.sin(i * 3.7)),
        ry = height * (.31 + .08 * Math.cos(i * 2.9));
      const x = width * .54 + Math.cos(a + time * .009) * rx,
        y = height * .51 + Math.sin(a + time * .009) * ry;
      ctx.fillStyle = `rgba(147,207,231,${.06 + i % 4 * .025})`;
      ctx.beginPath();
      ctx.arc(x, y, .7 + i % 3 * .28, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  element.dataset.renderer = 'canvas-particles';
  element.dataset.pointCount = String(points.length);
  element.closest('.hero295-map').dataset.ready = 'true';
  return {
    resize() {
      const rect = element.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(devicePixelRatio || 1, width < 550 ? 1.25 : 1.5);
      element.width = Math.max(1, Math.round(width * dpr));
      element.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    },
    draw(elapsed) {
      time = elapsed;
      paint();
    },
    dispose() {}
  };
}
// A China-shaped point volume, sampled from the existing geographic outline.
// Projection, depth shading and slow camera motion are authored here; no pointer input.
function createDepthMap296(canvas) {
  const gl = canvas.getContext('webgl', {alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:'low-power'});
  if (!gl) return createMap2D(canvas);
  let program,buffer,lost=false,dpr=1,aspect=1.52;
  const shaders=[];
  const vertexSource=`
    precision highp float;
    attribute vec3 a_position;
    attribute vec3 a_detail;
    uniform float u_time;
    uniform float u_aspect;
    uniform float u_dpr;
    varying float v_alpha;
    varying float v_light;
    void main(){
      vec3 p=a_position;
      float yaw=.18+sin(u_time*.18)*.23;
      float pitch=-.2+sin(u_time*.14)*.06;
      float roll=sin(u_time*.1)*.025;
      p.z+=sin(p.x*4.+p.y*5.+u_time*.5)*.012;
      p=vec3(p.x*cos(yaw)+p.z*sin(yaw),p.y,-p.x*sin(yaw)+p.z*cos(yaw));
      p=vec3(p.x,p.y*cos(pitch)-p.z*sin(pitch),p.y*sin(pitch)+p.z*cos(pitch));
      p=vec3(p.x*cos(roll)-p.y*sin(roll),p.x*sin(roll)+p.y*cos(roll),p.z);
      float depth=1.-p.z/3.7;
      float fit=.89;
      gl_Position=vec4(p.x*fit,p.y*fit*u_aspect,0.,depth);
      gl_PointSize=clamp(a_detail.y*u_dpr/depth,.8,4.3);
      float sparkle=.88+.12*sin(u_time*.45+a_detail.x*6.283);
      v_alpha=(.24+.56*a_detail.z+.13*clamp(p.z+.25,0.,1.))*sparkle;
      v_light=clamp(.34+a_detail.z*.48+p.z*.3,0.,1.);
    }`;
  const fragmentSource=`
    precision mediump float;
    varying float v_alpha;
    varying float v_light;
    void main(){
      float radius=length(gl_PointCoord-.5)*2.;
      if(radius>1.)discard;
      float soft=1.-smoothstep(.45,1.,radius);
      vec3 color=mix(vec3(.32,.56,.68),vec3(.83,.95,1.),v_light);
      float alpha=v_alpha*soft;
      gl_FragColor=vec4(color*alpha,alpha);
    }`;
  const compile=(kind,source)=>{const shader=gl.createShader(kind);if(!shader)throw Error('point shader');shaders.push(shader);gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader)||'point compile');return shader;};
  try {
    program=gl.createProgram();if(!program)throw Error('point program');
    gl.attachShader(program,compile(gl.VERTEX_SHADER,vertexSource));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragmentSource));gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('point link');
    const probe=document.createElement('canvas').getContext('2d');
    if(!probe)throw Error('geographic sampling');
    const outline=new Path2D(chinaOutline),points=[],small=innerWidth<550,count=small?3800:8400;
    let seed=29674129;
    const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
    for(let attempts=0;points.length/6<count&&attempts<count*12;attempts++){
      const px=45+random()*688,py=28+random()*367;
      if(!probe.isPointInPath(outline,px,py))continue;
      const x=(px-389)/344,y=(211.5-py)/344;
      const dome=Math.sqrt(Math.max(0,1-x*x-y*y*2.7));
      const front=.15+.2*dome,back=-.11-.045*dome,layer=random();
      const edge=!probe.isPointInPath(outline,px+3,py)||!probe.isPointInPath(outline,px-3,py)||!probe.isPointInPath(outline,px,py+3)||!probe.isPointInPath(outline,px,py-3);
      const z=edge?back+random()*(front-back):layer<.56?front+(random()-.5)*.025:layer<.76?back+(random()-.5)*.02:back+random()*(front-back);
      const light=edge?.9:layer<.56?.82:layer<.76?.16:.38;
      points.push(x,y,z,random(),(small?1.6:1.35)+random()*.9,light);
    }
    gl.useProgram(program);buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(points),gl.STATIC_DRAW);
    const position=gl.getAttribLocation(program,'a_position'),detail=gl.getAttribLocation(program,'a_detail');
    gl.enableVertexAttribArray(position);gl.vertexAttribPointer(position,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(detail);gl.vertexAttribPointer(detail,3,gl.FLOAT,false,24,12);
    const uniforms={time:gl.getUniformLocation(program,'u_time'),aspect:gl.getUniformLocation(program,'u_aspect'),dpr:gl.getUniformLocation(program,'u_dpr')};
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.DEPTH_TEST);
    const parent=canvas.closest('.hero295-map');parent.dataset.ready='true';
    canvas.dataset.renderer='webgl-point-volume';canvas.dataset.pointCount=String(points.length/6);canvas.dataset.depth='perspective';
    canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();lost=true;parent.dataset.ready='false';});
    return {
      resize(){const rect=canvas.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,rect.width<550?1.25:1.5);aspect=rect.width/Math.max(1,rect.height);canvas.width=Math.max(1,Math.round(rect.width*dpr));canvas.height=Math.max(1,Math.round(rect.height*dpr));gl.viewport(0,0,canvas.width,canvas.height);},
      draw(time){if(lost)return;gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(program);gl.uniform1f(uniforms.time,time);gl.uniform1f(uniforms.aspect,aspect);gl.uniform1f(uniforms.dpr,dpr);gl.drawArrays(gl.POINTS,0,points.length/6);canvas.dataset.sceneTime=time.toFixed(2);},
      dispose(){gl.deleteBuffer(buffer);shaders.forEach(shader=>gl.deleteShader(shader));gl.deleteProgram(program);}
    };
  } catch(error) {
    if(buffer)gl.deleteBuffer(buffer);shaders.forEach(shader=>gl.deleteShader(shader));if(program)gl.deleteProgram(program);
    console.warn('Using static-compatible particle fallback:',String(error));
    const fallback=document.createElement('canvas');canvas.replaceWith(fallback);return createMap2D(fallback);
  }
}

const hero = document.querySelector('[data-hero295]');
if (hero) {
  const equipment = hero.dataset.hero295 === 'equipment',
    reduced = matchMedia('(prefers-reduced-motion: reduce)'),
    controls = [...document.querySelectorAll('.hero295-pause')];
  const glassCanvas = hero.querySelector('.hero295-glass canvas'),
    mapCanvas = hero.querySelector('.hero295-map canvas');
  const glass = createGlass(glassCanvas),
    map = mapCanvas ? createDepthMap296(mapCanvas) : null,
    slides = [...hero.querySelectorAll('.hero295-rotation p')];
  let paused = false,
    visible = true,
    frame = 0,
    last = 0,
    elapsed = 0,
    activeSlide = -1,
    disposed = false;
  const draw = () => {
    glass?.draw(equipment ? 0 : elapsed);
    map?.draw(elapsed);
    const index = Math.floor(elapsed / 6) % Math.max(1, slides.length);
    if (index !== activeSlide || reduced.matches) {
      activeSlide = index;
      slides.forEach((slide, i) => {
        slide.dataset.active = String(i === index);
        slide.setAttribute('aria-hidden', String(!reduced.matches && i !== index));
      });
    }
  };
  const running = () => !disposed && visible && !document.hidden && !paused && !reduced.matches && !document.body.classList.contains('motion-passive');
  const tick = now => {
    frame = 0;
    if (!running()) return;
    const interval = innerWidth < 550 ? 50 : 1000 / 30;
    if (!last || now - last >= interval) {
      if (last) elapsed += Math.min((now - last) / 1000, .1);
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    hero.dataset.running = String(running());
    const network=hero.querySelector('.hero296-network');
    network?.classList.add('map-enhanced');
    network?.classList.toggle('map-is-running',running());
    draw();
    if (running()) frame = requestAnimationFrame(tick);
  };
  const resize = () => {
    glass?.resize();
    map?.resize();
    draw();
  };
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(hero);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }, {
    threshold: .05
  });
  visibility.observe(hero);
  for (const button of controls) button.addEventListener('click', () => {
    paused = !paused;
    for (const control of controls) {
      control.setAttribute('aria-pressed', String(paused));
      control.setAttribute('aria-label', paused ? control.dataset.playLabel : control.dataset.pauseLabel);
      control.querySelector('path').setAttribute('d', paused ? 'm9 6 9 6-9 6Z' : 'M9 6v12M15 6v12');
    }
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  addEventListener('site:motion-owner-change', sync);
  addEventListener('pagehide', event => {
    if (event.persisted) return;
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    visibility.disconnect();
    glass?.dispose();
    map?.dispose();
  }, {
    once: true
  });
  addEventListener('pageshow', sync);
  sync();
}