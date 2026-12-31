// College opposite Wesley. The two wooden poles beside the mail box
// carry the service drops to the houses east of the school. The lowest
// line is black communications cable, well below the crossarms.
import {pi,M} from './palette.js'
import {sign} from './atlas.js'
import {specs,paint} from './motors.js'
import {ash,bollard} from './calAshPlan.js'
import {hydrant} from './calOxfordJackWalk.js'
import {span} from './willowApproachCraft.js'

const grey=0x958d82,white=0xeae6d8,wire=0x202426,oak=0x947556
const poles=[[-135.967,-199.76,11.31],[-124.87,-199.609,11.935],[-76.423,-199.516,12.112]]
function post(q,l,h,k){
 q.pole(0,0,.105,h-.107,.151,oak,M.BARK,.119,l?10:7)
 for(let y of [1.074,1.299,1.338,1.519])q.pole(0,0,y,.049,.167,0xe1b137,M.METAL,.165,8,false)
 for(let d of [h-.491,h-1.706]){
  q.box(-.126,d,0,.132,.153,2.512,0x795740,M.PLANK)
  for(let t of [-1,1]){
   q.pipe([.021,d-.761,0],[-.125,d,t*.875],.029,grey,M.METAL,.028,6,false)
   q.pole(-.125,t*1.055,d+.051,.192,.052,0x556b65,M.CHROME,.048,7,false)
   q.pole(-.125,t*1.055,d+.2,.045,.085,white,M.CHROME,.062,7)
  }
 }
 const steel=0xacaca4
 if(k===1){
  // Two cans hung on brackets on the College side.
  q.box(0,8.958,.219,1.294,.289,.182,grey,M.METAL)
  for(let s of [-.472,.472]){
   q.pole(s,.459,8.527,1.059,.32,steel,M.METAL,.326,10)
   q.pole(s,.459,9.546,.117,.354,0x777b78,M.METAL,.347,10)
   if(l){
    q.pole(s,.459,9.658,.24,.069,0x5c584d,M.METAL,.05,7)
    q.pipe([s,9.885,.454],[-.128,h-1.476,s*2.14],.019,wire,M.METAL,.019,5,false)
   }
  }
  q.pipe([.043,6.428,0],[.011,7.342,1.655],.051,grey,M.METAL)
  q.pipe([.011,7.342,1.655],[.004,7.441,2.464],.048,grey,M.METAL)
  q.ball(0,7.397,2.469,.213,steel,M.METAL,.106,.377,l?10:6)
  q.ball(0,7.345,2.484,.176,0xf9e7bb,M.GLOW,.062,.304,l?10:6)
 }
 if(!l)return
 q.pole(.148,.046,.131,6.907,.037,0xbab5aa,M.METAL,.047,6)
 for(let y of [.751,2.657,4.796,5.784])q.pole(0,0,y,.036,.164,grey,M.METAL,.173,9)
 q.box(.052,4.976,.166,.199,.543,.126,0xbab2a5,M.METAL)
 q.box(.038,2.071,.154,.154,.251,.027,0xc8a152,M.METAL)
 q.front(.042,2.07,.171,.087,.135,wire,M.MATTE)
}
function spanLines(f,l){
 for(let j=0;j<poles.length-1;j++){
  const [x,z,h]=poles[j],[X,Z,H]=poles[j+1]
  for(let [offset,d,r]of [[-1.055,.249,.013],[1.055,.249,.013],[1.055,1.459,.015],
    [0,4.488,.025],[-.076,5.678,.035],[.061,5.873,.017]]){
   if(!l&&r<.02)continue
   const pt=t=>[x-.094+(X-x)*t,h+(H-h)*t-d-(X-x)*.056*t*(1-t),z+offset+(Z-z)*t]
   const n=l?7:3
   for(let i=0;i<n;i++)f.pipe(pt(i/n),pt((i+1)/n),r,wire,M.METAL,r,4,false)
  }
 }
}
function mail(q,l){
 const blue=0x254264
 for(let x of [-.22,.22])for(let z of [-.205,.205])q.box(x,.379,z,.069,.577,.071,blue,M.METAL,15)
 q.box(0,.917,0,.601,.821,.541,blue,M.METAL)
 q.pipe([-.301,1.303,0],[.301,1.303,0],.272,blue,M.METAL,.272,l?14:8)
 if(!l)return
 q.front(0,1.259,.281,.439,.089,0x182534,M.MATTE)
 q.box(0,1.216,.311,.464,.056,.113,0x687894,M.METAL)
 q.front(0,.953,.279,.337,.286,white,M.MATTE)
 sign(q,0,1.024,.288,.299,.072,'U.S. MAIL',blue,'Sans',782)
 q.front(0,.961,.288,.284,.019,0xb6433e,M.MATTE)
 sign(q,0,.892,.289,.256,.047,'PALO ALTO',blue,'Sans',639)
 for(let s of [-1,1])q.sub(.307*s,0,-pi*s*.5).front(0,1.149,0,.296,.213,white,M.MATTE)
}
const regs=[[-125.519,-197.693,pi+.016,9,1],[-112.768,-197.717,pi-.017,8,12],
 [-110.499,-185.988,-.006,10,8]]
export function onCollege(w){
 const f=ash(null)
 for(let [x,z,a,k,c]of regs){
  const q=f.sub(x,z,a)
  w.lotCars.push([q.x,q.z,q.a,k,paint[c],0])
 }
 const b=f.sub(-124.868,-197.117)
 w.light?.add(b.x,b.z,7.592,.607)
}
export function street(f,l,g){
 if(g){
  for(const [x,z]of poles)bollard(g,f,x,z,.159)
  bollard(g,f,-145.639,-199.721,.188)
  bollard(g,f,-86.812,-199.496,.186)
  g.rect(f,-138.232,-199.742,.642,.577,.041)
  for(const [x,z,a,k]of regs){
   const [u,v]=specs[k]
   g.rect(f.sub(x,z,a),0,0,u-.092,v-.069,.078)
  }
  return
 }
 for(let j=0;j<poles.length;j++){
  const [x,z,y]=poles[j]
  post(f.sub(x,z),l,y,j)
 }
 spanLines(f,l)
 hydrant(f.sub(-145.639,-199.721,.044,.139),l)
 hydrant(f.sub(-86.812,-199.496,.016,.139),l)
 mail(f.sub(-138.232,-199.742,.125),l)
 const a=span(f,-88.851,-198.72,-84.442,-198.729)
 a.flat(0,.143,-.082,a.len,.153,0xaa483e,M.MATTE)
 a.front(0,.069,.013,a.len,.128,0x92372d,M.MATTE)
 for(let [x,z,i]of [[-128.697,-196.569,1],[-122.336,-196.552,1],[-115.972,-196.547,1],[-109.593,-196.532,1],[-113.673,-187.066,-1],[-107.298,-187.088,-1]]){
  f.flat(x,.016,z,.862,.088,white,M.WHITELINE)
  f.flat(x,.019,z-.261*i,.093,.497,white,M.WHITELINE)
 }
}
