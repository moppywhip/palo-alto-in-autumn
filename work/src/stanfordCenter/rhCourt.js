import {M,pi} from '../palette.js'
import {blades} from './rhFacade.js'
import {labelUV} from '../atlas.js'
import {sides} from './promenade.js'
import {gallery,gate,half,span,levels,recess} from './rhPlan.js'
import {oliveBed,boxwood,pot,gardenSeat,basin} from './rhGrove.js'
import {block,install} from './structures.js'

const sandstone=0xd6c4aa,iron=0x3b3632,flax=0xf4ebdf,silver=0xc3b7a6
function stripes(p,w,l){
 const n=Math.round(w/.837)
 p.flat(0,.001,0,w,2.718,iron,M.STONE)
 for(let j=0;j<n;j++)
  p.flat((j/n-.5+.5/n)*w,.004,0,w/n-.012,2.728,silver,M.CUT_STONE)
}
function urn(plan,q){
 block(plan,q,.662,.657)
 install(plan,q,pot,null,.796)
}
function forecourt(plan,q,d){
 const w=d>0?8.694:8.192
 install(plan,q.sub(w/2,0,0,.149),stripes,w,w/2+.848)
 install(plan,q.sub(w*.5,0,0,.15),(p,_,l)=>{
  for(let s of sides){
   p.flat(0,0,3.251*s,w,3.778,sandstone,M.GRAVEL)
   p.flat(0,.001,s*5.136,w,.127,0x8c7e6e,M.STONE)
  }
  if(d>0){
   const walk=p.sub(-w*.5-recess*.5,0)
   walk.flat(0,.005,0,recess,gate*2-.257,sandstone,M.GRAVEL)
   stripes(walk.sub(0,0,0,.006),recess,l)
  }
  const threshold=p.sub(-w*.5+.832-(d>0?recess:0),0,-pi/2)
  threshold.flat(0,.013,0,2.662,1.367,0xd8cec2,M.TRAVERTINE)
  threshold.flat(0,.016,0,.808,.584,0xaf9353,M.SIGN,labelUV('RH','Bodoni 72',544,-17,1.38))
 },null,w*.5+7.131)
 for(let s of sides){
  boxwood(plan,q.sub(w*.513,s*5.553),w*.991,.613,.521)
  gardenSeat(plan,q.sub(w*.669,4.589*s,s>0?pi:0),4)
  basin(plan,q.sub(w*.676,s*2.848),2.474,.846,sandstone)
  gardenSeat(plan,q.sub(w*.228,3.328*s,-pi/2),2,flax)
  urn(plan,q.sub(w*.954,4.632*s))
 }
}
export function grounds(decks){
 const [plan,upper]=decks
 const west=gallery.q.sub(0,0,pi,-.016),east=gallery.q.sub(span,0,0,-.016)
 forecourt(plan,west,1)
 forecourt(plan,east,-1)
 for(let s of sides){
  const f=west.sub(-5.108,s*4.847)
  install(plan,f,(p,_,l)=>{
   p.pole(0,0,.016,.649,.283,iron,M.METAL,.452,15)
   p.pole(0,0,.653,.053,.452,iron,M.METAL,.442,15)
   blades(p.sub(0,0,0,.693),l,2.774)
  },null,1.487)
  block(plan,f,.849,.849)
  gardenSeat(plan,west.sub(-2.954,s*4.725,s===1?pi:0),2,0xb48a62)
  basin(plan,west.sub(-2.934,s*2.944),1.456,.846,sandstone)
  urn(plan,west.sub(-.987,s*5.114))
 }
 for(let s of sides){
  for(let b of [west,east]){
   const k=b===west,w=k?8.738:8.041
   const r=b.sub(w*.5,s*(half+gate)*.5)
   install(plan,r,(p,_,l)=>{
    p.flat(0,.006,0,w,half-gate-.254,0xc9b69e,M.GRAVEL)
    p.flat(0,.009,0,1.87,half-gate-.221,silver,M.CUT_STONE)
    p.flat(0,.011,0,w,1.649,0xc0b5a4,M.CUT_STONE)
   },null,9.421)
   // A break in the hedge at the garden walk. Keep the low table
   // clear of the opening and the two ends of the wrapping hedge.
   for(let [a,d]of [[6.124,11.439],[15.187,21.07]])
    boxwood(plan,b.sub(w-.189,(a+d)*.5*s,pi/2),d-a,.521,.711)
   boxwood(plan,b.sub(w*.5,21.051*s),w,.592,.721)
   if(k||s===1)boxwood(plan,b.sub(.226,s*5.668),.429,.736,.79)
   const o=k?7.387:6.833
   for(let z of [8.646,17.834])oliveBed(plan,b.sub(o,z*s),Math.round((333+z+o)*572*s),5.443,2.041,1.458)
   for(let z of [8.646,17.834]){
    gardenSeat(plan,b.sub(1.039,z*s,-pi*.5),3,0x937252)
    basin(plan,b.sub(2.747,z*s,pi*.5),1.609,.71)
   }
   for(let j of [-1,1])gardenSeat(plan,b.sub(o-1.371,(13.191+1.855*j)*s,j===s?pi:0),2,0xaf865e)
   // The walk continues between the facing sofas to the gate.
   for(let j of sides)basin(plan,b.sub(o-.072,(13.191+1.835*j)*s),.652,.661)
  }
  const t=gallery.q.sub(0,0,0,levels[1]-levels[0])
  for(let z of [9.232,17.449]){
   gardenSeat(upper,t.sub(1.632,z*s,-pi*.5),3)
   basin(upper,t.sub(3.319,z*s,pi*.5),1.651,.858)
   gardenSeat(upper,t.sub(5.311,z*s,pi*.5),2,0xb19879)
  }
  urn(upper,t.sub(5.421,6.856*s))
  boxwood(plan,gallery.q.sub(3.138,(-half-.891)*s),4.34,.916,.476)
  boxwood(plan,gallery.q.sub(30.017,(-half-.918)*s),3.831,.876,.481)
 }
}
