// A frontage frame for the east side of Middlefield. U increases toward
// Woodland Avenue. V is positive toward the road, with the drip edge at 0.
// The rounded roof starts behind the low, hipped storefront canopy.
import {Frame} from './mesh.js'
import {specs,paint} from './motors.js'
import {pi,cos,sin,abs,rng} from './palette.js'

const x=814.065,z=-705.675,a=1.468,u=cos(a),v=sin(a)
export const middlefield=(b,y=0)=>new Frame(b,x,z,a,y)
export function atMarket(X,Z){return [(X-x)*u+(Z-z)*v,(Z-z)*u-(X-x)*v]}
export const threshold=.176,front=-1.115,end=-24.971
export const hall=b=>middlefield(b,threshold)
const f=middlefield(null),door=f.sub(.035,1.586)
export const willowsDoor=[door.x,door.z,a-pi*.5]
export const marketGrid=[door.x-2,door.z-16,256,236,16,128]
export function inWillows(X,Z){
 const [U,V]=atMarket(X,Z)
 return abs(U)<10.349&&V<=front+.019&&V>=end
}
export function marketGrade(X,Z){
 if(X<765||X>869||Z< -776||Z> -654)return null
 const [b,c]=atMarket(X,Z)
 if(b> -10.6&&b<10.6&&c> -25.1&&c< -1.08)return threshold
 if(abs(b)<11.88&&c> -1.2&&c<3.173)return .166
 if((b> -19.716&&b<26.82&&c> -31.49&&c<5.113)||
   (b> -47.3&&b< -18&&c> -38.12&&c< -24.67))return .143
 return null
}
export function marketSite(d){
 if(!d.channel||!d.shrub)return
 const bed=d.shrub
 let k=0
 for(let i=0;i<bed.length;i+=3){
  const X=bed[i]*.125,Z=bed[i+1]*.125
  if(X>785&&X<861&&Z> -761&&Z< -674){
   const [b,c]=atMarket(X,Z)
   if(b> -48.56&&b<26.22&&c> -39.1&&c<6.62)continue
  }
  bed[k++]=bed[i];bed[k++]=bed[i+1];bed[k++]=bed[i+2]
 }
 bed.length=k
}
// Three lengths of shelving and the passage through the middle.
// X, centre depth, width across, length along the room, top, family
export const marketRuns=[]
for(const [i,x] of [-6.842,-3.846,-.85,2.146].entries()){
 for(const j of [0,1]){
  const near=j?14.372:(i===0?5.819:7.669)
  const far=j?21.385:12.384
  marketRuns.push([x,(near+far)*.5,1.062,far-near,j||!i?1.826:1.477,
    [[0,'wine'],[1,'wine'],[2,'beer'],[3,4]][i][j]])
 }
}
export const produceBins=[[4.453,3.017,2.167,1.417],[7.933,3.172,2.664,1.727],[4.452,18.861,1.138,3.942]]
export const breaks=[-8.435,-3.621,3.297,8.517,11.232]
export const shopSign=[13.402,1.973]
export const posts=[[-10.377,.055],[-5.288,.055],[5.367,.055],[10.466,.055]]
export const carts=[[-10.785,1.904,0],[-10.79,1.018,.043]]
export const boots=[[-2.68,4.431,1.056,3.174],[-5.024,3.481,1.155,1.516],[.132,5.584,1.474,1.107]]
export const willowLights=[]
const origin=f.sub(0,front)
export const willows={name:'The Willows Market',x:origin.x,z:origin.z,a,y:threshold,half:10.531,depth:24.084,ceiling:6.152,lights:[]}
for(let i=-2;i<=2;i++)for(let j=0;j<6;j++){
 const b=3.91*i,c=j?-3.028-j*3.791:-2.144
 const y=j===0?3.04:j===1?3.53:4.026
 willowLights.push([b,y,c])
 willows.lights.push([...f.p(b,y-.028,c),4.607,.468,0xffedcf])
}
for(let j=0;j<6;j++)willows.lights.push([...f.p(6.987,2.406,-6.856-1.737*j),2.202,.294,0xffdea8])
export const bays=[],cars=[],r=rng(10098)
function stall(x,z,angle,k,len=5.116,w=2.478,wheel=true){
 const bay=f.sub(x,z,angle),q=bay.sub(r.b(-.073,.063),r.b(-.055,.069),r.b(-.044,.044)+(k<0?pi:0))
 bays.push([x,z,angle,len,w,wheel])
 if(k===null)return
 cars.push([q.x,q.z,q.a,abs(k),r.pick(paint),.146])
}
for(let [j,k] of [10,null,4,1,3,null,8,6,0,2].entries())stall(23.712,.489-j*3.207,-.612,k,5.203,2.52)
for(let [j,k] of [8,null,2,0,null,6,4].entries())stall(15.173,-9.37-j*3.097,-pi+.582,k,5.227,2.513)
for(let [j,k]of [9,null,-1,-7,6].entries())stall(-13.72,-4.068-j*5.826,pi*.5,k,5.764,2.601,false)
for(let [j,k]of [1,2,6,null,4,null,8].entries())stall(-25.195-j*2.836,-28.929,pi*.5,k,5.309,2.796)
for(let [x,k]of [[-8.84,1],[-3.442,0],[7.327,2]])stall(x,4.286,.002,k,5.291,2.021,false)

export function willowsWalls(g){
 for(let [x,z,a,k]of cars){
  const [L,W]=specs[k]
  g.rect(new Frame(null,x,z,a),0,0,L-.125,W-.057,.09)
 }
 const wall=(x,z,w,d)=>g.rect(f,x,z,w,d,.025)
 // Only the public room is open. The deliveries wing closes the rear.
 wall(.078,-27.782,21.04,5.65)
 for(let s of [-1,1]){
  wall(.055+s*10.417,-13.077,.246,23.992)
  wall(.035+s*5.826,front,9.164,.252)
  wall(.035+s*1.2,-1.709,.116,1.203)
 }
 wall(-9.849,-12.947,.908,23.286)
 wall(.016,-24.433,19.566,1.167)
 wall(7.202,-11.207,1.201,10.819)
 wall(9.844,-11.311,1.076,11.551)
 wall(8.123,-19.682,3.81,3.51)
 for(const [x,d,w,h] of marketRuns)wall(x,-d,w,h+.387)
 for(const [x,d,w,h] of [...produceBins,...boots])wall(x,-d,w,h)
 for(let x of breaks){
  g.post(f,x,1.664,.534)
  for(let s of [-1,1])g.post(f,x+s*.894,1.664,.291)
 }
 for(let [x,z]of posts)g.post(f,x,z,.106)
 for(let [x,z,a]of carts)g.rect(f.sub(x,z,a),0,0,1.118,.596,.018)
 for(let x of [-9.704,-2.069,2.11,9.843])g.post(f,x,.476,.367)
 wall(...shopSign,.356,.691)
 for(let i=0;i<4;i++)wall(11.362,-25.426+i*4.396,.965,1.934)
 for(let s of [-1,1])wall(s*4.116,-.555,1.979,.748)
 wall(13.357,-2.948,1.485,6.751)
 for(let x of [-8.618,8.305])g.post(f,x,-31.016,.072)
 for(let x of [-9.991,-5.931,6.036,10.064])g.post(f,x,3.085,.063)
 wall(-18.858,-14.692,1.357,27.358)
 wall(-19.074,3.066,1.376,3.873)
 wall(-31.533,4.362,20.725,.557)
 wall(-29.83,-2.186,16.388,.786)
 wall(-42.958,-2.186,4.126,.786)
 wall(-33.119,-14.17,25.189,21.52)
}
export function customers60(at,patio=at){
 const q=hall(null)
 for(let [x,d,a,p,k,c]of [
  [-3.548,4.284,-.076,2,44,0x385d42],[-1.77,3.855,3.075,1,31],[-5.021,2.173,-.919,3,24],
  [-7.411,3.344,-2.076,3,30],[2.576,4.578,-.572,1,39],[7.812,4.855,-1.253,3,26],
  [-8.538,8.129,3.117,3,37],[-5.361,10.641,.104,1,24],[-2.278,9.407,2.817,3,22],
  [.67,11.01,-.272,1,35],[5.671,9.458,.16,2,27],[5.708,10.283,-.762,1,34],
  [8.973,7.892,3.118,1,45,0x395438],[8.972,9.637,-2.79,2,46,0xf3ecd9],
  [8.962,13.082,-3.061,1,44,0x29513c],[8.964,15.132,-2.818,2,47,0xefe4c7],
  [5.837,14.661,.324,3,21],[.665,16.325,-2.924,3,23],
  [-2.347,16.869,.28,3,25],[-5.42,19.017,3.12,3,28],[-8.614,21.614,-.595,1,38],
  [4.886,22.942,-1.578,3,32],[-.45,22.646,-1.373,1,22],[7.066,17.29,-.134,1,32]
 ])at?.(q,x,-d,a,p,k,1,c)
 if(!patio)return
 for(let [i,x]of breaks.entries())if(i!==3)for(let s of [-1,1]){
  if(i===4&&s===1||i===1&&s<0)continue
  patio(q,x+s*.894,1.664,s>0?pi:0,0,21+i*3+(s+1)*.5,1)
 }
}
