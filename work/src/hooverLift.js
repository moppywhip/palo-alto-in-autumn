// The same axes as geo/stanford/hoover.py. Local +z faces the fountain.
// One shaft serves the gallery lobby and the open-air carillon.
import {abs,cos,sin,pi,smooth} from './palette.js'
import {beginRide,ride,carParts} from './expressLift.js'

export const angle=-1.986021522,lower=6.045,upper=65.5393
const X=-1696.246852,Z=874.962832,c=cos(angle),s=sin(angle)
export function towerPoint(u,v){return [X+c*u-s*v,Z+s*u+c*v]}
export function relative(x,z){return [(x-X)*c+(z-Z)*s,(z-Z)*c-(x-X)*s]}
export const carU=-3.358,carV=-22.677
const [x,z]=towerPoint(carU,carV)
const tower={x,z,heading:angle+pi*.5,pitch:.431,lower,upper,
 closeAt:.733,moveAt:1.582,stopAt:9.634,openAt:9.904,doneAt:10.786}
export const towerKeys=[160,161,162,163]

export function nearTower(p){
 return abs(p.x-X)<29&&abs(p.z-Z)<26
}
export function observation(p){
 return p.campusGround>upper-.14&&nearTower(p)
}
// Begin folding the boom while there is still space in the approach.
// Restrict this to the actual loading side of the car. Visitors at
// the neighbouring windows should keep their usual orbit.
export function towerApproach(p){
 if(!nearTower(p))return 0
 const [u,v]=relative(p.x,p.z)
 const lateral=abs(u-carU),forward=v-carV
 if(lateral>2.71||forward< -1.41||forward>4.38)return 0
 return (1-smooth(.94,2.71,lateral))*(1-smooth(1.57,4.38,forward))*
  smooth(-1.41,-.94,forward)
}
export function towerRoom(p){
 if(!nearTower(p))return null
 if(p.lift?.tower)return 'Hoover Tower · Elevator'
 if(observation(p))return 'Hoover Tower · Observation Deck'
 const [u,v]=relative(p.x,p.z)
 if(v>=-.71||v< -23.95)return null
 if(abs(u)<4.51&&(v> -13.52||u<1.65))return 'Hoover Tower · Lobby'
 if(v< -5.509&&v> -14.68&&abs(u)<16.6)
  return u<0?'Herbert Hoover Room':'Lou Henry Hoover Room'
 return null
}

export function towerCar(p){
 if(!nearTower(p))return false
 const [u,v]=relative(p.x,p.z)
 return abs(u-carU)<.945&&v>carV-1.15&&v<carV+1.549
}
export function boardTower(w){
 const p=w.p,[u,v]=relative(p.x,p.z)
 const up=!observation(p)
 if(w.liftLock==='tower'){
  if(v>carV+1.57||abs(u-carU)>1.03)w.liftLock=false
  else if(!w.guiding||up)return
 }
 if(abs(u-carU)>.571||v>carV+.459||v<carV-.931)return
 if(up&&(w.guiding||abs((p.campusGround??0)-lower)>.095))return
 beginRide(w,up,up?lower:upper,up?'14  ·  Observation Deck':'1  ·  Tower lobby',true)
}
export function carryTower(w,dt,photo){ride(w,dt,photo,tower)}

export function towerActors(scene,w,px,pz,time){
 if(abs(px-x)>38||abs(pz-z)>38||scene.count+8>2048){
  scene.previousTower=null
  return
 }
 const p=w?.p,r=p?.lift?.tower?p.lift:null
 const y=r?r.y:p&&observation(p)?upper:lower
 const part=carParts(scene,'previousTower',w,y,time,angle)
 const emit=(key,u,h,v)=>part(key,x+c*u-s*v,h,z+s*u+c*v)
 emit(160,0,y,0)
 for(const [v,h] of [[1.128,lower],[1.128,upper],[.898,y]]){
  const gap=h===y?r?.gap??1:0
  for(const d of [-1,1])emit(d<0?161:162,d*(.284+.508*gap),h,v)
 }
 // A small travelling lamp is aligned to the 14 fixed floor labels.
 const level=(y-lower)/(upper-lower)
 emit(163,(.5-level)*.923,y,.735)
}
