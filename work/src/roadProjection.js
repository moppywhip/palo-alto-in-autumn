// @ts-check
// Long streets follow hundreds of short survey spans. Keep their order
// (including the tie break at a shared endpoint), but discard whole
// stretches outside the search radius. Bound both ends of each segment,
// with a millimetre to spare for the normalisation of the tangent.
/** @typedef {{x:number,z:number,u:number,v:number,lo:number,length:number}} Span */
/** @param {readonly Span[]} spans */
export function roadProjection(spans){
 /** @type {{i:number,end:number,left:number,right:number,top:number,bottom:number}[]} */
 const runs=[]
 for(let i=0;i<spans.length;i+=16){
  const end=Math.min(i+16,spans.length)
  let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
  for(let j=i;j<end;j++){
   const {x,z,u,v,length}=spans[j],x1=x+length*u,z1=z+length*v
   left=Math.min(left,x,x1);right=Math.max(right,x,x1)
   top=Math.min(top,z,z1);bottom=Math.max(bottom,z,z1)
  }
  runs.push({i,end,left:left-.001,right:right+.001,top:top-.001,bottom:bottom+.001})
 }
 /** @param {number} X @param {number} Z
  * @param {number} [limit] Clip the reported distance here. The along and
  * lateral components are meaningful only within the requested radius.
  */
 return (X,Z,limit=1e6)=>{
  let best=limit*limit,t=0,s=0
  for(let h=0;h<runs.length;h++){
   const r=runs[h]
   const dx=Math.max(0,r.left-X,X-r.right),dz=Math.max(0,r.top-Z,Z-r.bottom)
   if(dx*dx+dz*dz>best)continue
   for(let j=r.i;j<r.end;j++){
    const a=spans[j],x=X-a.x,z=Z-a.z
    const axis=x*a.u+z*a.v,side=z*a.u-x*a.v
    const p=Math.min(a.length,Math.max(0,axis)),err=side*side+(axis-p)**2
    if(err<best){best=err;t=a.lo+p;s=side}
   }
  }
  return [t,s,Math.sqrt(best)]
 }
}
