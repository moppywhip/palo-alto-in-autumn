// The last three shop fronts on the east wing stand back from University.
// Separate the intervening office stair from both shop circulation plans.
import {pi} from './palette.js'
import {swing} from './doors.js'
import {atPair,shopDoor,front460,rear460,end464,east460} from './university460Plan.js'

export const end472=458.579
const base=.162
function shop(number,name,x,X,glass,dx,hinge,inset,dw,dh,depth,ceiling){
 const w=X-x,u=w*.5-.139
 return {number,name,x:(x+X)/2,z:front460,y:base,a:pi,dx,hinge,inset,dw,dh,glass,depth,
  w,u,half:u+.041,ceiling,lights:[]}
}
const west=453.777,east=455.013
export const tailor=shop(468,'Elite Cleaners & Tailors',end464,west,1.504,.939,1,1.197,1.036,2.184,13.077,2.924)
export const gv=shop(472,'G.V.',east,end472,1.578,.016,-1,1.542,1.049,2.175,14.375,2.864)
export const phone=shop(476,'CaliPhonia',end472,east460,1.789,.168,1,1.422,1.081,2.162,10.563,3.048)
export const stairs470={x:(east+west)/2,z:front460,a:pi,y:base,w:east-west,d:1.143}
export const finalShops=[tailor,gv,phone]
export const shopRooms=finalShops.map(t=>({
 name:t.name,grid:[t.x-2.559,t.z-1.821,42,134,Math.round(8*(2.559-t.dx)),2],
 contains:(x,z)=>Math.abs(t.x-x)<t.u+.024&&z>t.z+t.inset-.007&&z<t.z+t.depth
}))
export const windows468=(t,s)=>{
 // Exterior edge, corner, door jamb and returned pane in the same coordinates.
 const inner=t.dx+s*t.dw*.5,x=s*t.glass
 if(t===tailor&&s>0)return {inner,x,wall:true}
 const corner=t.dx+s*(t===tailor?.896:t===gv?.833:.871)
 const d=t===gv?.188:.167,start=t.inset-d,a=Math.atan2(s*start,s*(corner-inner))
 const faceWidth=Math.abs(x-corner),length=Math.hypot(corner-inner,start)
 return {inner,x,corner,d,a,faceWidth,length}
}
export const seat468=f=>f.sub(-1.287,-2.373,-pi/2+.068)
export const seat476=(f,i)=>f.sub(-1.693,-3.877-.714*i,-pi/2)
export const adjustBench=f=>f.sub(-.693,-6.902,-pi/2)
export const consult476=f=>f.sub(.947,-8.293)
export const salonRack=f=>f.sub(.019,-5.811)
export const checkout472=f=>f.sub(.963,-10.136)
export const rail472=[3.504,5.652,7.799,9.946,12.093]
export function shopSeats(b,seat){
 const t=atPair(b,tailor),p=atPair(b,phone)
 seat(seat468(t),0,'wood')
 seat(adjustBench(t).sub(0,-.571),27,'sewing')
 for(let i=0;i<=2;i++)seat(seat476(p,i),i===2?20:0,'waiting')
 seat(consult476(p).sub(-.162,-.634,-.163),30,'diagnosis')
}
export function guestsShops(at){
 shopSeats(null,(q,k)=>{if(k)at(q,0,0,pi/2,0,k,1)})
 const t=atPair(null,tailor),v=atPair(null,gv),p=atPair(null,phone)
 at(t,-.177,-5.942,1.436,2,25,.975)
 at(t,-.134,-4.228,-1.532,2,29,1)
 at(v,-.756,-3.529,2.98,4,21,.973)
 at(v,.806,-8.145,-.311,4,24,1)
 at(v,.932,-10.959,1.996,2,32,.972)
 at(p,.561,-6.944,-1.106,3,25,1)
 at(p,1.082,-2.841,.173,4,23,.985)
}
function outline(g,t){
 const f=atPair(null,t),u=t.w*.5,b=rear460-t.z
 for(let s of [-1,1]){
  const {corner,d,inner,wall}=windows468(t,s)
  const shape=wall?[[s*u,0],[inner,0],[inner,t.inset],[s*u,t.inset]]:
   [[s*u,0],[corner,0],[corner,d],[inner,t.inset],[s*u,t.inset]]
  g.poly(shape.flatMap(([x,v])=>[t.x-x,t.z+v]),.037)
  g.rect(f,s*(u+t.u)*.5,-b*.5,u-t.u,b,.018)
 }
 g.rect(f,0,-(b+t.depth)*.5,t.w+.012,b-t.depth+.051,.018)
 swing(shopDoor(null,t),0,g,t.dw,t.dh,0,0,t.hinge)
}
function counters(g){
 const T=atPair(null,tailor),V=atPair(null,gv),P=atPair(null,phone)
 const rect=(F,x,d,w,b,p=.021)=>g.rect(F,x,-d,w,b,p)
 // Fittings and service rail separate the public floor from pressing and sewing.
 rect(T,-1.323,3.922,.569,2.056)
 rect(T,1.481,3.155,.262,2.791)
 rect(T,.449,5.08,2.397,.654)
 rect(T,0,9.048,tailor.w,8.024)
 rect(V,1.384,5.658,.589,6.502)
 rect(V,-1.366,7.759,.613,10.694)
 rect(V,-1.464,2.092,.373,1.093)
 rect(V,1.447,2.107,.393,1.678)
 rect(salonRack(V),0,0,.59,2.446)
 rect(checkout472(V),0,0,1.293,.655)
 rect(V,1.512,10.146,.306,2.398)
 rect(V,1.422,11.946,.494,1.427)
 rect(V,.192,13.548,3.003,1.875)
 rect(P,1.855,4.672,.439,6.182)
 rect(P,-1.763,2.331,.633,1.835)
 rect(P,-1.841,6.497,.523,1.466)
 rect(P,0,7.828,3.436,.697)
 rect(P,0,9.071,phone.w,2.978)
}
export function wallsShops(g){
 for(let t of finalShops)outline(g,t)
 const {d,w,z}=stairs470,h=rear460-z
 const s=atPair(null,stairs470)
 g.rect(s,0,-(d+h)*.5,w,h-d+.059,.024)
 for(let k of [-1,1])g.rect(s,k*(w/2-.031),-d*.5,.081,d+.078,.023)
 counters(g)
 shopSeats(null,(q,k,kind)=>{
  const w=kind==='waiting'?.619:.54
  g.rect(q,0,-.022,w,.632,.033)
 })
 guestsShops((p,x,z,a,mode)=>{if(mode)g.rect(p,x,z,.459,.427,.026)})
}

export const eliteRows=[2.203,4.197,6.341,8.523,10.603,12.346]
export const phoneRows=[2.063,4.121,6.166,8.245,9.992]
export const gvSpots=[2.143,3.572,5.275,6.966,8.687,10.311,11.863,13.544]
function lamp(t,x,y,d,r,p,c){
 t.lights.push([t.x-x,y+base,t.z+d,r,p,c])
}
for(let d of eliteRows)for(let s of [-1,1])lamp(tailor,s*.852,2.249,d,2.684,.416,0xfff5ed)
for(let d of phoneRows)for(let s of [-1,1])lamp(phone,s*1.055,2.336,d,2.688,.461,0xfffaf4)
for(let [i,d]of gvSpots.entries())for(let s of [-1,1])lamp(gv,s*1.042,2.007,d,2.136,.377+(i%2)*.123,0xffd59c)
lamp(phone,.958,1.343,8.498,1.766,.381,0xe4edf9)
lamp(gv,.076,1.656,5.84,2.366,.317,0xffe6b1)
lamp(tailor,-.66,1.251,6.983,1.591,.452,0xffe1b5)
