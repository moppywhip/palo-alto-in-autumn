// @ts-check
// Interior of a low-entry, split-level seven-car electric train.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {passengerSeat,foldedSeat} from './caltrainSeats.js'
import {roof} from './caltrainRoof.js'
import {divider} from './caltrainCabinDetails.js'
import {stairwell,endLanding} from './caltrainStairs.js'
import {bikeBays,mobilityBays} from './caltrainBays.js'
import {coachFloor,upperFloor,carBay,windowSide,hasCab,bikeCar,accessibleCar,
 lowerRows,upperBankAt,lowerTable,bodyEnd,priorityPairs,priorityTable,singles,landing,landingSeats,bayTable,bayGap,cabEnd,standardJump} from './caltrainLayout.js'

const trim=0x373d40,steel=0xb1b6b5,inside=0xeae7de,silver=0xa4a7a6
const floor=0x403e3c

/** @param {Frame} q @param {number} x @param {number} y @param {boolean} [narrow] */
function table(q,x,y,narrow=false){
 const w=narrow?.393:.486
 q.box(x,y+.707,.903,w,.068,.888,0xb6b6af,M.MATTE)
 q.box(x,y+.749,.903,w-.009,.019,.867,0xe6e1d2,M.CABIN)
 q.pole(x,.631,y,.69,.033,steel,M.CHROME)
 q.box(x,y+.642,1.26,.296,.081,.164,steel,M.METAL)
 for(const s of [-1,1])q.pole(x+s*.16,1.212,y+.759,.002,.044,silver,M.METAL,.044,9)
}

/** @param {Frame} q @param {Detail} l @param {number} s
 * @param {number} t @param {number} y @param {number} facing */
function pair(q,l,s,t,y,facing){
 for(const z of [.641,windowSide])passengerSeat(q.sub(t,z*s,-facing*pi/2,y),l,s*facing)
 q.box(t-.114*facing,y+.279,.902*s,.102,.131,.823,steel,M.METAL)
 q.beam([t-.114*facing,y+.054,1.31*s],[t-.114*facing,y+.24,.667*s],.07,.094,steel,M.METAL)
}

/** @param {Frame} q @param {Detail} l @param {number} key @param {number} d */
function chairs(q,l,key,d){
 const {benchCenters,stairStart}=carBay(key)
 for(const s of [-1,1]){
  const bank=upperBankAt(key,s)
  for(const [t,facing] of bank.rows)pair(q,l,s,t,upperFloor,facing)
  const facing=s===1?pi:0
  // Above the lower doors, seats run along the wall leaving the full
  // width of the return flight clear.
  for(const x of benchCenters)passengerSeat(q.sub(x,s*1.013,facing,upperFloor),l,-1)
  q.box(benchCenters[1],upperFloor+.21,1.174*s,1.415,.409,.319,steel,M.METAL)
  q.pole(stairStart-.537,1.056*s,upperFloor,.958,.019,steel,M.CHROME,.019,8)
  q.pipe([stairStart-.537,upperFloor+.953,1.056*s],[stairStart-.537,upperFloor+.953,1.368*s],.019,steel,M.CHROME,.019,8)
  const side=q.sub(0,0,s===1?0:pi)
  table(side,s*bank.table,upperFloor)
  const along=landingSeats(key,s)
  for(const x of along)passengerSeat(q.sub(x,s*1.011,facing,landing),l,-1)
  const w=along.length*.461,x=along[0]+(along.length-1)*.2295
  q.box(x,landing+.182,1.172*s,w,.346,.322,steel,M.METAL)
  if(key===bikeCar){
   for(const v of [-1,1])pair(q,l,s,bayTable+v*bayGap,landing,-v)
   table(side,s*bayTable,landing,true)
   const face=q.sub(bayTable,0,facing)
   face.front(0,landing+1.194,-1.331,.382,.113,0xb32024,M.MATTE)
   if(l===2)sign(face,0,landing+1.197,-1.328,.357,.059,'EMERGENCY EXIT',0xfff2dc,'Narrow',642,1)
  }else{
   const end=hasCab(key)&&d>0?cabEnd:bodyEnd(key)
   // Electrical cabinets between the high boarding panel and bellows.
   const box=q.sub((10.166+end)*.5,s*1.012,facing)
   const span=end-10.281
   box.box(0,landing+1.126,0,span,2.254,.673,inside,M.CABIN)
   box.box(0,landing+.119,.335,span,.195,.026,silver,M.METAL)
   box.front(0,landing+1.276,.339,span-.084,1.681,0xb9bcb6)
   box.front(0,landing+1.276,.341,span-.101,1.666,0xe4e3dc)
   box.box(.343,landing+1.104,.348,.048,.178,.028,trim,M.METAL)
   box.pole(-s*(span/2+.054),.351,landing,2.372,.021,steel,M.CHROME,.021,8)
   if(l===2)for(let i=0;i<8;i++)box.front(0,landing+.543+i*.033,.344,span-.368,.011,0x868989)
  }
 }
}

/** @param {Frame} f @param {Detail} l @param {number} key */
function lowerSaloon(f,l,key){
 if(key===bikeCar){bikeBays(f,l);return}
 if(key===accessibleCar){
  for(const [x,dir] of priorityPairs)pair(f,l,1,x,coachFloor,dir)
  table(f,priorityTable,coachFloor)
  for(const x of [-2.267,-1.442,-.617])pair(f,l,-1,x,coachFloor,1)
  for(const x of singles){
   passengerSeat(f.sub(x,windowSide,pi/2,coachFloor),l,-1)
   f.box(x+.125,coachFloor+.223,1.123,.119,.275,.413,steel,M.METAL)
  }
  mobilityBays(f,l)
  return
 }
 for(const angle of [0,pi]){
  const q=f.sub(0,0,angle)
  for(const [x,dir] of lowerRows)pair(q,l,1,x,coachFloor,dir)
  table(q,lowerTable,coachFloor)
  for(const x of standardJump)foldedSeat(q.sub(x,-1.268,0,coachFloor),l)
 }
}

/** @param {Frame} q @param {Detail} l @param {number} key */
function fittings(q,l,key){
 const {doorAt,stairStart}=carBay(key)
 const span=stairStart*2
 // A new turn through the vestibule also needs an open ceiling over
 // the lower steps. Arm the emergency release on the fixed jamb.
 for(const s of [-1,1])if(key!==bikeCar)divider(q.sub(0,0,0,coachFloor-.704),l,s,doorAt)
 q.box(0,2.473,.991,span-.031,.125,.719,inside,M.CABIN)
 q.box(0,2.517,.312,span-.029,.037,.628,0xf4f2ec,M.CABIN)
 q.box(0,2.411,.665,span-.151,.061,.164,steel,M.METAL)
 q.box(0,2.375,.665,span-.169,.019,.112,0xfff3db,M.GLOW)
 if(l===2){
  const panels=Math.floor(stairStart/1.041)
  for(let i=-panels;i<=panels;i++){
   q.box(i*1.041,2.411,.998,.011,.014,.523,silver)
   q.box(i*1.041,2.501,.293,.009,.01,.595,silver)
   for(let j=0;j<12;j++){
    const z=.099+j*.036
    q.box(i*1.041+.018,2.497,z,.006,.004,.016,0x6b6f70)
    q.box(i*1.041-.018,2.497,z,.006,.004,.016,0x6b6f70)
   }
  }
  for(let j=0;j<5;j++)q.box(0,2.414,.82+j*.024,span-.324,.021,.009,0x767b7c)
  for(const t of [-3.342,0,3.342]){
   const wall=q.sub(t,0,pi)
   wall.front(0,2.295,-1.331,.57,.091,0xb92b28)
   sign(wall,0,2.295,-1.329,.503,.057,'EMERGENCY EXIT',0xfffcf9,'Narrow',698,4)
  }
  for(const t of [doorAt-.756,doorAt-.483,doorAt+.41])q.box(t,coachFloor+.002,0,.014,.006,2.108,steel,M.METAL)
  for(const s of [-1,1])q.box(doorAt-.116,coachFloor+.003,s*1.051,1.933,.007,.016,silver,M.METAL)
  for(const y of [coachFloor,upperFloor])for(let x=0;x<5;x++)
   q.box((x+.5)*stairStart/5,y+.001,.307,stairStart/5-.041,.003,.006,trim,M.MATTE)
 }
}

/** @param {Frame} f @param {Detail} l @param {number} key
 * @param {number} lo @param {number} hi */
export function passengerCabin(f,l,key,lo,hi){
 const {stairStart}=carBay(key)
 f.box(0,coachFloor-.053,0,stairStart*2,.106,2.897,floor,M.RAIL_FLOOR)
 f.box(0,upperFloor-.062,0,stairStart*2,.124,2.851,floor,M.RAIL_FLOOR)
 f.box(0,upperFloor-.141,0,stairStart*2,.034,2.795,0xf4f0e5,M.CABIN)
 roof(f,l,lo,hi,stairStart)
 for(const d of [-1,1]){
  const q=f.sub(0,0,d>0?0:pi)
  stairwell(q,l,key)
  endLanding(q,l,key,hasCab(key)&&d>0)
  chairs(q,l,key,d)
  fittings(q,l,key)
 }
 lowerSaloon(f,l,key)
}
