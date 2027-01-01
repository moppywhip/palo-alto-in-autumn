// @ts-check
// Interior of a low-entry, split-level seven-car electric train.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {passengerSeat} from './caltrainSeats.js'
import {divider} from './caltrainCabinDetails.js'
import {stairwell,endLanding} from './caltrainStairs.js'
import {bikeBays,mobilityBays} from './caltrainBays.js'
import {coachFloor,upperFloor,stairStart,windowSide,hasCab,bikeCar,accessibleCar,
 lowerRows,upperRows,benchCenters,upperTable,lowerSeat,landing} from './caltrainLayout.js'

const trim=0x373d40,steel=0xb1b6b5,inside=0xeae7de,silver=0xa4a7a6
const light=0xfff6e6,floor=0x4a5052,red=0xbf252a

/** @param {Frame} f @param {Detail} l @param {number} a @param {number} b */
function roof(f,l,a,b){
 // Profile from centre to eaves. A continuous vaulted ceiling gives
 // standing room in the aisle even under the upper saloon's roof.
 const outer=[[0,4.74],[1,4.74],[1.272,4.702],[1.417,4.611],[1.499,4.475]]
 const inner=[[0,4.665],[.42,4.665],[.835,4.63],[1.153,4.49],[1.286,4.361],[1.39,4.246]]
 for(const s of [-1,1]){
  const q=f.sub(0,0,s>0?0:pi),lo=s===1?a:-b,hi=s===1?b:-a
  for(const points of [outer,inner]){
   const out=points===outer
   for(let j=1;j<points.length;j++){
    const [z0,y0]=points[j-1],[z1,y1]=points[j]
    const A=q.p(lo,y0,z0),B=q.p(lo,y1,z1),C=q.p(hi,y1,z1),D=q.p(hi,y0,z0)
    if(out)q.b.quad(A,B,C,D,j>2?red:silver,M.VEHICLE_PAINT)
    else q.b.quad(A,D,C,B,inside,M.MATTE)
    for(const x of [lo,hi]){
     if(!out)continue
     const a=q.p(x,4.398,z0),b=q.p(x,y0,z0),c=q.p(x,y1,z1),d=q.p(x,4.398,z1)
     if(x===hi)q.b.quad(a,b,c,d,silver,M.METAL)
     else q.b.quad(d,c,b,a,silver,M.METAL)
    }
   }
  }
  q.box(0,4.651,.296,18.369,.041,.104,steel,M.METAL)
  q.box(0,4.628,.296,18.341,.021,.073,light,M.GLOW)
  q.box(0,4.526,.954,14.311,.092,.12,inside,M.MATTE)
  q.box(0,4.453,.822,13.317,.046,.061,steel,M.METAL)
  q.box(0,4.449,1.09,13.32,.022,.536,0xd9dcd5,M.MATTE)
  q.box(0,4.42,.844,13.321,.016,.035,light,M.GLOW)
  const inboard=q.sub(0,0,pi)
  for(const x of [-4.226,0,4.226]){
   inboard.front(x,4.326,-1.327,.56,.081,0xbe382b,M.MATTE)
   if(l===2)sign(inboard,x,4.326,-1.32,.516,.049,'EMERGENCY EXIT',0xfff7dd,'Narrow',676,4)
  }
  if(l<2)continue
  for(let j=0;j<6;j++)q.box(0,4.623-j*.002,.523+j*.031,14.22,.017,.011,0x797f7f)
  for(let v=-4;v<=4;v++){
   const t=v*1.516
   q.box(t,4.531,.841,.024,.152,.038,steel,M.METAL)
   q.box(t,4.438,1.107,.023,.031,.481,steel,M.METAL)
   q.box(t,4.66,.115,.009,.019,.232,0xa8a6a1,M.MATTE)
  }
 }
}

/** @param {Frame} q @param {number} x @param {number} y */
function table(q,x,y){
 q.box(x,y+.707,.903,.547,.068,.888,0xb6b6af,M.MATTE)
 q.box(x,y+.749,.903,.54,.019,.867,0xe6e1d2,M.MATTE)
 q.pole(x,.631,y,.69,.033,steel,M.CHROME)
 q.box(x,y+.642,1.26,.296,.081,.164,steel,M.METAL)
 for(const s of [-1,1])q.pole(x+s*.16,1.212,y+.759,.002,.044,silver,M.METAL,.044,9)
}

/** @param {Frame} q @param {Detail} l @param {number} key @param {number} d */
function chairs(q,l,key,d){
 for(const upper of [false,true]){
  const y=upper?upperFloor:coachFloor
  for(const [t,facing] of upper?upperRows:lowerRows){
   for(const s of [-1,1]){
    if(!upper&&!lowerSeat(key,t*d,s*d))continue
    for(const z of [.641,windowSide])passengerSeat(q.sub(t,z*s,-facing*pi/2,y),l,s*facing)
    q.box(t-.114*facing,y+.279,.902*s,.102,.131,.823,steel,M.METAL)
    q.beam([t-.114*facing,y+.054,1.31*s],[t-.114*facing,y+.24,.667*s],.07,.094,steel,M.METAL)
   }
  }
 }
 for(const s of [-1,1]){
  const facing=s===1?pi:0
  for(const x of benchCenters)passengerSeat(q.sub(x,s*1.013,facing,upperFloor),l,-1)
  q.box(5.806,upperFloor+.21,1.174*s,1.436,.409,.319,steel,M.METAL)
  q.pole(6.613,1.056*s,upperFloor,.958,.019,steel,M.CHROME,.019,8)
  q.pipe([6.613,upperFloor+.953,1.056*s],[6.613,upperFloor+.953,1.368*s],.019,steel,M.CHROME,.019,8)
  if(!hasCab(key)||d<0){
   for(const x of [10.41,10.883,11.356,11.829])passengerSeat(q.sub(x,s*1.011,facing,landing),l,-1)
   q.box(11.123,landing+.182,1.172*s,1.938,.346,.322,steel,M.METAL)
   q.pole(10.065,.867*s,landing,2.421,.021,steel,M.CHROME,.021,8)
  }
  const side=q.sub(0,0,s===1?0:pi)
  table(side,s*upperTable,upperFloor)
 }
 if(key!==bikeCar)table(q,0,coachFloor)
}

/** @param {Frame} q @param {Detail} l @param {number} key */
function fittings(q,l,key){
 // A new turn through the vestibule also needs an open ceiling over
 // the lower steps. Arm the emergency release on the fixed jamb.
 for(const s of [-1,1])if(key!==bikeCar)divider(q.sub(0,0,0,coachFloor-.704),l,s)
 q.box(0,2.473,.991,14.269,.125,.719,inside,M.MATTE)
 q.box(0,2.517,.312,14.271,.037,.628,0xf4f2ec,M.MATTE)
 q.box(0,2.411,.665,14.149,.061,.164,steel,M.METAL)
 q.box(0,2.375,.665,14.131,.019,.112,0xfff3db,M.GLOW)
 if(l===2){
  for(let i=-6;i<=6;i++){
   q.box(i*1.041,2.411,.998,.011,.014,.523,silver)
   q.box(i*1.041,2.501,.293,.009,.01,.595,silver)
   for(let j=0;j<12;j++){
    const z=.099+j*.036
    q.box(i*1.041+.018,2.497,z,.006,.004,.016,0x6b6f70)
    q.box(i*1.041-.018,2.497,z,.006,.004,.016,0x6b6f70)
   }
  }
  for(let j=0;j<5;j++)q.box(0,2.414,.82+j*.024,13.976,.021,.009,0x767b7c)
  for(const t of [-3.447,0,3.447]){
   const wall=q.sub(t,0,pi)
   wall.front(0,2.295,-1.331,.57,.091,0xb92b28)
   sign(wall,0,2.295,-1.329,.503,.057,'EMERGENCY EXIT',0xfffcf9,'Narrow',698,4)
  }
  for(const t of [4.712,5.836,6.738])q.box(t,coachFloor+.002,0,.014,.006,2.108,steel,M.METAL)
  for(const s of [-1,1])q.box(6.049,coachFloor+.003,s*1.051,2.088,.007,.016,silver,M.METAL)
  for(const y of [coachFloor,upperFloor])for(let x=0;x<5;x++)
   q.box(x*1.423+.702,y+.001,.307,1.382,.003,.006,trim,M.MATTE)
 }
}

/** @param {Frame} f @param {Detail} l @param {number} key
 * @param {number} lo @param {number} hi */
export function passengerCabin(f,l,key,lo,hi){
 f.box(0,coachFloor-.053,0,stairStart*2,.106,2.897,floor,M.MATTE)
 f.box(0,upperFloor-.062,0,stairStart*2,.124,2.851,floor,M.MATTE)
 f.box(0,upperFloor-.141,0,stairStart*2,.034,2.795,0xf4f0e5,M.MATTE)
 roof(f,l,lo,hi)
 for(const d of [-1,1]){
  const q=f.sub(0,0,d>0?0:pi)
  stairwell(q,l)
  endLanding(q,l,hasCab(key)&&d>0)
  chairs(q,l,key,d)
  fittings(q,l,key)
 }
 if(key===bikeCar)bikeBays(f,l)
 if(key===accessibleCar)mobilityBays(f,l)
}
