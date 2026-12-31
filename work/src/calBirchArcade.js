// Street line under the long white return, 350 to 330. The roof rises
// abruptly a few metres in from the parapet on all four sides.
import {seatPlan,meze as seating} from './calBirchSeats.js'
import {M,pi,tint} from './palette.js'
import {sign} from './atlas.js'
import {ring} from './willowApproachCraft.js'
import {northLot,parkingNorth} from './calBirchLots.js'
import {espresso} from './cookware.js'
import {cal,rowWest as x,rowEast as X} from './calBirchPlan.js'
import {dark,ink,metal,paper,site,conduit,ventilator,serviceDoor,sash,room,blade,edge,panel} from './calBirchJoinery.js'

const street=-13.51,glass=-14.156,outer=-11.648,back=-38.643
const lip=5.381,lintel=5.059,H=7.174,ivory=0xeae2d2,grey=0xbcb9b2
const jambs=[[x,46.812],[51.51,51.764],[56.69,56.928],[62.871,63.173],[69.161,69.469],[74.026,X]]
function walls(g,f){
 seatPlan(cal(null),0,g,seating)
 const p=[]
 for(let [a,b]of jambs)p.push(a,glass,a,street,b,street,b,glass)
 p.push(X,back,x,back)
 g.poly(ring(f,p))
 parkingNorth(g,f)
}
function roof(f,l){
 const u=(x+X)*.5,v=(street+back)*.5,w=X-x,d=street-back
 const ring=(a,b,t)=>[[x+a,t,back+b],[x+a,t,street-b],[X-a,t,street-b],[X-a,t,back+b]]
 let last=ring(0,0,5.879)
 for(let body of [[1.034,2.453,6.035],[2.233,3.937,6.395],[3.775,5.572,6.91],[5.063,6.654,7.155],[12.021,7.397,7.465]]){
  const edge=ring(...body)
  for(let i=0;i<4;i++){
   const j=(i+1)%4
   f.b.quad(f.p(...last[i]),f.p(...last[j]),f.p(...edge[j]),f.p(...edge[i]),0xc3b9a6,M.TIN)
  }
  last=edge
 }
 f.flat(u,7.465,v,w-24.042,d-14.794,0xc7bfaa,M.TIN)
 for(let [a,b,y,r]of [[52.58,-30.52,7.087,1.18],[56.42,-26.67,7.26,.88],[64.203,-26.61,7.324,.675],[70.372,-25.254,6.929,.723],[52.373,-24.856,7.165,.735]])
  ventilator(f,l,a,y,b,1.064,1.193,r)
}
function canopy(f,l){
 // Two heights. A darker low edge covers the lash studio and coffee
 // counter. Four aiming lights per bay continue along the high fascia.
 const stop=56.812
 for(let [a,b,y,h,c,z]of [[x,stop,3.652,4.075,0x77564a,outer+.245],[stop,X,5.078,lip,ivory,outer]]){
  const w=b-a,u=(a+b)*.5
  f.box(u,(y+h)*.5,(glass+z)*.5,w-.016,h-y,z-glass,c,M.STUCCO,61)
  f.box(u,h-.006,z-.041,w+.011,.046,.116,tint(c,1.064),M.TIN,29)
  panel(f,a,b,h,H,street,a===x?0xcdbaa4:ivory)
  if(!l)continue
  for(let i=0;i<(a===x?8:12);i++){
   let v=a+w*(i+.5)/(a===x?8:12)
   f.box(v,y-.074,z-.554,.216,.167,.209,grey,M.METAL,47)
   f.box(v,y-.163,z-.554,.135,.022,.14,0xffe3be,M.GLOW,47)
  }
 }
 f.box((x+X)*.5,H,street-.057,X-x+.02,.089,.154,0xcec5b3,M.TIN,31)
}
function envelope(f,l){
 const rear=f.sub(X,back,pi)
 const y=6.354
 for(let [a,b]of jambs){
  const h=b<57?3.654:5.08
  f.box((a+b)*.5,h*.5,(street+glass)*.5,b-a,h,street-glass,b<57?0xc8bbaa:ivory,M.STUCCO,a===x?5:b===X?9:13)
 }
 edge(f,x,back,x,street,.009,y,0xdebda6)
 edge(f,X,street,X,back,.021,y,0xc8bba8)
 for(let [a,s]of [[x,-1],[X,1]]){
  const z=street-2.339
  edge(f,a,s<0?z:street,a,s<0?street:z,y,H,ivory)
  f.box(a-s*.084,y,(back+z)*.5,.179,.233,z-back,grey,M.TIN,28)
 }
 panel(rear,0,X-x,.023,y,0,0xcfc6b6)
 rear.box((X-x)*.5,y,-.123,X-x,.19,.258,grey,M.TIN,17)
 roof(f,l)
 canopy(f,l)
}
// On the service face, two short windows precede the red double panel.
// The exposed surface wiring steps around a bank of grey meter cabinets.
function service(q,l){
 for(let [u,w]of [[2.265,1.622],[4.141,1.681],[10.603,3.364],[15.641,3.129],[21.036,3.341],[25.721,2.977]]){
  q.front(u,4.627,.013,w+.119,1.494,0x756958,M.STONE)
  q.front(u,4.631,.021,w,1.382,u>20?0x64818c:u===10.603?0x86a1a4:0x646463,M.WINDOW)
  if(u>20){
   for(let s of [-1,1])q.box(u+s*w/6,4.629,.046,.049,1.394,.085,paper,M.METAL,29)
   q.box(u,4.434,.052,w/3,.045,.083,paper,M.METAL,29)
   if(l){
    q.front(u,4.198,.037,w/3-.049,.417,0x31434a,M.WINDOW)
    q.box(u,4.398,.111,w/3+.017,.021,.108,metal,M.METAL,61)
    q.box(u,3.902,.061,w+.156,.074,.152,ivory,M.STONE,61)
   }
  }else if(w>2){
   q.box(u,4.629,.036,.053,1.397,.073,metal,M.METAL,29)
  }else q.front(u+.261,4.755,.036,.884,1.131,0xb7b2a5,M.FABRIC)
 }
 serviceDoor(q,l,4.084,.136,1.108,2.413,0x90352a)
 serviceDoor(q,l,12.417,.141,.967,2.487,0x7c786f,true)
 serviceDoor(q,l,16.241,.143,1.153,2.508,0x715b48,true)
 serviceDoor(q,l,22.343,.141,1.015,2.343,0x555043)
 for(let u of [2.032,10.615,14.335,17.934,20.29,25.601]){
  const w=u<3?1.83:u<16?1.463:1.685
  q.front(u,1.882,.016,w+.14,1.57,0x6c5d4f,M.METAL)
  q.front(u,1.877,.024,w,1.413,0x43494b,M.WINDOW)
  if(l&&u<13)for(let i=-5;i<=5;i++)q.box(u+w*i*.088,1.896,.046,.026,1.49,.029,dark,M.METAL,15)
 }
 q.front(15.779,3.078,.073,2.192,.619,0x4b372e,M.STUCCO)
 sign(q,15.774,3.171,.079,1.799,.242,'ANATOLIAN',paper,'Serif',600,4)
 sign(q,15.785,2.932,.081,1.41,.139,'KITCHEN',paper,'Sans',600,5)
 conduit(q,l,7.179,2.21,3.179,.139)
 if(!l)return
 for(let i=0;i<4;i++){
  const h=3.293+i*.102
  q.pipe([5.934,h,.113],[21.366,h,.113],.024,i===3?dark:0x746551,M.METAL,.023,5)
 }
 for(let u of [6.112,12.006,21.247]){
  q.pole(u,.103,3.242,3.078,.053,0x857364,M.METAL,.048,7)
  q.box(u,3.332,.131,.197,.206,.183,0x867665,M.METAL)
 }
 for(let u of [.43,1.131]){
  q.pole(u,.272,.416,5.975,.043,metal,M.METAL)
  q.pipe([u,.514,.289],[u,.514,0],.033,metal,M.METAL,.033,6,false)
 }
 for(let i=0;i<17;i++)q.pipe([.401,.69+.326*i,.272],[1.166,.69+.326*i,.272],.021,metal,M.METAL,.021,5,false)
}
function lash(q,l){
 const mauve=0x926e76,rose=0xe4b6b4
 sash(q,l,[46.843,47.894,49.546,51.479],{sill:.337,head:3.643,doors:[0],num:350,frame:0x45372f,fill:0x8d7676,coating:.287})
 room(q,l,46.797,51.524,3.665,5.771,0xddbfb2,0xc6aaa0,M.TERRAZZO)
 panel(q,47.904,51.468,1.807,3.588,-.089,0x77535b,M.FABRIC)
 sign(q,49.673,2.276,.067,2.109,.337,'OMOMI',paper,'Serif',600,5)
 sign(q,49.673,2.019,.067,1.473,.117,'LASH & BEAUTY',paper,'Sans',600,3)
 if(!l)return
 for(let a of [48.432,50.162]){
  q.box(a,.399,-2.175,1.506,.477,.762,rose,M.FABRIC,31)
  q.box(a,.781,-2.511,1.501,.501,.217,mauve,M.FABRIC)
  for(let x of [-.684,.684])q.box(a+x,.671,-2.147,.134,.274,.671,mauve,M.FABRIC)
  q.front(a,1.83,-5.751,1.371,2.332,0xb29481,M.METAL)
  q.front(a,1.843,-5.744,1.249,2.202,0x605f5e,M.WINDOW)
  q.pole(a,-3.677,2.367,1.309,.021,metal,M.METAL)
  q.pole(a,-3.677,2.189,.193,.219,rose,M.FABRIC,.079,9)
  q.pole(a,-3.677,2.159,.038,.068,0xffe1ae,M.GLOW)
 }
 q.box(50.387,.623,-.428,1.586,.935,.489,mauve,M.PLANK,31)
 q.box(50.387,1.102,-.421,1.641,.064,.53,paper,M.STONE,31)
 if(l===2)for(let i=0;i<8;i++){
  let u=49.922+.129*i
  q.pole(u,-.421,1.129,.171,.042,i%2?rose:0xaa7443,M.MATTE,.039,6)
  q.pole(u,-.421,1.287,.059,.022,0xb48957,M.METAL,.021,6)
 }
}
function runner(q,l){
 const lime=0x94cb42,green=0x3c7b42
 room(q,l,51.754,56.704,3.67,5.844,0xb09a75,0x918573,M.CONCRETE)
 sash(q,l,[51.799,53.473,54.978,55.997,56.652],{sill:.263,head:3.624,doors:[2],frame:0x253128,fill:0x745938,coating:.269})
 panel(q,51.834,56.615,2.43,3.589,-.093,0x25241a,M.PLANK)
 blade(q,l,53.493,3.171,.094,2.981,.383,'ZombieRunner',lime,'Sans',true,740)
 blade(q,l,54.598,2.675,.088,1.981,.376,'Coffee',paper,'Sans',false,750)
 sign(q,55.582,3.368,.083,.513,.197,'344',paper)
 if(!l)return
 q.box(53.216,.619,-1.676,2.716,.914,.938,0x855333,M.PLANK,31)
 q.box(53.216,1.103,-1.674,2.816,.068,.984,0x39342e,M.STONE,31)
 for(let i=0;i<10;i++)q.front(52.02+i*.267,.629,-1.205,.136,.858,i%2?0x9f6341:0x935d37,M.STRIP_OAK)
 espresso(q,0,53.835,1.138,-1.689,metal)
 if(l===2){
  q.front(54.036,2.144,-5.831,3.992,1.436,dark,M.MATTE)
  for(let j=0;j<3;j++){
   const u=52.922+j*1.124
   sign(q,u,2.58,-5.817,.816,.176,['ESPRESSO','DRIP','ROASTS'][j],lime,'Sans',650,1)
   for(let k=0;k<5;k++)q.front(u-.046,2.248-k*.147,-5.817,.823-((k+j*2)%4)*.082,.029,paper)
  }
 }
 for(let i=0;i<6;i++){
  let u=52.067+i*.173,z=-1.517-i%2*.052
  q.box(u,1.278,z,.153,.285,.11,i%3===2?green:0xaa8457,M.MATTE,31)
  q.box(u,1.411,z,.154,.04,.078,0x624928,M.FABRIC,15)
  q.front(u,1.287,z+.057,.113,.116,i%2?green:paper,M.MATTE)
  if(l===2)q.disk(u,1.288,z+.061,.041,.041,i%2?paper:lime,M.MATTE,9)
 }
}
function anatolian(q,l){
 const walnut=0x654633,copper=0xbc7952,bronze=0x9a5d36
 sash(q,l,[56.961,58.413,59.82,60.788,61.771,62.833],{sill:.292,head:5.061,transom:2.652,doors:[2,3],frame:dark,num:340,coating:.31})
 room(q,l,56.911,62.884,5.082,7.681,0xa86946,0x715342,M.STRIP_OAK)
 q.box(59.899,3.664,.026,5.874,1.076,.283,walnut,M.PLANK,61)
 blade(q,l,59.903,3.783,.236,4.661,.503,'ANATOLIAN',0xc79362,'Serif',false,680,3)
 blade(q,l,59.902,3.406,.244,2.439,.235,'KITCHEN',0xd4b587,'Sans',false,595,6)
 if(!l)return
 for(let u of [57.877,59.844,61.87]){
  for(let z of [-2.887,-5.437]){
   q.pole(u,z,2.317,2.768,.016,dark,M.METAL,.015,5)
   q.pole(u,z,2.266,.187,.203,copper,M.METAL,.042,9)
   q.pole(u,z,2.022,.253,.177,0xffbb72,M.GLOW,.187,9)
   q.pole(u,z,1.939,.12,.035,bronze,M.CHROME,.187,9)
   if(l===2)for(let a of [-.156,-.051,.051,.156])q.front(u+a,2.147,z+.173,.012,.264,bronze,M.METAL)
  }
 }
 for(let u of [57.614,59.086,62.117]){
  for(let z of [-1.576,-4.204]){
   q.box(u,.179,z,.424,.04,.401,dark,M.METAL,31)
   q.pole(u,z,.196,.68,.049,dark,M.METAL,.046,6)
   q.box(u,.872,z,.978,.059,.674,0x976543,M.PLANK)
   for(let s of [-1,1]){
    q.box(u,.512,z+.514*s,.453,.246,.401,0x64412b,M.FABRIC,31)
    q.box(u,.642,z+.698*s,.452,.977,.069,walnut,M.PLANK,31)
    if(l===2)q.pole(u+s*.247,z,.904,.017,.122,paper,M.MATTE,.13,9)
   }
  }
 }
}
function spoke(q,l){
 const frosted=0xc5ceca
 const joints=[63.208,64.618,65.922,66.713,67.86,69.13]
 sash(q,l,joints,{sill:.173,head:3.943,transom:2.374,doors:[3],frame:0x838b88,num:334,coating:.266})
 room(q,l,63.145,69.183,4.927,6.418,0xe0ddcd,0xbdb6a6,M.TERRAZZO)
 panel(q,63.156,69.163,3.956,5.091,0,ivory)
 panel(q,63.234,65.883,2.414,3.912,-.057,0xc1c6c0,M.FABRIC)
 panel(q,67.893,69.089,1.807,2.339,-.045,frosted,M.MATTE)
 panel(q,67.903,69.082,.207,.793,-.046,frosted,M.MATTE)
 for(let [y,label]of [[2.076,'SPOKE'],[1.878,'& WEAL']])sign(q,67.342,y,.062,.884,.188,label,paper,'Sans',650,0)
 if(!l)return
 for(let [u,w]of [[63.942,1.178],[65.394,1.176],[68.465,1.113]]){
  q.box(u,1.652,-6.342,w,2.167,.136,paper,M.STUCCO,29)
  q.front(u,1.773,-6.264,w-.119,1.751,0x58686c,M.WINDOW)
  q.box(u,.975,-6.158,w+.026,.061,.325,0xb17951,M.PLANK,61)
  for(let z of [-1.625,-4.452]){
   q.pole(u,z,.161,.044,.311,metal,M.CHROME,.303,10)
   q.pole(u,z,.183,.414,.068,metal,M.METAL,.057,8)
   q.box(u,.662,z,.689,.156,.631,ink,M.FABRIC,31)
   q.box(u,.956,z-.283,.682,.461,.128,dark,M.FABRIC,31)
   for(let s of [-1,1]){
    q.box(u+.308*s,.837,z+.056,.084,.201,.508,ink,M.FABRIC,31)
    if(l===2)q.box(u+.309*s,.945,z+.055,.078,.019,.502,metal,M.CHROME,29)
   }
  }
 }
}
function abbey(q,l){
 const jade=0x36564f
 const joints=[69.502,70.583,71.729,72.811,73.995]
 sash(q,l,joints,{head:4.017,transom:2.374,doors:[0],num:330,sill:.158,frame:0x6b7772,coating:.372})
 room(q,l,69.452,74.041,4.072,5.092,0xbca384,0x9d856f)
 panel(q,69.451,74.03,4.023,5.12,0,ivory)
 for(let j=1;j<4;j++){
  let a=joints[j],b=joints[j+1]
  panel(q,a+.034,b-.034,.597,2.263,-.071,0xc3d2cd,M.MATTE)
  q.disk((a+b)*.5,1.617,-.065,.114,.114,jade,M.MATTE,11)
  q.disk((a+b)*.5,1.617,-.056,.076,.076,paper,M.MATTE,10)
 }
 sign(q,72.031,2.077,.054,1.387,.207,'ABBEY',jade,'Serif',650,4)
 if(!l)return
 q.box(71.708,.595,-2.49,2.694,.882,.733,0x947a60,M.PLANK,31)
 q.box(71.708,1.062,-2.484,2.787,.068,.87,metal,M.STONE,31)
 q.box(71.032,1.293,-2.511,.569,.402,.121,dark,M.METAL,31)
 q.front(71.73,2.213,-5.071,2.006,.932,0x956548,M.MATTE)
}
function draw(b,r,l){
 seatPlan(cal(b),l,null,seating)
 const f=cal(b),q=f.sub(0,glass),rear=f.sub(X,back,pi)
 parkingNorth(null,f,l)
 envelope(f,l)
 service(rear,l)
 lash(q,l)
 runner(q,l)
 anatolian(q,l)
 spoke(q,l)
 abbey(q,l)
}
export const arcade={...site(59423,draw,walls,northLot.grade,northLot.extent),extra:northLot.add}
