// @ts-check
// The front cross gable shares a single plane with the long Birch
// slope. Cut the two valleys into that slope to meet the dormers.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi,cos,sin,tint} from './palette.js'
import {facet} from './willowApproachCraft.js'
import {infill,window,roofWindow} from './calCollegeTimber.js'
import {corn,sun,gold,ivory,bronze,street} from './calCollege335Porch.js'

const x0=-.061,top=7.083,pitch=.596,run=5.392,eave=top-pitch*run
const ridge=-2.736,rear=-16.487,back=-18.212,peak=2.548,front=.384,lip=-.263
const bayTop=top-peak*pitch,low=0x655d50,high=0x615a4f,metal=0xa69d8c,cream=0xe8c681
// Run across the dormer, half width to roof drip, slope, extension
// from house ridge to dormer wall. The east window is much wider.
const birch=[[-12.293,1.563,.796,3.957],[-7.123,1.517,.81,3.921]]
const inner=[[-11.762,2.386,.643,4.158]]
/** @param {Frame} q @param {Detail} l @param {number} y @param {number} w @param {number} pitch */
function rake(q,l,y,w,pitch){
 for(const s of [-1,1]){
  const v=y-pitch*w
  q.beam([s*.053,y-.097,0],[s*w,v-.086,0],.145,.117,sun,M.PLANK)
  if(!l)continue
  q.beam([s*.023,y+.009,.013],[s*(w+.049),v-.023,.013],.044,.135,bronze,M.PLANK)
  q.beam([s*.014,y-.091,.069],[s*(w-.018),v-.069,.069],.034,.039,0xf2c461,M.PLANK)
 }
}
/** @param {Frame} p @param {Detail} l @param {number} y @param {number} w
 * @param {number} z @param {number} base @param {boolean} large */
function pediment(p,l,y,w,z,base,large){
 const q=p.sub(0,z)
 infill(q,{x:0,y,pitch,left:-w,right:w,front:z,rear:-4},-w,w,base,0,0xe9c97b,M.SHAKE)
 const cap=y-.552,mid=y-1.046
 window(q,l,0,mid,.624,.494,1,ivory,0)
 q.box(0,cap-.042,.051,1.554,.084,.177,0xbd7c2c,M.PLANK,31)
 for(let s of [-1,1])q.beam([s*.051,y-.142,.041],[s*w,y-w*pitch-.093,.041],.101,.115,gold,M.PLANK)
 if(!l)return
 // Fish-scale shingles, with each course slightly over the next.
 // Disks in each course are tangent. No depth tie where rows meet.
 const sill=large?5.373:base+.197
 if(l===2)for(let i=0;i<(y-sill-.19)/.117;i++){
  const h=sill+.113+.117*i
  const reach=Math.min(w,(y-h-.172)/pitch)
  for(let j=-13;j<=13;j++){
   const x=(j+.5*(i%2))*.143
   if(Math.abs(x)+.053>reach||Math.abs(x)<.4&&Math.abs(h-mid)<.356)continue
   const relief=.003+.0022*i
   q.disk(x,h-.018,relief,.071,.087,0xaa7335,M.PLANK,10)
   q.disk(x,h,relief+.0012,.071,.092,tint(corn,1.078+.043*cos(x*73+i)),M.PLANK,10)
  }
 }
 // The two fanlights differ. A second little pierced valance
 // separates the upper fan from its square attic window.
 if(large){
  for(let i=-2;i<=2;i++){
   q.disk(i*.284,cap-.139,.074,.071,.063,bronze,M.PLANK,9)
   q.ring(i*.284,cap-.139,.083,.073,.065,.017,sun,M.PLANK,10,0,2*pi)
  }
  q.box(0,cap-.223,.057,1.725,.047,.131,gold,M.PLANK)
 }
 const hub=cap+.024
 for(let i=0;i<=8;i++){
  const a=i*pi/8,r=(y-hub-.127)/(Math.abs(cos(a))*pitch+sin(a))
  q.beam([.069*cos(a),hub+.069*sin(a),.076],[r*cos(a),hub+r*sin(a),.076],.039,.053,
   i%2===0?gold:0xe7ae4a,M.PLANK)
 }
 q.disk(0,hub,.116,.084,.066,0xc17e28,M.PLANK,11)
 q.ring(0,hub,.122,.086,.072,.025,0xf5c66d,M.PLANK,12)
}
/** @param {Frame} f @param {Detail} l @param {number} span @param {number} slope
 * @param {number} run @param {boolean} wide */
function dormer(f,l,span,slope,run,wide){
 const W=span-.224,end=run+.255,v=top-span*slope,base=top-run*pitch-.02
 const q=f.sub(0,run)
 infill(q,{x:0,y:top,pitch:slope,left:-W,right:W,front:run,rear:0},-W,W,base,0,0xe9cb86,M.SHAKE)
 q.box(0,base+.013,.036,W*2+.06,.121,.101,metal,M.METAL,31)
 window(q,l,0,wide?5.331:5.401,wide?2.197:1.497,wide?1.157:1.043,wide?3:2,ivory)
 rake(f.sub(0,end),l,top,span,slope)
 for(const s of [-1,1]){
  const u=s*span,t=span*slope/pitch
  facet(f,[0,0,u,t,u,end,0,end],x=>top-slope*s*x,low,M.ROOF,.083,cream)
  const d=run-(W*slope-.028)/pitch
  f.box(s*(W-.064),(base+v)/2+.049,run-d/2,.128,v-base+.21,d,corn,M.CLAP,s<0?8:4)
  f.box(u,v-.056,(t+end)/2,.088,.142,end-t,gold,M.PLANK)
  if(!l)continue
  f.box(s*(W-.034),(base+v)/2+.036,run-.017,.091,v-base+.14,.127,sun,M.PLANK)
  f.beam([0,top+.008,.032],[u,v+.013,t],.029,.061,metal,M.METAL)
 }
 if(l)f.box(0,top+.022,end/2,.114,.052,end-.068,metal,M.ROOF)
}
/** @param {Frame} q @param {Detail} l */
export function gables(q,l){
 const f=q.sub(x0,0)
 const valley=run-peak
 for(const s of [-1,1]){
  const list=s===1?birch:inner
  const points=[0,rear,s*run,back,s*run,s<0?lip:front]
  if(s===1)points.push(peak,front,peak,ridge)
  else points.push(-peak,ridge)
  points.push(0,ridge)
  for(let i=list.length-1;i>=0;i--){
   const [z,w,k,h]=list[i],t=w*k/pitch
   points.push(0,z+w,s*t,z+w,0,z,s*t,z-w,0,z-w)
   dormer(f.sub(0,z,-s*pi/2),l,w,k,h,s<0)
  }
  facet(f,points,x=>top-s*pitch*x,high,M.ROOF,.102,cream)
  const limit=s<0?lip:front
  f.box(s*run,eave-.073,(back+limit)/2,.096,.172,limit-back+.089,sun,M.PLANK)
  if(l)f.box(s*(run+.037),eave-.026,(back+limit)/2,.123,.092,limit-back+.121,metal,M.METAL)
 }
 // Rear hip, then the shallow slope over the porch. Both have
 // horizontal courses, set out from the common eave.
 facet(f,[0,rear,run,back,-run,back],(x,z)=>top+(z-rear)*(top-eave)/(rear-back),low,M.ROOF,.1,cream)
 facet(f,[-run,lip,peak-valley,lip,peak,ridge,-peak,ridge],
  (x,z)=>eave+(lip-z)*(bayTop-eave)/(lip-ridge),low,M.ROOF,.093,cream)
 facet(f,[peak-valley,lip,peak-valley,front,peak,front,peak,ridge],
  x=>bayTop+(x-peak)*pitch,high,M.ROOF,.096,cream)
 // Porch drip, shallow return on the cross gable, long rear gutter.
 for(const [x,X,z]of [[-run,peak-valley,lip],[peak-valley,run,front],[-run,run,back]]){
  f.box((x+X)/2,eave-.094,z,X-x+.077,.191,.113,cream,M.PLANK)
  f.box((x+X)/2,eave-.016,z+(z===back?-.033:.037),X-x+.118,.102,.137,metal,M.METAL)
 }
 f.box(peak-valley,eave-.077,(lip+front)/2,.108,.165,front-lip+.015,cream,M.PLANK)
 rake(f.sub(0,ridge),l,top,peak,pitch)
 rake(f.sub(peak,front),l,bayTop,valley,pitch)
 pediment(f,l,top,peak-.042,street,3.945,true)
 pediment(f.sub(peak,0),l,bayTop,valley-.312,.042,3.659,false)
 if(!l)return
 f.box(0,top+.017,(rear+ridge)/2,.128,.061,ridge-rear+.037,metal,M.ROOF)
 f.box(peak,bayTop+.013,(ridge+front)/2,.106,.055,front-ridge+.019,metal,M.ROOF)
 f.pole(0,ridge-.044,top,.347,.036,bronze,M.METAL,.011,7)
 f.ball(0,top+.115,ridge-.044,.056,gold,M.METAL)
 roofWindow(f,{x:0,y:top,left:-run,right:run,front:ridge,rear,pitch},.919,-9.717,.827,1.025,0x565f60)
 f.pole(2.33,-9.914,5.527,.384,.081,metal,M.METAL,.082,8)
 f.pole(2.33,-9.914,5.887,.071,.123,metal,M.METAL,.064,8)
}
