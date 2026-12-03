import {routes} from './export-routes.mjs?v=255';
import {networkCatalog} from './network-products240.mjs';
import {sequence,CYCLE_SECONDS,TRAVEL_SECONDS,arrivalVisibility,routeTravelSeconds,flightForRoute} from './export-sequence.mjs?v=236';
const clamp=x=>Math.max(0,Math.min(1,x));const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
export const travelTimes=TRAVEL_SECONDS;
export const shipmentItems=[
 ...networkCatalog.products.map(p=>({...p,type:p.kind})),
 {id:'sus316l-mesh',type:'material',asset:'/assets/sus316l-mesh-trio272.webp',alpha:true,badgeTone:'steel',badgeFit:.82,badgeClip:.485,badgeScale:1.28}
].filter(item=>routes.some(route=>route.cargo===item.id));
export const equipmentAssets=shipmentItems.map(item=>item.asset);
const photoForRoute=routes.map(route=>shipmentItems.findIndex(item=>item.id===route.cargo));
// Photographs illustrate equipment/material sourcing, not offices or supplier partnerships.
export function equipmentEvents(seconds,reduced=false){
 if(reduced)return [];
 const t=((seconds%CYCLE_SECONDS)+CYCLE_SECONDS)%CYCLE_SECONDS,out=[],sources=new Set(),state=sequence(seconds);
 const add=event=>{const item=shipmentItems[event.photo];out.push({...event,cargoType:item.type,cargoId:item.id})};
 const retention=arrivalVisibility(seconds);
 const departure=(coord,photo,age)=>{if(age<=0||age>=3)return;const alpha=smooth(age/.32)*(1-smooth((age-1.45)/1.55));add({coord,photo,alpha,lift:16+18*smooth(age/.8),kind:'departure'})};
 const arrival=(coord,photo,age,routeIndex)=>{if(age< -1e-9||retention<=0)return;age=Math.max(0,age);const alpha=(.2+.8*smooth(age/.24))*(1-.5*smooth((age-.85)/.9))*retention;add({coord,photo,alpha,lift:4+30*smooth(age/.8),kind:'arrival',retained:age>=1.75,routeIndex})};
 // Keep launch photos focused on Asia; every route retains its travelling and delivered cargo.
 routes.forEach((r,i)=>{const key=r.a.join(',');if(r.group==='asia'&&!sources.has(key)){sources.add(key);departure(r.a,photoForRoute[i],t-.15-(sources.size-1)*.13)};arrival(r.b,photoForRoute[i],t-routeTravelSeconds(r),i);
 const flight=flightForRoute(seconds,r,reduced,state);if(t>1.1&&flight.progress>.035&&flight.progress<1&&flight.opacity>.01)add({routeIndex:i,photo:photoForRoute[i],progress:flight.progress,alpha:.20*smooth((t-1.1)/.7),lift:4,kind:'transit'});
 });
 return out;
}
