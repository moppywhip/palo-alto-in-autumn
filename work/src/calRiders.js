// The Park Boulevard bike route jogs along California Avenue between
// two T junctions. Keep through riders on the road, out of the WALK
// BIKES underpass, the busy platform ramps and the plaza footways.
import {nearTable,parkRise} from './calParkTable.js'
import {ash} from './calAshPlan.js'
import {stationCircuit} from './caltrainStrolls.js'
import {campusGroup,campusFrame} from './campusLife.js'
import {riding} from './pose.js'
import {abs,atan2,clamp,cos,sin,max,min,pi,smooth} from './palette.js'

const controls=[
 // From Oxford and College down the west side of Park to the plaza.
 [337.39,-286],[333.31,-241],[329.17,-193],[321.14,-101],
 [315.81,-44],[313.31,-14.18],[312.71,-7.26],[312.34,-5.36],
 [311.17,-3.56],[309.32,-2.38],[306.58,-1.97],
 // Between the two rows of curbside parking, following the sharrows.
 [295.94,-1.83],[273.21,-1.83],[254.39,-1.83],[247.86,-1.82],
 [244.66,-1.38],[242.31,-.14],[240.75,1.92],[240.04,4.32],
 [239.95,11.96],[239.96,34],[240.16,44.81],
 // Ease past the work screens, then return towards the curb before Sherman.
 [240.872,56.24],[240.938,65.46],[240.872,76.62],[240.01,91.71],[240.35,142.14],[240.04,220.76],
 // The southern return lies beyond the stepped apartments, before the
 // opening to Sheridan. Follow the inward bend at the Grant crossing.
 [240.055,271.19],[240.109,281.45],[240.43,283.051],[241.271,284.394],[242.596,285.289],
 [244.138,285.574],[245.698,285.277],[247.05,284.422],[247.904,283.147],[248.21,281.536],
 [248.2,269.14],[248.202,216.01],[248.196,208.361],[247.654,194.49],[247.681,185.29],
 [248.806,171.031],[248.89,156.44],[248.91,111.56],[248.87,59.41],
 // Northbound turn at the bakery, then the left at the station.
 [248.79,13.16],[248.85,8.39],[249.34,5.91],[250.51,4.26],
 [252.44,2.97],[255.11,2.36],[260.48,2.27],[286.61,2.19],
 [301.87,2.18],[311.83,2.18],[315.03,1.92],[317.34,.86],[318.97,-1.19],
 [319.59,-3.84],[320.42,-13.22],[323.14,-44.75],[328.09,-100.82],
 [336.22,-192.73],[339.26,-228.41],[340.71,-238.22],[341.44,-246.83],[344.57,-289.5],
 // Turn in the broad opening at Oxford, well clear of the divider.
 [345.17,-298.86],[345.13,-300.38],[344.52,-301.74],[343.36,-302.67],
 [341.83,-303.04],[340.13,-302.71],[338.84,-301.74],[338.42,-300.23]
]
const bars=[[313.31,-14.18],[254.39,-1.83],[248.79,13.16],[301.87,2.18]]
const pause=1.234

function timetable(l){
 const {pos,pace,time,count,pitch}=l,f=ash(null)
 const stops=bars.map(([u,v])=>{
  const [x,,z]=f.p(u,0,v)
  let best=Infinity,at=0
  for(let i=0;i<count;i++){
   const d=(pos[i*3]-x)**2+(pos[i*3+2]-z)**2
   if(d<best){best=d;at=i}
  }
  pace[at]=0
  return at
 })
 // Slow on both approaches to the brick crossings. Propagate the
 // braking envelope backwards and the pedal start forwards.
 for(let i=0;i<count;i++){
  const z=pos[3*i+2]
  if(z>2461&&z<2508||nearTable(pos[3*i],z))pace[i]=min(pace[i],3.335)
 }
 for(let i=count-2;i>=0;i--)pace[i]=min(pace[i],Math.sqrt(pace[i+1]**2+3.14*pitch))
 for(let i=1;i<count;i++)pace[i]=min(pace[i],Math.sqrt(pace[i-1]**2+1.928*pitch))
 for(let i=0;i<count;i++)time[i+1]=time[i]+2*pitch/(pace[i]+pace[(i+1)%count])
 l.period=time[count]
 l.stops=stops.map(i=>time[i])
 l.total=l.period+pause*l.stops.length
 // Centre of each marked walk and the time from rest to reach it.
 l.walks=[
  [[313.04,-11.18,2.48]],
  [[250.46,-1.83,2.85]],
  [[248.88,9.78,2.66],[250.48,4.46,4.53]],
  [[306.22,2.17,3]]
 ].map(rows=>rows.map(([u,v,t])=>{
  const [x,,z]=f.p(u,0,v)
  return {x,z,t}
 }))
}

export function parkRiders(crowd){
 const g=crowd.nav
 const [lane]=campusGroup({sequence:54710,design:crowd.design},[
  stationCircuit(g,controls,3,4.667,'Park Boulevard')
 ],905172)
 timetable(lane)
 for(const [j,a]of lane.people.entries()){
  a.start=lane.stops[0]-81+[.562,.317*lane.total,.693*lane.total][j]
  a.ride=true
 }

 // A visitor beside a cycle stand at Bowden. The frame is stationary,
 // so reserve its actual wheelbase with the rest of the rack furniture.
 const x=-144.122,z=2493.16,a=-pi*.5,rack=.497
 g.wall(x+rack,z-.704,x+rack,z+.704,.179)
 crowd.static.push({x,z,a,y:g.floor({x,z}),act:riding,index:54713,phase:4.15,delta:.606,k:41,
   c:0x93503b,s:1,form:{rack,jog:0,head:.155,pitch:-.178,floor:()=>0}})
 return [lane]
}

// Check the walk a few seconds ahead, while the rider still has a
// shoe on the ground. A waiting pedestrian can also start crossing.
function occupied(lines,people){
 for(const p of people){
  if(p.a.ride)continue
  for(const {x,z,t}of lines){
   const dx=p.x-x,dz=p.z-z
   if(abs(dx)>10||abs(dz)>10)continue
   if(dx*dx+dz*dz<2.17**2)return true
   const u=cos(p.yaw)*p.speed,v=sin(p.yaw)*p.speed
   if((dx+u*t)**2+(dz+v*t)**2<3.48**2)return true
  }
 }
 return false
}
export function parkFrame(lanes,px,pz,time,add,people){
 const [l]=lanes
 if(px<l.left||px>l.right||pz<l.top||pz>l.bottom)return
 for(const a of l.people){
  // The same travelled distance drives the wheel and both pedals.
  // Let the motion clock stand still at the line, then continue it.
  const dt=time-a.lastTick
  // Keep a delay while the visitor looks away from the stop. Returning
  // from a different district or a clock jump starts a fresh timetable.
  if(!(dt>=0&&dt<1))a.held=0
  a.lastTick=time
  // Recover a few seconds on the long, open legs each lap. Waiting
  // several times cannot gradually bunch the riders into one group.
  if(a.held>0&&dt>0){
   const t=time+a.start-a.held,h=t-l.total*Math.floor(t/l.total)
   const [b,c,d,e]=l.stops
   if(h<b-18||h>c+19&&h<d-18||h>e+19)a.held=max(0,a.held-.038*dt)
  }
  const t=time+a.start-a.held,lap=Math.floor(t/l.total)
  let clock=t-l.total*lap,foot=0
  for(let i=0;i<l.stops.length;i++){
   const at=l.stops[i]
   let d=clock-at
   if(people&&dt>0&&dt<.18&&d>=pause-.248&&d<pause-.04&&occupied(l.walks[i],people)){
    clock-=dt;d-=dt;a.held+=dt
   }
   if(d<-.49)break
   if(d<pause+.49)foot=smooth(-.49,-.04,d)*smooth(pause+.49,pause+.04,d)
   if(d<=0)break
   clock-=min(pause,d)
  }
  a.form.foot=foot
  a.off=lap*l.period+clock-time
 }
 campusFrame(lanes,px,pz,time,(a,x,y,z,yaw,speed,run,dist,step)=>{
  a.lineX=x;a.lineZ=z
  add(a,x,y,z,yaw,speed,run,dist,step)
 })
 return true
}

// The lane samples are much closer together than the wheels. At the
// top and bottom of the raised crossing a centreline tangent lifts one
// tyre or buries the other. Fit the chord to the final rig, even after
// a small turn, a lateral shift, or a change in rider size.
export function parkWheelHeight(a,x,y,z,yaw){
 if(!nearTable(x,z))return y
 const r=.552*a.s,u=cos(yaw)*r,v=sin(yaw)*r
 const front=parkRise(x+u,z+v)??0,rear=parkRise(x-u,z-v)??0
 a.slope=(front-rear)/(2*r)
 return (front+rear)*.5+.005
}

// Ease out of a passing turn, then check both wheel contacts at the
// final steering angle. In particular, a guide approaching the bakery
// head on can push the rear wheel over the flared lip of the ramp.
export function parkSteer(nav,t,time,frame,px,pz,people){
 const {a}=t,dt=time-a.priorTime
 if(a.priorFrame===frame-1&&dt>0&&dt<.18){
  const d=t.yaw-a.lastYaw
  t.yaw=a.lastYaw+clamp(atan2(sin(d),cos(d)),-1.49*dt,1.49*dt)
 }
 if(abs(t.x-px)>16||abs(t.z-pz)>16)return
 const u=cos(t.yaw),v=sin(t.yaw),r=.552*a.s
 // Check the whole segment between the axles. A following pedestrian
 // can be on the inside of a turn, beyond the straight-line forecast.
 function space(x,z){
  const dx=x-t.x,dz=z-t.z
  if(abs(dx)>1.4||abs(dz)>1.4)return
  const along=clamp(dx*u+dz*v,-r,r)
  const X=along*u-dx,Z=along*v-dz,d=Math.sqrt(X*X+Z*Z)
  if(d<.647&&d>.001){
   t.x+=X*(.647/d-1);t.z+=Z*(.647/d-1)
  }
 }
 space(px,pz)
 for(const p of people)if(p!==t)space(p.x,p.z)
 const dx=t.x-a.lineX,dz=t.z-a.lineZ,len=dx*dx+dz*dz
 if(len<.45**2)return
 const clear=(x,z)=>(nav.height(x,z)<.02||parkRise(x,z)!=null)&&!nav.occupied(x,z,.317)
 const open=w=>{
  const x=a.lineX+dx*w,z=a.lineZ+dz*w
  return clear(x-u*r,z-v*r)&&clear(x+u*r,z+v*r)&&clear(x,z)
 }
 let m=len>1.64**2?1.64/Math.sqrt(len):1
 if(!open(m)){
  let b=m;m=0
  for(let i=0;i<7;i++){
   const h=(m+b)*.5
   if(open(h))m=h
   else b=h
  }
 }
 t.x=a.lineX+dx*m;t.z=a.lineZ+dz*m
 t.y=.005
 a.slope=0
}
