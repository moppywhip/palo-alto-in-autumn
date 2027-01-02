// @ts-check
// Escobita & Miramonte. Two street faces share the high cross gable.
// Its shorter neighbours turn their copper hoods towards Miramonte.
/** @import {Batch,Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Survey} from './escobitaDrives.js' */
import {M,pi,tint} from './palette.js'
import {ring} from './willowApproachCraft.js'
import {gableX,gableZ,profileZ,walls} from './bryantNeighborsRoof.js'
import {sash} from './carpentry.js'
import {doorLight} from './porchFrame.js'
import {downspout,sconce} from './woodwork.js'
import {grille} from './courtMetal.js'
import {fitEscobita,approach} from './escobitaDrives.js'
import {copperLight,leaded,vent} from './escobitaCopper.js'
import {escobitaStreet} from './escobitaYards.js'
import {court,perimeter} from './miramonteGarden.js'

const ivory=0xebdebe,straw=0xd1c199,walnut=0x493c30,iron=0x423e30,
 tile=0x625b51,brick=0xa25b40,glass=0x728081
const a=58.72,b=66.116,c=68.978,e=74.349,z=-20.816,door=-22.797,
 returnZ=-23.653,end=-36.663,center=62.827,entry=(b+c)/2,base=2.994
const outline=[a,z,b,z,b,door,c,door,c,returnZ,e,returnZ,e,-27.772,
 e-1.616,-27.772,e-1.616,-32.522,e,-32.522,e,end,
 61.113,end,61.113,-25.575,a,-25.575]
const drive=approach(1,outline)
const roof={color:ivory,roof:tile,trim:walnut,gutter:0x5c4d40,material:M.STUCCO}
const frontRoof=[[58.375,3.04],[center,7.319],[65.474,4.884],[67.402,3.564],[69.196,3.139]]
const archW=1.864

/** @param {Frame} f @param {Detail} l */
function entryArch(f,l){
 const q=f.sub(entry,z),w=archW/2,bay=c-b,post=(bay-archW)/2
 // Elongated gable runs down over the portal, with a plaster soffit
 // between the recessed door and the arch. Leave the opening hollow.
 for(const s of [-1,1]){
  q.box(s*(w+post/2),(base+.114)/2,-.25,post,base-.114,.501,ivory,M.STUCCO)
  q.box(s*(w+.078),1.317,-.233,.176,2.376,.564,straw,M.STONE)
  q.box(s*(w+.078),2.396,-.23,.226,.112,.641,straw,M.STONE)
 }
 const n=l?18:8
 for(let i=0;i<n;i++){
  const x=w*(2*i/n-1),X=w*(2*(i+1)/n-1)
  const y=2.416+.346*(1-(x/w)**2),Y=2.416+.346*(1-(X/w)**2)
  q.b.quad(q.p(x,y,0),q.p(X,Y,0),q.p(X,base,0),q.p(x,base,0),ivory,M.STUCCO)
  q.b.quad(q.p(x,y,-.494),q.p(X,Y,-.494),q.p(X,Y,0),q.p(x,y,0),straw,M.STUCCO)
  if(l)q.beam([x,y+.044,.027],[X,Y+.044,.027],.088,.059,straw,M.STONE)
 }
 q.box(0,2.937,-1.204,bay,.11,1.634,0xc6af89,M.STUCCO)
 q.box(bay/2-.169,1.531,-1.192,.338,2.91,1.661,ivory,M.STUCCO)
 doorLight(f.sub(entry,door),0,.469,0x744126,walnut,l,0)
 if(l){
  sconce(f,entry+.813,1.92,door+.064,l)
  q.pole(0,-.963,2.528,.361,.022,iron,M.IRON)
  q.box(0,2.419,-.963,.156,.216,.156,0xffdfa1,M.GLASS)
  for(const h of [2.548,2.289])q.box(0,h,-.963,.214,.055,.214,iron,M.IRON)
 }
}

/** @param {Frame} f @param {Detail} l */
function stack(f,l){
 const q=f.sub(58.447,-22.759)
 q.box(0,1.237,0,.922,2.341,1.666,brick,M.BRICK)
 q.box(.033,2.642,0,.849,.493,1.368,brick,M.BRICK)
 q.box(.083,4.423,0,.728,3.364,1.194,brick,M.BRICK)
 q.box(.083,6.008,0,.853,.238,1.332,brick,M.BRICK)
 q.box(.083,6.143,0,.919,.076,1.409,straw,M.STONE)
 for(const s of [-1,1]){
  q.pole(.076,.289*s,6.154,.453,.165,0xa05b3b,M.STONE,.142)
  q.pole(.076,.289*s,6.548,.093,.189,0xb76e4c,M.STONE)
  if(l)q.pole(.076,.289*s,6.636,.012,.136,0x3c3028,M.STONE)
 }
}

/** @param {Frame} f @param {Detail} l */
function escobita(f,l){
 profileZ(f,l,roof,-25.913,-20.412,-25.575,z,a,c,base,frontRoof)
 const q=f.sub(center,z)
 vent(q,l,6.032,.924)
 copperLight(q,l,true)
 for(const x of [59.887,65.344]){
  const p=f.sub(x,z)
  leaded(p,l,.825,1.949,1.732,1)
  p.box(0,2.933,.106,1.281,.141,.372,walnut,M.PLANK)
  if(l)for(const s of [-1,1])
   p.beam([s*.436,2.839,.242],[s*.436,2.697,.052],.083,.075,walnut,M.PLANK)
 }
 const wide=f.sub(71.77,returnZ)
 leaded(wide,l,2.024,1.819,1.773,3)
 wide.box(0,2.871,.184,2.432,.13,.453,walnut,M.PLANK)
 downspout(wide,2.443,.073,2.931,walnut,l,.476)
 stack(f,l)
 entryArch(f,l)
}

/** @param {Frame} f @param {Detail} l */
function balcony(f,l){
 const q=f.sub(e-1.616,-30.147,-pi/2)
 // A recessed upper floor. The small hoods below the two side
 // gables project beyond it, with a light iron bridge between them.
 q.box(0,3.001,.616,3.742,.221,1.434,ivory,M.STUCCO)
 q.box(0,3.136,.692,3.896,.108,1.451,straw,M.STONE)
 grille(q.sub(0,1.359),l,3.647,3.19,4.141,0,iron)
 for(const s of [-1,1]){
  grille(q.sub(1.826*s,.671,s*pi/2),l,1.376,3.19,4.141,0,iron)
  sash(q,s*.488,4.275,.026,.866,2.161,1,0xe8d9b8,l,-2,glass)
  q.box(s*1.414,2.754,.437,.209,.347,.993,straw,M.STONE)
  if(l){
   q.beam([s*1.414,2.286,.077],[s*1.414,2.814,.872],.158,.146,straw,M.STONE)
   sconce(q,s*1.259,4.892,.13,l)
  }
 }
 q.box(0,5.512,.161,2.533,.102,.461,ivory,M.STONE)
 q.box(0,5.456,.221,2.334,.078,.281,straw,M.STONE)
 sash(q,0,1.666,.013,2.397,1.861,3,walnut,l,-2,glass)
 vent(q,l,6.465,.614)
}

/** @param {Frame} f @param {Detail} l */
function miramonte(f,l){
 const p={...roof,spring:base}
 // The lower roof planes continue behind the high gable. Its wall
 // starts above their valleys and carries on down to the gallery deck.
 const south=-26.183,north=-34.317
 gableX(f,l,{...p,inset:.449},64.255,-29.164,e+.37,-23.202,3.052,5.476,64.498,e)
 // Returns over the low passage stay between 3.1 and 3.4 metres
 // in the survey. The high cross gable begins just beyond its roof.
 gableZ(f,l,{...p,inset:.371},60.742,-32.953,64.686,-25.313,3.121,3.352,null,null)
 gableX(f,l,{...p,inset:.425},63.817,-32.924,e-1.346,-27.347,3.12,3.717,null,null)
 gableX(f,l,{...p,inset:.419},60.694,-37.082,e+.334,-31.552,3.042,5.274,61.113,e)
 gableX(f,l,{...p,inset:.362},64.142,north,e-1.387,south,4.523,7.318,64.504,e-1.616)
 // Side returns below the upper room, set back under the flashing.
 for(const [d,sgn] of [[south,1],[north,-1]]){
  const face=f.sub(68.6185,d-sgn*.362,sgn>0?0:pi)
  face.front(0,3.824,0,8.229,1.66,ivory,M.STUCCO)
 }
 const dorm=f.sub(67.194,-25.553)
 dorm.box(0,5.098,-1.484,3.981,.722,3.135,ivory,M.STUCCO,15)
 gableZ(dorm,l,{...roof,spring:5.435,inset:.309},-2.311,-3.019,2.311,.348,5.324,7.042,null,.086)
 vent(dorm.sub(0,.091),l,6.085,.587)
 for(const [d,y]of [[-26.183,4.565],[-34.317,4.345]]){
  const q=f.sub(e,d,-pi/2)
  copperLight(q,l,false)
  vent(q,l,y,.781)
 }
 balcony(f,l)
 const rear=f.sub(67.701,end,pi)
 for(const x of [-4.856,-1.876,2.882,4.859])
  sash(rear,x,1.874,.023,1.203,1.647,2,walnut,l,-2,glass)
 doorLight(rear,.441,.162,0x573f25,straw,l,2)
 const side=f.sub(61.113,-30.868,pi/2)
 for(const x of [-3.932,-1.647,2.196,3.921])
  sash(side,x,1.827,.032,1.064,1.467,2,walnut,l,-2,glass)
}

export const escobitaGable={
 id:65456,radius:25,
 /** @param {unknown} _data @param {Survey} row */
 prepare(_data,row){fitEscobita(row,outline,base,7.318,drive.drive)},
 /** @param {Batch} batch @param {unknown} _row @param {Detail} l */
 draw(batch,_row,l){
  const f=escobitaStreet(batch)
  // Meet the underside at the wall, inland from each drip line.
  const y=base
  const heights=[y,y,y,3.087,3.312,y,3.829,y,3.857,y,3.307,3.034,y,3.274]
  walls(f,outline,heights,{color:ivory,skirt:.426,foundation:tint(straw,.952),stone:M.STONE})
  escobita(f,l)
  miramonte(f,l)
  drive.paint(f,l)
  court(f,l)
 },
 /** @param {Obstacles} nav */
 walls(nav){
  const f=escobitaStreet(null)
  nav.poly(ring(f,outline),.057)
  nav.rect(f,58.447,-22.759,.922,1.666,.038)
  nav.poly(ring(f,[61.277,z,61.733,z+.81,63.921,z+.81,64.377,z]),.047)
  for(const s of [-1,1]){
   nav.rect(f,entry+s*(archW+c-b)/4,z-.239,(c-b-archW)/2+.13,.563,.036)
   nav.rect(f,e+.187,-30.25+s*4.067,.479,2.266,.029)
  }
  nav.rect(f,c-.17,(door+z)/2,.397,z-door,.036)
  perimeter(f,nav)
  drive.register(nav)
 }
}
