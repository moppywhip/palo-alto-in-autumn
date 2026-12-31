// The court under the terrace connects the restaurant, lobby and
// parking. Its short benches are open on the same sides as their
// neighbours along Sherman. Trees come from calWestGrantTrees.json.
import {pi,rng,M,tint} from './palette.js'
import {bush,tuft} from './garden.js'
import {flax} from './calBirchGardens.js'
import {seatRow} from './benches.js'
import {linkage} from './calWestGrantLinkage.js'
import {stepSite,stepGrade} from './calWestGrantSteps.js'

const steel=0xaeaba1,wood=0xa7764f,wall=0x8c887c,shade=0x6f6b61,c=0xb6b0a8
const grass=[0x637338,0x4c653a,0x9f923e,0x8f852e]
export const plazaPavement=[
 [[-179.423,115.18,-135.71,115.18,-135.71,136.352,-179.429,136.352],.156,c,M.CUT_STONE],
 [[-178.317,115.741,-158.886,115.741,-158.886,119.669,-178.317,119.669],.162,0x9c9990,M.CUT_STONE],
 [[-179.61,136.352,-158.376,136.352,-158.376,186.378,-157.335,186.378,-157.335,193.492,-179.63,193.492],.157,0xb6afa4,M.CONCRETE]
]
const pits=[
 [-173.557,113.652],[-165.405,113.742],[-180.836,122.351],[-180.941,132.106],
 [-180.981,141.371],[-180.976,152.565],[-180.974,174.881],[-180.897,189.67]
]
export function pit(p,l){
 const h=.142
 p.flat(0,h,0,1.165,1.19,0x968365,M.SOIL)
 p.flat(0,h+.002,0,1.127,1.154,0xac9364,M.GRAVEL)
 if(l===2)for(let x of [-.584,.584])p.flat(x,h+.003,0,.021,1.19,0x6e6659,M.METAL)
}
function lowSeat(f,l,g,x,z,a,y=.156){
 const p=f.sub(x,z,a,y)
 if(g){
  g.rect(p,0,0,2.081,.531,.018)
  seatRow(g,p,'Sherman Plaza',2,.958,.462)
  return
 }
 for(let x of [-.967,.967])p.box(x,.201,0,.118,.392,.54,wall,M.CONCRETE,15)
 p.box(0,.362,0,2.071,.105,.541,steel,M.METAL,47)
 for(let j=-2;j<=2;j++)p.box(0,.434,.107*j,2.079,.056,.102,j%2?0xb18154:wood,M.PLANK,31)
 if(l){
  for(let x of [-.946,0,.946]){
   p.box(x,.584,0,.043,.039,.441,steel,M.CHROME)
   for(let z of [-.211,.211])p.box(x,.521,z,.035,.17,.043,steel,M.CHROME,15)
  }
  for(let i=0;i<3;i++)for(let s of [-1,1])p.box(1.019*s,.259-i*.083,0,.051,.077,.525,wood,M.PLANK)
 }
}
function bed(f,l,g,r,x,z,w,d,tall=0){
 const h=tall?.971:.619,q=f.sub(x,z)
 if(g)return g.rect(q,0,0,w,d,.024)
 q.box(0,(h+.106)*.5,0,w,h-.106,d,wall,M.CONCRETE,31)
 q.box(0,h-.081,0,w+.016,.092,d+.016,shade,M.CONCRETE,15)
 q.flat(0,h+.004,0,w-.192,d-.19,0x634f3d,M.SOIL)
 const a=q.sub(0,0,0,h)
 const n=Math.ceil((w-.21)*1.41),m=Math.ceil((d-.21)*1.41)
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  const u=(w-.314)*((i+.434)/n-.5),v=(d-.312)*((j+.546)/m-.5)
  if(tall&&(i-j)%3){
   bush(a,u,-.045,v,.383,r.b(.364,.648),r.pick(grass),r,l?1:0)
  }else{
   flax(a,l,r,u,v,r.b(.594,.882),tall&&(i+j)%3===0)
   if(l)tuft(a,u+.098,.005,v-.036,.187,.299,r.pick(grass),r)
  }
 }
}
export function plaza(f,l,g){
 linkage(f,l,g)
 stepSite(f,l,g)
 const r=rng(251553)
 for(let [x,z,w,d,big]of [
  [-152.214,117.006,1.912,2.379],[-148.995,117.018,1.883,2.376],
  [-145.78,117.029,1.894,2.361],[-141.672,117.193,3.073,2.614,1],
  [-137.82,120.742,2.677,4.665,1],[-140.534,121.06,2.327,3.462,1],
  [-142.314,131.002,2.853,10.898,1],[-175.429,132.537,5.102,1.866,1]
 ])bed(f,l,g,r,x,z,w,d,big)
 lowSeat(f,l,g,-152.16,118.593,0)
 lowSeat(f,l,g,-145.78,118.586,0)
 lowSeat(f,l,g,-154.216,128.812,pi/2)
 lowSeat(f,l,g,-175.18,131.106,pi)
 if(g)return
 for(let [x,z]of pits)pit(f.sub(x,z),l)
 for(let [x,z]of [[-141.35,115.54],[-155.56,115.76],[-136.89,115.77]]){
  f.flat(x,.164,z,1.039,1.039,0xb5a07c,M.GRAVEL)
  f.flat(x,.166,z,.866,.866,0x8e7655,M.SOIL)
 }
 if(!l)return
 for(let i=0;i<19;i++)f.flat(-154.241,.1581,116.228+i*.934,1.187,.014,0x7c7a70,M.STONE)
 for(let i=0;i<17;i++){
  const z=116.725+i*.943
  f.flat(-157.687,.1583,z,1.655,.013,0x807c73,M.STONE)
 }
}
export function plazaGrade(u,v){
 if(u>=-173.483&&u<=-159.991&&v>=119.674&&v<=132.879)return .162
 return stepGrade(u,v)
}
