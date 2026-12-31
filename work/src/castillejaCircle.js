// The Circle reads as a single unlabeled green all the way across.
// Set the radius from the intensity break at the edge of the turf.
import {Frame,inside} from './mesh.js'
import {M,pi,TAU,cos,sin,rng,hypot} from './palette.js'
import {arc,curb} from './macArthurPaving.js'
import {bush,tuft,greens} from './garden.js'
import {cx,cz,paving,cutouts,campusBench} from './castillejaCourts.js'
import {both,stone} from './castillejaTrim.js'

const circle=26.139,border=.251,gutter=26.473,tarmac=30.497
const green=.187,asphalt=.176,stucco=0xc0b29c,sand=0xd1c1a1
const promenade=[
 15.266,1187.309,43.533,1187.309,43.533,1159.838,
 92.002,1159.838,92.002,1136.394,99.77,1136.394,
 99.77,1154.373,138.102,1154.373,138.102,1193.24,
 143.941,1193.24,143.941,1200.243,138.102,1200.243,
 138.102,1224.803,139.551,1224.803,139.551,1230.503,
 115.738,1230.503,115.738,1240.161,107.699,1240.161,
 107.699,1227.694,63.11,1227.694,63.11,1197.383,
 15.266,1197.383
]
const circular=r=>arc(cx,cz,r,r,0,TAU,144).slice(0,-1).flat().map(Math.fround)
const lawn=circular(circle),edge=circular(circle+border),lip=circular(gutter)
const track=circular(tarmac)
// The outside edge of the walk pinches at the lip of Good Court.
for(let i=0;i<track.length;i+=2){
 const x=track[i],z=track[i+1],d=hypot(x-62.043,z-1178.998)
 if(d<8.856){
  track[i]=Math.fround(62.043+(x-62.043)*8.856/d)
  track[i+1]=Math.fround(1178.998+(z-1178.998)*8.856/d)
 }
}

const plantings=[
 // Edge of the Rhoades walk, framing the broad way to the Carved Doors.
 [[...arc(cx,cz,31.007,31.007,-.624,-.046,24),[132.053,1191.907],[133.083,1190.337],
   [133.083,1174.641],[130.184,1174.641],[128.05,1168.746],[124.185,1168.746]],.537],
 [[...arc(cx,cz,31.071,31.071,.288,.398,9),[132.856,1205.618],[132.856,1202.807],
   [129.808,1201.947]],.43],
 // Outside the south wing, below the oak at the library.
 [[...arc(cx,cz,31.022,31.022,1.251,1.868,24),[87.419,1224.627],
   [87.419,1227.656],[108.021,1227.656],[108.021,1224.055]],.548],
 [[...arc(cx,cz,31.247,31.247,.963,1.138,13),[112.114,1224.288],
   [118.846,1224.288],[117.772,1219.539]],.514],
 // Keep a paved path from the south porch of Gunn to the Circle
 // through the two beds under the broad canopy.
 [[...arc(cx,cz,30.891,30.891,-1.096,-.811,12),[119.946,1167.955],
   [118.463,1161.826],[111.517,1161.826]],.705],
 [[[122.454,1168.856],[124.866,1168.106],[128.103,1162.931],[128.103,1156.493],
   [122.267,1156.493],[122.267,1161.826],[121.079,1161.826]],.705]
]
const beds=plantings.map(([p])=>p.flat())
export const palms=[
 [66.861,1208.182,8.142,3.569],[66.861,1212.498,7.637,3.16],
 [66.861,1216.816,7.91,3.331],[66.861,1221.053,7.794,3.022],
 [71.166,1212.498,7.416,2.934],[71.166,1216.816,6.959,3.115],
 [71.166,1221.053,8.669,3.544],[75.497,1216.816,7.618,3.141],
 [75.497,1221.053,8.253,3.384]
]
const palmGrates=palms.map(([x,z])=>[x-.664,z-.664,x+.664,z-.664,x+.664,z+.664,x-.664,z+.664])
const seats=[
 [75.771,1225.619,pi],[70.796,1225.578,pi],[83.213,1225.698,pi],
 [130.908,1192.453,0],[124.608,1178.678,pi/2-.5],
 [54.931,1190.548,0],[117.911,1170.231,pi/2-.859]
]
export function circleFloor(x,z){
 if(x<15||x>144||z<1136||z>1241||!inside(x,z,promenade))return null
 const d=hypot(x-cx,z-cz)
 if(d<circle+border-.009||d<circle+border&&inside(x,z,edge))return green
 if(d<gutter&&inside(x,z,lip))return .182
 if(x>66&&x<76.2&&z>1207&&z<1221.8)for(const [u,v]of palms){
  const a=Math.abs(x-u),b=Math.abs(z-v)
  if(a<=.6645&&b<=.669&&(a>=.5655||b>=.5655&&a<.5695))return .213
  if(a<=.664&&b<=.664)return .183
 }
 if(d<tarmac&&inside(x,z,track))return asphalt
 return paving
}

// Narrow strips follow the installation direction. Clip their ends
// to the same polygon as the concrete flush kerb to keep the join clean.
function slice(p,u,right){
 const out=[],test=x=>right?x<=u:x>=u
 for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
  const x=p[j],z=p[j+1],X=p[i],Z=p[i+1]
  if(test(x)!==test(X))out.push(u,z+(Z-z)*(u-x)/(X-x))
  if(test(X))out.push(X,Z)
 }
 return out
}
function pavingPlan(b){
 b.poly([promenade,...cutouts,track],paving,stucco,M.AGGREGATE)
 b.poly([track,lip],asphalt,0x75736b,M.ROAD)
 b.poly([lip,edge],.182,0x635645,M.STONE)
 b.poly([edge,lawn],green,0xdacdad,M.CONCRETE)
 const n=15
 for(let i=0;i<n;i++){
  const u=cx+3.658*(i-n*.5)
  const strip=slice(slice(lawn,u,false),u+3.658,true)
  const point=j=>[strip[j],green,strip[j+1]]
  // Use the native stadium turf material, including the short pile.
  for(let j=2;j<strip.length-2;j+=2){
   const v=[point(0),point(j+2),point(j)]
   const uv=v.flatMap(([x,,z])=>[x-4096,z])
   b.tri(...v,i%2?0x5a784d:0x5c7b4f,M.GRASS,[0,1,0],uv)
  }
 }
}
function planting(f,l,g){
 const r=rng(598536)
 for(const [i,[p,h]]of plantings.entries()){
  if(g){g.poly(beds[i],.065);continue}
  f.b.poly([beds[i]],paving+.015,0x7e6045,M.SOIL)
  curb(f.b,p,stone,.114,.269,.161,false)
  const xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
  const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...zs),bottom=Math.max(...zs)
  for(let x=left+.679;x<right;x+=1.198)for(let z=top+.567;z<bottom;z+=1.168){
   const u=x+r.b(-.327,.31),v=z+r.b(-.296,.304)
   if(!inside(u,v,beds[i]))continue
   const seed=r()
   if(seed>.40)bush(f,u,paving,v,r.b(.496,.911),h*r.b(.751,1.604),r.pick(greens),r,l,
     seed>.955?r.pick([0xa35e41,0xdfb877,0xe5bd96]):0)
   else if(seed>.082)tuft(f,u,paving,v,r.b(.634,1.228),r.b(.294,.613),0x898241,r)
  }
 }
 if(g)return
 for(const [i,[x,z]] of palms.entries()){
  f.b.poly([palmGrates[i]],.183,0x615241,M.SOIL)
  for(const s of both){
   f.box(x+s*.615,.187,z,.099,.052,1.338,sand,M.CONCRETE,31)
   f.box(x,.187,z+s*.615,1.139,.052,.099,sand,M.CONCRETE,31)
  }
  for(let j=0;j<6;j++){
   const t=j*1.047+.22
   tuft(f,x+.392*cos(t),.173,z+.392*sin(t),.491,.411,0x748442,r)
  }
 }
}
function miniGoal(f,l,g,w,h,d,c){
 const a=w/2
 if(g){
  for(const k of both){
   const [x,,z]=f.p(a*k,0,0),[X,,Z]=f.p(0,0,d)
   g.wall(x,z,X,Z,.044)
  }
  return
 }
 const peak=[0,.043,d]
 for(const k of both){
  const u=k*a
  f.pipe([u,.015,0],[u,h+.014,0],.037,c,M.METAL,.037,l?8:5)
  f.pipe([u,.039,0],peak,.031,c,M.METAL,.031,l?7:4)
  f.pipe([u,h,0],peak,.015,0xe1d5be,M.FABRIC,.013,4,false)
  const P=f.p(...peak),A=f.p(u,.036,.011),B=f.p(u,h,.011)
  f.b.tri(A,B,P,0xd7d3c5,M.FENCE,undefined,[0,0,0,h/2.276,d/2.226,0])
 }
 f.pipe([-a-.024,h,0],[a+.024,h,0],.041,c,M.METAL,.041,l?9:5)
 f.b.tri(f.p(-a,h,0),f.p(...peak),f.p(a,h,0),0xe9e3d8,M.FENCE,undefined,[0,0,a/2.2,h/2.276,2*a/2.226,0])
 if(!l)return
 for(const k of both)for(const x of [a*.889,a*.452]){
  f.pipe([x*k,h,.011],[0,.061,d],.006,0xe6e5d6,M.FABRIC,.005,3,false)
 }
}
function landscape(b,l,g){
 const f=new Frame(b)
 if(!g)pavingPlan(b)
 planting(f,l,g)
 for(const [x,z,a]of seats)campusBench(f.sub(x,z,a,paving),l,g)
 for(const [a,r,w,h,d,col]of [
  [-2.336,23.697,1.829,1.829,1.586,0xe0ddcf],
  [-1.241,23.734,1.829,1.829,1.586,0xe3ded5],
  [.684,23.859,1.832,1.831,1.632,0xaf472c],
  [.761,20.041,1.418,1.216,.982,0xece5d7]
 ])miniGoal(f.sub(cx+cos(a)*r,cz+sin(a)*r,a-pi/2,green),l,g,w,h,d,col)
 if(!g&&l){
  const q=f.sub(cx,cz)
  for(let i=0;i<72;i++){
   const a=TAU*i/72
   const s=q.sub(0,0,a-pi/2)
   s.flat(0,green+.003,circle+border/2,.017,border-.016,0xaf9f86,M.STONE)
   if(l===2&&i%6===0){
    s.flat(0,asphalt+.006,29.715,.637,.391,0x524f45,M.METAL)
    for(let k=-4;k<=4;k++)s.flat(.069*k,asphalt+.009,29.715,.023,.347,0x8e887c,M.METAL)
   }
  }
 }
}
export function circleWalk(b,_,l){landscape(b,l,null)}
export function circleWalls(g){landscape(null,0,g)}
