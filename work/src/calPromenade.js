// Recent car-free entrances between El Camino and Birch. Coordinates run
// along the centre of the avenue. See references/calPromenade.md.
import {pi,rng,M,tint} from './palette.js'
import {pic} from './atlas.js'
import {ash} from './calAshPlan.js'
import {westIsland,islandKerb} from './calMonument.js'
import {span} from './willowApproachCraft.js'
import {bikeMark} from './junctions.js'
import {bush,tuft} from './garden.js'
import {flax} from './calBirchGardens.js'

const blue=0x167dac,mint=0x71c6ac,white=0xe9e6db,steel=0x979a96
const half=pi/2
// u, v, large tub, profile. The five pairs on the El Camino return
// are squared and have a small outward taper. The others are round.
export const tubs=[
 [-179.04,-9.479,0,1],[-177.46,-9.235,1,1],
 [-178.95,-1.627,0,1],[-177.23,-1.678,1,1],
 [-178.97,3.081,0,1],[-177.41,3.371,1,1],
 [-174.93,5.637,0,1],[-176.18,5.798,1,1],
 [-179.01,8.348,0,1],[-177.38,8.063,1,1],
 [-5.23,13.601,1],[-3.477,13.761,1],[-4.957,15.526,0],[-3.57,15.841,0],
 [4.11,13.713,1],[5.805,13.608,1],[4.085,15.839,0],[5.489,15.493,0],
 [105.865,-9.128,1],[105.572,-7.005,1],[107.394,-9.278,0],[107.19,-7.71,0],
 [107.04,-6.219,0],[105.879,-1.506,0],[107.387,-1.525,0],
 [105.989,5.986,1],[105.91,8.214,1],[107.413,5.972,0],[107.411,8.191,0]
]
export const posts=[
 [-176.653,-7.168],[-176.653,-5.379],[-176.653,-3.586],
 [-.537,15.89],[1.139,15.89],
 [105.839,-4.932],[105.839,-2.743,1],[105.839,-.286,1],[105.839,1.959]
]
const stops=[[-3.899,18.684],[4.64,18.684]]
function tapered(f,w,h,c,l){
 const a=w*.5,d=w*.418
 for(let i=0;i<4;i++){
  const q=f.sub(0,0,i*half)
  const p=(x,y,z)=>q.p(x,y,z)
  const lip=a-.057
  const face=tint(c,i===3?.971:1)
  q.b.quad(p(-d,.018,d),p(d,.018,d),p(a,h,a),p(-a,h,a),face,M.PLA)
  q.b.quad(p(-a,h,a),p(a,h,a),p(lip,h,lip),p(-lip,h,lip),tint(c,1.089),M.PLA)
  if(l)q.b.quad(p(-lip,h,lip),p(lip,h,lip),p(lip,h-.09,lip),p(-lip,h-.09,lip),tint(c,.644),M.PLA)
 }
 f.flat(0,h-.079,0,w-.096,w-.096,0x4d392d,M.SOIL)
 f.box(0,.016,0,d*1.973,.027,d*1.973,0x383632,M.PLA,15)
}
function round(f,w,h,c,l){
 const n=l===2?24:l?16:10
 f.pole(0,0,.015,h-.063,w*.427,c,M.PLA,w*.5,n,false)
 f.pole(0,0,h-.048,.048,w*.5,tint(c,1.041),M.PLA,w*.495,n,'end')
 f.pole(0,0,h,.012,w*.455,0x4e3a2c,M.SOIL,w*.455,n,'end')
}
function garden(f,l,g,center){
 for(let [i,[u,v,big,square]]of tubs.entries()){
  if(Math.abs(u-center)>14)continue
  const w=square?(big?1.829:.762):(big?1.524:1.016)
  const h=square?(big?.914:.762):(big?1.016:.508)
  if(g){
   if(square)g.rect(f,u,v,w*.965,w*.965,.012)
   else g.post(f,u,v,w*.493)
   continue
  }
  const q=f.sub(u,v,0,.012),colour=tint(big?mint:blue,.94+(i%4)*.038)
  if(square)tapered(q,w,h,colour,l)
  else round(q,w,h,colour,l)
  const r=rng(i*33277+457),base=q.sub(0,0,0,h+(square?-.077:.015))
  const bright=i%3===1||i%5===2
  const count=big?5:2
  for(let k=0;k<count;k++){
   const x=big&&k!==4?(k%2-.5)*w*.406:r.b(-.094,.086)
   const z=big&&k!==4?(k>1?.5:-.5)*w*.397:r.b(-.114,.108)
   const c=r.pick([0x5f773f,0x345735,0x51643b,0x78923b,0x425c2d])
   bush(base,x,.015,z,(big?.28:.34)*w,r.b(.284,.561),c,r,l,
        bright&&k%2===0?0xf4cd46:0)
  }
  if(i%4===3)flax(base,l,r,.079,-.061,big?.87:.62,false)
  else if(l)tuft(base,.114,0,.132,.32,big?.655:.374,0x6c773a,r)
  if(l===2&&square){
   // White reflective band on the face towards the intersection.
   const t=q.sub(0,0,half),slope=w*.082/(h-.018),pt=(x,y)=>t.p(x,y,w*.5+.006+(y-h)*slope)
   t.b.quad(pt(-w*.417,h-.143),pt(w*.417,h-.143),pt(w*.417,h-.082),pt(-w*.417,h-.082),
            0xe1e1d2,M.WHITELINE)
  }
 }
}
function fittings(f,l,g,center){
 for(let [u,v,pin]of posts){
  if(Math.abs(u-center)>14)continue
  if(g){g.post(f,u,v,.076);continue}
  const q=f.sub(u,v),h=pin?.899:.761,n=l?12:7
  q.pole(0,0,.022,.028,.165,0x676764,M.METAL,.151,n)
  q.pole(0,0,.048,h,.073,steel,M.CHROME,.073,n,false)
  q.pole(0,0,h+.047,.031,.074,0x898d8e,M.METAL,.052,n,'end')
  if(l){
   q.pole(0,0,h-.087,.062,.0746,0xe6bd53,M.WHITELINE,.0746,n,false)
   q.pole(0,0,h+.016,.024,.075,0x363934,M.MATTE,.075,n,false)
   for(const a of [0,half,pi,-half])q.sub(0,0,a).pole(0,.115,.05,.011,.013,steel,M.CHROME)
  }
 }
 if(center!==0)return
 for(const [u,v] of stops){
  if(g){g.rect(f,u,v,1.525,.152,.022);continue}
  const q=f.sub(u,v)
  q.box(0,.056,0,1.524,.106,.169,0x46453e,M.MATTE,31)
  q.box(0,.126,0,1.425,.037,.122,0x43433d,M.MATTE,31)
  if(l)for(const x of [-.529,0,.529]){
   q.box(x,.086,0,.247,.065,.174,0xe7b548,M.PLA,3)
   q.flat(x,.147,0,.227,.107,0xe9b856,M.PLA)
  }
 }
}
function stripe(f,x,z,X,Z,w,c=white,y=.0175){
 const p=span(f,x,z,X,Z)
 p.flat(0,y,0,p.len,w,c,M.WHITELINE)
}
function brick(f,x,z,w,d,c=0xaa7168){
 const a=f.sub(x,z)
 a.flat(0,.0115,0,w,d,c,M.BRICKWALK)
}
function crossing(q,d,w=3.09){
 brick(q,0,0,w,d,0x967568)
 for(let a of [-1,1]){
  q.flat(a*(w*.5-.102),.0158,0,.204,d,white,M.WHITELINE)
  q.flat(a*(w*.5-.302),.014,0,.193,d,0xab7b69,M.BRICKWALK)
 }
}
function bike(q,l,x,z,dir,len,width){
 const f=q.sub(x,z,dir)
 f.flat(0,.019,0,len,width,0x4e985f,M.WHITELINE)
 for(let d of [-1,1])f.flat(0,.021,width*.5*d,len,.092,white,M.WHITELINE)
 bikeMark(f.sub(-.82,0,half),l)
}
function gateway(f,l){
 // Along El Camino the painted cycle strip lies entirely north of
 // the remaining central bed. The cycle junction carries the zebra.
 brick(f,-175.998,.012,7.62,20.51)
 bike(f,l,-175.811,-6.243,pi,7.304,1.524)
 bike(f,l,-175.811,-4.516,0,7.304,1.524)
 stripe(f,-172.126,-10.114,-172.126,8.605,.146)
}
function fineArts(f){
 crossing(f.sub(-54.075,-3.102),13.601,3.275)
}
function ashEntry(f){
 crossing(f.sub(.301,10.72,half),12.62,2.871)
 brick(f,.308,15.212,12.874,6.096)
 stripe(f,-6.108,18.186,6.11,18.186,.305)
 // Two older crosswalks across California bracket the faded mural.
 crossing(f.sub(-7.647,1.459),13.104,2.682)
 crossing(f.sub(7.744,1.811),13.828,2.73)
}
function birch(f,l){
 // Perimeter of Birch. Stop bars sit outside the brick.
 crossing(f.sub(113.401,-12.07,half),13.222,3.02)
 crossing(f.sub(113.564,11.02,half),13.457,2.742)
 crossing(f.sub(106.762,-.42),19.994,3.168)
 crossing(f.sub(120.198,-.446),19.929,3.175)
 stripe(f,106.783,-14.242,113.245,-14.242,.305)
 stripe(f,114.305,13.175,120.21,13.175,.305)
 brick(f,102.424,-.267,5.486,20.212)
 bike(f,l,103.518,-3.849,pi,7.925,1.677)
 bike(f,l,103.518,.818,0,7.925,1.677)
}
const entrances=[[-176.4,0,gateway,12],[-54.075,-3.1,fineArts,8.7],
 [0,5.67,ashEntry,17.9],[110.99,0,birch,20.2]]
function entrance(b,[u,v,paint],l){
 const f=ash(b)
 paint(f,l)
 garden(f,l,null,u)
 fittings(f,l,null,u)
}
export function promenade(w,insert){
 const f=ash(null),g=w.nav
 islandKerb(g,f)
 const p=f.sub(-163,1)
 insert(p.x,p.z,westIsland,null,19)
 for(const row of entrances){
  const [u,v,,r]=row,q=f.sub(u,v)
  garden(f,0,g,u)
  fittings(f,0,g,u)
  insert(q.x,q.z,entrance,row,r)
 }
}
