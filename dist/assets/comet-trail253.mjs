// One light palette and one projected length for every export comet.
export const meteorLight={
 core:'#fff',inner:'rgba(248,255,255,1)',body:'rgba(220,251,255,1)',
 halo:'rgba(134,229,255,.80)',wash:'rgba(48,164,255,.25)',clear:'rgba(48,164,255,0)',
 tailHalo:'rgba(48,164,255,.10)',tailAura:'rgba(134,229,255,.30)',
 tailBody:'rgba(220,251,255,.98)'
};
export const cometLength=size=>60*Math.max(.72,Math.min(1.2,size/1100));

// Walk backward from the head in screen space. Route distance, speed and camera
// foreshortening therefore do not set the visible length or taper profile.
export function screenTrail(projectAt,head,targetLength,ingress=0){
 const wanted=targetLength*(1-Math.max(0,Math.min(1,ingress)));
 if(head<=0||wanted<.01)return [];
 let point=projectAt(head),distance=0;
 const back=[{...point,distance:0}];
 const step=1/96;
 for(let t=Math.max(0,head-step);;t=Math.max(0,t-step)){
  const next=projectAt(t),segment=Math.hypot(next.x-point.x,next.y-point.y);
  if(distance+segment>=wanted&&segment>0){
   const f=(wanted-distance)/segment;
   back.push({x:point.x+(next.x-point.x)*f,y:point.y+(next.y-point.y)*f,z:point.z+(next.z-point.z)*f,visible:point.visible&&next.visible,distance:wanted});
   distance=wanted;break;
  }
  distance+=segment;back.push({...next,distance});point=next;
  if(t===0)break;
 }
 if(distance<.01)return [];
 return back.reverse().map(p=>({...p,q:1-p.distance/distance}));
}
