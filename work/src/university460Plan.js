// Two retail bays east of the Varsity. Unlike the white 460 door, the
// gray 464 door sits back between a pair of angled show windows.
import {Frame} from './mesh.js'
import {pi} from './palette.js'
import {swing} from './doors.js'
import {east as start} from './varsityPlan.js'

export const front460=11.759,rear460=30.664
export const west460=start,east460=462.966,end464=450.283
const split=445.581
const base=.162,front=front460
function premise(name,x,X,depth,ceiling,dx,dw,dh,inset,glass){
 const w=X-x,u=w/2-.174
 return {name,x:(x+X)/2,a:pi,z:front,y:base,w,u,depth,ceiling,dx,dw,dh,inset,glass,
  half:u+.084,lights:[]}
}
export const eyes=premise('Site for Sore Eyes',start,split,13.457,3.195,-.042,1.067,2.262,.208,1.871)
export const moon=premise('Beautiful Moon Salon',split,end464,15.142,3.016,.019,1.052,2.153,1.539,1.899)
export const westPair=[eyes,moon]
export const pairedRooms=westPair.map(t=>({
 name:t.name,grid:[t.x-2.762,t.z-1.812,46,139,Math.round(8*(2.762-t.dx)),2],
 contains:(x,z)=>Math.abs(t.x-x)<t.u+.036&&z>t.z+t.inset-.009&&z<t.z+t.depth
}))
export const atPair=(b,t)=>new Frame(b,t.x,t.z,t.a,t.y)
export const shopDoor=(b,t)=>atPair(b,t).sub(t.dx,-t.inset)
export const moonBoard=f=>f.sub(-1.816,.464,.335,-.028)
export const planters460=[-1.225,1.223]
export const island460={x:0,w:.867,from:3.149,to:8.377,top:.821}
export const mirrors460=[2.756,8.431]
export const rearDesk=f=>f.sub(-.679,-10.579)
export const stations=f=>f.sub(1.505,-2.729)
export const cutting464=[1.787,3.529,5.582]
export const footSpa=[9.112,10.649,12.172]
export const atPolish=(f,d)=>f.sub(1.466,-d)
export const bench464=[5.205,7.458,10.154]
export const laneCarts=[
 [454.549,31.318,.039,0x364d5f],[461.887,31.151,-.091,0x454641],[462.646,31.243,.047,0x2f5343]
]

export function survey460(data){
 const r=data.b.find(t=>t[0]===1016)
 if(r){
  r[2]=8.229
  r[4]=[east460,front,start,front,start,rear460,east460,rear460]
 }
}
export function seatsPair(b,seat){
 const f=atPair(b,eyes)
 for(let i=0;i<3;i++){
  const d=4.117+i*1.579
  for(let s of [-1,1]){
   const k=(s===1?[20,0,31]:[32,0,29])[i]
   seat(f.sub(s*(k?.713:.638),-d,s*pi/2+(k?0:.116*s)),k,'optical')
  }
 }
 seat(rearDesk(f).sub(.634,-.619),28,'office')
 const m=atPair(b,moon)
 for(let [i,d]of cutting464.entries()){
  seat(m.sub(-1.469,-d,-pi/2+.114*(i-1)),[0,21,0][i],i===0?'hood':'cut')
 }
 for(let [i,d]of footSpa.entries()){
  seat(m.sub(-1.574,-d,-pi/2),[31,0,25][i],'spa')
 }
 for(let [i,d]of bench464.entries()){
  const q=atPolish(m,d)
  for(let s of [-1,1]){
   const k=(s<0?[28,0,23]:[27,0,30])[i]
   seat(q.sub(0,s*(k?.606:.504),s>0?pi:0),k,'manicure')
  }
 }
}
export function guestsPair(at){
 seatsPair(null,(q,k,t)=>{
  if(k)at(q,0,0,pi/2,0,k,t==='manicure'?.96:.99)
 })
 const f=atPair(null,eyes),m=atPair(null,moon)
 at(f,-1.326,-1.864,3.076,4,25,.986)
 at(f,1.424,-12.682,-.282,3,26,1)
 at(m,-.842,-3.363,-2.828,2,26,.995)
 at(m,1.486,-3.45,1.307,3,32,1)
 at(m,1.146,-12.199,-.168,3,24,1)
}
function mainWalls(g){
 for(let t of westPair){
  const q=atPair(null,t)
  const x=t.w/2,h=t.dw/2,r=rear460-t.z,d=t.inset
  const span=(x,D,X,B,p=.019)=>g.rect(q,(X+x)/2,-(D+B)/2,X-x,B-D,p)
  span(-x,0,-t.u,r)
  span(t.u,0,x,r)
  span(-x,t.depth-.056,x,r)
  if(t===eyes){
   span(-x,0,t.dx-h,d+.233)
   span(t.dx+h,0,x,d+.233)
  }else{
   for(let s of [-1,1]){
    const points=[[s*x,0],[s*.921,0],[s*.921,.139],[s*h+t.dx,d],[s*x,d]]
    g.poly(points.flatMap(([u,z])=>[t.x-u,t.z+z]),.041)
   }
  }
  swing(shopDoor(null,t),0,g,t.dw,t.dh,0,0,1)
 }
}
function displays(g){
 const f=atPair(null,eyes)
 const rect=(x,d,w,h,p=.019)=>g.rect(f,x,-d,w,h,p)
 const {x,w,from,to}=island460
 rect(x,(from+to)/2,w+.016,to-from)
 for(let s of [-1,1])rect(s*(eyes.u-.196),5.642,.397,10.272)
 for(let x of planters460)rect(x,-.161,1.142,.574,.054)
 g.rect(rearDesk(f),0,0,2.883,.592,.014)
 // The short return behind the dispensing counter is staff space.
 rect(-.691,12.171,2.906,2.583)
 rect(1.989,11.758,.399,3.333)
 const m=atPair(null,moon)
 const side=(x,d,w,h,p=.023)=>g.rect(m,x,-d,w,h,p)
 g.rect(moonBoard(m),0,0,.586,.583,.051)
 g.rect(stations(m),0,0,1.159,.663,.019)
 for(let s of [-1,1]){
  side(s*(moon.u-.076),5.387,.158,8.509)
  side(s*(moon.u-.083),11.227,.169,3.656)
 }
 side(1.512,1.313,1.127,1.636)
 side(-1.884,4.529,.609,.762)
 for(let d of bench464)g.rect(atPolish(m,d),0,0,.914,.522,.021)
 for(let d of footSpa)side(-1.167,d,1.854,.928)
 side(-1.742,7.233,.79,1.771)
 side(1.946,12.332,.428,2.358)
 side(-1.487,14.161,1.316,1.942)
 side(1.527,14.147,1.336,1.978)
}
export function wallsPair(g){
 mainWalls(g)
 displays(g)
 seatsPair(null,(p,k,t)=>{
  const size=t==='manicure'?.491:t==='optical'?.511:t==='office'?.613:.729
  g.rect(p,0,-.033,size,size+.021,.032)
 })
 guestsPair((p,x,z,a,mode)=>{if(mode)g.rect(p,x,z,.448,.417,.03)})
 for(let [x,z,a]of laneCarts)g.rect(new Frame(null,x,z,a),0,.029,.674,.821,.031)
 const other=new Frame(null,end464,front)
 g.rect(other,(east460-end464)/2,(rear460-front)/2,east460-end464,rear460-front,.052)
}

function light(t,x,d,y,r,k,c=0xffeed4){
 t.lights.push([t.x-x,y+t.y,t.z+d,r,k,c])
}
export const ring460=[-1.239,-.642,-.045,.552,1.149]
for(let [i,x]of ring460.entries())light(eyes,x,1.705,i%2?2.631:2.452,2.588,.326,0xffedcb)
for(let d of [3.372,5.526,7.693,9.823,11.743]){
 for(let x of [-1.447,1.462])light(eyes,x,d,2.165,2.411,.438,0xfff5df)
 light(eyes,0,d,2.119,2.747,.344,0xfff5ea)
}
for(let d of [2.005,4.208,6.371,8.529,10.726,12.992]){
 for(let x of [-1.207,1.196])light(moon,x,d,2.414,2.536,.474,0xffe6c3)
}
for(let d of bench464)light(moon,1.615,d,1.292,1.666,.316,0xfff1db)
for(let d of footSpa)light(moon,-1.745,d,1.809,1.897,.331,0xffe3bd)
