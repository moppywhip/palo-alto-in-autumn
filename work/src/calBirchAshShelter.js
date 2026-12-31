// Low corrugated shelter on the north edge of the service yard.
import {M} from './palette.js'
import {site} from './calBirchJoinery.js'
import {cal} from './calBirchPlan.js'
import {facet,skirt} from './willowApproachCraft.js'

const c=0x685948
function assembly(f,g,l){
 const q=f.sub(-40.104,151.365,-.04784)
 for(let x of [-4.159,-1.374,1.377,4.158])for(let z of [-2.485,2.473]){
  if(g)g.post(q,x,z,.097)
  else{
   q.box(x,1.126,z,.119,2.19,.118,c,M.PLANK,15)
   q.box(x,.231,z,.254,.284,.251,0xa99982,M.CONCRETE,31)
  }
 }
 if(g)return
 const p=[-4.459,-2.743,-4.459,2.743,4.459,2.743,4.459,-2.743],height=(x,z)=>2.337+.061*z
 facet(q,p,height,0xb4ada0,M.TIN,.076,0x827967)
 skirt(q,p,height,.083,0x8d877e,M.METAL)
 for(let z of [-2.485,2.473])q.box(0,height(0,z)-.157,z,8.676,.199,.138,c,M.PLANK,47)
 for(let i=0;i<10;i++){
  const x=i*.945-.945*4.5
  q.beam([x,2.058,-2.669],[x,2.386,2.659],.072,.121,0x806944,M.PLANK)
 }
 if(l)for(let j=0;j<38;j++){
  const x=(j-18.5)*.231
  q.beam([x,2.178,-2.724],[x,2.512,2.732],.036,.031,0xc6bca7,M.METAL)
 }
}
export const shelter=site(66074,(b,r,l)=>assembly(cal(b),null,l),(g,f)=>assembly(f,g,0))
