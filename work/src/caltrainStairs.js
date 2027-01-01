// @ts-check
// The split-level ends are half a storey above the main entrance.
// Looking out from the lower aisle, go up on the left past the cabinet,
// turn across the landing and climb the return flight on the right.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {restroomDirection} from './caltrainDecals.js'
import {screenUV,numberInk} from './caltrainDisplay.js'
import {tintedPane} from './shuttleCabin.js'
import {cabinetLip,vestibuleTrim,stairCasework} from './caltrainCabinDetails.js'
import {coachFloor,upperFloor,landing,carBay,
 lowerSteps,upperSteps,stairSide,cabEnd,accessibleCar,bodyEnd,halfCar} from './caltrainLayout.js'

const steel=0xb6baba,ivory=0xe6e3da,black=0x20292d,floor=0x403e3c,edge=0xd2cdbb
const white=0xfff7e6,grey=0x878d8e,equipment=0xb5b5ab,alarm=0xbe372e

/** @param {Frame} f @param {Detail} l */
function indicator(f,l){
 f.box(0,0,0,.691,.441,.069,black,M.METAL)
 f.front(0,0,.037,.614,.323,0xffffff,M.LIT,screenUV())
 if(l===2){
  f.front(.251,-.202,.038,.017,.004,0x86cc68,M.GLOW)
  for(const x of [-.291,.291])f.disk(x,.201,.038,.006,.006,grey,M.METAL,7)
 }
}

/** @param {Frame} q @param {Detail} l @param {boolean} up @param {number} key */
function steps(q,l,up,key){
 const {stairStart,lowerEnd,upperEnd}=carBay(key)
 const end=up?upperEnd:lowerEnd,n=up?upperSteps:lowerSteps
 const start=up?upperFloor:coachFloor,run=(end-stairStart)/n,rise=(landing-start)/n
 const z=(up?1:-1)*stairSide
 for(let i=0;i<n;i++){
  const x=stairStart+run*i,h=start+(i+1)*rise,nose=up?x+run:x
  const width=1.028
  // Only the tread and its two thin sides are exposed. The riser
  // spans the change in height as a single sheet under the nosing.
  // Closing every tread with a box puts two finishes on the same plane.
  q.box(x+run/2,h-.038,z,run,.076,width,floor,M.RAIL_FLOOR,19)
  q.box(x,h-rise*.5,z,.014,Math.abs(rise),width+.006,grey,M.METAL,15)
  q.box(nose+.008*(up?-1:1),h-.014,z,.042,.034,width+.003,steel,M.METAL)
  q.box(nose+.036*(up?-1:1),h+.002,z,.024,.006,width-.049,i===0||i===n-1?0xdcb853:edge,M.MATTE)
  if(l===2)for(let j=0;j<3;j++)q.box(nose+(.067+j*.015)*(up?-1:1),h+.003,z,.006,.005,width-.081,black)
  const top=h-.076,base=up?landing-.247:.502
  if(top>base)q.box(x+run*.5,(top+base)/2,z,run,top-base,width,ivory,M.CABIN,3)
 }
 if(up){
  // The first riser descends from the edge of the saloon floor.
  q.box(stairStart-.008,upperFloor-.014,z,.042,.034,1.031,steel,M.METAL)
  q.box(stairStart-.036,upperFloor+.002,z,.024,.006,.979,0xdcb853,M.MATTE)
 }
 // Sloped rail and short horizontal returns. A solid kick strip and
 // transparent screen line the outer edge of the taller flight.
 for(const s of [-1,1]){
  const v=z+.469*s,H=.928
  const x0=stairStart-.035,x1=end+.058
  q.pipe([x0,start+H,v],[x1,landing+H,v],.022,steel,M.CHROME,.022,9)
  for(const d of [-1,1]){
   const x=d<0?x0:x1,y=(d<0?start:landing)+H,b=x+d*(d<0?.084:.153)
   q.pipe([x,y,v],[b,y,v],.022,steel,M.CHROME,.022,9)
   q.pipe([b,y,v],[b,y-.096,v],.022,steel,M.CHROME,.022,9)
   q.pipe([b,y-.096,v],[b,y-.096,v+.076*s],.016,steel,M.CHROME,.016,7)
  }
  if(up){
   q.beam([stairStart,upperFloor+.066,z+s*.529],[end,landing+.049,z+s*.529],.113,.049,grey,M.METAL)
   for(let j=0;j<3;j++){
    const x=stairStart+(end-stairStart)*j*.5,y=start+(landing-start)*j*.5
    q.pole(x,z+s*.529,y-.052,.951,.017,steel,M.CHROME,.017,7)
    q.box(x,y+.891,z+s*.504,.03,.048,.092,steel,M.METAL)
   }
  }
 }
}

/** @param {Frame} q @param {Detail} l @param {number} key @param {number} end */
export function stairwell(q,l,key,end){
 steps(q,l,false,key)
 steps(q,l,true,key)
 const {stairStart:low,lowerEnd:mid,upperEnd:top,doorAt}=carBay(key)
 // One continuous cabinet skin. Recess the two underfloor boxes
 // between the stringers and leave the vent on the vestibule side.
 const depth=.234+cabinetLip
 q.box(low+depth/2-cabinetLip,1.477,.694,depth,1.86,1.304,ivory,M.CABIN)
 q.box((low+mid)/2,1.631,-1.21,mid-low,2.147,.278,ivory,M.CABIN)
 q.box((low+mid)/2,1.596,0,mid-low,2.084,.087,ivory,M.CABIN)
 q.box((low+top)/2,1.152,1.21175,top-low,1.184,.2745,ivory,M.CABIN)
 q.box((low+top)/2,.821,stairSide,top-low-.094,.632,1.006,equipment,M.MATTE)
 q.box((low+mid)/2,.606,-stairSide,mid-low-.094,.14,1.006,equipment,M.MATTE)
 q.box((mid+top)/2,landing-.106,-.672,top-mid,.212,1.373,floor,M.RAIL_FLOOR)
 // A low partition between flights with the information panel over the
 // approach and an unobstructed turn at the far end.
 q.box((mid+top)/2,landing+.34,0,top-mid,.68,.081,ivory,M.CABIN)
 q.box((low+mid)/2,3.086,.003,mid-low,.896,.075,ivory,M.CABIN)
 // Clear screen above the short flight. The landing is visible from
 // upstairs through glass below the suspended monitor.
 q.box(low+.043,2.767,-.674,.146,.211,1.344,ivory,M.CABIN)
 q.box(low+.033,2.88,-.661,.149,.031,1.348,steel,M.METAL)
 q.box(low+.059,3.354,-1.309,.101,.947,.078,ivory,M.CABIN)
 q.box(low+.039,4.035,-.677,.208,.547,1.307,ivory,M.CABIN)
 q.box(low+.088,4.412,-.539,.151,.207,1.069,ivory,M.CABIN)
 q.box(low+.095,4.578,-.374,.137,.125,.742,ivory,M.CABIN)
 q.pole(low-.054,-.004,upperFloor,1.976,.022,steel,M.CHROME,.021,10)
 const upper=q.sub(low-.089,-.665,pi/2,4.03)
 indicator(upper,l)
 const glass=q.sub(low+.037,-.649,pi/2)
 tintedPane(glass,0,3.322,.013,1.259,.872,.174)
 for(const s of [-1,1]){
  glass.box(s*.612,3.322,0,.028,.911,.033,steel,M.METAL)
  for(const x of [-.302,.395])upper.box(.591*s,x*.61,.006,.046,.023,.047,steel,M.METAL)
 }
 const lower=q.sub(low-.048,.646,pi/2,2.149)
 indicator(lower,l)
 const over=q.sub(low-.047,0,pi/2,.119)
 over.box(.495,4.445,-.08,.943,.211,.191,ivory,M.CABIN)
 over.box(.408,4.41,.026,.301,.126,.044,0xb81e29,M.MATTE)
 over.front(.426,4.416,.049,.202,.089,0xbe1f2a,M.GLOW)
 over.box(.152,4.419,.049,.063,.063,.051,grey,M.METAL)
 over.disk(.152,4.419,.078,.023,.023,black,M.GLASS,12)
 over.box(-.238,4.412,-.041,.361,.146,.092,ivory,M.CABIN)
 sign(over,-.239,4.412,.01,.249,.095,numberInk(),black)
 over.box(-.747,4.278,-.011,.237,.064,.088,steel,M.METAL)
 over.box(-.747,4.275,.031,.215,.044,.022,0x41ee8a,M.GLOW)
 if(l===2){
  sign(over,.396,4.416,.055,.207,.065,'EXIT',white,'Narrow',746,4,true)
  over.box(.532,4.416,.056,.013,.058,.009,white,M.GLOW)
  for(const s of [-1,1])over.pipe([.532,4.389,.058],[.532+.025*s,4.413,.058],.007,white,M.GLOW,.007,6)
  const arrow=restroomDirection(key,end)
  upper.front(-.484,.003,.016,.196,.199,0xffffff,M.SIGN,arrow)
  if(key!==accessibleCar)lower.front(-.479,.017,.022,.196,.199,0xffffff,M.SIGN,arrow)
  vestibuleTrim(q,low,doorAt)
  stairCasework(q,low,top)
  for(const v of [-1,1]){
   q.box(low+.106,3.301,.553+v*.524,.06,1.261,.061,steel,M.METAL)
   q.pole(low-.229,.555+v*.523,upperFloor,1.211,.021,steel,M.CHROME,.021,9)
   q.pipe([low-.229,3.865,.555+v*.523],[low+.109,3.865,.555+v*.523],.021,steel,M.CHROME,.021,9)
  }
  for(let i=0;i<2;i++)q.box(low+.329+i*.663,3.665,-1.307,.345,.088,.118,white,M.GLOW)
 }
}

/** @param {Frame} q @param {Detail} l @param {number} key @param {boolean} cab */
export function endLanding(q,l,key,cab){
 const {upperEnd}=carBay(key)
 // The end bulkhead closes the floor, ceiling and wheel well.
 // Terminate those layers inside it, short of the painted end skin.
 const end=cab?cabEnd:bodyEnd(key),run=end-upperEnd-.021
 q.box(upperEnd+run/2,landing-.104,0,run,.208,2.818,floor,M.RAIL_FLOOR)
 q.box(upperEnd+run/2,.7555,0,run,.639,2.683,equipment,M.MATTE)
 q.box(upperEnd+run/2,3.964,0,run,.548,2.799,ivory,M.CABIN)
 q.box(upperEnd+run/2,4.301,0,run,.126,2.754,ivory,M.CABIN)
 const fascia=q.sub(upperEnd,0,pi/2)
 fascia.box(0,4.139,.012,2.713,.806,.048,0xdfdfd8,M.CABIN)
 fascia.box(0,3.808,.056,2.597,.125,.068,0xbec0bd,M.METAL)
 fascia.box(0,3.762,.088,2.367,.041,.03,white,M.GLOW)
 if(l===2){
  for(const s of [-1,1])for(let j=0;j<6;j++)
   fascia.front(s*.657,4.101+j*.047,.039,.985,.018,0x797e7b,M.MATTE)
  for(const s of [-1,1]){
   fascia.front(s*1.238,4.142,.039,.047,.224,grey,M.METAL)
   fascia.front(s*1.238,4.17,.042,.031,.142,steel,M.METAL)
  }
 }
 for(const s of [-1,1]){
  q.box(upperEnd+run/2,3.673,s*.484,run,.034,.056,white,M.GLOW)
  q.box(upperEnd+run/2,3.623,s*1.278,run,.134,.149,0xd7d6cd,M.MATTE)
  q.box(upperEnd+run/2,landing+.0675,1.305*s,run,.135,.09,grey,M.METAL)
  q.box(end-.036,2.414,.977*s,.121,2.618,.819,ivory,M.CABIN)
  q.box(end-.084,2.383,.567*s,.106,2.228,.056,grey,M.METAL)
  if(l===2)q.pipe([end-.161,1.584,s*.637],[end-.161,2.865,s*.637],.019,steel,M.CHROME,.019,9)
 }
 q.box(end-.042,3.922,0,.164,1.019,2.961,ivory,M.CABIN)
 q.box(end-.049,.846,0,.102,.866,2.982,grey,M.METAL)
 if(cab){
  q.box(end,2.35,0,.136,2.144,1.158,steel,M.METAL)
  q.box(end-.049,2.613,0,.065,.999,.792,black,M.MATTE)
  q.box(end-.069,2.613,0,.049,.918,.709,0x303b42,M.GLASS)
  const face=q.sub(end-.095,0,pi/2)
  face.box(-.38,2.201,.045,.168,.027,.043,black,M.METAL)
  face.front(0,1.874,.001,.658,.164,alarm,M.MATTE)
  if(l)sign(face,0,1.875,.005,.594,.094,'CREW ONLY',white,'Narrow',680,3)
  return
 }
 // Two hollow, overlapping sections allow adjacent cars to yaw as they
 // follow a curve. Stop the finish trim short of the centre joint.
 const seam=halfCar(key)
 const w=seam-end+.132,c=end+w*.5
 q.box(c,landing-.047,0,w,.084,1.885,black,M.METAL)
 q.box(c,3.618,0,w,.382,2.067,black,M.MATTE)
 q.box(c,3.4115,0,w,.031,.931,ivory,M.CABIN)
 q.box(end+.096,3.39,0,.079,.012,.58,white,M.GLOW)
 for(const s of [-1,1]){
  q.box(c,2.3525,s*.795,w,2.149,.471,black)
  q.box(end+.114,2.342,s*.574,.118,2.116,.058,grey,M.METAL)
  for(let j=0;j<5;j++){
   q.box(end+.027+j*.071,2.423,s*1.038,.036,2.83,.136,0x363e44)
   q.box(end+.016+j*.071,landing+.003,s*.279,.023,.007,.555,grey,M.METAL)
  }
 }
}
