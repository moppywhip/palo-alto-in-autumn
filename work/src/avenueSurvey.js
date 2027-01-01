// t[10] identifies the measured crown even when a prepared map
// is serialized and opened again.
import {avenueRecords,smallRecords} from '../geo/avenueCrowns.js'
import {sideStreetRecords} from '../geo/sideStreetCrowns.js'
import {rng,clamp,cos,sin,mix} from './palette.js'
export {avenueRecords}
import {calAveRecords} from '../geo/calAveCrowns.js'
const streets=sideStreetRecords.concat(calAveRecords)
export const measuredRecords=avenueRecords.concat(streets)
export const firstMeasured=200
const key=(x,z)=>x+'|'+z
const rowBySite=new Map(avenueRecords.map((v,i)=>[key(v[0],v[1]),i]))
for(const [i,t] of avenueRecords.entries())if(t[9])rowBySite.set(key(...t[9]),i)
const sideBySite=new Map(streets.map((v,i)=>[key(v[0],v[1]),i+avenueRecords.length]))
const fillBySite=new Map(smallRecords.map(t=>[key(t[0],t[1]),t]))
export function registerCrowns(data){
 for(const t of data.t){
  const [x,z]=t
  if(x< -155||x>690||z< -18||z>42)continue
  const k=key(x,z),i=rowBySite.get(k)
  // Old survey rows without a separate well code can have the species
  // in the reserved slot. Restore the inset grate for these entries.
  if(i!==undefined){
   const [,,h,w,d]=avenueRecords[i]
   t[3]=h*.01;t[4]=w*.01;t[5]=d*.01
   if(avenueRecords[i][9]){
    t[0]=avenueRecords[i][0];t[1]=avenueRecords[i][1]
    t[2]=5;t[7]=4;t[9]='Magnolia grandiflora'
   }
   if(typeof t[7]!=='number'){
    if(typeof t[7]==='string')t[9]=t[9]||t[7]
    t[7]=0
   }
   t[8]=[t[2],0,0,0,0,0,0]
   t[9]=t[9]||null
   t[10]=firstMeasured+i
  }else{
   const row=fillBySite.get(k)
   if(!row)continue
   t[4]=row[2]
   t[8]=row.slice(3)
  }
 }
}
// The side streets have a mix of species. Retain the recorded habit
// and the existing root and well. The measured shape already includes
// the lean and asymmetry previously applied to the shared form.
export function registerSideStreets(data){
 for(const t of data.t){
  const i=sideBySite.get(key(t[0],t[1]))
  if(i===undefined)continue
  const [,,h,w]=measuredRecords[i]
  t[3]=h*.01;t[4]=w*.01
  t[8]=[t[8]?.[0]??t[2],0,0,0,0,0,0]
  t[9]=t[9]||null
  t[10]=firstMeasured+i
 }
}
// The shaft and the string of small bulbs use the same centre line,
// including the slight sweep above breast height and the fork swelling.
export function trunkProfile(id){
 const [x,z,h,w,d,lower,dx,dz]=measuredRecords[id-firstMeasured]
 const r=rng(x*3.731+z*107.1+6778),height=h*.01,width=w*.01
 const radius=d*.005,fork=lower*.01
 const lean=[dx*.01,dz*.01]
 const theta=r.b(-3.14,3.14),bow=r.b(.026,.111)
 const line=[]
 for(const [f,s] of [[-.045,1.52],[.045,1.39],[.105,1.163],[.201,1.036],[.33,1],[.568,.956],[.778,.917],[.902,.947],[.964,1.074],[1,1.049]]){
  const u=clamp(f)
  const o=bow*sin(Math.PI*u),k=u*(u*.402+.598)
  line.push([[lean[0]*k+o*cos(theta),f*fork,lean[1]*k+o*sin(theta)],radius*s])
 }
 return {x,z,height,width,radius,fork,line}
}
export function alongProfile(line,y){
 let i=1
 while(i+1<line.length&&line[i][0][1]<y)i++
 const [a,r]=line[i-1],[b,s]=line[i]
 const p=clamp((y-a[1])/(b[1]-a[1]))
 return [mix(a[0],b[0],p),mix(a[2],b[2],p),mix(r,s,p)]
}
// Project the swept trunk onto the walk. The navigation disc includes
// a shoulder allowance from the caller. Below the knee only the narrower
// feet and calves pass the flared roots. Include the knots in the rendered
// mesh as well as the changes in body width, so the intervening linear
// pieces are also covered. Keep one avoidance target per tree.
export function trunkFootprint(id){
 const {x,z,line}=trunkProfile(id)
 let u=0,v=0,extent=0
 for(const y of [0,.22,.76,1.74,...line.map(([p])=>p[1]).filter(y=>y>0&&y<1.74)]){
  const [a,b,r]=alongProfile(line,y)
  const h=Math.max(.01,r-.112*clamp((.76-y)/.54))
  const d=Math.hypot(a-u,b-v)
  if(!extent||d+extent<=h){u=a;v=b;extent=h}
  else if(d+h>extent){
   const add=(d+h-extent)*.5
   u+=(a-u)*add/d;v+=(b-v)*add/d;extent+=add
  }
 }
 return [x+u,z+v,Math.max(.127,extent)]
}
export function avenueRoot(t,grade){
 // At the raised edge the trunk continues down inside the planter.
 return t[6]===2?.116:t[7]===3?.105:(Number.isFinite(grade)?grade-.027:.074)
}
