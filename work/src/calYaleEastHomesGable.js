// Oxford between the embankment drive and the timber gallery.
// The roof is lowest over the clipped garage bay to the left of
// the gable. A second, higher ridge runs across the centre.
import {pi,M,rng} from './palette.js'
import {ash,apron,site} from './calAshPlan.js'
import {lot,row,tarmac,hedge} from './calYaleLots.js'
import {facet} from './willowApproachCraft.js'
import {pane,service,downpipe} from './calAshMasonry.js'
import {woodFence} from './calOxfordNorthGardens.js'
import {fence} from './calCollegeWestYards.js'
import {bush,tuft} from './garden.js'

const plaster=0xadb19e,cream=0xf3ecdc,alpine=0xd4d7c5,shale=0x575454,glass=0x4f5c61
const dark=0x434641,sage=0x808873,clay=0x774e37
const green=f=>f.sub(-278.977,-293.882,pi)
const p=apron(),f=ash(null),w=5.122,d=8.231,a=1.453
const car=lot(row(-274.485,-298.721,0,0,pi/2+.013,[[4,11]],5.076,false))
p.put(f,[-276.022,-301.873,-272.217,-301.849,-272.507,-295.011,-276.219,-294.716],tarmac,0xc6b8a4,M.AGGREGATE)
p.put(f,[-286.998,-301.945,-276.141,-301.894,-276.126,-294.167,-286.957,-294.248],.148,0x897152,M.SOIL)
p.slab(-286.628,-284.182,-295.165,-281.162,0x896c52,M.GRAVEL,.153)
p.slab(-284.875,-273.189,-285.774,-280.879,0x746449,M.SOIL,.149)
p.slab(-272.535,-269.144,-301.841,-291.329,0x926b4a,M.SOIL,.15)
p.put(f,[-286.882,-304.471,-275.791,-304.374,-275.842,-303.353,-286.968,-303.398],.132,0x77543d,M.SOIL)

function canopy(q,l){
 const F=1.102,B=-d-.595,A=-w-.47,R=w+.394,D=-3.531
 const north=7.132,south=7.358,e=6.014
 // The front gable accounts for the first two-thirds of the
 // elevation. The short left-hand hip meets it along a valley.
 const t=a-3.499,v=x=>north+(x-a)*(north-e)/(a-t),u=x=>north-(x-a)*(north-e)/(R-a)
 const ridge=-.447,west=x=>south+(x-ridge)*(south-e)/(ridge-A)
 const V=-.538,E=v(V),N=D-.441
 const hip=(x,z,H,X,Z,Y,U,W,L)=>{
  const k=(X-x)*(W-z)-(U-x)*(Z-z)
  const ax=((Y-H)*(W-z)-(L-H)*(Z-z))/k,az=((L-H)*(X-x)-(Y-H)*(U-x))/k
  facet(q,[x,z,X,Z,U,W],(u,v)=>H+(u-x)*ax+(v-z)*az,shale,M.SHAKE,.116,alpine)
 }
 hip(A,F,e,t,F,e,V,D,E)
 hip(A,F,e,V,D,E,A,D,e)
 facet(q,[t,F,a,F,a,D,V,D],v,shale,M.SHAKE,.116,alpine)
 facet(q,[a,F,R,F,R,D,a,D],u,shale,M.SHAKE,.119,alpine)
 hip(ridge,N,south,A,D,e,V,D,E)
 hip(ridge,N,south,V,D,E,a,D,north)
 hip(ridge,N,south,a,D,north,R,D,e)
 facet(q,[A,D,ridge,N,ridge,B+2.003,A,B],west,shale,M.SHAKE,.114,alpine)
 facet(q,[ridge,N,R,D,R,B,ridge,B+2.003],X=>south-(X-ridge)*(south-e)/(R-ridge),shale,M.SHAKE,.116,alpine)
 for(let x of [A,R])q.box(x,e-.067,(F+B)/2,.103,.153,F-B+.125,cream,M.PLANK)
 facet(q,[A,B,R,B,ridge,B+2.003],(x,z)=>e+(z-B)*(south-e)/2.003,shale,M.SHAKE,.112,cream)
 q.box((A+R)/2,e-.058,B,R-A+.017,.162,.094,cream,M.PLANK)
 q.box((A+t)/2,e-.047,F,t-A+.112,.155,.135,cream,M.PLANK)
 q.box(a,north+.011,(F+D)/2,.123,.061,F-D+.122,shale,M.SHAKE)
 q.box(ridge,south+.027,(D+B+1.571)/2,.11,.057,D-B-2.414,shale,M.SHAKE)
 for(let x of [t,R]){
  q.beam([a,north-.052,F+x*.001],[x,e-.044,F+x*.001],.157,.184,cream,M.PLANK)
  if(x===R)q.beam([ridge,south+.011,N],[a,north+.017,D],.118,.099,shale,M.SHAKE)
 }
 q.b.tri(q.p(t,5.961,.627),q.p(R,5.961,.627),q.p(a,7.082,.627),plaster,M.VERTICAL_SIDING)
 q.box((R+t)/2,5.939,.674,R-t,.111,.143,cream,M.PLANK)
 if(l){
  for(let i=0;i<16;i++){
   const x=t+.223+i*.452,y=x<a?v(x):u(x)
   q.box(x,y-.155,.754,.079,.079,.719,cream,M.PLANK)
  }
  for(let x of [-4.289,-.231,3.149]){
   q.pole(x,-6.185,5.941,1.131,.088,0xa9a696,M.METAL,.111,9)
   q.pole(x,-6.185,7.046,.096,.138,alpine,M.METAL,.127,8)
  }
 }
}
function body(q,l){
 q.box(0,2.967,-d/2,w*2,6.096,d,plaster,M.STUCCO,15)
 q.box(1.554,3.102,.295,7.052,5.838,.638,plaster,M.STUCCO,15)
 q.box(-3.461,1.722,.629,3.482,3.373,1.311,plaster,M.STUCCO,15)
 // Hood above the garage, continuous across the inset front entry.
 const rise=(x,z)=>3.503-.271*z
 facet(q,[-5.442,-.067,5.357,-.067,5.357,1.961,-5.442,1.961],rise,shale,M.SHAKE,.111,alpine)
 q.box(-.047,2.922,1.953,10.865,.153,.119,cream,M.PLANK)
 for(let x of [-5.434,5.363]){
  q.beam([x,3.481,-.046],[x,2.921,1.978],.147,.117,cream,M.PLANK)
  q.box(x*.935,1.514,1.624,.137,2.915,.155,cream,M.PLANK)
 }
 if(l)for(let i=0;i<16;i++)q.box(-5.177+.684*i,2.854,1.596,.086,.11,.619,cream,M.PLANK)
 for(let x of [-4.244,-2.911,-.14,2.338,3.781]){
  const z=x< -2?.047:.647
  pane(q,l,x,4.697,z,x===-.14?.968:1.232,1.664,cream,glass,1,1,x>3,.092)
  q.box(x,3.822,z+.03,x===-.14?1.123:1.321,.11,.173,cream,M.PLANK,29)
 }
 const a=q.sub(-3.47,1.287)
 a.box(0,1.437,.034,3.202,2.615,.104,cream,M.PLANK,29)
 a.front(0,1.443,.096,2.923,2.413,0xd1d5cb,M.VERTICAL_SIDING)
 for(let s of [-1,1])for(let i=0;i<3;i++){
  const x=s*(.322+i*.392)
  a.box(x,2.197,.129,.373,.687,.073,cream,M.PLANK)
  a.front(x,2.212,.174,.299,.587,0x425259,M.WINDOW)
 }
 service(q,l,-.531,.669,sage,1.06,2.226)
 pane(q,l,2.695,1.571,.663,2.733,1.682,cream,glass,2,3,true)
 const rear=q.sub(0,-d,pi)
 q.box(0,1.639,-d-1.434,w*2+.034,3.301,2.943,plaster,M.STUCCO,14)
 facet(q,[-w-.261,-d+.074,w+.26,-d+.074,w+.26,-d-3.13,-w-.261,-d-3.13],
  (x,z)=>3.764+.171*(z+d),shale,M.SHAKE,.111,alpine)
 q.box(0,3.184,-d-3.119,2*w+.549,.151,.112,cream,M.PLANK)
 for(let x of [-3.767,-.831,1.439,3.324]){
  pane(rear,l,x,4.619,.051,1.446,1.358,cream,glass,1,2,x>0)
  pane(rear,l,x,1.621,2.968,1.457,1.6,cream,glass,2,2,x<0)
 }
 for(let s of [-1,1]){
  const b=q.sub(s*w,-d/2,-s*pi/2)
  for(let x of [-2.669,.434,2.469])for(let y of [1.764,4.508])
   pane(b,l,x,y,.059,1.351,y>3?1.481:.983,cream,glass,2,2,y<2)
  downpipe(b,l,-3.818,5.97,.061,alpine)
  downpipe(b,l,3.673,5.94,.067,cream)
 }
 canopy(q,l)
}
// Collection day on Oxford. A molded lip, a recessed pair of handles
// and a forward swoop distinguish the blue wheeled bin from the pail.
function recycling(q,l,blue){
 const c=blue?0x365ca3:dark,edge=blue?0x426fbb:0x565c54,size=blue?.628:.477,H=blue?1.072:.808
 const a=(s,t,h)=>q.p(s*size*(.373+h/H*.125),h,t*size*(.478+h/H*.074))
 for(let s of [-1,1]){
  const y=.084
  q.b.quad(a(-s,s,y),a(s,s,y),a(s,s,H),a(-s,s,H),c,M.MATTE)
  q.b.quad(a(s,s,y),a(s,-s,y),a(s,-s,H),a(s,s,H),c,M.MATTE)
  q.pipe([s*size*.306,.112,-size*.367],[s*size*.497,.112,-size*.367],.111,0x242729,M.MATTE,.111,l?9:6)
 }
 q.box(0,H-.013,.017,size*1.041,.083,size*1.189,c,M.MATTE)
 q.box(0,H+.045,.008,size*1.067,.071,size*1.165,edge,M.MATTE)
 if(l){
  for(let s of [-1,1]){
   q.box(s*size*.387,H+.068,0,.029,.062,.73*size,c,M.MATTE)
   q.box(s*size*.266,H-.023,-size*.63,.087,.082,.179,c,M.MATTE)
  }
  q.pipe([-.224,H-.021,-.725*size],[.224,H-.021,-.725*size],.027,edge,M.MATTE,.028,7)
  q.front(0,H*.67,size*.537,size*.314,.076,0xb5c5c9,M.MATTE)
 }
}
function yard(f,l,g){
 const q=green(f)
 fence(f,l,g,[-275.981,-301.658],[-286.383,-301.721],cream,1.219,true)
 fence(f,l,g,[-270.958,-301.642],[-272.269,-301.646],cream,1.21,true)
 woodFence(f,l,g,[-270.119,-301.546],[-270.221,-281.093],1.659)
 woodFence(f,l,g,[-270.255,-280.977],[-287.264,-281.05],1.523)
 hedge(f,g,l,-276.716,-300.934,-285.719,-300.881,.944,2.276,.153)
 hedge(f,g,l,-285.939,-300.755,-285.807,-295.431,1.037,2.234,.15)
 hedge(f,g,l,-286.505,-300.818,-286.627,-297.722,.854,1.873,.146)
 hedge(f,g,l,-271.776,-300.597,-271.794,-293.652,1.112,1.97,.156)
 const cart=f.sub(-283.708,-305.142,pi-.073),pail=f.sub(-284.878,-305.087,pi+.074)
 if(g){
  car.block(g)
  g.rect(q,0,-d/2,w*2,d,.051)
  g.rect(q,1.55,.281,7.065,.631,.051)
  g.rect(q,-3.51,.671,3.53,1.412,.054)
  g.rect(q,0,-d-1.436,w*2+.026,2.939,.037)
  g.rect(cart,0,0,.673,.737,.031)
  g.rect(pail,0,0,.489,.565,.037)
  return
 }
 body(q,l)
 recycling(cart,l,true)
 recycling(pail,l,false)
 if(!l)return
 const r=rng(31)
 for(let i=0;i<22;i++){
  const x=-286.484+i*.48,z=-303.856+r()*.127
  bush(f,x,.155,z,.226+r()*.165,r()*.256+.164,0x6f713e,r,l,i%4?0:0xc19164)
 }
 for(let x of [-275.686,-272.541,-285.061]){
  const a=f.sub(x,-295.617)
  a.pole(0,0,.159,.413,.209,clay,M.GLAZE,.262,9)
  tuft(a,0,.546,0,.536,.529,0x6d7634,r)
 }
}
export const gableHome={...site(44462,yard,(f,g)=>yard(f,0,g),p),extra:car.add}
