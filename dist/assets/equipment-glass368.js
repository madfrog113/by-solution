// Quiet transparent films behind the equipment map; independent from map geometry.
const vertex="precision mediump float;\nattribute vec2 a_uv;uniform float u_time;uniform float u_layer;uniform float u_aspect;\nvarying vec2 v_uv;varying vec3 v_normal;varying vec3 v_position;\nvec3 surface(vec2 uv){float x=(uv.x-.5)*14.,phase=u_layer*1.4,twist=sin(x*.32+phase+u_time*.09)*.7,width=(uv.y-.5)*1.65;\nfloat y=sin(x*.38+phase+u_time*.10)*1.1+width*cos(twist),z=cos(x*.26+phase+u_time*.07)*.6+width*sin(twist);float a=.72;\nreturn vec3(x*cos(a)-y*sin(a)+3.8,x*sin(a)+y*cos(a)-.2,z);}\nvoid main(){vec3 p=surface(a_uv),tangent=surface(a_uv+vec2(.001,0.))-p,side=surface(a_uv+vec2(0.,.001))-p;v_normal=normalize(cross(tangent,side));v_position=p;v_uv=a_uv;float distance=8.-p.z;gl_Position=vec4(p.x*1.7/u_aspect,p.y*1.7,0.,distance);}",fragment="precision mediump float;\nvarying vec2 v_uv;varying vec3 v_normal;varying vec3 v_position;\nvoid main(){vec3 V=normalize(vec3(0.,0.,8.)-v_position),N=normalize(v_normal);if(dot(N,V)<0.)N=-N;\nfloat facing=clamp(dot(N,V),0.,1.),fresnel=pow(1.-facing,2.2);vec3 reflected=reflect(-V,N);\nfloat softbox=pow(max(0.,1.-abs(reflected.y*.7+reflected.z*.25-.3)*1.6),6.);\nfloat edge=smoothstep(.95,1.,abs(v_uv.y-.5)*2.),ends=smoothstep(0.,.075,v_uv.x)*(1.-smoothstep(.92,1.,v_uv.x)),hush=smoothstep(-1.,3.,v_position.x);\nvec3 color=mix(vec3(.67,.75,.79),vec3(.95,.99,1.),fresnel)+softbox*.7+edge*.25;\nfloat alpha=(.09+fresnel*.18+softbox*.06+edge*.12)*ends*hush;\ngl_FragColor=vec4(color,min(alpha,.36));}";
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
      cols = 72,
      rows = 14;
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
          dpr = Math.min(devicePixelRatio || 1, 1, Math.sqrt(1800000/Math.max(1,rect.width*rect.height)));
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
        for (const layer of [1, 0]) {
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

const hero=document.querySelector('body.equipment-dark367 .hero307-equipment');
if(hero){
 const layer=document.createElement('div');layer.className='equipment-glass368';layer.setAttribute('aria-hidden','true');const canvas=document.createElement('canvas');layer.append(canvas);hero.prepend(layer);
 const scene=createGlass(canvas),reduced=matchMedia('(prefers-reduced-motion:reduce)');
 if(scene){let frame=0,last=0,time=0,visible=false,disposed=false,intro=hero.dataset.intro315State;
 const running=()=>!disposed&&visible&&!document.hidden&&!reduced.matches&&!document.body.classList.contains('motion-passive')&&intro!=='assembling';
 const tick=now=>{frame=0;if(!running())return;const interval=innerWidth<600?50:1000/24;if(!last||now-last>=interval){if(last)time+=Math.min(.1,(now-last)/1000);last=now;scene.draw(time);}frame=requestAnimationFrame(tick);};
 const sync=()=>{cancelAnimationFrame(frame);frame=0;last=0;scene.draw(time);if(running())frame=requestAnimationFrame(tick);};
 const resize=new ResizeObserver(()=>{scene.resize();scene.draw(time);});resize.observe(hero);
 const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:.02});view.observe(hero);
 const assembly=new MutationObserver(()=>{const next=hero.dataset.intro315State;if(next!==intro){intro=next;sync();}});assembly.observe(hero,{attributes:true,attributeFilter:['data-intro315-state']});
 document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);addEventListener('site:motion-owner-change',sync);addEventListener('pageshow',sync);
 addEventListener('pagehide',event=>{if(event.persisted)return;disposed=true;cancelAnimationFrame(frame);resize.disconnect();view.disconnect();assembly.disconnect();scene.dispose();document.removeEventListener('visibilitychange',sync);reduced.removeEventListener('change',sync);removeEventListener('site:motion-owner-change',sync);removeEventListener('pageshow',sync);},{once:true});scene.resize();sync();
 }else layer.remove();
}
