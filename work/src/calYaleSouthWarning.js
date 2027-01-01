// On the approach to Cambridge, the older sign shows an obstacle
// with two directions of travel and a small advisory speed panel.
import {M} from './palette.js'
import {sign} from './atlas.js'
import {bollard} from './calAshPlan.js'

const silver=0xa4a39b,iron=0x272721,paint=0xf4c534
function diamond(q,r,z,c,flip=false){
 const y=2.811
 const a=q.p(0,y-r,z),b=q.p(flip?-r:r,y,z),d=q.p(flip?r:-r,y,z),t=q.p(0,y+r,z)
 q.b.quad(a,b,t,d,c,M.METAL)
}
export function advisory(f,l,g,x,z){
 const q=f.sub(x,z,.094)
 if(g)return bollard(g,q,0,0,.044)
 q.pole(0,0,.128,2.972,.033,silver,M.METAL,.033,7)
 diamond(q,.541,.021,silver,true)
 diamond(q,.541,.026,paint)
 q.box(0,2.072,.033,.472,.387,.019,silver,M.METAL)
 q.front(0,2.072,.044,.469,.379,paint,M.MATTE)
 if(!l)return
 diamond(q,.507,.029,iron)
 diamond(q,.481,.032,paint)
 q.disk(0,2.811,.035,.078,.078,iron,M.MATTE,10)
 for(let s of [-1,1]){
  const u=.176*s,m=2.811,e=s*.089
  q.front(u,m-s*.047,.034,.052,.256,iron,M.MATTE)
  q.b.tri(q.p(u-e,m+s*.076,.036),q.p(u+e,m+s*.076,.036),q.p(u,m+s*.198,.036),iron,M.MATTE)
  q.box(0,m+s*.299,.005,.132,.061,.023,silver,M.METAL)
  q.disk(0,m+s*.299,.036,.013,.013,silver,M.METAL,6)
 }
 q.front(0,2.072,.046,.443,.354,iron,M.MATTE)
 q.front(0,2.072,.049,.423,.334,paint,M.MATTE)
 sign(q,0,2.121,.051,.346,.196,'15',iron,'Narrow',572)
 sign(q,0,1.963,.051,.313,.078,'M.P.H.',iron,'Sans',655,1)
}
