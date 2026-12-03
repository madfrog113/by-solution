import {HOME_MOTION_RATE} from './home-motion266.mjs';
const clamp=x=>Math.min(1,Math.max(0,x));
export const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
export const CYCLE_SECONDS=64;
export const ASIA_ARRIVAL_SECONDS={japan:3.4,korea:3.9,thailand:4.7,vietnam:5.4,philippines:6.1};
// Convert requested screen seconds to the globe's accelerated animation clock.
export const USA_ARRIVAL_SECONDS=45.5-HOME_MOTION_RATE;
export const TRAVEL_SECONDS={asia:6.1,europe:25.5,america:46};
export const routeTravelSeconds=route=>route.destination==='usa'?USA_ARRIVAL_SECONDS:route.group==='asia'?(route.arrivalSeconds??ASIA_ARRIVAL_SECONDS[route.destination]??TRAVEL_SECONDS.asia):TRAVEL_SECONDS[route.group];
export const ARRIVAL_RESET_SECONDS=USA_ARRIVAL_SECONDS+3*HOME_MOTION_RATE;
export const ARRIVAL_ABSORB_SECONDS=.42;
// Lights and all delivered products finish fading together three screen seconds after USA arrival.
export function arrivalVisibility(seconds){
 const t=((seconds%CYCLE_SECONDS)+CYCLE_SECONDS)%CYCLE_SECONDS;
 return 1-ease((t-(ARRIVAL_RESET_SECONDS-.4))/.4);
}
// Every route launches together; different distances arrive with the one-way camera.
function leg(t,travel){
 const progress=ease(t/travel);
 const ingress=ease((t-travel)/ARRIVAL_ABSORB_SECONDS);
 return {progress,trailStart:0,tail:ingress,ingress,
   arrival:clamp((t-travel)/.25),pulseTime:Math.max(0,t-travel),
   opacity:ease(t/.55)*(t<travel+ARRIVAL_ABSORB_SECONDS?1:0)};
}
// One departure per revolution. The same heads cross the Pacific and reach America
// when the constant-speed Earth presents it; no replay or held China-to-head arc.
export const AMERICA_TAIL_SECONDS=1.25;
export const AMERICA_CLEAR_SECONDS=ARRIVAL_ABSORB_SECONDS;
function pacificLeg(t,travel=TRAVEL_SECONDS.america){
 const ramp=1.2;
 const position=age=>{
  age=clamp(age/travel)*travel;
  const distance=age<ramp?age*age/(2*ramp):age>travel-ramp?travel-ramp-(travel-age)*(travel-age)/(2*ramp):age-ramp/2;
  return distance/(travel-ramp);
 };
 const progress=position(t),recent=position(Math.min(t,travel)-AMERICA_TAIL_SECONDS),ingress=ease((t-travel)/AMERICA_CLEAR_SECONDS);
 return {...leg(t,travel),progress,trailStart:recent,tail:recent+(progress-recent)*ingress};
}
export function sequence(seconds,reduced=false){
 // Only route timing loops; the rotation below uses uninterrupted elapsed time.
 const cycle=Math.floor(seconds/CYCLE_SECONDS),t=seconds-cycle*CYCLE_SECONDS;
 const legs={asia:leg(t,TRAVEL_SECONDS.asia),europe:leg(t,TRAVEL_SECONDS.europe),america:pacificLeg(t)};
 if(reduced){legs.asia={progress:1,tail:0,arrival:1,pulseTime:0,opacity:1};legs.europe.opacity=legs.america.opacity=0;legs.europe.arrival=legs.america.arrival=0;return {phase:'asia',longitude:110,...legs.asia,legs};}
 // Keep each destination illuminated until the shared product reset.
 const arrivalsVisible=arrivalVisibility(seconds);
 for(const flight of Object.values(legs))flight.arrival*=arrivalsVisible;
 const phase=t<13?'asia':t<29?'europe':t<48.5?'america':'pacific';
 const active=legs[phase]||{progress:0,tail:0,arrival:0,opacity:0};
 return {phase,longitude:160-seconds*360/CYCLE_SECONDS,...active,legs};
}
// Individual route arrivals share one clock with their trail, light and cargo photo.
export function flightForRoute(seconds,route,reduced=false,state=sequence(seconds,reduced)){
 if(route.group==='america'&&route.destination==='usa'&&!reduced){
  const t=((seconds%CYCLE_SECONDS)+CYCLE_SECONDS)%CYCLE_SECONDS,flight=pacificLeg(t,routeTravelSeconds(route));
  flight.arrival*=arrivalVisibility(seconds);return flight;
 }
 if(route.group!=='asia')return state.legs[route.group];
 if(reduced)return state.legs.asia;
 const t=((seconds%CYCLE_SECONDS)+CYCLE_SECONDS)%CYCLE_SECONDS,flight=leg(t,routeTravelSeconds(route));
 flight.arrival*=arrivalVisibility(seconds);
 return flight;
}
