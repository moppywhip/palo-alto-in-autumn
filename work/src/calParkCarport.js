// @ts-check
// Between the high clinic entrance and the eave of the bungalow is a
// shallow carport open to Park. Only its back bay is a closed structure.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng} from './palette.js'
import {ash,apron,site,solids,wall} from './calAshPlan.js'
import {facet,skirt} from './willowApproachCraft.js'
import {service,pane} from './calAshMasonry.js'
import {parkUtility,parkUtilityWalls} from './calParkUtility.js'
import {parkingSign} from './calParkCurb.js'
import {bush,tuft} from './garden.js'

const oak=0x746352,band=0xa69d8d,trim=0xd8cfbc,shade=0x705848
const west=305.041,back=310.451,out=316.834,ridge=-154.263,left=-151.734,right=-158.535
const posts=[311.467,315.928],rows=[-152.181,-158.059]
const drive=apron()
const pad=.155
drive.put(ash(null),[310.38,-151.947,315.838,-151.953,317.101,-152.478,
 319.851,-152.919,320.372,-156.66,316.162,-157.761,310.352,-157.988],pad,0xb1a591,M.AGGREGATE)
drive.slab(310.378,317.871,-151.192,-151.965,0x877452,M.SOIL,.172)
drive.slab(310.419,318.432,-157.845,-159.962,0x836f4c,M.SOIL,.171)
drive.slab(309.803,316.776,-151.695,-152.592,0x97816a,M.BRICKWALK,.181)
drive.slab(west-.05,back+.03,-151.523,-158.681,0xa79886,M.CONCRETE,.136)

/** @param {Frame} q @param {Detail} l */
function backBay(q,l){
 const top=3.443
 q.box((west+back)/2,1.154,(left+right)/2,back-west,2.298,left-right,0xb7b09e,M.SHAKE,15)
 for(const s of [-1,1]){
  const end=s<0?left+.21:right-.21
  const profile=/** @type {(x:number,z:number)=>number} */((x,z)=>top+s*.238*(z-ridge))
  const poly=[west-.226,ridge,back+.243,ridge,back+.243,end,west-.226,end]
  facet(q,poly,profile,0x716956,M.ROOF,.101)
  q.box((west+back)/2,profile(back,end)-.06,end,back-west+.469,.158,.089,trim,M.PLANK)
 }
 for(const s of [-1,1]){
  const side=q.sub(s<0?west:back,ridge,-s*pi/2)
  const a=s<0?right-ridge:ridge-left,d=s<0?left-ridge:ridge-right
  side.b.quad(side.p(a,2.303,0),side.p(0,2.303,0),side.p(0,top-.076,0),side.p(a,top-.076+.238*a,0),0xbab19d,M.SHAKE)
  side.b.quad(side.p(0,2.303,0),side.p(d,2.303,0),side.p(d,top-.076-.238*d,0),side.p(0,top-.076,0),0xbab19d,M.SHAKE)
  const t=side.sub(0,.23)
  t.beam([a-.184,top+.238*a-.122,0],[-.022,top-.07,0],.168,.082,trim,M.PLANK)
  t.beam([.022,top-.07,0],[d+.184,top-.238*d-.122,0],.168,.082,trim,M.PLANK)
 }
 const face=q.sub(back,ridge,-pi/2)
 service(face,l,2.683,.037,0x8c8173,.871,2.136)
 pane(face,l,-1.046,1.579,.041,1.822,.874,trim,0x626864,1,3,true)
 face.box(.219,.284,.036,left-right-.099,.25,.143,0x87806f,M.CONCRETE,15)
 if(l){
  face.box(2.681,2.29,.161,.272,.114,.178,0xab9a75,M.METAL)
  face.box(2.679,2.245,.184,.224,.036,.158,0xffdea7,M.GLOW)
 }
}
/** @param {Frame} q @param {Detail} l */
function awning(q,l){
 const a=back-.151,b=out,z=left+.144,Z=right+.094
 const area=[a,z,b,z,b,Z,a,Z]
 /** @param {number} x */
 const top=x=>3.049-(x-back)*.0148
 facet(q,area,top,0xaba295,M.GRAVEL,.146,0x94836c)
 skirt(q,area,top,.169,trim,M.PLANK)
 const blade=q.sub(b+.028,(z+Z)/2,-pi/2)
 blade.box(0,2.771,0,z-Z+.038,.281,.066,band,M.PLANK)
 blade.box(0,2.936,0,z-Z+.087,.051,.121,trim,M.METAL)
 for(const v of rows){
  q.box((back+out)/2,2.607,v,out-back+.103,.243,.161,oak,M.PLANK)
  for(const x of posts){
   const p=q.sub(x,v)
   p.box(0,1.369,0,.149,2.405,.152,band,M.PLANK,15)
   p.box(0,.267,0,.246,.272,.248,0x9b9484,M.CONCRETE,31)
   for(const s of [-1,1])p.beam([0,1.938,.002],[s*.662,2.523,.002],.106,.112,band,M.PLANK)
   p.beam([0,1.859,0],[0,2.685,v===rows[0]?-.921:.921],.124,.106,band,M.PLANK)
   if(l){
    p.box(0,.418,0,.186,.078,.182,0x78756e,M.METAL,15)
    for(const h of [1.993,2.469])p.disk(0,h,.082,.018,.018,0x514e44,M.METAL,7)
   }
  }
 }
 const n=l?10:4
 for(let i=0;i<n;i++){
  const u=back+.299+i*5.846/(n-1),h=top(u)-.217
  q.box(u,h,-155.02,.091,.158,6.699,shade,M.PLANK,47)
 }
 if(l)q.box(313.37,2.717,-155.186,.199,.068,1.189,0xe7e0c2,M.MATTE)
}
/** @param {Frame} q @param {Detail} l */
function plantings(q,l){
 const r=rng(22147)
 for(let j=0;j<11;j++){
  const x=311.136+j*.628
  bush(q,x,.164,-158.663,r.b(.414,.559),r.b(.783,1.269),r.pick([0x606936,0x596431,0x636b32]),r,l)
  if(l)tuft(q,x,.128,-158.114,.338,.368,0x839344,r)
 }
 for(let j=0;j<7;j++){
  const x=313.186+.664*j
  bush(q,x,.152,-151.835,r.b(.337,.416),r.b(.664,.917),r.pick([0x63734a,0x536433]),r,l,j%3?0:0xe49a9f)
 }
 // Slatted cedar return framed by the pair of braces on the west side.
 const screen=q.sub(313.276,-158.508)
 screen.box(0,1.117,0,5.592,1.845,.094,0x795842,M.FENCE)
 for(let u of [-2.697,-.949,.841,2.658])screen.box(u,1.131,.064,.123,1.988,.123,0x56422f,M.PLANK,31)
 for(let v of [.496,1.709])screen.box(0,v,.091,5.579,.129,.045,0x684b38,M.PLANK,61)
 parkingSign(q.sub(320.303,-152.057,-pi*.5+.139),l)
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 backBay(f,l)
 awning(f,l)
 plantings(f,l)
 parkUtility(f,l)
 for(let x of [311.567,314.47,316.394])f.flat(x,pad+.003,-155.039,.019,4.914,0x766f68,M.MATTE)
}
/** @param {Placement} q @param {Obstacles} g */
function walls(q,g){
 solids(g,q,[[west,back,left,right]])
 for(const v of rows)for(const x of posts)g.rect(q,x,v,.227,.217,.037)
 parkUtilityWalls(q,g)
 g.post(q,320.303,-152.057,.057)
 wall(g,q,310.493,-158.383,317.56,-158.378,.259)
 wall(g,q,313.201,-151.835,317.274,-151.835,.218)
}
export const parkCarport=site(44773,draw,walls,drive)
