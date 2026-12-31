// 470 Cambridge. This steep nave is rotated an additional 9.455 degrees
// from the street. At its west end a smaller transverse roof enters the
// Cambridge slope. Both valleys are cut in the mesh.
import {M,pi} from './palette.js'
import {outline} from './calAshPlan.js'
import {perimeter,facet} from './willowApproachCraft.js'
import {frontGable} from './calOxfordWesleyGlazing.js'
import {pane,service,downpipe} from './calAshMasonry.js'

export const church=f=>f.sub(-122.193,-114.184,-.16502)
const stone=0xc49078,wood=0x9f695c,cap=0xbb8b7c,shingle=0x80655b,iron=0x584846
const top=13.641,z0=-5.436,slope=2.016,w=27.846,a=-.809,b=28.091
const aisle=[.08,3.474,19.982,3.474,20.158,.212,27.839,.055,27.836,-10.057,
 27.086,-13.496,22.269,-13.496,22.489,-14.849,7.504,-14.849,
 5.231,-15.218,1.083,-15.978,.113,-10.814]
const tile=(x,z)=>top-(z-z0)*slope
const joinZ=z0+(top-10.73)/slope,hip=5.217
function incline(q,l){
 const v=-.04,V=-10.921,y=tile(0,v)
 facet(q,[a,v,hip-3.483,v,hip,joinZ,hip+3.483,v,b,v,b,z0,a,z0],tile,shingle,M.SHAKE,.151,wood)
 facet(q,[a,V,b,V,b,z0,a,z0],(x,z)=>top+(z-z0)*slope,shingle,M.SHAKE,.159,wood)
 const start=hip-3.501,end=hip+3.501
 for(let [x,X,z,h]of [[a,start,v,y],[end,b,v,y],[a,b,V,top+(V-z0)*slope]]){
  q.box((x+X)/2,h-.057,z,X-x,.164,.109,cap,M.PLANK)
 }
 for(let x of [a,b]){
  const p=q.sub(x===a?.017:w,z0,x===a?pi/2:-pi/2)
  p.b.tri(p.p(-5.397,2.72,0),p.p(5.397,2.72,0),p.p(0,top-.09,0),0x865e55,M.BOARD_SCREEN)
  for(let v of [-.04,V])q.beam([x,top-Math.abs(v-z0)*slope-.086,v],[x,top-.066,z0],.185,.117,cap,M.PLANK)
  p.box(0,8.037,.031,.147,10.618,.17,wood,M.PLANK)
  for(let s of [-1,1])p.box(2.749*s,5.458,.021,.124,5.523,.083,wood,M.PLANK)
 }
 q.box((a+b)/2,top-.039,z0,b-a+.116,.178,.156,wood,M.METAL)
 for(let x of [hip-3.492,hip+3.492])
  q.beam([x,y+.025,v],[hip,10.763,joinZ],.083,.061,cap,M.METAL)
 const mast=q.sub(hip,z0)
 mast.pole(0,0,top-.782,6.682,.364,0xe1e3e1,M.METAL,.033,8)
 mast.box(0,19.597,0,.071,1.019,.072,0xf2eddc,M.METAL)
 mast.box(0,19.859,0,.744,.077,.071,0xf2eddc,M.METAL)
 if(l)for(let i=1;i<4;i++){
  const x=8.673+i*4.523
  q.beam([x,top-.015,z0],[x,2.876,v],.029,.019,0x9a7769,M.PLANK)
 }
}
function nave(q,l){
 const brick=2.783
 perimeter(q,aisle,p=>{
  p.front(0,brick/2,0,p.len,brick,stone,M.SPLITFACE)
  p.box(0,brick-.027,.021,p.len+.01,.123,.109,wood,M.PLANK,61)
 })
 facet(q,aisle,()=>2.786,0x775f59,M.ROOF,.093,0x66463e)
 incline(q,l)
 frontGable(q,l)
 const rear=q.sub(14.96,-14.864,pi)
 for(let i=-2;i<=2;i++){
  if(i===1)service(rear,l,2.861,.023,wood)
  else pane(rear,l,i*2.861,1.628,.042,1.937,1.349,wood,0x695e52,2,3,true)
 }
 const west=q.sub(2.238,-15.808,pi+.1707)
 service(west,l,-.577,.29,wood,1.217)
 for(let x of [-7.175,7.31])downpipe(rear,l,x,2.711,.106,iron)
}
export function sanctuary(f,l,g){
 const q=church(f)
 if(g){
  outline(g,q,aisle)
  frontGable(q,l,g)
  return
 }
 nave(q,l)
}
