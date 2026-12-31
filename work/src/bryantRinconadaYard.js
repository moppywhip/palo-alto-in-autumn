// Bryant north from Santa Rita to Tennyson. The two Santa Rita
// corners open onto different blocks, offset 39 metres on Bryant.
import {M} from './palette.js'
import {clearUnderstory} from './sitePlants.js'
import {lot,strip,stone} from './bryantNeighborsYard.js'
import {W,E} from './bryantNeighborsRoof.js'

const parcels=new Map(),ready=new WeakSet()
function understory(data){
 if(ready.has(data))return
 ready.add(data)
 const areas=data.b.map(r=>parcels.get(r[0])).filter(Boolean)
 clearUnderstory(data,(x,z)=>x>98&&x<256&&z>1830&&z<2258&&
  areas.some(([u,v,U,V])=>x>u&&x<U&&z>v&&z<V))
}

export function center(z){
 if(z<2105.879)return 170.528+(2105.879-z)*.001024
 if(z<2206.783)return 170.402+(2206.783-z)*.001249
 return 170.402+(z-2206.783)*.002104
}
export function walk(east,z){
 // The Seale corners change alignment before the first driveway.
 if(z<1963)return east?178.946-.000735*(z-1920):162.435+.000187*(z-1920)
 // The surveyed west walk kinks at the junction and again at 2046.
 if(east)return z<2200?178.782-.000316*(z-2048):178.73-.000127*(z-2216)
 if(z<2066.056)return 162.384+.00315*(z-2066.056)
 if(z<2115.73)return 162.384-.001709*(z-2066.056)
 if(z<2165.335)return 162.314-.001149*(z-2115.73)
 return 162.257+.001535*(z-2165.335)
}
export function drive(east,x,z,w,c=stone,m=M.AGGREGATE){
 const X=walk(east,z)+(east?-.044:.044)
 const curb=z<1963?(east?176.216-.000734*(z-1956.802):165.149+.000212*(z-1956.814)):
  center(z)+(east?5.54:-5.54)
 return {...strip(east?X:x,z-w/2,east?x:X,z+w/2,c,m),crossing:[curb,z,east?W:E,w]}
}
export function property(options){
 const {id,extent,barriers}=options
 parcels.set(id,extent)
 // The public walk is slightly askew to the lot edges. Include every
 // piece of paving in the grade lookup, even beyond the garden polygon.
 const reach=extent.slice()
 for(const {p,y}of options.grounds||[])if(y>=.137)for(let i=0;i<p.length;i+=2){
  reach[0]=Math.min(reach[0],p[i])
  reach[1]=Math.min(reach[1],p[i+1])
  reach[2]=Math.max(reach[2],p[i])
  reach[3]=Math.max(reach[3],p[i+1])
 }
 const site=lot({...options,extent:reach})
 return {
  ...site,extra:options.extra,
  prepare(data,rec){
   if(rec[11])rec[11]=null
   understory(data)
  },
  walls(g){
   site.walls(g)
   barriers?.(g)
  }
 }
}
