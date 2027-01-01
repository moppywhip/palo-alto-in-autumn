// Page Mill to Oregon. Two signalised intersections and the grade
// below the platforms share a continuous distance along each lane.
// An analytic timetable keeps the same trip when the camera leaves
// and returns, without a separate simulation on the far side of town.
import {millBars,millSections} from './pageMillPlan.js'
import {cal} from './calBirchPlan.js'
import {bryantBars,oregonProfile} from './caltrainOregonPlan.js'
import {atan2,clamp,hypot,max,min,mix,rng} from './palette.js'

// Rear and front hub locations and half tracks, in fleet order. Some
// overhangs are asymmetric. Use the same pivots as mac/Vehicles.hh.
const hubs=[
 [-1.4058,1.5509,.7935],[-1.2957,1.2215,.7697],[-1.3996,1.4482,.8085],
 [-1.2814,1.5584,.7733],[-1.1527,1.8194,.8029],[-1.2709,1.2218,.7533],
 [-1.2905,1.3752,.7584],[-1.4917,1.7461,.8293],[-1.3521,1.4532,.8625],
 [-1.4506,1.5674,.8118],[-1.2901,1.5474,.7760],[-1.3420,1.2307,.7578]
]
const main=oregonProfile.main
// RoadEdge at the west end of the cut, from the Ash approach toward
// Birch. Columns a and b still follow the two faces of the divider.
const west=[
 [-537,2916.62,2917.72],[-515,2915.04,2916.05],[-503,2914.02,2915.23],
 [-492,2912.64,2913.9],[-484,2911.24,2912.56],[-476,2909.49,2910.98],
 [-467,2907.21,2908.78],[-459,2904.78,2906.40],[-451,2901.95,2903.75],
 [-444,2899.28,2901.16],[-438,2896.62,2898.63],[-431.8,2893.77,2895.93],[-428,2891.81,2894.02]
]
// Past the east portal, the eastbound through lanes move right for the
// left-turn pocket and align to the ongoing lanes at Bryant. Pairs of
// north and south lanes run from the median outward in each direction.
const east=[
 [-18,2677.73,2674.04,2683.64,2687.04],
 [1,2677.75,2674.03,2684.27,2687.85],
 [25,2677.79,2674.07,2685.66,2689.43],
 [52,2677.84,2674.09,2686.72,2690.48],
 [87,2677.89,2674.12,2686.88,2690.62],
 [112,2677.93,2674.12,2686.78,2690.55],
 [139,2677.96,2674.13,2686.85,2690.61],
 [bryantBars[0],2677.99,2674.16,2686.96,2690.72],
 [bryantBars[1],2678.02,2674.19,2687.02,2690.78],
 [209,2678.07,2674.19,2687.03,2690.83],
 [242,2678.11,2674.19,2687.08,2690.89],
 [291,2678.09,2674.18,2687.03,2690.84],
 [331,2678.02,2674.16,2686.98,2690.73],
 [355,2678.01,2674.21,2687.14,2690.93],
 [382,2678.19,2674.43,2687.49,2691.28],
 [425,2678.41,2674.63,2688.24,2692.04],
 [461,2678.61,2674.82,2689.16,2692.93]
]
function roadY(x){
 if(x<=main[0][0]||x>=main[main.length-1][0])return 0
 let l=0,r=main.length-1
 while(r-l>1){
  const i=(l+r)>>1
  if(x<main[i][0])r=i
  else l=i
 }
 const a=main[l],b=main[r]
 return mix(a[5],b[5],(x-a[0])/(b[0]-a[0]))
}
function carriageway(d,outer){
 const bar=bryantBars[d>0?0:1]
 const rows=west.concat(main.map(([x,,a,b])=>[x,a,b]))
 const offset=d*(outer?5.326:1.863),j=d>0?2:1
 const f=cal(null)
 const path=millSections.map(p=>{
  const [x,,z]=f.p(p[0],0,p[j*2-1+outer])
  return [x,z]
 })
 const mill=path[millSections.findIndex(r=>r[0]===millBars[d>0?0:1])][0]
 const cut=rows.map(([x,a,b],i)=>{
  const p=rows[max(0,i-1)],q=rows[min(i+1,rows.length-1)]
  return [x,(d>0?b:a)+offset*hypot(1,(q[j]-p[j])/(q[0]-p[0]))]
 })
 path.push(...cut)
 for(const p of east)path.push([p[0],p[j*2-1+outer]])
 // Cubic tangents suppress steering jumps at the survey stations.
 // Distance along each lane has its own lookup, sampled every two m.
 const slope=path.map((_,i)=>{
  const p=path[max(0,i-1)],q=path[min(path.length-1,i+1)]
  return (q[1]-p[1])/(q[0]-p[0])
 })
 const points=[]
 let length=0,stop,page
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[X,Z]=path[i]
  const w=X-x,b=slope[i-1]*w,c=3*(Z-z)-2*b-w*slope[i],e=2*(z-Z)+b+w*slope[i]
  const n=Math.ceil(w/1.85)
  for(let k=i===1?0:1;k<=n;k++){
   const t=k/n,u=x+t*w,v=z+t*(b+t*(c+t*e)),s=(b+t*(2*c+3*t*e))/w
   const prior=points[points.length-1]
   if(prior)length+=hypot(u-prior.x,v-prior.z)
   points.push({x:u,z:v,s,length})
  }
  if(X===bar)stop=length
  if(X===mill)page=length
 }
 return {points,length,start:d>0?page:stop,span:stop-page,d,outer}
}
let survey
function lanesOnOregon(){
 if(survey)return survey
 const lanes=[]
 for(const d of [-1,1])for(const outer of [0,1]){
  const lane=carriageway(d,outer)
  lane.trips=departures(lane)
  // Reserve three distinct vehicle IDs per lane, twelve per cycle.
  lane.seed=lanes.length*3
  lanes.push(lane)
 }
 survey=lanes
 return lanes
}
// Continue the dashed lane dividers beyond both ends of the grade.
// The main cutting has its own raised yellow median and paint. Stop
// at the Bryant and Waverley intersections, including the stop bars.
export function oregonDividers(){
 const lanes=lanesOnOregon(),lines=[]
 for(let i=0;i<lanes.length;i+=2){
  const a=lanes[i].points,b=lanes[i+1].points
  let j=1
  const mid=x=>{
   while(a[j].x<x)j++
   const t=(x-a[j-1].x)/(a[j].x-a[j-1].x)
   return .5*mix(a[j-1].z+b[j-1].z,a[j].z+b[j].z,t)
  }
  for(const [start,end,step] of [[-533,-423,10.86],[-26.5,155,11.36],[189,327,11.36],[354,459,11.36]]){
   for(let x=start;x<=end;x+=step)lines.push([x-1.607,mid(x-1.607),x+1.607,mid(x+1.607)])
  }
 }
 return lines
}

// Median kerbs in the county RoadEdge survey. Each pair of turn
// pockets starts at a taper. Leave the Bryant crosswalk unpainted.
export function oregonEdges(){
 const ends=[
  west.concat([[-422,2888.701,2890.981]]),
  [[-30,2679.54,2681.55],[-5,2679.65,2681.88],[38,2679.74,2683.9],
   [50,2679.76,2684.2],[95.8,2679.85,2685],[111,2679.88,2682.91],
   [120.6,2679.9,2682.08],[151,2679.96,2682.19],[154,2680.15,2682.2],
   [157.68,2680.69,2682.21]],
  [[185.06,2682.97,2684.29],[217,2683.02,2684.81],[225,2682.76,2684.94],
   [234,2681.79,2685.09],[237,2681.33,2685.1],[244,2680.29,2685.04],[245,2680.27,2685.04],
   [265,2680.24,2684.82],[284,2680.21,2682.43],[292,2680.2,2682.22],
   [320,2680.17,2682.08],[326,2680.28,2682.05],[330,2680.65,2682.03]]
 ]
 const lines=[]
 for(const rows of ends){
  let before
  for(let j=0;j<rows.length;j++){
   const [x,a,b]=rows[j],p=rows[max(0,j-1)],q=rows[min(rows.length-1,j+1)]
   const k=.167*hypot(1,((q[1]-p[1])+(q[2]-p[2]))*.5/(q[0]-p[0]))
   if(before){
    const [u,v,w]=before
    lines.push([u,v,x,a-k],[u,w,x,b+k])
   }
   before=[x,a-k,b+k]
  }
 }
 return lines
}

const routes=new WeakMap()
function prepare(life,pick,colour){
 const r=rng(901184),fleet=[]
 for(let i=0;i<73;i++){
  const model=pick(r)
  fleet.push([model,colour(r,model)])
 }
 const plan={lanes:lanesOnOregon(),fleet}
 routes.set(life,plan)
 return plan
}
function draw(life,px,pz,route,car,along,speed,brake){
 const {points,d,length}=route
 if(along<0||along>length)return
 let l=0,r=points.length-1
 while(r-l>1){
  const i=(l+r)>>1
  if(along<points[i].length)r=i
  else l=i
 }
 const a=points[l],b=points[r],len=b.length-a.length,t=(along-a.length)/len
 const x=mix(a.x,b.x,t),z=mix(a.z,b.z,t)
 if((px-x)**2+(pz-z)**2>197*197)return
 const s=mix(a.s,b.s,t),u=d/hypot(1,s),v=u*s
 const [id,color]=car,[rear,front,half]=hubs[id],base=front-rear
 let y=0,pitch=0,bank=0
 if(x> -425&&x< -27){
  // Fit one plane to all four contacts. In the diagonal cut, the road
  // rises across an axle as well as between the two axles.
  const p=x+rear*u,q=x+front*u,h=half*v
  const A=roadY(p+h),B=roadY(p-h),C=roadY(q+h),D=roadY(q-h)
  pitch=(C+D-A-B)/2/base
  bank=(B+D-A-C)/4/half
  y=(A+B+C+D)*.25-(rear+front)*.5*pitch
 }
 const steer=clamp(d*(b.s-a.s)*base/(len*(1+s*s)),-.182,.182)
 const roll=clamp(steer*speed*speed*.00146,-.016,.016)
 // 2 + camber marks a through car in the suspension pitch slot.
 // asActor in mac/Reflections.hh decodes it for wheels and body.
 life.push(id,x,y,z,atan2(v,u),color,1,2,pitch,brake,speed,d>0?along:length-along,
  steer,half,2+bank,roll)
}

// The through phase starts every 36 seconds at both intersections.
// The lead vehicles stop twice. Between the bars they have two cycles
// less the time queued. Solve S = v*(duration - v/a) for cruise speed
// with equal acceleration and braking. The last car catches both greens.
function departures({d,outer,span}){
 const queue=(d>0)!==!!outer?2:1,trips=[]
 for(let k=0;k<queue;k++){
  const leave=.624+.389*outer+1.225*k+(d<0?.16:0)
  const arrive=65.271+.667*outer+3.582*k+(d<0?.31:0)
  const a=2.536,dt=arrive-leave
  const pace=2*span/(dt+Math.sqrt(dt*dt-4*span/a)),ramp=pace/a
  const gap=3.86+k*7.545
  trips.push(t=>{
   // Use the same velocity and wheel distance on both sides of the
   // midpoint. Before and after the two stops extend to the map edge.
   const second=t>(arrive+leave)/2
   const base=(second?span:0)-gap
   const wait=arrive-(second?0:72)-t
   const go=t-(second?72:0)-leave
   if(go<=0&&wait<=0)return [base,0,1]
   const u=max(go,wait),v=min(ramp,u)*a
   return [base+(go>0?1:-1)*v*(u-min(ramp,u)*.5),v,wait>0&&wait<ramp?1:0]
  })
 }
 const pass=(outer?11.42:10.13)+(d>0?.09:-.19)
 trips.push(t=>[(t-pass)*span/72,span/72,0])
 return trips
}
export function oregonTraffic(life,px,pz,time,pick,colour){
 if(pz<2469||px< -1391||px>658||life.world.data.oregon?.median?.[0]?.[0]!==-422)return
 const {lanes,fleet}=routes.get(life)||prepare(life,pick,colour)
 const now=Math.floor(time/36)
 for(const route of lanes){
  const {seed,d,start,trips}=route
  for(let cycle=now-3;cycle<=now+2;cycle++){
   const second=time-cycle*36
   const index=seed+((cycle*12)%fleet.length+fleet.length)
   for(let k=0;k<trips.length;k++){
    const [distance,speed,brake]=trips[k](second)
    draw(life,px,pz,route,fleet[(index+k)%fleet.length],start+d*distance,speed,brake)
   }
  }
 }
}
