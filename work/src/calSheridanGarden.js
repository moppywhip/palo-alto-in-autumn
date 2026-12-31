// The public strip beside the entrance is separated from the drop-off
// by a low metal fence. The two driveway mouths belong to the street mesh.
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {guard} from './calBirchJoinery.js'
import {span,square,ring} from './willowApproachCraft.js'
import {globe} from './calBirchAshCorners.js'
import {bush} from './garden.js'
import {flax} from './calBirchGardens.js'
import {bench} from './props.js'
import {seatRow} from './benches.js'
import {brick,cream} from './calSheridanIvy.js'
const drop=.154,walk=.163,lawn=.142,porch=.192
const red=0xb43c34,stone=0xc4b9a7,iron=0x302f2b,grass=0x729043,soil=0x684635
const drive=[-148.183,314.539,-141.988,314.54,-141.476,317.49,-140.82,318.62,
 -138.64,319.087,-134.137,319.102,-132.218,318.46,-131.374,317.062,
 -130.415,314.529,-125.85,314.562,-125.691,327.687,-126.287,329.72,
 -128.314,331.087,-144.808,331.181,-147.064,329.868,-148.43,327.094]
const center=[-141.54,316.818,-135.052,316.821,-132.665,317.384,-132.136,318.504,
 -132.761,320.322,-134.063,320.978,-139.848,320.92,-141.103,320.051,-141.51,318.691]
const path=[-124.197,314.573,-122.731,314.577,-122.736,316.593,
 -123.593,318.594,-123.593,322.385,-118.204,322.385,-118.208,323.743,
 -124.838,323.721,-125.122,323.205,-125.117,318.518,-124.194,316.524]
const approach=[-149.98,314.569,-148.519,314.573,-148.508,327.094,-147.961,328.833,
 -146.286,330.262,-142.202,330.36,-141.643,329.939,-132.378,329.913,
 -131.011,331.087,-126.146,330.999,-126.151,335.444,-152.834,335.44,
 -152.82,330.231,-150.17,328.292]
const beds=[
 square(-154.102,316.697,6.807,1.891),square(-163.711,316.124,7.197,1.7),
 square(-151.275,323.868,2.396,9.282),square(-146.893,332.535,9.298,1.931),
 square(-128.961,332.581,5.461,1.824),square(-124.326,325.112,2.274,1.666),
 square(-113.304,324.546,16.811,1.681)]
export const paving=[
 [drive,drop,0xbb9e88,M.AGGREGATE],
 [center,.239,soil,M.SOIL],
 [approach,walk,0xc6bcb0,M.CONCRETE],
 [square(-136.85,332.176,9.072,4.461),porch,0xbf9d87,M.CUT_STONE],
 [square(-113.2,320.439,24.593,11.714),lawn,grass,M.GRASS],
 [path,.166,stone,M.CONCRETE],
 [square(-112.71,317.283,22.629,1.154),.161,stone,M.CONCRETE],
 ...beds.map(p=>[p,.179,soil,M.SOIL])
]
function railing(f,l,g,x,z,X,Z,h=.964,base=lawn,paint=0x605f58){
 if(g){guard(g,f,x,z,X,Z,.045);return}
 const q=span(f,x,z,X,Z),n=Math.ceil(q.len/(l?.136:.219)),m=Math.ceil(q.len/2.163)
 q.box(0,base+h,0,q.len-.088,.051,.07,paint,M.METAL)
 q.box(0,base+.079,0,q.len-.088,.046,.04,paint,M.METAL)
 for(let j=1;j<n;j++){
  const u=q.len*(j/n-.5)
  if(Math.abs(j*m/n-Math.round(j*m/n))*q.len/m<.042)continue
  q.box(u,base+(h+.075)/2,0,.021,h-.079,.023,paint,M.METAL,15)
 }
 for(let i=0;i<m;i++){
  const u=q.len*(i/m-.5)
  q.box(u,base+h*.509,0,.064,h*1.026,.062,tint(paint,.86),M.METAL,31)
 }
}
function pier(f,x,z,g,h=1.129){
 if(g){g.rect(f,x,z,.415,.415,.028);return}
 f.box(x,h/2+.132,z,.428,h,.428,brick,M.BRICK,15)
 f.box(x,h+.179,z,.491,.095,.49,stone,M.STONE,31)
 f.box(x,h+.249,z,.438,.052,.436,0xd1c1ad,M.STONE,31)
}
function urn(f,l,g,R,x,z,y,c){
 if(g){g.post(f,x,z,.321);return}
 f.pole(x,z,y,.424,.192,c,M.STONE,.339,l?13:9,false)
 f.pole(x,z,y+.416,.069,.364,tint(c,1.089),M.STONE,.356,l?13:9,'end')
 f.pole(x,z,y+.48,.013,.297,soil,M.SOIL,.311,11,'end')
 bush(f,x,y+.448,z,.369,.558,0x47692e,R,l,0xd24058)
}
function curb(f,p){
 // One continuous cap follows the polygon, including the bend into each
 // driveway. A pair of adjacent segments shares both outer corners.
 const point=i=>[p[i],p[i+1]]
 const normal=([x,z],[X,Z])=>{
  const d=Math.hypot(X-x,Z-z)
  return [(Z-z)/d,(x-X)/d]
 }
 const outside=[]
 for(let i=0;i<p.length;i+=2){
  const a=point(i),u=normal(point((i+p.length-2)%p.length),a)
  const v=normal(a,point((i+2)%p.length)),r=.103/(1+u[0]*v[0]+u[1]*v[1])
  outside.push([a[0]+(u[0]+v[0])*r,a[1]+(u[1]+v[1])*r])
 }
 const at=([x,z],y)=>f.p(x,y,z)
 for(let i=0;i<outside.length;i++){
  const j=(i+1)%outside.length,a=outside[i],b=outside[j]
  f.b.quad(at(b,.106),at(a,.106),at(a,.248),at(b,.248),red,M.CONCRETE)
  f.b.quad(at(point(2*j),.248),at(b,.248),at(a,.248),at(point(2*i),.248),0xca5041,M.CONCRETE)
 }
}
function park(f,l,g,R){
 const east=-101.393,west=-123.208,z=318.152
 railing(f,l,g,east,z,east,323.232)
 railing(f,l,g,west,z,-118.209,z)
 railing(f,l,g,-116.314,z,east,z)
 railing(f,l,g,west,322.231,west,z)
 railing(f,l,g,east,323.232,west,323.232)
 const pots=[[-118.598,317.964],[-115.936,317.964],[-140.631,330.063],[-133.017,330.059]]
 for(const [x,v]of pots)urn(f,l,g,R,x,v,v<318?.143:porch,v<318?0xc59862:0xbb6642)
 // Look down the long side of the lawn from the shade near the gate.
 const q=f.sub(-102.994,320.658,pi/2,lawn)
 if(g){
  g.rect(q,0,0,1.781,.486,.037)
  seatRow(g,q,'Ivy Park garden',2,.787,.464)
 }else if(l===2)bench(q,1.789,l,0x805938,0x374138)
 else{
  q.box(0,.432,0,1.789,.066,.505,0x805938,M.PLANK)
  q.box(0,.692,-.221,1.789,.412,.058,0x805938,M.PLANK)
  for(const x of [-.686,.686])q.box(x,.211,0,.081,.416,.406,0x374138,M.METAL,15)
 }
}
function courtyard(f,l,g,R){
 if(g)g.poly(ring(f,center),.028)
 else curb(f,center)
 const front=-140.872
 for(let i=0;i<5;i++){
  const x=front+1.899*i
  pier(f,x,318.124,g,1.039)
  if(i>0)railing(f,l,g,x-1.699,318.124,x-.179,318.124,.881,.235,iron)
 }
 for(let x of [-149.186,-129.443]){
  if(g)g.post(f,x,312.642,.193)
  else globe(f.sub(x,312.642),l)
 }
 // Pair of brick piers, blue enamel panel and the red fire connection
 // on the west side of the vehicle entrance.
 for(let x of [-151.573,-150.165])pier(f,x,316.535,g,x===-150.165?1.681:1.171)
 if(g)g.rect(f,-150.862,316.552,1.113,.118,.024)
 else{
  const q=f.sub(-150.862,316.528,pi)
  q.box(0,.959,0,1.048,1.067,.105,0x294563,M.METAL)
  sign(q,0,1.254,.056,.869,.138,'IVY PARK',cream,'Serif',600,3)
  sign(q,0,.969,.057,.765,.084,'GUEST PARKING',cream,'Sans',700,1)
  sign(q,0,.703,.058,.383,.136,'2701',cream,'Sans',630,4)
  q.box(.733,.958,.25,.304,.397,.139,0xbe4330,M.METAL)
  q.front(.732,.984,.326,.237,.044,cream,M.METAL)
 }
 for(const x of [-140.481,-133.174]){
  const z=331.301
  if(g){g.post(f,x,z,.53);continue}
  f.pole(x,z,.164,1.42,.098,0x644839,M.BARK,.068,8,false)
  bush(f,x,.306,z,.712,.744,0x536731,R,l)
  bush(f,x,1.133,z,.714,.764,0x49662c,R,l)
 }
 // Narrow yellow posts outside the gated entry on the garden side.
 for(const z of [317.612,319.488]){
  if(g){g.post(f,-125.462,z,.108);continue}
  f.pole(-125.462,z,.128,1.029,.096,0xe4a924,M.METAL,.093,9)
  f.pole(-125.462,z,1.001,.043,.098,cream,M.METAL,.097,9,false)
 }
 if(g)return
 // The cream-coloured expansion joints run between the curb faces.
 for(const [x,z,X,Z]of [
  [-145.031,314.609,-145.036,330.912],[-128.213,314.588,-128.161,330.741],
  [-139.916,321.089,-139.911,329.877],[-133.721,320.997,-133.729,329.842],
  [-148.202,320.878,-140.118,320.897],[-133.666,320.958,-125.825,320.992],
  [-148.278,325.564,-125.826,325.581],[-146.882,329.811,-126.437,329.839]
 ]){
  const q=span(f,x,z,X,Z)
  q.flat(0,Math.abs(X-x)<1?.159:.161,0,q.len,.096,0xd0bca7,M.CONCRETE)
 }
 for(let [x,z,X,Z]of [[-148.194,315.139,-148.431,326.805],[-125.779,315.403,-125.741,326.335],
  [-147.026,329.813,-141.958,329.79],[-131.428,329.749,-126.913,329.767]]){
  const q=span(f,x,z,X,Z)
  q.box(0,.187,0,q.len,.127,.104,red,M.CONCRETE,31)
 }
 for(let j=0;j<18;j++){
  const x=-141.18+j*.465,h=R.b(.39,.582),c=j%4?0xd42f52:0xf27b7a
  bush(f,x,.23,317.439,.38,h,0x475e2a,R,l,c)
  const rose=rng(534+j*83)
  if(l)for(let k=0;k<(l===2?7:3);k++){
   const u=x+rose.b(-.21,.21),v=317.427+rose.b(-.262,.15),y=h+rose.b(.12,.24),r=rose.b(.025,.053)
   f.ball(u,y,v,r,tint(c,rose.b(.98,1.39)),M.MATTE,r*.771,r,5)
  }
 }
 for(let j=0;j<11;j++)bush(f,-140.192+j*.672,.235,320.169,.61,.62,0x486129,R,l)
}
export function ivyGrounds(f,l,g){
 const R=rng(66078)
 park(f,l,g,R)
 courtyard(f,l,g,R)
 for(const p of beds){
  if(g){g.poly(ring(f,p),.014);continue}
  const x=p[0],z=p[1],X=p[2],Z=p[5],along=X-x>z-Z
  const n=Math.ceil(Math.max(X-x,z-Z)/.93)
  const cut=p===beds[3]||p===beds[4]
  if(cut){
   const d=X-x
   f.box((X+x)/2,.473,Z+.244,d-.211,.568,.484,0x415823,M.MOSS,31)
   for(let j=0;j<Math.ceil(d/.497);j++)
    bush(f,x+.269+j*.49,.157,Z+.199,.407,.794,0x536d2d,R,l)
  }
  for(let i=0;i<n;i++){
   const u=along?x+(i+.5)*(X-x)/n:(x+X)*.5,v=along?(z+Z)/2:Z+(i+.5)*(z-Z)/n
   bush(f,u,.172,v,R.b(.51,.73),R.b(.64,1.11),R.pick([0x375328,0x516a37,0x596733]),R,l,i%6?0:0xdc6073)
   if(l&&i%3===1)flax(f.sub(u,v,0,.17),l,R,along?0:.779,along?-.644:0,.649,false)
  }
 }
}
