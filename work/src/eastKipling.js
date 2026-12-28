// 425–429 University, 450 Kipling. Supersedes the scanner's image of the
// site under construction. The two upper floors have independent setbacks.
import {Frame} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {sign} from './atlas.js'
import {iron,paper} from './millwork.js'
import {sides,openings,wall} from './eastMasonry.js'
import {canopy,shopfront,fins,alloy,smoke} from './kiplingGlass.js'
import {service429} from './kiplingLane.js'
import {terraces} from './kiplingTerrace.js'
import {origin429,W,D,floors} from './university429Plan.js'

const pale=0xe8d1b0,stone=0xe4c9a6,cream=0xe3dcd3
const [,,office]=floors
const streetBays=[
 [.209,5.986],[6.61,12.217],[12.864,13.607],[14.193,16.211],
 [16.808,17.546],[18.193,23.801],[24.424,W-.104]
]
const sideBays=[[.091,5.96],[6.564,12.218],[12.83,18.313],[18.943,20.939]]
function soffit(f,l,x,z,Y=4.017){
 if(!l)return
 f.pole(x,z,Y-.031,.032,.137,0x7e7972,M.METAL,.134,11)
 f.pole(x,z,Y-.038,.011,.106,0xe8e4cd,M.GLOW,.105,11)
}
function addresses(f,l){
 for(let s of sides){
  const v=f.sub(15.203+s*2.003,.013)
  v.box(0,1.867,0,.429,.281,.029,paper,M.STONE)
  sign(v,0,1.871,.017,.286,.104,s>0?'429':'425',iron,'Sans',560,5)
  if(l===2){
   for(let i of sides)for(let Y of [1.769,1.963])v.disk(i*.181,Y,.018,.011,.011,smoke,M.METAL,6)
   v.front(0,1.842,.019,.406,.007,0xb8af9c)
  }
 }
}
// Pin holes and changes of pour continue over the large piers between
// bays. The narrow vertical channels either side of the foyer run much
// higher than the top edges of the storefronts.
function joints(f,l,w,bays){
 if(l!==2)return
 for(let [i,[a,b]]of bays.entries()){
  if(!i)continue
  const x=(a+bays[i-1][1])/2,W=a-bays[i-1][1]
  for(let j=0;j<7;j++){
   const y=1.13*j+.409
   for(let s of sides)f.disk(x+s*.111,y,.003,.015,.015,0xb49976,M.MATTE,7)
   f.front(x,y+.551,.002,W,.009,0xad9479)
  }
 }
 for(let i=0,n=Math.round(w/1.811);i<n;i++){
  const x=w*(i+.5)/n
  f.disk(x,4.507,.003,.016,.016,0xb79977,M.MATTE,7)
  f.disk(x,7.998,.003,.014,.014,0xb79977,M.MATTE,7)
  if(i%2)f.front(x+.104,4.554,.002,.011,1.029,0xb69e83)
 }
}
function entrance(v,l,cut,door,foyer,permit=false){
 if(cut){
  fins(v,l,1,false,0,0x474a4a)
  return
 }
 shopfront(v,l,door,foyer,permit)
 if(!l)return
 const n=Math.round(v.w/2.4)||1
 for(let j=0;j<n;j++)soffit(v,l,v.w*((j+.5)/n-.5),.086)
}
function university(f,l){
 const cuts=streetBays.map(([a,b],i)=>[a,b,i===2||i===4?2.255:.159,4.017,.166])
 const lower=openings(f,W,0,4.572,pale,M.LIMESTONE,cuts)
 for(let [i,v]of lower.entries())entrance(v,l,i===2||i===4,true,i===3,i===5)
 // No opaque fascia above the doors. The canopy travels past the
 // intermediate columns in two separate spans, stopping at the lobby.
 canopy(f,l,6.245,12.11)
 canopy(f,l,24.223,12.227)
 addresses(f,l)
 const bays=streetBays.map(([a,b],i)=>[a,b,5.078,7.551,i===3?2.125:.132])
 bays[3]=[13.646,16.759,5.553,7.6,2.126]
 const windows=openings(f,W,4.572,office,stone,M.LIMESTONE,bays)
 for(let [i,v]of windows.entries()){
  if(i===3){
   fins(v,l,3,false,6.947,0x344b56)
   for(let s of sides)soffit(v,l,s*.618,1.054,7.594)
   v.box(0,5.612,2.019,v.w,.082,.173,0xe8dac7,M.STONE)
  }else if(i===2||i===4)fins(v,l,1,false,0,0x404c4e)
  else fins(v,l,3,true)
 }
 joints(f,l,W,streetBays)
}
function kipling(f,l){
 const opening=21.283
 const lower=openings(f,opening,0,4.572,pale,M.LIMESTONE,
  sideBays.map(([a,b])=>[a,b,.157,4.021,.164]))
 for(let [i,v]of lower.entries())entrance(v,l,false,i===3,false)
 canopy(f,l,9.328,18.389)
 const upper=openings(f,opening,4.572,office,stone,M.LIMESTONE,
  sideBays.map(([a,b])=>[a,b,5.077,7.552,.137]))
 for(let [i,v]of upper.entries())fins(v,l,i===3?1:3,true)
 joints(f,l,opening,sideBays)
 const L=opening+.015,T=23.588,E=26.834,R=D-.978
 wall(f,opening,T,0,office,cream,M.LIMESTONE)
 wall(f,T,E,0,office,0x99918a,M.LIMESTONE)
 if(l){
  for(let y of [.412,1.622,2.831,4.042,5.252,6.461,7.67]){
   f.front((T+E)/2,y,.006,E-T,.021,0x746f69)
   f.front((E+L)*.5,y+.331,.004,E-L,.008,0xb5a89b)
  }
  f.front(T,4.087,.009,.027,8.18,0x847769)
  f.front(E,4.09,.006,.031,8.18,0x6c6561)
 }
 const v=f.sub(E,0)
 const [door]=openings(v,R-E,0,4.572,cream,M.LIMESTONE,[[.519,4.109,.151,3.981,.194]])
 shopfront(door,l,true)
 canopy(v,l,2.312,4.069,3.077)
 const [window]=openings(v,R-E,4.572,office,cream,M.LIMESTONE,[[.558,4.074,5.113,7.644,.162]])
 fins(window,l,2,false,7.005)
 sign(v,.258,1.762,.018,.354,.135,'450',iron,'Sans',589,7)
}
// Pillars and slab behind the upper band of clear glass. These must
// continue around the corner because the two faces see through to each
// other's glazing at an oblique angle.
function unfinished(f,l){
 f.box(W/2,4.257,-15.006,W-.251,.395,29.829,0x8d867b,M.CONCRETE,32)
 f.flat(W/2,.142,-15.837,W-.268,31.571,0x898172,M.CONCRETE)
 f.front(14.936,2.109,-25.721,29.172,4.226,0x696158,M.CONCRETE)
 f.sub(22.581,-21.307,pi).front(3.355,2.207,0,8.652,4.227,0x847a6c,M.CONCRETE)
 f.sub(21.522,-20.887,-pi/2).front(5.481,2.021,0,11.782,4.231,0x645f59,M.CONCRETE)
 f.sub(15.219,-1.041).front(0,2.065,0,3.706,4.114,0x635f55,M.STONE)
 if(!l)return
 const R=rng(65774)
 for(let X of [6.325,17.87,24.138,29.716]){
  for(let u of [1.528,8.908,17.963])f.box(X,2.091,-u,.381,4.121,.44,0x817b72,M.CONCRETE,15)
  for(let i=0;i<2;i++){
   let x=X-.634+i*.127
   f.pipe([x,3.883,-.661],[x,3.883,-18.417],.044,smoke,M.METAL,.044,6)
  }
 }
 for(let i=0;i<5;i++){
  const z=-3.361-i*4.81
  f.box(W/2,3.854,z,W-1.022,.414,.384,0x878071,M.CONCRETE)
  f.box(W/2,3.344,z+.301,W-1.036,.103,.092,0x6a6662,M.METAL)
  if(l===2)for(let j=0;j<8;j++){
   const x=R.b(1,W-1)
   f.pole(x,z+.301,3.362,.781,.013,alloy,M.METAL,.013,5,false)
  }
 }
}
export function kiplingPost(b,r,l){
 const f=new Frame(b,...origin429)
 unfinished(f,l)
 university(f,l)
 kipling(f.sub(W,0,-pi/2),l)
 service429(f,l)
 terraces(f,l)
}
