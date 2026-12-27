// A surface cell and the passage directly underneath it can have
// different neighbours. Extra nodes live only in the cuts, with edges
// back to the shared street grid at walkable, level transitions.
import {passageAt,pavementHeight,isOver} from './under.js'
import {pathLevel} from './pathPaving.js'
import {subwayLip} from './subway.js'
import {lip,flatStart} from './almacircle.js'
import {min,max,abs,floor,ceil} from './palette.js'
const areas=[
 [-421,-160,-326,183],          // El Camino
 [-307,-161,-90,54],            // station, platform ramps and University
 [-225,379,-178,455],           // Homer
 [-310,809,-65,997]             // Embarcadero
]
const reverse=[1,0,3,2,7,6,5,4]
export const below=(x,z)=>!!passageAt(x,z)&&!isOver(x,z)
function cost(p,x,z){
 if(p.grade)return pathLevel(x,z,true)?.q.weight||10
 const t=abs(p.local(x,z)[1])
 const edge=p.z===0?(x>flatStart?lip(x):subwayLip):6.788
 return t<edge?46:t<edge+.351?13:t>9.813?12:9
}
export function layerRoutes(g,surface,coord,ix,iz,W,H,dirs){
 const N=surface.length
 const alt=new Map(),cells=[],fees=[],heights=[]
 for(let [x,z,X,Z]of areas){
  for(let j=max(1,ceil(iz(z)));j<=min(H-2,floor(iz(Z)));j++){
   for(let i=max(1,ceil(ix(x)));i<=min(W-2,floor(ix(X)));i++){
    const n=j*W+i,[u,v]=coord(n),p=passageAt(u,v)
    if(!p)continue
    if(!isOver(u,v))surface[n]=0
    alt.set(n,N+cells.length);cells.push(n)
    heights.push(pavementHeight(p,u,v))
    fees.push(g.occupied(u,v,.48,true)?0:cost(p,u,v))
   }
  }
 }
 const grid=new Uint8Array(N+cells.length)
 grid.set(surface);grid.set(fees,N)
 const links=new Map()
 for(let i=0;i<cells.length;i++){
  if(!fees[i])continue
  const from=cells[i],edges=new Int32Array(8)
  links.set(N+i,edges)
  for(let j=0;j<8;j++){
   const n=from+dirs[j],k=alt.get(n)
   if(k){
    if(fees[k-N]&&abs(heights[i]-heights[k-N])<.624)edges[j]=k
    continue
   }
   if(!grid[n])continue
   // No jumps through the roof of a subway or over a retaining wall.
   const [x,z]=coord(n)
   if(abs(g.floor({x,z})-heights[i])>.244)continue
   edges[j]=n
   let back=links.get(n)
   if(!back){
    back=Int32Array.from(dirs,d=>n+d);links.set(n,back)
   }
   back[reverse[j]]=N+i
  }
 }
 return {grid,cells,alt,links}
}
