// Walking heights for planted islands and narrow curb tops. Offset both
// edges with the same miters as the rendered concrete. Short polygons
// indexed by position keep the per-step lookup local.
import {inside,bounds} from './mesh.js'
import {curb,inset} from './macArthurPaving.js'

const key=(x,z)=>Math.floor(x/8)*2048+Math.floor(z/8)
export function pavingEdges(strips,landings=[]){
 const bins=new Map()
 function add(p,h){
  // Match the Float32 curb vertices at shallow miters.
  p=p.map(Math.fround)
  const [x,z,X,Z]=bounds(p)
  for(let i=Math.floor(x/8);i<=Math.floor(X/8);i++)
   for(let j=Math.floor(z/8);j<=Math.floor(Z/8);j++){
    const k=i*2048+j
    if(!bins.has(k))bins.set(k,[])
    bins.get(k).push([p,h])
   }
 }
 for(const [points,,w,h,,open=true]of strips){
  const p=open?points:points.concat([points[0]])
  const a=inset(p,-w/2),b=inset(p,w/2)
  for(let i=1;i<p.length;i++)add([...a[i-1],...a[i],...b[i],...b[i-1]],h)
 }
 for(const [p,h]of landings)add(p.flat(),h)
 for(const rows of bins.values())rows.sort((a,b)=>b[1]-a[1])
 return {
  draw(b){for(const row of strips)curb(b,...row)},
  grade(x,z){
   const rows=bins.get(key(x,z))
   if(rows)for(const [p,h]of rows)if(inside(x,z,p))return h
   return null
  }
 }
}
