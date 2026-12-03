// Build a tapered ribbon without joining across the hidden side of the Earth.
export function ribbonSections(points,halfWidth){
 const sections=[];let left=[],right=[];
 const flush=()=>{if(left.length>1)sections.push([...left,...right.reverse()]);left=[];right=[];};
 for(let i=0;i<points.length;i++){
  const p=points[i];if(!p.visible){flush();continue;}
  const before=points[Math.max(0,i-1)],after=points[Math.min(points.length-1,i+1)];
  const dx=after.x-before.x,dy=after.y-before.y,len=Math.hypot(dx,dy)||1;
  const width=halfWidth*Math.pow(Math.max(0,Math.min(1,p.u)),1.5);
  left.push({x:p.x-dy/len*width,y:p.y+dx/len*width});
  right.push({x:p.x+dy/len*width,y:p.y-dx/len*width});
 }
 flush();return sections;
}
