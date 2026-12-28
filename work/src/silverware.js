// Coordinates in the diner's space. Each tool is measured from its tip.
// The fork has its own joint. The knife stays in a firm grip throughout
// the motion, so it shares the left palm's joint, including for shadows.
import {M,sin,cos} from './palette.js'

export const forkGrip=.145,knifeGrip=.162,handAngle=1.342,leftRoll=-.419
const pitch=.754,az=-2.254
const px=cos(az)*cos(pitch),py=sin(pitch),pz=sin(az)*cos(pitch)
export const leftReach=[px*knifeGrip-.063*sin(handAngle),py*knifeGrip+.063*cos(handAngle),pz*knifeGrip-.028]
// Inverse of armJoint for the left wrist. The transform is constant
// even when the tip glides along the plate, and varies with cuff width.
export function inPalm(wide,x=0,y=0,z=0){
 const a=cos(az),b=sin(az),c=cos(pitch),d=sin(pitch)
 const dx=px*x-d*a*y-b*z-leftReach[0]
 const dy=py*x+c*y-leftReach[1]
 const dz=pz*x-d*b*y+a*z-leftReach[2]
 const u=cos(handAngle),v=sin(handAngle),r=cos(leftRoll),s=sin(leftRoll)
 const h=-v*dx+u*dy
 return [u*dx+v*dy,.843+r*h+s*dz,-.194*wide-s*h+r*dz]
}
const silver=0xcbd0cd,edge=0xdadad6
export function dinnerKnife(b,l,wide){
 const pt=(...p)=>inPalm(wide,...p)
 const tube=(a,d,r,R=r,c=silver)=>b.tube(pt(...a),pt(...d),r,R,c,M.CHROME,l===2?9:5)
 tube([.087,0,0],[.103,0,0],.004,.008)
 tube([.103,0,0],[.206,0,0],.008,.009)
 tube([.206,0,0],[.215,0,0],.009,.006)
 const outline=[[0,0,.001],[.005,-.001,.008],[.018,-.001,.011],[.074,-.002,.01],[.093,-.004,.004],[.1,-.004,0]]
 let prev
 for(let [x,y,h] of outline){
  const line=[pt(x,y,-.0008),pt(x,h,-.0011),pt(x,h,.0011),pt(x,y,.0008)]
  if(prev)for(let i=0;i<4;i++){
   const j=(i+1)%4
   b.quad(prev[i],line[i],line[j],prev[j],i===3?edge:silver,M.CHROME)
  }
  prev=line
 }
}
export function dinnerFork(f,l){
 const tube=(a,d,r,R=r)=>f.pipe(a,d,r,silver,M.CHROME,R,l===2?8:5)
 tube([.039,.003,0],[.082,-.003,0],.0041,.0031)
 tube([.082,-.003,0],[.176,0,0],.0031,.0067)
 tube([.176,0,0],[.196,0,0],.0067,.0043)
 for(let j=0;j<4;j++){
  const z=.0054*(j-1.5)
  tube([0,0,z],[.024,-.002,z],.00076,.00148)
  tube([.024,-.002,z],[.035,.002,z*.88],.00148,.00241)
  tube([.035,.002,z*.88],[.046,.002,0],.00241,.0039)
 }
}
