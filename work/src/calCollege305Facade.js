// @ts-check
// College west of the triplex. Both doors sit behind the same lintel.
// The narrow casements either side of the large pane have white tracks.
/** @import {Frame} from './mesh.js' */
/** @import {Placement,Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng,tint} from './palette.js'
import {square,span} from './willowApproachCraft.js'
import {pots} from './garden.js'
import {wall} from './calAshPlan.js'
import {tracks} from './calCollegeShutters.js'
import {spout} from './calCollegeTimber.js'

export const putty=0xa9a297,white=0xefece2,powder=0xb6b1a8
const black=0x382f29,steel=0x79716a,frame=0xcec7b8
/** @param {ReturnType<import('./calAshPlan.js').apron>} p @param {Placement} q */
export function twoDoorsFloor(p,q){
 p.put(q,[-5.875,-.213,5.824,-.211,5.844,4.187,1.395,4.187,1.147,3.718,
  -1.124,3.733,-1.421,4.185,-5.872,4.184],.164,0xafa599,M.AGGREGATE)
 p.put(q,[-1.157,.81,1.185,.812,1.401,4.221,-1.404,4.241],.173,0xa7a093,M.CONCRETE)
 p.put(q,square(-.092,.026,2.674,1.658),.31,0x8a867d,M.AGGREGATE)
}
/** @param {Placement} q @param {Obstacles} g */
export function twinBounds(q,g){
 wall(g,q,4.493,1.362,5.823,.166,.074)
 g.post(q,-3.427,.612,.297)
 g.post(q,-2.16,.597,.17)
 g.post(q,-5.084,.457,.212)
}
/** @param {Frame} q @param {Detail} l @param {number} x @param {number} y @param {number} w @param {number} h
 * @param {number} [blind] @param {number} [border] */
export function pictureLight(q,l,x,y,w,h,blind=.027,border=white){
 const a=w*.249,b=w*.502,H=h-.086
 const f=q.sub(x,.022,0,y)
 f.box(0,0,0,w,h,.081,border,M.METAL,29)
 f.front(0,0,.043,w-.07,h-.061,0x5c534f,M.METAL)
 for(const s of [-1,0,1]){
  const u=s*(a+b)*.5,v=s===0?b-.061:a-.068,z=s?.069:.061
  const shade=Math.min(.974,blind*(s<0?.68:s>0?1.03:1))
  f.front(u,-H*shade/2,z,v,H*(1-shade),s?0x646361:0x789095,M.WINDOW)
  f.front(u,H*(1-shade)/2,z,v,H*shade,0x8a8d7f,M.BLINDS)
  if(!l)continue
  if(s){
   f.box(s*b*.5,0,.071,.053,H+.032,.064,border,M.METAL,29)
   f.box(s*b*.54,-.106,.082,.036,.105,.033,0x7d7c76,M.METAL)
  }
  if(shade>.07&&l===2)f.box(u,H*(.5-shade),z+.011,v,.019,.018,frame,M.METAL,29)
 }
 if(l)f.box(0,-h/2-.017,.022,w+.062,.066,.147,tint(border,.93),M.METAL,31)
}
/** @param {Frame} q @param {Detail} l */
function doors(q,l){
 q.box(-.09,1.553,-.773,2.632,2.638,.073,putty,M.STUCCO,1)
 for(const s of [-1,1])q.sub(-.09+s*1.319,-.392,-s*pi/2).front(0,1.507,0,.784,2.565,putty,M.STUCCO)
 q.box(-.09,2.775,-.396,2.647,.144,.787,0xa6a096,M.STUCCO,33)
 q.box(-.09,1.513,-.222,.074,2.405,.552,powder,M.STUCCO,13)
 for(const s of [-1,1]){
  const f=q.sub(s*.592-.09,-.728)
  f.box(0,1.387,0,1.102,2.181,.128,frame,M.PLANK,29)
  f.box(0,1.38,.076,.958,2.113,.069,s<0?0x46332a:0x3e3029,M.PLANK,29)
  f.box(0,2.073,.121,.653,.427,.04,0x795f48,M.PLANK,29)
  f.front(0,2.075,.144,.583,.372,s<0?0xbabab3:0x919994,M.WINDOW)
  const box=q.sub(s*1.683-.09,.129)
  box.box(0,1.321,-.052,.414,.249,.162,white,M.METAL,29)
  box.box(0,1.481,-.032,.46,.057,.215,powder,M.METAL)
  if(!l)continue
  box.front(0,1.364,.035,.278,.031,steel,M.METAL)
  box.front(0,1.303,.042,.141,.046,0xddd9c1,M.PLANK)
  box.box(.139,1.295,.044,.034,.04,.032,steel,M.CHROME)
  f.box(-.368*s,1.282,.131,.06,.22,.046,0xc4a16d,M.CHROME,29)
  f.pipe([-.367*s,1.265,.147],[-.367*s,1.265,.232],.042,0xa99570,M.CHROME,.053,8)
  for(const u of [-.182,.192])for(const v of [.849,1.475]){
   f.box(u,v,.124,.327,.533,.045,black,M.PLANK,29)
   f.front(u,v,.149,.254,.466,0x4a392e,M.PLANK)
  }
  f.flat(0,.317,.562,.812,.514,s>0?0x544338:0x514e4a,M.MATTE)
  f.pole(0,.411,2.644,.084,.113,0xe9d6a2,M.GLASS,.121,9)
 }
}
/** @param {Frame} q @param {Detail} l */
export function twinFront(q,l){
 const r=rng(30517)
 q.front(-.09,4.129,0,2.638,2.84,putty,M.STUCCO)
 q.front((-5.774-1.409)/2,2.79,0,5.774-1.409,5.518,putty,M.STUCCO)
 q.front((5.774+1.229)/2,2.79,0,5.774-1.229,5.518,putty,M.STUCCO)
 doors(q,l)
 pictureLight(q,l,-3.533,1.861,2.624,1.219,.093)
 pictureLight(q,l,3.531,1.819,2.959,1.244,.571)
 tracks(q,l,-3.676,4.657,1.821,1.091,2,white,.224)
 tracks(q,l,3.522,4.633,1.784,1.119,2,white,.496)
 const yard=span(q,4.493,1.362,5.823,.166)
 yard.box(0,.784,0,yard.len,1.182,.078,0x73523b,M.VERTICAL_SIDING,31)
 for(const t of [-.5,.5])yard.box(t*yard.len,.916,.023,.092,1.548,.116,0x58422e,M.PLANK,31)
 yard.box(0,1.57,.011,yard.len,.058,.102,black,M.PLANK)
 if(!l)return
 for(let i=0;i<14;i++)yard.box(((i+.5)/14-.5)*yard.len,1.462,0,.028,.216,.038,black,M.PLANK)
 for(const [x,z,k]of [[-3.427,.612,.762],[-2.16,.597,.49],[-5.084,.457,.604]]){
  pots(q,x,z,r,l,k,k<.6?0xe4c7b1:0,.162)
 }
 for(const x of [-2.681,2.497]){
  q.front(x,.463,.016,.435,.114,black,M.BLINDS)
  q.box(x,.382,.024,.461,.034,.108,0x736d61,M.CONCRETE)
 }
 for(const x of [-3.521,-1.417,1.422,3.668])q.flat(x,.177,2.512,.019,3.303,0x8f8375,M.MATTE)
 q.flat(.003,.169,2.348,11.43,.016,0x867c72,M.MATTE)
 for(const x of [-5.48,5.607])spout(q,l,x,.032,5.481,putty,.352)
}
