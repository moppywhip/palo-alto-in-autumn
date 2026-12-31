// Freestanding gable behind the north row. The roof is aligned with the
// parking aisle. One corner steps in at the property's rear boundary.
import {M,pi} from './palette.js'
import {site,solids} from './calAshPlan.js'
import {downpipe,pane,service} from './calAshMasonry.js'
import {peak,pitch} from './calOxfordAnandaChurch.js'
const store=f=>f.sub(-99.21,-253.0425,1.87075032)
const stucco=0xd9cbaa,brown=0x76584b
function draw(f,l){
 const q=store(f),h=2.738
 q.box(0,h/2,-3.2,5.76,h,6.4,stucco,M.STUCCO,13)
 q.box(-1.183,h/2,-6.746,3.394,h,.692,stucco,M.STUCCO,14)
 q.sub(1.697,-6.4,pi).front(0,h/2,0,2.366,h,stucco,M.STUCCO)
 peak(q,-2.88,2.88,h,3.586,stucco)
 peak(q.sub(0,-6.4,pi),-2.88,2.88,h,3.586,stucco)
 q.box(-1.181,2.728,-6.745,3.542,.123,.842,brown,M.PLANK)
 pitch(q,-3.069,3.069,.244,-6.612,2.728,3.641,0x98745a)
 for(let x of [-.603,.603])service(q,l,x,.031,brown,1.111,2.246)
 for(let s of [-1,1]){
  downpipe(q,l,2.683*s,2.637,.084,brown)
  const a=q.sub(2.879*s,-3.137,-pi*s/2)
  for(let x of [-1.372,1.37])pane(a,l,x,1.701,.031,1.391,.863,brown,0x786956,1,2,true)
 }
}
export const annex=site(44622,draw,(f,g)=>solids(g,store(f),[[-2.88,2.88,-6.401,0],[-2.88,.514,-7.093,-6.394]]))
