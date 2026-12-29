import {M,pi} from './palette.js'
import {glazing} from './display.js'
import {reveal} from './millwork.js'
import {sign} from './atlas.js'
import {Z,library,exits,width595} from './zolaPlan.js'
import {lettered,dinnerCard} from './zolaArt.js'
import {teal,ivory} from './zolaWood.js'
import {ink,brass} from './zolaTables.js'
const frame=0x242522,canvas=0x81786b
export function streetGlass(b,l,west,south,barrel){
 const bx=14.321
 for(let [i,wall,x,w,d] of [
  [0,west,8.64,5.012,.337],[1,west,bx,5.012,Z.offset],
  [2,west,19.954,4.988,.349],[3,south,2.747,4.922,.229]]){
  const side=i===3,corner=i>=2,center=x-bx,h=corner?3.188:3.175
  const a=wall.sub(x,0)
  barrel(a,[5.567,5.47,5.425,5.277][i],i!==1,l,canvas)
  const p=reveal(a,0,w,corner?.157:.161,h,d,ivory)
  let active=i===1||i===2,span=i===2?width595:Z.opening
  const entry=active?exits[i-1]-center:0
  let sideLight=active?[[ -w/2,entry-span/2],[entry+span/2,w/2]]:[[-w/2,w/2]]
  for(let [lo,hi] of sideLight){
   const W=hi-lo
   if(W<.126){
    p.box((lo+hi)*.5,1.678,.017,W+.038,3.036,.144,frame,M.METAL)
    continue
   }
   const up=side?.977:i===1?.995:.221
   glazing(p,(lo+hi)*.5,W,up,h-.04,W<2?1:side?3:2,frame,l,.012,0,.048,.36)
   if(up>.35){
    p.box((lo+hi)*.5,.5*up+.066,.008,W+.012,up-.142,.127,i===1?0x272525:teal,M.MAPLE)
    if(l)p.box((lo+hi)*.5,up-.041,.038,W+.029,.096,.191,frame,M.METAL)
   }else p.box((lo+hi)*.5,.219,.009,W+.021,.116,.127,frame,M.METAL)
  }
  if(active){
   const t=(i===2?2.443:Z.height)+.162
   glazing(p,entry,span+.044,t+.064,h-.028,1,frame,l,.003,0,.044,.361)
   if(l){
    sign(p,entry,(t+h)*.5+.019,.041,i===2?.619:.484,.268,i===2?'595':'585',0xfff2d9,'Sans',638,6)
    const inwards=p.sub(entry,-.176,pi)
    inwards.box(0,3.369,.024,.491,.211,.138,ink,M.METAL)
    sign(inwards,0,3.373,.099,.37,.132,'EXIT',0x34d881,'Sans',611,8,true)
   }
  }
  if(i===0)lettered(p,-.606,1.993,.027,1.615)
  if(i===1)lettered(p,-.731,1.898,.028,2.299,true)
  if(side)lettered(p,-.417,1.887,.028,2.674,true)
  if(l){
   // Deep black casing on the room side. A separate upper return
   // leaves the reading window clear right to the ceiling.
   p.box(0,3.193,-.043,w+.102,.072,.186,frame,M.METAL)
   for(let s of [-1,1])p.box(s*w*.5,1.677,-.025,.088,3.143,.122,frame,M.METAL)
   if(i===1){
    let v=p.sub(.783,.089,0,1.621)
    v.box(0,0,-.049,.431,.564,.09,brass,M.METAL)
    v.box(0,0,-.011,.398,.531,.028,ink,M.MAPLE)
    dinnerCard(v,l,.365)
   }
  }
 }
 Z.entrance(b,l,null)
 library(b,l,null)
}
