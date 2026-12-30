// 405 Lincoln. Two separate street elevations in SDH 2.2 and a
// freestanding garden wall around the corner. The contemporary
// replacement has a zinc gable, trellis and three banks of tall glass.
import {M,pi,tint} from './palette.js'
import {sash} from './carpentry.js'
import {wood,gardenWalk} from './porchFrame.js'
import {sconce,downspout} from './woodwork.js'
import {clipped} from './lincolnDetails.js'
import {chair} from './recess.js'
import {bush,gardenTree,pots} from './garden.js'
import {sign} from './atlas.js'

const ash=0x867e72,zinc=0x554f4b,cap=0x958875,shadow=0x343333,walnut=0x79482f
const sage=0x657739,laurel=0x445d33,slab=0xc0b7a1,iron=0x33363b
export const court405={
 side:M.STUCCO,color:ash,trim:zinc,casing:shadow,shingles:0x5b5754,finish:M.SLATE,base:.265,ceiling:2.934,
 inset:[-1.66,.572,.146],deck:slab,step:[-.519,1.556,1,.365],walk:slab,treads:slab,
 streetDrive:false,sideLights:{5:false,7:false,8:false,9:false,10:false,11:false,12:false},
 court:[-18.195,3.896,7.996,-29.874],fenceGaps:[2],curved:true,panes:0,noVents:true,
 detail:garden
}

function pane(f,l,x,y,w,h,n){
 sash(f,x,y,.03,w,h,n,shadow,l,0,0x899694,false)
}
function parapet(f,l,nav,x,z,X,Z,h){
 const w=Math.hypot(X-x,Z-z)
 const q=f.sub((x+X)*.5,(z+Z)*.5,Math.atan2(Z-z,X-x))
 if(nav){
  nav.rect(q,0,0,w,.189)
  return
 }
 q.box(0,h*.5,0,w+.017,h,.197,ash,M.STUCCO)
 q.box(0,h,0,w+.037,.068,.246,cap,M.STONE)
 if(!l)return
 q.box(0,h-.066,.029,w,.051,.173,tint(ash,.917),M.STUCCO)
}

function garden({f,rear},o,l,nav,r){
 const side=f.sub(-13.663,-12.269,pi/2-.007)
 const gate=-3.912
 for(const p of [[-18.087,-21.613,-18.087,-11.15,1.16],[-18.087,-8.818,-18.087,-1.132,1.155],
  [-18.087,-1.132,-16.618,3.785,1.16],[-16.618,3.785,-12.168,6.842,1.169],
  [-12.168,6.842,gate-.909,6.842,1.292],[gate+.909,6.842,3.447,6.842,1.308],
  [3.447,6.842,3.53,.364,1.305],[gate-.906,6.841,gate-.906,3.622,1.292],
  [-11.827,1.921,-6.274,1.921,1.599]])parapet(f,l,nav,...p)
 clipped(f,l,nav,[[-16.229,-17.734,-15.853,-12.426,1.556,.924],
  [-14.843,2.916,-9.55,5.67,1.458,1.205],[2.941,1.441,2.757,5.511,1.821,1.059]],laurel)
 if(nav){
  nav.rect(f,-4.07,-.818,2.363,1.262)
  nav.rect(f,-2.31,1.133,1.061,.853)
  nav.post(f,-2.469,.941,.13)
  nav.post(f,2.274,3.011,.151)
  nav.rect(f,gate-.884,6.079,.107,1.537)
  return
 }
 // Lincoln. The outer pair are taller casements with square clerestories.
 // The three sliding panes in the short wall are set slightly farther in.
 const left=f.sub(-4.558,-2.979),garden=f.sub(-9.53,-4.532)
 pane(rear,l,-.54,1.488,2.065,2.299,3)
 pane(f,l,-2.427,1.556,1.214,2.347,1)
 pane(f,l,1.709,1.57,1.827,2.31,2)
 pane(left,l,0,1.441,2.432,2.312,3)
 pane(left,l,0,3.012,2.43,.634,3)
 pane(garden,l,.388,1.572,2.892,2.519,3)
 pane(garden,l,.388,3.307,2.896,.672,3)
 const upper=f.sub(-.69,-1.647)
 pane(upper,l,.016,4.742,2.041,1.519,3)
 const ridge=[-.631,6.632,-1.657]
 for(let [x,y] of [[-3.032,5.839],[2.717,5.391]]){
  f.beam(ridge,[x,y,-1.657],.147,.414,shadow,M.PLANK)
  f.beam([-.631,6.687,-1.612],[x,y+.062,-1.612],.042,.536,cap,M.METAL)
 }
 // A deep shade at the corner turns over the projecting panes.
 f.box(-.101,2.936,.24,6.526,.157,.677,zinc,M.METAL)
 f.box(-.41,3.062,.274,6.922,.061,.724,shadow,M.METAL)
 f.box(-3.261,3.009,-1.419,.598,.139,3.872,zinc,M.METAL)
 const high=f.sub(-4.581,-6.327)
 pane(high,l,-.226,5.027,1.229,.517,1)
 pane(high,l,1.219,5.027,1.229,.517,1)
 pane(f.sub(-3.59,-7.685),l,-.072,6.312,1.228,.738,2)
 f.box(2.211,4.814,-1.967,.889,4.69,.943,ash,M.STUCCO)
 f.box(2.211,7.117,-1.967,.923,.219,.962,tint(ash,.817),M.STUCCO)
 for(let x of [2.032,2.415])f.pole(x,-1.967,7.216,.278,.119,cap,M.METAL)
 // Waverley. Entry between a pair of slab walls under a thin canopy.
 pane(side,l,-2.334,1.773,1.436,1.479,3)
 pane(side,l,-2.334,2.817,1.421,.434,3)
 for(let i=0;i<3;i++)pane(side,l,.112+i*.86,2.326,.503,.936,1)
 const door=f.sub(-12.181,-6.044,pi*.481)
 wood(door,0,1.439,.083,1.461,2.786,.179,shadow)
 wood(door,0,1.393,.179,1.269,2.487,.092,walnut)
 for(let j=0;j<3;j++)wood(door,(j-1)*.331,1.396,.237,.016,2.465,.031,iron)
 pane(door,l,0,2.938,1.299,.358,2)
 door.box(0,3.19,.75,2.576,.127,1.552,zinc,M.METAL)
 door.box(0,3.253,.76,2.61,.036,1.578,cap,M.STONE)
 for(let s of [-1,1])door.box(s*1.092,1.581,.809,.224,3.161,1.632,ash,M.STUCCO)
 if(!l)return
 // Paired sidelights and a narrow vertical pull at the porch.
 door.box(.489,1.374,.323,.036,.892,.049,0x998555,M.METAL)
 for(const y of [1.043,1.717])door.box(.49,y,.261,.032,.067,.132,iron,M.METAL)
 for(const x of [-1.017,.715])rear.box(x,1.561,.191,.031,.661,.039,0xb0ae9b,M.METAL)
 // Stepped trellis. Leave the slats open so the low sun can reach
 // the chair backs and table.
 for(let x of [-10.61,-7.175,-5.848,-3.187]){
  const y=x<-6?3.893:3.155
  wood(f,x,y/2,-.429,.109,y,.109,zinc)
  wood(f,x,y,-2.293,.137,.164,4.334,zinc)
 }
 for(let i=0;i<17;i++)wood(f,-8.977,3.948,-.282-i*.235,3.815,.089,.119,0x534436)
 for(let i=0;i<11;i++)wood(f,-4.441,3.216,-.313-i*.258,2.969,.072,.137,zinc)
 // Follow the wall to the inward-open gate, then turn toward the glazing.
 f.flat(-5.364,.134,-.49,16.617,4.363,slab,M.CONCRETE)
 gardenWalk(f,l,[[-.519,.319],[-.519,1.319],[gate,4.914],[gate,8.371]],1.386,slab)
 f.flat(-13.672,.149,-5.848,2.537,1.778,slab,M.CONCRETE)
 gardenWalk(f.sub(-13.766,-6.059,pi/2),l,[[0,.303],[-3.913,3.937],[-3.913,5.883]],1.427,slab)
 const leaf=f.sub(gate-.866,6.818,-pi/2)
 for(let j=0;j<14;j++)leaf.box(j*.122,.749,0,.029,1.159,.053,iron,M.IRON)
 for(let y of [.271,.956,1.32])leaf.box(.81,y,0,1.648,.047,.086,iron,M.IRON)
 for(let i=0;i<6;i++)leaf.beam([i*.267,i%2?.973:1.32,0],[(i+1)*.267,i%2?1.32:.973,0],.041,.037,iron,M.IRON)
 sign(f,gate+1.811,1.047,6.974,.899,.291,'405',0xe3dcc9,'Sans',423,1)
 chair(f.sub(-4.895,-.961,-.939,.126),zinc,l,r)
 chair(f.sub(-3.19,-1.042,1.012,.126),zinc,l,r)
 f.box(-4.037,.742,-.783,.892,.066,.916,walnut,M.PLANK)
 f.pole(-4.037,-.783,.146,.574,.117,iron,M.METAL)
 sconce(door,-.883,2.205,.114,l)
 downspout(f,-2.938,.019,3.013,zinc,l)
 for(let [x,z,w]of [[-2.418,1.044,1.041],[-7.848,-.874,2.337],[1.871,.978,1.394]]){
  f.box(x,.405,z,w,.654,.844,cap,M.STONE)
  bush(f,x,.701,z,w*.422,1.185,sage,r,l)
 }
 gardenTree(f,-2.421,1.046,3.061,1.349,0x748733,40531,l)
 gardenTree(f,2.274,3.011,5.318,2.13,0x56743c,40532,l)
 for(let i=0;i<4;i++)pots(f,-6.516-i*.899,2.76,r,l,r.b(.771,1.034))
}
