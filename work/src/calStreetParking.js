// California Avenue east of the planters. Dimensions run along the
// surveyed curb, positive towards the station. Both sides are staggered
// and change between diagonal and parallel at the mid-block bulb-outs.
import {Frame} from './mesh.js'
import {M,pi} from './palette.js'
import {specs,paint} from './motors.js'
import {ash} from './calAshPlan.js'
import {calSlots} from './caltrainLot.js'
import {addOregonCars} from './caltrainHorizon.js'

const half=pi/2,white=0xece7dd
const bays=[]
const f=ash(null)
const line=(x,z,n,pitch,a,turn,units)=>{
 const row={x,z,n,pitch,a,turn}
 for(let i=0;i<units.length;i++){
  const space=units[i]
  if(!space)continue
  const [model,color,angle=0,offset=0]=space
  const q=f.sub(x+pitch*i,z,turn+angle).sub(offset,0)
  bays.push([q.x,q.z,q.a,model,paint[color],0])
 }
 return row
}
// On the south side the first three spaces are parallel. The rest
// point diagonally into the curb. Leave the ramps and striped areas open.
const rows=[
 line(152.12,7.498,5,3.389,1.019,1.019,[
  [10,7,.015],[1,0,-.011,.15],[6,5,.009,-.09],null,[0,14,.012,.026]]),
 line(189.235,7.495,11,3.236,1.03,1.03,[
  [1,2,.027],[8,5,-.032,.019],[10,6,.011],null,[11,4,.027,.16],
  [5,9,-.003,-.084],[0,1,.02],null,[6,12,-.014],[2,20,.01],[10,3,-.02]]),
 line(201.369,-7.381,9,3.161,.979,.979-pi,[
  [1,7,.023,.133],[10,3,-.006],[2,4,.015],[0,2,-.017],
  [11,0,.035,.263],[6,6,-.028],null,[1,7,.027],[5,8,-.019]]),
 line(268.002,7.756,10,3.121,1.176,1.176,[
  [11,20,.034,.019],[6,2,.026],null,null,[1,7,-.021],[10,3,.015],
  [2,14,-.004],null,[0,12,.007],[11,4,.021,.228]]),
 // The smaller strip just north of the stair landing, before the
 // station drive. Use the last strip as an access aisle.
 line(332.657,-7.288,9,3.441,.823,.823-pi,[
  [11,10,-.008],null,null,null,[0,1,-.02],[1,6,.023],[6,5,-.003],null,null])
]
const parallel=[
 [132.049,-8.56,pi+.004,6,5],[145.131,-8.548,pi-.015,1,8],
 [151.653,-8.484,pi+.016,0,2],[158.309,-8.515,pi-.004,9,6],
 [164.787,-8.586,pi+.015,10,7],[134.57,6.523,-.012,3,10],
 [270.842,-4.592,pi+.002,10,3],[277.327,-4.537,pi-.023,6,6],
 [289.852,-4.563,pi+.029,1,0],
 [105.402,27.113,-half+.004,1,7],[105.449,33.247,-half+.025,6,14],
 [105.513,40.262,-half-.015,0,1]]
for(const [x,z,a,model,color]of parallel){
 const q=f.sub(x,z,a)
 bays.push([q.x,q.z,q.a,model,paint[color],0])
}
const commuters=[[10,6],[0,1],[6,2],[1,8],[8,17],[11,0],[5,5],[2,10],[0,4],[1,13]]
for(let i=0;i<calSlots.length;i++){
 const [x,z,a]=calSlots[i],[model,color]=commuters[i]
 bays.push([x,z,a,model,paint[color],.124])
}
export const calStreetCars=bays

function stripes(b,row,l){
 const {x,z,n,pitch,a}=row
 const q=ash(b).sub(x,z,a)
 const width=pitch*Math.sin(a)
 for(let i=0;i<=n;i++){
  const dx=pitch*(i-.5)
  const r=q.sub(dx*Math.cos(a),-dx*Math.sin(a))
  r.flat(0,.012,0,5.208,.086,white,M.WHITELINE)
  if(l)r.flat(z>0?-2.562:2.562,.0125,0,.086,.43,white,M.WHITELINE)
 }
 if(x>330){
  const p=q.sub((n-1)*pitch*Math.cos(a),-(n-1)*width)
  for(let i=-2;i<=2;i++){
   const r=p.sub(i*.692,0,-.249)
   r.flat(0,.012,0,.087,width*.956,white,M.WHITELINE)
  }
 }
}
function parallelDashes(b,[x,z,w,n,d],l){
 const p=ash(b).sub(x,z)
 for(let i=0;i<=n;i++){
  p.flat(i*w,.013,0,i===0||i===n?.52:1.024,.086,white,M.WHITELINE)
  if(l)p.flat(i*w,.0135,d*.277,.089,.498,white,M.WHITELINE)
 }
}
export function parkOnCalifornia(w,insert){
 if(!w.data.oldPaloAlto)return
 for(const row of rows){
  const p=f.sub(row.x+row.n*row.pitch/2,row.z)
  insert(p.x,p.z,stripes,row,row.n*row.pitch/2+4)
 }
 for(const r of [[128.781,-7.163,6.543,6,-1],[267.633,-3.242,6.275,4,-1]]){
  const p=f.sub(r[0]+r[2]*r[3]/2,r[1])
  insert(p.x,p.z,parallelDashes,r,r[2]*r[3]/2+1)
 }
 for(const [x,z,a,k]of bays){
  const [length,width]=specs[k]
  w.nav.rect(new Frame(null,x,z,a),0,0,length-.121,width-.049,.089)
 }
 w.lotCars.push(...bays)
 addOregonCars(w)
}
