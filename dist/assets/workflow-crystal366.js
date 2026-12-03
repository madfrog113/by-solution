// Faceted geometry and optical treatment from the user-approved crystal oval.
const root=document.querySelector('.source-workflow252');
const panel=root?.querySelector('.source-crystal366');
if(panel){
 const canvas=document.createElement('canvas');canvas.className='workflow-crystal-canvas366';canvas.setAttribute('aria-hidden','true');panel.prepend(canvas);
 const design={clarity:.65,light:1.25};const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 let gl,observer,draw=()=>{},time=0,last=0,frame=0,disposed=false;
 try {
 gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'low-power'});
 if(!gl)throw Error("WebGL unavailable");
 {
  const vertex=`precision mediump float;attribute vec3 a_position;attribute vec3 a_normal;attribute vec3 a_bary;uniform float u_time;varying vec3 v_position;varying vec3 v_normal;varying vec3 v_bary;void main(){float a=.045*sin(u_time*.12),b=.035*sin(u_time*.09);mat3 rotate=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a));vec3 p=rotate*a_position;p.y+=b*p.x;v_position=p;v_normal=normalize(rotate*a_normal);v_bary=a_bary;gl_Position=vec4(p.x*.82,p.y*.84,-p.z*.3,1.-p.z*.15);}`;
  const fragment=`precision mediump float;uniform vec2 u_resolution;uniform float u_clarity;uniform float u_light;uniform float u_back;varying vec3 v_position;varying vec3 v_normal;varying vec3 v_bary;
  vec3 backdrop(vec2 uv){vec3 color=mix(vec3(.024,.075,.12),vec3(.043,.15,.21),uv.x);float band=exp(-pow((uv.y-uv.x*.55-.12)/.12,2.));return color+vec3(.025,.045,.055)*band;}
  vec3 environment(vec3 d){float box=exp(-pow((d.x*.7+d.y-.15)/.32,2.));float strip=exp(-pow((d.x-d.y*.45+.25)/.075,2.));float blue=pow(max(0.,dot(d,normalize(vec3(.6,.2,.8)))),8.);return vec3(.38,.53,.64)+vec3(1.2,1.3,1.4)*box+vec3(.4,.62,.78)*blue+vec3(.9,1.1,1.2)*strip;}
  void main(){vec3 n=normalize(v_normal);if(!gl_FrontFacing)n=-n;vec3 view=normalize(vec3(0.,0.,4.)-v_position);float facing=abs(dot(n,view)),fresnel=.08+.92*pow(1.-facing,4.);vec3 reflection=environment(reflect(-view,n));vec3 r=refract(-view,n,1./1.78),g=refract(-view,n,1./1.80),b=refract(-view,n,1./1.83);vec2 uv=gl_FragCoord.xy/u_resolution;
   vec3 transmission=vec3(backdrop(uv+r.xy*.14).r,backdrop(uv+g.xy*.14).g,backdrop(uv+b.xy*.14).b)*vec3(.84,.98,1.);
   float spec=pow(max(0.,dot(reflect(-normalize(vec3(-.45,.85,1.)),n),view)),65.);float edge=1.-smoothstep(0.,.028,min(v_bary.x,min(v_bary.y,v_bary.z)));
   float interior=pow(abs(dot(g,normalize(vec3(.2,.8,.35)))),24.);
   vec3 color=transmission*(.65-fresnel*.3)+reflection*(.50+fresnel*.65)*u_light+vec3(.8,.95,1.)*(spec*.8+interior*.25)+vec3(.3,.55,.65)*edge*.15;
   float alpha=clamp(.70-u_clarity*.20+fresnel*.45+spec*.35,.30,.98);if(u_back>.5){alpha*=.70;color*=.92;}
   gl_FragColor=vec4(color,alpha);
  }`;
  const compile=(type,source)=>{const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(shader));return shader;};
  const program=gl.createProgram();gl.attachShader(program,compile(gl.VERTEX_SHADER,vertex));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));gl.useProgram(program);
  const data=[],segments=44,sides=8;
  function point(u,v){const t=.42+u*5.38,a=v*Math.PI*2,r=1.+.15*Math.cos(a);let x=r*Math.cos(t),y=r*Math.sin(t)*.88,z=.115*Math.sin(a);const tilt=.42,roll=-.23,yy=y*Math.cos(tilt)-z*Math.sin(tilt),zz=y*Math.sin(tilt)+z*Math.cos(tilt);return [x*Math.cos(roll)-yy*Math.sin(roll),x*Math.sin(roll)+yy*Math.cos(roll),zz];}
  function triangle(a,b,c){const e=b.map((n,i)=>n-a[i]),f=c.map((n,i)=>n-a[i]),normal=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]],len=Math.hypot(...normal)||1;for(let i=0;i<3;i++)data.push(...[a,b,c][i],...normal.map(n=>n/len),...(i===0?[1,0,0]:i===1?[0,1,0]:[0,0,1]));}
  for(let i=0;i<segments;i++)for(let j=0;j<sides;j++){const a=point(i/segments,j/sides),b=point((i+1)/segments,j/sides),c=point((i+1)/segments,(j+1)/sides),d=point(i/segments,(j+1)/sides);triangle(a,b,c);triangle(a,c,d);}
  for(const u of [0,1]){const ring=Array.from({length:sides},(_,j)=>point(u,j/sides)),center=[0,1,2].map(k=>ring.reduce((sum,p)=>sum+p[k],0)/sides);for(let j=0;j<sides;j++){if(u===0)triangle(center,ring[(j+1)%sides],ring[j]);else triangle(center,ring[j],ring[(j+1)%sides]);}}
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);for(const [name,offset] of [['a_position',0],['a_normal',3],['a_bary',6]]){const attribute=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(attribute);gl.vertexAttribPointer(attribute,3,gl.FLOAT,false,36,offset*4);}
  const uniforms=Object.fromEntries(['u_time','u_resolution','u_clarity','u_light','u_back'].map(name=>[name,gl.getUniformLocation(program,name)]));gl.clearColor(0,0,0,0);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.CULL_FACE);
  draw=()=>{gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform1f(uniforms.u_time,time);gl.uniform2f(uniforms.u_resolution,canvas.width,canvas.height);gl.uniform1f(uniforms.u_clarity,design.clarity);gl.uniform1f(uniforms.u_light,design.light);gl.cullFace(gl.FRONT);gl.uniform1f(uniforms.u_back,1);gl.drawArrays(gl.TRIANGLES,0,data.length/9);gl.cullFace(gl.BACK);gl.uniform1f(uniforms.u_back,0);gl.drawArrays(gl.TRIANGLES,0,data.length/9);};
  const resize=()=>{const bounds=canvas.getBoundingClientRect();if(!bounds.width||!bounds.height)return;const dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(bounds.width*dpr);canvas.height=Math.round(bounds.height*dpr);draw();};observer=new ResizeObserver(resize);observer.observe(canvas);resize();
 }

 panel.dataset.crystalReady='true';
 }catch(error){canvas.hidden=true;panel.dataset.crystalReady='false';console.warn('Crystal oval uses its static fallback:',String(error));}
 const running=()=>!disposed&&panel.dataset.crystalReady==='true'&&root.classList.contains('workflow-running252')&&!document.hidden&&!reduced.matches;
 function tick(now){frame=0;if(!running())return;if(!last||now-last>=40){if(last)time+=Math.min((now-last)/1000,.1);last=now;draw();}frame=requestAnimationFrame(tick);}
 function sync(){cancelAnimationFrame(frame);frame=0;last=0;if(!disposed&&panel.dataset.crystalReady==='true')draw();if(running())frame=requestAnimationFrame(tick);}
 const state=new MutationObserver(sync);state.observe(root,{attributes:true,attributeFilter:['class']});
 canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();panel.dataset.crystalReady='false';canvas.hidden=true;sync();});
 canvas.addEventListener('webglcontextrestored',()=>{ /* Static fallback survives a lost GPU context. */ });
 document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);addEventListener('pageshow',sync);
 addEventListener('pagehide',event=>{if(event.persisted)return;disposed=true;cancelAnimationFrame(frame);observer?.disconnect();state.disconnect();document.removeEventListener('visibilitychange',sync);reduced.removeEventListener('change',sync);removeEventListener('pageshow',sync);if(gl){const ext=gl.getExtension('WEBGL_lose_context');ext?.loseContext();}},{once:true});
 sync();
}
