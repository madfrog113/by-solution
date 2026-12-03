// China stays fixed while the light trails travel around the globe.
export const clamp=x=>Math.min(1,Math.max(0,x));
export const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
export function routeTimeline(seconds,reduced=false){
 const t=((seconds%14)+14)%14,fade=1-ease((t-11.5)/2.5);
 return {phase:'fixed-china',longitude:110,tilt:23,
 asia:reduced?1:ease(t/4.2),asiaOpacity:reduced?1:ease(t/.7)*fade,
 global:reduced?1:ease((t-3.3)/7.2),globalOpacity:reduced?.7:ease((t-3.3)/1.3)*fade};
}
