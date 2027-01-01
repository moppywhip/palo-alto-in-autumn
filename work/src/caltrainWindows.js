// @ts-check
// Openings are built through both skins. Lower and upper window bands
// end at different stations along the car. The high-level doors are
// sealed, with a small working window beside the mid-level seats.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {pi,cos,sin,M} from './palette.js'
import {tintedPane} from './shuttleCabin.js'
import {bodyEnd,carBay,upperFloor,slidingStep,bikeCar,coachWindows,cabExtension,bayTable,bayWidth} from './caltrainLayout.js'
import {doorHardware,gasket} from './caltrainCabinDetails.js'
import {bikeMark} from './caltrainDecals.js'

const white=0xf2f2ef,lining=0xebe9e3,black=0x171c21,seal=0x24282d
const sill=0x9da3a6,slate=0x51575c,red=0xc72729

/** @param {Frame} f @param {number} x @param {number} y
 * @param {number} w @param {number} h @param {number} [paint] */
function panel(f,x,y,w,h,paint=white){
 f.box(x,y,1.425,w,h,.147,paint,M.VEHICLE_PAINT)
 // The liner is a few millimetres proud of the opening reveal.
 f.sub(0,0,pi).front(-x,y,-1.349,w,h,lining,M.CABIN)
}

/** @param {Frame} f @param {Detail} l @param {number} x @param {number} y
 * @param {number} w @param {number} h @param {boolean} [square] */
function windowPane(f,l,x,y,w,h,square=false){
 const r=square?.115:.082
 tintedPane(f,x,y,1.455,w,h,.425)
 for(const s of [-1,1]){
  f.box(x+s*(w/2-.027),y,1.423,.054,h,.165,black,M.MATTE)
  f.box(x,y+s*(h/2-.029),1.422,w,.058,.169,black,M.MATTE)
  if(l===2){
   f.front(x,y+s*(h/2-.042),1.508,w-.135,.009,slate,M.VEHICLE_PAINT)
   const inside=f.sub(0,0,pi)
   inside.front(-x,y+s*(h/2-.047),-1.336,w-.131,.015,seal,M.MATTE)
  }
 }
 if(l===2){
  gasket(f,x,y,1.507,w-.078,h-.079,r)
  const reverse=f.sub(0,0,pi)
  gasket(reverse,-x,y,-1.333,w-.078,h-.079,r)
  gasket(reverse,-x,y,-1.331,w+.002,h+.002,r+.046,lining)
 }
}

// Raised black bonding strip linking the windows. The shorter end
// lights sit in the same strip over each entrance. Keep the glass open
// between mullions, even in the view from the adjacent track.
/** @param {Frame} f @param {number[][]} layout @param {number} y @param {number} h */
export function glassBand(f,layout,y,h){
 const z=1.505
 for(let i=1;i<layout.length;i++){
  const [x,w]=layout[i-1],[X,W]=layout[i]
  const a=x+w/2,b=X-W/2
  f.front((a+b)*.5,y,z,b-a+.006,h,black,M.VEHICLE_PAINT)
 }
 for(const s of [-1,1]){
  const [x,w]=layout[s<0?0:layout.length-1]
  const a=x+s*w*.5,r=.133,d=w<1?.392:.084
  // Round the outside of the end panel on the same plane as the strip.
  const radius=Math.min(d,r)
  if(d>radius)f.front(a+s*(d-radius)/2,y,z,d-radius+.006,h,black,M.VEHICLE_PAINT)
  /** @param {number} t */
  const row=t=>{
   const u=a+s*(d-radius+radius*sin(t))
   return {u,v:h*.5-radius+radius*cos(t)}
  }
  for(let i=0;i<4;i++){
   const p=row(i*pi/8),q=row((i+1)*pi/8)
   const l=s>0?p:q,b=s>0?q:p
   f.b.quad(f.p(l.u,y-l.v,z),f.p(b.u,y-b.v,z),f.p(b.u,y+b.v,z),f.p(l.u,y+l.v,z),black,M.VEHICLE_PAINT)
  }
 }
}

/** @param {Frame} f @param {Detail} l @param {number[][]} layout
 * @param {number} half @param {number} y @param {number} h */
function windows(f,l,layout,half,y,h){
 glassBand(f,layout,y,h)
 let edge=-half
 for(const [x,w] of layout){
  const next=x-w*.5
  panel(f,(edge+next)*.5,y,next-edge,h)
  windowPane(f,l,x,y,w,h,w<1)
  edge=x+w*.5
 }
 panel(f,(edge+half)*.5,y,half-edge,h)
 for(const s of [-1,1])
  f.box(0,y+s*(h/2+.036),1.343,2*half-.016,.065,.058,lining,M.CABIN)
}

/** @param {Frame} f @param {Detail} l @param {number} key @param {number} side */
function saloonWall(f,l,key,side){
 const {stairStart,doorAt}=carBay(key),halfLower=doorAt-.81
 // Grey skirt, narrow red waist line, white centre, red roof fascia.
 panel(f,0,.828,halfLower*2,.746)
 panel(f,0,2.427,halfLower*2,.59)
 f.front(0,.742,1.502,halfLower*2,.573,slate,M.VEHICLE_PAINT)
 f.front(0,1.097,1.503,halfLower*2,.142,red,M.VEHICLE_PAINT)
 f.box(0,.699,1.306,halfLower*2,.278,.09,0x929493,M.METAL)
 if(l===2)for(let i=0;i<5;i++)f.box(0,.663+i*.026,1.257,halfLower*2-.069,.013,.009,slate)
 windows(f,l,coachWindows(key,side,false),halfLower,1.6665,.931)
 panel(f,0,3.042,2*stairStart,.64)
 panel(f,0,4.38,2*stairStart,.204,red)
 const band=coachWindows(key,side,true)
 const stop=band[band.length-1][0]+.418
 for(const s of [-1,1])f.front(s*(stop+stairStart)*.5,4.029,1.502,stairStart-stop,.498,red,M.VEHICLE_PAINT)
 windows(f,l,band,stairStart,3.82,.916)
 if(l===2){
  f.front(0,4.301,1.512,2*stairStart-.019,.018,red,M.VEHICLE_PAINT)
  f.front(0,3.163,1.502,2*stairStart-.027,.033,0xe2e4e3,M.VEHICLE_PAINT)
  f.front(0,2.824,1.502,2*stairStart-.035,.022,0xd9dbd9,M.VEHICLE_PAINT)
  const inner=f.sub(0,0,pi)
  inner.front(0,upperFloor+.086,-1.344,2*stairStart-.12,.166,0x8a8d8b,M.METAL)
 }
}

// A second, sealed opening beside the stairs would serve a high platform.
// Only the lower central doors retract when the train calls at a station.
/** @param {Frame} f @param {Detail} l @param {number} sign @param {boolean} cab @param {number} key */
function endWall(f,l,sign,cab,key){
 const {stairStart,highDoor,doorAt}=carBay(key)
 const bike=key===bikeCar
 // Close the reveal between the fixed jamb and the first stair.
 const jamb=doorAt+.81
 panel(f,sign*(jamb+stairStart)/2,1.5885,stairStart-jamb,2.267)
 f.front(sign*(jamb+stairStart)/2,.742,1.502,stairStart-jamb,.573,slate,M.VEHICLE_PAINT)
 f.front(sign*(jamb+stairStart)/2,1.097,1.503,stairStart-jamb,.142,red,M.VEHICLE_PAINT)
 const end=cab?10.197+cabExtension:bodyEnd(key),w=end-stairStart,c=sign*(stairStart+w/2)
 const x=sign*highDoor,span=.887
 const a=sign*x-span/2,b=a+span
 panel(f,c,1.1675,w,1.425)
 panel(f,c,3.635,w,1.694)
 panel(f,sign*(stairStart+a)/2,2.334,a-stairStart,.908)
 if(bike){
  const left=bayTable-bayWidth/2,right=bayTable+bayWidth/2
  panel(f,sign*(b+left)/2,2.334,left-b,.908)
  windowPane(f,l,sign*bayTable,2.334,bayWidth,.908,true)
  panel(f,sign*(right+end)/2,2.334,end-right,.908)
 }else panel(f,sign*(b+end)/2,2.334,end-b,.908)
 windowPane(f,l,x,2.334,span,.908,true)
 f.front(c,4.132,1.502,w,.702,red,M.VEHICLE_PAINT)
 f.front(c,.742,1.502,w,.573,cab?white:slate,M.VEHICLE_PAINT)
 if(!cab)f.front(c,1.097,1.503,w,.142,red,M.VEHICLE_PAINT)
 else{
  // The red side of the cab sweeps down into the white lower panel.
  const p=(/** @type {number} */ u,/** @type {number} */ h)=>f.p(sign*(u+cabExtension),h,1.51)
  const pts=/** @type {const} */ ([p(9.19,3.79),p(10.072,1.23),p(10.203,1.23),p(10.203,3.79)])
  for(const [y,h,color] of [[.74025,.5705,slate],[1.096,.141,red]])
   f.front(sign*(stairStart+7.755+cabExtension)/2,y,1.512,7.755+cabExtension-stairStart,h,color,M.VEHICLE_PAINT)
  for(let j=0;j<12;j++){
   const u=7.755+cabExtension+j*.047,y=1.015-.047*j
   f.front(sign*(u+.0235),(.45+y)/2,1.513,.047,y-.45,slate,M.VEHICLE_PAINT)
   f.front(sign*(u+.0235),y+.076,1.514,.047,.152,red,M.VEHICLE_PAINT)
  }
  const [a,b,c,d]=pts
  if(sign>0)f.b.quad(a,b,c,d,red,M.VEHICLE_PAINT)
  else f.b.quad(d,c,b,a,red,M.VEHICLE_PAINT)
 }
 const W=1.517,Y=2.311,H=2.184
 for(const s of [-1,1]){
  f.front(x+s*W*.5,Y,1.507,.018,H,seal,M.VEHICLE_PAINT)
  f.front(x,Y+s*H*.5,1.507,W,.014,seal,M.VEHICLE_PAINT)
 }
 f.front(x,Y-H*.5+.025,1.508,W-.018,.036,0xedbd43,M.VEHICLE_PAINT)
 if(l===2){
  f.front(x,1.782,1.505,.371,.096,red,M.VEHICLE_PAINT)
  f.front(x,1.701,1.506,.328,.04,slate,M.VEHICLE_PAINT)
  for(const s of [-1,1])for(let j=0;j<6;j++)f.front(x+s*.693,1.509+j*.319,1.509,.027,.034,sill,M.METAL)
  if(!cab){
   for(let j=0;j<6;j++)f.front(sign*11.63,1.478+j*.038,1.507,.645,.019,slate,M.METAL)
  }
 }
}

/** @param {Frame} f @param {Detail} l @param {number} x @param {boolean} bike */
function doorway(f,l,x,bike){
 f.box(x,2.623,1.421,1.643,.204,.189,black,M.METAL)
 f.box(x,2.591,1.31,1.602,.114,.217,lining,M.CABIN)
 f.box(x,2.519,1.358,1.444,.025,.066,0xfff5df,M.GLOW)
 f.box(x,.506,1.519,1.809,.078,.134,sill,M.METAL)
 f.box(x,.561,1.315,1.44,.012,.417,0xf2bf32,M.MATTE)
 f.box(x,slidingStep-.036,1.52,1.378,.052,.214,sill,M.METAL)
 f.box(x,slidingStep-.005,1.567,1.363,.01,.107,0xf4bd41,M.MATTE)
 for(const s of [-1,1]){
  f.box(x+s*.784,1.547,1.427,.072,1.988,.171,seal,M.MATTE)
  f.box(x+s*.79,1.542,1.305,.085,1.976,.121,lining,M.CABIN)
  f.pipe([x+s*.769,1.08,1.212],[x+s*.769,2.021,1.212],.019,sill,M.CHROME,.019,7)
  for(const y of [1.08,2.021])f.box(x+s*.769,y,1.267,.046,.048,.126,sill,M.CHROME)
  // Keep every vertex of one leaf inside the moving volume, including
  // seals and the reverse face. The opposite side stays closed.
  const j=x+.397*s
  const half=f.sub(j,0)
  /** @param {number} u @param {number} y @param {number} w @param {number} h */
  const skin=(u,y,w,h)=>{
   half.box(u,y,1.563,w,h,.034,white,M.VEHICLE_PAINT)
   half.front(u,y,1.538,w,h,lining,M.CABIN)
  }
  skin(0,.918,.778,.718)
  skin(0,2.536,.778,.243)
  for(const v of [-1,1])skin(v*.318,1.845,.142,1.142)
  tintedPane(f,j,1.846,1.558,.5,1.146,.444)
  for(const v of [-1,1]){
   half.box(.247*v,1.846,1.561,.044,1.152,.042,black)
   half.box(0,1.846+.552*v,1.561,.513,.052,.042,black)
  }
  half.front(-s*.374,1.602,1.584,.037,2.084,black)
  if(s>0){
   half.disk(-.308,2.142,1.586,.046,.046,seal,M.MATTE,12)
   half.disk(-.308,2.142,1.589,.03,.03,0x641b20,M.METAL,10)
   half.disk(-.308,2.248,1.586,.048,.048,seal,M.MATTE,12)
   half.disk(-.308,2.248,1.589,.029,.029,0x293136,M.GLASS,10)
  }
  if(bike)half.front(0,1.794,1.591,.439,.415,0xffffff,M.SIGN,bikeMark())
  if(l===2)doorHardware(f,j,s)
 }
}

/** @param {Frame} q @param {Detail} l @param {number} key @param {boolean} cab */
export function coachWalls(q,l,key,cab){
 for(const s of [-1,1]){
  const f=q.sub(0,0,s>0?0:pi)
  saloonWall(f,l,key,s)
  for(const d of [-1,1]){
   endWall(f,l,d,cab&&s===d,key)
   doorway(f,l,d*carBay(key).doorAt,key===bikeCar)
  }
 }
}
