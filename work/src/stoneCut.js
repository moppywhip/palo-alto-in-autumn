import {mix} from './palette.js'

// Keep the part of a convex polygon on the near side of a straight cut.
// Coordinates are local metres on either a paving or a wall plane.
export function clip(poly,x,z,r){
 let result=[]
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const [a,b]=poly[i],[u,v]=poly[j]
  let A=a*x+b*z-r,B=u*x+v*z-r
  if((A>0)!==(B>0))result.push([mix(a,u,A/(A-B)),mix(b,v,A/(A-B))])
  if(A<=0)result.push([a,b])
 }
 return result
}
