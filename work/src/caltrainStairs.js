// @ts-check
// The split-level ends are half a storey above the main entrance.
// Looking out from the lower aisle, go up on the left past the cabinet,
// turn across the landing and climb the return flight on the right.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {vestibuleTrim} from './caltrainCabinDetails.js'
import {coachFloor,upperFloor,landing,lowerEnd,upperEnd,stairStart,
 lowerSteps,upperSteps,stairSide,cabEnd,coachLength} from './caltrainLayout.js'

const steel=0xb6baba,ivory=0xe6e3da,black=0x20292d,floor=0x4a5154,edge=0xd2cdbb
const white=0xfff7e6,grey=0x878d8e,equipment=0xb5b5ab,alarm=0xbe372e

/** @param {Frame} f @param {Detail} l */
function indicator(f,l){
 f.box(0,0,0,.691,.441,.069,black,M.METAL)
 const card=pic('cal-onboard-card',286,156,(/** @type {CanvasRenderingContext2D} */ c)=>{
  c.fillStyle='#e5e7e6';c.fillRect(0,0,286,156)
  c.fillStyle='#274b64';c.fillRect(0,0,286,28)
  textFit(c,'LOCAL    •    ZONE 3',143,14,212,18,'Sans',610)
  textFit(c,'Palo Alto',143,56,241,29,'Sans',680,'#1c3e52')
  c.fillStyle='#b72837';c.fillRect(19,81,248,4)
  textFit(c,'California Avenue',143,116,250,29,'Sans',650,'#1c3e52')
 })
 f.front(0,0,.037,.627,.376,0xffffff,M.LIT,card)
 if(l===2){
  f.front(.251,-.202,.038,.017,.004,0x86cc68,M.GLOW)
  for(const x of [-.291,.291])f.disk(x,.201,.038,.006,.006,grey,M.METAL,7)
 }
}

/** @param {Frame} q @param {Detail} l @param {boolean} up */
function steps(q,l,up){
 const end=up?upperEnd:lowerEnd,n=up?upperSteps:lowerSteps
 const start=up?upperFloor:coachFloor,run=(end-stairStart)/n,rise=(landing-start)/n
 const z=(up?1:-1)*stairSide
 for(let i=0;i<n;i++){
  const x=stairStart+run*i,h=start+(i+1)*rise,nose=up?x+run:x
  const width=1.028
  // Closed stair stringers hide all wheel housings from within the car.
  q.box(x+run/2,h-.038,z,run,.076,width,floor,M.MATTE)
  q.box(x+.014,(h+start+i*rise)*.5-.034,z,.028,Math.abs(rise)+.055,width,grey,M.METAL)
  q.box(nose+.008*(up?-1:1),h-.014,z,.042,.034,width+.003,steel,M.METAL)
  q.box(nose+.036*(up?-1:1),h+.002,z,.024,.006,width-.049,i===0||i===n-1?0xdcb853:edge,M.MATTE)
  if(l===2)for(let j=0;j<3;j++)q.box(nose+(.067+j*.015)*(up?-1:1),h+.003,z,.006,.005,width-.081,black)
  const top=h-.076,base=up?landing-.247:.502
  if(top>base)q.box(x+run*.5,(top+base)/2,z,run,top-base,1.012,ivory,M.MATTE)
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

/** @param {Frame} q @param {Detail} l */
export function stairwell(q,l){
 steps(q,l,false)
 steps(q,l,true)
 const low=stairStart,mid=lowerEnd,top=upperEnd
 // Cabinets below the return flight and along the stringers.
 q.box(low+.117,1.477,.677,.234,1.86,1.342,ivory,M.MATTE)
 q.box((low+mid)/2,1.631,-1.215,mid-low,2.147,.288,ivory,M.MATTE)
 q.box((low+mid)/2,1.596,0,mid-low,2.084,.087,ivory,M.MATTE)
 q.box((low+top)/2,1.152,1.214,top-low,1.184,.279,ivory,M.MATTE)
 q.box((low+top)/2,.821,.589,top-low,.632,1.207,equipment,M.MATTE)
 q.box((low+mid)/2,.606,-.681,mid-low,.14,1.358,equipment,M.MATTE)
 q.box((mid+top)/2,landing-.106,-.672,top-mid,.212,1.373,floor,M.MATTE)
 // A low partition between flights with the information panel over the
 // approach and an unobstructed turn at the far end.
 q.box((low+top)/2,1.524,0,top-low,.878,.081,ivory,M.MATTE)
 q.box((low+mid)/2,3.076,.003,mid-low,.916,.075,ivory,M.MATTE)
 q.box(low+.069,3.55,-.673,.138,1.825,1.337,ivory,M.MATTE)
 q.box(low-.021,2.771,-.63,.071,.178,1.248,grey,M.METAL)
 q.box(low-.009,3.111,-.606,.026,.449,.746,equipment,M.MATTE)
 const upper=q.sub(low-.047,-.649,pi/2,3.989)
 indicator(upper,l)
 indicator(q.sub(low-.048,.646,pi/2,2.149),l)
 const back=q.sub(low+.144,-.64,-pi/2)
 back.front(0,3.206,.004,.449,.143,0xb62527,M.MATTE)
 if(l===2){
  sign(back,0,3.207,.009,.37,.085,'EXIT',white,'Narrow',660,3,true)
  vestibuleTrim(q)
  sign(upper,0,-.461,.039,.467,.055,'LOWER LEVEL',black,'Narrow',720,1)
  for(const v of [-1,1]){
   q.box(low+.106,3.301,.553+v*.524,.06,1.261,.061,steel,M.METAL)
   q.pole(low-.229,.555+v*.523,upperFloor,1.211,.021,steel,M.CHROME,.021,9)
   q.pipe([low-.229,3.865,.555+v*.523],[low+.109,3.865,.555+v*.523],.021,steel,M.CHROME,.021,9)
  }
  for(let i=0;i<9;i++)q.box(low-.027,3.013+i*.025,-.592,.018,.009,.539,grey,M.METAL)
  for(let i=0;i<2;i++)q.box(low+.329+i*.663,3.665,-1.307,.345,.088,.118,white,M.GLOW)
 }
}

/** @param {Frame} q @param {Detail} l @param {boolean} cab */
export function endLanding(q,l,cab){
 const end=cab?cabEnd:12.613,run=end-upperEnd
 q.box(upperEnd+run/2,landing-.104,0,run,.208,2.818,floor,M.MATTE)
 q.box(upperEnd+run/2,.769,0,run,.666,2.683,equipment,M.MATTE)
 q.box(upperEnd+run/2,3.964,0,run,.548,2.799,ivory,M.MATTE)
 q.box(upperEnd+run/2,4.449,0,run,.422,2.754,ivory,M.MATTE)
 const fascia=q.sub(upperEnd,0,pi/2)
 fascia.box(0,4.139,.012,2.713,.806,.048,0xdfdfd8,M.MATTE)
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
  q.box(upperEnd+run/2,3.677,s*.484,run,.042,.056,white,M.GLOW)
  q.box(upperEnd+run/2,3.66,s*1.278,run,.209,.149,0xd7d6cd,M.MATTE)
  q.box(upperEnd+run/2,landing+.066,1.305*s,run,.135,.09,grey,M.METAL)
  q.box(end-.036,2.414,.977*s,.121,2.618,.819,ivory,M.MATTE)
  q.box(end-.084,2.383,.567*s,.106,2.228,.056,grey,M.METAL)
  if(l===2)q.pipe([end-.161,1.584,s*.637],[end-.161,2.865,s*.637],.019,steel,M.CHROME,.019,9)
 }
 q.box(end-.042,3.922,0,.164,1.019,2.961,ivory,M.MATTE)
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
 const seam=coachLength*.5
 const w=seam-end+.132,c=end+w*.5
 q.box(c,landing-.047,0,w,.084,1.885,black,M.METAL)
 q.box(c,3.618,0,w,.382,2.067,black,M.MATTE)
 q.box(c,3.427,0,w,.031,.931,ivory,M.MATTE)
 q.box(end+.096,3.404,0,.079,.012,.58,white,M.GLOW)
 for(const s of [-1,1]){
  q.box(c,2.345,s*.795,w,2.214,.471,black)
  q.box(end+.114,2.342,s*.574,.118,2.116,.058,grey,M.METAL)
  for(let j=0;j<5;j++){
   q.box(end+.027+j*.071,2.423,s*1.038,.036,2.83,.136,0x363e44)
   q.box(end+.016+j*.071,landing+.003,s*.279,.023,.007,.555,grey,M.METAL)
  }
 }
}
