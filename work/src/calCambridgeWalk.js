// @ts-check
// Both faces of Cambridge between Birch and the entrance to the
// public lot alongside the post office. Tree and well centres share
// the inventory corrections used by the point-cloud fitter.
/** @import {Batch} from './mesh.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {LotRegistry} from '../types/parking.js' */
import {M,pi} from './palette.js'
import {ash,sidewalk} from './calAshPlan.js'
import {parkingSign,well} from './calParkCurb.js'
import {cobraLight} from './calOxfordBeacons.js'
import inventory from '../geo/calCambridgeTrees.json' with {type:'json'}

/** @typedef {{x:number,z:number,kind:'tree'|'lamp'|'permit'|'end'|'tee',turn:number,diameter:number}} Item */
/** @typedef {(x:number,z:number,make:typeof street,item:Item,radius:number)=>void} Insert */
/** @typedef {LotRegistry & {nav:Obstacles,light:{add(x:number,z:number,r:number,k:number):void}}} Block */
/** @type {Item[]} */
const curb=[]
for(const [u,v,,,d] of inventory.add){
 const x=Number(u),z=Number(v)
 const birch=(x>119.8&&x<121&&(z> -90&&z< -46||z> -138&&z< -111))||
  x>106.8&&x<107.4&&z> -137&&z< -114
 if(birch)curb.push({x,z,kind:'tree',diameter:Number(d),turn:0})
 // The post office has its own stone-edged bed around the pistache.
 if(x>287&&x<308&&z> -108&&z< -106)curb.push({x,z,kind:'tree',diameter:Number(d),turn:pi/2})
 if(x>119&&x<254&&z< -93&&z> -109&&x!==230.924)curb.push({x,z,kind:'tree',diameter:Number(d),turn:pi/2})
}
for(const [x,z,turn]of [[146.777,-94.127,1.538],[211.238,-94.103,1.584]]){
 curb.push({x,z,turn,kind:'lamp',diameter:0})
}
for(const [x,z,turn]of [[128.059,-94.07,1.983],[182.468,-94.103,1.873],
                         [124.827,-107.412,-1.338],[228.704,-107.42,-1.263],
                         [119.687,-117.193,-.186]]){
 curb.push({x,z,turn,kind:'permit',diameter:0})
}
// Mark the street end of the spaces. There is a gap at every curb cut.
for(const [first,last,n,z] of [
 [125.913,151.909,4,-96.702],[160.481,211.651,8,-96.692],[219.848,226.473,1,-96.641],
 [125.788,145.022,3,-104.932],[153.596,166.463,2,-104.917],
 [176.847,187.996,2,-104.919],[194.985,201.306,1,-104.917],[217.962,243.339,4,-104.926]
]){
 const inc=(last-first)/n
 for(let j=0;j<=n;j++)curb.push({x:first+inc*j,z,kind:j&&j!==n?'tee':'end',
  turn:z< -100?pi:0,diameter:0})
}
/** @param {Batch} b @param {Item} item @param {Detail} l */
function street(b,{x,z,turn,kind,diameter},l){
 const q=ash(b).sub(x,z,turn)
 switch(kind){
 case 'lamp': cobraLight(q.sub(0,0,0,sidewalk),l);break
 case 'permit': parkingSign(q,l);break
 case 'tree':
  well(q,l,0,0)
  if(diameter>.15||!l)break
  if(x>214&&x<250&&z< -106){
   // The three little pistaches by the office are strapped inside
   // black tree guards. Keep the posts inside the actual well.
   const iron=0x33342f
   for(const s of [-1,1]){
    q.pole(0,s*.204,.145,1.479,.019,iron,M.METAL,.017,6)
    q.pole(0,s*.204,1.618,.061,.024,iron,M.METAL,.016,6)
    q.pole(s*.198,0,.144,1.459,.013,iron,M.METAL,.012,6)
   }
   for(let y of [.24,.842,1.464]){
    for(let i=0;i<10;i++){
     const a=pi*i*.2,b=a+pi*.2
     q.pipe([.209*Math.cos(a),y,.209*Math.sin(a)],[.209*Math.cos(b),y,.209*Math.sin(b)],
      .014,iron,M.METAL,.014,4,false)
    }
   }
   break
  }
  for(const s of [-1,1]){
   q.pole(0,s*.423,.142,1.657,.031,0xa0875f,M.PLANK,.029,6)
   q.box(0,1.568,s*.231,.039,.048,.397,0x373633,M.MATTE)
  }
  break
 case 'end': case 'tee':
  if(!l)break
  q.flat(0,.012,.181,.081,.538,0xcac7b8,M.WHITELINE)
  if(kind==='tee')q.flat(0,.014,0,.895,.064,0xc8c5b6,M.WHITELINE)
 }
}
/** @param {Block} w @param {Insert} insert */
export function cambridgeWalk(w,insert){
 const f=ash(null)
 for(const r of curb){
  const {kind,x,z,turn}=r
  const q=f.sub(x,z,turn)
  if(kind==='lamp'){
   const p=q.sub(-3.617,0)
   w.light.add(p.x,p.z,8.81,.592)
   w.nav.post(f,x,z,.145)
  }else if(kind==='permit')w.nav.post(f,x,z,.068)
  insert(q.x,q.z,street,r,kind==='lamp'?11:2)
 }
}
