// Generate the viewpoints and car-local finish samples consumed by
// caltrainFlicker.mm. Visit both ends, both stations and moving cars
// in opposite directions. Keep tracking the same physical points.
import {paloStop,service,calTrip,saloonPose} from '../src/train.js'
import {calStop} from '../src/caltrainPlan.js'
import {carBay,carModel,stairSide,coachFloor,landing} from '../src/caltrainLayout.js'
import {trainPoint} from '../src/caltrainRide.js'
const pi=Math.PI
for(const [group,start,d,near,j,s,move] of [
 [0,6,1,paloStop,3,1,0],
 [1,6,1,paloStop,3,-1,0],
 [2,44.2,1,512,2,1,1],
 [3,81-calTrip+207,-1,calStop,3,1,0],
 [4,81-calTrip+207+24.5,-1,2420,1,-1,1],
 [5,6+calTrip,1,calStop,4,-1,0]
]){
 const {stairStart:x}=carBay(carModel(j,d))
 const T=52
 for(let i=0;i<T;i++){
  const t=(i-11)/40,u=Math.max(0,t),time=start+move*t*1.33
  const local=service(time,d,near),p=saloonPose(local.z,d,j)
  const world=(l,h,b)=>{
   const v=trainPoint(p,l*s,h,b*s)
   return [v.x,v.y,v.z]
  }
  const eye=world(x-1.77+.42*u,2.201,.069+.127*Math.sin(5*u))
  const yaw=p.angle+(s<0?pi:0)+.181*(u-.41)
  const pitch=-.553+.089*Math.cos(6.283*(u-.5))
  // Avoid handles and louvers. The grille and the door switch materials by design.
  const samples=[]
  for(let z of [.216,.29,.388,.953,1.081,1.143])
   for(let h=.647;h<1.072;h+=.079)
    samples.push(...world(x-.013,h,z))
  const panel=samples.length/3
  for(let k=0;k<4;k++){
   const h=coachFloor+(landing-coachFloor)/4*(k+.497)
   for(let l=-.336;l<.344;l+=.067)for(let y of [h-.022,h+.021])
    samples.push(...world(x+.273*k-.005,y,l-stairSide))
  }
  console.log(group,i,time,...eye,yaw,pitch,panel,samples.length/3,...samples)
 }
}
