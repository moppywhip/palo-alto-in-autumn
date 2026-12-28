// The two narrow rooms beneath the six pointed upper lights at 444–448.
// Their doors are at opposite ends of the common frontage. Map positions,
// swinging hardware, lighting and passage widths share these measurements.
import {Frame} from './mesh.js'
import {pi,sin} from './palette.js'
import {swing} from './doors.js'

const face=11.727,base=.162
export const width=(425.28-416.83)*.5
export const inner=width*.5-.161
const pair={a:pi,z:face,y:base,half:width*.5-.084}
export const simmer={...pair,x:416.83+width*.5,name:'Simmer & Steamer',ceiling:3.436,depth:15.283,
  dx:1.164,dw:1.091,dh:2.373,hinge:1,inset:.197,lights:[]}
export const momo={...pair,x:425.28-width*.5,name:'Urban Momo',ceiling:3.376,depth:16.852,
  dx:-1.21,dw:1.118,dh:2.362,hinge:-1,inset:.338,lights:[]}
export const twoRestaurants=[simmer,momo]
export const atRestaurant=(b,t)=>new Frame(b,t.x,t.z,t.a,t.y)
export const entryRestaurant=(b,t)=>atRestaurant(b,t).sub(t.dx,-t.inset)
export const restaurantRooms=twoRestaurants.map(t=>({
 name:t.name,grid:[t.x-2.676,t.z-1.714,44,152,Math.round(8*(2.676-t.dx)),1],
 contains:(x,z)=>Math.abs(x-t.x)<inner+.079&&z>t.z+t.inset-.011&&z<t.z+t.depth
}))
export const serving444=[-inner,1.677,.062,7.352]
export const stairs444=[-inner,4.326,-.745,8.856]
export const ice444=f=>f.sub(1.704,-6.559,pi/2)
export const drinks444=f=>f.sub(1.722,-3.498,pi/2)
export const bar448=[-inner,6.874,-.226,14.748]
export const trays448=[-inner,14.555,inner,16.852]
export const check448=f=>f.sub(-1.335,-2.598,-pi/2)
export const topH=.766

// A positive seat index includes a meal. At 444 people use chopsticks.
// At 448 use the plated dining pose and small metal cutlery.
const lunch=[
 [-1.246,10.311,[21,30]],[1.199,9.192,[0,-24]],
 [-1.119,12.924,[23,20,28,0]],[1.248,11.422,[0,0]],
 [1.263,13.735,[29,25]]
]
const dinner=[
 [.961,1.433,[21,31,27,23]],[-1.275,4.997,[-30,-25]],
 [1.278,3.727,[23,31]],[1.192,6.085,[0,0]],
 [1.247,8.298,[31,29]],[1.258,10.571,[-22,0]],
 [1.254,12.766,[27,23]]
]
export function tables444(b,t,table,seat){
 const f=atRestaurant(b,t)
 const meals=t===simmer?lunch:dinner
 for(let [i,[x,d,party]]of meals.entries()){
  const q=f.sub(x,-d),n=party.length*.5
  table?.(q,n*.728+.04,i,party)
  for(let j=0;j<n;j++)for(let [v,s]of [-1,1].entries()){
   const k=party[2*j+v],angle=(s>0?pi:0)+(k?0:sin(13*i+j+v)*.158)
   const p=q.sub((j-(n-1)*.5)*.729,s*(k?.653:.549),angle)
   seat?.(p,k,i*4+j*2+v)
  }
 }
}
export function guests444(at){
 for(let t of twoRestaurants)tables444(null,t,null,(p,k)=>{
  if(!k)return
  if(k<0)at(p,0,0,pi/2,0,-k,.989)
  else if(t===simmer)at(p,0,0,pi/2,1,52+(k-20)%12,1)
  else at(p,0,0,pi/2,15,k,1)
 })
 const a=atRestaurant(null,simmer)
 // One worker at the assembly line, one visitor using the kiosk and a
 // pair waiting at the end of the counter before the seating starts.
 for(let [x,d,yaw,p,k]of [
  [-1.109,3.752,.251,4,46],[.479,2.361,-3.061,4,24],
  [.394,6.22,2.79,2,22],[.38,5.058,-3.054,3,34]
 ])at(a,x,-d,yaw,p,k,1)
 const b=atRestaurant(null,momo)
 for(let [x,d,yaw,p,k]of [
  [-1.176,6.243,-1.289,3,32],[-1.242,7.969,.78,2,44],
  [-1.221,11.825,-.94,4,46],[.241,15.375,1.231,3,45]
 ])at(b,x,-d,yaw,p,k,.994)
}
export function walls444(g){
 const far=36.033-face,A=width*.5
 const rect=(f,x,d,w,h,r=.018)=>g.rect(f,x,-d,w,h,r)
 const span=(f,x,d,X,D)=>rect(f,(x+X)*.5,(d+D)*.5,X-x,D-d)
 for(let t of twoRestaurants){
  const f=atRestaurant(null,t),j=t.inset+.137
  for(let s of [-1,1])rect(f,s*(inner+A)*.5,far*.5,A-inner,far)
  span(f,-A,.002,t.dx-t.dw*.5,j)
  span(f,t.dx+t.dw*.5,.002,A,j)
  swing(entryRestaurant(null,t),0,g,t.dw,t.dh,0,0,t.hinge)
  span(f,-A,t.depth-.053,A,far)
  if(t===simmer){
   span(f,...serving444)
   span(f,...stairs444)
   rect(ice444(f),0,0,1.564,.516)
   rect(drinks444(f),0,0,1.622,.478)
  }else{
   span(f,...bar448)
   span(f,...trays448)
   rect(check448(f),0,0,1.073,1.137)
  }
  tables444(null,t,(p,w)=>rect(p,0,0,w,.762),p=>rect(p,0,0,.512,.536))
 }
 guests444((p,x,z,a,m)=>{if(m>1&&m!==15)rect(p,x,-z,.433,.389,.023)})
}
function point(t,x,y,d,range,power,c){
 t.lights.push([t.x-x,t.y+y,t.z+d,range,power,c])
}
export const spots444=[1.229,2.919,4.723,6.428,8.549,10.553,12.669,14.43]
for(let [j,d]of spots444.entries()){
 for(let x of [-1.076,1.125])point(simmer,x,j<4?2.713:2.941,d,3.025,j<4?.38:.326,j<3?0xffdfac:0xffe2bf)
 for(let x of [-1.131,1.12])point(momo,x,2.939,d+.314,3.352,.304,0xffd79a)
}
for(let d of [2.412,3.997,5.924,7.031])point(simmer,-.181,2.11,d,2.073,.332,0xffeed3)
for(let d of [7.328,9.162,11.009,12.794,14.123])point(momo,-.595,2.013,d,2.293,.388,0xffbf78)
for(let t of twoRestaurants)tables444(null,t,(q,w,i)=>{
 point(t,t.x-q.x,2.03,q.z-t.z,2.026,t===simmer?.243:.363,t===simmer?0xffd2a1:0xffbd7c)
})
