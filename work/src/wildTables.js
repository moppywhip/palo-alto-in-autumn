// Wildseed, Suite 110. Position settings and seats off the actual pedestal
// centres. Village x increases from the teal doors towards the floral mural.
import {tins,swizzle} from './barWork.js'
import {pi} from './palette.js'
import {village,arcadeGrade} from './villagePlan.js'

export const oakFloor=arcadeGrade+.012
export const stepIn=b=>village(b,oakFloor)
export const twoTops=[],stools=[]
const add=(kind,x,z,r,sides,chairs,turn=0)=>{
 const n=sides[0].length
 const w=kind==='windows'?1.394:kind==='garden'?n*.728-.013:n===1?.803:1.541
 const table={kind,x,z,w,d:.869,y:.754,a:turn,seats:[]}
 for(let [i,row]of sides.entries())for(let [j,k]of row.entries()){
  const dir=i?-1:1,u=(j-(n-1)/2)*w/n
  table.seats.push({u,v:-dir*r,a:i*pi,k,style:chairs[i]})
 }
 twoTops.push(table)
}
// The white chairs along the blue bench alternate between shared and single tops.
const oak=['banquette','ash']
for(let [x,left,right]of [
 [174.941,[22,32],[35,28]],
 [176.334,[0],[0]],
 [177.511,[-29],[30]],
 [178.881,[34,0],[21,23]],
 [180.424,[0],['shibori']],
 [181.708,[25],[35]],
 [183.143,[26,28],[-27,22]],
 [184.638,[0],[0]],
 [186.034,[-30,-24],[23,0]],
 [187.458,[0],[0]]
])add('hall',x,76.103,.675,[left,right],oak)
// On the other side of the rattan screen the tables are circular and
// the chairs gilded wire. Two small tables face the arcade windows.
function roundTop(kind,x,z,diameter,r,group){
 const t={kind,x,z,d:diameter,w:diameter,a:0,y:.754,seats:[],round:true}
 for(const [i,k]of group.entries()){
  const a=group.length===2?i*pi:(i+.5)*pi/2
  t.seats.push({u:r*Math.sin(a),v:-r*Math.cos(a),a,k,style:'wire'})
 }
 twoTops.push(t)
}
for(const [x,ks]of [
 [174.827,[27,21,31,0]], [177.036,[0,0,0,0]], [179.204,[33,22,0,25]],
 [181.442,[31,21,0,28]], [183.642,[-23,-34,0,0]], [185.829,[29,32,28,33]]
])roundTop('lounge',x,73.701,1.223,.811,ks)
// Align the last two-top with the bigger tables so the wire back
// clears the oak panelling. Enter from the bar aisle by the return.
roundTop('lounge',187.549,73.701,1.023,.676,['teal',0])
roundTop('arcade',170.939,69.148,.842,.636,[0,31])
roundTop('arcade',170.933,71.794,.837,.644,[0,0])
for(let [x,near,far]of [
 [173.513,[-31,24],[25,28]],
 [176.231,[0,'poppies'],[0,0]],
 [178.856,[0,-22],[34,23]],
 [181.568,[35,0],[31,27]],
 [184.286,[0,0],[0,0]],
 [187.149,[32,21],[-25,34]]
])add('windows',x,79.437,.681,[near,far],['navy','navy'],-pi/2)

// The west end of the stone terrace opens to the station-side walk.
// The double benches break at the heaters and the end of the arcade.
for(let [x,left,right]of [
 [172.899,[31,32],[24,0]],
 [174.497,[0,0],['oak',0]],
 [176.147,[-29,0],[0,31]],
 [177.751,[0,28],[25,32]],
 [178.919,[21],[-29]],
 [180.579,[0],[0]]
])add('garden',x,84.424,.666,[left,right],['cedar','cane'])
for(let [x,left,right]of [
 [171.852,[0,'sun'],[0,0]],
 [173.343,[34,25],[27,24]],
 [174.853,[0,0],[30,33]],
 [176.363,[0,0],[0,0]],
 [177.873,[31,29],[-23,25]],
 [179.383,[35,0],[0,26]],
 [180.516,[-27],[31]]
])add('garden',x,87.911,.662,[left,right],['cane','cedar'])
// Drinks lists on the last small tops and in the lounge.
for(const t of twoTops){
 if(t.x===187.458||t.x===170.933)t.seats[0].list=true
 if(t.x===187.549||t.x===177.036)t.seats.at(-1).list=true
}
for(const [i,k]of [0,33,-25,0,23,0,0,-29,30,24].entries())
 stools.push({x:175.894+.807*i,z:70.726,a:pi,k:Math.abs(k),style:'oak',top:1.0665,edge:.393,foot:.262,rail:.339})
for(const [i,k]of [0,26].entries())stools.push({x:174.246,z:69.236+i*.768,a:-pi/2,k,style:'oak',short:true,top:.9465,edge:.378,foot:.198,rail:.238})
for(const [i,k]of [21,27,0,0,22,0].entries())
 stools.push({x:172.508,z:67.911+i*.724,a:pi/2,k,style:'brass',top:1.0385,edge:.370,foot:.28,rail:.34})

export function wildLayout(b,top,seat){
 const inside=stepIn(b),patio=village(b,arcadeGrade)
 for(const t of twoTops){
  const f=(t.kind==='garden'||t.kind==='arcade'?patio:inside).sub(t.x,t.z,t.a)
  top?.(f,t)
  for(const s of t.seats)seat?.(f.sub(s.u,s.v,s.a),s,t)
 }
 for(const s of stools)seat?.(inside.sub(s.x,s.z,s.a),s)
}
// These targets are in the diner's frame with x forward and z right.
// Match the fork to the bowl, the fries or the greens over pizza. Park
// the knife clear of the wooden pick on the opposite side of the plate.
const bites=[
 {name:'kale',height:.064,reach:.443,side:.018,blade:.058,offset:.024},
 {name:'masala',height:.058,reach:.432,side:.051,blade:.049,offset:.048},
 {name:'burger',height:.036,reach:.438,side:.061,blade:.028,offset:.136,knife:.408},
 {name:'pizza',height:.043,reach:.443,side:.02,blade:.029,offset:.024}
]
export function courseFor(t,s){
 if(!t||!(s.k>0))return -1
 const first=Math.abs(Math.round(t.x*757+t.z*81))%4
 const index=t.seats.filter(v=>v.k>0).indexOf(s)
 return (first+index)%4
}
export function diningSupport(t,s){
 const course=courseFor(t,s)
 if(course<0){
  if(!(s.k<0))return
  // Leave the hand beside the next place in the lap, especially on
  // the double benches where companions sit shoulder to shoulder.
  const next=!t.round&&t.seats.find(n=>n.v===s.v&&n.k>0)
  const lap=next?Math.sign(s.v*(next.u-s.u)):s.k%2?1:-1
  const edge=t.round?Math.hypot(s.u,s.v)-t.d/2:Math.abs(s.v)-t.d/2
  return {raise:0,foot:0,lap,edge,tabletop:t.y}
 }
 const bite=bites[course]
 return {raise:0,foot:0,course:{...bite,top:t.y}}
}

export const distance=.462
export function wildTables(b){
 const list=[]
 wildLayout(b,null,(chair,{k},t)=>{
  if(typeof k!=='string')return
  const plate=chair.sub(0,distance,pi,t.y)
  const p=k==='poppies'?chair.sub(.868,-.092):chair.sub(0,-.829)
  list.push({id:k,chair,plate,approach:[p.x,p.z],top:.465})
 })
 return list
}
// Counter equipment and people share these marks. The serving ledge
// stands higher than the prep bench, which ends against its inner lip.
export const openingShift=[
 [178.338,69.204,4,swizzle,0xb55737],
 [181.171,69.106,3,tins,0x583a31],
 [184.748,67.971,13,95,0xf3f1e8],
 [187.718,67.971,14,101,0x24272c]
]
export function wildGuests(at){
 wildLayout(null,null,(seat,s,table)=>{
  const {k}=s
  if(!k||typeof k!=='number')return
  if(table)at(seat,0,0,pi/2,k<0?0:15,Math.abs(k),1,diningSupport(table,s))
  else{
   // Hold the root on the floor. Resolve hands against the countertop
   // and soles against the seat's own stretcher or the brass rail.
   const {foot,rail,edge,top}=s,raise=s.short?.175:.295
   const bar={raise,foot:foot+.086,rail,counterSeat:stools.indexOf(s),top,edge}
   at(seat,0,0,pi/2,5,k,1,bar)
  }
 })
 const f=stepIn(null)
 // Host, two bartenders and the staff at the pass through to the kitchen.
 at(f,173.029,74.153,1.927,2,44,.986)
 for(const [x,z,act,k,c] of openingShift){
  const support={raise:0,foot:0,shift:c}
  if(k===tins||k===swizzle)support.station=k
  at(f,x,z,pi/2,act,k,1,support)
 }
}
