// Stations one and three at 552. Both people face +x along the local
// chair axis. All dimensions are in metres, before the station turns.
import {sin,cos,pi,TAU,smooth,tint,M} from './palette.js'
import {Frame} from './mesh.js'
export const stylistA=133,stylistB=134,clientA=135,clientB=136
export const chairModels=[stylistA,stylistB,clientA,clientB]
export const chairLook=k=>[48,49,46,25][k-stylistA]
export const behindChair=.586
const steel=0xd1cac0,graphite=0x20242a
/** @param {number} station @param {number} t @returns {import('../types/pose.js').WorkPose} */
export function trimming(station,t){
 // Lift the section with the comb, cut toward the crown, draw both
 // implements away, lower for the next section. Let the timing vary.
 const u=station===stylistB?t*.851+2.461:t
 const v=.5-.5*cos(u*1.113),returning=smooth(.004,.371,-sin(u*1.113))
 const check=returning*(.5-.5*cos(TAU*v)),snip=.5+.5*sin(16.813*u)
 const angle=1.247+.351*v-.32*check
 const x=.418-.067*check-.011*sin(u*2.31),y=1.334+.124*v-.01*check,z=.135+.058*check+.013*cos(u*3.7)
 const swing=.207*(snip-.44)*(1-check)
 const reach=.145,theta=angle-pi/2
 return {
  tilt:-.143+.083*check,nod:-.399+.143*v+.018*sin(2.17*u),
  yaw:-.031+.041*check,turn:.041+.094*sin(u*.7),
  left:{x:.451-.042*check,y:1.367+.084*v+.016*sin(3.94*u),z:-.086-.056*check,
    angle:1.696-.183*check,roll:-.092,twist:0},
  right:{x,y,z,angle,roll:0,twist:0},
  prop:[x+reach*cos(theta),y+reach*sin(theta),z-.026,theta+swing,0,0]
 }
}
// The fixed blade and the comb are bound to individual hands. The
// finger bow and moving blade turn about their common tension screw.
export function implements552(b,l,w,bind){
 const f=new Frame(b),z=.194*w
 function blade(q,s){
  const c=s>0?steel:0xafafae
  q.beam([-.052,s*.012,0],[.002,0,0],.006,.005,c,M.CHROME)
  q.ring(-.049,s*.014,0,.015,.012,.0026,c,M.CHROME,l===2?14:7,0,TAU)
  q.pipe([-.006,0,0],[.071,-s*.004,0],.005,c,M.CHROME,.001,5)
 }
 let at=b.vi
 const h=f.sub(0,z-.026,0,.698)
 // In the rig the direction down the fingers is -Y. Turn the fixed
 // part by a quarter-turn before binding to the right hand.
 blade(h,1)
 for(let i=at;i<b.vi;i++){
  let p=5*i,a=b.v[p],y=b.v[p+1],j=4*i,n=b.n[j]
  b.v[p]=y-.698;b.v[p+1]=.698-a
  b.n[j]=b.n[j+1];b.n[j+1]=-n
 }
 f.disk(0,.698,z-.023,.006,.006,0xd6af69,M.METAL,8)
 bind(b,at,14)
 at=b.vi
 blade(f.sub(0,-.003),-1)
 bind(b,at,15)
 at=b.vi
 f.box(.012,.726,-z+.031,.009,.164,.009,graphite,M.MATTE)
 const n=l===2?28:11
 for(let j=0;j<n;j++)f.box(-.004,.645+.157*j/n,-z+.031,.027,j%4?.0021:.0029,.004,0xcf9858,M.GLAZE)
 bind(b,at,8)
}
export function cape552(b,l,w,k,bind){
 // Asymmetric cross-sections extend past the knees on the front, and
 // stop at the cushion on the back. The far edge curls under the lap.
 const base=k===clientA?0x304558:0x464145,n=l===2?68:l?34:18
 const sections=[
  // front y, back y, front x, back x, side radius, pleat
  [1.488,1.49,.09,-.068,.09,.001],
  [1.454,1.477,.11,-.093,.116,.003],
  [1.396,1.429,.161,-.126,.238*w,.008],
  [1.26,1.341,.307,-.17,.297*w,.008],
  [1.147,1.177,.436,-.213,.329*w,.013],
  [1.031,1.019,.534,-.21,.355,.017],
  [.859,.851,.578,-.18,.354,.014],
  [.722,.813,.622,-.14,.357,.013],
  [.65,.795,.65,-.128,.361,.016]
 ]
 const f=new Frame(b),v=b.vi
 function point(i,j){
  const a=TAU*j/n,p=cos(a),t=(p+1)*.5
  const [Y,H,X,B,r,u]=sections[i],rise=sin(17*a+.44*i)+.73*cos(11*a-.248*i)
  return [B+t*(X-B)+u*p*rise,Y*t+H*(1-t)+.011*i*.49*sin(a*3),sin(a)*(r+u*rise)]
 }
 for(let i=0;i<sections.length-1;i++)for(let j=0;j<n;j++){
  let a=point(i,j),A=point(i,j+1),d=point(i+1,j),D=point(i+1,j+1)
  b.quad(a,A,D,d,i===0?0xf7f2e4:tint(base,1+.087*sin(j*2.713)),77)
  if(l===2&&i>1&&j%3===1)f.pipe(a,d,.0013,0x959794,77,.0013,4)
 }
 bind(b,v,0)
}
