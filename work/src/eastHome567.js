// The two-storey flats immediately east of the Klay drive. Roof points
// at 5.7 m and a stepped landing at 2.94 m survive beneath the canopy.
import {Frame} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {sign} from './atlas.js'
import {skin,pair,border,pave} from './eastHomeParts.js'
import {slider,rail,boxDoor} from './eastHomeModern.js'
import {bush,pots,tuft} from './garden.js'

const h=pi/2
const white=0xebe5d3,wall=0xd3c8b1,teak=0x926549,ink=0x544e40
const gravel=0xb2aca1,grey=0xb7ad96,navy=0x546667,clay=0x996646
const stone=0xb8ac94,glass=0x7e9694
function terrace(f,l,x,z,X,Z,y){
 const a=(x+X)/2,b=(z+Z)/2
 f.box(a,y-.138,b,X-x,.276,Z-z,white,M.STUCCO)
 f.box(a,y-.139,b,X-x+.036,.229,Z-z+.036,teak,M.PLANK,15)
 f.flat(a,y+.006,b,X-x-.132,Z-z-.132,gravel,M.ROOF)
 if(!l)return
 f.box(a,y+.027,b,X-x+.121,.077,Z-z+.121,ink,M.METAL,15)
 f.box(a,y+.056,b,X-x+.116,.016,Z-z+.11,white,M.METAL,16)
 for(let t of pair){
  f.box(a,y+.066,b+t*(Z-z-.066)*.5,X-x+.075,.051,.148,ink,M.METAL,31)
  f.box(a+t*(X-x-.072)*.5,y+.066,b,.153,.051,Z-z-.147,ink,M.METAL,31)
 }
}
function window(q,l,x,y,w,drawn){
 const c=0x807862
 slider(q,l,x,y,.006,w,1.35,w>2.2?3:2,c,drawn,glass)
 if(!l)return
 q.box(x,y+.733,.087,w+.246,.103,.221,white,M.STUCCO,31)
 q.box(x,y-.757,.109,w+.195,.099,.229,grey,M.CONCRETE,31)
 if(l===2)q.box(x,y+.271,.083,w+.016,.04,.052,c,M.METAL,29)
}
export function install567(data){
 // Keep the shaded passage below the upstairs walk open between posts.
 const a=data.b.find(r=>r[0]===55809)
 if(a?.[4]?.length===16&&a[4][0]===638.48)for(let [i,x] of [[0,639.868],[6,639.549],[8,639.549],[10,641.926],[12,641.926],[14,639.868]])a[4][i]=x
}
function gallery(p,l,len,n,seed,nav){
 const steps=seed===569
 for(let i=0;i<=n*2;i++){
  const x=steps&&i===2?-3.253:(i/(2*n)-.5)*(len-.194)
  if(nav)nav.rect(p,x,1.352,.106,.144,.043)
  else p.box(x,2.873,1.352,.099,5.484,.139,white,M.STUCCO,15)
 }
 if(nav)return
 p.box(0,2.842,.727,len,.171,1.438,grey,M.AGGREGATE)
 p.box(0,2.857,1.458,len+.063,.265,.131,white,M.STUCCO,31)
 p.flat(0,.137,.742,len,1.599,grey,M.AGGREGATE)
 const R=rng(seed),a=len/n
 for(let i=0;i<n;i++){
  let g=p.sub((i+.5)*a-len*.5,0),side=i%2?-1:1
  for(let k=0;k<2;k++){
   let y=k?2.946:.151
   boxDoor(g.sub(.297*a*side,.01,0,y),l,k?navy:0x596a63)
   window(g,l,-.127*a*side,y+1.451,Math.min(a*.394,1.896),R.b(.108,.82))
   if(l){
    const x=side*(a*.297-.725)
    g.box(x,y+1.851,.072,.114,.283,.126,ink,M.METAL)
    g.front(x,y+1.863,.138,.103,.169,0xfff0c9,M.GLOW)
    g.flat(.297*a*side,y+.006,.458,.778,.404,0x786654,M.FABRIC)
    if(l===2&&R()>.613)pots(g.sub(-a*.34*side,.388),0,0,R,l,.618,0,y)
   }
  }
 }
 if(steps){
  rail(p.sub(-5.565,1.326),l,4.687,2.934,.884,ink,3)
  rail(p.sub(3.054,1.326),l,9.836,2.934,.884,ink,3)
 }else rail(p.sub(0,1.326),l,len-.106,2.934,.884,ink,3)
}
function stair(q,l){
 const y=2.939,k=16,d=.259,depth=k*d
 for(let j=0;j<k;j++){
  const t=.137+(y-.137)*(1-j/k)
  q.box(0,t-.047,(j+.5)*d,1.234,.104,d+.032,grey,M.AGGREGATE)
  if(l)q.box(0,t-.022,d*(j+1)+.017,1.242,.037,.027,ink,M.METAL)
 }
 for(let s of pair){
  const x=.58*s
  q.beam([x,y-.131,-.047],[x,.112,depth],.159,.085,ink,M.METAL)
  q.beam([x,y+.853,0],[x,1.052,depth],.056,.077,ink,M.METAL)
  for(let j=0;j<k;j+=l?1:3){
   let t=y-(y-.143)*j/k
   q.box(x,t+.418,j*d,.033,.972,.035,ink,M.METAL)
  }
 }
}
function lobby(q,l){
 for(let k=0;k<2;k++){
  const y=k===0?.13:2.957
  window(q,l,-2.919,y+1.449,2.462,k?.341:-.592)
  window(q,l,2.744,y+1.415,3.052,k?.913:.224)
  if(k)window(q,l,-.547,4.433,.946,.319)
 }
 const p=q.sub(-.527,.012)
 boxDoor(p.sub(0,0,0,.218),l,navy,true)
 p.box(.786,1.298,.041,.192,2.331,.151,teak,M.PLANK)
 p.box(-.774,1.298,.041,.165,2.331,.151,teak,M.PLANK)
 p.box(0,2.426,.622,2.406,.203,1.556,teak,M.PLANK)
 p.box(0,2.541,.608,2.462,.088,1.652,white,M.METAL)
 p.box(0,.168,.612,2.502,.166,1.677,grey,M.AGGREGATE,31)
 sign(p,0,2.429,1.407,.557,.178,'567',white,'Sans',579,4)
 if(l){
  p.box(1.251,1.599,.064,.424,.791,.134,ink,M.METAL)
  p.front(1.253,1.609,.138,.354,.678,gravel,M.METAL)
  for(let j=0;j<6;j++){
   p.front(1.212,1.431+j*.076,.144,.214,.045,white)
   p.disk(1.378,1.431+j*.076,.147,.019,.019,ink,M.METAL,6)
  }
  for(let s of pair){
   p.box(.961*s,2.299,.94,.031,.049,.644,white,M.PLANK)
   p.pole(.928*s,1.231,.233,2.119,.051,teak,M.PLANK)
  }
  p.flat(0,.256,.688,.922,.571,0x766348,M.FABRIC)
 }
}
export function forest567(b,r,l,nav){
 const f=new Frame(b),west=(x,z)=>f.sub(x,z,h)
 gallery(west(639.843,263.043),l,10.086,2,567,nav)
 gallery(west(639.54,236.972),l,9.439,2,568,nav)
 gallery(west(641.904,249.881),l,16.106,3,569,nav)
 if(nav){
  nav.rect(f,639.711,249.335,1.441,5.996)
  nav.rect(f,643.514,268.776,2.338,1.199,.046)
  return
 }
 const P=(x,z,X,Z)=>skin(f,(x+X)/2,(z+Z)/2,X-x,Z-z,.116,5.626,wall,M.STUCCO)
 P(639.868,258.039,649.868,268.108)
 P(639.549,232.248,649.82,241.781)
 P(641.926,241.734,649.843,258.116)
 terrace(f,l,638.203,257.917,649.961,268.295,5.703)
 terrace(f,l,637.975,232.099,649.976,241.843,5.708)
 terrace(f,l,640.337,241.895,649.969,257.891,5.716)
 stair(f.sub(639.731,247.996),l)
 f.box(639.796,2.846,247.288,1.568,.178,1.466,grey,M.AGGREGATE)
 rail(f.sub(639.05,247.225,h),l,1.389,2.949,.882,ink,3)
 rail(f.sub(639.706,246.641,pi),l,1.484,2.958,.897,ink,3)
 const end=f.sub(644.065,268.111)
 lobby(end,l)
 end.box(-4.993,2.911,.122,1.814,.301,.249,teak,M.PLANK)
 end.box(0,2.992,.044,11.398,.116,.226,white,M.STUCCO,31)
 end.box(-4.883,2.916,.032,.869,5.592,.117,wall,M.STUCCO,31)
 for(let y of [1.663,4.397]){
  const side=f.sub(649.904,250.07,-h)
  for(let i=0;i<7;i++)window(side,l,(i-3)*4.949,y,i%2?1.622:2.194,.608)
  for(let s of pair)window(f.sub(644.457,232.206,pi),l,2.98*s,y,1.984,.628)
 }
 for(let j=0;j<5;j++)f.pole(644.242,234.069+j*7.688,5.698,.413,.096,grey,M.METAL)
 pave(f.sub(643.481,269.37),1.472,4.808,.14,stone)
 pave(f.sub(637.524,232.654),1.671,41.51,.143,0xb1a591,M.CONCRETE,15)
 border(f.sub(640.202,270.986,-h),l,5.038,1.121,1.866,0x546b37,0,465,true)
 border(f.sub(646.942,268.828),l,4.077,1.126,.659,0x728042,0,322)
 f.flat(639.427,.135,249.588,2.562,15.973,stone,M.CONCRETE)
 if(l){
  const R=rng(567)
  for(let k=0;k<7;k++)bush(f,641.022+R()*.769,.14,268.917+k*.631,.484,.501+R()*.431,0x63703c,R,l,0xd0a78a)
  for(let j=0;j<9;j++)tuft(f,644.723+j*.47,.129,269.663+R()*.411,.496,.408,0x7f8439,R)
  pots(f.sub(644.839,269.449),-.017,0,R,l,1.119,0xf1e3d7)
  for(let x of [639.798,648.924])end.pole(x-644.065,.147,.137,5.424,.044,white,M.METAL)
 }
}

