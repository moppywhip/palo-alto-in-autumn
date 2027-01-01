// @ts-check
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Patio,PatioGround,PatioStyle} from '../types/patios.js' */
/** @import {Frame} from './mesh.js' */
// Tables below the apricot parapet and the red corner awning. The
// street tables reach out to the pickets under two separate white roofs.
import {bistroRoof,cafeRoof,shelter} from './calAshShade.js'
import {requireMesh} from './mesh.js'
import {M,pi,tint} from './palette.js'
import {strand} from './props.js'
import {ink,cedar} from './calAshMasonry.js'
import {deck} from './calAshPlan.js'
import {patio} from './calAshPatios.js'
import {chalk} from './calAshShop.js'

const stone=0xb1a596,picket=0x893c34,linen=0xede9dc,terra=0xa5533d,fire=0xb14732
const red=0x9d372e,yellow=0xe38340
/** @type {PatioStyle} */
const bistro={chairs:[0xa47a58,0x9d765c],legs:0x493a32,table:linen,cloth:true,seat:'weave',meal:0xc66e45,vase:0x57372c}
/** @type {PatioStyle} */
const cafe={course:'breakfast',chairs:[0x784831,0x894e34,0x68453d],legs:0x5b4635,table:0x998462,coffee:true}
/** @type {Patio[]} */
export const breakfast=[{
 name:'La Bohème',style:bistro,
 rows:[[-30.091,3.126,1.621,5,5],[-27.612,3.17,1.558,5,0],[-25.166,3.139,1.544,5,5],
  [-29.877,5.619,.049,15,5],[-27.544,5.527,-.016,5,0],[-25.186,5.594,.033,5,5],
  [-29.463,8.413,.013,5,0],[-27.389,8.383,-.039,5,0],[-25.284,8.571,.038,5,4]],
 flowers:[[-30.028,1.936,2.197,linen,0,0,0xe7bb54],[-25.327,1.932,2.128,linen,0,0,0xdc8e5d],
  [-31.119,6.396,2.026,linen,pi/2,1],[-24.241,7.357,3.722,linen,pi/2,0,0xa34446]],
 parasols:[[-26.266,7.027,0xdbbc91,-1.055,2.13],[-30.439,9.309,red,-1.43]]
},{
 name:'La Bohème',style:bistro,base:.139,
 rows:[[-29.638,12.532,pi/2+.034,5,0],[-27.012,12.476,pi/2-.073,5,0]],
 flowers:[[-31.016,12.433,.642,terra,0,1,0xd77654,true]]
},{
 name:'Joanie’s Cafe',style:cafe,
 rows:[[-20.351,3.176,1.614,5,5],[-18.046,3.201,1.521,5,5],[-15.772,3.123,1.591,5,0],
  [-13.54,3.152,1.495,5,5],[-11.157,3.154,1.629,5,1],
  [-20.439,5.519,.028,5,5],[-18.251,5.568,.015,5,0],[-15.888,5.567,-.023,5,5],
  [-13.432,5.536,.032,5,0],[-11.004,5.472,.048,5,1]],
 parasols:[[-19.43,5.748,yellow,-1.286,2.183],[-17.061,4.737,red,-1.274,2.212],
  [-14.678,5.529,yellow,-1.166,2.184],[-12.24,6.288,red,-1.169,2.26]],
 flowers:[[-21.281,6.484,.627,terra,0,1,0xb45446,true],[-9.882,5.583,1.954,0x704639,pi/2,0,0xef9761]]
},{
 name:'Joanie’s Cafe',style:cafe,base:.139,
 rows:[[-15.553,11.682,-.023,5,5],[-13.766,11.652,.063,5,0]],
 flowers:[[-16.449,11.964,.739,terra,0,0,0xac5432,true],[-12.877,12.451,.653,0x4d4835,0,1,0x75964a,true]],
 parasols:[[-16.441,11.027,fire,-1.164]]
}]

/** @param {ReturnType<import('./calAshPlan.js').apron>} p */
export function breakfastFloor(p){
 p.slab(-31.393,-23.836,1.582,10.103,0x988776,M.PLANK,deck)
 p.slab(-21.863,-9.638,1.437,7.336,0xb3a68f,M.CONCRETE,deck)
}
/** @param {Frame} q @param {Detail} l @param {number} len */
function fence(q,l,len){
 for(let s of [-1,1]){
  q.box(len*s/2,.423,0,.11,.846,.104,picket,M.PLANK,31)
  q.box(len*s/2,.874,0,.133,.069,.134,0x873a32,M.PLANK,31)
 }
 for(let y of [.178,.674])q.box(0,y,0,len,.086,.072,picket,M.PLANK,31)
 if(l){
  const n=Math.floor(len/(l===2?.158:.201))
  for(let i=0;i<n;i++){
   const x=((i+.5)/n-.5)*(len-.147)
   q.box(x,.421,-.047,.09,.707,.043,picket,M.PLANK,31)
   if(l===2)for(let s of [-1,1])q.b.tri(q.p(x-.045,.774,-.047+s*.0215),q.p(x+.045,.774,-.047+s*.0215),
    q.p(x,.876,-.047+s*.0215),tint(picket,.934),M.PLANK)
  }
 }
}
/** @param {Placement} f @param {Detail} l @param {PatioGround|null} [g] */
export function courtyard(f,l,g){
 for(let plan of breakfast)patio(plan,f,l,g)
 shelter(f,l,g,bistroRoof)
 shelter(f,l,g,cafeRoof)
 for(let [x,z,yaw,len]of [[-15.735,1.609,0,11.985],[-21.773,4.342,-pi/2,5.324]]){
  const q=f.sub(x,z,yaw,deck)
  if(g)g.rect(q,0,0,len+.079,.171,.047)
  else{requireMesh(q);fence(q,l,len)}
 }
 const m=f.sub(-12.037,11.927,-pi-.35,.139)
 if(g)g.rect(m,0,0,.608,.566,.022)
 else if(l)chalk(m,l,'Specials',['Waffles','Omelets','French toast'],cedar)
 const b=f.sub(-25.271,11.651,pi+.226,.139)
 if(g)g.rect(b,0,0,.636,.569,.026)
 else if(l)chalk(b,l,'La Bohème',['Soupe','Saumon','Entrecôte'],ink)
 const t=f.sub(-40.104,12.645,.031,.139)
 if(g)g.rect(t,0,0,.831,.729,.025)
 else if(l){
  requireMesh(t)
  t.pole(0,0,.017,.736,.034,0xd8c286,M.METAL,.039,7,false)
  t.pole(0,0,.019,.054,.263,0x584637,M.METAL,.23,8,'end')
  t.pole(0,0,.751,.061,.431,0xcba778,M.PLANK,.431,9,'end')
 }
}
