// 2454, 2456 and 2458 on the inside of Ash and Jacaranda. The main
// green awning runs past the upper floor. Behind it, two low projecting
// roofs frame a narrowing planted court hidden by the roof survey.
import {M,pi} from './palette.js'
import {ring,facet} from './willowApproachCraft.js'
import {site,edge,sash,serviceDoor,conduit,ventilator} from './calBirchJoinery.js'
import {cal} from './calBirchPlan.js'
import {sign} from './atlas.js'
import {courtyard} from './calWestGrantNorthStudioYard.js'

const ivory=0xe6dfd0,warm=0xd6c9ae,soffit=0xa69982,dark=0x303734
const bottle=0x264c3d,green=0x234636,lip=0x476046,iron=0x87877e,moss=0x9a967f
const blue=0x465a56,cream=0xded2be,bronze=0x4a4d42
const brick=0x9d624a
const front=f=>f.sub(-10.284,66.498,-pi/2)
const west=[-47.404,57.206,-34.351,57.206,-34.351,60.893,-31.733,60.893,-31.733,68.043,-45.792,68.043,
 -45.792,60.719,-47.404,60.719]
const east=[-28.109,55.653,-10.284,55.653,-10.284,66.498,-11.542,66.498,-11.542,66.951,
 -19.106,66.951,-19.106,69.153,-28.109,69.153]

// A change in width is a real end face on the roof. Keep the stepped
// bargeboards and shadow at each end of the rear extension.
function folded(f,runs,c,trim,walls,y0){
 let last
 const deck=.134
 for(let [x,X,y,Y,z,Z]of runs){
  const h=u=>y+(Y-y)*(u-x)/(X-x)
  const fascia=(u,v,U,V)=>{
   f.b.quad(f.p(u,h(u)-deck,v),f.p(U,h(U)-deck,V),f.p(U,h(U),V),f.p(u,h(u),v),trim,M.PLANK)
  }
  facet(f,[x,z,X,z,X,Z,x,Z],h,c,M.TIN,deck,soffit)
  fascia(X,z,x,z)
  fascia(x,Z,X,Z)
  if(last){
   if(last[4]!==z)fascia(x,z,x,last[4])
   if(last[5]!==Z)fascia(x,last[5],x,Z)
  }else fascia(x,z,x,Z)
  if(runs.at(-1)[1]===X)fascia(X,Z,X,z)
  // Split the wall at each fold, tucking its upper edge into the
  // soffit. A single flat strip would leave daylight at the ridge.
  for(let i=0;i<walls.length;i+=2){
   const j=(i+2)%walls.length
   let a=walls[j],b=walls[i],v=walls[j+1],V=walls[i+1]
   if(a===b){
    if(a<x||a>=X)continue
   }else{
    if(Math.min(a,b)>=X||Math.max(a,b)<=x)continue
    a=Math.max(x,Math.min(X,a))
    b=Math.max(x,Math.min(X,b))
   }
   f.b.quad(f.p(a,y0,v),f.p(b,y0,V),f.p(b,h(b)-.089,V),f.p(a,h(a)-.089,v),cream,M.STUCCO)
  }
  last=[x,X,y,Y,z,Z]
 }
}

function hood(q,l){
 const start=-.783,end=11.623,w=end-start
 const n=l?9:5
 for(let i=0;i<n;i++){
  const p=j=>{
   const t=(.5*j/n)*pi
   return [2.481+.617*Math.cos(t),.167+1.18*Math.sin(t)]
  }
  const [y,z]=p(i),[h,Z]=p(i+1)
  const v=(x,Y,d)=>q.p(x,Y,d)
  q.b.quad(v(start,y,z),v(start,h,Z),v(end,h,Z),v(end,y,z),i%3===1?green:bottle,M.METAL)
  q.b.quad(v(start,y-.049,z),v(end,y-.049,z),v(end,h-.049,Z),v(start,h-.049,Z),0x163f32,M.METAL)
  for(let x of [start,end])q.b.tri(q.p(x,2.433,.169),q.p(x,y,z),q.p(x,h,Z),bottle,M.MATTE)
 }
 q.box((end+start)/2,2.426,1.322,w+.082,.134,.072,bottle,M.METAL,31)
 if(!l)return
 q.box((start+end)/2,2.516,1.365,w+.023,.039,.039,lip,M.METAL)
 for(let i=0;i<=10;i++){
  const x=start+w*i/10
  q.pipe([x,2.291,.064],[x,2.411,1.313],.021,dark,M.METAL,.023,5)
  q.pipe([x,2.541,.148],[x,2.389,1.193],.022,dark,M.METAL,.021,5)
 }
}

function shutters(q,l){
 const x=4.619,y=4.447,z=.591
 q.box(x,y,z,1.446,1.986,.101,0x695e50,M.PLANK)
 q.front(x,y,z+.054,1.369,1.934,0x86877b,M.BLINDS)
 if(l)for(let i=0;i<18;i++){
  const u=x+(i-8.5)*.074
  q.front(u,4.455,z+.061,.063,1.886,i%3===2?0x9a9c90:0x908f83,M.MATTE)
 }
 for(let s of [-1,1]){
  const a=x+s*1.048
  q.box(a,y,.644,.641,1.985,.109,green,M.PLANK)
  if(!l)continue
  for(let t of [-1,1])q.box(a+t*.292,y,.692,.059,1.949,.045,bottle,M.PLANK)
  for(let i=0;i<28;i++)q.front(a,3.554+i*.066,.701,.514,.041,i%3===0?0x315445:0x2d5141,M.PLANK)
  for(let i of [-1,0,1])q.box(a,4.449+i*.934,.704,.609,.065,.033,bottle,M.PLANK)
 }
 q.box(x,3.437,.651,1.428,.067,.191,cream,M.PLANK)
 if(!l)return
 q.pipe([.042,3.204,.629],[1.578,3.204,.629],.018,iron,M.METAL,.018,6)
 q.pipe([1.551,3.188,.629],[1.602,3.614,.629],.019,iron,M.METAL,.019,6)
 q.box(1.598,3.636,.631,.079,.091,.081,dark,M.METAL)
}

function ash(f,l){
 const q=front(f),w=10.845
 edge(q,0,0,w,0,.088,2.964,ivory)
 for(let [u,d]of [[.642,1.281],[6.816,8.026]]){
  q.box(u,.317,.062,d,.413,.16,brick,M.BRICK,15)
  q.box(u,.531,.106,d+.015,.076,.182,0xb17758,M.BRICK,31)
 }
 for(let u of [3.791,5.787,7.728,9.682]){
  q.front(u,1.469,.092,1.681,1.818,bronze,M.METAL)
  q.front(u,1.451,.104,1.558,1.706,blue,M.BLINDS)
  if(l){
   q.box(u,1.476,.126,.047,1.827,.071,bronze,M.METAL,15)
   q.box(u,2.051,.135,1.67,.042,.076,bronze,M.METAL,15)
  }
 }
 const door=q.sub(2.011,0)
 door.front(0,1.217,.139,1.237,2.183,bottle,M.PLANK)
 door.front(.011,1.486,.156,.886,1.335,0x344a42,M.WINDOW)
 for(let s of [-1,1])door.box(s*.612,1.336,.168,.092,2.409,.109,dark,M.PLANK)
 door.box(.353,1.134,.166,.069,.192,.037,bronze,M.METAL)
 door.box(.353,1.139,.196,.034,.041,.069,iron,M.METAL)
 door.box(.305,1.139,.232,.133,.036,.032,iron,M.METAL)
 sign(door,0,2.216,.165,.427,.111,'2458',0xe9dac1,'Sans',620)
 q.front(5.7145,4.333,.559,9.707,2.923,ivory,M.STUCCO)
 q.box(5.728,2.918,.271,9.696,.154,.598,soffit,M.PLANK,32)
 q.box(5.733,5.993,.752,9.971,.171,.879,0xc6bdab,M.PLANK,47)
 q.box(5.768,6.119,1.189,10.768,.111,.157,bottle,M.METAL)
 shutters(q,l)
 hood(q,l)
}

function tower(f,l){
 // The high roof slopes slightly down at both verges. The back
 // projects over the west end of the workroom.
 const x=-21.925,t=-9.725
 const north=55.93,south=65.637
 edge(f,t,north,x,north,2.84,5.7945,ivory)
 edge(f,x,south,t,south,2.842,5.7945,cream)
 edge(f,x,north,x,south,2.834,5.7945,warm)
 const profile=[[-22.217,-18.375,5.95,6.374,55.367,67.16],
 [-18.375,-13.824,6.374,6.414,55.367,67.16],
 [-13.824,-11.382,6.414,6.401,55.367,67.16],
 [-11.382,-9.036,6.401,6.197,55.367,66.009]]
 folded(f,profile,0xc1b8a8,bottle,[x,north,t,north,t,south,x,south],5.7945)
 const side=f.sub(-15.523,55.637,pi)
 side.box(0,.303,.008,10.528,.369,.102,brick,M.BRICK,15)
 for(let i of [-2.867,.161,3.164]){
  side.box(i,1.586,.031,1.629,1.476,.104,0x594f40,M.METAL)
  side.front(i,1.595,.087,1.517,1.364,0x526058,M.BLINDS)
  if(l)side.box(i,1.396,.122,1.574,.055,.077,bronze,M.METAL)
 }
 side.box(.027,2.804,.146,10.561,.216,.492,bottle,M.METAL)
 if(!l)return
 f.pole(-13.864,62.271,6.31,1.578,.022,iron,M.METAL,.016,5)
 for(let i=0;i<4;i++)f.pipe([-14.523+.064*i,7.714-.232*i,62.265],[-13.225-.051*i,7.714-.232*i,62.265],.011,iron,M.METAL,.011,4)
 f.box(-19.25,6.404,61.859,.372,.663,.384,0x8f8879,M.METAL,31)
 f.box(-19.25,6.743,61.859,.455,.083,.431,0x655f54,M.METAL,31)
}

// 2454 faces a small forecourt. The lower numbered west entrance is
// recessed still further, beyond the narrow canopy of street planting.
function doors(q,l,width,number){
 q.front(0,1.436,-.619,width,2.691,0x473e35,M.STUCCO)
 // The two doorways sit back behind short square jambs. Roof and
 // doorway widths follow different portions of the alley survey.
 const t=q.sub(0,-.317)
 edge(q,-1.789,0,-1.789,-.378,.113,2.646,warm)
 edge(q,1.789,-.378,1.789,0,.113,2.646,warm)
 q.box(0,2.672,-.206,3.585,.112,.437,soffit,M.PLANK,32)
 sash(t,l,[-1.781,-.522,.467,1.771],{frame:bottle,fill:warm,base:.154,sill:.596,head:2.658,
  transom:2.245,doors:[1],blind:0x4c5652,clear:true,width:.06,lock:1})
 sign(t,-.031,2.453,.074,.568,.173,number,0xeedfcc,'Serif',500,4)
 t.box(0,2.769,.543,width+.216,.134,1.361,green,M.METAL,51)
 t.box(0,2.738,1.237,width+.291,.193,.114,bottle,M.METAL)
 if(l)for(let u of [-1.62,1.623]){
  t.beam([u,2.282,.073],[u,2.712,1.128],.069,.076,iron,M.METAL)
  t.box(u*.817,2.669,.317,.179,.047,.193,0xe0d4ac,M.GLOW)
 }
}

function workshops(f,l,g){
 if(g){
  const entry=(wall,u)=>{
   const z=wall[1],a=u-1.789,b=u+1.789,d=z+.246
   g.poly(ring(f,[wall[0],z,a,z,a,d,b,d,b,z,...wall.slice(2)]))
  }
  entry(west,-43.631)
  entry(east,-24.963)
  return
 }
 const shed=(p,h,skip)=>{
  for(let i=0;i<p.length;i+=2){
   const j=(i+2)%p.length
   if(skip.includes(i/2))continue
   edge(f,p[j],p[j+1],p[i],p[i+1],.087,h,i%4?cream:warm)
  }
 }
 shed(west,2.964,[0])
 shed(east,2.964,[0,1])
 const north=f.sub(-24.963,55.653,pi)
 edge(north,-3.152,0,3.146,0,2.645,2.964,warm)
 edge(north,-3.152,0,-1.789,0,.087,2.645,ivory)
 edge(north,1.789,0,3.146,0,.087,2.645,ivory)
 edge(f,-10.284,55.653,-21.811,55.653,.087,2.964,ivory)
 doors(north,l,3.629,'2454')
 const deep=f.sub(-43.631,57.206,pi)
 edge(deep,-1.789,0,1.789,0,2.642,2.964,cream)
 edge(deep,-9.28,0,-1.789,0,.087,2.964,cream)
 edge(deep,1.789,0,3.773,0,.087,2.964,cream)
 doors(deep,l,3.617,'2456')
 const westSide=f.sub(-47.414,58.967,pi/2)
 serviceDoor(westSide,l,0,.136,1.204,2.203,0x726958,true)
 conduit(f.sub(-45.811,62.166,pi/2),l,.011,1.533,2.947)
 folded(f,[
  [-47.545,-46.053,3.237,3.348,56.952,60.841],
  [-46.053,-43.316,3.348,3.428,56.952,68.458],
  [-43.316,-37.679,3.428,3.463,55.402,68.458],
  [-37.679,-34.179,3.463,3.394,55.402,68.458],
  [-34.179,-31.217,3.394,3.203,60.69,68.458]
 ],0xa39d8c,moss,west,2.964)
 folded(f,[
  [-28.753,-22.101,3.296,3.44,55.408,69.327],
  [-22.101,-18.97,3.44,3.417,55.408,69.327],
  [-18.97,-11.11,3.417,3.329,55.408,67.103],
  [-11.11,-10.069,3.329,3.182,55.408,66.681]
 ],0xbcb299,iron,east,2.964)
 for(let x of [-45.168,-41.417])f.pole(x,57.124,.092,3.271,.043,iron,M.METAL,.042,7)
 const court=f.sub(-28.151,62.313,pi/2)
 for(let z of [-3.44,.184,3.773]){
  court.front(z,1.688,.021,2.523,1.246,bronze,M.PLANK)
  court.front(z,1.682,.032,2.371,1.099,0x50625c,M.WINDOW)
  if(l)for(let x of [-.473,.478])court.box(z+x,1.682,.051,.047,1.102,.069,iron,M.METAL)
 }
 ventilator(f,l,-33.726,3.357,64.768,1.258,2.14,.392)
 f.box(-33.821,3.615,63.226,.748,.607,1.607,0x8d8b82,M.METAL,31)
 f.box(-33.678,3.659,62.761,1.322,.363,.712,0xa09e90,M.METAL,31)
 for(let [x,z]of [[-39.541,58.99],[-44.137,63.93],[-25.693,64.415]]){
  f.pole(x,z,3.212,.614,.123,0x918f7e,M.METAL,.114,7)
  f.pole(x,z,3.793,.101,.227,moss,M.METAL,.098,7)
 }
 ash(f,l)
 tower(f,l)
}

export const studio=site(44743,(b,r,l)=>{
 const f=cal(b)
 workshops(f,l)
 courtyard.draw(f,l)
},(g,f)=>{
 workshops(f,0,g)
 courtyard.block(g,f)
},courtyard.grade,courtyard.extent)
