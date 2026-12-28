// Two adjacent sweets shops on the western end of the Varsity row.
// Positive local x is toward Waverley and local depth goes into a shop.
import {Frame} from './mesh.js'
import {pi} from './palette.js'
import {swing} from './doors.js'
const shared=411.703
export const street=11.727,base=.162
export const sunW=6.245,somiW=5.127
const common={z:street,y:base,a:pi}
export const sun={...common,name:'Mr. Sun Tea',x:shared-sunW/2,half:sunW/2-.122,depth:17.876,ceiling:5.211,lights:[]}
export const somi={...common,name:'SomiSomi',x:shared+somiW/2,half:somiW/2-.115,depth:13.344,ceiling:3.369,lights:[]}
export const sweetZones=[sun,somi]
export const sunAt=b=>new Frame(b,sun.x,street,pi,base)
export const somiAt=b=>new Frame(b,somi.x,street,pi,base)
export const sunDoorW=1.196,sunDoorH=2.249,sunInset=2.218
export const entryTea=f=>f.sub(0,-sunInset)
export const somiDoorW=1.141,somiDoorH=2.321,somiInset=.213,somiX=1.539
export const entrySomi=f=>f.sub(somiX,-somiInset)
export const sunInside=2.958,somiInside=2.398
// Keep the outdoor walk between the two deep shop windows outside
// the room until the player reaches the inner face of the glass door.
export const sweetRooms=[
 {name:sun.name,grid:[sun.x-3.5,street-1.664,57,158,28,1],
  contains:(x,z)=>Math.abs(x-sun.x)<sunInside+.066&&z>street+sunInset-.006&&z<street+sun.depth},
 {name:somi.name,grid:[somi.x-somiX-1.5,street-1.961,51,125,12,1],
  contains:(x,z)=>Math.abs(x-somi.x)<somiInside+.061&&z>street+somiInset-.006&&z<street+somi.depth}
]
export const windowLeft=.864,windowBack=.618
export const sign440=f=>f.sub(-.713,1.014,.139)
export const teaRegister=f=>f.sub(.472,-6.721)
export const teaBar=[.024,6.321,2.96,15.493]
export const stair=[-2.958,6.813,-1.769,12.374]
export const stairRise=3.431
export const snacks=[-1.801,7.316,-1.313,9.767]
export const teaRear=15.943
export const iceBar=[-somiInside,6.139,.608,11.607]
export const recycle=f=>f.sub(2.085,-9.938,pi/2)
export const iceRear=12.206
export const grillPart=[7.263,11.341]
export const teaSeats=[
 // Position, width, height, occupied chairs front to back.
 [-2.267,3.577,.731,0,[27,35]],[-2.311,5.678,.742,0,[0,24]],
 [1.773,4.135,1.708,.243,[0,21,29,34]],
 [-1.898,14.217,1.677,0,[32,0,26,23]]
]
export const somiBenches=[[-2.106,1.998,2.274,[22,0,35]],[2.126,3.479,2.978,[0,33,26,0]]]
export function teaTables(b,table,seat){
 const f=sunAt(b)
 for(let [i,[x,d,w,h,party]]of teaSeats.entries()){
  const q=f.sub(x,-d),tall=h!==0,N=party.length/2
  table?.(q,w,h,i)
  for(let j=0;j<N;j++)for(let [k,s]of [-1,1].entries()){
   const n=2*j+k
   const v=q.sub((j-(N-1)*.5)*.795,s*(tall?.657:.626),
    (s>0?pi:0)+(party[n]?0:n===0?-.158:.146))
   seat?.(v,party[n],tall?'stool':'chair',i,n,h)
  }
 }
}
export function iceSeats(b,bench,seat){
 const f=somiAt(b)
 for(let [x,d,w,people]of somiBenches){
  const q=f.sub(x,-d,x>0?pi/2:-pi/2)
  bench?.(q,w)
  for(let i=0;i<people.length;i++)seat?.(q.sub(w*((i+.5)/people.length-.5),.033),people[i],'bench',i)
 }
}
export function sweetGuests(at){
 teaTables(null,null,(q,k,type,i,j,h)=>{
  if(k)at(q.sub(0,0,0,h),0,0,pi/2,h?5:0,k,1)
 })
 const f=sunAt()
 at(f,1.114,-7.51,1.858,2,44,.962)
 at(f,1.588,-10.966,-2.745,4,47,.97)
 at(f,1.38,-14.66,2.15,3,45,.981)
 at(f,-.079,-5.942,-.978,4,33,.976)
 at(f,-.287,-11.148,.151,2,31,1)
 at(f,1.139,-12.785,.094,3,28,.964)
 iceSeats(null,null,(q,k)=>{if(k)at(q,0,0,pi/2,0,k,.997)})
 const j=somiAt()
 at(j,-1.269,-7.347,1.24,2,44,.972)
 at(j,-.439,-9.431,.376,4,46,.951)
 at(j,-.804,-5.518,-1.543,4,30,.982)
 at(j,-.183,-5.238,-1.87,3,29,1.013)
 at(j,1.068,-7.146,-2.726,3,34,.953)
}
// The rear wall of a service area is solid to the lot. The neighbouring
// restaurant strip has its own footprint between 416.83 and 425.28.
export function sweetWalls(g){
 const f=sunAt(),q=somiAt(),rear=36.033-street
 const rect=(p,x,d,w,h,r=.019)=>g.rect(p,x,-d,w,h,r)
 const section=(p,x,d,X,D,r=.021)=>rect(p,(x+X)/2,(d+D)/2,X-x,D-d,r)
 for(let s of [-1,1]){
  const u=sunW/2,a=sunDoorW/2
  g.poly([sun.x-s*u,street,sun.x-s*windowLeft,street,sun.x-s*a,street+sunInset,sun.x-s*u,street+sunInset],.031)
  rect(f,s*(sunInside+u)/2,rear/2,u-sunInside,rear)
  const v=somiW/2
  rect(q,s*(somiInside+v)/2,rear/2,v-somiInside,rear)
 }
 swing(entryTea(f),0,g,sunDoorW,sunDoorH,0,0,-1)
 section(f,-sunInside,teaRear,sunInside,rear)
 section(f,...teaBar)
 section(f,...stair)
 section(f,...snacks)
 teaTables(null,(p,w)=>rect(p,0,0,w+.036,.797),(p,k,type)=>{
  rect(p,0,0,.559,.568)
  if(k)rect(p,0,-.184,.449,.092)
 })
 section(q,-somiW/2,.004,somiX-somiDoorW/2,.329)
 section(q,somiX+somiDoorW/2,.004,somiW/2,.356)
 swing(entrySomi(q),0,g,somiDoorW,somiDoorH,0,0,1)
 rect(sign440(q),0,0,.688,.69)
 section(q,...iceBar)
 section(q,-somiInside,iceRear-.144,somiInside,rear)
 rect(recycle(q),0,0,1.525,.555)
 iceSeats(null,(p,w)=>rect(p,0,0,w,.537),p=>rect(p,0,-.107,.491,.498))
 sweetGuests((p,x,z,a,mode)=>{
  if(mode===0||mode===5)return
  rect(p,x,-z,.444,.426,.021)
 })
 section(q,somi.x-425.28,0,-somiW/2,rear,.136)
}
function illuminate(zone,x,h,d,range,power,tone){
 zone.lights.push([zone.x-x,base+h,street+d,range,power,tone])
}
export const cones=[
 [-1.781,3.616,2.425],[0,3.511,2.547],[1.602,4.121,2.478],
 [-1.736,5.793,2.433],[.081,5.517,2.518],[1.631,5.752,2.494]
]
for(let i=0;i<4;i++)for(let x of [-1.215,-.024,1.307])cones.push([x,7.819+i*2.316,3.411+.217*(i%2)])
for(let [x,d,h]of cones)illuminate(sun,x,h-.109,d,h+.082,.462,h>3?0xffd69c:0xffc489)
for(let d of [7.762,10.074,12.423,14.462])illuminate(sun,.526,2.389,d,2.591,.334,0xffcd97)
for(let x of [-1.616,1.634])illuminate(sun,x,1.961,2.462,2.27,.325,0xffbc69)
export const canopyLights=[1.402,3.172,5.225,7.17,9.296,11.218]
for(let d of canopyLights)for(let x of [-1.594,1.432])illuminate(somi,x,2.636,d,3.272,.493,0xffebc8)
for(let d of [7.619,9.024,10.674])illuminate(somi,.133,1.827,d,2.294,.481,0xffedcd)
