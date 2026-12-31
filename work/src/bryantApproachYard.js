// Santa Rita to North California. Washington divides the two western
// walks, while Bryant has one continuous eastern walk past the church.
import {M} from './palette.js'
import {clearUnderstory} from './sitePlants.js'
import {lot,strip,stone} from './bryantNeighborsYard.js'
import {E,W} from './bryantNeighborsRoof.js'

const extents=new Map(),prepared=new WeakSet()
function replacePlants(data){
 if(prepared.has(data))return
 prepared.add(data)
 const areas=[]
 for(const r of data.b)if(extents.has(r[0]))areas.push(extents.get(r[0]))
 clearUnderstory(data,(x,z)=>x>=114&&x<=256&&z>=2254&&z<=2440&&
  areas.some(([u,v,U,V])=>x>u&&x<U&&z>v&&z<V))
}

export function walk(east,z){
 if(east)return 178.703+(2432-z)*.000125
 if(z>2386)return 162.156+(2432-z)*.00171
 return 162.241+(2368-z)*.000983
}
export function drive(east,x,z,w,c=stone,m=M.AGGREGATE){
 const X=walk(east,z)+(east?-.041:.041)
 const curb=walk(east,z)+(east?-2.703:2.703)
 return {...strip(east?X:x,z-w/2,east?x:X,z+w/2,c,m),crossing:[curb,z,east?W:E,w]}
}

export function property(options){
 const {id,extent,barriers}=options
 extents.set(id,extent)
 const site=lot(options)
 return {
  ...site,
  extra:options.extra,
  prepare(data,rec){
   if(rec[11])rec[11]=null
   replacePlants(data)
  },
  walls(g){
   site.walls(g)
   barriers?.(g)
  }
 }
}
