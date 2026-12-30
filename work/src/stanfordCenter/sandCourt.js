import {install} from './structures.js'
import {urn,drifts} from '../stanfordMall/flowers.js'
import {leafPot} from '../stanfordMall/salon.js'
import {M,pi} from '../palette.js'
import {site,along,local,point} from '../stanfordMall/axis.js'
import {slat,streetItem,border} from '../stanfordMall/walk.js'
import {lined,dish,bollards} from '../stanfordMall/pavers.js'

// The rounded corner follows the edge of the driving aisle past
// the hanging canopies. The long side changes grade at the walk.
const corner=[
 [-137.143,-68],[-137.143,-105.338],[-137.139,-115.177],
 [-136.795,-119.011],[-135.394,-122.614],[-133.406,-125.267],
 [-130.485,-127.090],[-126.76,-128.216],[-124.435,-128.327],
 [-87.884,-128.327],[-84.985,-128.74],[-79.997,-130.941],[-70.937,-131.452],
 [-68.392,-130.302],[-66.741,-128.736],[-65.747,-126.208],
 [-64.755,-108.974],[-64.694,-107.437]
]
export function sandCourt(plan){
 const kerb=barnEntry(plan)
 plan.surface([...kerb,[-67.664,-107.437],[-67.664,-68]],.146,M.AGGREGATE,0xc4b59d)
 plan.rim(kerb,.146,.001,0xaf9e8b,M.CUT_STONE,false)
 for(let i=1;i<corner.length;i++)if(i!==5)
  slat(plan,corner[i-1],corner[i],.141,.148,i<4||i>=9?0xa34a35:i<=6?0x3d6591:0xb39876,M.CONCRETE)
}

function cornerBowl(q,_,l){
 const stone=0xbaa68a
 q.pole(0,0,.015,.41,1.504,stone,M.LIMESTONE,1.569,27)
 q.pole(0,0,.423,.113,1.641,0xdac8ab,M.TRAVERTINE,1.627,27)
 q.pole(0,0,.532,.043,1.477,0x493e2d,M.SOIL,1.47,27)
 if(l)for(let i=0;i<6;i++){
  const f=q.sub(0,0,i*pi/3)
  drifts(f,.024,.559,.972,.976,.811,l,i%3?4:1,36+i,.318)
 }
 leafPot(q.sub(0,0,0,.383),l,1.845,0xa6927a)
}
function barnEntry(plan){
 const a=site(null),q=along(a,corner[4],corner[5])
 const y=.146,h=1.542,w=2.632
 const where=(x,z)=>local(...point(q,x,z))
 const kerb=[...corner.slice(0,5),where(-w/2,0),where(-w/2,h),where(w/2,h),where(w/2,0),...corner.slice(5)]
 plan.incline(q.sub(0,h/2),w,h,.002,.146,0xc8bba6,M.AGGREGATE,2)
 install(plan,q,(f,_,l)=>{
  const slope=.144/h
  const p=(x,z)=>f.p(x,.007+z*slope,z)
  for(let [a,b,c]of [[-.044,.123,0x405d86],[.126,.607,0xe0ad40]]){
   f.b.quad(p(-w/2,b),p(w/2,b),p(w/2,a),p(-w/2,a),c,M.CONCRETE)
  }
  if(l)for(let i=-11;i<=11;i++)for(let j=0;j<4;j++){
   const z=.179+.12*j
   f.pole(i*.109,z,.007+z*slope,.011,.021,0xdfb745,M.METAL,.016,6)
  }
 },null,2.16)
 const bowl=a.sub(-129.762,-120.376,0,y)
 plan.nav.push(g=>g.post(bowl,0,0,1.609))
 install(plan,bowl,cornerBowl,null,2.134)
 for(let [x,z]of [[-125.686,-117.417],[-122.307,-120.749]]){
  const f=a.sub(x,z,0,y)
  install(plan,f,(q,_,l)=>urn(q,0,0,0,l,4,.97,0xe6dfcc),null,.87)
  plan.nav.push(g=>g.post(f,0,0,.614))
 }
 bollards(plan,where(-2.422,1.487),where(-3.778,2.081),2,y)
 bollards(plan,where(2.328,1.336),where(3.982,2.059),2,y)
 dish(plan,-126.409,-126.218,-.467,4.352,y)
 dish(plan,-135.756,-104.702,1.558,4.339,y)
 dish(plan,-100.259,-126.921,0,4.319,y)
 for(let [x,z,k,h,r,d]of [[-135.724,-115.891,14,7.482,2.192,.152],[-135.803,-108.457,15,8.937,2.479,.194],
    [-136.08,-100.765,14,9.014,2.942,.181],[-135.664,-87.391,14,8.097,2.464,.175],[-135.415,-79.422,14,7.318,1.927,.16],
    [-116.158,-126.698,15,7.673,2.278,.157],[-104.649,-126.921,14,6.768,2.28,.139]]){
  plan.tree(x,z,k,h,r,d)
  const f=a.sub(x,z,0,y)
  install(plan,f,(p,_,l)=>{
   p.flat(0,.011,0,1.664,1.67,0x604b39,M.SOIL)
   if(l)for(let j=0;j<4;j++){
    const f=p.sub(0,0,j*pi/2)
    f.box(0,.028,.823,1.669,.047,.067,0x66615c,M.METAL)
    if(l===2)for(let i=-7;i<=7;i++)f.flat(.105*i,.018,.706,.043,.261,0x48433c,M.METAL)
   }
  },null,1.371)
 }
 border(plan,[-135.724,-113.741],[-135.803,-109.424],1.38,0,.149,.531)
 border(plan,[-135.677,-106.727],[-135.731,-105.295],1.39,4,.148,.342)
 border(plan,[-135.647,-104.093],[-135.711,-102.12],1.39,3,.148,.451)
 border(plan,[-135.963,-99.399],[-135.997,-95.817],1.34,1,.148,.364)
 streetItem(plan,-135.163,-117.553,.507,'bin',0,y)
 for(let [x,z,n]of [[-118.768,-125.917,3],[-108.641,-125.802,4],[-96.963,-125.652,2]])
  streetItem(plan,x,z,0,'bikes',n,y)
 lined(plan,[-133.021,-115.106],[-133.021,-69.339],7.486,.148,1)
 lined(plan,[-125.213,-126.381],[-93.886,-126.381],3.718,.148,1)
 for(let x of [-5.7,-2.52,0,2.52,5.7]){
  const r=x===0?3.45:Math.abs(x)<3?2.015:1.978
  slat(plan,where(x,r),where(x,13.832),.023,.153,0x8d7a65,M.MATTE)
 }
 for(let [x,z,a,k]of [[-125.349,-118.814,.04,31],[-126.648,-119.261,1.083,28],[-134.335,-110.744,.152,26],
  [-134.031,-103.327,-1.49,35],[-121.312,-125.823,1.229,32],[-132.824,-108.536,-1.272,21]]){
  plan.stand(site(null,y).sub(x,z,a),k)
 }
 plan.stroll(-133.319,-114.325,-133.23,-75.144,.36,16.715)
 return kerb
}
