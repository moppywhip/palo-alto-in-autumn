import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {glazing,glass} from './display.js'
import {glasses,elbow270 as right,return270} from './flagshipPlan.js'
import {consultations,checkin,racks} from './opticFittings.js'
import {eyewear,opticsLogo} from './opticStudio.js'

const trim=0x76736f,steel=0xa6a59f,black=0x292727,pearl=0xfdf7ec,stone=0x736a60
const {half:w,ceiling:H,depth:D,offset:h,door,opening}=glasses
const x=(right-w)/2,width=right+w
// The west corner is open-air at the street. The glass takes two
// right angles on its way back to the projecting steel tube.
function window(b,f,l){
 glazing(f,x,width-.024,.038,H,4,trim,l,-.048,0,.014,.462)
 f.box(x,.049,-.072,width,.098,.148,black,M.METAL)
 f.box(x,-.069,-.073,width,.136,.15,stone,M.CONCRETE)
 const t=f.sub(right,-h/2,-pi/2)
 glazing(t,0,h,.036,H,1,trim,l,-.023,0,.021,.462)
 for(let [a,c] of [[right,door-opening/2],[door+opening/2,w-.081]]){
  glazing(f,(a+c)/2,c-a,.019,H,1,trim,l,-h,2.591,.04,.351)
  f.box((a+c)/2,.082,-h,c-a,.168,.074,trim,M.METAL)
 }
 glasses.entrance(b,l)
 glazing(f,door,opening,2.614,H,1,trim,l,-h,0,.033,.346)
 f.box(door,-.042,-h+.008,opening+.022,.103,.276,trim,M.STONE)
 f.pole(right+.024,-.076,-.043,H+.077,.091,steel,M.CHROME,.091,l===2?18:10)
 f.pole(-w+.036,-.074,-.052,H+.082,.086,steel,M.CHROME,.086,l===2?18:10)
 const head=f.sub(door,-h-.073)
 head.box(0,3.057,.016,1.584,.346,.161,black,M.METAL)
 sign(head,0,3.06,.102,1.317,.21,'EYE EXAMS',pearl,'Sans',645,5,true,true)
 for(let i of [-.448,.448])head.pole(i,0,3.181,.794,.01,black,M.METAL,.01,6)
 if(l){
  sign(f,door,2.761,-h+.03,.297,.12,'270',pearl,'Sans',512,3)
  f.box(door,.017,-h-.789,2.135,.022,1.106,0x514e4f,M.FABRIC)
  sign(f,w-.242,1.488,-h+.026,.328,.059,opticsLogo(),pearl)
 }
 // Polished, floor-to-ceiling vertical fins, a two-sided campaign light
 // box held proud of the central one, and a clear through-view on the left.
 const p=f.sub(1.061,-1.132)
 for(let i=-2;i<=2;i++){
  p.box(i*.336,H/2,.004,.074,H,.087,trim,M.METAL)
  if(l)for(let side of [-1,1]){
   p.box(i*.336+side*.036,H/2,.012,.008,H,.106,steel,M.CHROME)
   p.box(i*.336,.175,side*.05,.076,.346,.006,silver,M.METAL)
  }
 }
 for(let s of [-1,1]){
  const q=p.sub(0,.087*s,s>0?0:pi)
  q.box(0,1.523,0,.753,1.205,.06,black,M.METAL)
  sign(q,0,1.524,.035,.719,1.152,eyewear(s===1?1:0),0xefedea,'Sans',480,0,true)
 }
}
const silver=0x999390
function ceiling(f,l){
 // The white ribbon follows the row of fitting stations to the
 // illuminated wall print. A second light at right has an amber baffle.
 f.box(0,H+.057,-D/2,w*2,.117,D,black,M.METAL)
 f.box(-1.644,3.652,-7.159,4.365,.397,13.733,0x716860,M.METAL)
 f.box(-1.644,3.457,-7.159,4.113,.022,13.527,0xded9ca,M.GLOW)
 f.box(3.731,3.577,-6.619,2.825,.182,7.548,0x6f4637,M.METAL)
 f.box(3.731,3.485,-6.619,2.602,.018,7.47,0xff985a,M.GLOW)
 if(!l)return
 for(let i=0;i<14;i++){
  f.box(3.722,3.422,-2.916-i*.572,2.627,.128,.026,black,M.METAL)
 }
 for(let u of [-4.182,.937,2.03,4.846]){
  const first=u>1?2.937:.611,n=u>1?10:17
  f.box(u,3.562,-first-(n-1)*.383,.065,.096,(n-1)*.766+.143,black,M.METAL)
  for(let i=0;i<n;i++){
   const p=f.sub(u,-first-i*.766)
   if(i%3===0)p.pole(0,0,3.551,.459,.012,black,M.METAL,.012,5)
   p.pole(0,0,3.385,.173,.054,black,M.METAL,.039,8)
   p.pole(0,0,3.381,.006,.046,pearl,M.GLOW,.046,8)
  }
 }
}
function exam(f,l){
 const t=f.sub(.62,-D)
 t.box(0,H/2,.041,1.911,H,.099,0xe8e4de,M.EGGSHELL)
 t.box(0,1.216,.112,1.266,2.432,.061,0x4c4541,M.METAL)
 t.box(0,1.187,.149,1.162,2.374,.051,0xa79782,M.PLANK)
 t.box(0,1.78,.182,.726,.731,.021,0x98a29d,M.BLINDS)
 sign(t,0,2.796,.109,1.429,.188,'EYE EXAMS',black,'Sans',590,5)
 t.box(.428,1.032,.209,.035,.472,.047,steel,M.METAL)
 // Beyond the turn in the west wall, a wash of daylight through the
 // slats. This elevation belongs to the open stairwell outside.
 const p=f.sub(right-.05,-(D+return270)/2,pi/2),width=D-return270
 glazing(p,0,width,.133,H,2,trim,l,0,2.726,.051)
 p.box(0,.746,.169,width,1.501,.316,0xaca394,M.EGGSHELL)
 if(l)for(let i=0;i<28;i++)p.box(0,1.466+i*.071,.064,width,.051,.065,0xbeb8b1,M.METAL)
}
export function showroom270(b,l){
 const f=glasses.frame(b)
 // Floor polygon as two adjoining rectangles to leave the entry apron
 // and open-to-below stair landing outside the conditioned room.
 f.flat(x,0,-D/2,width,D,0xc8a383,M.STRIP_OAK)
 f.flat((right+w)/2,0,-(return270+h)/2,w-right,return270-h,0xc8a383,M.STRIP_OAK)
 f.box(-w+.024,H/2,-D/2,.101,H,D,stone,M.EGGSHELL)
 f.box(w-.083,H/2,-return270/2,.159,H,return270,0xb6aa9d,M.EGGSHELL)
 f.box(x,H/2,-D-.054,width,H,.132,stone,M.EGGSHELL)
 f.box((w+right)/2,H/2,-return270-.031,w-right,H,.154,stone,M.EGGSHELL)
 window(b,f,l)
 ceiling(f,l)
 exam(f,l)
 racks(f,l)
 consultations(f,l)
 checkin(f,l)
}
