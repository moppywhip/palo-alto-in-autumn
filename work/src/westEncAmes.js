import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,atan2,hypot,abs,max,min,round,ceil,blend,tint,rng,cream,rail,coal,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver,iron,paper,bronze,door,pane,barnLamp,archBand} from './millwork.js'
import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'
import {bush,pots,tuft,bed} from './garden.js'
import {perimeter,grating,strip,cap} from './westJoinery.js'
import {village,villagePos,villageLocal,villagePolygon,villageAngle} from './villagePlan.js'
import {surface,drive,driverFoot,visit,curb,trace,streetBay,pointSign} from './westEncPlan.js'
import {chalk,sandstone,lime,quoin,travertine,umber,copper,pink,fall,darkClay,orangeTile,brick,sepia,dark,bronzed,dove,trim,shadow,green,teal,cool,gray,brass,black,sage,moss,olive,jade,soil,darkBlue,ocean,water,pool,plaster,light,pale,terrace,post,lead,creamTile,oliveDrab,westFacing,eastFacing,Y,roofArea,casement,clinicEaves,course,clinicWall,services,turret,archPass,clinicEntry,medicalCross} from './westEncMed.js'

// The bell-shaped beds are split by the two walks through Urban Lane
// Plaza. Their broad concrete rims form a sequence of seats beneath the
// trellises. All four beds have their own flower and hedge pattern.
const heart=[36.59,-245.641]
const petal=[
 [36.116,-254.801,33.846,-254.764,30.752,-253.047,28.441,-250.872,27.963,-249.661,36.461,-246.871],
 [27.151,-246.98,26.906,-244.211,27.516,-241.141,28.29,-239.301,29.378,-238.422,34.146,-244.414],
 [31.032,-236.782,31.726,-236.039,34.965,-234.845,38.314,-234.848,39.626,-235.221,36.197,-242.531],
 [38.192,-244.609,42.141,-236.318,44.382,-237.876,46.034,-240.718,46.733,-244.557]
]
const plaza=surface([19.434,-239.083,19.356,-237.893,21.911,-234.558,24.616,-231.833,32.612,-227.948,39.664,-227.507,47.389,-230.956,51.047,-235.217,52.81,-241.986,47.121,-245.266,42.134,-249.318,36.606,-255.482,32.283,-256.212,27.442,-254.286,22.003,-249.926],.167,0xc88a78,M.CONCRETE)
const plazaPath=surface([10.463,-240.548,22.516,-239.817,25.468,-231.564,13.164,-218.669,10.977,-221.298,22.332,-232.799,20.443,-235.499,10.286,-235.371],.156,0xc88a75,M.CONCRETE)
const aBase=[-27.684,-220.962,2.579,-221.386,2.539,-220.694,11.423,-220.786,10.824,-253.279,-28.182,-252.871]
const amesWalk=surface([
 -31.315,-220.003,-28.851,-218.097,2.167,-218.364,9.164,-217.318,13.746,-220.783,13.409,-257.342,8.116,-258.465,
 -30.86,-257.537,-31.433,-252.917
],.169,0xcebaa2,M.CONCRETE)
const porte=surface([-5.448,-224.281,-5.923,-217.951,3.265,-217.783,10.997,-214.21,15.486,-210.341,23.907,-210.347,22.149,-214.404,11.773,-221.213,8.917,-223.168],.176,0xc9a28a,M.TERRAZZO)
const driveA=surface([
 -45.69,-258.777,-38.921,-258.371,-38.875,-238.669,-49.737,-238.381,-50.444,-220.428,-43.959,-218.901,-34.051,-219.443,
 -33.825,-252.697,-36.612,-256.616,-36.969,-261.769,-45.65,-261.277
],.147,0x817e77,M.ROAD)
const plain=0xd8ab94,reed=0x879179,concrete=0xb78270,earth=0x6f493b,rose=0xb02f48
const rock=0xb49081,metal=0x735844,taupe=0xc9b2a3,woodLight=0x9a775b,capGray=0xbcafa1
const hA=12.632
const petals=petal.map(p=>surface(p,.548,earth,M.SOIL))
const pt=(r,a)=>[heart[0]+r*cos(a),heart[1]+r*sin(a)]
const sweeps=[
 [3.993,2.786,12],[2.548,2.371,3],
 [2.175,.187,18]
]
function arc(radius,start,end,n){
 return Array.from({length:n+1},(_,i)=>pt(radius,start+(end-start)*i/n)).flat()
}
const curved=sweeps.map(([a,A,n])=>{
 const loop=[...arc(17.817,a,A,n),...arc(14.942,A,a,n)]
 const wall=arc(14.908,a,A,n),screen=arc(17.193,a,A,n)
 return {loop,wall,screen,n,a,A,ground:surface(loop,.571,earth,M.SOIL)}
})
const through=surface([10.844,-218.713,2.384,-218.261,-29.833,-217.945,-35.127,-215.993,-35.478,-220.119,-28.31,-221.73,-.194,-221.882,7.178,-221.737],.158,0xc9977d,M.CONCRETE)
const amesPaving=[porte,amesWalk,plaza,through,plazaPath,driveA]
// Preserve the side of the existing public stalls that is occupied.
export function amesHeight(x,z){
 for(let s of amesPaving){let h=s.at(x,z);if(h!==null)return h}
 return null
}
const sidePiers=[[16.798,-240.264],[16.872,-234.842],[21.219,-240.347],[21.33,-234.713]]
const frontPier=[[-1.053,-218.121],[2.608,-218.239],[6.21,-217.339],[9.862,-215.718],[13.347,-213.606],[16.018,-211.412]]
const postsA=[[-28.751,-218.584],[-27.217,-218.621],[-24.987,-218.546],[-21.297,-218.591],[-17.579,-218.661],[-13.902,-218.714],[-10.176,-218.732],[-6.553,-218.844],[-2.822,-218.914]]
const seatPattern=[[2,2],[2,4],[2,8],[2,9],[0,2],[0,10],[1,1]]
const plazaSide=(f,k,j)=>{
 let e=edge(curved[k].wall,j)
 return f.sub(e.cx,e.cz,e.a+pi)
}
export function amesFoot(g,r){
 if(r[0]!==58975)return false
 const f=village(null)
 g.poly(villagePolygon(aBase),.103)
 for(let [x,z]of sidePiers)g.rect(f,x,z,.401,.399)
 for(let [x,z]of frontPier)g.rect(f,x,z,.52,.51)
 for(let [x,z]of postsA)g.post(f,x,z,.201)
 for(let {loop,a,A,n}of curved){
  g.poly(villagePolygon(loop),.174)
  for(let j=0;j<=n;j+=3)g.post(f,...pt(14.404,a+(A-a)*j/n),.098)
 }
 for(let p of petal)g.poly(villagePolygon(p),.178)
 for(let [x,z]of [[-29.213,-247.132],[-29.063,-230.047],[-26.043,-254.574],[-3.296,-254.99],[-18.055,-254.896],[11.847,-246.171]])g.post(f,x,z,.528)
 g.rect(f,-37.637,-231.678,1.327,11.558)
 g.rect(f,-49.56,-228.336,.342,7.118)
 g.post(f,-36.327,-259.398,.102)
 g.post(f,-47.077,-242.564,.097)
 return true
}
export function amesGuests(dine,stand){
 const f=village(null)
 for(let [i,[k,j]]of seatPattern.entries()){
  const p=plazaSide(f,k,j)
  dine(p.sub(0,-.036,0,plaza.y),[23,27,22,35,20,30,29][i])
 }
 for(let [x,z,a,k]of [[24.499,-231.013,1.015,29],[24.165,-232.469,-.518,34],[35.875,-245.673,-.745,21],[17.711,-235.913,-1.373,26],[41.821,-245.968,.675,31],[1.733,-218.483,1.577,26],[-23.332,-219.169,.74,24],[-35.857,-227.914,1.054,22],[-25.283,-255.521,.656,26]]){
  stand(f.sub(x,z,a),k)
 }
}
// Grid below the curved beams and a trellis behind the roses.
function arbor(f,l,k,r){
 const {ground,loop,wall,screen,n,a,A}=curved[k]
 ground.draw(f.b)
 visit(f,loop,(p,w,i)=>{
  let rim=i<n?.312:.624
  p.box(0,.366,0,w+.1,.526,rim,concrete,M.CONCRETE)
  p.box(0,.641,0,w+.117,.091,rim+.036,post,M.CONCRETE)
  if(l&&i<n){
   p.box(0,.482,-.323,w+.049,.135,.034,pink,M.STUCCO)
   p.box(0,.586,-.339,w+.046,.034,.049,rock,M.STONE)
  }
 })
 for(let i=0;i<=n;i++){
  const u=a+(A-a)*i/n
  let q=f.sub(...pt(16.049,u),u-pi*.5)
  if(i%3===0||i===n){
   q.pole(0,.903,.551,2.568,.077,metal,M.METAL,.074,7)
   q.pole(0,-1.645,.178,2.949,.088,metal,M.METAL,.079,7)
   q.box(0,3.111,-.412,.161,.218,3.472,umber,M.PLANK)
   if(l)for(let s of [-1,1]){
    q.beam([0,2.629,s>0?.902:-1.648],[0,3.063,s>0?.394:-1.086],.069,.071,metal,M.METAL)
   }
  }
  if(i===n)continue
  let from=(u+u+(A-a)/n)*.5
  let p=f.sub(...pt(16.317,from),from-pi*.5)
  // Narrow circular slats above the seat with a shaded path inside.
  for(let j=0;j<6;j++){
   const radius=14.331+j*.534
   const v=f.sub(...pt(radius,from),from-pi*.5)
   v.box(0,3.236,0,2*radius*sin((a-A)*.5/n)+.07,.207,.107,reed,M.PLANK)
  }
  let w=2*17.182*sin((a-A)*.5/n)
  const t=f.sub(...pt(17.138,from),from-pi*.5)
  if(l)for(let z=0;z<4;z++)t.box(0,1.195+.438*z,.031,w+.052,.063,.077,reed,M.PLANK)
  if(l)for(let v=0;v<4;v++){
   let angle=u+(A-a)*v/(4*n)
   let t=f.sub(...pt(17.123,angle),angle-pi*.5)
   t.box(0,1.829,0,.033,2.481,.051,0x74745c,M.PLANK)
   p.box(w*(v/4-.5),3.143,-.321,.055,.101,3.118,0xa09b80,M.PLANK)
  }
  let c=r.pick([0x547030,0x4e6637,0x3f612e,0x5e7748]),flower=i%3===0?0xd38caa:i%3===1?0xb94b43:0xe8cfc1
  bush(p,0,.547,.287,.897,r.b(1.058,1.733),c,r,l,flower)
  bush(p,.466,.565,-.576,.647,r.b(.418,.581),c,r,l,0xeccbc8)
  if(l)tuft(p,-.671,.537,-.565,.699,.658,0x85904e,r)
 }
}
function blossomBeds(f,l){
 plaza.draw(f.b);plazaPath.draw(f.b)
 const r=rng(3685)
 for(let [k,d]of petal.entries()){
  const c=[0x829c69,0x506942,0x7a822f,0x426847][k],color=[0xca5c57,0xe3b4ba,0xdbc2db,0xe7464e][k]
  petals[k].draw(f.b)
  let C=[0,0]
  for(let i=0;i<d.length;i+=2){C[0]+=d[i]*2/d.length;C[1]+=d[i+1]*2/d.length}
  visit(f,d,(p,w,i,e)=>{
   p.box(0,.389,0,w+.141,.455,.337,concrete,M.CONCRETE)
   p.box(0,.63,0,w+.168,.081,.421,plain,M.CONCRETE)
   let n=max(1,round(w/.845))
   for(let j=0;j<n;j++){
    let x=e.x+e.dx*(j+.5)/n,z=e.z+e.dz*(j+.5)/n
    let pad=r.b(.274,.436)
    x+=(C[0]-x)*pad;z+=(C[1]-z)*pad
    bush(f,x,.557,z,.579,r.b(.344,.723),c,r,l,r()>.22?color:0)
    if(l&&j%2===0)tuft(f,x+.061,.522,z+.04,.578,.794,olive,r)
   }
  })
  for(let i=0;i<7;i++)bush(f,C[0]+r.b(-.929,.929),.517,C[1]+r.b(-.923,.923),.73,r.b(.616,.836),tint(c,r.b(.779,1.145)),r,l,r.pick([0xe3b5b7,0xe58679,0xe5cdaa]))
 }
 for(let i=0;i<curved.length;i++)arbor(f,l,i,r)
 for(let [s,t,n]of [[4.073,.071,32]])for(let j=0;j<n;j++){
  let a=s+(t-s)*(j+.5)/n
  const p=f.sub(...pt(12.481,a),a-pi*.5)
  p.flat(0,.174,0,1.591,.175,0xd9a58f,M.CONCRETE)
  if(l)p.flat(.774,.176,0,.022,3.114,0xaa6f5e,M.CONCRETE)
 }
}
function canopyEast(f,l){
 const v=f.sub(10.921,-237.593,-.02)
 v.box(3.601,3.248,0,7.605,.42,6.354,travertine,M.STUCCO)
 v.box(3.576,3.498,0,7.781,.127,6.571,quoin,M.STONE)
 for(let s of [-1,1]){
  v.box(3.59,3.47,s*3.329,7.922,.227,.112,umber,M.PLANK)
  v.box(8.145,3.125,s*2.693,6.771,.205,.213,umber,M.PLANK)
 }
 for(let [x,z]of sidePiers){
  f.box(x,1.689,z,.374,3.063,.374,sandstone,M.STUCCO)
  f.box(x,.462,z,.417,.708,.417,pink,M.STUCCO)
  f.box(x,2.947,z,.484,.213,.497,quoin,M.STONE)
 }
 for(let j=0;j<12;j++)v.box(7.663+j*.331,3.234,.022,.095,.124,5.751,reed,M.PLANK)
 if(l)for(let x of [1.181,4.184,6.687])v.pole(x,0,2.957,.096,.131,light,M.GLOW,.105,9)
}
function amesWing(f,l){
 const Q=0xe9ddc2
 roofArea(f,aBase,hA,0xbab394)
 visit(f,aBase,(q,w,i)=>{
  if(i===0){
   clinicWall(q,w,l,{h:hA,courseY:8.356,middle:5.026,top:9.639,start:4.012,n:9,base:0xc5ad91,wall:Q,ground:false,cuts:[[12.842,3.433,2.966]]})
   for(let j=-4;j<=3;j++)casement(q,j*3.399+.208,.892,1.124,1.625,l,j+4,false,travertine)
   clinicEntry(q.sub(12.842,0),3.433,l,'Ames Building',.052,2.966)
   return
  }
  if(i===1||i===2)return
  if(i===3){
   q=q.sub(4.274,0)
   w-=8.548
   clinicWall(q,w,l,{h:hA,courseY:8.364,middle:5.012,top:9.612,start:4.012,n:7,wall:Q,ground:false,cuts:[[-4.216,3.124,2.798]]})
   for(let j=0;j<4;j++)casement(q,j*3.224-.093,.941,1.226,1.743,l,j+4,false,travertine)
   clinicEntry(q.sub(-4.216,0),3.124,l,'Ames Building',.064,2.798)
   casement(q,-9.433,1.038,1.224,1.799,l,7,true,travertine)
   return
  }
  clinicWall(q,w,l,{h:hA,courseY:8.289,middle:4.885,top:9.507,start:4.025,n:i===4?12:10,base:0xc1a68e,wall:Q,ground:false,cuts:i===4?[[9.778,2.702]]:[[-10.246,2.474],[10.246,2.474]]})
  if(i===4){
   for(let j=-5;j<=5;j++)if(j!==3)casement(q,j*3.27,.879,1.094,1.584,l,j+6,false,travertine)
   clinicEntry(q.sub(9.778,0),2.702,l,'',.144)
  }else{
   for(let j=-4;j<=4;j++)if(j%3!==0)casement(q,j*3.45,1.007,1.233,1.877,l,j+7,false,travertine)
   for(let j of [-1,1])clinicEntry(q.sub(j*10.246,0),2.474,l,'',.146)
   q.box(0,1.56,.035,2.165,2.814,.177,gray,M.METAL)
   if(l)for(let j=0;j<9;j++)q.box(0,.917+j*.179,.121,1.949,.094,.132,lead,M.METAL)
  }
 })
 turret(f.sub(6.992,-225.27,-.0147),8.754,9.029,16.354,l,[0,1,2,3])
 services(f.sub(-8.422,-237.504,-.013),13.784,12.233,hA,14.456,l,0xc1bcaa,3)
 if(l){
  const R=rng(645967)
  for(let [x,z]of [[-29.213,-247.132],[-29.063,-230.047],[-26.043,-254.574],[-3.296,-254.99],[-18.055,-254.896],[11.847,-246.171]])pots(f,x,z,R,l,1.452,0xcb6552,.167)
 }
 canopyEast(f,l)
}
function southWalk(f,l){
 for(let [x,z]of postsA){
  const p=f.sub(x,z)
  p.pole(0,0,.131,.941,.17,0xa5a196,M.CONCRETE,.175,11)
  p.pole(0,0,1.016,.087,.182,capGray,M.STONE,.174,11)
 }
 for(let [i,[x,z]]of frontPier.entries()){
  let q=f.sub(x,z)
  q.box(0,1.598,0,.395,2.859,.398,sandstone,M.STUCCO)
  q.box(0,.554,0,.481,.773,.481,pink,M.STUCCO)
  q.box(0,2.897,0,.554,.204,.594,quoin,M.STONE)
  if(!i)continue
  let [X,Z]=frontPier[i-1],p=f.sub((x+X)*.5,(z+Z)*.5,atan2(z-Z,x-X)),w=hypot(x-X,z-Z)
  p.box(0,3.119,-1.693,w+.457,.299,4.057,0xb98b67,M.STUCCO)
  p.box(0,3.112,.34,w+.552,.49,.203,travel,M.STUCCO)
  p.box(0,3.371,.31,w+.588,.065,.277,quoin,M.STONE)
  if(l)p.pole(0,-1.493,2.868,.075,.111,light,M.GLOW,.103,10)
 }
}
const travel=0xcbb497
function amesDrive(f,l){
 const R=rng(3433)
 f.flat(-37.655,.162,-231.621,1.261,11.418,earth,M.SOIL)
 for(let s of [-1,1])f.box(-37.663+.666*s,.19,-231.613,.087,.173,11.689,capGray,M.CONCRETE)
 for(let j=0;j<13;j++){
  bush(f,-37.637,.181,-236.788+j*.871,.576,R.b(.467,.886),R.pick([moss,sage,olive]),R,l)
  if(l&&j%2===0)tuft(f,-37.911,.169,-236.662+j*.87,.518,.669,moss,R)
 }
 f.box(-49.56,.242,-228.336,.299,.353,7.111,capGray,M.CONCRETE)
 for(let x of [-36.327,-47.077]){
  let p=f.sub(x,x>-40?-259.398:-242.564,x>-40?pi:0)
  p.pole(0,0,.127,2.223,.046,gray,M.METAL)
  p.box(0,2.133,0,.611,.691,.071,lead,M.METAL)
  p.front(0,2.133,.039,.581,.654,dove)
  p.front(0,2.316,.046,.524,.219,teal)
  sign(p,0,2.316,.057,.456,.148,'PARKING',dove,'Sans',636)
  sign(p,0,2.029,.058,.38,.198,'↓',teal,'Sans',694)
 }
 if(!l)return
 for(let x of [-41.307,-35.949])pointSign(f,x,-235.941,x<-38?-pi*.5:pi*.5,.157,dove,.718)
 for(let j=0;j<7;j++)f.flat(-39.731,.161,-224.639-.712*j,3.788,.353,creamTile,M.WHITELINE)
 for(let j=0;j<7;j++)f.flat(-40.672,.157,-257.847+j*.389,6.324,.164,stripePaint,M.WHITELINE)
}
const stripePaint=0xe8e2d2
export const amesSite={
 58975(b,r,l){
  const f=village(b)
  for(let s of [amesWalk,porte,driveA,through])s.draw(b)
  amesWing(f,l)
  southWalk(f,l)
  amesDrive(f,l)
  blossomBeds(f,l)
 }
}
