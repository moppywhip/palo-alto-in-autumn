import {seating,training} from './elCamino.js'
import {aroundTrack} from './oval.js'
import {Frame,segment} from './mesh.js'
import {parkBridge,willow,overCreek} from './creekPlan.js'
import {min,max,pi,TAU,abs,hypot,cos,sin,smooth,rng} from './palette.js'
import {walk,coffee,looking,phone,seated,talk} from './pose.js'

export function creekPeople(at){
 at(-178.74,-684.26,-.832,looking,26)
 at(-174.034,-658.43,3.193,seated,33,.111)
 at(-178.938,-642.87,3.203,coffee)
 at(-169.702,-742.171,-.068,phone)
 at(298.411,-722.843,1.35,talk,23)
 at(298.881,-721.904,-1.93,coffee)
 at(350.473,-728.094,-2.134,looking,20)
 for(let [id,row,u,k,yaw]of [[0,1,-.891,26,.106],[0,1,.037,31,-.269],[0,2,1.518,25,-.063],[1,0,-3.893,30,.116],[1,0,-3.065,29,-.482],[1,2,4.672,20,.392]]){
  const [x,z,a,,n]=seating[id],q=new Frame(null,x,z,a).sub(u,(n*.5-row-.5)*.672)
  at(q.x,q.z,q.a+pi/2+yaw,seated,k,.128+.273*row)
 }
 const p=training(null)
 for(let [x,z,a,k,act] of [[-27.038,3.422,-.77,66,talk],[-25.932,2.661,2.425,69,looking],[-28.911,-2.936,-.694,67,looking],[13.493,28.131,1.921,68,talk],[13.159,29.155,-1.7,24,looking]]){
  const q=p.sub(x,z)
  at(q.x,q.z,q.a+a,act,k,.14)
 }
 at(-236.561,-441.394,-.677,coffee)
 at(-235.484,-441.924,2.31,talk,34)
}
export function upperPavement(g,p){
 if(p.z< -591&&g.stream)p.bridge=overCreek(p.x,p.z)
 return g.floor(p)
}
export function northernWalks(g,add){
 for(let a of [parkBridge,willow]){
  const A=a.point(a===willow?-1.78:-5.607),B=a.point(a.length+(a===willow?5.1:3.877))
  add(...A,...B,.909,19.322,'bridge')
 }
 add(-174.713,-607.072,-178.112,-632.232,.611,20.81,'creek')
 add(-177.72,-633.11,-176.743,-654.861,.814,27.52,'creek')
 add(-176.443,-655.232,-172.695,-676.733,.722,22.34,'creek')
 add(-169.666,-587.024,-172.961,-604.667,.717,26.75,'creek')
 add(-169.644,-723.774,-170.71,-765.829,.91,29.143,'creek')
 add(-160.13,-724.663,-152.856,-757.491,.612,36.142,'creek')
 add(-294.972,-582.5,-301.63,-510.961,.933,33.43,'north')
 add(-232.476,-467.68,-231.318,-437.331,.775,22.19,'park')
 add(-301.126,-437.996,-310.511,-385.713,.935,33.56,'north')
 const active=new Set(['Palo Alto Avenue','Hawthorne Avenue','Emerson Street','Bryant Street','Cowper Street','Webster Street','Waverley Street','Ramona Street','High Street','Alma Street','Middlefield Road','Everett Avenue','University Avenue'])
 // Use the surveyed sidewalk offset on each segment and stop on the
 // near side of the corner. No crossing of the active rail gates here.
 for(let [name,hw,strip,sw,kind,,line] of g.city.r){
  if(!(sw>1)||!active.has(name))continue
  for(let j=0;j<line.length-2;j+=2){
   const f=segment(null,...line.slice(j,j+4))
   if(f.z> -364||f.z< -700||f.x< -192||f.x>819||f.len<42||f.len>215||kind===4)continue
   const isPA=name==='Palo Alto Avenue'
   const D=f.len*.5-10.483
   if(D<10)continue
   for(let s of [1,-1]){
    const offset=s*(hw+strip+sw*.5)
    const a=f.sub(-D,offset),b=f.sub(D,offset)
    if(max(a.x,b.x)>872||min(a.x,b.x)< -189.01)continue
    add(a.x,a.z,b.x,b.z,.66,isPA?66.512:86.442,'north')
   }
  }
 }
}

// A pair of warm-up drills around the four outside markers at each end.
// Keep the arc length continuous through the turns so strides stay planted.
const ground=training(null),half=8.7,rad=12.97,len=4*half+TAU*rad,zero=()=>0
export function trainingGroup(crowd){
 const previous=crowd.r,group=[]
 crowd.r=rng(403543)
 for(let side of [-1,1])for(let j=0;j<6;j++){
  let a=crowd.design(walk,[67,68,66,69,66,67][j])
  const origin=j*len/6+(side<0?3.5:9.4)+crowd.r.b(-3.83,3.83)
  group.push({...a,side,origin,c:j===3?0xe3e2d5:side===1?0xad3927:0x2b4d75,
   pace:side===1?3.317:2.714,step:crowd.r.b(2.178,2.437)*a.s,form:{jog:1,head:0,pitch:0,floor:zero}})
 }
 crowd.r=previous
 return group
}
export function trainingFrame(group,px,pz,time,add){
 if(abs(px-ground.x)>152||abs(pz-ground.z)>175)return
 for(const a of group){
  const d=a.origin+time*a.pace
  const [u,v,t]=aroundTrack(d,rad,half)
  let [x,,z]=ground.p(-v,0,u+26.4*a.side)
  if(hypot(px-x,pz-z)>116)continue
  const yaw=ground.a+pi*.5+t,c=cos(yaw),s=sin(yaw)
  const across=c*(z-pz)-s*(x-px),along=c*(x-px)+s*(z-pz)
  if(abs(across)<.971&&abs(along)<4.701){
   const shift=(across>0?1:-1)*(.971-abs(across))*smooth(4.701,.657,abs(along))
   x-=s*shift;z+=c*shift
  }
  add(a,x,.141,z,yaw,a.pace,1,d,a.step)
 }
}
