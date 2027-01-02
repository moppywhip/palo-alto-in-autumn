// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Random} from './palette.js' */
/** @import {HomePlan, FacadeDetail} from '../types/homes.js' */
import {M,pi,clamp,tint} from './palette.js'
import {doorLight,squarePost,wood} from './porchFrame.js'
import {downspout,sconce} from './woodwork.js'
import {sash,pediment} from './carpentry.js'
import {bush,gardenTree,tuft} from './garden.js'
import {paint,specs} from './motors.js'
import {registerYard} from './stoops.js'

const ivory=0xf1ebdb,blue=0x9daeb4,slate=0x524d49,brick=0xa5694c
const porch=1.014,upper=.555,step=.134,run=.352
const bottom=7.345,walkWidth=1.723,walkEnd=8.521
/** @param {Frame<null>|Frame} f */
// Leave a way around the tail by the tree at the rear apron.
const car=f=>f.sub(-8.19,-11.073,-pi/2)

/** @satisfies {Record<number,HomePlan>} */
export const escobita={
 49936:{
  base:porch,side:M.CLAP,color:blue,trim:ivory,ceiling:6.062,
  shingles:slate,foundation:0x988e80,sill:ivory,panes:3,
  step:[0,1.872,3,.316],landing:1.463,walkable:true,stepBase:upper,
  driveMaterial:M.CONCRETE,treads:0xad9d89,walk:brick,curved:true,
  // The curb serves two lanes. Only the southern one continues to the
  // back garage. The car stays on its centre line.
  driveHead:[-9.704,-6.642,22.675,0xbdae95],fenceGaps:[0],
  sideLights:{2:false,4:false},noVents:true,
  parking(f){const p=car(f);return [[p.x,p.z,p.a,2,paint[5],.13]]},
  detail:blueHouse
 }
}

// The two flights are separated by a long nearly level brick path. Ground
// returns at the path are 0.53–0.56 m above Escobita, falling to 0.13 m at
// the public walk. The grass banks away more gradually on the left.
const left=-6.665,right=7.892
const pad=[-6.61,2.516,-3.932,9.488]
/** @param {number} x @param {number} z */
function lawn(x,z){
 const cut=Math.max((x-pad[2])/1.61,(pad[1]-z)/1.038)
 // Roll the bank back down at the north gate, beside the front corner.
 const heel=clamp(6.98-x)+clamp(z/1.48)
 const side=clamp(Math.min((x-left)/1.58,(right-x)/2.05,cut,heel))
 const h=x<0?.635-.077*z:.666-.024*z
 const bank=clamp((7.754-z)/2.07)
 const run=Math.min(h,.592)*bank
 const path=clamp((7.201-z)*.372)*.416
 return .11+side*Math.max(.008,Math.min(run,path+clamp((Math.abs(x)-.812)/1.24)*.279))
}
/** @param {number} x @param {number} z */
function gardenHeight(x,z){
 if(x<=pad[2]&&x>=pad[0]&&z>=pad[1]&&z<8.462)return .137
 if(Math.abs(x)<walkWidth/2&&z>=2.386){
  if(z>bottom)return .149
  return upper-step*Math.max(0,3-Math.ceil((bottom-z)/run))
 }
 return z<7.94?lawn(x,z):null
}

/** @param {Frame} f @param {Detail} l */
function frontLawn(f,l){
 const X=[left,-5.331,pad[2],-3.7,-2.172,-.86,0,.86,2.27,4.12,5.98,6.98,right]
 const Z=[-.01,1.48,pad[1],4.18,5.23,5.68,6.09,6.47,6.82,7.14,7.38,7.73,7.932]
 for(let i=1;i<X.length;i++)for(let j=1;j<Z.length;j++){
  const a=X[i-1],b=X[i],c=Z[j-1],d=Z[j]
  if(b<=pad[2]&&c>=pad[1])continue
  f.b.quad(f.p(a,lawn(a,d),d),f.p(b,lawn(b,d),d),f.p(b,lawn(b,c),c),f.p(a,lawn(a,c),c),
   0x7f984a,M.GRASS,null,[a/3,c/3,b/3,d/3])
 }
 // Short, cooler paving beside the band of planting. End under the
 // public walk so the existing curb remains the only rising surface.
 const [a,c,b,d]=pad
 f.flat((a+b)/2,.137,(c+d)/2,b-a,d-c,0xaaa69f,M.HERRINGBONE)
 if(l)for(const x of [a+.082,b-.082])
  f.flat(x,.141,(c+8.621)/2,.16,8.621-c,0x8d8275,M.BRICKWALK)
 // Vertical stone edge where the slightly raised path leaves the bank.
 const top=bottom-3*run
 for(const [a,b,h] of [[2.39,top,upper],[bottom,walkEnd,.149]]){
  f.box(0,(.096+h)/2,(a+b)*.5,walkWidth,h-.096,b-a,brick,M.BRICKWALK)
  if(l)for(const s of [-1,1])
   f.flat(s*(walkWidth/2-.068),h+.007,(a+b)*.5,.136,b-a,0x8f523e,M.BRICK)
 }
 for(let i=0;i<3;i++){
  const z=top+run*i,h=upper-i*step
  f.box(0,(h+.093)*.5,z+run/2,walkWidth+.051,h-.093,run,brick,M.BRICK)
  if(l)f.box(0,h-.016,z+run*.52,walkWidth+.074,.044,run+.044,0xb27252,M.BRICKWALK)
 }
}

/** @param {Frame} f @param {Detail} l @param {Random} r */
function planting(f,l,r){
 if(!l)return
 for(const s of [-1,1]){
  for(let k=0;k<9;k++){
   const x=s*(1.937+k*.46),z=r.b(.677,.819)
   bush(f,x,lawn(x,z),z,r.b(.398,.547),r.b(.636,.817),r.pick([0x3c512b,0x475a2e,0x3a5025]),r,l)
  }
  const x=s*2.57,z=1.423
  gardenTree(f.sub(0,0,0,lawn(x,z)-.096),x,z,s>0?2.406:2.761,.802,0x59652f,1887+s,l)
  if(l===2)for(let i=0;i<18;i++){
   const x=s*r.b(1.689,5.606),z=r.b(1.151,1.694)
   tuft(f,x,lawn(x,z),z,.271,r.b(.203,.442),r.pick([0x727a3b,0x6b892a,0x6c7b37]),r)
  }
 }
}

/** @param {Frame} f @param {Detail} l */
function canopy(f,l){
 f.box(0,(porch+.135)*.5,.724,2.793,porch-.135,1.474,0x9b9488,M.STONE)
 f.box(0,porch-.036,.724,2.869,.095,1.536,0xb7ab99,M.STONE)
 doorLight(f,0,porch,0x252427,ivory,l,0)
 for(const s of [-1,1]){
  squarePost(f,s*1.223,1.217,porch,3.179,.157,ivory,l)
  wood(f,s*1.226,3.12,.715,.175,.178,1.412,ivory)
  wood(f,s*.72,2.121,.104,.133,2.236,.124,ivory)
  if(l===2){
   wood(f,s*.72,1.187,.122,.167,.33,.152,ivory)
   f.beam([s*1.221,2.787,1.202],[s*1.221,3.076,.844],.065,.103,ivory,M.PLANK)
  }
 }
 f.box(0,3.226,.727,3.044,.128,1.534,ivory,M.PLANK)
 pediment(f,0,3.279,1.556,3.348,.531,1.621,ivory,tint(blue,1.123),slate,l)
 if(!l)return
 for(const s of [-1,1])sconce(f,s*.922,2.435,.022,l)
 for(const s of [-1,1]){
  f.box(s*1.582,3.238,.81,.107,.145,1.636,ivory,M.PLANK)
  f.box(s*1.519,3.376,.81,.342,.072,1.633,slate,M.ROOF)
 }
 if(l===2)for(let y=3.352;y<3.68;y+=.097){
  const w=(3.711-y)*5.391
  wood(f,0,y,1.569,w,.022,.031,ivory)
 }
}

/** @type {FacadeDetail} */
function blueHouse(frame,o,l,nav,r){
 if(nav){
  const f=frame.f,q=car(f)
  nav.rect(q,0,0,specs[2][0]-.102,specs[2][1]-.059,.071)
  registerYard(nav,f,[left,0,right,walkEnd],gardenHeight)
  for(const s of [-1,1]){
   nav.post(f,1.223*s,1.217,.114)
   nav.post(f,2.57*s,1.423,.073)
   nav.rect(f,3.816*s,.774,4.318,1.01,.114)
  }
  return
 }
 if(!('w' in frame))return
 const {f}=frame
 frontLawn(f,l)
 canopy(f,l)
 // Five bays. The center sash is above the portico, and only the
 // driveway return has the two narrow staircase windows.
 for(let i=-2;i<=2;i++){
  const x=2.593*i
  if(i)sash(f,x,2.312,.023,1.071,1.527,1,ivory,l,3,0x738890)
  sash(f,x,5.016,.023,1.052,1.447,1,ivory,l,3,0x788a91)
 }
 const south=f.sub(-6.499,-5.275,pi/2-.025)
 const north=f.sub(6.193,-4.253,-pi/2-.041)
 for(const [q,n] of /** @type {[Frame,number][]} */([[south,4],[north,3]])){
  for(let j=0;j<n;j++){
   const x=(j-.5*(n-1))*2.42
   sash(q,x,2.344,.026,.966,j===1?.817:1.417,1,ivory,l,3)
   sash(q,x,5.06,.026,.958,1.379,1,ivory,l,3)
  }
 }
 for(const s of [-1,1]){
  downspout(f,s*6.205,.153,6.043,ivory,l)
  wood(f,s*6.311,3.547,.061,.133,5.139,.097,ivory)
 }
 wood(f,0,6.037,.084,12.812,.191,.219,ivory)
 if(l===2)wood(f,0,5.892,.073,12.767,.041,.115,tint(ivory,.872))
 planting(f,l,r)
}
