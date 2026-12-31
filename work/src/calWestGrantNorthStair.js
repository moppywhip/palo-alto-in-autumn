// The covered exterior stair faces the tail of the parking court. The
// guard of the long gallery returns across the narrow Sherman landing.
import {M,mix} from './palette.js'
import {guard} from './calBirchJoinery.js'
import {span} from './willowApproachCraft.js'
import {stair,walkway,entrance,landing,registerCoronet} from './calWestGrantNorthPlan.js'

const {x,base,top,width,count}=stair
const {post,stairPost,wall,end,outer}=walkway
const left=x-width/2,right=x+width/2
const pipe=0x26343a,paint=0xf0e6d3,concrete=0xb09f86
const shelter=[[post,60.031],[post,64.792],[post,69.236],[post,73.714],[post,78.197],[post,82.678],[post,87.157],[post,91.61],[post,97.143],[stairPost,95.532]]
const bottomWall=94.936
export function galleryWalls(g,f){
 registerCoronet()
 const hi=g.above(1)
 for(let p of [g,hi]){
  for(let [u,v]of shelter)p.post(f,u,v,.066)
  for(let u of [left,right])guard(p,f,u,base,u,p===g?bottomWall:top,.063)
 }
 // Stop the ground level at the downstand under the open flight.
 guard(g,f,left,bottomWall,right,bottomWall,.092)
 guard(hi,f,left,base,right,base,.076)
 for(let [u,v,U,V]of [
  [post,end,wall,end],[wall,end,wall,outer],[wall,outer,stairPost,outer],
  [post,end,post,top],[left,base,stairPost,outer],[right,top,post,top]
 ])guard(hi,f,u,v,U,V,.066)
}
function iron(f,l,u,v,U,V,h,H=h){
 const p=span(f,u,v,U,V),a=-p.len/2+.032,b=p.len/2-.032
 for(let k of [.114,1.004])p.beam([a,h+k,0],[b,H+k,0],k<.5?.032:.046,k<.5?.041:.061,pipe,M.METAL)
 const n=Math.ceil(p.len/1.313)
 for(let j=0;j<n;j++){
  const d=(p.len-.064)/n,y=mix(h,H,j/n),s=a+j*d
  p.box(s,y+.469,0,.052,1.056,.049,pipe,M.METAL,15)
  const m=l===2?9:l?5:2
  for(let k=1;k<m;k++)p.box(s+d*k/m,mix(h,H,(j+k/m)/n)+.551,.004,.021,.902,.025,pipe,M.METAL,15)
 }
}
export function gallery(f,l){
 const y=landing,H=y-entrance,D=top-base,d=D/count
 for(let j=0;j<count;j++){
  const z=base+d*j,h=entrance+H*(j+1)/count
  f.flat(x,h,z+d/2,width,d,concrete,M.CONCRETE)
  f.b.quad(f.p(right,h-H/count,z),f.p(left,h-H/count,z),f.p(left,h,z),f.p(right,h,z),paint,M.STUCCO)
  if(l)f.flat(x,h+.003,z+.028,width-.138,.032,j===0||j===count-1?0xe5c153:0x7a7265,M.MATTE)
 }
 f.b.quad(f.p(left,-.014,base),f.p(right,-.014,base),f.p(right,y-.172,top),f.p(left,y-.172,top),0xa2927f,M.CONCRETE)
 f.box(x,1.117,bottomWall-.071,width-.184,2.081,.154,0x70564a,M.PLANK,15)
 for(let s of [-1,1]){
  const u=x+s*width/2
  f.beam([u,entrance-.044,base],[u,y-.044,top],.402,.166,paint,M.STUCCO)
  iron(f,l,u+s*.038,base,u+s*.038,top,entrance,y)
  if(l)f.pipe([u-s*.101,entrance+.862,base],[u-s*.101,y+.862,top],.024,pipe,M.METAL,.022,6,false)
 }
 const z=outer-top
 f.box((post+wall)/2,y-.116,(end+outer)/2,wall-post,.232,outer-end,paint,M.STUCCO,59)
 f.box((stairPost+post)/2,y-.116,(top+outer)/2,post-stairPost,.232,z,paint,M.STUCCO,59)
 for(let [u,v,U,V]of [[post,end,post,top],[stairPost,top,stairPost,outer],[stairPost,outer,wall,outer],[right,top,post,top]])iron(f,l,u,v,U,V,y)
}
export function columns(f,l,roof){
 for(let [x,z]of shelter){
  const y=roof(x,z)-.125
  f.box(x,(y+.115)/2,z,.121,y-.115,.124,paint,M.METAL,15)
  if(l){
   for(let h of [.19,landing-.228])f.box(x,h+.034,z,.164,.078,.168,0xd6cdb8,M.METAL,31)
  }
 }
}
