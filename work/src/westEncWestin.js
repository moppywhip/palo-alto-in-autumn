import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,atan2,hypot,abs,max,min,round,ceil,blend,tint,rng,cream,rail,coal,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver,iron,paper,bronze,door,pane,barnLamp,archBand} from './millwork.js'
import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'
import {bush,pots,tuft,bed} from './garden.js'
import {perimeter,grating,strip,cap} from './westJoinery.js'
import {village,villagePos,villageLocal,villagePolygon,villageAngle} from './villagePlan.js'
import {surface,drive,driverFoot,visit,curb,trace,streetBay,pointSign} from './westEncPlan.js'
import {hipTile} from './palyClass.js'
import {archPass,roofArea} from './westEncMed.js'
import {sand,sun,terra,honey,peach,orchid,pink,creamCap,eaves,clay,pearl,plaster,shutter,frame,railing,windowShade,wrought,lamp,walnut,gold,wl,band,linteled,wall,french,stack,suiteWall,oculus,lantern,tower,boutique} from './westEncHotel.js'
import {courtFoot,courtGuests,courts} from './westEncHotelGardens.js'
import {paint} from './motors.js'

// 675 El Camino Real. The north and south room wings interlock.
// The public plan has five projecting tower roofs, three low courts
// and an open arrival canopy passing through the El Camino wing.
const w0=-124.507,z0=-293.454,a0=-.01714
const origin=b=>village(b).sub(w0,z0,a0)
function survey(points){
 let p=[],q=new Frame(null,w0,z0,a0)
 for(let j=0;j<points.length;j+=2){let [x,,z]=q.p(points[j],0,points[j+1]);p.push(x,z)}
 return p
}
const courtBase=surface(survey([-20.274,-20.142,-17.465,-18.037,-7.933,7.885,-3.626,18.254,.121,25.995,3.1,26.765,17.565,26.647,40.947,26.415,65.509,26.239,102.127,25.956,103.061,24.354,103.144,-20.802,92.713,-20.801,90.184,-21.377,-7.131,-21.374]),.172,0xc1b39e,M.CONCRETE)
const driveway=surface(survey([-19.814,-15.338,-16.473,-14.367,-12.988,-12.823,-11.066,-10.581,-8.056,-2.819,-5.512,4.582,-4.161,7.448,-.704,9.156,5.024,9.152,8.067,6.826,8.048,-6.397,5.177,-8.922,-4.378,-9.626,-4.901,-19.643,-3.712,-20.861,2.641,-21.406,3.729,-24.614,-2.587,-24.962,-11.213,-23.114,-16.392,-22.567,-22.227,-23.223]),.189,0x966b5a,M.HERRINGBONE)
const floor=surface(survey([.026,-10.353,-.202,10.567,9.583,10.457,9.827,4.614,10.373,4.044,10.39,-10.451]),.202,0xbda98e,M.AGGREGATE)
const soft=[[16.386,3.601,30.667,3.636,30.667,20.754,16.41,20.766],
 [33.6,-17.842,48.234,-17.855,48.034,-14.683,50.935,-14.682,50.945,-.312,30.619,-.301,30.691,-14.862,33.6,-14.821],
 [71.057,-14.399,74.216,-14.451,74.313,-17.938,85.714,-17.927,85.714,-14.971,88.925,-14.986,88.95,-.364,71.053,-.367],
 [50.712,3.61,71.283,3.64,71.247,18.134,67.725,18.124,67.653,20.263,54.261,20.35,54.242,18.245,50.688,18.011],
 [91.239,3.701,101.996,3.731,101.988,21.088,91.214,21.082]]
const body=[
 10.136,-19.539,10.136,3.786,30.696,3.786,30.696,22.871,
 54.207,22.871,54.207,18.017,50.968,18.017,50.968,3.815,
 55.968,3.815,55.968,4.73,65.744,4.73,65.744,3.815,71.253,3.815,
 71.253,18.044,67.576,18.044,67.576,22.873,91.361,22.873,91.361,3.779,
 101.593,3.819,101.593,-19.717,85.721,-19.685,85.721,-14.893,88.783,-14.891,
 88.783,-.569,84.457,-.569,84.457,-1.646,76.463,-1.646,76.463,-.558,
 71.293,-.558,71.293,-14.841,74.441,-14.841,74.441,-19.648,47.876,-19.648,
 47.876,-14.88,50.811,-14.88,50.811,-.488,45.953,-.488,45.953,-1.819,
 35.941,-1.819,35.941,-.488,30.789,-.488,30.789,-14.793,33.839,-14.793,33.839,-19.587]
const leftWing=[-4.536,-19.558,-4.536,-10.195,10.188,-10.195,10.188,-19.558]
const rightWing=[.081,3.865,.081,10.233,3.952,10.233,3.952,22.874,16.416,22.874,16.416,3.865]
const rightGround=[3.952,10.233,3.952,22.874,16.416,22.874,16.416,3.875,9.071,3.875,9.071,10.233]
const hedge=[-13.698,-9.687,-12.767,-5.896,-11.673,-2.245,-10.314,1.536,-8.966,5.153,-7.539,8.738]
const nearCaps=[[41.108,-.512,pi,10.378],[80.172,-.621,pi,9.743],[60.824,4.584,0,10.092]]
const island=[-.431,-2.639,-2.327,-2.247,-3.153,-1.264,-3.343,.277,-2.739,1.613,-1.333,2.455,.529,2.383,.686,-2.487]
const entryPiers=[-9.964,-2.296,2.278,9.988]
const skyPots=[[1.361,-9.514],[7.244,-9.681],[8.878,-4.772],[8.882,4.641],[5.352,9.642]]
const columnPots=[[-4.919,-18.413],[-4.961,-15.468],[-5.041,-11.226],[3.144,12.588],[3.131,21.851]]
const carts=[[8.587,-6.771,.004],[4.706,-9.378,-.171]]
const standSite=f=>f.sub(-1.236,19.984,2.081)
const sculpture=f=>f.sub(-.945,14.954,1.132)
const people=[[7.684,-.811,1.007,31],[7.075,.826,-1.969,28],[3.942,.167,-1.351,24],[-4.388,-3.064,.405,21],[-3.629,-2.827,-2.65,34],[1.852,7.841,2.348,26],[-1.248,11.116,.735,22],[-.017,12.077,-2.741,27],[-12.433,1.51,-1.194,29],[18.629,23.824,.706,33]]
const rides=[[4.326,-4.916,pi*.5,3,paint[5],floor.y],[-7.519,-15.682,1.524,4,paint[11],driveway.y]]
export const westinCars=drive(rides.map(([x,z,...args])=>[...survey([x,z]),args[0]+a0,...args.slice(1)]))
export function westinHeight(x,z){
 return floor.at(x,z)??driveway.at(x,z)??courtBase.at(x,z)
}
export function westinFoot(g,r){
 if(r[0]!==59378)return false
 const f=origin(null)
 for(let points of [body,leftWing,rightGround,island])g.poly(villagePolygon(survey(points)),.101)
 driverFoot(g,westinCars)
 for(let [x,z,a,w]of nearCaps)g.rect(f.sub(x,z,a),0,3.092,w-.093,6.173)
 g.rect(f,9.616,-3.164,1.067,13.971)
 g.rect(f,2.048,10.217,3.982,.189)
 for(let z of entryPiers)g.rect(f,.378,z,.637,.694)
 for(let [x,z]of skyPots.concat(columnPots))g.post(f,x,z,.464)
 visit(f,hedge,(p,w)=>g.rect(p,0,0,w,.798),true)
 for(let [x,z,a]of carts)g.rect(f.sub(x,z,a),0,0,.761,1.165)
 g.rect(standSite(f),0,0,3.32,1.273)
 g.post(sculpture(f),0,0,1.174)
 g.rect(f,5.511,23.258,3.827,.689)
 courtFoot(g,f)
 return true
}
export function westinGuests(dine,stand){
 let f=origin(null)
 for(let [x,z,a,k]of people)stand(f.sub(x,z,a),k)
 courtGuests(f,dine,stand)
}


// The low facets face the gardens, with a single roof continuing
// from the balcony wing to the cut-back outer corners.
function gardenSalon(f,w,l,k){
 const n=w*.5
 const cut=[-n,-1.25,-n,4.674,-2.434,6.038,0,6.727,2.351,6.092,n,4.744,n,-1.311]
 visit(f,cut,(p,d,i)=>{
  if(i===6)return
  wall(p,d,l,peach,6.254)
  if(i===0||i===5){
   french(p,-.643,1.684,.297,2.399,l,k+21,{sh:false,bar:false})
   french(p,.554,1.836,3.796,1.969,l,k+26,{sh:true})
   lantern(p,i===0?1.005:-2.157,2.387,l)
  }else{
   let s=i===2||i===3
   french(p,0,s?1.736:.789,s?.247:1.155,s?2.591:.973,l,k+i,{bar:false,sh:false,n:s?2:1})
   french(p,0,s?1.626:.716,s?3.748:4.239,s?2.039:.918,l,k+i*3,{bar:s,sh:false,n:s?2:1})
  }
 },true)
 const A=f.p(-1.285,7.772,-1.124),B=f.p(1.212,7.772,-1.121)
 for(let i=0;i<6;i++){
  let x=cut[i*2],z=cut[i*2+1],X=cut[i*2+2],Z=cut[i*2+3]
  let P=f.p(x*1.055,6.354,z+.199),Q=f.p(X*1.055,6.354,Z+.199)
  let top=i<3?A:B
  f.b.tri(P,Q,top,clay,M.TILE)
  f.b.tube(P,top,.067,.093,0xa65637,M.TILE,6,false)
  f.b.tube(P,Q,.107,.108,clay,M.TILE,7)
  if(i===2)f.b.tri(Q,B,A,clay,M.TILE)
 }
 f.box(.037,7.839,-1.087,2.712,.143,.166,clay,M.TILE)
}
function little(p,x,b,l,j){
 french(p,x,.719,b+.672,.971,l,j,{bar:false,sh:false,n:1})
}
function wellsFacade(p,w,l,j){
 const solid=11.577
 // Parapet in front of the set-back fifth room floor.
 wall(p,w,l,orchid,solid)
 p.box(0,11.964,-.099,w-.134,.831,.194,sun,M.STUCCO)
 p.box(0,12.418,.046,w+.181,.164,.345,creamCap,M.STUCCO)
 p.box(0,11.569,-1.474,w,.141,2.826,plaster,M.STONE)
 let q=p.sub(0,-2.781)
 wall(q,w-1.786,l,peach,14.753,11.41)
 for(let s of [-1,1]){
  const x=s*(w*.5-.942)
  p.box(x,12.989,-1.448,.216,2.907,2.641,sun,M.STUCCO)
  for(let k of [1,2,3])little(p,s*(w*.5-1.827),wl(k),l,22+j+k)
  french(q,s*6.278,2.117,12.067,2.034,l,62+s,{bar:false})
  little(q,s*8.607,12.044,l,25+j+2*s)
 }
 for(let s of [-1,1])stack(p,s*3.578,l,j*3+s,{w:2.581,n:3,b:1,e:4,sh:false})
 p.box(0,7.994,.048,4.374,8.689,.201,sand,M.STUCCO)
 p.box(0,13.212,.052,4.379,1.977,.173,sand,M.STUCCO)
 p.box(0,12.18,.226,4.568,.119,.198,creamCap,M.STUCCO)
 tower(p.sub(.014,-1.867),4.439,4.057,12.245,16.923,l,{rise:.953,crest:true})
 oculus(p,0,14.253,l,.572)
 p.box(0,14.162,.138,1.106,2.048,.063,sand,M.STUCCO)
 for(let y of [6.271,9.063,11.831])p.box(0,y,.29,4.47,.129,.217,sun,M.STUCCO)
 p.box(-w*.344,1.455,.069,1.557,2.637,.156,0x87705d,M.METAL)
 p.box(-w*.344,1.415,.15,1.411,2.493,.069,0x9d8770,M.METAL)
 if(l){
  for(let t=0;t<9;t++)p.front(-w*.344,.571+t*.057,.204,1.149,.039,0x635548,M.METAL)
  p.box(-w*.344,2.836,.293,1.894,.084,.687,eaves,M.METAL)
  for(let x of [3.514,4.064])p.box(x,1.004,.158,.378,.796,.326,0x95816a,M.METAL)
  for(let x of [-w*.433,w*.431])lantern(p,x,2.533,l)
 }
}
function northRooms(p,w,l,i){
 wall(p,w,l,sand)
 let s=i===19?1:-1
 if(i===31){
  for(let x of [-9.56,9.578])stack(p,x,l,42+round(x),{w:1.558,n:2,b:1,sh:false})
  for(let x of [-4.69,4.68])little(p,x,wl(4),l,11)
  french(p,0,1.733,wl(4),2.091,l,99,{sh:false,arc:true})
 }else{
  stack(p,-s*w*.366,l,13+i,{b:1,w:1.484,n:2,sh:false})
  stack(p,-s*w*.156,l,11+i,{b:1,w:1.611,n:2,sh:false})
  if(i===43){
   stack(p,s*5.918,l,745,{w:1.467,n:2,b:1,sh:false,arc:true})
   for(let k=1;k<=4;k++)little(p,s*8.17,wl(k),l,k)
  }
 }
 if(i!==31){
  p.box(s*2.688,1.445,.08,1.83,2.523,.153,pink,M.STUCCO)
  p.box(s*2.688,1.397,.119,1.681,2.481,.097,0x948371,M.METAL)
  p.box(s*2.691,1.36,.171,.038,2.38,.087,honey,M.METAL)
 }else{
  for(let x of [-1.017,1.017]){
   p.box(x,1.39,.048,1.93,2.497,.188,0x7f7268,M.METAL)
   for(let j=0;j<10;j++)p.box(x,.594+.126*j,.162,1.713,.064,.04,0xa59c90,M.METAL)
  }
 }
 for(let x of [-w*.433,w*.434])lantern(p,x,2.61,l)
}
function poolCafe(p,w,l){
 const d=10.747
 room(p,d,3.317,4.162,0xd3b083,0xd1bc99,0xeedcc0,.167)
 glazing(p,0,d,.206,3.319,6,pearl,l,.097,2.408,.064,.364)
 const x=(d+w)*.25
 for(let s of [-1,1]){
  p.box(s*x,1.721,-.087,(w-d)*.5+.121,3.487,.281,peach,M.STUCCO)
  if(l)lantern(p,s*x,2.347,l)
 }
 p.box(0,3.408,.092,w,.21,.134,creamCap,M.STUCCO)
 if(l){
  let q=p.sub(0,-3.754)
  counter(q,7.317,1.188,.697,0x886247,creamCap,M.PLANK)
  q.box(0,2.073,-.314,5.972,1.72,.105,walnut,M.PLANK)
  for(let j=-4;j<=4;j++){
   q.box(j*.58,1.501,-.279,.399,.403,.236,0xe7e3cf,M.STONE)
   q.pole(j*.58,-.235,1.708,.081,.091,frame,M.METAL)
  }
  for(let j=-2;j<=2;j++){
   const r=p.sub(j*1.769,-1.768)
   r.pole(0,0,.165,.747,.039,pewter,M.CHROME)
   r.pole(0,0,.893,.079,.458,0xceb699,M.PLANK,.451,13)
   r.pole(0,0,2.526,.943,.017,bronze,M.METAL)
   r.pole(0,0,2.323,.274,.221,lamp,M.GLOW,.127,9)
   for(let s of [-1,1]){
    r.box(s*.612,.586,0,.46,.106,.472,0x61544c,M.FABRIC)
    r.box(s*.793,.786,0,.091,.444,.469,0x726154,M.FABRIC)
   }
  }
  pots(p,-4.446,-1.519,rng(2345),l,1.351)
 }
}
const pewter=0x86847c
function highWing(f,l){
 roofArea(f,body,14.431,0xb2a791)
 visit(f,body,(p,w,i)=>{
  if(i===0){
   wall(p,w,l,orchid,14.876,7.615)
   for(let k=0;k<5;k++)stack(p,(k-2)*4.338,l,k+1,{b:3,w:2.577,n:3})
   return
  }
  if(i===1){
   let Q=p.sub((10.136-30.696)*.5,0)
   wall(p,w,l,sun,14.749,3.365)
   poolCafe(Q.sub(13.407,0),14.313,l)
   for(let k=0;k<5;k++)stack(p,(k-2)*4.116,l,k+71,{b:k===0?3:1})
   return
  }
  if(i===3||i===15){wellsFacade(p,w,l,i);return}
  if(i===19||i===31||i===43){northRooms(p,w,l,i);return}
  if(i===9||i===25||i===37){
   wall(p,w,l,peach)
   for(let k=3;k<5;k++)french(p,0,1.483,wl(k),2.091,l,k+i,{arc:k===4,sh:false,bar:false})
   return
  }
  if(i===18){
   wall(p,w,l,orchid)
   stack(p,3.583,l,55,{b:1,w:1.342,sh:false,bar:false,n:1})
   stack(p,-3.446,l,53,{b:1,w:1.372,sh:false,bar:false,n:1})
   p.box(0,1.773,.053,4.988,3.195,.191,eaves,M.STUCCO)
   p.box(0,1.693,.166,4.766,3.064,.106,frame,M.METAL)
   if(l)for(let j=0;j<18;j++)p.box(0,.301+.155*j,.224,4.619,.062,.055,pewter,M.METAL)
   return
  }
  if(w<2.51||i===4||i===14||i===20||i===30||i===32||i===42){wall(p,w,l,orchid);return}
  const n=max(1,round(w/4.278))
  suiteWall(p,w,l,i,0,n,i%4?peach:orchid)
 })
 for(let j=0;j<nearCaps.length;j++){
  let [x,z,a,w]=nearCaps[j]
  gardenSalon(f.sub(x,z,a),w,l,j*29)
 }
 // The projecting rooms above the two-storey El Camino wing.
 f.box(13.281,11.236,13.382,6.697,6.683,18.782,peach,M.STUCCO)
 const q=f.sub(9.965,13.352,pi*.5)
 wall(q,19.201,l,orchid,14.722,8.124)
 for(let x of [-7.878,-3.345,1.115,5.622])stack(q,x,l,round(x*7),{b:3,sh:x<4,w:2.448,n:3})
 let s=f.sub(13.319,22.823)
 wall(s,6.478,l,sun,14.77,8.367)
 for(let x of [-1.566,1.538])stack(s,x,l,round(x*5),{b:3,sh:false,n:2,w:1.398,bar:false})
 let t=f.sub(16.63,13.411,-pi*.5)
 wall(t,19.183,l,peach,14.685,8.229)
 for(let i=-2;i<=2;i++)stack(t,i*3.693,l,i+128,{b:3,sh:i%2===1,w:2.034})
}


function guestrooms(p,w,l,start=0,full=true,clayWash=sun){
 wall(p,w,l,clayWash,8.149)
 let n=round(w/4.384),W=w/n
 for(let i=0;i<n;i++){
  let x=W*(i+.5-n*.5)
  french(p,x,min(1.778,W*.486),3.758,2.297,l,start+i,{arc:true})
  if(full)french(p,x,min(1.936,W*.552),.315,2.551,l,start+i+52,{arc:true,bar:false,sh:false})
 }
}
function porteCochere(f,l){
 const q=f.sub(.036,-.033,pi*.5),H=3.781
 q.box(0,3.784,-4.594,20.434,.188,9.243,ecru,M.STUCCO)
 q.box(0,5.911,-.142,20.451,4.504,.268,sun,M.STUCCO)
 q.box(0,5.524,.022,20.59,.087,.151,sand,M.STUCCO)
 q.box(0,3.791,.082,20.572,.27,.332,sun,M.STUCCO)
 band(q,20.569,3.637,l)
 linteled(q,20.602,8.167,l)
 for(let i=-2;i<=2;i++){
  french(q,i*4.05,1.863,3.995,2.154,l,7+i,{arc:true})
  oculus(q,i*4.05,7.132,l,.375)
 }
 for(let [a,b]of [[-9.699,-2.584],[-2.002,1.978],[2.582,9.714]]){
  let p=q.sub((a+b)*.5,0)
  archPass(p,b-a,2.638,b-a>5?.522:.462,H,.478,l,sand,sun,.084)
  if(l){
   p.box(0,3.602,-2.08,.324,.106,.333,bronze,M.METAL)
   p.pole(0,-2.086,3.521,.086,.095,lamp,M.GLOW)
  }
 }
 for(let [j,z]of entryPiers.entries()){
  let p=q.sub(z,-.332)
  p.box(0,1.74,0,.648,3.49,.637,sand,M.STUCCO)
  p.box(0,.368,.01,.693,.439,.696,terra,M.STUCCO)
  p.box(0,.551,.01,.722,.079,.712,creamCap,M.STONE)
  p.box(0,2.663,.013,.756,.113,.783,pearl,M.STUCCO)
  p.box(0,2.731,.011,.802,.087,.819,sun,M.STUCCO)
  if(j===1||j===2)lantern(p,0,2.425,l)
 }
 q.box(0,3.38,.053,4.06,.27,.143,sand,M.STUCCO)
 sign(q,0,3.365,.219,3.337,.446,'THE WESTIN',0x4a3625,'Fraunces',635,1,false,true)
 for(let z of [-1.45,-5.023,-7.559]){
  q.box(0,3.61,z,19.872,.158,.192,sand,M.STUCCO)
  if(l)for(let x of [-7.577,-3.501,0,3.849,7.518]){
   q.pole(x,z,3.464,.111,.141,walnut,M.METAL)
   q.pole(x,z,3.399,.071,.103,lamp,M.GLOW)
  }
 }
 for(let x of [-9.112,-4.578,4.575,9.111])q.box(x,3.592,-4.621,.157,.181,8.846,sun,M.STUCCO)
}
const ecru=0xc8ac8b
function cafeSide(q,l){
 q.box(0,1.866,-.156,9.517,3.666,.278,sun,M.STUCCO)
 for(let j of [-1,1]){
  let x=2.278*j
  q.arch(x,.23,.013,2.898,2.893,honey,M.STUCCO)
  q.arch(x,.262,.021,2.699,2.766,0x817661,M.STUCCO)
  q.ring(x,2.651,.093,1.445,.463,.057,creamCap,M.STUCCO,21)
  if(j<0)door(q,x,.077,1.638,2.665,pearl,l)
  else pane(q,x,1.985,.386,2.661,3,pearl,M.WINDOW,l,.126,2.093,.055,0xa59274)
 }
 lantern(q,0,2.426,l)
 sign(q,-2.264,2.888,.136,1.491,.22,'Café Soleil',pearl,'Fraunces',565,1)
}
function welcome(f,l){
 const p=f.sub(9.124,0,pi*.5)
 room(p,7.583,3.771,4.91,0xc79265,0xba9e84,0xf0dfc2,.218)
 entry(p,0,0,2.604,3.047,bronze,l,'',true,2.438,.219)
 for(let s of [-1,1]){
  glazing(p,2.54*s,2.384,.219,3.064,2,bronze,l,.029,2.441,.069,.419)
  p.box(3.719*s,1.937,.079,.302,3.888,.377,peach,M.STUCCO)
  p.box(3.716*s,.532,.132,.39,.813,.431,terra,M.STUCCO)
  lantern(p,3.714*s,2.518,l)
  if(l){
   p.front(s*.646,1.454,.063,1.172,.047,creamCap,M.STUCCO)
   p.front(s*1.768,1.614,.081,.32,.415,pearl,M.MATTE)
  }
 }
 p.box(0,3.348,-.077,7.619,.602,.281,sand,M.STUCCO)
 p.box(0,3.182,.06,4.437,.347,.181,walnut,M.PLANK)
 sign(p,0,3.185,.161,2.114,.293,'PALO ALTO',creamCap,'Fraunces',564,2)
 p.box(-6.931,1.864,-.143,6.553,3.788,.331,sun,M.STUCCO)
 p.box(6.931,1.864,-.143,6.554,3.788,.33,sun,M.STUCCO)
 pane(p,-6.644,3.411,.514,3.041,4,frame,M.WINDOW,l,.076,2.156,.044,0xb4a488)
 cafeSide(p.sub(8.614,.081),l)
 if(l){
  p.flat(0,.222,.761,3.342,1.108,0x554435,M.FABRIC)
  const q=p.sub(-.552,-3.137)
  counter(q,4.275,1.241,.826,0x804e32,creamCap,M.PLANK,.218)
  tablet(q,-1.257,-.01,1.239,l)
  tablet(q,1.14,-.026,1.234,l)
  for(let i=-2;i<=2;i++){
   q.box(i*.916,1.995,-1.652,.821,2.292,.148,i%2?0x84522d:0x72452e,M.PLANK)
   q.pole(i*.819,.839,2.706,1.048,.02,bronze,M.METAL)
   q.pole(i*.819,.839,2.508,.241,.193,lamp,M.GLOW,.149,10)
  }
  q.box(0,2.313,-1.524,2.293,.759,.086,walnut,M.PLANK)
  sign(q,0,2.383,-1.462,1.656,.292,'THE WESTIN',creamCap,'Fraunces',610,2)
  pots(p,-3.026,-1.747,rng(1114),l,1.863,0xd7b28b,.212)
 }
}
function frontWings(f,l){
 porteCochere(f,l)
 welcome(f,l)
 const h=8.124
 visit(f,leftWing,(p,w,i)=>{
  if(i===0){
   wall(p,w,l,sun,h,3.391)
   archPass(p,w-.733,2.573,.511,3.59,.712,l,sand,sun,.087)
   for(let s of [-1,1])p.box(s*(w-.401)*.5,1.722,-.337,.431,3.444,.807,sun,M.STUCCO)
   p.box(0,1.739,-.726,w,3.487,.176,peach,M.STUCCO)
   p.box(0,.369,-.323,w,.449,.716,terra,M.STONE)
   pane(p,0,w-1.341,.737,2.704,5,pearl,M.WINDOW,l,-.579,2.142,.053,0x7a817f)
   for(let x of [-2.086,2.086])french(p,x,1.831,3.825,2.291,l,round(x*7),{arc:true})
  }
  if(i===1){
   wall(p,w,l,sun,h)
   for(let i=0;i<3;i++)french(p,(i-1)*4.448,1.767,3.847,2.302,l,5+i,{arc:true})
   for(let x of [-5.311,-1.538,2.692])lantern(p,x,2.347,l)
  }
  if(i===3){
   wall(p,w,l,sun,h)
   for(let x of [-4.788,.057,4.86])french(p,x,1.851,3.829,2.248,l,round(13+x*2))
   door(p,1.311,.055,1.229,2.613,frame,l)
   p.box(1.335,2.66,.213,1.704,.13,.559,eaves,M.STONE)
   lantern(p,.047,2.304,l)
  }
 })
 visit(f,rightWing,(p,w,i)=>{
  if(i===0)return
  if(i===1){
   wall(p,w,l,sun,h)
   french(p,0,1.717,3.832,2.296,l,17,{arc:true})
   pane(p,0,1.174,.855,2.802,2,pearl,M.WINDOW,l,.092,2.327,.046,0x8b8976)
  }
  if(i===2){
   wall(p,w,l,sun,h)
   for(let x of [-4.207,-.183])french(p,x,1.825,3.784,2.36,l,8+round(x),{arc:true})
   for(let x of [-4.211,-.182]){
    p.arch(x,.216,.091,2.716,2.811,0xa68461,M.STUCCO)
    p.ring(x,2.451,.131,1.354,.587,.067,creamCap,M.STUCCO,17)
    pane(p,x,1.962,.443,2.616,3,pearl,M.BLINDS,l,.157,1.768,.04,0x978978)
   }
   p.box(4.117,2.108,.044,1.08,.849,.284,stone,M.STONE)
  }
  if(i===3){
   wall(p,w,l,peach,8.1)
   for(let j=0;j<3;j++)french(p,2.755+j*1.161,.801,4.251,.933,l,j+6,{bar:false,sh:false,n:1})
   for(let x of [-4.382,-1.299]){
    p.box(x,1.983,.041,.722,2.461,.121,bronze,M.METAL)
    p.box(x,1.894,.126,.532,2.191,.108,honey,M.STUCCO)
   }
   if(l)for(let i=0;i<4;i++)p.box(1.315+i*.491,1.474,.135,.331,.633,.243,pewter,M.METAL)
   p.box(-2.789,1.716,.046,1.311,.813,.153,peach,M.STUCCO)
   sign(p,-2.791,1.737,.131,.796,.454,'675',walnut,'Fraunces',641,1,true)
  }
  if(i===4){
   guestrooms(p,w,l,45)
   for(let j=0;j<3;j++){
    const x=(1-j)*3.847-1.041
    lantern(p,x,2.945,l)
   }
  }
 })
 f.box(5.051,1.938,10.172,8.126,3.88,.139,sun,M.STUCCO)
 f.box(4.091,3.797,-.17,9.038,.113,20.227,ecru,M.STUCCO)
 hipTile(f.sub(2.763,-14.898),15.252,10.069,8.307,1.597,4.977,l,clay)
 hipTile(f.sub(4.786,-.041),10.107,21.743,8.445,1.721,4.923,l,clay)
 hipTile(f.sub(10.159,13.555),12.864,19.638,8.341,1.641,5.661,l,clay)
 tower(f.sub(6.481,8.215),5.353,5.107,8.732,15.067,l,{rise:1.002})
 f.box(9.666,8.791,17.468,2.816,2.058,4.111,peach,M.STUCCO)
 f.box(9.683,9.87,17.459,2.976,.126,4.253,pearl,M.STONE)
}
const stone=0xd0b79a


function roofs(f,l){
 // Mechanical screen and stacked clay hips, including the small
 // penthouse seen above the portico from the El Camino sidewalk.
 tower(f.sub(20.666,-17.073),4.039,4.832,14.382,16.584,l,{rise:.811})
 tower(f.sub(26.623,-17.144),6.448,4.788,14.363,16.534,l,{rise:.903})
 tower(f.sub(61.847,-17.146),7.963,4.672,14.365,16.793,l,{rise:.884})
 tower(f.sub(93.365,-16.784),4.204,4.733,14.356,17.432,l,{rise:1.084})
 tower(f.sub(98.314,-16.737),5.821,4.751,14.369,17.548,l,{rise:1.162})
 const v=f.sub(17.974,-6.839)
 v.box(0,15.007,0,10.198,1.407,14.223,sand,M.STUCCO)
 v.box(0,15.72,0,10.431,.157,14.516,creamCap,M.STUCCO)
 hipTile(v,10.529,14.861,16.025,1.431,2.81,l,clay)
 v.box(.04,18.271,0,4.915,2.614,9.253,sun,M.STUCCO)
 v.box(.04,19.494,0,5.206,.126,9.754,peach,M.STUCCO)
 v.box(.04,19.675,0,5.342,.224,9.774,creamCap,M.STUCCO)
 for(let s of [-1,1]){
  let p=v.sub(s*2.495,0,-s*pi*.5)
  for(let x of [-3.523,-1.768,0,1.768,3.523])p.arch(x,17.789,.038,.607,1.156,eaves,M.STUCCO)
 }
 const t=f.sub(94.089,-6.974)
 t.box(0,16.719,0,3.622,4.571,7.978,sun,M.STUCCO)
 t.box(0,19.126,0,3.834,.226,8.233,honey,M.STUCCO)
 for(let s of [-1,1])for(let k=-1;k<=1;k++){
  let v=t.sub(s*1.829,k*2,-s*pi*.5)
  pane(v,0,.772,17.313,18.378,1,pearl,M.BLINDS,l,.078,17.85,.037,0x927760)
 }
 for(let x of [42.51,79.477]){
  f.box(x,13.236,20.334,18.783,2.671,.076,peach,M.STUCCO)
  f.box(x,14.332,21.486,5.062,1.151,2.935,sand,M.STUCCO)
 }
}
function bellCart(f,l){
 const c=0xa6803e
 f.box(0,.218,0,.786,.182,1.179,0x4d3e37,M.FABRIC)
 f.box(0,.293,0,.819,.076,1.221,c,M.CHROME)
 for(let x of [-.313,.313]){
  for(let z of [-.459,.459]){
   f.pipe([x-.033,.104,z],[x+.048,.104,z],.097,iron,M.METAL,.097,8)
   f.pole(x,z,.341,1.223,.025,c,M.CHROME)
   f.pipe([x,1.555,z],[x*.291,1.811,z],.027,c,M.CHROME)
  }
 }
 for(let z of [-.459,.459])f.pipe([-.106,1.808,z],[.111,1.808,z],.027,c,M.CHROME)
 f.pipe([0,1.812,-.463],[0,1.812,.463],.026,c,M.CHROME)
 f.ball(0,1.912,0,.058,gold,M.CHROME,.076,.057)
 for(let [x,z,c,h]of [[.163,.126,0x5b3b35,.613],[-.129,-.197,0x465462,.767]]){
  f.box(x,.352+h*.5,z,.249,h,.539,c,M.PLANK)
  f.box(x,.413+h,z,.081,.123,.149,walnut,M.METAL)
  if(l)for(let i=-2;i<=2;i++)f.box(x+.129,.354+h*.5,z+.09*i,.014,h*.888,.029,tint(c,1.196),M.METAL)
 }
}
function sculptureAndSign(f,l){
 // A pair of slanting polished stems and a folded crown stand opposite
 // the second arch. Silhouette and patina come from the hotel photo.
 const v=sculpture(f)
 v.pole(0,0,.191,.21,1.239,plaster,M.AGGREGATE,1.23,24)
 v.pole(0,0,.411,.092,1.117,eaves,M.STONE,1.127,24)
 v.beam([-.927,.487,.052],[.217,3.304,.139],.546,.741,0x6b5037,M.METAL)
 v.beam([.76,.471,-.102],[.362,3.324,-.164],.768,.809,0x967454,M.METAL)
 v.box(.071,3.19,-.056,1.364,.354,.992,0x957659,M.METAL)
 const A=v.p(-.973,3.751,.092),B=v.p(.119,4.56,-.181),D=v.p(.283,3.361,.209)
 const T=v.p(.201,4.026,.935),E=v.p(1.097,3.637,.368),Z=v.p(.372,3.873,-.936)
 for(let [a,b,c,t]of [[A,B,T,0x849090],[B,E,T,0x776e5d],[E,D,T,0xad9d88],[D,A,T,0x826955],[B,A,Z,0x8d928c],[E,B,Z,0x6e6c5d],[D,E,Z,0x9e926e],[A,D,Z,0x776f66]])v.b.tri(a,b,c,t,M.METAL)
 const p=standSite(f),R=rng(605)
 p.box(0,1.117,0,3.307,1.965,.499,sun,M.STUCCO)
 p.box(0,2.122,.044,3.491,.126,.761,sand,M.STONE)
 p.box(0,.332,0,3.412,.335,.734,honey,M.TRAVERTINE)
 for(let s of [-1,1]){
  let q=p.sub(0,s*.276,s>0?0:pi)
  sign(q,0,1.691,.026,.921,.259,'THE',walnut,'Fraunces',634,3)
  sign(q,0,1.246,.031,2.779,.507,'WESTIN',walnut,'Fraunces',656,1,false,true)
  sign(q,0,.759,.033,1.564,.184,'PALO ALTO',walnut,'Fraunces',536,4)
  for(let j=-3;j<=3;j++)bush(q,.475*j,.199,.278,.38,R.b(.282,.553),R.pick([0x557525,0x6a6c2b]),R,l)
 }
}
function gardenAndCourt(f,l){
 courtBase.draw(f.b)
 driveway.draw(f.b)
 floor.draw(f.b)
 const R=rng(6711)
 for(let [i,poly]of soft.entries())f.b.poly([villagePolygon(survey(poly))],.181,i===0?0xcabe9e:i===2?0xcbae90:0xc9a283,i===0?M.TRAVERTINE:M.STONE)
 if(l){
  let walk=[-3.472,25.999,1.571,26.887,17.565,26.647,40.947,26.415,65.509,26.239,102.127,25.956]
  curb(f,walk,.21,0xbca891,M.CONCRETE,.134,true)
  for(let k=0;k<32;k++)f.flat(2.561+k*3.11,.178,24.749-k*.023,.018,2.656,0x9f9586,M.CONCRETE)
 }
 for(let [x,z]of columnPots.concat(skyPots))pots(f,x,z,R,l,1.34,0xcd9475,x>0?.207:.181)
 for(let [x,z,a]of carts)bellCart(f.sub(x,z,a,.211),l)
 visit(f,hedge,(v,w)=>{
  v.box(0,.186,0,w+.097,.096,1.014,0x543b26,M.SOIL)
  let n=ceil(w/.731)
  for(let j=0;j<n;j++)bush(v,w*((j+.5)/n-.5),.223,0,.628,R.b(.947,1.221),R.pick([0x4c6334,0x51632a,0x596d33]),R,l)
 },true)
 f.b.poly([villagePolygon(survey(island))],.246,0x5e4429,M.SOIL)
 curb(f,island,.274,0xb39774,M.CONCRETE,.081)
 visit(f,island,(q,w)=>{
  for(let i=0;i<round(w/.456);i++){
   let x=w*((i+.5)/round(w/.456)-.5),c=R.pick([0xe8d6be,0xe8dccf,0xb44843,0xcf4b43])
   bush(q,x,.273,-.124,.326,.318,0x567532,R,l,c)
  }
 })
 for(let x of [-1.926,-.807])for(let s of [-1,1])pots(f,x,s*.827,R,l,x<-1.5?1.174:1.534,0xcd7455,.253)
 f.box(5.506,.217,23.248,3.77,.161,.728,0x5a402c,M.SOIL)
 for(let k=-2;k<=2;k++)bush(f,5.506+k*.749,.293,23.249,.524,R.b(.454,.732),0x546d37,R,l)
 sculptureAndSign(f,l)
 courts(f,l)
}
export const westinSite={59378(b,r,l){
 let f=origin(b)
 highWing(f,l)
 frontWings(f,l)
 roofs(f,l)
 gardenAndCourt(f,l)
}}

