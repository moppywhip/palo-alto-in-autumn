// The white townhouses west of the Cambridge driveway share a
// chimney line, with a pergola standing back from the low street edge.
import {pi,M} from './palette.js'
import {ring,square,perimeter} from './willowApproachCraft.js'
import {pane,downpipe,service,units} from './calAshMasonry.js'
import {ash,apron,site,outline} from './calAshPlan.js'
import {hedge} from './calYaleLots.js'

const wall=0xe5e1d7,trim=0xf0eddf,silver=0xb1b4a8,pine=0x795342
const steel=0x4b4a46,shadow=0x8d8274,aloe=0x729489
const row=f=>f.sub(-255.577,-112.769,.011407)
const plan=[-8.853,0,0,0,0,-13.343,-2.57,-13.343,-2.57,-15.944,-.162,-15.944,
 -.162,-35.208,-2.729,-35.208,-2.729,-36.624,-9.023,-36.624,-9.023,-29.058,
 -10.792,-29.058,-10.792,-24.038,-9.036,-24.038,-9.036,-6.141,-10.644,-6.141,
 -10.644,-1.182,-8.853,-1.182]
const land=apron(),q=row(ash(null))
land.put(q,square(-4.711,1.729,9.716,3.69),.141,0x957861,M.SOIL)
land.put(q,square(-3.948,2.144,7.748,2.947),.149,0x638142,M.GRASS)
land.put(q,[.031,-33.64,.578,-33.64,.578,3.565,-.051,3.565],.14,0xbdb6ad,M.CONCRETE)
// Lane west of the townhouses, with the front edge on the walk
// and six garage doors under the projecting upstairs rooms.
land.put(ash(null),[-270.781,-108.562,-266.214,-108.528,-264.373,-111.491,
 -264.507,-143.306,-264.342,-145.863,-271.665,-145.893,-271.521,-114.01],
 .146,0xaba494,M.CONCRETE)
land.put(ash(null),[-266.178,-108.509,-264.371,-108.517,-264.411,-111.672],
 .149,0x96915f,M.GRASS)
function westernGates(q,l){
 const west=q.sub(-9.037,0,pi/2)
 for(let [x,z,w]of [[-3.574,1.642,4.32],[-9.017,.023,4.89],[-14.916,.023,4.77],
  [-20.792,.023,4.92],[-26.409,1.793,3.213],[-32.58,.023,4.873]]){
  const a=west.sub(x,z)
  casement(a,l,0,3.877,.066,2.311,1.316,0x7b817c)
  a.box(0,1.267,.064,w+.097,2.266,.128,0x615e53,M.METAL,29)
  a.front(0,1.267,.134,w,2.188,0xd7d3c5,M.METAL)
  if(!l)continue
  for(let j=0;j<4;j++){
   const y=.437+j*.551
   a.box(0,y,.144,w-.035,.512,.031,0xd5d2c6,M.METAL,29)
   if(l===2)for(let i=-2;i<=2;i++)
    a.box(i*w*.194,y,.162,w*.17,.37,.013,0xc9c7be,M.METAL,29)
  }
  a.box(.019,1.23,.187,.164,.043,.051,steel,M.METAL)
  a.box(w*.5+.163,2.223,.126,.181,.224,.154,steel,M.METAL)
  a.front(w*.5+.163,2.223,.206,.134,.157,0xffdf94,M.GLOW)
 }
 if(!l)return
 for(let j=0;j<5;j++)q.flat(-12.972,.148,-2.336-j*7.485,4.628,.018,0x847a68,M.MATTE)
}
function cornice(a,i){
 // Rectilinear eaves are mitered along the inside and outside turns.
 const step=j=>plan[(j+plan.length)%plan.length]
 const cut=j=>Math.sign((step(j)-step(j-2))*(step(j+3)-step(j+1))-
  (step(j+1)-step(j-1))*(step(j+2)-step(j)))
 const n=a.len/2,t=.069,X=-n+t*cut(i*2),Y=n-t*cut(i*2+2)
 const A=a.p(X,5.262,t),B=a.p(Y,5.262,t),C=a.p(Y,5.434,t),D=a.p(X,5.434,t)
 a.b.quad(A,B,C,D,trim,M.CONCRETE)
 a.b.quad(D,C,a.p(n,5.434,0),a.p(-n,5.434,0),trim,M.CONCRETE)
 a.b.quad(B,A,a.p(-n,5.262,0),a.p(n,5.262,0),trim,M.CONCRETE)
}
function shade(q,l,w,d,x,z,h){
 const r=q.sub(x,z)
 for(let s of [-1,1]){
  for(let t of [-1,1])r.box(s*w/2,h-.987,t*d/2,.113,2.213,.112,pine,M.PLANK,15)
  r.box(s*w/2,h,0,.194,.206,d+.392,pine,M.PLANK)
  r.box(0,h+.148,d/2*s,w+.477,.117,.138,0x674b3c,M.PLANK)
 }
 const n=l?Math.ceil(w/.206):6
 for(let i=0;i<n;i++)r.box((i-(n-1)/2)*w/n,h+.188,0,.072,.095,d+.641,0x7b5742,M.PLANK,31)
}
function block(q,x,X,z,Z,h,b=4.172){
 const w=X-x,d=Z-z,a=(x+X)/2,c=(z+Z)/2
 q.box(a,(h+b)/2,c,w,h-b,d,wall,M.STUCCO,15)
 q.box(a,h-.083,c,w+.077,.171,d+.065,trim,M.CONCRETE,31)
 q.flat(a,h+.009,c,w-.248,d-.243,shadow,M.ROOF)
}
function stack(q,x,z,h){
 q.box(x,h*.5,z,1.123,h,.616,wall,M.STUCCO,31)
 q.box(x,h-.118,z,1.265,.224,.757,trim,M.CONCRETE)
 q.pole(x,z,h-.008,.137,.172,steel,M.METAL,.175,8,'end')
 q.pole(x,z,h+.118,.054,.23,0x655b56,M.METAL,.184,8,'end')
}
function casement(q,l,x,y,z,w,h,glass=aloe){
 q.box(x,y,z,w,h,.097,silver,M.METAL,29)
 for(let k of [-1,0,1]){
  const r=k? .239:.46
  q.front(x+k*w*.355,y,z+.058,w*r-.03,h-.072,k?0x5a6463:glass,k?M.WINDOW:M.BLINDS)
 }
 if(l===2)q.box(x,y-h/2,z+.049,w+.051,.058,.176,trim,M.CONCRETE,29)
}
function massing(q,l){
 perimeter(q,plan,(a,i)=>{
  a.front(0,2.732,0,a.len,5.462,wall,M.STUCCO)
  cornice(a,i)
 })
 // A lower roof terrace faces the street. The inland rooms step
 // upward in two bands and form separate decks over the alley.
 q.b.poly([ring(q,plan)],5.462,shadow,M.ROOF)
 block(q,-8.819,-.029,-12.611,-4.413,7.626)
 block(q,-9.008,-.051,-13.301,-7.841,8.194)
 block(q,-8.879,-2.601,-15.956,-12.388,8.087)
 block(q,-9.041,-.167,-22.873,-15.904,8.231)
 block(q,-10.73,-.183,-28.773,-22.971,6.721)
 block(q,-9.013,-.179,-35.157,-28.725,8.141)
 block(q,-8.977,-2.749,-36.608,-35.158,8.282)
 for(let z of [-9.621,-17.537,-31.964])block(q,-8.921,-6.912,z-2.539,z+2.522,9.101)
 stack(q,-6.984,.244,7.319)
 stack(q,-9.086,-14.817,10.126)
 stack(q,-9.104,-29.655,10.221)
 shade(q,l,3.944,3.529,-2.285,-2.053,7.116)
 shade(q,l,4.011,3.811,-3.048,-25.717,8.193)
 casement(q,l,-2.647,3.422,.011,2.716,1.311)
 pane(q,l,-5.418,3.422,.011,1.192,1.299,silver,0x728389,1,2,true,.043)
 pane(q,l,-2.811,6.362,-4.388,2.148,2.046,silver,0x676c67,1,2,false,.067)
 pane(q,l,-6.349,6.298,-4.388,1.049,1.236,silver,0x6a7574)
 const back=q.sub(-3.813,-36.616,pi)
 pane(back,l,1.817,3.252,.011,2.128,1.426,silver,0x68828a,1,3)
 pane(back,l,1.344,6.876,.013,1.989,1.182,silver,0x6b7774,1,2)
 service(back,l,3.993,.052,trim)
 const parking=q.sub(0,0,-pi/2)
 for(let [x,z,y]of [[3.692,0,4.739],[10.36,-.05,6.867],[18.298,-.166,6.834],[24.474,-.18,5.719],[31.016,-.179,6.805]])
  pane(parking,l,x,y,z,1.538,.972,silver,0x666e6d,1,2)
 for(let [x,z]of [[.206,.08],[12.979,.078],[16.189,-.098],[31.406,-.086]])downpipe(parking,l,x,5.57,z,steel)
 westernGates(q,l)
 if(!l)return
 parking.box(1.197,1.13,.083,.794,1.674,.341,0xafa897,M.METAL,31)
 parking.box(1.198,1.321,.297,.689,.554,.142,steel,M.METAL)
 q.pole(-1.336,.141,.175,1.246,.037,steel,M.METAL)
 q.pipe([-1.336,1.364,.049],[-1.336,1.364,.362],.065,0xaa442d,M.METAL,.064,6)
 q.disk(-1.336,1.364,.366,.076,.076,0xb64a31,M.MATTE,8)
 units(q,l,8.178,[[-2.731,-10.715,1.548,1.363,.623],[-4.672,-18.725,1.382,1.521,.557]])
}
function roadside(q,l,g){
 // The taller chimney and the two shaded windows rise above a
 // low chain-link fence. A small sidewalk beacon sits at its end.
 if(g){
  g.rect(q,-4.545,1.157,9.288,.081,.029)
  g.rect(q,.218,-15.751,.268,34.267,.037)
  g.rect(q,-6.99,.327,1.119,.429,.04)
  g.rect(q,-1.011,2.845,.087,.114,.035)
 }else{
  q.box(.218,.041,-15.751,.268,.691,34.267,wall,M.STUCCO,31)
  q.box(.232,.731,.422,.249,.897,2.406,wall,M.STUCCO,31)
  q.front(-4.542,1.013,1.157,9.386,1.744,silver,M.FENCE)
  q.box(-4.542,1.916,1.153,9.382,.052,.049,silver,M.METAL)
  for(let i=0;i<=4;i++)q.pole(.112-i*2.318,1.155,.128,1.821,.037,silver,M.METAL,.037,6)
  const a=q.sub(-1.011,2.845,-pi*.53)
  a.pole(0,0,.092,2.731,.036,steel,M.METAL,.036,6,'end')
  a.sub(0,0,0,2.472).beam([-.301,.308,0],[.301,-.308,0],.831,.047,0xeaad36,M.METAL)
  a.box(0,1.885,0,.361,.433,.044,0xe7b23c,M.METAL)
  if(l){
   for(let i of [-1,1]){
    const v=a.sub(.084*i,0,0,2.461-.018*i)
    v.disk(0,.134,.049,.034,.036,steel,M.MATTE,7)
    v.front(0,.036,.048,.082,.143,steel,M.MATTE)
    for(let k of [-1,1]){
     v.beam([0,.085,.048+.004*k],[.044*k,.012,.048+.004*k],.027,.021,steel)
     v.beam([0,-.026,.048+.003*k],[.062*k,-.126,.048+.003*k],.031,.022,steel)
    }
   }
   a.beam([-.119,1.793,.031],[.123,2.015,.031],.041,.028,steel)
   a.front(-.092,1.851,.048,.089,.046,steel,M.MATTE)
  }
 }
 hedge(q,g,l,-7.924,1.637,-4.311,1.637,.986,.615,.149,0xcc8b42)
 hedge(q,g,l,-3.312,1.634,-1.859,1.634,.976,.725,.149)
}
function townhomes(f,l,g){
 const a=row(f)
 if(g)outline(g,a,plan)
 else massing(a,l)
 roadside(a,l,g)
}
export const cambridgeHomes=site(44647,townhomes,(f,g)=>townhomes(f,0,g),land)
