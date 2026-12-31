// The centre car carries a real lower deck. All openings line up with the
// original vehicle, including the animated door leaves in autumn.metal.
// Vehicle coordinates are longitudinal x, up y, right z from rail head.
import {M,pi,abs,max,min} from './palette.js'
import {sign,textFit,pic} from './atlas.js'
import {tintedPane} from './shuttleCabin.js'
import {passengerSeat} from './caltrainSeats.js'
import {gasket,doorHardware,divider,vestibuleTrim} from './caltrainCabinDetails.js'
export const coachFloor=.704,doorAt=6.318,windowPlace=3.53,windowSide=1.106
const shell=0xf0f1ef,claret=0xc42225,trim=0x2f363d,black=0x181e23,steel=0x959c9f
const inside=0xe3dfd5,belt=0xc8c3b5,glass=0x779195

// Split the body at both vestibules and window sills. The opaque
// service panels hide the stairwells and end sections above the bogies.
export function openShell(f,l){
 f.box(0,3.632,0,25.226,1.259,2.997,shell,58)
 f.box(0,.665,0,25.226,.073,2.997,steel,M.METAL)
 f.box(0,.693,0,16.605,.022,2.917,0x4d5050,M.MATTE)
 f.box(0,2.948,0,15.625,.169,2.935,inside,M.MATTE)
 f.box(0,2.852,0,14.276,.041,2.538,0xf2eee2,M.MATTE)
 for(let s of [-1,1]){
  const side=f.sub(0,0,s>0?0:pi)
  side.box(9.874,1.85,0,5.478,2.352,2.997,shell,58,55)
  side.box(0,1.015,1.447,11.043,.77,.103,shell,58)
  side.box(0,2.682,1.447,11.043,.704,.103,shell,58)
  side.box(0,1.014,1.373,11.013,.683,.063,inside,M.MATTE)
  side.box(0,2.593,1.372,11.013,.471,.068,inside,M.MATTE)
  side.box(0,.819,1.313,10.999,.226,.067,0x8c9093,M.METAL)
  side.box(0,.725,1.274,10.987,.042,.026,0x3a4142)
  for(let j=-3;j<=3;j++){
   const x=j*1.765
   const h=min(5.502,abs(x)+.819),lo=max(-.819,abs(x)-.819)
   const w=h-lo,u=(j<0?-1:1)*(lo+h)/2
   const y=1.866
   tintedPane(side,u,y,1.43,w,.944,.453)
   if(l===2){
    gasket(side,u,y,1.513,w-.089,.866,.088)
    gasket(side.sub(0,0,pi),-u,y,-1.349,w-.089,.866,.088)
   }
   for(const s of [-1,1]){
    side.box(u+s*(w*.5-.015),y,1.432,.061,.989,.164,black)
    side.box(u,y+s*.459,1.432,w,.054,.162,black)
    side.box(u,y+s*.495,1.379,w,.044,.167,inside,M.MATTE)
   }
   if(j<3)side.box(x+.8825,1.865,1.431,.132,1.048,.148,trim,58)
   if(l===2&&j<3)side.box(x+.8825,1.874,1.341,.149,1.043,.043,inside,M.MATTE)
  }
  side.box(0,1.342,1.466,10.968,.032,.096,trim,M.METAL)
  side.box(0,2.394,1.466,10.968,.044,.096,trim,M.METAL)
  for(const [t,w] of [[0,11.04],[-9.876,5.474],[9.876,5.474]]){
   side.front(t,.841,1.504,w,.428,claret,58)
   side.front(t,1.132,1.504,w,.125,trim,58)
   side.front(t,.669,1.511,w,.069,black,58)
  }
  for(const s of [-1,1])door(side,s*doorAt,l)
 }
}
function door(q,x,l){
 q.box(x,2.919,1.415,1.638,.199,.194,black,M.METAL)
 q.box(x,2.826,1.307,1.613,.113,.218,inside,M.MATTE)
 q.box(x,2.759,1.357,1.444,.025,.066,0xfff0d4,M.GLOW)
 q.box(x,.661,1.518,1.822,.079,.136,steel,M.METAL)
 q.box(x,.706,1.278,1.436,.011,.445,0xeba933,M.MATTE)
 q.box(x,.427,1.514,1.378,.049,.213,steel,M.METAL)
 q.box(x,.452,1.571,1.363,.014,.087,0xf4bd41)
 for(const s of [-1,1]){
  q.box(x+s*.779,1.757,1.437,.071,2.116,.177,trim,M.METAL)
  q.box(x+s*.795,1.731,1.319,.088,2.119,.122,inside,M.MATTE)
  q.pipe([x+s*.757,1.287,1.213],[x+s*.757,2.187,1.213],.019,steel,M.CHROME,.019,7)
  for(const y of [1.287,2.187])q.box(x+s*.757,y,1.268,.046,.048,.127,steel,M.CHROME)
  // Keep the entire leaf in the Metal sliding volume, including its
  // inside skin. A centre seam prevents sharing vertices between halves.
  const j=x+.397*s
  const panel=(dx,y,w,h)=>{
   q.box(j+dx,y,1.563,w,h,.036,claret,58)
   q.front(j+dx,y,1.538,w,h,inside,M.MATTE)
  }
  panel(0,1.106,.776,.81);panel(0,2.805,.776,.395)
  for(let v of [-1,1])panel(v*.321,2.059,.134,1.099)
  tintedPane(q,j,2.059,1.558,.508,1.112,.452)
  for(const v of [-1,1]){
   q.box(j+.252*v,2.059,1.56,.04,1.12,.042,black)
   q.box(j,2.059+.55*v,1.56,.518,.052,.042,black)
  }
  q.front(j,1.187,1.534,.767,.067,black)
  q.disk(j+s*.274,1.369,1.588,.048,.048,0xf1bf4d,M.METAL,12)
  if(l===2)doorHardware(q,j,s)
 }
}
function table(q,s){
 q.box(0,coachFloor+.707,s*.935,.553,.078,.948,0xb6b6af,M.MATTE)
 q.box(0,coachFloor+.753,s*.934,.54,.023,.927,0xd9d8cd,M.MATTE)
 q.pole(0,s*.651,coachFloor,.69,.033,steel,M.CHROME)
 q.box(0,coachFloor+.642,s*1.261,.296,.081,.164,steel,M.METAL)
}
function display(f,l){
 f.box(0,1.961,0,.619,.414,.045,trim,M.METAL)
 const card=pic('cal-onboard-card',230,137,(c,w,h)=>{
  c.fillStyle='#e5e7e6';c.fillRect(0,0,w,h)
  c.fillStyle='#274b64';c.fillRect(0,0,w,24)
  textFit(c,'LOCAL    •    ZONE 3',115,12,163,15,'Sans',610)
  textFit(c,'Palo Alto',115,47,160,25,'Sans',680,'#1c3e52')
  c.fillStyle='#b72837';c.fillRect(17,67,196,4)
  textFit(c,'California Avenue',115,98,213,24,'Sans',650,'#1c3e52')
 })
 f.front(0,1.961,.025,.552,.346,0xffffff,M.LIT,card)
 if(l<2)return
 for(const x of [-.161,.161]){
  f.box(x,1.59,.023,.237,.191,.091,belt,M.MATTE)
  f.box(x,1.614,.074,.146,.016,.01,black)
  f.box(x,1.676,.071,.107,.023,.01,steel,M.CHROME)
 }
 f.box(0,1.126,.061,.367,.414,.138,steel,M.METAL)
 f.box(0,1.234,.139,.261,.094,.029,black)
}
function vestibule(q,l){
 // The central stair is open from the end of the aisle. The side
 // equipment cabinets completely enclose the wheel housings further on.
 const r=q.sub(7.138,0,pi*.5)
 for(const s of [-1,1]){
  r.box(.982*s,1.789,-.243,.842,2.177,.64,inside,M.MATTE)
  r.box(.526*s,1.925,-1.297,.064,2.473,2.744,belt,M.MATTE)
  r.box(1.148*s,2.792,.084,.523,.188,.195,inside,M.MATTE)
  r.box(1.287*s,2.427,.102,.126,.483,.059,s>0?0xc32b1d:belt,M.METAL)
  r.beam([.477*s,1.647,.046],[.477*s,2.325,-1.133],.044,.041,steel,M.CHROME)
  r.box(.477*s,2.325,-1.757,.04,.043,1.273,steel,M.CHROME)
 }
 display(r.sub(-.928,.081),l)
 for(let i=0;i<4;i++){
  const v=coachFloor+.165*(i+1)
  r.box(0,v-.092,-i*.293-.146,1.032,.185,.298,0x3d4247,M.MATTE)
  r.box(0,v-.021,-i*.293,1.028,.044,.035,steel,M.METAL)
 }
 r.box(0,1.219,-2.908,1.119,.294,3.509,0x454a4f,M.MATTE)
 r.box(0,2.114,-3.688,1.069,1.683,.102,inside,M.MATTE)
 r.box(0,2.218,-3.626,.87,1.256,.032,trim)
 r.front(0,2.222,-3.596,.802,1.178,glass,M.GLASS)
 r.box(0,2.82,-2.251,.302,.024,3.66,0xfff3d3,M.GLOW)
 for(const s of [-1,1])divider(q,l,s)
 if(l===2)vestibuleTrim(q)
}
export function passengerCabin(f,l){
 for(const d of [-1,1]){
  const q=f.sub(0,0,d>0?0:pi)
  vestibule(q,l)
  q.box(0,2.743,.995,14.386,.192,.713,inside,M.MATTE)
  q.box(0,2.638,.66,14.156,.061,.173,0x8f9595,M.METAL)
  q.box(0,2.6,.66,14.128,.031,.113,0xffedd4,M.GLOW)
  if(l===2){
   for(let i=-6;i<=6;i++)q.box(i*1.041,2.646,.992,.011,.016,.527,steel)
   for(let j=0;j<4;j++)q.box(0,2.641,.821+j*.021,13.976,.014,.009,0x747a7d)
   for(let j=0;j<5;j++)q.box(0,.812+.027*j,1.276,10.923,.012,.01,0x646768)
   sign(q.sub(0,0,pi),.008,2.446,-1.299,.772,.047,'EMERGENCY EXIT',0x9b3728,'Narrow',730,4)
  }
  // Pairs flanking the table face each other. The outer rows face
  // the vestibules and leave an open approach to each window seat.
  for(const t of [.808,1.734,2.639,windowPlace]){
   const facing=t<1?-1:1
   for(const s of [-1,1]){
    for(const z of [.641,windowSide])passengerSeat(q.sub(t,z*s,-facing*pi/2,coachFloor),l,s*facing)
    q.box(t-.114*facing,.983,.902*s,.102,.131,.823,steel,M.METAL)
    q.beam([t-.114*facing,.758,1.31*s],[t-.114*facing,.944,.667*s],.07,.094,steel,M.METAL)
   }
  }
  table(f,d)
  // Equipment access at the sill and anti-slip strips in the vestibule.
  for(const t of [4.712,5.836,6.738])q.box(t,.709,0,.016,.009,2.107,steel,M.METAL)
  for(const s of [-1,1])q.box(6.138,.709,s*1.051,2.855,.009,.016,steel,M.METAL)
 }
}
