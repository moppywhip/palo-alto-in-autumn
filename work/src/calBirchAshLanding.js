// The two split stairs at 408 Grant. The long landing turns under the
// canopy at the southeast corner. Twelve risers reach the same terrace
// from either street. Coordinates describe each run at its upper end.
import {M,pi,sin,cos,rng,tint} from './palette.js'
import {inside,bounds} from './mesh.js'
import {ring,span,facet,skirt} from './willowApproachCraft.js'
import {guard} from './calBirchJoinery.js'
import {cal,local} from './calBirchPlan.js'
import {bush} from './garden.js'

export const lobby=2.016,apron=.145,wall=0xc8a06d,wash=0xe1c291,bronze=0x42362c
const deck=[-19.655,186.871,-14.658,186.871,-14.658,180.253,-11.537,180.253,-11.537,188.88,-19.655,188.88]
const flights=[[-11.537,182.608,-pi/2,4.71,3.839],[-17.198,188.88,0,4.914,3.624]]
const count=12,rise=(lobby-apron)/count
const skirtEdge=[-59.052,165.081,-6.977,165.081,-7.031,188.907,-7.086,193.673,-59.052,193.594]
const wSkirt=ring(cal(null),skirtEdge)
export const extent=bounds(wSkirt)
export function grade(x,z){
 if(!inside(x,z,wSkirt))return null
 const [u,v]=local(x,z)
 if(inside(u,v,deck))return lobby
 for(let [X,Z,a,w,d]of flights){
  const s=cos(a)*(v-Z)-sin(a)*(u-X)
  if(s>-.001&&s<d&&Math.abs(cos(a)*(u-X)+sin(a)*(v-Z))<=w/2)return lobby-Math.max(0,Math.floor(count*s/d))*rise
 }
 return apron
}
// The cast-in-place sides taper continuously even though the steps
// finish horizontally, leaving a narrow tan cap visible at the top.
function side(q,g,x,d,width,top,bottom,col,solid){
 if(g)return guard(g,q,x,0,x,d,width/2)
 const a=x-width/2,A=x+width/2,B=.119
 const p=(u,y,z)=>q.p(u,y,z)
 q.b.quad(p(a,top,0),p(a,bottom,d),p(A,bottom,d),p(A,top,0),tint(col,1.126),M.STUCCO)
 q.b.quad(p(a,B,d),p(A,B,d),p(A,bottom,d),p(a,bottom,d),col,M.STUCCO)
 q.b.quad(p(A,B,0),p(a,B,0),p(a,top,0),p(A,top,0),col,M.STUCCO)
 for(let u of [a,A]){
  const pts=[p(u,B,d),p(u,B,0),p(u,top,0),p(u,bottom,d)]
  if(u===a)pts.reverse()
  q.b.quad(...pts,col,M.STUCCO)
 }
 if(solid)for(let s of [-1,1]){
  const X=x+s*(width*.5+.033)
  q.beam([X,top-.035,.011],[X,bottom-.035,d-.017],.071,.089,0xd7b687,M.STUCCO)
 }
}
function stairs(f,g,l,[x,z,a,w,d],k){
 const q=f.sub(x,z,a),r=rng(408+k)
 for(let s of [-1,1]){
  side(q,g,s*(w/2-.094),d+.029,.209,lobby+1.096,apron+1.092,k?0xc6a173:wall,true)
  side(q,g,s*.415,d-.073,.09,lobby+.164,apron+.211,0xa58261,false)
 }
 if(g)return g.rect(q,0,d*.493,.739,d-.044)
 const stairWidth=w/2-.64,tread=d/count
 for(let i=0;i<count;i++){
  const y=lobby-i*rise,v=(i+.5)*tread
  for(let sign of [-1,1]){
   const x=sign*(stairWidth*.5+.452)
   q.box(x,(y+.108)*.5,v,stairWidth,y-.108,tread,0xa58e78,M.AGGREGATE,17)
   if(l){
    q.box(x,y-.014,v+tread*.5+.012,stairWidth-.01,.034,.038,0xcab395,M.STONE,17)
    q.flat(x,y+.003,v+.058,stairWidth-.046,.024,0x756654,M.STONE)
   }
  }
 }
 const top=lobby+.11,bot=apron+.139,d1=d-.087
 facet(q,[-.373,0,.373,0,.373,d1,-.373,d1],(u,v)=>top-(top-bot)*v/d1,0x5e4231,M.SOIL)
 q.front(0,.185,d1,.747,.193,0x90795c,M.STONE)
 for(let i=0;i<10;i++){
  const z=(i+.42)*d1/10
  bush(q,r.b(-.113,.113),top-(top-bot)*z/d1-.044,z,.296,r.b(.126,.245),r.pick([0x53632f,0x546941,0x79853e]),r,l,0)
 }
 const o=q.sub(-w/2+.324,.02)
 o.pipe([0,lobby+.734,0],[0,apron+.74,d-.064],.027,bronze,M.METAL,.027,8)
 for(let z of [.071,d/2,d-.106]){
  const y=lobby+.742-(lobby-apron)*z/d
  o.pipe([-.163,y,z],[0,y,z],.019,bronze,M.METAL,.018,6)
 }
}
const guards=[[-14.647,180.321,-11.642,180.321],[-11.614,184.899,-11.614,188.829],
 [-11.751,188.813,-14.816,188.813],[-19.556,188.865,-19.556,186.856]]
function rail(f,g,[x,z,X,Z]){
 if(g)return guard(g,f,x,z,X,Z,.096)
 const q=span(f,x,z,X,Z)
 q.box(0,1.602,0,q.len,2.985,.188,wall,M.STUCCO,15)
 q.box(0,3.099,.001,q.len+.027,.086,.223,0xdaba88,M.STUCCO,31)
}
function sconce(f,g,l,x,z){
 if(g)return g.post(f,x,z,.081)
 const q=f.sub(x,z),y=1.903
 q.pole(0,0,.096,y,.039,bronze,M.METAL,.032,7)
 q.pole(0,0,.137,.204,.081,bronze,M.METAL,.066,8)
 q.pole(0,0,1.96,.122,.032,bronze,M.METAL,.128,6)
 q.pole(0,0,2.066,.226,.111,0xffe1ad,M.GLOW,.141,6)
 q.pole(0,0,2.283,.117,.174,bronze,M.METAL,.037,6)
 if(l)for(let i=0;i<6;i++){
  const a=i*pi/3
  q.beam([cos(a)*.111,2.06,sin(a)*.111],[cos(a)*.143,2.299,sin(a)*.143],.015,.014,bronze,M.METAL)
 }
 q.pole(0,0,2.375,.107,.031,bronze,M.METAL,.012,6)
}
export function landings(f,l,g){
 if(!g){
  f.b.poly([wSkirt],apron,0xbdab95,M.CONCRETE)
  skirt(f,skirtEdge,()=>apron,.118,0x9b927f,M.CONCRETE)
  f.b.poly([ring(f,deck)],lobby,0xd3b491,M.AGGREGATE)
 }
 for(let [i,r]of flights.entries())stairs(f,g,l,r,i)
 for(const r of guards)rail(f,g,r)
 for(let [x,z]of [[-8.292,179.822],[-8.167,185.487],[-20.032,191.885],[-14.442,192.058]])sconce(f,g,l,x,z)
 // Short, free-standing canopy support on the corner landing.
 if(g)return g.post(f,-12.184,185.716,.256)
 f.pole(-12.184,185.716,lobby-.018,2.796,.269,0xe3d3b4,M.STUCCO,.263,l?16:8)
 for(let y of [lobby+.021,4.704])f.pole(-12.184,185.716,y,.088,.291,0xf1debd,M.STONE,.287,12)
}
