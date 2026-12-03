const DEG=Math.PI/180;
export const earthVector=([lon,lat])=>[Math.cos(lat*DEG)*Math.sin(lon*DEG),Math.sin(lat*DEG),Math.cos(lat*DEG)*Math.cos(lon*DEG)];
export function routeVector(route,t){
 if(route.group==='america'){
  // Eastbound Pacific route; its arrival is shown when the constant-speed camera reaches America.
  const lon=route.a[0]+(route.b[0]+360-route.a[0])*t;
  // Separate the four eastbound lanes while retaining the real source/destination coordinates.
  const lane=route.destination==='mexico'?-9:route.b[0]<-110?-3:route.b[0]<-80?3:9;
  const lat=route.a[1]+(route.b[1]-route.a[1])*t+lane*Math.pow(Math.sin(Math.PI*t),.75);
  const lift=1+Math.sin(Math.PI*t)*.15;
  return earthVector([lon,lat]).map(v=>v*lift);
 }
 const av=route.av||earthVector(route.a),bv=route.bv||earthVector(route.b);
 const omega=route.omega??Math.acos(Math.min(1,Math.max(-1,av.reduce((s,v,i)=>s+v*bv[i],0))));
 const s=Math.sin(omega),a=Math.sin((1-t)*omega)/s,b=Math.sin(t*omega)/s;
 // Keep northern European arcs within the large close-up Earth framing.
 const lift=1+Math.sin(Math.PI*t)*(route.group==='europe'?.07+omega*.025:.10+omega*.12);
 return av.map((v,i)=>(v*a+bv[i]*b)*lift);
}
