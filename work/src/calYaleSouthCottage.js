// The little cross gable next to the pale gravel lane. The line of
// the main roof is higher than the north wing and its low rear shed.
import {M,pi,tint} from './palette.js'
import {site,apron,solids} from './calAshPlan.js'
import {sash,postLight,cottageDoor,stovepipe} from './calOxfordNorthJoinery.js'
import {bellYard,cottagePlanting} from './calYaleSouthGarden.js'
import {facet,skirt} from './willowApproachCraft.js'
import {pane,downpipe} from './calAshMasonry.js'
import {gable} from './calYaleSouthRakes.js'
import {landing} from './calYaleSouthSteps.js'

const dove=0xc3beb1,ivory=0xe9e7db,ashBlue=0x566367,shingle=0x655e55,stone=0x928573
const westWalk=apron()
cottagePlanting(westWalk)
const east=f=>f.sub(-331.223,-63.574,-pi/2)
const porch=f=>f.sub(-331.544,-67.146,-pi/2)
const steps=landing(westWalk,porch,{width:1.37,depth:.956,height:.894,steps:5,concrete:0x968983})
westWalk.slab(-329.676,-326.455,-67.796,-66.504,0xb7aa95,M.CONCRETE,.148)
westWalk.slab(-346.326,-339.114,-67.181,-65.297,0xb4a48b,M.CONCRETE,.158)
westWalk.slab(-345.046,-343.015,-74.891,-66.177,0xb8a898,M.CONCRETE,.155)
westWalk.slab(-330.828,-326.486,-72.309,-68.217,0x809048,M.GRASS,.127)
westWalk.slab(-330.846,-326.498,-66.393,-61.582,0x817836,M.GRASS,.121)
const body=[
 [-338.932,-331.223,-65.836,-61.293],
 [-340.743,-331.544,-68.001,-65.797],
 [-340.759,-331.391,-73.092,-67.935],
 [-343.149,-340.607,-71.971,-66.115]
]
function mainGable(f,l){
 const q=east(f),w=4.543,d=7.709
 q.box(0,1.713,-d/2,w,3.411,d,dove,M.STUCCO,15)
 q.box(0,.444,-d/2,w+.117,.719,d+.135,stone,M.STUCCO,31)
 gable(q,l,w,d,3.282,5.567,{c:shingle,trim:ivory,side:dove,m:M.STUCCO,over:.282,rake:.309,base:3.413})
 for(const x of [-1.209,1.196])sash(q,l,x,2.169,.951,1.437,1,x>0?.14:.254,ivory)
 const side=q.sub(-w/2,-d/2,pi/2)
 for(let [x,shade] of [[-2.367,.439],[.068,.62],[1.847,.167]])sash(side,l,x,2.068,1.102,1.449,1,shade,ivory)
 downpipe(side,l,-3.585,3.274,.071,ivory)
 if(l){
  for(let u=-3.184;u<3.62;u+=.623)side.box(u,3.305,.099,.078,.136,.442,ivory,M.PLANK,13)
  for(let u of [-2.148,1.659])side.front(u,.471,.073,.358,.177,0x626564,M.METAL)
 }
 const back=q.sub(0,-d,pi)
 sash(back,l,-.277,2.099,1.978,1.312,2,.607,ivory)
}
function entry(f,l){
 const q=porch(f)
 cottageDoor(q,l,0,.894,ashBlue,.922,ivory,.132)
 q.box(0,2.946,.416,1.727,.149,1.307,ivory,M.PLANK,47)
 q.box(0,3.02,.416,1.889,.064,1.39,shingle,M.SHAKE,31)
 if(l){
  postLight(q,l,.624,2.386)
  q.front(0,2.274,.198,.716,.665,0x515953,M.FENCE)
  for(let s of [-1,1]){
   q.box(.399*s,1.863,.196,.053,1.861,.044,ashBlue,M.PLANK)
   q.beam([s*.741,2.598,.041],[s*.741,2.906,.641],.074,.087,ivory,M.PLANK)
  }
 }
}
function northWing(f,l){
 f.box(-334.616,1.327,-69.465,4.7,2.626,7.238,tint(dove,.956),M.STUCCO,15)
 f.box(-331.981,1.421,-66.889,.874,2.84,2.133,dove,M.STUCCO,15)
 f.box(-333.379,1.323,-70.491,3.976,2.619,4.874,dove,M.STUCCO,15)
 // Align the gable and the two sashes to the projecting north wall.
 const p=f.sub(-334.612,-73.091,pi)
 gable(p,l,4.69,7.103,2.514,4.782,{c:shingle,side:dove,trim:ivory,m:M.STUCCO,over:.268,rake:.408,base:2.588,back:false,rear:8.024})
 // The level eaves on either side of the small ridge turn onto
 // a sheet roof that drops towards the service gate.
 const t=(x,z)=>2.48+.0382*(x+343.362)
 const plan=[-343.346,-72.166,-340.921,-72.163,-340.924,-73.443,-336.754,-73.439,-336.73,-65.876,-343.316,-65.901]
 facet(f,plan,t,0x918a78,M.METAL,.124,ivory)
 skirt(f,plan,t,.147,ivory,M.PLANK)
 f.box(-339.711,1.178,-69.08,6.876,2.343,5.782,dove,M.STUCCO,31)
 f.box(-338.659,1.136,-72.452,4.186,2.248,1.043,stone,M.STUCCO,31)
 const a=f.sub(-331.391,-70.491,-pi/2)
 a.box(0,2.652,-.183,5.51,.125,1.29,ivory,M.PLANK,47)
 a.box(0,2.743,-.179,5.527,.068,1.41,shingle,M.SHAKE,31)
 a.box(0,.438,.018,4.833,.617,.216,stone,M.STUCCO,31)
 a.box(0,1.59,.057,3.961,1.491,.17,0xc6c2b4,M.CLAP,31)
 for(let i=-2;i<3;i++){
  pane(a,l,i*.751,1.748,.165,.659,1.137,ivory,i===2?0x787068:0x49595f,1,1,i===1)
 }
 a.box(0,1.151,.217,4.118,.082,.149,ivory,M.PLANK,61)
 downpipe(a,l,2.276,2.65,.116,ivory)
 sash(p,l,.483,1.594,1.86,1.289,2,.528,ivory)
 stovepipe(f,l,-335.63,-70.013,3.291,1.346,0x868074,true)
 entry(f,l)
}
function cottage(f,l,g){
 if(g)solids(g,f,body)
 else{
  mainGable(f,l)
  northWing(f,l)
 }
 steps.rails(f,l,g)
 bellYard(f,l,g)
}
export const yaleBungalow=site(44358,cottage,(f,g)=>cottage(f,0,g),westWalk)
