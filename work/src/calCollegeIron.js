// @ts-check
// 267 College. The access stair faces the narrow strip behind the
// iron gates at 261. The first flight rises towards College Avenue.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,cos,sin,pi} from './palette.js'
import {wall} from './calAshPlan.js'
import {square} from './willowApproachCraft.js'
import {tracks} from './calCollegeShutters.js'

const iron=0x343436,blue=0x324559,step=0xb0a897
const pad=.159,landing=2.609,rise=(landing-pad)/14,tread=.272,first=-11.855
const top=first+14*tread,last=-4.067,edge=.994
/** @param {ReturnType<import('./calAshPlan.js').apron>} p @param {Placement} f */
export function treadProfile(p,f){
 for(let i=0;i<14;i++){
  const y=pad+(i+1)*rise
  p.put(f,square(first+(i+.5)*tread,.501,tread,edge),y,step,M.CONCRETE,y-.076)
 }
 p.put(f,square((last+top)/2,.504,last-top,1.027),landing,0x988f7e,M.CONCRETE,landing-.152,3)
}
/** @param {Placement} f @param {Obstacles} g */
export function stairBounds(f,g){
 wall(g,f,last,.069,last,edge,.042)
 wall(g,f,first,edge,last,edge,.029)
}
/** @param {Frame} q @param {number} slope */
function curl(q,slope){
 for(const s of [-1,1])for(const d of [-1,1]){
  let x=0,y=0
  for(let i=1;i<=11;i++){
   const a=pi*i/7,scale=1-.0035*i*i
   const u=.111*s*sin(a)*scale,v=u*slope+d*.131*(1-cos(a)*scale)
   q.pipe([x,y,0],[u,v,0],.008,iron,M.IRON,.008,5,false)
   x=u;y=v
  }
 }
}
/** @param {Frame} q @param {Detail} l */
export function stair(q,l){
 // Thin open risers. Return the ironwork at the high end and keep
 // the landing floor, stringers and pickets on separate planes.
 for(const z of [.078,.925]){
  q.beam([first,.152,z],[top+.024,landing-.08,z],.129,.063,iron,M.IRON)
  q.box((last+top)/2,landing-.15,z,last-top-.041,.139,.064,blue,M.METAL)
 }
 for(let i=0;i<14;i++){
  const y=pad+(i+1)*rise
  q.box(first+(i+.521)*tread,y-.08,.503,tread-.014,.021,.981,0x58524b,M.METAL,47)
 }
 q.box((last+top)/2,landing-.153,.5,last-top-.031,.016,1.011,step,M.CONCRETE,32)
 q.box(last-.036,landing-.091,.509,.099,.15,1.045,0xcfbea4,M.PLANK)
 const rail=landing+.914,low=pad+1.036
 q.pipe([last,rail,.057],[last,rail,edge],.025,iron,M.IRON)
 for(let i=0;i<=6;i++)q.pole(last,.066+i*.1545,landing-.04,.958,.014,iron,M.IRON,.014,6)
 for(const [x,X,y,Y,n]of [[first,top,low,rail,24],[top,last,rail,rail,23]]){
  for(const a of [0,-.798])q.pipe([x,y+a,edge],[X,Y+a,edge],a?.014:.027,iron,M.IRON)
  for(let j=0;j<n;j++){
   const t=x+(X-x)*j/n,h=y+(Y-y)*j/n
   const post=j%8===0
   if(!post&&!l)continue
   q.box(t,h-(post?.513:.405),edge,post?.031:.017,post?1.044:.817,.024,iron,M.IRON)
   if(l===2&&j%8===4)curl(q.sub(t,edge,0,h-.395),(Y-y)/(X-x))
  }
 }
 const p=q.sub(-5.531,0,0,landing)
 p.box(0,1.019,.011,1.078,2.104,.153,blue,M.PLANK,29)
 p.front(0,1.014,.097,.837,1.882,0x554f48,M.WINDOW)
 for(let i=-1;i<=1;i++)p.box(.273*i,1.014,.118,.029,1.895,.037,blue,M.PLANK,29)
 for(let i=-2;i<=2;i++)p.box(0,1.014+.319*i,.127,.862,.034,.04,blue,M.PLANK,29)
 p.ball(.428,1.012,.16,.042,0xb59862,M.METAL)
 p.box(.677,1.825,.073,.134,.201,.128,iron,M.IRON)
 p.front(.677,1.824,.144,.094,.141,0xd4bb8b,M.GLASS)
 tracks(q,l,-7.139,4.099,1.647,.961,2,0xa8a291,.053)
 tracks(q,l,-3.777,4.042,1.378,.944,2,0xa5a292,.637)
}
