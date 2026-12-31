// Public paving at the Birch and Sherman corner. The two stairs and
// diagonal ramp join a single raised walk under the timber canopy.
import {bounds,inside} from './mesh.js'
import {M,pi,mix} from './palette.js'
import {cal,local} from './calBirchPlan.js'
import {ring,facet,span} from './willowApproachCraft.js'
import {guard} from './calBirchJoinery.js'

export const low=.148,top=1.011
const rise=(top-low)/6,empty=cal(null)
const pavement=[122.762,56.041,230.786,56.519,237.088,58.023,236.984,94.291,233.413,101.821,
 127.717,101.887,124.072,97.128,123.967,80.561,123.12,68.208]
const pad=ring(empty,pavement)
export const extent=bounds(pad)
const shoulder=134.598,end=136.512
const entry=82.393,turn=87.351
const toe=126.198,lo=90.684,edge=94.039,apex=90.706
const vestibule=[end,82.393,end,apex,138.649,92.877,143.309,92.877,143.309,95.429,177.748,95.429,
 177.748,90.031,145.279,90.031,145.279,80.592,140.693,80.592,138.524,79.406,135.221,76.708,
 134.746,80.554]
const ramp=[toe,lo,toe,edge,end,apex,end,turn]
const yRamp=x=>low+(x-toe)*(top-low)/(end-toe)
const stairs=[
 [shoulder,(entry+turn)/2,0,turn-entry,end-shoulder],
 [145.359,97.343,-pi/2,4.1,1.914],
 [168.264,97.343,-pi/2,1.893,1.914]
]
const plane=t=>t[2]===0
function height(u,v){
 for(let t of stairs){
  const i=plane(t)?u-t[0]:t[1]-v,j=plane(t)?v-t[1]:u-t[0]
  if(i>=0&&i<=t[4]&&Math.abs(j)<=t[3]/2)return low+rise*Math.min(6,Math.floor(6*i/t[4])+1)
 }
 if(inside(u,v,ramp))return yRamp(u)
 if(inside(u,v,vestibule))return top
 return low
}
export function civicGrade(x,z){
 if(!inside(x,z,pad))return null
 const [u,v]=local(x,z)
 return height(u,v)
}
function pipe(p,a,b,r=.026){
 p.pipe(a,b,r,0xa6a299,M.CHROME,r,7,false)
}
function rail(p,l,g,d){
 if(g)return guard(g,p,-.363,0,d+.409,0,.038)
 const line=[[-.368,low+.638],[-.358,low+.875],[-.307,low+.927],[.033,low+.927],[d-.03,top+.92],[d+.361,top+.92],[d+.406,top+.867],[d+.409,top+.651]]
 for(let i=1;i<line.length;i++)pipe(p,[...line[i-1],0],[...line[i],0])
 for(let x of [.125,d-.133]){
  const y=low+rise*Math.ceil(6*x/d),a=mix(low,top,x/d)+.921
  p.pole(x,0,y-.035,a-y+.042,.021,0x9d9991,M.CHROME,.021,7,false)
  if(l)p.pole(x,0,y-.011,.036,.055,0x7a7266,M.METAL,.049,8)
 }
}
function step(q,l,g,t){
 const p=q.sub(t[0],t[1],t[2]),w=t[3],d=t[4]/6
 if(!g){
  for(let j=0;j<6;j++){
   const u=(j+.5)*d,y=low+rise*(j+1)
   p.box(u,(y+.096)/2,0,d,y-.102,w,0x928b80,M.STONE,24)
   if(!l)continue
   p.flat(j*d+.02,y+.004,0,.038,w-.036,0xd9d4c8,M.AGGREGATE)
   if(l===2)for(let k=1;k<4;k++)p.flat(u,y+.003,(k/4-.5)*w,d-.014,.007,0x73695e,M.METAL)
  }
 }
 for(let z of w>4.4?[-w/2+.171,0,w/2-.178]:[-w/2+.141,w/2-.146])rail(p.sub(0,z),l,g,t[4])
}
function approach(f,l,g){
 const s=(x,z,X,Z,r)=>guard(g,f,x,z,X,Z,r)
 if(g){
  s(toe,lo,end-.02,turn,.042)
  s(toe,edge,end,apex,.13)
  s(end,apex,138.649,92.877,.131)
  s(138.649,92.877,143.26,92.877,.123)
  s(134.628,82.29,136.44,82.29,.081)
  s(128.661,82.118,134.611,82.118,.107)
  s(134.68,80.422,136.389,82.274,.032)
  s(138.497,79.553,140.693,80.592,.067)
  s(147.409,95.498,167.315,95.498,.075)
  s(169.221,95.498,177.748,95.498,.074)
  return
 }

 facet(f,ramp,(u,v)=>yRamp(u),0xcfc2ae,M.TRAVERTINE)
 const p=[toe,yRamp(toe)+.907,lo],q=[end,top+.907,turn]
 pipe(f,p,q)
 for(let i=0;i<=5;i++){
  const u=mix(toe,end,i/5),v=mix(lo,turn,i/5),y=yRamp(u)
  f.pole(u,v,y-.053,1.013,.023,0x999586,M.CHROME,.023,7)
  if(l)f.pole(u,v,y-.01,.051,.061,0x847d72,M.CHROME,.056,7)
 }
 for(let [x,z,X,Z,Y,y]of [[toe,lo,end,turn,low,top],[toe,edge,end,apex,low,top],
 [end,apex,138.649,92.877,top,top],[138.649,92.877,143.31,92.877,top,top]]){
  const outer=z!==lo,dy=outer?.297:.023,w=outer?.233:.098
  f.b.quad(f.p(x,.064,z),f.p(X,.064,Z),f.p(X,y+dy,Z),f.p(x,Y+dy,z),0xbfb09b,M.LIMESTONE)
  if(outer)f.beam([x,Y+dy,z],[X,y+dy,Z],z===92.877?.105:.113,w,0xddd2c0,M.LIMESTONE)
 }
 if(l){
  // Fine cross-joints in the sand-coloured entry ramp follow its grade.
  for(let j=1;j<24;j++){
   const a=j/24,u=mix(toe,end,a),v=mix(lo,turn,a)
   f.flat(u,yRamp(u)+.004,v+1.672,.013,3.181,j%3===0?0xc3b39a:0xb8aa96,M.STONE)
  }
 }
}
export function civicWalk(f,l,g){
 if(!g){
  f.b.poly([pad],low,0xc4b9a6,M.CONCRETE)
  f.b.poly([ring(f,vestibule)],top,0xd4c5ab,M.TRAVERTINE)
  for(let [a,b,c,d]of [[143.309,92.877,143.309,95.428],[147.409,95.429,167.317,95.429],
  [169.211,95.429,177.748,95.429],[177.748,95.429,177.748,91.548],
  [136.512,82.393,134.746,80.554],[134.746,80.554,135.221,76.708],
  [138.524,79.406,140.693,80.592],[140.693,80.592,140.693,82.26]]){
   const wall=span(f,a,b,c,d)
   wall.front(0,(top+.073)/2,0,wall.len,top-.073,0x886f59,M.BRICK)
  }
  const q=f.sub(0,0,0,low)
  // Saw cuts continue from the public sidewalk to the foot of the stair.
  if(l)for(let i=0;i<12;i++)q.flat(128.494,.0013,58.512+i*1.945,9.348,.016,0xb5a892,M.CONCRETE)
 }
 for(let t of stairs)step(f,l,g,t)
 approach(f,l,g)
}
