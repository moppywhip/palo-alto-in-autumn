import {person} from '../src/person.js'

// Pairs of joints influence a vertex near the wrist. Count coincident
// points just once when measuring contact with a tray or plate.
const limbs=new Map()
export function arm(k,h){
 const key=100*k+h
 if(!limbs.has(key)){
  const b=person(k,2),list=[],seen=new Set()
  for(let i=0;i<b.vi;i++){
   const j=i*5,m=b.v[j+3],s=b.v[j+4]
   if(m!==h&&m!==h-1)continue
   const p=b.v.slice(j,j+5).join(',')
   if(seen.has(p))continue
   seen.add(p)
   list.push({m,p:b.v.slice(j,j+3),next:s|0,w:s%1})
  }
  limbs.set(key,list)
 }
 return limbs.get(key)
}
