// Private parking court alongside 599. The concrete runs between the
// full-depth trunk grates, then up under the white canopy in large slabs.
import {pi,M,rng} from './palette.js'
import {sign,pic} from './atlas.js'
import {bush,tuft} from './garden.js'
import {lot,row,lip,hedge,tarmac,bed} from './calYaleLots.js'
import {ash,apron,wall,bollard,atAsh} from './calAshPlan.js'
import {service} from './calAshMasonry.js'
import {joint555} from './calOxfordCollegeParking.js'
import {facet,span} from './willowApproachCraft.js'

const p=apron(),f=ash(null)
const stone=0xaba293,light=0xd1cfc3,silver=0xb4b6ad,iron=0x424447,curb=0xb35846
const rampX=-274.601,near=-179.225,top=-171.029,end=-169.107,run=top-near
const h=.573,grade=z=>tarmac+Math.min(1,Math.max(0,(z-near)/run))*(h-tarmac)
const bays=lot(row(-284.161,-188.293,.008,2.751,pi+.006,[[5,21],0,0,[10,1,true],0],5.226))
p.put(f,[-309.969,-191.327,-290.413,-191.182,-289.831,-191.111,-289.779,-151.887,
 -309.963,-151.773],tarmac,0x716f6c,M.ROAD)
p.put(f,[-289.732,-191.125,...joint555,
 -271.892,-163.24,-287.073,-164.191,-287.155,-169.854,-289.711,-169.8],
 tarmac,0x656361,M.ROAD,.03,1)
p.put(f,[-290.082,-191.19,-287.564,-191.16,-287.59,-169.422,-290.17,-169.477],
 .158,0x767475,M.GRAVEL)
for(let i=0;i<8;i++){
 const z=-190.106+2.874*i
 p.slab(-289.845,-287.727,z-1.108,z+1.081,light,M.CONCRETE,.171)
}
p.slab(-296.852,-293.638,-191.234,-190.25,light,M.CONCRETE,.157)
p.slab(-302.644,-296.979,-191.253,-190.114,stone,M.CONCRETE,.156)
for(let [x,X,z]of [[-308.028,-302.683,-192.985],[-296.473,-291.304,-192.884],
 [-289.742,-281.079,-192.842],[-274.018,-271.372,-192.744]])
 p.slab(x,X,z-.485,z+.477,0x958e86,M.GRAVEL,.143)
// Leave a clear turn at the high corner of the diagonal Yale ramp.
bed(p,-309.391,-302.966,-191.282,-190.371)
bed(p,-287.4,-280.893,-191.056,-189.981)
bed(p,-274.124,-270.944,-191.032,-189.743)
bed(p,-273.465,-272.522,-189.711,-167.224)
bed(p,-287.351,-286.879,-189.848,-180.021)
p.slab(-312.338,-311.837,-189.624,-183.89,0xc19768,M.BRICKWALK,.144)
export const yard={
 ...p,
 grade(x,z){
  const [u,v]=atAsh(x,z)
  if(Math.abs(u-rampX)<.857&&v>=near&&v<=end)return grade(v)
  return p.grade(x,z)
 }
}
export const yardCars=bays.add
function sideRamp(f,l,g){
 if(g){
  wall(g,f,rampX-.828,near+.087,rampX-.828,top-.34,.052)
  wall(g,f,rampX+.84,near+.012,rampX+.84,end+.081,.051)
  wall(g,f,rampX-.851,end,rampX+.834,end,.054)
  return
 }
 const x=rampX,rise=z=>grade(z)
 facet(f,[x-.819,near,x+.823,near,x+.823,top,x-.819,top],(u,z)=>tarmac+(z-near)/run*(h-tarmac),0xc5beb4,M.CONCRETE)
 f.box(x,(h+.13)/2,(end+top)/2,1.694,h-.13,end-top,stone,M.CONCRETE,29)
 for(let s of [-1,1]){
  const u=x+s*.822
  const A=f.p(u,.145,near),B=f.p(u,.145,top),C=f.p(u,h,top)
  if(s>0)f.b.tri(A,C,B,stone,M.CONCRETE)
  else f.b.tri(A,B,C,stone,M.CONCRETE)
  const post=x+.787*s
  f.pipe([post,.967,near+.075],[post,h+.841,top],.036,silver,M.METAL,.034,6)
  for(let i=0;i<=5;i++){
   const z=near+.074+(run-.079)*i/5
   f.pole(post,z,rise(z)-.032,.881,.032,silver,M.METAL,.033,7)
  }
  if(l)f.pipe([post,.431,near+.029],[post,h+.289,top],.026,silver,M.METAL,.024,6)
 }
 service(f.sub(rampX-.771,(top+end)/2,-pi/2,h-.125),l,0,.135,0x525c5e,1.124)
 f.box(x,1.492,end+.011,1.624,2.813,.127,0x484c49,M.STUCCO)
}
function hydrant(f,g,l){
 const q=f.sub(-312.082,-187.623,pi/2-.015,.135)
 if(g)return g.post(q,0,0,.208)
 const enamel=0xda8663
 q.pole(0,0,0,.773,.153,enamel,M.METAL,.127,10)
 q.pipe([-.244,.537,0],[.246,.537,0],.088,enamel,M.METAL)
 q.pipe([0,.465,.078],[0,.465,.301],.106,enamel,M.METAL,.12,9)
 q.pole(0,0,.72,.11,.178,enamel,M.METAL,.077,10)
 if(l){
  q.pole(0,0,.031,.064,.188,0xb96645,M.METAL,.182,10)
  q.pole(0,0,.825,.057,.063,0xb16b49,M.METAL,.043,6)
  for(let s of [-1,1])q.pipe([s*.206,.537,0],[s*.275,.537,0],.103,0xc06a44,M.METAL,.063,8)
  q.pipe([0,.465,.284],[0,.465,.354],.055,0x9e6745,M.METAL,.034,6)
 }
 for(let [x,z,X,Z]of [[-312.356,-189.623,-312.361,-183.891],
  [-302.851,-193.523,-308.411,-193.582]]){
  const t=span(f,x,z,X,Z)
  t.flat(0,.146,0,t.len,.121,curb,M.MATTE)
  t.front(0,.08,.074,t.len,.125,curb,M.MATTE)
 }
}
function permit(f,l,g){
 const q=f.sub(-273.031,-189.974,pi+.317)
 if(g)return g.post(q,0,0,.05)
 q.pole(0,0,.138,2.874,.038,silver,M.METAL,.036,7)
 q.box(0,2.678,.042,.488,.644,.058,silver,M.METAL,31)
 q.front(0,2.679,.074,.456,.617,0x285489,M.MATTE)
 if(l)for(let [s,y]of [['PRIVATE',2.888],['PARKING',2.742],['ONLY',2.552]])
  sign(q,0,y,.081,.389,.099,s,light,'Narrow',679)
}
export function frontLot(f,l,g){
 sideRamp(f,l,g)
 hydrant(f,g,l)
 permit(f,l,g)
 hedge(f,g,l,-308.939,-190.868,-302.989,-190.868,.753,.497,.19,0x9e6157)
 hedge(f,g,l,-286.722,-190.569,-281.616,-190.491,.727,.576)
 hedge(f,g,l,-273.009,-189.221,-273.009,-167.361,.891,1.819)
 if(g)return bays.block(g)
 bays.mark(f,l)
 lip(f,g,l,-287.556,-189.879,-280.818,-189.842)
 lip(f,g,l,-274.285,-189.381,-272.918,-189.334)
 lip(f,g,l,-273.566,-189.459,-273.564,-167.27,.202)
 if(!l)return
 const r=rng(5991)
 for(let j=0;j<8;j++){
  const x=j%2?-289.937:-287.292,z=-187.923+j*2.277
  bush(f,x,.13,z,.419,.585,r.pick([0x596a4c,0x4b623a]),r,1)
  tuft(f,x,.12,z+.434,.494,.569,0x667344,r)
 }
 for(let i=0;i<7;i++)tuft(f,-308.153+.394*i,.162,-190.742,.703,.679,0x566b38,r)
 const picto=pic('College access',92,92,(c,w,h)=>{
  c.fillStyle='#335b86';c.fillRect(0,0,w,h)
  c.strokeStyle='#f8f6ea';c.lineWidth=6
  c.beginPath();c.arc(35,57,22,.071*pi,1.29*pi);c.stroke()
  c.fillStyle='#f6f5ee';c.beginPath();c.arc(34,13,7,0,2*pi);c.fill()
  c.beginPath();c.moveTo(34,20);c.lineTo(41,52);c.lineTo(63,52)
  c.lineTo(73,72);c.lineTo(84,67);c.moveTo(36,33);c.lineTo(59,33);c.stroke()
 })
 f.sub(-284.145,-177.286,-pi/2+.006).flat(0,.164,0,1.086,1.087,0xffffff,M.SIGN,picto)
}
