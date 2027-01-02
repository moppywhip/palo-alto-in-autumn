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
// Assign each cast independently of the order of the GIS block rings.
// The two longer loops continue across the paths through the parks.
function terrace(circuits){
 return [
  ['Cornell',[23,30],1.348],['Princeton',[31,26],1.273,0],
  ['Oberlin',[35],1.115],['Oberlin North',[22,36],1.031],
  ['Harvard',[26,34],1.281],['Hanover',[36,28],1.318],
  ['Hanover North',[33],1.18],['Weisshaar',[34,25,31],1.263],
  ['Werry',[28,25,33],1.211,1],['Bowdoin',[29],1.34],
  ['Columbia',[22,24],1.223],['Amherst',[32],1.29,2]
 ].map(([name,outfits,speed,dog])=>({name,outfits,speed,dog,points:circuits[name]}))
}
export function blockWalks(crowd){
 const city=crowd.nav.city,lanes=[]
 if(city.seneca)lanes.push(...around(crowd,crescentPark,54900,26147))
 if(city.localSites?.includes(63612))
  lanes.push(...around(crowd,southgateAndEvergreen,55000,72817))
 if(city.terraceWalks)lanes.push(...around(crowd,terrace(city.terraceWalks),55100,71408))
 return lanes
}
