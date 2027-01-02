// @ts-check
/** @import {RoofRow,RoofFace} from '../types/homes.js' */
/** @typedef {[x:number,z:number,y:number]} Knot */
import {T} from './mesh.js'

/** @param {number[]} v @param {number[][]} loops */
function triangles(v,loops){
 const ids=loops.flat()
 const rings=loops.map(loop=>loop.map(i=>new T.Vector2(v[i*3],v[i*3+1])))
 return T.ShapeUtils.triangulateShape(rings[0],rings.slice(1)).map(
  /** @param {number[]} t */ t=>t.map(j=>ids[j]))
}

/** Refit the small connecting hips when a neighboring slope has moved.
 * @param {number[]} v @param {number[]} loop @returns {RoofFace[]} */
export function fitHips(v,loop){
 return triangles(v,[loop]).map(
  /** @param {number[]} t @returns {RoofFace} */ t=>{
   const [a,b,c]=t.map(i=>3*i)
   const x=v[b]-v[a],z=v[b+1]-v[a+1],h=v[b+2]-v[a+2]
   const X=v[c]-v[a],Z=v[c+1]-v[a+1],H=v[c+2]-v[a+2]
   const det=x*Z-z*X
   if(!det)throw Error('Collapsed hip beside revised roof')
   return [Math.round(1000*(h*Z-z*H)/det),Math.round(1000*(x*H-h*X)/det),t]
  })
}

// Intersect each wall with the *new* triangles in roof coordinates.
// A straight string of heights from the original scan would leave gaps
// along curved dormers and under the ends of a raised eave.
/** @param {RoofRow} row @param {number[]} v @param {RoofFace[]} faces */
export function traceEaves(row,v,faces){
 const [x0,z0]=row[10],angle=row[9][0],p=row[4]
 const u=1000*Math.cos(angle),w=1000*Math.sin(angle)
 /** @param {number} i */
 const local=i=>{
  const dx=p[i]-x0,dz=p[i+1]-z0
  return [u*dx+w*dz,u*dz-w*dx]
 }
 /** @param {number} i @returns {Knot} */
 const point=i=>[v[3*i],v[3*i+1],v[3*i+2]]
 const patches=faces.flatMap(([,,...loops])=>triangles(v,loops).map(
  /** @param {number[]} t */ t=>t.map(point)))
 const walls=[]
 for(let i=0;i<p.length;i+=2){
  const [x,z]=local(i),[X,Z]=local((i+2)%p.length)
  /** @type {number[][]} */
  const knots=[]
  for(const [a,b,c] of patches){
   // Clip the wall segment to the interval in which all three
   // barycentric coordinates are nonnegative.
   const dx=b[0]-a[0],dz=b[1]-a[1],ex=c[0]-a[0],ez=c[1]-a[1]
   const d=dx*ez-dz*ex
   if(!d)continue
   const m=((x-a[0])*ez-(z-a[1])*ex)/d,n=((z-a[1])*dx-(x-a[0])*dz)/d
   const dm=((X-x)*ez-(Z-z)*ex)/d,dn=((Z-z)*dx-(X-x)*dz)/d
   let lo=0,hi=1
   for(const [f,s] of [[m,dm],[n,dn],[1-m-n,-dm-dn]]){
    if(s>0)lo=Math.max(lo,-f/s)
    else if(s<0)hi=Math.min(hi,-f/s)
    else if(f<0)hi=-1
   }
   if(hi<=lo+1e-8)continue
   const y=a[2]+(m+dm*lo)*(b[2]-a[2])+(n+dn*lo)*(c[2]-a[2])
   knots.push([Math.round(lo*100000),Math.round(y)])
  }
  knots.sort((a,b)=>a[0]-b[0])
  if(knots[0]?.[0]!==0)throw Error('Roof misses wall '+row[0]+'/'+i)
  walls.push(knots.filter(([t],j)=>t<100000&&(!j||t!==knots[j-1][0])).flat().slice(1))
 }
 return walls
}
