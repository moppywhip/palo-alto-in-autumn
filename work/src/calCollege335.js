// @ts-check
// 335 College at Birch. The bay, porch and steps have independent
// footprints. A straight line across the survey outline seals the stairs.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi} from './palette.js'
import {site,outline,solids} from './calAshPlan.js'
import {span} from './willowApproachCraft.js'
import {verge} from './calCollegeVerge.js'
import {window,vent,spout} from './calCollegeTimber.js'
import {sash} from './carpentry.js'
import {corn,ivory,sun,gold,left,right,street,end,bayLight,yellow,entry335,frame,approach,porchWalls} from './calCollege335Porch.js'
import {gables} from './calCollege335Roof.js'
import {garden335,bounds335} from './calCollege335Garden.js'

const cheek=.164,bow=-.815
const bay=[cheek,bow,1.344,.003,3.653,.003,right,bow]
/** @param {Frame} q @param {Detail} l */
function windows(q,l){
 const birch=q.sub(right,0,-pi/2),east=q.sub(left,0,pi/2),rear=q.sub(0,end,pi)
 for(const u of [7.032,12.176])window(birch,l,u,2.281,1.744,1.49,2,ivory)
 for(const u of [-6.443,-10.329,-14.628])window(east,l,u,2.278,1.049,1.541,1,ivory)
 window(rear,l,-2.856,2.261,1.451,1.465,2,ivory)
 window(rear,l,3.146,2.238,1.921,1.493,2,ivory)
 const doors=rear.sub(.136,.036)
 doors.box(0,2.045,.018,1.954,2.213,.124,ivory,M.PLANK,29)
 doors.box(0,2.031,.086,1.812,2.098,.087,0x795835,M.PLANK,29)
 for(const s of [-1,1]){
  const u=s*.449
  sash(doors,u,2.251,.137,.664,1.349,1,ivory,l,-3,0x808581,false)
  doors.front(u,1.238,.139,.726,.331,0x513927,M.PLANK)
  doors.front(u,1.238,.144,.687,.29,0x8c683d,M.PLANK)
  if(l)doors.box(s*.046,1.926,.157,.041,.191,.047,0xb4934e,M.CHROME)
 }
 if(!l)return
 for(const u of [2.577,5.636,10.498,14.427,16.222])vent(birch,l,u,.503)
 for(const u of [-5.197,-8.802,-13.787,-16.639])vent(east,l,u,.509)
 const screen=birch.sub(15.315,.017)
 screen.front(0,3.159,.003,.799,.294,0x564736,M.IRON)
 for(let i=-2;i<=2;i++)screen.box(0,3.143+i*.052,.023,.793,.028,.026,0x948b78,M.METAL,29)
 spout(birch,l,1.192,.076,3.93,gold,.361)
 spout(east,l,-3.213,.083,3.886,gold,.297)
 for(const t of [-4.651,4.858])spout(rear,l,t,.067,3.872,gold,.437)
}
/** @param {Frame} q @param {Detail} l */
function shell(q,l){
 const mid=(left+right)/2
 // Carry the two sides past the corner lines of the porch and bay.
 yellow(q.sub(right,0,-pi/2),-(bow+end)/2,bow-end,.082,3.992)
 yellow(q.sub(0,end,pi),-mid,right-left,.081,3.992)
 yellow(q.sub(0,street),(left+cheek)/2,cheek-left,.944,3.922)
 yellow(q.sub(left,0,pi/2),(street+end)/2,street-end,.098,4.041)
 yellow(q.sub(cheek,0,pi/2),(street+bow)/2,bow-street,.105,3.919)
 q.box(mid,.53,end+.063,right-left+.063,.838,.166,0xc29a58,M.CLAP,2)
 q.box(mid,.927,end+.051,right-left+.131,.132,.229,sun,M.PLANK,31)
 for(const [x,z]of [[right,bow],[left,street]]){
  q.box(x,.493,(z+end)/2,.057,.816,z-end,0xbf9851,M.CLAP,x===right?4:8)
  q.box(x,.889,(z+end)/2,.135,.171,z-end+.021,sun,M.PLANK)
  q.box(x,3.624,(z+end)/2,.191,.267,z-end+.048,0xd19c43,M.PLANK)
  for(const t of [z-.094,end+.082])q.box(x,2.261,t,.102,2.627,.13,0xdca13e,M.PLANK)
 }
 // Boxed soffits below each plane close the eaves over the canted
 // windows. The apron at the left of the bay returns to the stair.
 q.box(mid,3.796,(end+street)/2,right-left+.281,.259,street-end+.101,0xd19f4c,M.PLANK)
 q.box(2.493,3.736,-1.497,5.196,.163,3.402,0xd5ab59,M.PLANK)
 q.box(2.506,3.623,.054,4.973,.154,.153,sun,M.PLANK)
 q.box(2.491,3.826,.188,5.209,.091,.093,0xc99745,M.PLANK)
 for(let i=0;i<6;i+=2){
  const f=span(q,bay[i],bay[i+1],bay[i+2],bay[i+3])
  bayLight(f,l,f.len,i===2)
 }
 windows(q,l)
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 const q=frame(f)
 verge(f,l,335)
 shell(q,l)
 entry335(q,l)
 gables(q,l)
 garden335(f,l)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 const q=frame(f)
 solids(g,q,[[left,right,street,end]])
 outline(g,q,[cheek,street,...bay,right,street])
 porchWalls(q,g)
 bounds335(f,g)
}
export const college335=site(44709,draw,walls,approach)
