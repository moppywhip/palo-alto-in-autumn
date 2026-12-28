// Peninsula Optical. One tall room with a perimeter of display shelves,
// two rows of black stools and a lower fitting desk beyond the long bar.
import {pi} from './palette.js'
import {Frame} from './mesh.js'
import {swing} from './doors.js'

const z=-11.43,y=.162
export const optician={name:'Peninsula Optical',x:368.248,z,a:0,y,half:2.496,depth:13.927,ceiling:6.601,lights:[]}
export const at415=b=>new Frame(b,optician.x,z,0,y)
export const entry415=f=>f.sub(.019,-.228)
export const doorW=1.216,doorH=2.394
export const notice=f=>f.sub(-1.197,.627,.223,-.025)
export const opticianRoom={
 name:optician.name,grid:[365.017,z+1.611-16,53,130,26,128],
 contains:(u,v)=>Math.abs(u-optician.x)<2.419&&v<z-.221&&v>z-optician.depth
}

export const bar={start:2.786,end:10.442,width:.973,top:1.049}
export const stoolD=[4.297,5.694,7.49]
export const globes=[3.457,5.616,7.809,9.888]
export const mirrors=[1.357,6.094,10.04]
export const shelves=[
 [1.893,5.604,['DITA','OLIVER PEOPLES','ROBERT MARC','MYKITA'],
  ['ØRGREEN','SALT.','BARTON PERREIRA','TOM FORD']],
 [6.621,9.594,['MASUNAGA','ZERO G','LUNOR'],
  ['MAUI JIM','OAKLEY','BELLINGER','MATTTEW']]
]
export const fitting=f=>f.sub(.932,-10.087)
export function opticianSeats(b,seat){
 const f=at415(b)
 for(let s of [-1,1])for(let [i,d]of stoolD.entries()){
  let k=(s<0?[28,30,0]:[0,0,0])[i]
  seat(f.sub(s*.718,-d,s*pi/2),k,true)
 }
 const p=fitting(f)
 seat(p.sub(.015,.638,pi),31,false)
 seat(p.sub(.04,-.656),46,false)
}
export function opticianGuests(at){
 opticianSeats(null,(q,k,high)=>{
  if(k)at(high?q.sub(0,0,0,.302):q,0,0,pi/2,high?5:0,k,high?.97:.989)
 })
 const f=at415(null)
 at(f,1.541,-2.129,-.261,3,29,.987)
 at(f,-.762,-8.914,1.013,2,45,.993)
}
export function opticianWalls(g){
 const f=at415(null)
 const rect=(q,x,d,w,h,r=.021)=>g.rect(q,x,-d,w,h,r)
 for(let s of [-1,1]){
  // The two arched display recesses flank the single swinging leaf.
  rect(f,s*1.556+.011,.449,1.884,.963)
  rect(f,s*2.258,7.349,.721,12.944)
 }
 swing(entry415(f),0,g,doorW,doorH,0,0,1)
 rect(notice(f),0,0,.637,.448)
 rect(f,0,(bar.start+bar.end)/2,bar.width+.019,bar.end-bar.start+.016)
 rect(f,1.051,10.091,1.207,.814)
 opticianSeats(null,(q,k,high)=>g.post(q,0,0,high?.219:.315))
 opticianGuests((q,x,z,a,p)=>{if(p===2||p===3)g.post(q,x,z,.231)})
 rect(f,1.527,13.262,.677,.691)
 g.poly([365.686,-25.269,370.874,-25.269,370.874,-38.955,365.686,-38.94])
}

function lamp(x,d,h,r,k,c=0xfff3df){
 optician.lights.push([optician.x+x,y+h,z-d,r,k,c])
}
for(let s of [-1,1]){
 for(let d of [2.162,3.688,5.191,7.007,8.352,9.323]){
  lamp(s*1.711,d,2.195,1.885,.448,0xfffcf6)
 }
 lamp(s*1.741,11.827,1.627,2.073,.436)
 lamp(s*1.467,.893,2.347,1.866,.489)
}
for(let d of globes){
 for(let x of [-.939,.939])lamp(x,d,3.369,3.73,.372)
 lamp(0,d,2.319,2.302,.589,0xfff8f0)
}
lamp(.916,10.249,2.635,2.833,.442)
lamp(-.461,11.626,5.494,6.424,.513,0xe7f5ff)
lamp(.127,13.191,2.731,3.159,.291)
