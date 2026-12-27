// Two banks of relocatable classrooms. Their standing seam roofs share
// a shallow pitch and the numbers follow the summer 2024 site plan.
import {pi,abs,tint,M,round,max,min,cos,sin} from './palette.js'
import {campus,schoolPoint,onCampus} from './schoolFrame.js'
import {sign} from './atlas.js'
const chalk=0xf2eee1,stile=0xd4c5af,clay=0xb99f81,hand=0x998267,walnut=0x604b38
const layout=[
 // u,v of the door side, width, length, orientation, module number
 [34.26,-74.213,7.246,12.166,0,1],[42.302,-74.24,7.408,12.166,0,3],
 [50.389,-74.352,7.416,12.18,0,5],[58.309,-74.499,7.431,12.238,0,7],
 [34.261,-101.304,7.246,12.355,pi,2],[44.722,-101.524,10.741,12.334,pi,4],
 [56.94,-101.67,10.778,12.385,pi,6],
 [70.365,-105.028,7.313,12.508,pi,8],[78.167,-105.176,7.365,12.497,pi,10],[86.251,-105.346,7.298,12.656,pi,12],
 [71.976,-79.712,10.98,11.091,0,9],[83.977,-79.829,10.887,11.075,0,11]
]
const tilt=-.012
export const portables=new Map(layout.map(([x,z,w,h,a,no],i)=>[65381+i,[x,z,w,h,a+tilt,no]]))
const threshold=.503
let delta=(k,w)=>k%3===0&&w>8?-1:1
const stairs=(q,w,k)=>q.sub(delta(k,w)*1.845,1.611,delta(k,w)>0?pi:0)
export function portableGrade(x,z){
 if(x< -404||x> -335||z<986||z>1081)return null
 for(let [u,v,w,d,a,k] of portables.values()){
  let [X,Z]=schoolPoint(u,v)
  if(abs(x-X)>6.079||abs(z-Z)>6.079)continue
  let f=stairs(campus(null).sub(u,v,a),w,k)
  let i=f.u*(x-f.x)+f.v*(z-f.z),j=f.u*(z-f.z)-f.v*(x-f.x)
  if(abs(j)>.637||i<-.763||i>5.073)continue
  return threshold-max(0,i-.782)*.364/4.291
 }
 return null
}
function slope(q,w,k,l,g){
 let a=stairs(q,w,k),side=delta(k,w)
 if(g){
  for(let [x,X,t] of [[-.732,5.076,-side],[.786,5.052,side]]){
   let A=a.p(x,0,t*.604),B=a.p(X,0,t*.604)
   g.wall(A[0],A[2],B[0],B[2],.029)
  }
  g.rect(a,-.745,0,.041,1.246,.025)
  return
 }
 a.box(0,.449,0,1.554,.105,1.227,hand,M.METAL)
 a.flat(0,.503,0,1.511,1.188,0xa69881,M.CONCRETE)
 a.beam([.776,.447,0],[5.093,.087,0],.102,1.238,0xa59b89,M.METAL)
 a.box(0,.397,.813*side,1.447,.205,.411,hand,M.METAL)
 if(!l)return
 for(let s of [-1,1]){
  let z=.604*s
  for(let [x,y,X,Y] of [[.779,.499,5.073,.139],[-.761,.499,.784,.499]]){
   if(x<0&&s===side)continue
   for(let b of [.026,.609,.883])a.beam([x,y+b,z],[X,Y+b,z],.037,.034,hand,M.METAL)
  }
  for(let j=0;j<=3;j++){
   let x=.772+j*1.417,y=.503-j*.12
   a.box(x,y+.415,z,.041,.936,.041,hand,M.METAL)
   if(j<3)a.box(x,y*.48,z,.057,y,.057,walnut,M.METAL)
  }
  a.box(-.72,.7,z,.055,1.341,.045,hand,M.METAL)
 }
 for(let y of [1.106,1.382])a.box(-.732,y,0,.033,.034,1.231,hand,M.METAL)
}
function glass(q,x,l,big){
 let w=big?2.664:2.341
 q.box(x,1.973,.051,w+.146,1.451,.111,stile,M.METAL)
 q.front(x,1.977,.112,w,1.344,0x342c25,M.METAL)
 q.front(x,1.977,.119,w-.084,1.255,0x454a4d,M.GLASS)
 if(l){
  for(let s of [-1,1])q.box(x+w*s*.313,1.97,.132,.044,1.266,.036,0x43403d,M.METAL)
  q.box(x,1.232,.102,w+.109,.054,.195,stile,M.METAL)
  if(l===2)q.front(x,2.609,.143,w-.106,.062,0x9e8977,M.FABRIC)
 }
}
export function classroom(id,b,l,g=null){
 const [x,z,w,d,a,k]=portables.get(id)
 const q=campus(b).sub(x,z,a)
 const s=delta(k,w),front=1.85*s
 slope(q,w,k,l,g)
 if(g){
  g.rect(q,0,-d/2,w,d,.047)
  g.rect(q,front,.505,1.462,.99,.049)
  return
 }
 const h=3.381,skin=tint(0xa59689,1+.037*Math.sin(k*7.2))
 q.box(0,1.935,-d/2,w,2.988,d,skin,M.STUCCO)
 q.box(0,.306,-d/2,w+.049,.397,d+.063,tint(skin,.843),M.METAL)
 q.box(0,h+.071,-d/2+.799,w+.482,.152,d+2.058,stile,M.METAL)
 for(let t of [-1,1]){
  let v=q.sub(t*w*.25,-d*.5+.795)
  v.beam([-t*w*.25,3.699,0],[t*(w*.25+.236),3.529,0],.076,d+2.065,0xacae9f,M.METAL)
  q.box(0,3.395,t>0?1.804:-d-.24,w+.432,.171,.068,0xb8afa1,M.METAL)
  q.box(t*(w/2+.187),3.46,-d/2+.768,.131,.199,d+2.138,0xc9bea9,M.METAL)
  q.pole(t*(w/2+.05),.044,.275,2.904,.046,0xb9ab9c,M.METAL)
  q.pipe([t*(w/2+.05),3.189,.044],[t*(w/2+.18),3.351,.456],.05,0xb9ab9c,17)
  if(!l)continue
  let p=q.sub(w/2*t,-d/2,-t*pi/2)
  if(l>1)for(let j=-d/2+.1;j<d/2;j+=.183)p.box(j,1.93,.008,.012,2.916,.017,tint(skin,.823),M.METAL)
 }
 if(l){
  for(let i=0;i<=w/.316;i++){
   let u=-w*.5+i*.316
   q.box(u,3.753-abs(u)*.34/w,.791-d*.5,.034,.074,d+2.071,0xc3c2b5,M.METAL)
  }
  for(let t of [0,pi]){
   let p=q.sub(0,t===0?0:-d,t)
   for(let j=-w/2+.091;j<w/2;j+=.181)p.box(j,1.925,.005,.016,2.908,.016,tint(skin,.735),M.METAL,31)
   for(let x of [-w*.45,0,w*.45])p.box(x,1.948,.021,.034,2.968,.034,tint(skin,.921),M.PLANK)
  }
  for(let j of [-1,1])q.box(1.67*j,3.367,.997,.451,.054,.214,0xdad1c1,M.METAL)
 }
 glass(q,-s*w*.219,l,w>9)
 glass(q.sub(0,-d,pi),-s*w*.219,l,false)
 let t=q.sub(front,.067)
 t.box(0,1.633,.017,1.183,2.324,.136,walnut,M.METAL)
 t.box(0,1.616,.084,1.054,2.219,.069,0xcbbba2,M.METAL)
 t.box(-s*.839,1.962,.076,.509,.242,.059,0x443d34,M.METAL)
 sign(t,-s*.839,1.963,.108,.445,.182,'P'+k,chalk,'Sans',770,2)
 if(l){
  t.box(-s*.405,1.392,.178,.073,.167,.078,hand,M.CHROME)
  t.box(-s*.326,1.394,.221,.179,.041,.05,0xbab7a4,M.CHROME)
  t.box(-s*.849,1.572,.081,.256,.338,.081,0x918775,M.METAL)
  t.box(0,2.919,.102,.204,.332,.211,0x474137,M.METAL)
  t.box(0,2.931,.142,.171,.287,.152,0xf3d89b,20)
 }
}

