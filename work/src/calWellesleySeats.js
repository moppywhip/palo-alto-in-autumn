// Two slatted benches at the garden edge, and the chair cut from a
// single trunk beside the open lot. They all look inward across the lawn.
import {pi,M,cos,sin,rng,tint} from './palette.js'
import {ash} from './calAshPlan.js'
import {seatRow} from './benches.js'

const seats=[
 [-463.374,-112.921,pi/2+.008,.133],
 [-463.446,-89.117,pi/2+.021,.133],
 [-465.373,-86.298,pi*.681,.133]]
const iron=0x484a41,cedar=0xa58b69
function bench(q,l){
 const r=rng(q.x+q.z)
 for(const s of [-1,1]){
  const leg=q.sub(s*.656,0)
  leg.box(0,.071,.008,.159,.151,.348,0x918e82,M.CONCRETE)
  for(let d of [-1,1])
   leg.beam([0,.087,d*.086],[0,.363,d*.145],.049,.05,iron,M.METAL)
  leg.box(0,.376,-.018,.064,.061,.465,iron,M.METAL)
  leg.beam([0,.38,-.219],[0,.854,-.289],.074,.049,iron,M.METAL)
  if(l===2)for(let k of [-1,1])leg.box(k*.037,.092,.008,.015,.046,.267,0x727066,M.METAL)
 }
 for(let i=0;i<4;i++){
  const z=-.157+i*.119
  q.box(0,.434-i*.001,z,1.819,.061,.111,tint(cedar,r.b(.836,1.071)),M.TIMBER)
  if(l===2)for(let s of [-1,1])q.pole(s*.656,z,.463-i*.001,.006,.009,0x675f55,M.METAL,.009,6)
 }
 for(let i=0;i<3;i++){
  const y=.538+.129*i,z=-.189-.023*i
  q.box(0,y,z,1.818,.121,.062,tint(cedar,r.b(.927,1.184)),M.TIMBER)
  if(l===2)for(let x of [-.656,.656])
   q.pipe([x,y,z+.027],[x,y,z+.038],.011,iron,M.METAL,.011,6)
 }
}
// The saw cuts only the front two thirds of the log. The inner edge
// belongs both to the flat seat and the upright back. Keep those samples
// identical, including where they meet the irregular outside contour.
function carved(q,l){
 const N=40,r=rng(4169),slice=-.137
 const pale=0xc6aa87,side=0xaa916f,sawn=0xd1b795
 const ring=[],seat=[],back=[],trunk=[]
 for(let i=0;i<N;i++){
  const a=pi*(.678+2*i/N),k=r.b(.951,1.038)+.018*cos(5*a)
  ring.push([.622*cos(a)*k,.443*sin(a)*k])
 }
 for(let i=0;i<N;i++){
  const t=ring[i],u=ring[(i+1)%N]
  trunk.push(t)
  if(t[1]>slice)seat.push(t)
  else back.push(t)
  if((t[1]-slice)*(u[1]-slice)<0){
   const end=[t[0]+(u[0]-t[0])*(slice-t[1])/(u[1]-t[1]),slice]
   trunk.push(end)
   seat.push(end)
   back.push(end)
  }
 }
 function divide(points){
  const i=points.findIndex((p,i)=>p[1]===slice&&points[(i+1)%points.length][1]===slice)
  const x=points[i][0],X=points[(i+1)%points.length][0]
  const m=l===2?33:18
  const line=[]
  for(let j=1;j<m;j++)line.push([x+(X-x)*j/m,slice])
  points.splice(i+1,0,...line)
 }
 divide(seat)
 divide(back)
 // Knot, worn hollow in the back and the narrow split at its crown.
 // The local coordinates go straight into the timber shader on all sides.
 const sample=([x,z],k)=>{
  const back=z===slice,t=k<2?0:k===2?.193:k===3?.713:1
  const weather=cos(29*x)*.012+sin(51*x-3*z)*.009
  const notch=.062*Math.exp(-777*(x+.124)**2)
  const y=k===0?-.029:k===1?.464:k===2?.526:k===3?.811:
    1.084+.049*x-.028*z+weather-notch-.027*(x/.608)**6
  const inset=k===0?1.072:k===1?1:1-.027*t
  const X=x*inset+.027*(y-.464)
  const hollow=back?.057*cos(x*2.58)*Math.sin(pi*t)+weather*t:.032*t
  const Z=z*inset-.049*t-hollow
  return {p:q.p(X,y,Z),uv:[X,Z]}
 }
 const tri=(a,b,c,col)=>q.b.tri(a.p,b.p,c.p,col,M.HEARTWOOD,null,[...a.uv,...b.uv,...c.uv])
 function band(points,k){
  for(let i=0;i<points.length;i++){
   const t=points[i],u=points[(i+1)%points.length]
   const face=t[1]===slice&&u[1]===slice
   const c=tint(face?sawn:side,.963+.041*cos(8*t[0]+5*t[1]))
   const a=sample(u,k-1),b=sample(t,k-1),d=sample(u,k),e=sample(t,k)
   tri(a,b,e,c)
   tri(a,e,d,c)
  }
 }
 function end(points,k,z){
  const p=sample([.013,z],k)
  for(let i=0;i<points.length;i++)
   tri(p,sample(points[(i+1)%points.length],k),sample(points[i],k),pale)
 }
 band(trunk,1)
 for(let k=2;k<=4;k++)band(back,k)
 end(seat,1,.104)
 end(back,4,-.253)
}
function position(b,s){return ash(b).sub(...s)}
export function seatBlocks(g){
 seats.forEach((s,i)=>{
  const q=position(null,s),single=i===2
  g.rect(q,0,single?-.028:-.045,single?1.173:1.81,single?.751:.472,.033)
  seatRow(g,q,'Mayfield Park',single?1:2,.84,.464)
 })
}
export function addSeats(insert){
 seats.forEach((s,i)=>{
  const q=position(null,s)
  insert(q.x,q.z,(b,data,l)=>(i===2?carved:bench)(position(b,s),l),null,1.355)
 })
}
