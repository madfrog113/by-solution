(() => {
  'use strict';
  function mountMini342(footer){
    const art=footer.querySelector('.footer315-art');if(!art)return null;
    const key='home';
    let seed=7;for(const c of key)seed=(seed*31+c.charCodeAt(0))>>>0;
    const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
    const canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');canvas.style.cssText='display:block;width:100%;height:100%';art.replaceChildren(canvas);
    const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return null;
    // Restrained chaotic drivers preserve the open, radial light composition.
    const phase=random()*Math.PI*2;
    const lengths=[.55,2.35,.90,2.65,.68,1.65,2.15,1.05,1.30,.45,1.85,2.90],chains=lengths.map((radius,i)=>({radius,l1:.90+random()*.28,l2:.58+random()*.30,m2:.8+random()*.35,plane:i*Math.PI/6+.16+(random()-.5)*.16,orbit:(i%2?1:-1)*(.008+random()*.014),depth:.35+random()*.5,state:[2.05+random()*.6,-1.3+random()*.8,(random()-.5)*.5,(random()-.5)*.5]}));
    function derivative(s,n){const[a,b,u,v]=s,d=a-b,c=Math.cos(d),sn=Math.sin(d),m=n.m2,g=5.4,den=2+m-m*Math.cos(2*d);return[u,v,(-g*(2+m)*Math.sin(a)-m*g*Math.sin(a-2*b)-2*sn*m*(v*v*n.l2+u*u*n.l1*c))/(n.l1*den),2*sn*(u*u*n.l1*(1+m)+g*(1+m)*Math.cos(a)+v*v*n.l2*m*c)/(n.l2*den)];}
    function advance(n,h){const s=n.state,k1=derivative(s,n),k2=derivative(s.map((v,i)=>v+k1[i]*h/2),n),k3=derivative(s.map((v,i)=>v+k2[i]*h/2),n),k4=derivative(s.map((v,i)=>v+k3[i]*h),n);for(let i=0;i<4;i++)s[i]+=h*(k1[i]+2*k2[i]+2*k3[i]+k4[i])/6;}
    let width=1,height=1,dpr=1,time=0,last=0,frame=0,active=false,disposed=false,accumulator=0;
    function simulate(dt){accumulator+=dt*.16;const h=1/180;while(accumulator>=h){for(const n of chains)advance(n,h);accumulator-=h;}}
    function paint(){
      ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);
      const tint='255,255,255',yaw=.10+time*.035+.04*Math.sin(time*.11+phase),pitch=.42+.11*Math.sin(time*.095);
      const project=(x,y,z)=>{x-=.10;y-=.04;z-=.25;const rx=x*Math.cos(yaw)+z*Math.sin(yaw),rz=-x*Math.sin(yaw)+z*Math.cos(yaw),py=y*Math.cos(pitch)+rz*Math.sin(pitch),pz=-y*Math.sin(pitch)+rz*Math.cos(pitch),s=4.8/(4.8+pz);return{x:width*(.56+rx*.26*s),y:height*(.36-py*.30*s),z:pz};};
      const line=(a,b,alpha,strokeWidth=1.5)=>{const dx=b.x-a.x,dy=b.y-a.y,length=Math.max(1,Math.hypot(dx,dy)),nx=-dy/length*strokeWidth*.5,ny=dx/length*strokeWidth*.5,light=ctx.createLinearGradient(a.x,a.y,b.x,b.y);light.addColorStop(0,'rgba('+tint+','+alpha+')');light.addColorStop(.4,'rgba('+tint+','+(alpha*.76)+')');light.addColorStop(.82,'rgba('+tint+','+(alpha*.22)+')');light.addColorStop(1,'rgba('+tint+',0)');ctx.fillStyle=light;ctx.beginPath();ctx.moveTo(a.x+nx,a.y+ny);ctx.lineTo(b.x,b.y);ctx.lineTo(a.x-nx,a.y-ny);ctx.closePath();ctx.fill();};
      const center=[.10,.04,.25],c=project(...center);
      const haze=ctx.createRadialGradient(c.x,c.y,0,c.x,c.y,Math.max(width*.32,height*.70));haze.addColorStop(0,'rgba('+tint+',.075)');haze.addColorStop(.35,'rgba('+tint+',.035)');haze.addColorStop(1,'rgba('+tint+',0)');ctx.fillStyle=haze;ctx.fillRect(0,0,width,height);
      const tips=chains.map(n=>{const[a,b]=n.state,angle=n.plane+time*n.orbit+.12*Math.sin(a)+.045*Math.sin(b),r=n.radius*(1+.035*Math.sin(a-b));return project(center[0]+Math.cos(angle)*r,center[1]+Math.sin(angle)*r*.85,center[2]+Math.sin(n.plane*1.7+time*n.orbit*.7)*n.depth+.12*Math.sin(b));});
      for(const[index,p]of tips.entries())line(c,p,index%2?.54:.46,1.05);
      const pulse=.98+.02*Math.sin(time*.7+phase),radius=Math.max(48,Math.min(78,width*.10));
      const glow=ctx.createRadialGradient(c.x,c.y,0,c.x,c.y,radius);glow.addColorStop(0,'rgba(255,255,255,'+(.60*pulse)+')');glow.addColorStop(.12,'rgba('+tint+',.24)');glow.addColorStop(.4,'rgba('+tint+',.065)');glow.addColorStop(1,'rgba('+tint+',0)');ctx.fillStyle=glow;ctx.fillRect(c.x-radius,c.y-radius,radius*2,radius*2);
      ctx.shadowColor='rgba(255,255,255,.95)';ctx.shadowBlur=14;ctx.fillStyle='rgba(255,255,255,.95)';ctx.beginPath();ctx.arc(c.x,c.y,1.8*pulse,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;canvas.dataset.glow='diffuse-luminous-white-385';
      canvas.dataset.sceneTime=time.toFixed(2);
    }
    function tick(now){frame=0;if(!active||disposed)return;if(!last||now-last>=1000/24){if(last){const dt=Math.min(.08,(now-last)/1000);time+=dt;simulate(dt);}last=now;paint();}frame=requestAnimationFrame(tick);}
    const resize=()=>{const r=art.getBoundingClientRect();width=Math.max(1,r.width);height=Math.max(1,r.height);dpr=Math.min(devicePixelRatio||1,1.25);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);paint();};
    const observer=new ResizeObserver(resize);observer.observe(art);resize();art.dataset.shape=key;art.dataset.renderer='chaos-pendulum-383';art.dataset.dimensions='3d';art.dataset.geometry='bright-clean-rays-387';art.dataset.endpointDots='0';art.dataset.nodes='13';art.dataset.edges='12';art.dataset.radialRays='12';art.dataset.endConnections='0';art.dataset.backgroundEdges='0';art.dataset.grid='none';art.dataset.trails='none';art.dataset.speed='slow-0.16';art.dataset.verticalAnchor='0.36';art.dataset.pivot='fixed';
    return {setRunning(value){active=value;cancelAnimationFrame(frame);frame=0;last=0;paint();if(active&&!disposed)frame=requestAnimationFrame(tick);},dispose(){disposed=true;cancelAnimationFrame(frame);observer.disconnect();}};
  }
  function initFooter315() {
    document.querySelectorAll('footer#contact.footer.footer315[data-footer315]').forEach(footer => {
      if (footer.dataset.footer315Initialized === 'true') return;
      footer.dataset.footer315Initialized = 'true';
      const network=mountMini342(footer);
      const button = footer.querySelector('[data-footer315-control]');
      if (!button) return;
      const language = document.documentElement.lang || 'ko';
      const labels = language.startsWith('en')
        ? { pause: 'Pause footer motion', play: 'Play footer motion' }
        : language.startsWith('zh')
          ? { pause: '暂停页脚背景动画', play: '播放页脚背景动画' }
          : { pause: '하단 배경 움직임 일시정지', play: '하단 배경 움직임 재생' };
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (!('IntersectionObserver' in window)) {
        /* Static fallback retains all contact information and avoids an uncontrolled loop. */
        button.hidden = true;
        footer.dataset.footer315Motion = 'static';
        return;
      }
      let visible = false;
      let paused = false;
      const sync = () => {
        const state = reduced.matches ? 'static' : paused ? 'paused' : visible && !document.hidden && document.hasFocus() && !document.body.classList.contains('motion-passive') ? 'running' : 'offscreen';
        footer.dataset.footer315Motion = state;
        network?.setRunning(state==='running');
        button.hidden = reduced.matches;
        button.setAttribute('aria-pressed', String(paused));
        const label = paused ? labels.play : labels.pause;
        button.setAttribute('aria-label', label);
        button.title = label;
      };
      button.addEventListener('click', () => { paused = !paused; sync(); });
      document.addEventListener('visibilitychange', sync);
      reduced.addEventListener('change', sync);
      window.addEventListener('pageshow', sync);
      window.addEventListener('focus', sync);window.addEventListener('blur',sync);window.addEventListener('site:motion-owner-change',sync);
      window.addEventListener('pagehide', event => { footer.dataset.footer315Motion = 'offscreen';network?.setRunning(false);if(!event.persisted)network?.dispose(); });
      const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: 0 });
      observer.observe(footer);
      sync();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initFooter315, { once: true });
  else initFooter315();
})();
