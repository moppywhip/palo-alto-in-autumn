// 421 faces the lane with a shallow green cap and a pair of full-depth
// parking recesses. The setback is several metres deeper at the west end.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {cal} from './calBirchPlan.js'
import {site,sash,guard,ventilator} from './calBirchJoinery.js'
import {facet,skirt,ring,span} from './willowApproachCraft.js'
import {yard} from './calGrantSouthPaving.js'
import {fleet} from './calWestGrantParking.js'
import {kitchen,annex,laneCars} from './calWestGrantNorthLane.js'

const white=0xe4e0d7,trim=0x2a514b,teal=0x31534d,steel=0x888680,rail=0xa79e8f
const drive=.142,w=17.746,opening=11.151,returnWall=17.496
const parked=fleet([[-65.697,60.624,pi/2+.022,4,0xccd3ca,drive]])
const walk=[
 [[-67.831,55.141,-49.237,55.291,-49.273,64.316,-67.747,64.281],drive,0x948c7d,M.CONCRETE],
 [[-49.449,55.269,-47.716,55.271,-47.772,70.13,-49.913,70.146],.135,0x80786c,M.ROAD],
 [[-49.499,65.568,-47.647,65.581,-47.7,68.921,-49.582,68.909],.157,0x6e543a,M.SOIL]
]
const lamp=[-49.115,57.213],seat=[-52.082,58.002]

function doorway(q,l,x,y,windowLeft){
 const t=q.sub(x,0)
 t.front(-.583,1.419,-.34,2.291,2.76,0x787567,M.STUCCO)
 t.front(-.583,1.451,-.318,2.188,2.117,0x45443d,M.MATTE)
 sash(t,l,[-.557,.557],{doors:[0],base:y,sill:y,head:2.494,transom:0,frame:trim,width:.066,clear:true,blind:0x30403c,kick:.093})
 if(windowLeft)sidelight(t.sub(-1.202,-.119),l)
 if(!l)return
 t.box(0,2.711,.049,.687,.147,.149,0x59605a,M.METAL)
 t.front(0,2.69,.125,.582,.072,0xf6eac7,M.GLOW)
 t.front(.165,1.733,.006,.227,.303,0xe2dbc9,M.MATTE)
 for(let j=0;j<5;j++)t.front(.164,1.811-j*.031,.009,j===0?.127:.173,j?.009:.019,0x746957,M.MATTE)
}

function sidelight(window,l){
 window.front(0,1.669,-.03,.747,1.537,0x334440,M.WINDOW)
 for(let s of [-1,1]){
  window.box(.368*s,1.681,.062,.065,1.616,.19,0xccc6b9,M.STUCCO,3)
  window.box(0,1.678+.752*s,.067,.765,.065,.203,0xd7d0c4,M.STUCCO)
 }
 window.front(-.006,1.689,.001,.651,1.427,0x394945,M.WINDOW)
 if(!l)return
 for(let j=0;j<10;j++)window.front((j-4.5)*.061,1.704,.003,.009,1.41,j%3?0x4d5e56:0x576158,M.FABRIC)
}

function meters(q,l){
 for(let [x,y,d]of [[.431,1.39,.362],[.967,1.582,.42],[1.418,1.242,.427]]){
  q.box(x,y,.141,d,.628,.219,steel,M.METAL)
  q.front(x,y,.258,d-.036,.584,0x9e9c8e,M.METAL)
  q.disk(x,y+.138,.261,.119,.119,0x5e625e,M.METAL,10)
  if(!l)continue
  q.disk(x,y+.138,.264,.084,.084,0xadb9b2,M.CHROME,10)
  q.pipe([x,y+.249,.184],[x,3.161,.184],.032,steel,M.METAL,.032,6)
  q.front(x,y-.141,.27,.119,.045,0xe6d091,M.MATTE)
  q.pipe([x,.14,.091],[x,y-.291,.096],.029,steel,M.METAL,.029,6)
 }
 q.box(.612,.651,.119,1.091,.139,.104,steel,M.METAL)
}

function laneLight(f,l,g){
 if(g)return g.post(f,...lamp,.122)
 const p=f.sub(...lamp,pi)
 p.pole(0,0,.121,7.517,.073,rail,M.METAL,.046,8)
 p.pole(0,0,.14,1.523,.156,0xb7ae9d,M.CONCRETE,.149,7)
 p.box(0,2.211,0,.336,.567,.257,0xaca899,M.METAL)
 p.front(0,2.208,.132,.302,.483,0x9a958a,M.METAL)
 p.pipe([0,7.369,0],[.038,7.811,.826],.052,rail,M.METAL,.048,7)
 p.pipe([.038,7.811,.826],[.09,7.982,1.627],.047,rail,M.METAL,.043,7)
 p.box(.093,7.934,1.911,.309,.17,.711,0x9f9d95,M.METAL)
 p.box(.09,7.844,1.936,.281,.107,.493,0xf3e6c8,M.GLOW)
 if(!l)return
 p.front(0,2.276,.135,.129,.054,0xf4c75f,M.MATTE)
 for(let j=0;j<4;j++)p.front(0,2.089+.021*j,.137,.156,.008,0x686859,M.MATTE)
 for(let s of [-1,1])p.pole(s*.194,.062,.14,.763,.035,rail,M.METAL,.035,6)
}

function chair(f,l,g){
 const q=f.sub(...seat,pi+.21)
 if(g)return g.rect(q,0,0,.452,.501,.043)
 q.box(0,.599,0,.431,.062,.46,0x4f3b28,M.PLANK)
 q.box(0,.895,-.221,.437,.387,.054,0x664b34,M.PLANK)
 if(l)for(let i=0;i<5;i++)q.front((i-2)*.074,.894,-.193,.021,.295,0x322c24,M.PLANK)
 for(let i of [-1,1])for(let j of [-1,1]){
  const x=.177*i,z=.187*j
  q.pipe([x*1.126,drive,z*1.192],[x,j<0?1.071:.611,z],.019,trim,M.METAL,.017,5)
 }
}


function gate(q,l){
 q.box(0,1.537,0,.564,.371,.03,0xb9b9ac,M.METAL)
 q.front(0,1.547,.019,.518,.309,0x7c412b,M.METAL)
 if(l){
  sign(q,0,1.602,.024,.468,.065,'PRIVATE PARKING',0xf1e4cd,'Sans',759,1)
  sign(q,0,1.501,.025,.428,.046,'TENANTS ONLY',0xf1e4cd,'Sans',674)
 }
}

function masonry(q,l,length,door){
 const H=3.594
 for(let [a,b]of [[0,door-1.619],[door-1.618+.838,door-.588],[door+.584,length]]){
  if(a>=b)continue
  q.front((a+b)/2,(H+.065)/2,0,b-a,H-.065,white,M.STUCCO)
  if(l===2)for(let j=0;j<16;j++)q.front((a+b)/2,.228+j*.205,.002,b-a,.006,0xd4cfc5,M.STUCCO)
 }
 q.front(door-1.1995,.465,0,.839,.861,white,M.STUCCO)
 q.front(door-1.1995,3.006,0,.839,1.177,white,M.STUCCO)
 q.front(door-.002,3.049,0,1.172,1.09,white,M.STUCCO)
 doorway(q,l,door,.152,true)
}

function front(q,l){
 const p=q.sub(0,-.687)
 masonry(p,l,opening,3.187)
 meters(p,l)
 for(let x of [3.976,6.556,9.143,11.088]){
  p.box(x,1.855,.064,.126,3.456,.114,trim,M.PLANK,15)
  p.box(x,3.342,.103,.15,.116,.152,0x213e3b,M.METAL)
  if(l)p.box(x,.339,.069,.171,.353,.151,0x62736c,M.METAL)
 }
 p.front(3.253,2.921,.019,.584,.301,0xd9d3c3,M.STUCCO)
 sign(p,3.254,2.918,.032,.457,.224,'421',0x283d36,'Sans',661,3)
 gate(p.sub(10.18,.026),l)
 const inside=q.sub(opening,-6.171)
 const load=(returnWall-opening)/2
 for(let shift of [-1,1])inside.front(load+shift*(load*.5+.301),1.827,0,load-.602,3.573,0xd4cdc0,M.STUCCO)
 inside.front(load,3.055,0,1.204,1.122,0xd4cdc0,M.STUCCO)
 doorway(inside,l,load,.152,false)
 const side=q.sub(opening,-.687,-pi/2)
 masonry(side,l,5.484,3.024)
 sidelight(side.sub(4.902,.042),l)
 q.sub(returnWall,.044,pi/2).front(-3.1075,1.82,0,6.215,3.531,0xc7c3b6,M.STUCCO)
 const width=w-returnWall
 q.front(w-width*.5,1.98,.048,width,3.913,white,M.STUCCO)
 q.front(.131,1.879,.046,.257,3.724,white,M.STUCCO)
 q.sub(.261,-.324,-pi/2).front(0,1.837,0,.734,3.577,0xd7d2c6,M.STUCCO)
 for(let x of [12.675,15.953]){
  q.box(x,3.54,-3.196,.234,.077,1.32,0x918f87,M.METAL)
  q.box(x,3.493,-3.196,.173,.037,1.274,0xf8edcb,M.GLOW)
 }
 q.box(8.888,3.79,.041,17.287,.346,.176,trim,M.METAL)
 q.box(8.888,3.828,.132,17.271,.06,.039,0x477068,M.METAL)
 q.box(8.886,3.664,.128,17.288,.027,.041,0x193b37,M.METAL)
 if(l){
  for(let i=0;i<10;i++){
   const x=.391+1.878*i
   q.box(x,3.566,-.295,.044,.076,.589,0xddd7ca,M.PLANK,47)
  }
  q.box(14.327,3.572,-.313,6.34,.054,.09,0xd3cabc,M.METAL)
  q.pipe([.263,3.441,-.141],[.263,.302,-.141],.055,0xc1bcae,M.METAL,.052,6)
  q.box(.291,.293,-.104,.116,.107,.192,0x817e72,M.METAL)
 }
}

function structure(f,l,g){
 const q=f.sub(-49.754,57.924,pi+.007273),d=-12.201,D=-12.534
 chair(f,l,g)
 laneLight(f,l,g)
 if(g){
  g.poly(ring(q,[0,.043,.244,.043,.244,-.658,opening,-.658,opening,-6.161,returnWall,-6.161,returnWall,.043,w,.043,w,D,9.971,D,0,d]))
  guard(g,q,.343,-.348,1.665,-.48,.078)
  parked.occupy(g)
  return
 }
 front(q,l)
 const roof=[-.023,.039,w+.025,.039,w+.022,D-.041,9.975,D-.041,-.022,d-.043]
 const high=(x,z)=>3.921-.0081*z
 facet(q,roof,high,0xb8b4a5,M.ROOF,.316,0xd2cfc3)
 skirt(q,roof,high,.329,0xbcb8a8,M.STUCCO)
 const side=span(q,w,.04,w,D)
 side.front(0,1.974,0,side.len,3.881,white,M.STUCCO)
 side.box(0,3.991,0,side.len+.076,.16,.171,0xebe5da,M.STUCCO)
 side.disk(-5.256,2.421,.013,.324,.324,0xeae5d6,M.METAL,16)
 side.disk(-5.256,2.421,.017,.293,.293,0x982d1e,M.METAL,16)
 side.front(-5.256,2.421,.021,.511,.097,0xe9dfd1,M.METAL)
 if(l){
  sign(side,-5.256,2.569,.023,.252,.079,'DO NOT',0xfbe9dc,'Sans',718)
  sign(side,-5.256,2.267,.026,.283,.079,'ENTER',0xfbe9dc,'Sans',718)
 }
 if(l===2)for(let j=0;j<17;j++)side.front(0,.204+j*.205,.003,side.len,.006,0xd3cec3,M.STUCCO)
 const alley=q.sub(0,0,pi/2)
 alley.front(-6.097,1.881,0,12.217,3.732,0xd3cdc1,M.STUCCO)
 sash(alley.sub(-6.684,.071),l,[-1.123,0,1.123],{base:1.359,sill:1.359,head:2.542,frame:teal,width:.054,transom:0,blind:0x6b7267,clear:true})
 const a=span(q,w,D,9.971,D),b=span(q,9.971,D,0,d)
 for(let wall of [a,b])wall.front(0,1.883,0,wall.len,3.735,0xc3bdaf,M.STUCCO)
 q.box(0,3.891,-6.081,.18,.267,12.301,0xd7d1c5,M.STUCCO,31)
 for(let x of [opening+.177,14.351,returnWall-.181])q.flat(x,drive+.004,-2.955,.073,5.914,0xcfc6b3,M.WHITELINE)
 if(l){
  for(let x of [1.966,5.955,10.115,14.404])q.flat(x,drive+.003,1.301,.017,2.526,0x786f62,M.CONCRETE)
  q.flat(8.769,drive+.006,.379,17.523,.018,0x716e66,M.CONCRETE)
  ventilator(q,l,6.332,3.956,-7.836,1.066,1.142,.415)
 }
}

const plaza=yard(walk,structure),grounds=[plaza,kitchen,annex]
const extent=plaza.extent.map((a,i)=>(i<2?Math.min:Math.max)(a,kitchen.extent[i],annex.extent[i]))
const grade=(x,z)=>plaza.grade(x,z)??kitchen.grade(x,z)??annex.grade(x,z)
export const jacaranda=site(67554,(b,r,l)=>plaza.draw(cal(b),l),(g,f)=>{
 for(let q of grounds)q.block(g,f)
},grade,extent)
jacaranda.extra=(w,insert)=>{
 laneCars.park(w)
 parked.park(w)
 kitchen.add(insert)
 annex.add(insert)
}
