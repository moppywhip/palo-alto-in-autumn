import {fallen} from './leaf.js'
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
import {arrival,arrivalCars,arrivalWalls,arrivalGuests,arrivalHeight} from './westEncArrival.js'

// The long Lee wing steps north at the clock tower. Two taller blocks
// facing Urban Lane are joined only above head height, leaving a public
// arcade between the lane and the open-air East Plaza.
const A=westFacing,arcOrigin=[-5.052,-193.502],radius=25.482,arcSweep=1.138,arcCount=7
const arcPt=(j,r=radius)=>{
 const a=arcSweep*(j/arcCount-.5)
 return [arcOrigin[0]+r*cos(a),arcOrigin[1]+r*sin(a)]
}
const end=arcPt(arcCount),arcWall=Array.from({length:arcCount+1},(_,i)=>arcPt(i)).flat()
const leftArc=Array.from({length:arcCount+1},(_,i)=>arcPt(i,radius+3.367)).flat()
const leeTop=12.787,jamTop=12.235
const leeOutline=[
 -35.603,-129.936,72.427,-131.864,71.836,-163.562,64.209,-163.468,
 64.227,-171.095,54.123,-171.069,54.186,-165.748,30.479,-165.386,
 30.538,-171.036,31.698,-173.212,32.212,-175.231,32.061,-177.403,30.472,-180.322,
 ...end,24.502,-175.462,24.482,-171.256,16.981,-171.381,16.90,-165.328,-6.592,-165.573,
 -6.611,-165.98,-14.773,-165.832,-14.793,-164.875,-36.071,-164.502
]
const jFront=[...end,30.472,-180.322,30.076,-185.818,54.222,-186.021,
 54.268,-180.027,64.224,-180.063,64.041,-189.442,70.667,-189.613,
 73.931,-193.963,76.187,-198.581,77.194,-202.199,77.398,-205.114,76.935,-209.102,
 75.476,-213.712,72.478,-218.013,70.948,-220.872,24.839,-219.992,24.651,-211.114]
const jamplis=[...jFront,...arcWall.slice(0,-2)]
const arcade=surface([13.228,-207.786,22.943,-210.41,25.609,-196.385,25.454,-183.815,18.419,-177.158,12.317,-179.608,14.771,-184.519,15.658,-192.854],.195,0xc48165,M.TERRAZZO)
const easterly=surface([29.631,-164.722,29.626,-186.561,54.011,-186.472,54.128,-190.27,72.491,-190.07,77.434,-183.099,77.812,-163.281,54.782,-162.79],.185,0xc98576,M.TERRAZZO)
const clockPath=surface([-3.927,-164.863,17.734,-164.663,17.741,-171.056,24.916,-171.047,24.891,-176.229,15.687,-180.042,7.693,-172.783,2.372,-169.12],.166,0xb87a66,M.TERRAZZO)
// Swept walk from the Jamplis door into the red paving of Urban Lane
// Plaza. Put the joints, planting and collision height on the same curve.
const jamLine=[
 [47.894,-220.427],[47.824,-222.161],[47.461,-224.008],[46.341,-225.571],[44.92,-226.736],[43.704,-226.95],
 ...Array.from({length:14},(_,i)=>{
  const a=1.2494+.0804*i
  return [36.59+19.947*cos(a),-245.641+19.947*sin(a)]
 }),
 [21.92,-230.648],[20.248,-229.22]
]
const bayStrip=jamLine.map(([x,z],j,A)=>{
 const [a,b]=A[max(j-1,0)],[u,v]=A[min(j+1,A.length-1)]
 const angle=atan2(v-b,u-a),w=j<2?2.267-.337*j:1.438
 return {a:angle,edge:s=>[x-sin(angle)*s*w,z+cos(angle)*s*w]}
})
const gardenWalk=surface([...bayStrip.flatMap(r=>r.edge(-1)),...bayStrip.slice().reverse().flatMap(r=>r.edge(1))],.147,0xc99377,M.CONCRETE)
function jamplisWalk(f,l){
 gardenWalk.draw(f.b)
 const r=rng(5739)
 for(let j=0;j<bayStrip.length-1;j++){
  const A=bayStrip[j],B=bayStrip[j+1]
  const [a,b]=A.edge(-1),[c,d]=A.edge(1)
  f.sub((a+c)*.5,(b+d)*.5,A.a+pi*.5).flat(0,.151,0,hypot(c-a,d-b),.014,0x9d725d,M.CONCRETE)
  for(let s of [-1,1]){
   const [u,v]=A.edge(s),[x,z]=B.edge(s)
   const at=(j,m)=>{const [a,b]=j.edge(m);return f.p(a,.15,b)}
   const lo=s===1?.894:-1,hi=s===1?1:-.894
   f.b.quad(at(A,lo),at(A,hi),at(B,hi),at(B,lo),0xb26651,M.TERRAZZO)
   if(!l||j>=bayStrip.length-3)continue
   if(s<0||j<4){
    const [U,V]=A.edge(s*1.429)
    const X=(U+x)*.5,Y=(V+z)*.5
    bush(f,X,.019,Y,r.b(.31,.526),r.b(.289,.512),r.pick([0x777b3d,0x4e6238,0x68784a]),r,l,j%3===1?0xc15341:0)
    if(l===2)tuft(f,U,.016,V,.331,.481,r.pick([0xa68d51,0xbd8c3e]),r)
   }
   if(l===2)for(let k=0;k<9;k++){
    const t=r(),o=s*r.b(.088,k===0?.874:.226)
    const [X,Y,Z]=f.p(u+t*(x-u)+sin(A.a)*o,.155,v+t*(z-v)-cos(A.a)*o)
    fallen(f.b,X,Y,Z,0,r,0xd58923,r.b(.112,.193),false)
   }
  }
 }
}
const publicWalk=surface([-36.841,-131.165,71.819,-132.854,71.494,-164.119,74.899,-164.274,75.126,-128.448,71.321,-127.308,-35.877,-125.349],.145,0xc7b9a7)
const arborEast=[[66.527,-165.251,-pi/2],[67.902,-169.928,-1.297],[68.74,-174.21,-1.557],[68.346,-181.07,-1.776],[66.731,-186.736,-1.96],[65.454,-189.301,-1.882]]
const eastSeats=[[51.511,-170.662,pi,-1],[44.362,-170.637,pi,-1],[37.392,-170.513,pi,-1],[51.29,-180.786,0,1],[44.335,-180.809,0,1],[37.215,-180.661,0,1],[71.003,-170.599,A,1],[71.998,-179.516,A,1]]
const potsEast=[[34.118,-171.146],[52.198,-182.193],[52.597,-169.531],[34.216,-181.038],[73.042,-169.573],[74.011,-182.374]]
const bridge=f=>f.sub(58.487,-175.525,-pi/2)
const arches=[[-3.147,1.749],[0,3.338],[3.189,1.797]]
const springPosts=[[-4.278,.437],[-1.967,.591],[1.995,.599],[4.367,.479]]
const portals=[[-31.964,-168.188],[-26.894,-168.34],[-21.924,-168.469],[-16.886,-168.563],[-11.849,-168.569],[-6.935,-168.665],[-1.813,-168.723],[3.027,-169.333],[7.044,-171.475],[10.823,-174.939],[14.146,-179.214]]
export const gaulkeCars=arrivalCars
export function gaulkeHeight(x,z){
 return clockPath.at(x,z)??arcade.at(x,z)??easterly.at(x,z)??publicWalk.at(x,z)??gardenWalk.at(x,z)??arrivalHeight(x,z)
}
export function gaulkeFoot(g,r){
 const f=village(null)
 if(r[0]===59795){
  g.poly(villagePolygon([...jFront,...arcPt(0),...leftArc]),.109)
  for(let [x,z]of Array.from({length:arcCount+1},(_,j)=>arcPt(j)))g.post(f,x,z,.436)
  return true
 }
 if(r[0]!==58976)return false
 g.poly(villagePolygon(leeOutline),.111)
 const q=bridge(f)
 for(let [x,w]of springPosts)g.rect(q,x,-1.451,w,3.261,.052)
 for(let [x,z]of portals)g.rect(f,x,z,.737,.765)
 for(let v of arborEast)g.post(f,...v.slice(0,2),.184)
 for(let [x,z,a]of eastSeats)g.rect(f.sub(x,z,a),0,0,2.584,.633)
 for(let [x,z]of potsEast)g.post(f,x,z,.518)
 for(let [d,i]of [[leeOutline,6],[jFront,2]]){
  const e=edge(d,i),p=f.sub(e.cx,e.cz,e.a)
  for(let x of [-10.063,-4.097,2.021,8.071])g.post(p,x,2.222,.175)
 }
 arrivalWalls(g)
 return true
}
export function gaulkeGuests(dine,stand){
 const f=village(null)
 for(let i of [0,2,4,7]){
  let [x,z,a]=eastSeats[i]
  dine(f.sub(x,z,a,easterly.y),22+i)
 }
 stand(f.sub(38.254,-171.343,.76),33)
 stand(f.sub(64.716,-181.443,1.527),25)
 stand(f.sub(73.455,-171.399,-1.879),20)
 stand(f.sub(32.441,-182.499,2.148),24)
 stand(f.sub(18.588,-195.762,2.029),23)
 stand(f.sub(18.191,-197.214,.524),35)
 stand(f.sub(17.323,-187.317,-1.393),29)
 arrivalGuests(dine,stand)
}
function clinicService(p,l,doorName){
 let q=p.sub(0,.141)
 clinicEntry(q,3.189,l,doorName)
 q.box(0,3.081,.704,4.216,.207,1.987,umber,M.METAL)
 q.box(0,3.001,1.683,4.238,.328,.138,bronzed,M.METAL)
 for(let s of [-1,1]){
  q.pipe([1.742*s,3.15,1.584],[1.742*s,3.751,.01],.021,bronzed,M.METAL)
  if(l)q.pole(1.229*s,.983,2.935,.049,.095,light,M.GLOW,.099,8)
 }
}
function leeRear(p,w,l){
 clinicWall(p,w,l,{ground:false,n:33,base:0xd4bea2,ww:1.13,cuts:[0,5,8].map(j=>[(j-4)*11.721,3.189])})
 // Service side and marked entry of the long southern wing.
 for(let j=0;j<9;j++){
  let v=p.sub((j-4)*11.721,.147)
  if(j===0||j===5||j===8){
   clinicService(v,l,j===5?'Lee Building':'')
   continue
  }
  for(let k of [-1,1])casement(v,k*3.18,1.022,1.34,1.583,l,j+k,false,travertine)
  if(j===3||j===7){
   let q=v.sub(0,.08)
   q.box(0,1.542,0,3.318,2.693,.092,gray,M.METAL)
   for(let s of [-1,1]){
    q.box(s*.793,1.537,.065,1.54,2.553,.079,0xa9a799,M.METAL)
    if(l)for(let r=0;r<9;r++)q.box(s*.793,1.827+.108*r,.112,1.328,.058,.036,lead,M.METAL)
   }
  }else casement(v,0,.995,1.654,1.645,l,j,true,travertine)
 }
 if(l){
  for(let x of [-49.027,-36.522,-8.616,9.174,38.772,52.129]){
   let q=p.sub(x,.147)
   q.pole(0,0,.116,3.458,.061,trim,M.METAL)
   q.box(0,2.873,.119,.467,.137,.273,bronzed,M.METAL)
   q.box(0,2.786,.115,.384,.033,.22,light,M.GLOW)
  }
  p.box(-16.287,1.339,.149,1.587,1.87,.173,shadow,M.METAL)
  for(let i=0;i<3;i++){
   let q=p.sub(-16.811+i*.511,.249)
   q.box(0,1.23,0,.492,1.513,.076,gray,M.METAL)
   q.disk(0,1.556,.051,.122,.122,silver,M.METAL)
   q.disk(0,1.558,.064,.099,.099,bronzed,M.GLASS)
   q.pole(0,0,.169,.38,.049,steelTone,M.METAL)
  }
 }
}
const steelTone=0x7d8783
function eastPortico(q,w,l,entry=false){
 clinicWall(q,w,l,{ground:false,base:travertine,n:7,cuts:[[0,3.01]]})
 for(let x of [-8.798,-5.846,-2.927,2.927,5.846,8.798])casement(q,x,1.004,1.44,1.787,l,round(x)+7,true,travertine)
 clinicEntry(q,3.01,l,entry?'Jamplis Building':'Lee Building',.122)
 q.box(0,3.259,1.179,w+.149,.256,2.782,travertine,M.CONCRETE)
 q.box(0,3.306,2.563,w+.219,.332,.19,lime,M.STUCCO)
 for(let x of [-10.063,-4.097,2.021,8.071]){
  q.pole(x,2.222,.195,2.964,.149,post,M.STUCCO,.148,9)
  q.pole(x,2.222,2.92,.214,.232,sandstone,M.STONE,.236,9)
  q.pole(x,2.222,.152,.153,.234,sandstone,M.STONE,.223,9)
 }
 if(l)for(let j=0;j<8;j++){
  q.box((j-3.5)*2.904,3.091,1.422,.139,.089,.263,bronzed,M.METAL)
  q.box((j-3.5)*2.904,3.029,1.422,.115,.034,.216,light,M.GLOW)
 }
}
function eastBridge(f,l){
 const p=bridge(f)
 for(let [x,w]of springPosts){
  p.box(x,1.991,-1.461,w,3.669,3.277,travertine,M.STUCCO)
  p.box(x,.399,-1.429,w+.086,.455,3.386,pink,M.STUCCO)
  if(l)p.box(x,2.229,-1.416,w+.103,.157,3.382,quoin,M.STONE)
 }
 for(let [x,w]of arches){
  archPass(p.sub(x,.147),w,2.286,w>3?1.177:.971,3.808,3.244,l,travertine,quoin)
  p.box(x,3.742,-1.505,w,.133,3.288,sandstone,M.STUCCO)
  if(l)p.pole(x,-1.517,3.405,.095,.159,light,M.GLOW)
 }
 p.box(0,3.968,-1.561,8.931,.398,3.417,lime,M.STUCCO)
 // Open balustrades on either side of the crosswalk over the arcade.
 for(let side of [-1,1]){
  let q=p.sub(0,side>0?.081:-3.195,side<0?pi:0)
  q.box(0,4.271,.037,9.13,.418,.332,quoin,M.STONE)
  q.box(0,5.144,.051,9.133,.124,.233,sandstone,M.STONE)
  for(let i=-4;i<=4;i+=2)q.box(i,4.792,.033,.212,.758,.189,sandstone,M.STONE)
  if(l)for(let j=-21;j<=21;j++)q.box(j*.199,4.793,.05,.045,.631,.047,bronzed,M.METAL)
 }
}
function checking(f,l){
 let p=f.sub(43.311,-175.731,-.0137)
 // Diamond tiles stop at half diamonds along the border.
 const X=11.455,Z=8.739,A=X/6,B=Z/5
 p.flat(0,.188,0,X*2,Z*2,0xb9675a,M.TERRAZZO)
 for(let j=-5;j<=5;j++)for(let k=-6;k<=6;k++){
  let x=k*A,z=j*B
  if(j<5&&k<6){
   let c=(j+k)%3?0x8c9d9a:0x8b9996
   p.b.quad(p.p(x,.194,z+B*.5),p.p(x+A*.5,.194,z+B),p.p(x+A,.194,z+B*.5),p.p(x+A*.5,.194,z),c,M.TERRAZZO)
  }
  if(!l)continue
  if(j<5)p.flat(x,.196,z+B*.5,.017,B,0xc48974,M.TRAVERTINE)
  if(k<6)p.flat(x+A*.5,.196,z,A,.017,0xcd967f,M.TRAVERTINE)
 }
 for(let s of [-1,1]){
  p.flat(11.668*s,.198,0,.238,20.276,fall,M.TERRAZZO)
  p.flat(11.928*s,.198,0,.227,20.276,quoin,M.TERRAZZO)
  p.flat(0,.198,s*8.884,24.318,.241,creamTile,M.TERRAZZO)
 }
 p.box(0,.202,-8.912,23.164,.021,.194,0xa16649,M.STONE)
}
function eastPlaza(f,l){
 easterly.draw(f.b)
 eastBridge(f,l)
 checking(f,l)
 const R=rng(172793)
 for(let [i,[x,z,a]]of eastSeats.entries()){
  let q=f.sub(x,z,a)
  q.box(0,.596,0,2.593,.128,.636,0x84928d,M.TERRAZZO)
  for(let s of [-1,1]){
   q.box(s*.842,.369,0,.241,.389,.554,0x72807b,M.TERRAZZO)
   if(l)q.box(s*.843,.22,.025,.32,.071,.668,quoin,M.STONE)
  }
 }
 for(let [x,z]of potsEast)pots(f,x,z,R,l,1.42,R.pick([0xd184b4,0xd998bb,0xc45646]),.191)
 for(let j=0;j<arborEast.length;j++){
  let [x,z,a]=arborEast[j],p=f.sub(x,z,a)
  p.pole(0,0,.184,2.8,.162,post,M.STUCCO,.162,11)
  p.pole(0,0,.165,.115,.199,fall,M.STUCCO,.203,11)
  p.pole(0,0,2.865,.222,.224,clayTile,M.STONE,.248,11)
  if(j===0)continue
  const [u,v]=arborEast[j-1],mid=f.sub((u+x)*.5,(v+z)*.5,atan2(z-v,x-u))
  const d=hypot(x-u,z-v)
  mid.flat(0,.193,-.445,d+.085,4.019,fall,M.TERRAZZO)
  for(let k=-2;k<=2;k++)mid.box(0,3.12,k*.799,d+.324,.161,.107,umber,M.PLANK)
  for(let k=0;k<ceil(d/.386);k++)mid.box(-d/2+.086+k*.386,3.243,0,.14,.169,3.953,oliveDrab,M.PLANK)
 }
}
const clayTile=0xb47857


function westArcade(f,l){
 arcade.draw(f.b)
 const R=rng(48551)
 for(let i=0;i<arcCount;i++){
  const e=edge(arcWall,i),p=f.sub(e.cx,e.cz,e.a),u=edge(leftArc,i)
  const q=f.sub(u.cx,u.cz,u.a)
  const center=i===3
  p.box(0,7.757,-.408,e.w+.052,7.963,.831,skyWhite,M.STUCCO)
  p.box(0,11.976,-.228,e.w+.055,.409,.512,chalk,M.STUCCO)
  p.box(0,3.964,-1.782,e.w+.487,.341,3.714,lime,M.STUCCO)
  p.box(0,4.056,.018,e.w+.049,.426,.173,plaster,M.STUCCO)
  course(p,e.w,7.439,lime,.119)
  clinicEaves(p,e.w,jamTop,l,8.08,.699,lime,false)
  archPass(p.sub(0,.045),e.w-.717,2.14,1.561,3.976,.836,l,sandstone,lime,.144)
  const wall=f.sub(...arcPt(i),e.a)
  wall.box(0,2.16,-.318,.751,4.052,.931,sandstone,M.STUCCO)
  wall.box(0,2.124,-.331,.838,.249,1.041,lime,M.STUCCO)
  wall.box(0,.487,-.278,.826,.67,.969,post,M.STUCCO)
  wall.box(0,.858,-.286,.851,.107,1.092,quoin,M.STUCCO)
  if(i===arcCount-1){
   const r=f.sub(...end,e.a)
   r.box(0,2.032,-.289,.784,3.893,.93,sandstone,M.STUCCO)
   r.box(0,.508,-.241,.84,.731,.96,fall,M.STUCCO)
  }
  // Dark glass across the upper atrium and small flanking windows.
  if(i>=1&&i<=5){
   const x=0,w=e.w-.266
   pane(p,x,w,8.417,10.539,4,bronzed,M.WINDOW,l,.052,9.879,.052,0x91a4a8)
   p.box(0,8.349,.065,w+.128,.138,.249,quoin,M.STONE)
   if(l){
    for(let x of [-1.662,-.715,.202,1.267])p.front(x,10.159,.108,.679,.163,0x9c9477,M.BLINDS)
    p.box(0,10.693,.153,w+.195,.143,.341,chalk,M.STUCCO)
   }
  }else casement(p,.042,8.537,1.211,1.84,l,i)
  casement(p,0,4.793,1.168,1.641,l,i+8)
  if(l){
   p.disk(0,3.912,.119,.174,.174,0x936b53,M.STONE,13)
   p.disk(0,3.919,.14,.114,.114,quoin,M.STONE,12)
   p.pole(0,-1.369,3.55,.257,.044,bronzed,M.METAL)
   p.pole(0,-1.369,3.405,.199,.131,glowGlass,M.GLOW,.148,9)
   for(let z of [-1.752,-2.317])p.box(0,3.733,z,e.w+.051,.105,.126,travel,M.STUCCO)
  }
  const sideShade=center?0xbeb0a5:0xcab897
  room(q,u.w+.193,3.883,4.981,0xc9ac85,sideShade,chalk,.201)
  if(center||i===2||i===4){
   entry(q,0,.033,u.w-.227,3.273,bronzed,l,'',true,2.25,.194)
   q.front(0,1.277,.108,u.w-.283,.122,dove)
   q.front(0,2.761,.128,u.w-.302,.683,teal)
   if(center){
    medicalCross(q,-1.588,2.754,.151,.55)
    sign(q,.223,2.761,.165,3.061,.397,'MAIN ENTRANCE',dove,'Fraunces',640,2)
   }else sign(q,0,2.752,.175,3.177,.336,'Sutter Health',dove,'Sans',626)
   if(l){
    q.front(1.353,1.742,.112,.502,.641,dove)
    q.front(1.347,1.929,.121,.431,.114,teal)
    for(let j=0;j<4;j++)q.front(1.353,1.527+.076*j,.126,.36,.021,gray)
    q.flat(0,.207,.518,3.686,.881,0x414846,M.FABRIC)
   }
  }else glazing(q,0,u.w-.178,.578,3.519,4,bronzed,l,.05,2.581,.062,.473)
  q.box(0,3.585,0,u.w+.029,.373,.203,plaster,M.STUCCO)
  q.box(u.w*.5-.071,1.879,.016,.231,3.451,.234,sandstone,M.STUCCO)
  if(!center&&i!==2&&i!==4)q.box(0,.411,0,u.w,.421,.171,sandstone,M.STUCCO)
  if(!l)continue
  let t=q.sub(.236,-3.51)
  if(center||i===4){
   counter(t,3.774,1.273,.741,0x986544,sandstone,M.PLANK,.19)
   for(let X of [-1.174,.371])tablet(t,X,.061,1.304,l)
   t.box(-.327,2.364,-1.168,2.884,.832,.154,teal,M.STONE)
   sign(t,-.322,2.385,-1.077,2.377,.422,'Registration',dove,'Sans',628)
  }else{
   for(let j=0;j<3;j++){
    let s=t.sub((j-1)*.87,1.381)
    s.box(0,.717,0,.674,.156,.658,0x577579,M.FABRIC)
    s.box(0,.958,-.287,.686,.549,.142,0x577579,M.FABRIC)
    for(let u of [-1,1]){
     s.box(u*.332,.461,0,.047,.584,.499,bronzed,M.METAL)
     s.box(u*.322,.848,.026,.061,.082,.636,umber,M.PLANK)
    }
   }
   t.box(-.136,2.128,-1.182,2.651,1.321,.12,trim,M.PLANK)
   t.front(-.136,2.158,-1.109,2.453,1.141,0x809781,M.PLANK)
   pots(t,1.431,.544,R,l,1.162,0,.195)
  }
  for(let x of [-1.363,1.362])t.pole(x,.917,3.716,.077,.247,glowGlass,M.GLOW)
 }
}
const skyWhite=0xefe5d0,travel=0xd8c2a6,glowGlass=0xffefbb
// A second, shallower colonnade follows the car drop-off around
// the clock. Beam ends and copper pipes follow each change of angle.
function leeArcade(f,l){
 clockPath.draw(f.b)
 // Clipped soffit at the clock. The wall steps back into this sheltered waiting area.
 const pf=[1.647,-167.853,4.107,-168.536,8.095,-170.673,11.436,-174.051,14.897,-178.493,16.936,-179.915,24.544,-175.592,24.634,-170.835,16.705,-170.796,16.685,-164.801,7.248,-164.599,2.286,-164.907]
 for(let h of [3.137,3.807])roofArea(f,pf,h,h<3.3?0xa17b52:0x95785b)
 visit(f,pf,(p,w,i)=>{if(i>3)p.box(0,3.455,0,w+.072,.687,.164,shadow,M.STUCCO)})
 if(l)for(let x of [6.993,9.064,11.182,13.338,15.419]){
  f.box(x,3.11,-167.212,.761,.093,.183,bronzed,M.METAL)
  f.box(x,3.055,-167.212,.724,.031,.163,light,M.GLOW)
 }
 for(let [i,[x,z]]of portals.entries()){
  let p=f.sub(x,z)
  p.box(0,1.813,0,.714,3.285,.701,skyWhite,M.STUCCO)
  p.box(0,.751,0,.779,1.161,.785,pink,M.STUCCO)
  p.box(0,1.341,0,.806,.104,.814,fall,M.STUCCO)
  p.box(0,2.911,0,.813,.213,.808,sepia,M.PLANK)
  p.box(0,3.112,0,.852,.327,.858,umber,M.PLANK)
  if(i===0)continue
  const [X,Z]=portals[i-1],u=f.sub((x+X)*.5,(z+Z)*.5,atan2(Z-z,X-x)),d=hypot(X-x,Z-z)
  u.box(0,3.503,-1.611,d+.516,.578,4.219,shadow,M.CONCRETE)
  u.box(0,3.454,.418,d+.517,.819,.202,travertine,M.STUCCO)
  u.box(0,3.889,.433,d+.591,.095,.284,quoin,M.STONE)
  u.box(0,3.047,.338,d+.429,.105,.355,bronzed,M.METAL)
  u.box(0,3.073,-1.291,d+.318,.282,.408,trim,M.PLANK)
  if(i===3)sign(u,0,3.457,.534,4.119,.283,'NO STOPPING',dove,'Sans',577,4)
  if(i===5)sign(u,0,3.458,.542,3.989,.296,'Lee Building',dove,'Fraunces',548,1)
  if(l){
   u.box(0,3.117,-2.172,1.158,.102,.199,bronzed,M.METAL)
   u.box(0,3.05,-2.144,1.068,.044,.177,light,M.GLOW)
   if(i%2===0)u.pole(d*.5,-.388,.159,3.216,.042,copper,M.METAL)
  }
 }
}
function westCorridor(p,w,j,l){
 if(j===19)return
 if(j===15||j===16){clinicWall(p,w,l,{h:4.231,ground:true,n:2,eave:false,base:travertine});return}
 const n=max(1,round(w/3.131))
 if(j===21){
  clinicWall(p,w,l,{h:leeTop,n,ground:false,cuts:[[-5.57,2.66],[3.277,2.66]]})
  for(let v of [-5.57,3.277]){
   clinicEntry(p.sub(v,.03),2.66,l,v<0?'Lee Building':'',.077)
  }
  for(let x of [-9.128,-1.62,7.624])casement(p,x,.821,1.665,1.867,l,j*2+x,true,travertine)
  return
 }
 clinicWall(p,w,l,{h:leeTop,n,ground:j!==17,cuts:j===17?[[0,3.01]]:[]})
 if(j===17){
  for(let x of [-9.436,-6.227,-3.128,3.193,6.332,9.487])casement(p,x,.957,1.161,1.773,l,round(x)+12,false,travertine)
  clinicEntry(p,3.01,l,'Patient Services',.121)
 }
}
function atriumSeat(p,w,i,l){
 const q=p.sub(0,.081),open=w-.108,d=i===11?1.326:1.779
 q.box(0,.369,-.129,w,.643,.25,travertine,M.STUCCO)
 q.box(0,.669,-.023,w+.071,.091,.254,lime,M.STONE)
 room(q,open,2.904,d,0xe5d4b5,0xb2a992,chalk,.273)
 glazing(q,0,w,.694,2.928,2,bronzed,l,0,2.22,.061,.407)
 const back=q.sub(0,-d+.044)
 back.box(0,1.89,.019,open*.624,.757,.047,umber,M.MAPLE)
 back.front(0,1.89,.052,open*.584,.702,dove)
 const c=[jade,0x4d7773,copper,0x865631,0x917950][i-7]
 back.front(0,1.89,.058,open*.537,.611,c)
 for(let j=0;j<6;j++)back.disk(.149*open*cos(j*.96+i),1.89+.16*sin(j*2.137+i),.061+.003*j,.086+.047*(j%2),.13,tint(c,.686+.185*j),M.MATTE,16)
 for(let j of [-1,1]){
  const a=back.sub(j*open*.241,.557,.111*j)
  a.box(0,.756,0,open*.34,.121,.487,teal,M.FABRIC)
  a.box(0,.996,-.244,open*.336,.494,.116,tint(teal,.801),M.FABRIC)
  if(l){
   for(let k of [-1,1]){
    const t=a.sub(k*open*.166,0)
    t.box(0,.831,0,.058,.371,.401,umber,M.MAPLE)
    t.box(0,1.016,0,.069,.037,.477,travertine,M.MAPLE)
   }
  }
 }
 q.box(0,2.821,-d*.46,w*.55,.063,.307,light,M.GLOW)
}
function leeWing(f,l){
 roofArea(f,leeOutline,leeTop)
 visit(f,leeOutline,(p,w,i)=>{
  if(i===0){leeRear(p,w,l);return}
  if(i===1){
   clinicWall(p,w,l,{h:leeTop,n:9,ground:false,cuts:[[0,3.189]]})
   for(let x of [-12.55,-9.45,-6.349,6.344,9.434,12.541])casement(p,x,1.032,1.119,1.607,l,round(x),false,travertine)
   clinicService(p,l,'Lee Building')
   return
  }
  if(i===2||i===3||i===4||i===5||i===18||i===20){
   clinicWall(p,w+.077,l,{h:leeTop,openings:i===2,base:chalk,eave:false})
   return
  }
  if(i===6){eastPortico(p,w,l);return}
  if(i===12)return
  if(i>=13&&i<=21){
   westCorridor(p,w,i,l)
   return
  }
  if(i===22){
   clinicWall(p,w,l,{h:leeTop,n:10,ground:false})
   for(let k=0;k<7;k++)casement(p,(-3+k)*3.431,1.009,1.197,1.699,l,k+6,false,travertine)
   return
  }
  const atrium=i>=7&&i<=11
  const cuts=atrium?[i===9?[0,1.93]:[0,w-.224,2.928]]:[]
  clinicWall(p,w,l,{h:leeTop,ground:false,n:w>3.411?2:1,cuts})
  if(i===9)clinicEntry(p,1.93,l,'Atrium',.057)
  else if(atrium)atriumSeat(p,w-.224,i,l)
 })
 turret(f.sub(-10.713,-161.759,-.0134),8.309,8.016,16.331,l,[0,1,2,3])
 turret(f.sub(21.371,-168.571,-.0134),9.731,8.214,16.422,l,[0,1,2,3],1,4.187)
 turret(f.sub(59.187,-167.81,-.009),10.074,7.148,16.021,l,[0,1,2,3])
 for(let x of [-19.053,-2.516,28.201,52.836]){
  services(f.sub(x,-149.06-.013*x,-.014),10.615,12.811,leeTop,15.633,l,0xb7b59f,3)
 }
 leeArcade(f,l)
 eastPlaza(f,l)
 publicWalk.draw(f.b)
}
function jamplisWing(f,l){
 jamplisWalk(f,l)
 roofArea(f,jamplis,jamTop)
 visit(f,jFront,(p,w,i)=>{
  if(i===0)return
  if(i===2){eastPortico(p,w,l,true);return}
  if(i>=3&&i<=5){clinicWall(p,w,l,{h:jamTop,eave:false,openings:false});return}
  const o={h:jamTop,n:w>17?14:max(1,round(w/3.286)),base:travertine}
  if(i===15||i===16)o.ground=false
  if(i===15)o.cuts=[[0,3.189]]
  clinicWall(p,w,l,o)
  if(i===15){
   for(let x of [-18.033,-14.393,-10.668,-6.831,-3.373,3.77,7.384,12.808,17.017,21.109])casement(p,x,1.067,1.202,1.669,l,round(x),false,travertine)
   clinicService(p,l,'Jamplis Building')
  }
 },true)
 const e=edge([24.651,-211.114,...arcPt(0)],0)
 clinicWall(f.sub(e.cx,e.cz,e.a),e.w,l,{h:jamTop,n:3})
 turret(f.sub(59.127,-184.147,-.011),9.788,8.096,15.991,l,[0,1,2,3])
 services(f.sub(56.625,-205.087,-.018),27.434,24.068,jamTop,15.364,l,0xb8b0a1,4)
 westArcade(f,l)
}
export const gaulke={
 58976(b,r,l){
  const f=village(b)
  leeWing(f,l)
  arrival(b,l)
 },
 59795(b,r,l){jamplisWing(village(b),l)}
}
