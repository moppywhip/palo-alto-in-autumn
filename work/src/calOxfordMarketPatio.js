// Three pairs of chairs, an enclosed rail with the long bilingual
// vinyl panels, then the crates backed up against it. The opening
// towards Oxford feeds the aisle to both sliding doors.
import {M,pi} from './palette.js'
import {wall,bollard} from './calAshPlan.js'
import {patio} from './calAshPatios.js'
import {pot} from './calOxfordTerraceGlass.js'
import {nickel,black} from './calOxfordTerracePlan.js'
import {marketFrame,marketRoom} from './calOxfordMarketPlan.js'
import {strip} from './calOxfordMarketPrint.js'
import {exteriorBins} from './calOxfordMarketProduce.js'

const green=0x76a33d,dark=0x40642f,base=.151
const terrace={name:marketRoom.name,base,
 style:{round:true,chairs:[0x40423b,0x403e36],seat:'steel',steel:true,table:0x4b4a3d,legs:0x34352e,canopy:2.632},
 rows:[[-13.776,1.651,.046,10,0,0x806044,1.192],
  [-10.882,1.674,-.031,10,0,0xb03629,1.263],[-8.172,1.644,.024,10,0,0x607444,1.208]]}
function shade(q,l){
 q.pole(0,0,.133,2.34,.029,nickel,M.METAL,.027,7)
 q.pole(0,0,1.137,1.402,.211,0x486475,M.FABRIC,.032,10)
 if(!l)return
 q.pole(0,0,1.623,.062,.164,0x3f4e59,M.FABRIC,.153,10)
 for(let i=0;i<7;i++)q.sub(0,0,2*pi*i/7).pipe([0,1.085,.209],[0,2.512,.035],.019,0x3d5168,M.FABRIC,.012,4,false)
}
function screen(q,l,g){
 const a=-15.179,b=9.788,z=3.487,w=(b-a)/3
 if(g){
  wall(g,q,a,z,b,z,.057)
  wall(g,q,a,z,a,0,.052)
 }else{
  q.box(a,.795,z*.5-.044,.064,1.073,z-.088,green,M.METAL)
  for(let i=0;i<3;i++){
   const r=q.sub(a+w*(i+.5),z)
   r.box(0,.805,0,w-.007,1.046,.069,green,M.METAL)
   if(l)r.front(0,.806,.044,w-.012,1.038,0xffffff,M.SIGN,strip(i))
  }
  for(let j=0;j<13;j++)q.box(a+(b-a)*j/12,.757,z-.022,.046,1.248,.044,dark,M.METAL,31)
  for(let y of [.254,1.357])q.box((a+b)/2,y,z,b-a+.044,.044,.087,black,M.METAL)
  shade(q.sub(1.225,3.228),l)
 }
 for(let j=0;j<7;j++){
  const x=a+(b-a)*j/6
  if(g)bollard(g,q,x,3.868,.293)
  else pot(q.sub(x,3.868),l)
 }
}
export function marketPatio(f,l,g){
 const q=marketFrame(f)
 screen(q,l,g)
 patio(terrace,q,l,g)
 exteriorBins(q.sub(0,0,0,base),l,g)
}
