// The old paired barrel roofs continue past different rear service doors.
// On Birch, the open steel louvres turn the corner with the glass.
import {M,pi,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {bounds} from './mesh.js'
import {ring,pavement,square} from './willowApproachCraft.js'
import {planter} from './wildGreens.js'
import {mayfield} from './calBirchMural.js'
import {cafe,club} from './calBirchClub.js'
import {cal,cafeWest as x,fitEast as X} from './calBirchPlan.js'
import {panel,sash,site,ventilator,vault,parabola,serviceDoor,paper,metal} from './calBirchJoinery.js'
const street=-13.623,rear=-50.884,H=7.748,gH=2.962,C=88.106
const wall=0xdacbb3,stone=0xd2bea3,steel=0x44413e,brick=0x984739,oyster=0xe2d7c2
const apron=pavement(),base=cal(null)
apron.put(base,square(X+.778,(street+rear)/2,1.687,street-rear+.25),.147,0xcab9a2,M.CONCRETE)
const opening=[x,street,80.793,street,80.793,street-.682,83.112,street-.682,83.112,street,
 94.738,street,94.738,street-.18,96.529,street-.18,96.529,street,X,street,X,rear,x,rear]
const planters=[[76.527,-12.747,2.411],[87.128,-12.715,2.278]]
function walls(g,q){
 g.poly(ring(q,opening))
 for(let [x,z,s]of planters)g.post(q,x,z,.112*s)
}
function valance(q,L,R){
 const w=R-L,u=(R+L)/2
 for(let [v,y,t]of [[.078,H-.052,.136],[.032,H-.291,.064],[.014,H-.558,.092],[.015,H-1.16,.061]])
  q.box(u,y,v-.048,w-.246,t,.099,tint(wall,1+v*.7),M.STUCCO,49)
}
function blades(q,l,first,last,n){
 // The three rows really do rotate up toward the wall. Blade leading
 // edges are lower than the triangular supports between the bays.
 const w=(last-first)/n
 for(let j=0;j<=n;j++){
  const x=first+j*w
  q.beam([x,4.319,.102],[x,2.903,2.144],.085,.081,steel,M.METAL)
  q.box(x,3.493,.103,.116,1.846,.135,steel,M.METAL,61)
  q.box(x,2.884,1.075,.093,.062,2.131,0x595654,M.METAL)
  if(l){
   q.pipe([x,2.853,1.182],[x,3.824,.638],.018,metal,M.METAL,.018,6)
   for(let y of [3.361,4.217])q.box(x,y,.028,.239,.103,.094,metal,M.METAL)
  }
  if(j===n)continue
  for(let i=0;i<3;i++){
   const z=.052+i*.704,y=4.301-i*.476
   const f=q.sub(x+w*.5,0,-pi/2)
   f.beam([-z,y,0],[-z-.807,y-.314,0],.059,w-.09,0x514d49,M.FLUTED_METAL)
   f.box(-z-.815,y-.315,0,.036,.066,w-.078,0x272928,M.METAL,63)
  }
 }
}
function windows(q,l,birch){
 const opt={frame:0x565757,coating:.259,transom:0,head:gH,sill:.293,fill:wall,width:.051}
 sash(q.sub(0,-.098),l,[88.472,90.484,92.648,94.721],opt)
 sash(q.sub(0,-.201),l,[94.746,95.823,96.533],{...opt,head:gH-.011,num:310,transom:2.318,doors:[0]})
 sash(q.sub(0,-.098),l,[96.556,99.587,102.469],opt)
 panel(q,C,88.497,.042,gH,0,wall)
 panel(q,102.457,X,.042,gH,0,wall)
 panel(q,C,X,gH,H,0,wall)
 panel(birch,0,.965,.033,gH,0,wall)
 sash(birch.sub(0,-.078),l,[.953,3.442,5.915],opt)
 sash(birch.sub(0,-.113),l,[5.998,6.422,7.344,8.292],{...opt,transom:2.325,doors:[1,2]})
 panel(birch,8.301,street-rear,.028,gH,0,wall)
 panel(birch,0,street-rear,gH,H,0,wall)
 // Two narrow blades and the identifying sign above each face.
 blades(q,l,88.544,102.339,6)
 blades(birch,l,1.093,8.266,3)
 for(let [f,t,w] of [[q,95.384,6.672],[birch,4.651,5.622]]){
  f.box(t,5.224,.061,w+.291,1.061,.149,0xf0eae0,M.METAL,61)
  sign(f,t,5.227,.147,w-.109,.571,'PALO ALTO FIT',0x403a36,'Sans',800,4,false,true)
 }
 if(l){
  const a=q.sub(0,-.078)
  for(let [u,U]of [[88.502,90.467],[99.627,102.409]]){
   a.front((u+U)*.5,1.937,.015,U-u,1.913,0xbdc3bf,M.BLINDS)
   a.front((u+U)*.5,.997,.022,U-u,.033,0x676a66,M.METAL)
  }
 }
}
function coffee(q,l){
 const opt={frame:0x44342b,sill:1.056,head:gH,fill:brick,skirt:M.BRICK,transom:0,coating:.264}
 cafe(q,l)
 sash(q.sub(0,-.087),l,[76.532,78.66,80.805],opt)
 sash(q.sub(0,-.671),l,[80.811,81.145,81.991,82.829,83.096],{...opt,doors:[1,2],transom:2.333,num:320})
 sash(q.sub(0,-.087),l,[83.132,85.263,87.579],opt)
 panel(q,x,76.523,.021,gH,0,brick,M.BRICK)
 panel(q,87.569,C,.021,gH,0,brick,M.BRICK)
 for(let [u,s]of [[80.796,-1],[83.118,1]]){
  const f=q.sub(u,-.386,s*pi/2)
  sash(f,l,[-.271,.27],{...opt,turn:true})
 }
 q.box(81.959,.148,-.294,2.319,.029,.741,0x957b64,M.TERRAZZO,29)
 q.box(81.952,.17,-.31,1.64,.013,.521,0x56483c,M.FABRIC,29)
 panel(q,x,C,gH,H,0,wall)
 q.box(81.905,3.296,.641,12.531,.173,1.598,0x6c352c,M.METAL,61)
 q.box(81.904,3.216,1.436,12.548,.113,.092,0x522f2d,M.METAL,61)
 if(l){
  for(let u of [76.439,79.156,81.929,84.586,87.683]){
   q.box(u,3.09,.704,.083,.119,1.463,0x7a3d31,M.METAL)
   q.pole(u+.346,.681,3.171,.064,.091,0xffce84,M.GLOW,.093,9)
  }
  for(let x of [77.155,86.406])q.box(x,.417,.016,1.054,.621,.136,0x924236,M.BRICK,29)
  q.front(82.085,3.18,1.497,2.335,.162,0x4c7a89,M.FABRIC)
  sign(q,82.087,3.18,1.506,2.121,.139,'CALIFORNIA CAFE',paper,'Sans',680,4)
 }
 for(let [x,z,s]of planters)planter(q.sub(x,z-street,0,.14),0x806652,l,rng(x*963),s)
}
function service(q,l){
 const width=X-x
 panel(q,0,width,.043,H,0,0xb8ae9e)
 // Six groups, four by four panes. A bowed exposed conduit runs above
 // the middle three then drops past the fourth window.
 for(let [j,x]of [2.759,7.917,12.892,17.446,21.58,25.58].entries()){
  const h=1.897,w=2.814,y=4.283
  q.front(x,y,.012,w+.139,h+.142,0xa69780,M.STONE)
  q.front(x,y,.021,w,h,j<3?0x6e7475:0xa39a8e,M.WINDOW)
  if(l){
   for(let i=0;i<=4;i++){
    const u=x+w*(i*.25-.5)
    q.box(u,y,.042,.039,h+.03,.052,0x776d5b,M.METAL,29)
    q.box(x,y+h*(i*.25-.5),.052,w,.038,.05,0x776d5b,M.METAL,51)
   }
   q.box(x,y-h*.5-.068,.081,w+.198,.082,.215,0xa89983,M.STONE,61)
  }
 }
 for(let [x,w,h,c]of [[2.673,1.071,2.672,0x847870],[7.792,.911,2.236,0xc4b9ac],[21.461,.854,2.195,0xaf945e]]){
  const n=x<3?4:2
  for(let j=0;j<n;j++)serviceDoor(q,l,x+(j-(n-1)*.5)*(w+.174),.148,w,h,c,x>18)
  if(x<3||x>19)q.box(x,h+.305,.438,n*(w+.152)+.283,.106,1.016,0x696459,M.METAL,61)
 }
 if(!l)return
 const pipe=(a,b,c,d)=>q.pipe([a,b,.169],[c,d,.169],.034,0x6f6758,M.METAL,.034,6,false)
 for(let x of [.371,5.213,15.254,27.251]){
  q.pole(x,.09,.147,6.121,.056,0x7b7668,M.METAL,.056,7)
  q.box(x,6.382,.067,.244,.271,.236,0x928b7a,M.METAL)
 }
 for(let [x,X,y]of [[5.732,6.553,6.584],[7.125,19.441,6.754],[19.681,25.758,2.587]])pipe(x,y,X,y)
 pipe(5.732,.217,5.732,6.584)
 q.box(6.776,6.707,.157,.887,.561,.26,0xad9e8d,M.METAL)
 pipe(19.441,6.754,19.68,6.416);pipe(19.68,6.416,19.681,2.587)
 pipe(25.758,2.587,25.758,1.507)
 q.disk(25.758,1.543,.191,.163,.165,metal,M.METAL,12)
 for(let x of [14.005,16.273]){
  q.box(x,1.683,.165,.677,1.321,.361,0x807766,M.METAL,61)
  q.front(x,1.683,.354,.57,1.195,0x5e5446,M.FLUTED_METAL)
 }
}
function draw(b,r,l){
 const f=cal(b),q=f.sub(0,street),birch=f.sub(X,street,-pi*.5)
 const lane=f.sub(X,rear,pi),west=f.sub(x,rear,pi*.5)
 const roof=[...parabola(x,89.025,5.884,6.931),...parabola(89.025,X,5.884,7.563,14).slice(1)]
 vault(f,roof,rear+.06,street-.127,0xe3dcd0,M.TIN)
 panel(west,0,street-rear,.029,H,0,oyster)
 valance(q,x-.023,X+.072)
 valance(birch,.082,street-rear+.015)
 valance(lane,.025,X-x)
 valance(west,.049,street-rear-.035)
 for(let t of [x+.091,X-.091])f.box(t,H-.023,(street+rear)/2,.218,.046,street-rear-.252,wall,M.STUCCO,31)
 for(let u of [rear+.102,street-.104])f.box((x+X)/2,H-.018,u,X-x-.184,.064,.248,stone,M.STUCCO,31)
 apron.draw(b)
 club(q,l)
 windows(q,l,birch)
 coffee(q,l)
 service(lane,l)
 sign(birch,17.551,3.359,.013,14.011,4.774,mayfield())
 if(l){
  for(let t of [10.212,25.182,32.717]){
   birch.pole(t,.046,.154,7.558,.048,0xae9d89,M.METAL,.049,7)
   for(let y of [1.046,4.313,6.844])birch.box(t,y,.093,.106,.05,.073,0x847861,M.METAL)
  }
  for(let t of [3.814,15.236,32.559]){
   west.box(t,1.62,.041,.249,.478,.176,metal,M.METAL)
   west.pole(t,.053,1.792,4.942,.024,metal,M.METAL,.027,6)
  }
 }
 for(let [u,v,y,w,d] of [[77.106,-33.87,5.951,1.129,1.308],[86.107,-38.687,6.693,1.083,1.516],[89.183,-30.561,5.896,1.637,2.501]])ventilator(f,l,u,y,v,w,d,.891)
}
export const fit=site(59422,draw,walls,apron.grade,bounds(apron.slabs[0].points))
