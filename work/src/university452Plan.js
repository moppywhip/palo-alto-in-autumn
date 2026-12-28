// Taiwan lunch boxes at the west corner of the Varsity passage.
// Frontage ends where the square corner tower begins, not at the edge
// of the original general building polygon.
import {Frame} from './mesh.js'
import {pi,sin} from './palette.js'
import {swing} from './doors.js'
import {west} from './varsityPlan.js'

export const line=425.28,face=11.727,base=.162,width452=west-line
export const half452=width452*.5-.176
export const valley={name:'O2 Valley',x:line+width452*.5,z:face,y:base,a:pi,
 half:width452*.5-.083,depth:17.297,ceiling:3.429,lights:[]}
export const valleyAt=b=>new Frame(b,valley.x,face,pi,base)
export const doorX=1.453,doorW=1.143,doorH=2.214,inset=.328
export const door452=q=>q.sub(doorX,-inset)
export const valleyRoom={
 name:valley.name,grid:[valley.x-doorX-1.75,face-1.874,54,157,14,1],
 contains:(x,z)=>Math.abs(valley.x-x)<half452+.087&&z>face+inset-.018&&z<face+valley.depth
}
export const order452=f=>f.sub(-2.411,-2.108,-pi/2)
export const condiments452=f=>f.sub(2.451,-3.044,pi/2)
export const bus452=f=>f.sub(-2.477,-12.216,-pi/2)
export const board452=f=>f.sub(-2.648,.712,.283)
export const outdoor452=[[-1.431,.252,1.793],[.295,.187,.96]]
export const counterD=14.234
export const trayHeight=.765
// Occupied places face each other. Positive entries have chopsticks,
// negative entries are waiting for lunch. The gap is set by the seated
// hand pose to keep a real clamshell between the diner and their tray.
const tables=[
 [-2.051,4.739,[0,-28]],[-1.797,6.819,[21,27,22,0]],
 [-1.882,8.997,[31,28,0,0]],[-2.113,11.07,[0,0]],
 [1.798,5.117,[29,24,23,28]],[2.071,7.327,[0,0]],
 [1.814,9.553,[-26,-23,-20,0]],[1.721,11.706,[27,0,21,0]]
]
export function valleyTables(b,table,seat){
 const f=valleyAt(b)
 for(let [i,[x,d,party]]of tables.entries()){
  const u=f.sub(x,-d),n=party.length/2
  table?.(u,n*.696+.034,i,party)
  for(let j=0;j<n;j++)for(let [v,s]of [-1,1].entries()){
   const k=party[2*j+v]
   const p=u.sub((j-.5*(n-1))*.696,s*(k?.664:.581),(s>0?pi:0)+(k?0:sin(i*29+j*4+v)*.123))
   seat?.(p,k,i*4+j*2+v)
  }
 }
}
export function valleyGuests(at){
 valleyTables(null,null,(p,k)=>{
  if(k)at(p,0,0,pi/2,k>0?1:0,k>0?52+(k-20)%12:-k,k>0?1:.982)
 })
 const f=valleyAt()
 for(let [x,d,a,p,k]of [
  [-1.648,1.598,3.115,4,34],[-1.613,2.628,-3.012,3,26],
  [.298,2.309,-2.327,2,25],[-.301,2.989,.668,3,35],
  [-1.121,13.689,-1.349,3,24],[.944,13.633,-1.405,4,30],
  [-1.484,15.261,1.129,2,46],[-.388,15.784,2.386,4,45],
  [1.182,15.267,1.799,3,44]
 ])at(f,x,-d,a,p,k,k===45?.96:1)
}
export function valleyWalls(g){
 const f=valleyAt(),A=width452*.5,L=half452
 const rect=(q,x,d,w,h,r=.018)=>g.rect(q,x,-d,w,h,r)
 const span=(x,d,X,D)=>rect(f,(X+x)*.5,(D+d)*.5,X-x,D-d)
 const far=36.033-face
 for(let s of [-1,1])rect(f,s*(A+L)*.5,far*.5,A-L,far)
 span(-A,.004,doorX-doorW*.5,.479)
 span(doorX+doorW*.5,.004,A,.458)
 swing(door452(f),0,g,doorW,doorH,0,0,1)
 span(-A,counterD-.031,A,far)
 rect(order452(f),0,0,2.036,.618)
 rect(condiments452(f),0,0,1.733,.613)
 rect(bus452(f),0,0,1.039,.523)
 rect(board452(f),0,0,.56,.536)
 for(let [x,z,w]of outdoor452){
  rect(f,x,-z,w,.644)
  for(let s of [-1,1])rect(f,x+s*(w*.5-.282),-z-.284,.348,.388)
 }
 valleyTables(null,(p,w)=>rect(p,0,0,w,.813),p=>rect(p,0,0,.513,.554))
 valleyGuests((q,x,z,a,p)=>{
  if(p>1)rect(q,x,-z,.436,.415,.021)
 })
}
const shine=(x,y,d,range,power,color)=>valley.lights.push([valley.x-x,y+base,face+d,range,power,color])
export const down452=[]
for(let d of [1.691,3.446,5.317,7.416,9.602,11.742,13.615,15.963]){
 for(let s of [-1,1]){
  let x=s*1.396
  down452.push([x,d])
  shine(x,3.023,d,3.471,.323,d>13?0xfff1d8:0xffdaaa)
 }
}
for(let [x,d]of tables)shine(x,2.298,d,2.025,.266,0xffcb91)
for(let x of [-1.916,-.672,.614,1.796])shine(x,2.244,14.37,2.239,.416,0xffe5ba)
shine(-2.213,1.76,2.014,1.781,.344,0xf3fcff)
shine(2.064,1.875,3.013,1.925,.267,0xffc480)
