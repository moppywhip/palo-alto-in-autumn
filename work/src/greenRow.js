// Suite 10 on El Palo Alto. A pale timber shopfront, continuous window
// displays either side, and iron swing leaves in the shadow of the arcade.
import {M} from './palette.js'
import {glazing,tracklights} from './display.js'
import {sign} from './atlas.js'
import {swingPair} from './doors.js'
import {greenRow as shop} from './villageSuitePlan.js'
import {showroom} from './villageGoodsHome.js'
import {parlor,rug,brass,cream} from './villageParlor.js'

export function rowFront(f,v,l){
 const w=v.w/2,r=shop.opening/2,z=-shop.recess,c=0xa0b08d,border=0x778b69
 for(let s of [-1,1]){
  const a=(w+r)*s*.5,b=w-r-.21
  f.box(a,.19,0,b,.382,.197,c,M.PLANK)
  glazing(f,a,b-.019,.364,2.414,4,c,l,0,1.959,.076,.205)
  f.box(a,.379,.01,b+.066,.079,.292,border,M.PLANK)
  f.box((r+.065)*s,1.223,z*.5,.142,2.442,-z+.217,border,M.PLANK)
  f.box((r+.073)*s,1.217,.113,.21,2.421,.087,c,M.PLANK)
  for(let i=0;i<4;i++){
   const x=a+b*((i+.5)/4-.5)
   if(l){
    f.box(x,.195,.096,b/4-.119,.226,.035,border,M.PLANK,31)
    f.box(x,.191,.118,b/4-.209,.165,.027,c,M.PLANK,31)
    f.box(x,1.087,.014,b/4,.033,.041,c,M.PLANK)
    f.box(x,1.383,.027,.027,2.007,.063,c,M.PLANK)
   }
  }
 }
 f.box(0,2.434,z/2,shop.opening+.227,.111,-z+.214,c,M.PLANK)
 f.box(0,.009,z/2,shop.opening,.022,-z+.038,0xb7a792,M.STONE)
 f.flat(0,.016,.386,1.831,.717,0x6b4f37,M.FABRIC)
 swingPair(f.sub(0,z),l,null,shop.opening,2.196,0x4d5c43,brass)
 f.box(0,2.317,z,shop.opening,.149,.136,border,M.PLANK)
 if(l)sign(f,0,2.32,z+.076,.172,.11,'10',cream,'Fraunces',580,2)
}
export function rowStock(f,l){
 const W=shop.hi-shop.lo,D=shop.depth,w=W-.012,H=2.761
 f.flat(0,0,-D/2,w,D,0xb4a18a,M.STONE)
 f.box(0,H+.02,-D/2,w,.036,D,0xf6f4e9,M.PLANK,32)
 f.box(0,H/2,-D-.05,w,H,.1,0xe4d8bd,M.STUCCO,1)
 for(let s of [-1,1]){
  f.box((w+.1)*.5*s,H/2,-D/2,.1,H,D,0xc9d2b1,M.STUCCO,s===1?8:4)
  f.box((w-.05)*.5*s,.092,-D/2,.056,.184,D-.01,0x88946c,M.PLANK)
 }
 if(!l)return
 for(let i=1;i<=10;i++){
  const z=-D*i/11
  f.box(0,2.664,z,w-.007,.213,.124,0xebecd9,M.PLANK,47)
  if(i%2===1)tracklights(f,0,z-.244,2.693,w-.384,6,l,0xb7bcb4)
 }
 rug(f,-3.9,-2.83,3.96,4.35,l)
 rug(f,-3.922,-6.966,3.601,3.264,l,true)
 rug(f,3.135,-3.463,3.707,2.534,l,true)
 rug(f,3.51,-10.93,3.764,3.311,l)
 for(let [kind,x,z,w,d]of shop.pieces){
  const a=f.sub(x,z)
  parlor(a,l,kind,w,d)
  showroom(a,l,kind,w,d)
 }
}
