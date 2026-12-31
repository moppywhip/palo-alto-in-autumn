// The low building on College and the two-storey classrooms have
// independent ridges. Only the short passage between them spans the yard.
import {M,pi} from './palette.js'
import {downpipe,service} from './calAshMasonry.js'
import {pitch,peak} from './calOxfordAnandaChurch.js'
import {elevate,room} from './calOxfordAnandaRooms.js'

const butter=0xe0af73,saffron=0xb5804f,veneer=0x895d3e,roof=0x866951
export const classrooms=f=>f.sub(-102.752,-204.206,-.008802)

function school(q,l){
 const c=0xe0b587,h=5.742,m=3.017
 const a=q.sub(16.469,-15.077),b=q.sub(16.469,-30.703,pi)
 for(let t of [a,b]){
  peak(t,-6.115,6.115,h,7.123,c)
  const top=[-1,0,1].map(i=>[3.909*i,2.645,3.501,5.291,i===0?.337:.683])
  const lower=(t===a?[-1]:[-1,1]).map(i=>[3.909*i,2.709,.877,2.631,i<0?.338:.943])
  elevate(t,l,-6.115,6.115,m,h,c,top)
  elevate(t,l,-6.115,6.115,0,m,c,lower)
  if(t===b)service(t,l,0,.023,veneer,1.623,2.296)
  for(let s of [-1,1])downpipe(t,l,s*5.848,5.688,.088,veneer)
 }
 pitch(q,9.879,23.055,-14.658,-31.119,5.68,7.217,0xa35942)
 const west=q.sub(10.354,-22.89,pi/2),east=q.sub(22.584,-22.89,-pi/2)
 for(let v of [west,east]){
  const bays=[-2,-1,0,1,2],upper=[.432,.224,.703,1.129,.673],lower=[.744,.393,.724,.452,.877]
  elevate(v,l,-7.813,7.813,m,h,c,bays.map((k,i)=>[3.013*k,2.469,3.398,5.043,upper[i]]))
  elevate(v,l,-7.813,7.813,0,m,c,bays.map((k,i)=>!k&&v===west?
   [.2,1.553,.597,2.783,0,'LIVING WISDOM']:[3.013*k,2.409,.899,2.577,lower[i]]))
  v.box(0,2.945,.066,15.339,.174,.138,saffron,M.STUCCO,29)
 }
 const r=q.sub(16.469,-22.89)
 room(r,l,12.23,15.626,.593,2.933,true,413832)
 room(r,l,12.23,15.626,3.045,5.513,true,447942)
 q.box(18.149,1.576,-13.373,4.243,3.152,3.722,butter,M.STUCCO,12)
 q.box(18.149,3.21,-13.379,4.423,.137,3.756,saffron,M.ROOF)
 service(q.sub(16.024,-13.33,pi/2),l,0,.041,veneer,1.164,2.237)
}
export function classes(q,l){
 const h=2.989
 const left=q.sub(0,-5.778,pi/2),right=q.sub(23.762,-5.778,-pi/2)
 for(let t of [left,right]){
  peak(t,-5.778,5.778,h,4.118,butter)
  elevate(t,l,-5.778,5.778,0,h,butter,[-3.746,0,3.746].map(x=>t===left&&!x?
   [0,1.471,.597,2.786,0,'TEACHING CENTER']:[x,2.578,1.021,2.604,x>0?.276:.518]))
  if(l)for(let i=-2;i<=2;i++)t.front(i*.113,3.59,.043,.068,.303,veneer,M.MATTE)
 }
 const side=q.sub(0,0,-pi/2)
 pitch(side,-.584,12.106,-.348,24.148,2.861,4.218,roof,M.ROOF)
 q.box(11.882,2.783,.542,24.448,.131,.141,saffron,M.PLANK)
 for(let x of [.287,8.233,15.525,23.494])downpipe(q,l,x,2.852,.106,veneer)
 const street=[2.592,6.325,10.057,13.791,17.483,22.082].map((x,i)=>
  [x,x<17?2.903:2.392,1.171,2.654,[.577,.368,.249,.821,.451,.276][i]])
 street.splice(5,0,[19.751,1.566,.597,2.732,0,'456'])
 elevate(q,l,0,23.762,0,h,butter,street)
 const rear=q.sub(8.03,-11.556,pi)
 elevate(rear,l,-15.732,8.03,0,h,butter,[-2,-1,1,2].map(i=>
  [i*3.052,2.561,1.012,2.529,[.719,.513,0,.317,.609][i+2]]))
 service(rear,l,0,.074,veneer)
 room(q.sub(11.881,-5.778),l,23.762,11.556,.593,2.795,false,899146)
 if(l)for(let j=0;j<9;j++)q.box(j*2.938,2.739,.263,.119,.168,.588,saffron,M.PLANK)
 school(q,l)
}
