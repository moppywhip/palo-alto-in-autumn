// Cambridge Plaza. Four separate homes straddle an open court over one
// garage. The timber parapet in front of each small roof terrace ends
// below the upper window wall, then returns alongside the stair.
import {M,pi,rng} from './palette.js'
import {glass} from './display.js'
import {bush} from './garden.js'
import {site,panel,edge,sash} from './calBirchJoinery.js'
import {cal} from './calBirchPlan.js'
import {plinth,slats,rail} from './calCambridgePlazaBase.js'

const terra=0xaa7559,clay=0xa9775a,chalk=0xe2dfd0,linen=0xded3c1
const timber=0x815239,frame=0x5e4f43,blind=0x485855,cap=0x7b7772,roof=0xe7e3d8
const west=-20.409,east=-1.941

function living(q,l,w,d,t,brick,n){
 const back=q.sub(w,-d,pi)
 panel(back,0,w,3.301,12.249,0,linen)
 // The white jamb returns nearly to the outer side of the party wall.
 // Recess the glass well behind the sill and hang the horizontal awning
 // from three rods above the lower transom.
 const x=t,X=w-1.457
 panel(q,0,x,3.295,9.704,0,brick)
 panel(q,x,X,9.192,9.704,0,brick)
 panel(q,X,w,3.291,9.712,.004,chalk)
 edge(q,x,-.409,x,0,3.298,9.194,0x744d34)
 edge(q,X,0,X,-.409,3.287,9.194,0xb9ac93)
 q.box((x+X)/2,9.216,-.204,X-x,.072,.404,0x8c674f,M.STUCCO,32)
 const curtain=q.sub(x,-.338),step=(X-x)/3
 sash(curtain,l,[0,step,step*2,X-x],{base:3.364,sill:3.449,head:9.191,width:.071,frame:timber,
  transom:6.529,doors:[2],coating:.624,clear:true})
 q.front((x+X)/2,6.238,-.991,X-x+.047,5.963,0x38413f,M.MATTE)
 q.flat((x+X)/2,3.349,-.421,X-x,.859,0x72695a,M.STONE)
 q.box((x+X)/2,6.008,-.337,X-x,.096,.105,frame,M.METAL,3)
 q.box((x+X)/2,7.816,-.327,X-x,.089,.082,0x885c48,M.PLANK,3)
 q.box((x+X)/2,6.089,.224,X-x+.246,.114,1.154,timber,M.PLANK)
 q.box((x+X)/2,6.011,.748,X-x+.289,.123,.079,0x5d4132,M.METAL)
 for(let j=0;j<=3;j++){
  const u=x+(X-x)*j/3
  q.pipe([u,6.077,.737],[u,6.931,-.288],.023,frame,M.METAL,.023,5)
 }
 const u=X+.618
 const windows=[[u,7.951,.91,2.053],[u,6.019,.523,.489],[x*.426,8.512,.441,.422],[x*.47,5.217,1.093,1.005]]
 for(let [a,y,b,h]of windows){
  q.box(a,y,.026,b+.132,h+.127,.131,frame,M.METAL)
  q.front(a,y,.098,b,h,blind,M.MATTE)
  glass(q,a,b,h*-0.5+y,h*.5+y,.104,.467)
 }
 q.box(.008,6.54,.023,.089,6.463,.109,chalk,M.STUCCO,15)
 q.box(w-.043,6.54,-.04,.092,6.455,.123,linen,M.STUCCO,15)
 if(!l)return
 // Thin pale courses stop and restart at the small windows.
 for(let j=1;j<10;j++){
  const y=3.278+j*.659
  q.front(x/2,y,.006,x,.031,0xd9bdab,M.STUCCO)
 }
 q.front((x+X)/2,9.433,.006,X-x,.027,0xc79e82,M.STUCCO)
 q.front(X+.728,6.452,.012,1.456,.012,0xcac4b5,M.STUCCO)
 q.box(1.977,6.549,.012,.038,6.373,.017,linen,M.METAL,3)
 q.box(1.954,4.388,.044,.039,.996,.086,linen,M.METAL)
 for(let j=0;j<14;j++)q.box(x+(j+.5)*(X-x)/14,6.157,.19,.065,.079,.986,timber,M.PLANK)
 const R=rng(n+2156)
 for(let j=0;j<3;j++){
  const u=x+(j+.5)*step,drop=R.b(.534,3.424)
  q.front(u,9.117-drop/2,-.479,step-.053,drop,R.pick([0x927865,0x796454,0xb29778]),M.MATTE)
  q.front(u,9.091-drop,-.463,step-.069,.023,0x59433d,M.MATTE)
 }
 // An interrupted row of doors and operable windows faces the shared
 // paths, which remain private one storey above the street.
 for(let y of [4.826,7.844,10.746])for(let u of [1.357,3.218,5.869]){
  const h=y>9?1.245:1.537
  back.box(u,y,.057,1.251,h+.131,.21,frame,M.METAL)
  back.front(u,y,.167,1.148,h,0x546062,M.WINDOW)
  if(l===2)back.front(u,y,.169,.031,h,0x625647,M.METAL)
 }
}
function shell(q,l,w,d,index){
 const h=q.sub(0,-1.916)
 panel(h,0,w,9.584,12.268,0,chalk)
 for(let [u,b,y]of [[.966,1.084,10.698],[3.884,2.788,10.896],[6.351,.724,10.839]]){
  h.box(u,y,.063,b+.148,1.977,.151,frame,M.METAL)
  h.front(u,y,.144,b,1.843,0x495657,M.MATTE)
  glass(h,u,b,y-.917,y+.913,.152,.522)
 }
 q.flat(w/2,9.702,-.961,w,1.924,0x9f9382,M.STONE)
 slats(q.sub(0,.044),l,.005,w-.028,9.696,10.775,8,4,true)
 const side=q.sub(w,0,-pi/2),other=q.sub(0,0,-pi/2)
 for(let [s,facing,ink]of [[side,1,chalk],[other,-1,linen]]){
  panel(s,0,d,3.315,9.731,0,ink)
  panel(s,1.906,d,9.731,12.251,0,ink)
  slats(s.sub(0,.042*facing),l,.048,1.852,9.715+facing*.007,10.785,8,2,true)
  if(l){
   s.box(1.039,8.493,.044*facing,.83,.749,.11,0x695745,M.METAL)
   s.front(1.039,8.493,.103*facing,.752,.681,0x49595b,M.WINDOW)
   for(let u of [3.51,d-.383])s.box(u,7.826,.011*facing,.041,8.809,.081,0xd0cbbb,M.STUCCO,15)
  }
 }
 q.box(w/2,12.221,-(d+1.898)/2,w+.144,.175,d-1.762,roof,M.TIN)
 const awning=q.sub(w/2,-(d+1.897)/2,index===1?.011:.003)
 if(l){
  // Slightly raised pale frames over the roof. The narrow central unit
  // is the only visible equipment in the 2025 orthophoto.
  for(let s of [-1,1]){
   awning.box(s*(w/2-.116),12.384,0,.129,.139,d-2.155,0xcec7b3,M.METAL)
   awning.box(0,12.391,s*(d/2-1.154),w-.231,.158,.124,0xd7d0c2,M.METAL)
  }
  awning.box(index%2?1.164:.796,12.503,-1.983,1.443,.418,1.022,cap,M.TIN)
  awning.flat(index%2?1.164:.796,12.719,-1.983,1.255,.856,0x7a8281,M.METAL)
 }
}


function terrace(q,l,w,index,front){
 // Each screen returns beside the planter, with the plants inboard of
 // the privacy slats. The shared court connects all four upper entries.
 const p=q.sub(0,front?2.588:2.157)
 const r=rng(index*37)
 if(!front)slats(p,l,.062,w-.071,3.368,4.272,6,5,true)
 for(let s of [-1,1]){
  const u=p.sub(s<0?.044:w-.065,-.117,-pi/2)
  slats(u,l,.024,front?2.151:1.761,3.309+(s<0?.012:.002),4.516,9,2,true)
 }
 if(!l)return
 for(let [x,z]of [[.779,-.687],[w-.829,-.691]]){
  const u=p.sub(x,z)
  u.box(0,3.563,0,.671,.511,.678,0x967962,M.PLANK,31)
  u.flat(0,3.823,0,.594,.573,0x764a35,M.SOIL)
  bush(u,0,3.821,0,.482,r.b(.433,.846),r.pick([0x475434,0x65713a,0x526333]),r,l)
 }
 if(index===2){
  p.pole(.747,-.672,3.794,1.883,.052,0x514031,M.PLANK,.023,7)
  for(let j=0;j<7;j++)bush(p,r.b(.379,1.449),r.b(4.717,5.34),r.b(-1.16,-.557),.447,.735,0x516736,r,l)
 }
 for(let [x,z,a]of [[3.091,-1.116,.242],[4.882,-1.148,-.34]]){
  const u=p.sub(x,z,a)
  u.box(0,3.772,0,.551,.093,.509,0x686153,M.METAL)
  u.box(0,4.024,-.235,.552,.516,.064,0x79654e,M.PLANK)
  if(l===2)for(let s of [-1,1])for(let t of [-1,1])u.pole(.208*s,.189*t,3.309,.444,.017,frame,M.METAL,.018,5)
 }
 p.pole(3.976,-.705,3.304,.776,.04,frame,M.METAL,.051,6)
 p.pole(3.976,-.705,4.057,.071,.449,0x73513b,M.PLANK,.449,9)
}
function courts(f,l){
 for(let [x,X]of [[west-.004,-20.181],[-2.246,east]]){
  f.box((x+X)/2,6.597,-126.382,X-x,6.573,6.644,0xcdc0a8,M.STUCCO,31)
  f.box((x+X)/2,9.912,-126.389,X-x+.149,.104,6.708,0xa49b8a,M.METAL)
 }
 for(let [x,z,X,Z]of [[-20.383,-140.248,-2.017,-140.248],[-20.354,-109.651,-20.354,-140.178],[-2.012,-109.697,-2.012,-140.257]]){
  const d=Math.hypot(X-x,Z-z)
  const p=f.sub(x,z,Math.atan2(Z-z,X-x))
  p.box(d/2,3.827,0,d,1.016,.151,0xa3927d,M.STUCCO,3)
  p.box(d/2,4.378,0,d-.174,.096,.167,rail,M.PLANK,51)
 }
 if(l){
  const r=rng(2025)
  for(let x of [-19.185,-3.198]){
   f.box(x,3.57,-126.622,1.219,.517,4.668,0x88543d,M.PLANK,31)
   for(let j=0;j<4;j++)bush(f,x,3.827,-128.194+j*1.12,.633,r.b(.631,1.44),r.pick([0x446033,0x6c7e48,0x576a33]),r,l)
  }
 }
}
const homes=[
 [62567,-10.705,-112.383,8.443,10.557,2.819,terra],
 [62568,-20.189,-112.621,7.879,10.492,2.988,clay],
 [62569,-20.271,-129.529,7.962,10.517,2.704,terra],
 [62570,-10.713,-129.633,8.53,10.374,2.934,clay]
]
export const plaza=homes.map(([id,x,z,w,d,t,brick],index)=>{
 const base=index===0
 return site(id,(b,r,l)=>{
  const f=cal(b),q=f.sub(x,z)
  if(base){
   plinth.draw(b,l)
   courts(f,l)
  }
  living(q,l,w,d,t,brick,index)
  shell(q,l,w,d,index)
  terrace(q,l,w,index,index<2)
 },(g,f)=>{
  if(base)plinth.block(g,f)
 },base?plinth.grade:null,base?plinth.extent:null)
})
