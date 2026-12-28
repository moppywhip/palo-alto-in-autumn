// 428–432 University. Frontage lengths follow the parcel and the lidar
// break at the west gable of the Varsity row. Frame x goes west, depth
// into the shop goes south. The two street addresses share the same roof.
import {Frame} from './mesh.js'
import {pi} from './palette.js'
import {swingPair} from './doors.js'

export const west=388.937,east=405.458,front=11.43,split=393.056
export const rear=36.054,wing=396.302,end=43.397,shoulder=390.338
export const width=east-split
const x=(east+split)*.5,y=.162,half=width*.5-.187
export const showroom={
 name:'Indoorra',x,z:front,a:pi,y,half:half+.063,depth:16.437,ceiling:3.958,lights:[]
}
export const indoorraRoom={
 name:showroom.name,grid:[x-6.5,front-1.61,105,147,52,1],
 contains:(X,Z)=>Math.abs(X-x)<half+.023&&Z>front+.293&&Z<front+showroom.depth
}
export const at432=b=>new Frame(b,x,front,pi,y)
export const entry432=f=>f.sub(0,-.328)
export const doorW=1.962,doorH=2.498
export const shaker=f=>f.sub(0,-6.941)
export const modern=f=>f.sub(5.991,-12.201,pi/2)
export const wardrobe=f=>f.sub(-5.99,-12.206,-pi/2)
export const island=f=>f.sub(.009,-3.681)
export const bar=f=>f.sub(2.876,-12.315,pi/2)
export const review=f=>f.sub(-2.566,-12.322,pi/2)
export const plant=f=>f.sub(-4.776,-1.246,.278)
export const cart=f=>f.sub(4.905,-1.954,-.382)
export const wIsland=5.173,dIsland=1.335,wBar=3.713,dBar=1.077
export function showroomSeats(b,seat){
 const f=at432(b)
 const a=island(f),r=review(f),c=bar(f)
 for(let [i,x]of [.104,.935,1.782].entries()){
  seat(a.sub(x,.963,pi+[.002,.043,-.117][i]),i===1?29:0,'stool')
 }
 for(let i of [-1,1]){
  seat(c.sub(i*.566,.809,pi+i*.08),0,'bar')
  for(let s of [-1,1]){
   const k=i<0?(s>0?21:25):0
   seat(r.sub(i*.594,s*.761,(s>0?pi:0)+(k?0:s*.146)),k,'chair')
  }
 }
}
export function showroomGuests(at){
 showroomSeats(null,(q,k,type)=>{
  if(k)at(type==='stool'?q.sub(0,0,0,.266):q,0,0,pi/2,type==='stool'?5:0,k,1)
 })
 const f=at432()
 at(f,-.988,-5.317,-1.618,4,30,.999)
 at(f,4.297,-11.683,-.278,3,28,.994)
}

export function survey428(data){
 const r=data.b.find(b=>b[0]===59697)
 if(!r)return
 r[2]=16.773
 r[4]=[west,end,wing,end,wing,rear,east,rear,east,front,west,front]
 r[5]=4
 r[7]=[4]
 // A continuous party wall, including the measured Mr. Sun gable.
 const wingRow=data.b.find(b=>b[0]===1015)
 if(wingRow){
  wingRow[2]=8.392
  wingRow[4]=[431.091,11.727,east,11.727,east,36.033,431.091,36.033]
 }
}
export function indoorraWalls(g){
 const f=at432()
 const rect=(q,x,d,w,h,r=.024)=>g.rect(q,x,-d,w,h,r)
 // Plaque pillars frame a shallow, open recess before the 428 doors.
 g.poly([west+.001,front,west+.876,front,west+.876,front+.931,split-.873,front+.931,split-.873,front,
  split+.208,front,split+.208,front+16.395,east,front+16.395,east,rear,wing,rear,wing,end,west,end],.064)
 for(let s of [-1,1]){
  rect(f,s*(width*.25+doorW*.25),.181,(width-doorW)/2,.409)
  rect(f,s*(width*.5-.093),8.288,.252,16.398)
 }
 swingPair(entry432(f),0,g,doorW,doorH,0,0)
 rect(shaker(f),0,-.279,7.098,.969)
 rect(shaker(f),0,.294,7.162,.518)
 rect(island(f),0,0,wIsland,dIsland)
 rect(modern(f),0,-.328,6.394,.708)
 rect(wardrobe(f),0,-.366,6.819,.795)
 rect(bar(f),0,0,wBar,dBar)
 rect(review(f),0,0,2.945,1.118)
 rect(cart(f),0,0,1.334,.718)
 g.post(plant(f),0,0,.421)
 rect(f,-5.612,4.8,.797,3.219)
 rect(f,5.641,5.264,.791,3.396)
 rect(f,-.19,15.996,7.69,.888)
 showroomSeats(null,(q,k,t)=>g.post(q,0,0,t==='chair'?.322:.239))
 showroomGuests((q,x,z,a,p)=>{if(p===4||p===3)g.post(q,x,z,.237)})
}
function lamp(q,x,h,z,r,k,color=0xffebce){
 showroom.lights.push([...q.p(x,h,z),r,k,color])
}
{
 const f=at432()
 for(let s of [-1,1]){
  lamp(f,s*3.639,2.732,-1.171,3.257,.414,0xfff2df)
  lamp(f,s*4.832,2.418,-5.015,2.914,.429)
  lamp(f,s*2.767,2.431,-5.531,2.654,.459)
  lamp(f,s*4.323,2.684,-7.976,3.015,.395)
  lamp(f,s*1.322,2.184,-7.929,2.305,.542)
  lamp(f,s*3.017,2.521,-15.476,2.989,.451)
  for(let d of [9.619,12.229,14.269]){
   lamp(f,s*4.88,1.937,-d,2.662,.481,s<0?0xffd9ac:0xffdeba)
  }
  for(let t of [review(f),bar(f)])lamp(t,s*1.032,2.274,.011,2.858,.463)
 }
 for(let x of [-1.857,.111,1.879])lamp(island(f),x,2.321,.115,2.918,.49)
 for(let x of [-1.031,.875])lamp(shaker(f),x,1.492,1.007,1.955,.421)
 lamp(modern(f),0,1.516,.94,2.051,.388,0xffce98)
 lamp(f,0,3.088,-11.608,4.041,.373,0xfff2e9)
 lamp(f,-.289,2.031,-15.343,2.583,.386)
}
