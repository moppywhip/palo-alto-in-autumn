import {M,pi,ceil,cos,sin,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {rail,wall,span,boards,slab,vents,black,brass,milk,chrome,glow,canopy} from './shopfront.js'
import {address,casement} from './lease.js'
import {aa,extent,line,edge,fold,shoulder,back,fore,rise,wing,ridge,corner,wCrew,wVar,wSkim,wBay,wLeaf,wDenim} from './aaPlan.js'
import {glass} from '../display.js'
import {rackway,box} from './retail.js'
import {leafPot} from './salon.js'

const bone=0xe8dfcc,plaster=0xe3dece,lintel=0xa99c8b,iron=0x353738
const brick=0xbb9e79,rose=0xc08a63,jamb=0x4b4b46,sage=0x665547
const slate=0x465052,cream=0xf3eadd
export const high=6.528
function coping(q,A,B,H,c=plaster){
 wall(q,A,B,high,H-high,c,M.STUCCO,.263,.014)
 rail(q,A-.022,B+.022,H,.347,.081,lintel,-.039)
 rail(q,A-.044,B+.034,H+.044,.363,.042,tint(c,.967),-.051)
 rail(q,A,B,high,.257,.042,tint(c,.771),-.104)
}
function roof(b,k,l){
 const q=aa(b),north=q.sub(corner,fore,pi),west=q.sub(0,0,pi/2),east=q.sub(edge,back,-pi/2)
 coping(q.sub(wCrew,0,pi),0,wCrew,8.931)
 coping(q.sub(wCrew,fore,-pi/2),0,fore,8.922)
 coping(north,0,corner-wSkim,ridge,0xc9b9a5)
 coping(north,corner-wSkim,corner-wVar,ridge,0xe2d7c6)
 coping(north,corner-wVar,corner-wCrew,ridge,0xd8d3c3)
 coping(west,0,1.261,8.929)
 coping(west,1.261,fold,ridge)
 coping(q.sub(0,fold),0,wing,ridge)
 coping(q.sub(wing,fold,pi/2),0,rise-fold,ridge)
 coping(q.sub(0,rise),wing,wLeaf,ridge)
 coping(q.sub(wLeaf,rise,-pi/2),0,rise-back,ridge)
 coping(q.sub(0,back),wLeaf,edge,ridge)
 coping(east,0,back-shoulder,ridge)
 coping(q.sub(corner,shoulder,-pi/2),0,shoulder-fore,ridge,0xc9b9a5)
 coping(q.sub(edge,shoulder,pi),0,edge-corner,ridge)
 slab(q,extent,6.701,.268,0xaaa195,M.AGGREGATE,plaster,plaster)
 if(!l)return
 for(let [x,z]of [[9.717,23.418],[9.617,29.144],[19.441,21.994],[21.652,25.659],[32.173,20.734],[40.483,20.561],[8.623,30.169],[32.755,32.026],[36.714,31.711],[41.321,32.019]]){
  vents(q.sub(x,z,0,6.971),0,0,1.891,2.363,l)
 }
}
function split(q,l,u,v,h,c,m=M.STUCCO){
 wall(q,u,v,0,h,c,m,.192,.032)
 if(!l)return
 const n=Math.max(1,Math.round((v-u)/2.677))
 for(let j=1;j<n;j++)q.box(u+(v-u)*j/n,h*.5,.043,.027,h,.013,tint(c,.717),M.INSET,1)
 rail(q,u,v,.119,.064,.231,tint(c,.719),.038,M.STONE)
 rail(q,u,v,h*.631,.018,.031,tint(c,.771),.037,M.INSET)
}
function exit(q,x,l,c){
 wall(q,x-.667,x+.667,0,2.566,jamb,M.METAL,.12,.101)
 wall(q,x-.589,x+.589,.058,2.431,c,M.METAL,.12,.129)
 if(!l)return
 q.box(x-.377,.946,.231,.227,.04,.145,chrome,M.CHROME)
 q.box(x,2.822,.2,.162,.161,.201,iron,M.METAL)
 q.box(x,2.762,.237,.129,.11,.187,glow,M.GLOW)
}
function eastEnd(b,k,l){
 const q=aa(b).sub(edge,back,-pi*.5)
 // Long eastern side, backing on to Portico Way and the BB service
 // stair. Sign bands and service doors sit below the change in parapet.
 const end=back-shoulder
 split(q,l,0,3.285,high,plaster)
 split(q,l,3.285,7.342,high,sage,M.BRICK)
 split(q,l,7.342,20.519,high,plaster)
 split(q,l,20.519,29.535,high,0xc6bba5)
 split(q,l,29.535,41.185,high,0xb09a7c,M.BRICK)
 split(q,l,41.185,end,high,0xb8a894,M.METAL)
 const ret=aa(b).sub(edge,shoulder,pi)
 split(ret,l,0,edge-corner,high,0xcfbaa4)
 if(!l)return
 for(let x of [12.317,24.183,25.526,35.137,43.177])exit(q,x,l,x<29?0xcbbca1:0x8e806b)
 for(let x of [3.416,7.222,16.487,20.544,29.642,32.572,40.958]){
  q.box(x,3.418,.133,.112,6.244,.125,tint(jamb,1.244),M.METAL)
  q.box(x,.197,.161,.186,.394,.173,0x605b51,M.METAL)
  for(let h of [1.413,3.477,5.927])q.box(x,h,.126,.162,.039,.162,0x4b4c44,M.METAL)
 }
 for(let x of [9.747,10.631,28.376,32.027]){
  q.box(x,2.022,.202,.694,1.171,.337,jamb,M.METAL)
  for(let i=0;i<9;i++)q.box(x,1.54+i*.117,.397,.637,.047,.071,slate,M.METAL)
 }
 for(let i=0;i<3;i++){
  let x=21.471+i*.675
  q.box(x,1.147,.154,.538,.789,.299,0x71756a,M.METAL)
  q.box(x,.812,.17,.268,.594,.281,0x67685d,M.METAL)
  if(l===2){
   q.front(x,1.161,.309,.276,.073,0xb8a659,M.MATTE)
   q.disk(x,1.324,.313,.071,.071,0xddded7,M.GLAZE,9)
  }
 }
}
function westEnd(b,k,l){
 const q=aa(b).sub(0,0,pi/2),ret=aa(b).sub(0,fold)
 // The boutique has deep, three-sided display windows on the exposed
 // corner. Display walls just behind the glazing keep a view into the store.
 let h=4.286
 for(let [x,X,n]of [[0,9.671,6],[13.434,18.888,3]]){
  casement(q,l,x,X,.277,h,n,iron,-.16,.14,3.268,.455,.071)
  wall(q,x,X,0,.271,0xb2a494,M.LIMESTONE,.304,.012)
  wall(q,x,X,h,high-h,plaster,M.STUCCO,.283,.021)
  if(l)rail(q,x,X,h+.021,.264,.091,jamb,.048)
 }
 split(q,l,9.671,13.434,high,plaster)
 split(q,l,18.888,31.608,high,plaster)
 split(q,l,31.608,fold,high,brick,M.BRICK)
 split(ret,l,0,wing,high,brick,M.BRICK)
 if(!l)return
 for(let x of [22.139,29.837])exit(q,x,l,0xcabfae)
 // Set-back shadow boxes with oak backing, display plinths and directed
 // spots on the least glazed stretch of wall facing the mall's cross aisle.
 for(let [j,x]of [34.834,39.111].entries()){
  let p=q.sub(x,0)
  p.box(0,2.443,.117,3.422,4.047,.224,iron,M.METAL)
  p.box(0,2.443,.256,3.294,3.938,.144,0xb89869,M.MAPLE)
  p.box(0,.601,.449,3.242,.231,.491,0x534031,M.MAPLE)
  for(let s of [-1,1])p.box(s*1.668,2.424,.382,.087,4.066,.612,jamb,M.METAL)
  rail(p,-1.719,1.719,4.441,.633,.124,jamb,.389)
  for(let s of [-1,0,1]){
   p.pole(s*1.013,.506,4.294,.119,.064,glow,M.GLOW)
   leafPot(p.sub(s*1.012,.483,0,.718),l,s?.634:.834,0xf3dfbd)
  }
  glass(p,0,3.341,.722,4.421,.697,.511)
 }
}
export function aaShell(plan){
 const q=aa(null)
 plan.envelope(extent.map(p=>line(...p)),'#d5be9f')
 plan.add(...line(23,30),39.841,roof)
 plan.add(...line(edge,34.295),26.484,eastEnd)
 plan.add(...line(0,20.773),23.621,westEnd)
 box(plan,q,0,fold*.5,.237,fold)
 box(plan,q,wing*.5,fold,wing,.183)
 box(plan,q,edge,(back+shoulder)*.5,.219,back-shoulder)
 box(plan,q,(corner+edge)*.5,shoulder,edge-corner,.143)
 box(plan,q,wCrew,fore*.5,.186,fore)
 box(plan,q,wLeaf,(back+rise)*.5,.16,rise-back)
 for(let z of [34.834,39.111])box(plan,q,-.341,z,.697,3.417)
}
