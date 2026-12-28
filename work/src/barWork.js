// Service movements are in the worker's own frame. The hands meet a
// shared object, or a point on the fixed till. Everything follows scene
// time so the pose is identical after a cut or a change of frame rate.
import {sin,cos,smooth,mix,TAU} from './palette.js'

export const linen=129,shaker=130
const span=(u,a,b,c,d)=>smooth(a,b,u)*(1-smooth(c,d,u))
const wrist=(x,y,z,angle,roll=0,twist=0)=>({x,y,z,angle,roll,twist})

function polish(t){
 const u=t%13.28
 const wipe=span(u,.84,2.03,8.14,9.7)
 const listen=span(u,8.34,9.1,11.48,12.61)
 const rub=span(u,1.21,2.14,4.03,4.71)+span(u,5.13,5.94,7.93,8.71)
 const v=t*6.11+.388*sin(2.271*t)
 const x=.495+.03*wipe+.048*sin(v)*rub
 const z=.211+.036*cos(v)*rub
 const y=1.098
 return {
  tilt:-.146-.132*wipe-.038*rub*sin(v),
  nod:-.314-.217*wipe+.31*listen+.039*sin(t*2.44),
  yaw:.081*wipe+.045*cos(v)*rub,turn:.286*wipe-.61*listen+.1*cos(t*.823),
  over:1.318,prop:[x,y-.00187,z,0,.078*cos(v)*rub,0],
  left:wrist(.236,1.16,-.185,1.49,-.086,-1.38),
  right:wrist(x-.081,y+.066,z,1.56,.024,1.509)
 }
}

function mixDrink(t){
 const u=t%19.88,ready=span(u,1.22,2.71,9.25,10.581)
 const shake=span(u,2.72,3.27,5.12,5.67)+span(u,6.211,6.793,8.747,9.14)
 const greet=span(u,11.434,12.371,16.57,17.62)
 const v=t*17.65+.751*sin(t*2.85),pulse=shake*cos(v)
 const x=.382-.063*ready+.058*pulse+.014*sin(1.691*t)
 const y=1.225+.279*ready+.074*pulse+.023*cos(2.083*t)
 const z=.023+.126*ready+.012*pulse+.021*cos(1.811*t)
 const roll=.141+.186*ready+.047*shake*sin(v)+.102*sin(t*1.387)
 // Roll about the forearm. Both palms stay flat against the ends
 // even at the top of a stroke, where the tins are at an angle.
 const hand=d=>{
  const grip=d*(d>0?.1522:.151)
  return wrist(x-.073,y-grip*sin(roll),z+grip*cos(roll),TAU/4,0,-roll)
 }
 return {
  tilt:-.07-.067*(1-ready)+.029*pulse,nod:-.254+.172*ready+.034*pulse+.237*greet,
  yaw:.208*ready+.025*pulse-.074*greet,turn:-.26*ready+.38*greet+.076*sin(t*.731),
  prop:[x,y,z,0,0,roll],left:hand(-1),right:hand(1)
 }
}

function ringUp(t){
 const u=t%14.51
 const reach=span(u,.827,1.67,4.23,5.156)+span(u,6.534,7.622,10.74,11.487)
 const check=span(u,11.471,12.18,13.41,14.14)
 let tap=0,dx=0,dy=0
 for(const [at,z,h]of [[1.87,.046,-.036],[2.59,-.063,.017],[3.796,.053,.018],
   [7.893,-.054,-.031],[8.754,-.047,.021],[9.243,.059,.024],[10.24,.067,-.016]]){
  const press=span(u,at-.18,at,at+.052,at+.204)
  const aim=span(u,at-.251,at-.085,at+.072,at+.239)
  tap+=press;dx+=z*aim;dy+=h*aim
 }
 return {
  tilt:-.168-.091*reach+.105*check,nod:-.402-.139*reach+.341*check+.023*cos(t*2.43),
  yaw:-.102+.076*reach+.39*check,turn:-.297+.131*reach+.954*check+.052*cos(t*.88),
  left:wrist(mix(.171,.259,reach)+.05652*tap,1.113+.046*(1-reach)+dy,-.168+dx,1.408,-.036,-.39),
  right:wrist(.223+.011*sin(2*t),1.026+.029*cos(t*.847),.192+.032*sin(1.16*t),1.398,.152,1.014)
 }
}
export function barShift(key,time){
 return key===linen?polish(time):key===shaker?mixDrink(time):ringUp(time)
}
