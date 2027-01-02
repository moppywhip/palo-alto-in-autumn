import {handlers,leadKey} from './canineRig.js'
import {campusGroup} from './campusLife.js'
import {footCircuit} from './footCircuit.js'
import {crescentPark,southgateAndEvergreen} from './blockRoutes.js'

// Long walks around single blocks. Use an independent cast and clock
// so adding a street here won't change an outfit or route downtown.
function around(crowd,blocks,sequence,seed){
 const routes=blocks.map(({name,outfits,speed,points,dog})=>{
  const models=dog==null?outfits:[handlers[dog],...outfits]
  // Each loop stays on one stretch of concrete at the same grade.
  // Check the full swept line against the ground in blockWalks.mjs.
  return {name,models,n:models.length,speed,...footCircuit(points,(x,z)=>[x,.139,z])}
 })
 const lanes=campusGroup({sequence,design:crowd.design},routes,seed)
 for(const [i,{dog}]of blocks.entries()){
  if(dog==null)continue
  const {people}=lanes[i],a=people[0]
  a.support={foot:0,raise:0,lead:true}
  a.dog={k:114+dog,index:dog,c:0xffffff,s:.944+i%4*.025}
  a.leash={k:leadKey,c:0xffffff,s:1}
 }
 return lanes
}
export function blockWalks(crowd){
 const city=crowd.nav.city,lanes=[]
 if(city.seneca)lanes.push(...around(crowd,crescentPark,54900,26147))
 if(city.localSites?.includes(63612))
  lanes.push(...around(crowd,southgateAndEvergreen,55000,72817))
 return lanes
}
