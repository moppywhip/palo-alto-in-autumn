// Emerson side of the old campus. Separate the student entrance north
// of the gym from the staff drive beside Fine Arts. The maintenance
// wing has a tall north end, then a low south-facing storage carport.
import {Frame,inside} from './mesh.js'
import {M,pi,sin,cos} from './palette.js'
import {arc,paint,striped,concrete,cream,grate,arrow,asphalt} from './macArthurPaving.js'
import {ridge,metalLight,pine,sage,sconce,bronze,both} from './castillejaTrim.js'
import {oldLot,parkedWalls,lotCar,hedge} from './castillejaDrive.js'
import {pavingEdges} from './castillejaPaving.js'
import {hoop} from './props.js'

const A=pi/2,block=0xa58a70,stain=0x665140,painted=0x444841,metal=0x555b57
const facing=0x9ea39c,lip=.157,ground=.139
const student=[
 [9.218,1124.774],[39.871,1124.774],[40.636,1126.486],[40.636,1139.103],
 [41.008,1141.277],[41.008,1164.485],[14.231,1164.485],[13.169,1163.295],
 [13.169,1132.338],...arc(11.171,1132.363,1.998,1.969,0,-A,6).slice(1),
 [9.218,1130.394]
]
const employee=[
 [9.213,1192.45],[16.092,1192.45],[16.092,1191.373],[34.643,1191.373],
 [34.643,1197.399],[37.845,1197.399],[37.845,1228.792],[36.095,1233.181],
 [36.095,1238.521],[45.969,1238.521],[45.969,1255.249],[40.016,1255.249],
 [40.016,1252.069],[13.167,1252.069],[13.167,1243.489],[9.213,1243.489],
 [9.213,1239.301],[14.027,1239.301],[14.027,1237.884],[20.944,1237.884],
 [22.052,1235.262],[22.052,1203.045],[12.186,1203.045],[12.186,1196.715],
 [9.213,1196.715]
]
// Small paving areas where the lane reaches the covered corridors.
const apron=[
 [13.175,1164.485,41.118,1168.221],
 [38.194,1134.493,41.078,1143.405],
 [14.116,1187.344,16.491,1192.451],
 [14.978,1202.872,22.255,1237.904],
 [45.969,1239.082,50.241,1247.622]
]
const islands=[
 [[15.262,1133.844],[17.18,1132.317],[31.867,1132.317],[34.826,1134.112],
  [33.317,1135.412],[17.175,1135.412]],
 [[33.794,1136.684],[36.379,1133.847],[38.141,1133.847],[38.14,1142.682],
  ...arc(36.239,1142.682,1.901,1.71,0,pi,9).slice(1)],
 [[22.064,1203.245],[22.064,1197.894],[24.014,1197.894],[26.661,1200.831],
  [26.66,1201.66],[24.016,1203.245]],
 [[35.802,1201.791],[34.519,1201.791],[32.075,1199.452],[33.253,1197.91],
  [37.79,1197.914],[37.79,1230.417],[35.802,1232.051]],
 [[22.085,1216.983],[22.874,1216.983],[23.189,1217.298],[23.189,1217.93],
  [22.874,1218.221],[22.085,1218.221]],
 [[36.038,1238.29],[32.649,1238.291],[31.856,1237.341],
  [32.076,1236.45],[36.038,1232.557]],
 [[22.102,1235.088],[24.896,1235.088],[25.476,1235.681],
  [25.476,1236.96],[24.896,1237.201],[22.102,1237.201]]
]

export function serviceSurvey(d){
 oldLot(d,36.82,1230.77,employee)
 d.s.push([6,student.flat()])
 d.lots=d.lots.filter(([,[x,z]])=>!(x===36.55&&z===1197.27))
}
const edging=pavingEdges([
 ...islands.map(p=>[p,concrete,.149,.224,.086,false]),
 [student.slice(7,-1),concrete,.169,.202,.097],
 [student.slice(0,2),concrete,.166,.204,.083],
 [employee.slice(11,16),concrete,.161,.198,.089],
 [employee.slice(22),concrete,.156,.198,.091]
],islands.map(p=>[p,lip]))
const yards=[employee.flat(),student.flat()]
export function serviceFloor(x,z){
 if(x<9.21||x>50.25||z<1124.6||z>1255.27)return null
 const h=edging.grade(x,z)
 if(h)return h
 for(const [u,v,U,V]of apron)if(x>=u&&x<=U&&z>=v&&z<=V)return ground
 if(yards.some(p=>inside(x,z,p)))return asphalt
 return null
}

const senior=[],staff=[]
// The lines in the diagonal rows terminate on the same longitudinal
// offsets. The width is a perpendicular distance, unlike the bay pitch.
function row(bays,x,z,count,angle,step,depth=5.042,alongZ=true){
 for(let j=0;j<count;j++)
  bays.push([x+(alongZ?0:j*step),z+(alongZ?j*step:0),angle,depth,step,alongZ,j===0])
}
row(senior,15.986,1137.224,9,2.383,3.021)
row(senior,24.252,1137.361,9,.713,3.028)
row(senior,28.211,1140.776,4,.713,3.028)
row(senior,37.682,1147.064,4,-.572,3.023)
row(staff,14.027,1200.03,3,A,2.894,5.539,false)
row(staff,24.748,1205.994,9,pi+.715,3.333)
row(staff,33.58,1202.687,10,-.749,3.41)
row(staff,15.253,1241.821,5,-A,2.594,5.238,false)
row(staff,30.46,1249.312,4,A,2.533,5.235,false)
function cars(row,places){
 return places.map(([index,k,c])=>lotCar(row[index],k,c,sin(34*index)*.164))
}
export const emersonCars=[
 ...cars(senior,[[0,11,8],[1,1,3],[5,6,1],[8,0,7],[10,11,2],[13,0,1],
  [15,0,4],[16,1,5],[19,8,3],[21,1,0],[22,3,4],[23,0,2],[24,1,2],[25,8,0]]),
 ...cars(staff,[[0,9,1],[1,7,1],[2,9,1],[3,0,5],[4,1,8],[6,5,4],[8,1,5],
  [9,3,7],[10,2,2],[12,8,0],[14,2,3],[15,0,2],[16,5,1],[17,2,3],
  [18,8,1],[19,0,1],[20,1,3],[21,4,5],[23,6,8],[24,8,4],[25,1,0],[28,0,2],[30,2,0]])
]
function divider(b,[x,z,a,d,step,alongZ,first]){
 const u=cos(a)*d/2,v=sin(a)*d/2
 for(const side of first?both:[1]){
  let X=x,Z=z
  if(alongZ)Z+=side*step*.5
  else X+=side*step*.5
  paint(b,[[X-u,Z-v],[X+u,Z+v]],cream,.081)
 }
}

function parking(f,l,g){
 if(g){
  parkedWalls(g,emersonCars)
  for(const [z,w]of [[1127.514,5.72],[1194.481,4.23],[1241.345,4.133]])
   g.drives.push({id:50899,f:f.sub(9.223,z,A),drive:[0,0,w],ds:3.977})
  g.drives.push({id:50899,f:f.sub(43.014,1255.243),drive:[0,0,5.925],ds:3.514})
  return
 }
 const b=f.b
 for(const a of [...senior,...staff])divider(b,a)
 for(const [x,z,X,Z]of apron)f.flat((x+X)*.5,ground,(z+Z)*.5,X-x,Z-z,concrete,M.CONCRETE)
 for(const p of islands)b.poly([p.flat()],lip,0x765238,M.SOIL)
 edging.draw(b)
 striped(f.sub(37.788,1161.611),4.698,4.664,10,cream,.132)
 for(const [x,z,a]of [[29.122,1199.673,pi],[29.318,1214.308,pi],
   [29.299,1233.091,pi],[42.969,1249.481,pi],[18.349,1246.817,-A],
   [15.591,1127.432,A],[31.591,1152.072,pi],[20.071,1153.176,0]])arrow(f.sub(x,z,a))
 for(const [x,z]of [[32.689,1244.19],[33.506,1142.56],[34.269,1163.213],[18.133,1195.15]])
  grate(f.sub(x,z),l)
}

function serviceDoor(q,l){
 q.box(0,1.257,.046,1.127,2.273,.096,pine,M.PLANK,29)
 q.front(0,1.236,.107,.994,2.189,sage,M.METAL)
 if(l){
  q.front(0,1.747,.121,.681,.687,0x39484b,M.GLASS)
  q.box(.368,1.063,.161,.051,.271,.071,bronze,M.METAL)
  sconce(q,l,-.814,2.056)
 }
}

function maintenance(f,l,g){
 const north=1203.641,step=1217.954,south=1235.038,axis=18.525,width=5.791
 const x1=axis-width/2,x2=axis+width/2
 if(g){
  g.rect(f,axis,(north+south)/2,width,south-north)
  g.rect(f,18.591,1236.919,5.164,1.578)
  return
 }
 const options={over:1.213,verge:1.06,finish:stain,wall:M.VERTICAL_SIDING,paint:painted,
  soffit:stain,color:0x745e50,roof:M.ROOF,thickness:.127,tails:true}
 const upper=f.sub(axis,(north+step)/2)
 upper.box(0,1.437,0,width,2.754,step-north,block,M.BRICK,15)
 upper.box(0,3.903,0,width+.047,2.186,step-north+.015,stain,M.VERTICAL_SIDING,15)
 upper.box(0,2.853,0,width+.31,.195,step-north+.216,painted,M.PLANK,63)
 ridge(upper,l,width+.047,step-north+.015,4.996,5.87,options)
 for(const s of both){
  const q=upper.sub(s*(width/2+.024),0,-s*A)
  for(let j=0;j<4;j++){
   const u=(j-1.5)*3.312
   metalLight(q,l,u,3.436,.026,1.818,1.002,2,.756,pine,0x51575d,M.WINDOW)
   if(j===2)serviceDoor(q.sub(u,0),l)
   else metalLight(q,l,u,1.416,.01,1.662,.767,2)
  }
  if(l)for(const u of [-6.85,6.78])q.pole(u,.15,.129,4.854,.052,metal,M.METAL,.047,6)
 }
 const end=f.sub(axis,north-.009,pi)
 metalLight(end,l,0,3.59,.042,2.902,.911,3)
 if(l)serviceDoor(end.sub(1.616,0),l)
 const store=f.sub(axis,(south+step)/2)
 const length=south-step
 ridge(store,l,width,length,2.477,3.198,{...options,over:1.079,verge:.932,ends:1})
 store.box(-width/2,1.275,0,.15,2.409,length,block,M.BRICK,15)
 store.box(0,1.275,length/2,width,2.409,.147,block,M.BRICK,15)
 store.box(0,1.337,0,1.582,2.539,length-.261,0x584b3d,M.VERTICAL_SIDING,15)
 for(let i=0;i<4;i++){
  const u=(i+.5)*length/4+step
  const face=f.sub(x2,u,-A)
  face.front(0,1.314,0,length*.25,2.286,0x545f59,M.FENCE,[64,0,65.924,1.017])
  for(let j=0;j<2;j++){
   const r=(j-.5)*2.133
   for(const v of [-1.041,1.041])face.box(r+v,1.303,.041,.057,2.374,.066,painted,M.METAL,15)
   for(const h of [.197,1.236,2.438])face.box(r,h,.049,2.142,.072,.071,metal,M.METAL)
   if(l)face.beam([r-1.013,.235,.058],[r+1.013,2.391,.058],.043,.052,metal,M.METAL)
   if(l===2){
    face.box(r,.646,-1.159,1.528,1.029,1.013,j?0x526456:0x584f48,M.METAL,31)
    face.box(r,1.189,-1.159,1.595,.136,1.082,0x313c39,M.METAL)
   }
  }
  face.box(length/8,1.287,.017,.146,2.417,.171,stain,M.PLANK,15)
  if(l){
   const west=f.sub(x1-.08,u,A)
   metalLight(west,l,0,1.634,.031,1.579,.58,2)
  }
 }
 // Short returns of timber, locking rails and a vent at the service end.
 const back=f.sub(axis,south+.075)
 for(const k of both){
  back.box(2.705*k,1.262,.527,.164,2.321,1.033,painted,M.PLANK)
  back.box(1.271*k,.866,1.896,2.324,1.387,1.347,0x3a5347,M.METAL,31)
  back.box(1.271*k,1.606,1.896,2.418,.134,1.416,0x414442,M.METAL)
  if(l)for(const j of both)back.pole(1.271*k+.848*j,2.473,.127,.283,.122,metal,M.METAL,.119,6)
 }
 if(l){
  back.front(0,2.676,.026,1.029,.262,0x292e2c,M.METAL)
  for(let j=0;j<3;j++)back.box(0,2.593+j*.081,.057,1.078,.036,.078,metal,M.METAL)
 }
}

function verges(f,l,g){
 const beds=[
  [10.951,1131.398,10.951,1166.725,1.306,2],
  [11.722,1167.631,11.722,1188.706,1.046,0],
  [12.397,1168.158,12.397,1188.722,1.67,2],
  [16.214,1133.52,32.949,1133.62,.65,1],
  [36.012,1136.699,36.131,1142.491,.583,0],
  [11.826,1204.111,11.826,1238.131,1.873,2],
  [13.054,1205.616,13.054,1235.988,1.04,0],
  [36.83,1198.773,36.83,1229.96,1.227,2],
  [33.35,1237.031,35.668,1236.244,.864,1],
  [15.498,1253.574,38.204,1253.574,.86,2],
  [22.525,1235.994,25.106,1235.994,.477,1]
 ]
 for(const [j,[x,z,X,Z,h,t]]of beds.entries())hedge(f,l,g,x,z,X,Z,h,51591+34*j,t)
}
// The school bike map marks one bay beside the gym and one off
// Kellogg. Place hoops against a single wall, clear of the through walk.
export const rackRows=[[93.127,1143.691,10,1],[109.154,1236.942,7,-1]]
function racks(f,l,g,[x,z,n,side]){
 for(let j=0;j<n;j++){
  const q=f.sub(x,z+j*.948,side>0?0:pi,.169)
  const c=j===2?0xb56b36:j===5?0x4a616d:j===7?0x833337:0
  if(g)g.rect(q,0,.107,c?1.812:.716,c?.497:.079,.042)
  else if(l)hoop(q,l,c)
  else{
   for(const s of both)q.box(s*.328,.351,0,.067,.712,.067,metal,M.METAL,15)
   q.box(0,.729,0,.721,.076,.067,metal,M.METAL)
  }
 }
}
function service(b,l,g){
 const f=new Frame(b)
 parking(f,l,g)
 maintenance(f,l,g)
 verges(f,l,g)
}
export function emersonLots(b,_,l){service(b,l,null)}
export function cycleParking(b,row,l){racks(new Frame(b),l,null,row)}
export function serviceWalls(g){
 service(null,0,g)
 for(const row of rackRows)racks(new Frame(null),0,g,row)
}
