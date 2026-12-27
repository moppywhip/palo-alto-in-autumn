// Run off the render thread at build time. A malformed primitive can
// have perfectly finite coordinates yet cover the entire map. Bound
// each streamed mesh in local metres before it enters the light bake.
export function checkCell(cell,b){
 const radius=93+Math.max(0,cell.extra),p=b.v
 for(let i=0;i<b.vi*5;i+=5){
  if(!(Math.abs(p[i]-cell.x)<=radius&&Math.abs(p[i+2]-cell.z)<=radius&&p[i+1]>-60&&p[i+1]<180&&Number.isFinite(p[i+3]+p[i+4]))){
   throw Error('Cell '+cell.k+' at '+[cell.x,cell.z]+' radius '+radius+' invalid vertex '+i/5+' '+p.subarray(i,i+5))
  }
 }
}

