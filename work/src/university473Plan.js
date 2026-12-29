// ROOH, 473 University. Positive depth is into the building. The front
// follows the 10.83 m survey segment, extended to the shared party walls.
import {Frame} from './mesh.js'
import {pi,TAU,cos,sin} from './palette.js'
import {swingPair} from './doors.js'
import {supper} from './pose.js'

const a=Math.atan2(.12,10.83),u=cos(a),v=sin(a)
export const roohPlan={
 name:'ROOH',x:459.23+4.87*u,z:-11.71+4.87*v,a,y:.162,half:5.723,depth:25.193,ceiling:4.688,lights:[]
}
const {x,z,y,depth,lights}=roohPlan
export const at473=b=>new Frame(b,x,z,a,y)
export const doorW=2.113,doorH=2.282,recess=.385
export const door473=b=>at473(b).sub(0,-recess)
export const entrance473=at473(null).sub(0,1.756)
export const roohRoom={
 name:roohPlan.name,grid:[x-6.25,z-25.625,104,223,50,218],
 contains:(X,Z)=>{
  const d=(X-x)*v-(Z-z)*u
  return d>recess-.011&&d<depth&&Math.abs((X-x)*u+(Z-z)*v)<5.581
 }
}
export const clear=5.488,bay=5.625,rear=22.92,center=.306
export const mangoX=2.092,mangoD=2.821,frontSeat=4.536,alcoveMiddle=3.048
export const barRear=13.616,barStart=6.072,barCenter=(barStart+barRear)*.5
export const boothDepth=[6.961,8.832,10.71,12.587,14.464]
export const columnXs=[-5.336,center,5.34]
export const muralX=-.259,muralW=3.58,muralDepth=15.975
export const emeraldDivider=.136
export const galleryX=4.493,islandX=1.31,brandyX=-.698
const p=pi/2
export const gap473=.652,top473=.771
// The number of place settings does not change when the room empties.
// Positive values are diners, negative values are seated and chatting.
const gallery=[
 [22,-21,0,27],[0,0,0,0],[-28,29,-35,0],[0,0,0,0],[33,26,0,-25]
]
const island=[
 [-31,27,29,0],[-25,0,32,26],[0,0,0,0],[24,-20,0,0],[-29,0,28,33]
]
const brandy=[[24,21,0,0],[0,0],[0,-22,25,27],[-31,0,0,35]]
export function tables473(b,table,seat){
 const f=at473(b)
 let key=0
 // Local +z is the side facing the street. A quarter turn puts it to
 // the west. The same transforms drive furniture, plates and people.
 function group(x,d,party,kind,bench=0,yaw=p){
  const q=f.sub(x,-d,yaw),n=party.length/2,k=key++
  const span=kind==='communal'?.709:kind==='emerald'?.673:.687
  table?.(q,n*span+.042,kind,k,party)
  for(let i=0;i<n;i++)for(let s of [-1,1]){
   const j=i*2+(s>0?1:0),person=party[j]||0
   const fixed=s===bench
   const v=q.sub((i-(n-1)*.5)*span,s*(gap473+(person||fixed?0:.037*cos(k*1.315+i))),
    (s>0?pi:0)+(person||fixed?0:.088*sin(k*2.616+i)))
   seat?.(v,person,fixed?'bench':kind,k*20+j)
  }
 }
 group(-frontSeat,2.916,[0,0,-25,0],'alcove',1)
 group(frontSeat,2.916,[0,0,-28,-30],'alcove',-1)
 for(let i=0;i<5;i++){
  group(galleryX,boothDepth[i],gallery[i],'gallery',-1)
  group(islandX,boothDepth[i],island[i],'island',1)
 }
 for(let i=0;i<4;i++)group(brandyX,[6.993,8.792,10.546,12.407][i],brandy[i],'brandy',-1)
 group(-4.48,14.699,[0,-26,0,0],'ruby',1)
 group(2.64,19.294,[0,0,-34,-30,0,21,26,0,0,0,0,0],'communal')
 group(-2.548,19.888,[-21,33,34,0,-23,-29,0,0,30,-35,0,0],'emerald')
}
// Ten bar seats, two high tables built around mango trunks.
export function stools473(b,place){
 const f=at473(b)
 for(let i=0;i<10;i++)place(f.sub(-3.128,-(barStart+.627+i*.698),p,.278),
  [-28,0,-20,0,0,-23,0,-32,0,0][i],'bar',i)
 for(let s of [-1,1]){
  let q=f.sub(s*mangoX,-mangoD)
  for(let i=0;i<5;i++){
   const a=i*TAU/5+.405*s
   place(q.sub(1.143*sin(a),-1.143*cos(a),a,.276),
    (s<0?[-32,-26,0,0,0]:[0,0,0,0,-33])[i],'mango',i)
  }
 }
}
export function roohGuests(at){
 tables473(null,null,(q,k)=>{
  if(k)at(q,0,0,p,k>0?supper:0,Math.abs(k),1)
 })
 stools473(null,(q,k)=>{if(k)at(q,0,0,p,5,-k,.995)})
 const f=at473(null)
 for(let args of [
  [-4.543,-8.811,.21,4,46],[-4.56,-11.77,-.135,2,44],
  [1.907,-23.683,-1.339,4,45],[.613,-23.832,1.52,3,47],
  [3.861,-23.976,1.656,2,49]
 ])at(f,...args,.99)
}
export function diningWalls(g){
 const q=at473(null)
 const rect=(x,d,w,h,r=.023)=>g.rect(q,x,-d,w,h,r)
 const solid=(x,d,X,D)=>rect((x+X)/2,(d+D)/2,X-x,D-d)
 const door=door473()
 for(let s of [-1,1]){
  rect(s*(clear+.228),rear*.5,.46,rear)
  rect(s*(clear+doorW/2)*.5,.138,clear-doorW/2,.661)
  rect(s*1.649,.04,.394,.976)
  rect(s*5.737,-.016,.504,.646)
  rect(s*(clear-.298),alcoveMiddle,.597,4.257)
  g.post(q,s*mangoX,-mangoD,.897)
 }
 swingPair(door,0,g,doorW,doorH,0)
 for(let x of columnXs)rect(x,bay,.479,.49)
 solid(clear-.578,bay,clear,15.469)
 solid(center-.608,5.884,center+.608,15.393)
 solid(-clear,barStart-.203,-3.481,barRear+.166)
 solid(-clear,13.848,-4.883,16.469)
 rect(muralX,muralDepth,muralW,.261)
 rect(emeraldDivider,20.376,.153,4.997)
 rect(-3.292,17.584,4.473,.176)
 rect(5.129,17.616,.717,.236)
 rect(5.282,20.303,.414,5.157)
 solid(-5.576,rear-.051,5.579,30.231)
 tables473(null,(t,w)=>g.rect(t,0,0,w,.801,.025),(t,k,kind)=>{
  if(kind!=='bench')g.rect(t,0,-.022,.51,.554,.022)
 })
 stools473(null,t=>g.post(t,0,0,.299))
}
// Positions are in local metres and are shared by the visible fixtures
// and the tiled Metal light list, including the spots washing the portrait.
export const glassDrops=[
 [-2.529,3.768,3.316],[2.928,3.768,3.316],[-2.231,9.92,3.322],
 [2.961,7.975,3.161],[2.961,13.385,3.161],[2.934,19.112,3.103],[-2.57,20.145,3.022]
]
export const spots=[]
function lamp(x,h,d,r,k,c=0xffe2b8){lights.push([...at473().p(x,h,-d),r,k,c])}
for(let [x,d,h] of glassDrops)lamp(x,h,d,4.712,.995,0xffc699)
for(let x of columnXs)for(let s of [-1,1])lamp(x,2.131,bay+.339*s,2.231,.304,0xffd8a6)
for(let s of [-1,1])lamp(s*3.913,2.473,2.383,2.93,.415)
for(let [i,d]of boothDepth.entries()){
 for(let x of [galleryX,islandX]){
  spots.push([x,d])
  lamp(x,2.683,d,2.861,.533,i%2?0xffdaab:0xffe9c1)
 }
 lamp(-.801,2.611,d,2.784,.363)
 if(i<4){
  lamp(-4.864,1.584,d,2.287,.486,0xd8ecff)
  lamp(-3.928,2.939,d,2.973,.413)
 }
}
for(let x of [-1.252,.583])lamp(x,3.36,14.85,2.441,.487)
for(let x of [-3.851,-1.317,1.629,4.116])for(let d of [17.041,20.015,21.781])lamp(x,2.495,d,3.427,.411)
for(let x of [-1.772,.173,2.214,4.226])lamp(x,2.31,23.712,2.914,.522,x<0?0xff9743:0xffedde)
