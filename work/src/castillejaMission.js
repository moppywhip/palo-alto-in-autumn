// @ts-check
// The short front gable is far to the left of the house. The long
// descending pitch covers an open loggia at right, with the upper rooms
// well behind the two cypresses. All distances in Castilleja metres.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi} from './palette.js'
import {gableX,hipZ,profileZ,shed,chimney,walls} from './bryantNeighborsRoof.js'
import {sash} from './carpentry.js'
import {vault} from './mission.js'
import {grille} from './courtMetal.js'
import {doorLight} from './porchFrame.js'
import {sconce} from './woodwork.js'
import {parcel,steps} from './castillejaLots.js'
import {courtyard} from './castillejaCourtyard.js'

const cream=0xede3cd,color=0xefe4ce,clay=0xa35639,umber=0x573a2e,
 shadow=0x503e33,iron=0x40372e,trim=0x794833,limestone=0xc69e76
const roof={color,roof:clay,trim,finish:M.TILE,gutter:0x734836}
const lft=-10.881,front=-6.826,side=-2.724,door=-8.929,axis=-4.306,w=.684
const south=axis-w,north=axis+w,top=2.602,outer=-10.996,end=-17.52
const plan=[lft,front,south,front,south,door,north,door,north,front,side,front,
 side,outer,3.348,outer,3.348,-16.251,.463,-16.251,.463,-20.115,
 -4.233,-20.115,-4.233,-20.811,-8.242,-20.811,-8.242,-20.283,lft,-20.283]
const path=steps(axis,[[door,-6.646,.578,1.364],[-6.646,-3.844,.423,1.326],
 [-3.844,-3.528,.281,1.328],[-3.528,-3.121,.137,1.352]],0xb07c57,M.BRICKWALK)
const eave=5.911
const high=[lft,outer,.321,outer,.321,-16.276,-3.191,-16.276,-3.191,end,
 -4.233,end,-4.233,-20.811,-8.242,-20.811,-8.242,end,lft,end]
const section=[[-11.132,3.115],[-8.312,4.203],[-2.472,2.718]]

/** @param {Frame} f @param {Detail} l */
function shell(f,l){
 walls(f,plan,top,{color,skirt:.189,foundation:0xc6b097})
 // Under the projecting gable, the rear wall of the loggia and both
 // returns terminate against its closed, flat soffit.
 profileZ(f,l,roof,-11.172,-6.582,null,front,lft,side,top,section)
 const height=/** @param {number} x */x=>Math.min(3.115+(11.132+x)*1.088/2.82,2.718+(-2.472-x)*1.485/5.84)-.085
 for(const [x,sign]of [[lft,1],[side,-1]]){
  const h=height(x)
  const q=f.sub(x,(front+outer)/2,sign*pi/2)
  q.front(0,(h+top)/2,0,front-outer,h-top,color,M.STUCCO)
 }
 // Taller gable runs across the block. Its back turns in two steps,
 // with a shallower cap on the upper rear return.
 walls(f,high,eave,{color},top)
 gableX(f,l,{...roof,inset:.262,spring:eave},-11.109,-17.782,-3.054,-10.734,
  5.911,7.108,lft,-3.191)
 gableX(f,l,{...roof,inset:.265,spring:eave},-3.343,-16.541,.516,-10.731,
  5.903,6.916,null,.321)
 hipZ(f,l,roof,-8.437,-21.052,-4.029,-16.305,5.869,6.457,1.542,1.369)
 // A lean-to below the upstairs windows and a low sunroom toward the
 // courtyard. These roofs stop at, or pass slightly inside, the plaster.
 for(const [a,b,z,Z]of [[lft,-8.242,-20.283,end],[-4.233,.463,-20.115,-16.276]]){
  const q=f.sub((a+b)/2,z-.269,pi)
  shed(q,l,roof,b-a+.377,Z-z+.415,2.854,4.016)
  walls(f,[a,z,a,Z,b,Z,b,z],[[2.919,3.905],3.905,[3.905,2.919],2.919],{color},top)
 }
 gableX(f,l,{...roof,spring:top,inset:.224},.23,-16.475,3.614,-10.772,2.747,3.824,null,3.348)
 for(const z of [outer,-16.251]){
  const q=f.sub(1.816,z,z===outer?0:pi)
  q.front(0,2.691,0,3.065,.184,color,M.STUCCO)
 }
 chimney(f,l,.028,-16.741,.64,.609,7.107,0xdacbb4,M.STUCCO,2.309)
 // Ends of individual barrel tiles step round the rake above the portal.
 if(l)for(let j=0;j<2;j++){
  const [x,y]=section[j],[X,Y]=section[j+1],n=Math.round((X-x)/.198)
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,u=x+(X-x)*t,v=y+(Y-y)*t
   f.pipe([u,v,-6.466],[u,v,-6.786],.071,i%3?clay:0xb46843,M.TILE,.066,6,'start')
  }
 }
}

/** @param {Frame} f @param {Detail} l */
function ironWindow(f,l){
 const q=f.sub(-8.254,front),glass=0x495d5f
 q.front(0,1.946,.014,1.918,2.13,shadow,M.PLANK)
 q.front(0,1.953,.033,1.819,2.039,glass,M.WINDOW,[0,0,1,1])
 q.box(0,.872,.112,2.129,.116,.286,limestone,M.TILE)
 for(const s of [-1,1]){
  q.box(s*.933,1.942,.063,.062,2.139,.093,umber,M.PLANK,29)
  if(!l)continue
  // Tied drapes leave the reflection continuous across the broad centre.
  const pleats=[[.947,.623],[1.419,.81],[2.951,.56]]
  for(let j=0;j<2;j++){
   const [y,r]=pleats[j],[Y,R]=pleats[j+1]
   for(let k=0;k<5;k++){
    const u=k/5,v=(k+1)/5
    const p=q.p(s*(r+(.894-r)*u),y,.046),Q=q.p(s*(r+(.894-r)*v),y,.046)
    const a=q.p(s*(R+(.894-R)*v),Y,.046),b=q.p(s*(R+(.894-R)*u),Y,.046)
    const c=k%2?0xd1c7b1:0xe9e3d6
    if(s>0)q.b.quad(p,Q,a,b,c,M.FABRIC)
    else q.b.quad(Q,p,b,a,c,M.FABRIC)
   }
  }
  q.box(s*1.118,1.229,.163,.029,.775,.027,iron,M.IRON)
  if(l===2){
   q.pipe([s*1.118,1.557,.161],[s*1.118,1.557,.014],.016,iron,M.IRON)
   q.ball(s*1.118,1.649,.162,.037,iron,M.IRON)
  }
 }
 grille(q.sub(0,.265),l,2.139,.958,1.545,0,iron)
 for(let s of [-1,1])q.box(1.067*s,1.545,.134,.037,.039,.27,iron,M.IRON)
 const z=.012
 q.b.tri(q.p(-.359,3.614,z),q.p(.359,3.614,z),q.p(0,3.838,z),shadow,M.IRON)
 if(l)for(let j=0;j<3;j++)
  q.front(0,3.649+j*.056,.026,.524-j*.17,.024,trim,M.PLANK)
}

/** @param {Frame} f @param {Detail} l */
function entrance(f,l){
 const q=f.sub(axis,front)
 path.draw(f,l)
 q.box(0,top-.025,(door-front)/2-.12,1.361,.095,front-door-.252,0xcdb997,M.STUCCO)
 vault(q,0,2.159,0,w*2,top-2.159,.275,cream,l?18:9,.396)
 doorLight(f.sub(axis,door),0,.578,0x673726,umber,l,0)
 sconce(q,.519,2.163,-1.481,l)
 for(const s of [-1,1]){
  q.box(s*.691,.253,1.556,.085,.366,2.984,0xb78865,M.STONE)
  q.box(s*.692,.294,1.556,.104,.069,2.981,limestone,M.BRICKWALK)
 }
 q.box(-1.164,1.297,.033,.304,.149,.062,bronze,M.METAL)
 q.box(-1.164,1.329,.069,.248,.024,.044,iron,M.METAL)
 if(l){
  q.front(-1.483,1.901,.019,.937,.188,0xbba48a,M.TILE)
  q.front(-1.483,1.901,.027,.875,.145,0xe2d1a6,M.TILE)
  for(let i=-3;i<=3;i++){
   q.front(-1.483+.119*i,1.899,.042,.082,.019,0x4c5142,M.TILE)
   q.front(-1.459+.119*i,1.919,.042,.019,.069,0x4c5142,M.TILE)
  }
 }
}

const bronze=0x584534
export const castillejaMission=parcel({
 id:49884,plan,eave:top,peak:7.108,radius:29,
 draw(f,l){
  shell(f,l)
  ironWindow(f,l)
  entrance(f,l)
  sash(f,-1.697,4.766,outer,1.018,1.121,2,umber,l,-2)
  sash(f,-6.992,4.731,outer,1.309,1.072,2,umber,l,-2)
  const side=f.sub(lft,0,pi/2)
  for(const z of [-14.521,-9.946,-7.89])sash(side,z,1.712,0,1.071,1.264,2,umber,l,-2)
  if(l===2)for(let j=0;j<17;j++){
   const z=-10.826+j*.241
   side.box(z,2.981,.124,.067,.096,.283,0x74513a,M.PLANK)
  }
  sash(side,-14.487,4.784,0,1.123,1.211,2,umber,l,-2)
  sash(f,1.883,1.621,outer,1.714,1.168,3,umber,l,-2)
  sash(f.sub(3.348,0,-pi/2),13.313,1.678,0,2.16,1.473,3,umber,l,-2)
  const rear=f.sub(0,-20.811,pi)
  sash(rear,6.311,4.684,0,1.561,1.287,2,umber,l,1)
  sash(rear,6.311,1.711,0,2.181,1.237,3,umber,l,1)
  sash(f.sub(0,-20.115,pi),1.574,1.711,0,1.828,1.173,2,umber,l,1)
  courtyard(f,l,null)
 },
 yard(f,nav){
  path.walls(f,nav)
  courtyard(f,0,nav)
 }
})
