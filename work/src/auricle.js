import {TAU,cos,sin,max,min,blend,smooth} from './palette.js'
import {patch,bell} from './tailor.js'

// One rolled surface from the concha out over the helix and down behind
// the ear. Tilt the high end back and let the folded rim sit off the skull.
// Width, height and attachment are in the same coordinates as the cheeks.
export function ear(b,world,side,base,scale,tone,fine){
 const red=blend(tone,0xa24738,.372)
 const recess=blend(tone,0x703326,.691)
 patch(b,fine?36:16,fine?29:9,(u,v)=>{
  const a=u*TAU,c=cos(a),s=sin(a)
  const r=sin(v*Math.PI)*.998+.002
  const t=r*c,y=r*s
  const x=-2.87+t*(13.52+2.27*y)-4.67*y+1.17*y*y
  const up=83.5+26.47*scale*y
  const rim=bell(r-.846,.161)*smooth(-1,-.56,y)
  const bowl=bell(t-.248,.397)*bell(y+.042,.357)
  const inner=bell(r-.468,.153)*smooth(.784,-.072,c)*smooth(-.633,-.195,y)
  const stem=bell(t+.11-.68*y,.159)*bell(y-.325,.318)
  const tragus=bell(t-.58,.25)*bell(y+.133,.215)
  const lobe=bell(y+.615,.46)
  const front=6.24+4.85*rim+3.31*inner+2.724*stem-3.35*bowl+4.57*tragus+2.378*lobe
  const lip=1-smooth(.401,.595,v)
  const z=base-2.07*t+.856*y+front*lip-10.38*(1-lip)
  const n=max(0,min(1,1.148*bowl-.143*inner-.691*tragus-.262*rim))
  const color=blend(blend(red,tone,min(1,.234+.674*rim+.524*lobe+.716*inner+.669*stem+.629*tragus)),recess,n)
  return [world(x,up,side*z),color,76,.798+.193*rim+.152*inner+.146*stem+.139*tragus+.133*lobe-.141*n-.073*(1-lip)]
 },true,side<0)
}
