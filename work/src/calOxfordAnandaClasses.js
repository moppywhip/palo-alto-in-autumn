// The low building on College and the two-storey classrooms have
// independent ridges. Only the short passage between them spans the yard.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {pane,downpipe,service} from './calAshMasonry.js'
import {pitch,peak} from './calOxfordAnandaChurch.js'
import {limestone,white} from './calOxfordAnandaBells.js'

const butter=0xe0af73,saffron=0xb5804f,veneer=0x895d3e
const paint=0xf6e5c8,slate=0x695d54,roof=0x866951
export const classrooms=f=>f.sub(-102.752,-204.206,-.008802)
function entry(q,l,name){
 q.box(0,1.601,.028,1.686,2.485,.078,paint,M.METAL)
 q.front(0,1.533,.071,1.546,2.337,0x614e37,M.WINDOW)
 pane(q,l,0,1.526,.082,1.004,2.398,white,0x4c534b,1,1)
 for(let s of [-1,1])q.box(.807*s,1.621,.09,.067,2.373,.156,white,M.PLANK,61)
 if(!l)return
 q.box(.358,1.591,.207,.044,.402,.069,0xb79b65,M.METAL)
 q.box(0,2.673,.128,1.548,.264,.038,0x7e4c36,M.PLANK)
 sign(q,0,2.676,.159,1.425,.113,name,0xf8ecc7,'Serif',637)
}
function school(q,l){
 const c=0xe0b587,h=5.742
 q.box(16.469,h*.5,-22.89,12.23,h,15.626,c,M.STUCCO,15)
 const a=q.sub(16.469,-15.077),b=q.sub(16.469,-30.703,pi)
 for(const t of [a,b]){
  peak(t,-6.115,6.115,h,7.123,c)
  for(let i=-1;i<=1;i++){
   const x=3.909*i
   pane(t,l,x,4.395,.036,2.645,1.791,paint,slate,2,3)
   if(t===a&&i>=0)continue
   if(t===b&&!i)service(t,l,x,.018,veneer,1.623,2.296)
   else pane(t,l,x,1.752,.039,2.709,1.757,paint,slate,1,3)
  }
  for(let s of [-1,1])downpipe(t,l,s*5.848,5.688,.088,veneer)
 }
 pitch(q,9.879,23.055,-14.658,-31.119,5.68,7.217,0xa35942)
 const west=q.sub(10.354,-22.69,pi/2),east=q.sub(22.584,-22.814,-pi/2)
 for(let v of [west,east]){
  for(let k of [-2,-1,0,1,2]){
   const x=3.013*k
   pane(v,l,x,4.221,.026,2.469,1.644,paint,slate,2,3)
   if(!k&&v===west)entry(v,l,'LIVING WISDOM')
   else pane(v,l,x,1.736,.024,2.409,1.677,paint,slate,1,3,true)
  }
  v.box(0,2.945,.066,15.339,.174,.138,saffron,M.STUCCO,29)
 }
 q.box(18.149,1.576,-13.373,4.243,3.152,3.722,butter,M.STUCCO,12)
 q.box(18.149,3.21,-13.379,4.423,.137,3.756,saffron,M.ROOF)
 service(q.sub(16.024,-13.33,pi/2),l,0,.041,veneer,1.164,2.237)
}
export function classes(q,l){
 const h=2.989
 q.box(11.881,h/2,-5.778,23.762,h,11.556,butter,M.STUCCO,15)
 const left=q.sub(0,-5.778,pi/2),right=q.sub(23.762,-5.778,-pi/2)
 for(let t of [left,right]){
  peak(t,-5.778,5.778,h,4.118,butter)
  for(let x of [-3.746,0,3.746]){
   if(t===left&&!x)entry(t,l,'TEACHING CENTER')
   else pane(t,l,x,1.813,.034,2.578,1.581,paint,slate,1,3,true)
  }
  if(l)for(let i=-2;i<=2;i++)t.front(i*.113,3.59,.043,.068,.303,veneer,M.MATTE)
 }
 const side=q.sub(0,0,-pi/2)
 pitch(side,-.584,12.106,-.348,24.148,2.861,4.218,roof)
 q.box(11.882,2.783,.542,24.448,.131,.141,saffron,M.PLANK)
 for(let x of [.287,6.128,14.292,23.494])downpipe(q,l,x,2.852,.104,veneer)
 for(let x of [2.592,6.325,10.057,13.791,17.483,22.082])
  pane(q,l,x,1.913,.043,x<17?2.903:2.392,1.483,paint,slate,1,3)
 entry(q.sub(19.751,.017),l,'456')
 const rear=q.sub(8.03,-11.556,pi)
 for(let i of [-2,-1,0,1,2]){
  if(!i)service(rear,l,0,.074,veneer)
  else pane(rear,l,i*3.052,1.77,.029,2.561,1.519,paint,0x595f4e,1,3)
 }
 if(l)for(let j=0;j<9;j++)q.box(j*2.938,2.739,.263,.119,.168,.588,saffron,M.PLANK)
 school(q,l)
}
