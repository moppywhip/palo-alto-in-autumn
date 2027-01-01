// Both junctions are offset from the centre of the carriageway.
// College has priority over Yale. One block south the stop faces
// Cambridge only, where the avenue ends in a footpath.
import {pi,TAU,cos,sin,M} from './palette.js'
import {pic,textFit} from './atlas.js'
import {yaleSouth} from './calYaleSouthCross.js'
import {ash} from './calAshPlan.js'
import {yaleRims,drawRim} from './calYaleRims.js'
import {plantIsland} from './calYalePlanting.js'
import {blockBlades} from './localSigns.js'
import {stopPost,stopWord} from './junctions.js'
import {hydrant} from './hydrant.js'
import {span} from './willowApproachCraft.js'

const half=pi/2,steel=0x93978b,white=0xe9e6d8,dark=0x494b45
const yellow=0xe1ad34
function arrows(){
 return pic('Yale three arrows',128,128,(g,w,h)=>{
  g.fillStyle='#ecece5';g.fillRect(0,0,w,h)
  g.lineWidth=2;g.strokeStyle='#353639';g.strokeRect(3,3,w-6,h-6)
  g.fillStyle=g.strokeStyle='#1e2021'
  g.beginPath();g.arc(64,64,15,0,TAU);g.fill()
  g.lineWidth=10
  for(let i=0;i<3;i++){
   const a=-1.733+TAU*i/3
   g.beginPath();g.arc(64,64,37,a+1.318,a,true);g.stroke()
   const x=64+37*cos(a),y=64+37*sin(a)
   g.beginPath();g.moveTo(x+16*sin(a),y-16*cos(a))
   g.lineTo(x+13*cos(a)-sin(a),y+13*sin(a)+cos(a))
   g.lineTo(x-13*cos(a)-sin(a),y-13*sin(a)+cos(a))
   g.closePath();g.fill()
  }
 })
}

function marker(f,l){
 f.box(0,.667,0,.053,1.107,.044,steel,M.METAL)
 f.box(0,.948,.036,.635,.631,.027,0xaaa99e,M.METAL)
 f.front(0,.948,.051,.621,.619,white,M.SIGN,arrows())
 if(!l)return
 f.box(0,.538,.035,.349,.154,.021,0xc6c5bb,M.METAL)
 f.front(0,.538,.047,.337,.144,0xebe7d8,M.MATTE)
 for(let i=0;i<5;i++)f.disk(0,.208+i*.054,.024,.008,.009,dark,M.METAL,5)
 for(let y of [.536,.673,1.222]){
  f.disk(0,y,.055,.008,.011,dark,M.METAL,6)
  f.box(0,y,-.027,.088,.042,.023,0x777870,M.METAL)
 }
}

function island(b,plan,l){
 const f=ash(b).sub(plan.u,plan.v)
 drawRim(f,plan,l)
 plantIsland(f,plan,l)
 for(let a of plan.arms)marker(f.sub(0,0,a).sub(-.083,plan.inner-.218),l)
}

// Faded yellow double centre lines. Miter each vertex so the curved
// ends stay parallel without overlapping triangles on the inner turn.
function stripe(f,pts,double=true){
 const normal=(p,q)=>{
  const dx=q[0]-p[0],dz=q[1]-p[1],d=Math.hypot(dx,dz)
  return [-dz/d,dx/d]
 }
 const points=pts.map(([x,z],i)=>{
  const one=normal(pts[Math.max(i,1)-1],pts[Math.max(i,1)])
  const k=Math.min(i,pts.length-2),two=normal(pts[k],pts[k+1])
  const t=1+one[0]*two[0]+one[1]*two[1]
  return s=>f.p(x+s*(one[0]+two[0])/t,.015,z+s*(one[1]+two[1])/t)
 })
 for(let i=1;i<points.length;i++){
  const u=points[i-1],v=points[i]
  for(let d of double?[-.106,.106]:[0]){
   const a=d-.053,b=d+.053
   f.b.quad(u(b),v(b),v(a),u(a),yellow,M.WHITELINE)
  }
 }
}

const traces=[
 [[-345.718,-200.975],[-335.006,-200.843],[-333.207,-200.755],
  [-331.731,-200.584],[-330.192,-200.338],[-328.911,-200.059],
  [-327.511,-199.647],[-326.08,-199.108],[-324.982,-198.606]],
 [[-310.943,-202.338],[-309.608,-201.682],[-308.19,-201.079],
  [-306.445,-200.542],[-304.411,-200.007],[-302.49,-199.684],
  [-300.021,-199.499],[-297.121,-199.41],[-275.029,-199.294]],
 [[-275.029,-199.294],[-237.971,-199.174]],
 [[-309.28,-100.572],[-305.321,-100.514],[-302.336,-100.236],[-294.659,-100.136]],
 [[-318.039,-124.128],[-318.117,-115.021],[-318.342,-107.967]],
 [[-318.136,-92.292],[-318.344,-83.019],[-318.296,-74.329]]
]

// Post, bar ends, and centre of the road stencil at each stop.
export const yaleStops=[
 [[-323.549,-212.107,pi],[-322.662,-213.281,-317.834,-213.23],[-320.184,-216.654]],
 [[-312.014,-189.333,0],[-317.755,-190.007,-312.767,-189.964],[-316.019,-186.256]],
 [[-309.831,-106.832,-half],[-309.625,-105.988,-309.669,-100.632],[-306.334,-102.237]]
]

function stop(b,[i,y],l){
 const f=ash(b),[[x,z,a],bar,[u,v]]=yaleStops[i],q=f.sub(x,z,a,y)
 const line=span(f,...bar)
 line.flat(0,.019,0,line.len,.331,white,M.WHITELINE)
 if(l)f.sub(u,v,a).flat(0,.026,0,2.287,2.624,white,M.SIGN,stopWord())
 stopPost(q,{stop:true,bare:true},l)
 if(!l)return
 if(i===2)blockBlades(q.sub(0,0,-a),2.92,'CAMBRIDGE','500','2200','YALE')
 q.box(0,1.801,.038,.568,.331,.027,steel,M.METAL)
 const sign=pic('Yale cross traffic',174,99,(c,w,h)=>{
  c.fillStyle='#ecaf28';c.fillRect(0,0,w,h)
  c.lineWidth=3;c.strokeStyle='#342f23';c.strokeRect(4,4,w-8,h-8)
  for(let [i,label]of ['CROSS TRAFFIC','DOES NOT STOP'].entries())
   textFit(c,label,w/2,30+i*39,w-21,29,'Narrow',690,'#28251f',.8)
 })
 q.front(0,1.801,.057,.563,.324,0xffffff,M.SIGN,sign)
}

export function yaleCircles(w,insert){
 yaleSouth(w,insert)
 const f=ash(null),g=w.nav
 for(let plan of yaleRims){
  const q=f.sub(plan.u,plan.v)
  g.disc(q.x,q.z,plan.inner)
  insert(q.x,q.z,island,plan,plan.r+.37)
 }
 for(let [i,pts]of traces.entries()){
  const [x,z]=pts[0],[X,Z]=pts.at(-1)
  const q=f.sub((x+X)*.5,(z+Z)*.5)
  insert(q.x,q.z,(b)=>stripe(ash(b),pts,i<4),null,Math.hypot(X-x,Z-z)*.5+1.5)
 }
 for(let [i,[[x,z]]]of yaleStops.entries()){
  const q=f.sub(x,z)
  g.disc(q.x,q.z,.067)
  insert(q.x,q.z,stop,[i,g.height(q.x,q.z)],7.63)
 }
 const p=f.sub(-309.144,-106.819)
 g.disc(p.x,p.z,.188)
 insert(p.x,p.z,(b,y,l)=>hydrant(ash(b).sub(-309.144,-106.819,.036,y),l,9),g.height(p.x,p.z),.42)
}
