// Manual exploration keeps Pacific connections available independently of the camera's show timing.
export function manualRouteProgress(seconds,lane=0,reduced=false){
 if(reduced)return 1;
 const phase=seconds/10+lane*.25;return phase-Math.floor(phase);
}
export function flightsForView(legs,manual=false,reduced=false,seconds=0){
 if(!manual)return legs;
 return {...legs,america:{...legs.america,opacity:1,tail:0,arrival:1,progress:manualRouteProgress(seconds,0,reduced)}};
}
