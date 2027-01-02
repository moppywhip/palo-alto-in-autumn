import {Frame} from './mesh.js'
import {M,pi,tint} from './palette.js'
import {sign} from './atlas.js'
import {parkBench,twinBins,fountain,table,tableSeats,pine} from './scottFittings.js'
import {seatRow} from './benches.js'
import {bikeRack} from './calAshPatios.js'
import {fenceRun,tennis} from './sport.js'
import {werryPlay} from './werryPlay.js'
import {courts,play,filters,parkBounds} from './collegeTerracePlan.js'

const [werry,weisshaar]=parkBounds.map(p=>p.name)
const steel=0x344039,iron=0x34312d
function timberSign(f,l,park){
 for(const s of [-1,1]){
  f.box(1.184*s,.608,0,.167,1.238,.186,0x70533d,M.PLANK)
  f.box(1.184*s,1.228,0,.18,.048,.201,0x89634a,M.PLANK)
 }
 for(let j=0;j<4;j++)f.box(0,.661+j*.157,.092,2.744,.154,.143,tint(0x9c7353,1.06-(j%3)*.051),M.PLANK)
 if(!l)return
 pine(f.sub(-.934,.182,0,.859),l)
 const name=park===werry?'WILLIAM C. WERRY':'WEISSHAAR'
 for(const [y,w,h,s] of [[1.032,1.685,.202,name],[.797,.821,.164,'PARK'],[.652,1.273,.075,'CITY OF PALO ALTO']]){
  sign(f,.228,y-.008,.166,w+.008,h+.009,s,0xdaba8e,'Sans',800,4)
  sign(f,.233,y,.173,w,h,s,0x153e32,'Sans',810,4)
 }
 for(const s of [-1,1])for(const y of [.692,1.117])
  f.pipe([s*1.294,y,.164],[s*1.294,y,.183],.017,iron,M.METAL)
}
function courtPair(f,l,g,plan){
 const x=plan.width*.5,z=plan.length*.5
 const gate=-.561,gap=.847
 const run=(u,v,U,V)=>fenceRun(f,g,u,v,U,V,3.075,l,false,steel,.148)
 run(-x,-z,x,-z)
 run(x,-z,x,z)
 run(x,z,-x,z)
 run(-x,-z,-x,gate-gap)
 run(-x,gate+gap,-x,z)
 // Open gate folded into the enclosure. A clear strip connects it to
 // the path and both playing areas share the doubles run-off.
 const q=f.sub(-x+.776,gate+gap,0,.148)
 if(g)g.rect(q,0,0,1.579,.051)
 else{
  for(const s of [-1,1])q.box(.762*s,1.18,0,.047,2.211,.04,steel,M.METAL)
  for(const h of [.089,1.051,2.267])q.box(0,h,0,1.508,.042,.037,steel,M.METAL)
  if(l)q.front(0,1.175,0,1.483,2.136,steel,M.FENCE,[64,0,64.671,.95])
  q.box(.58,1.116,.031,.31,.184,.035,0x83918d,M.METAL)
  q.pipe([.622,1.114,.067],[.422,1.114,.067],.021,steel,M.METAL)
 }
 for(const dx of [-7.511,7.511])tennis(f.sub(dx,0),l,g)
 if(g||!l)return
 // The paired court numbers face the common entrance.
 for(const side of [-1,1]){
  const b=f.sub(-x-.052,gate+1.373*side,pi/2,1.94)
  b.box(0,0,0,.348,.316,.037,0xf0f1df,M.METAL)
  b.front(0,0,.021,.323,.289,0x1b4b39)
  sign(b,0,0,.024,.201,.22,side<0?'1':'2',0xf6ead9,'Sans',820)
 }
}
function cycleEnd(q,l,g,{width,opening,street}){
 const onPath=street==='Bowdoin'||street==='Hanover'
 const h=onPath?.139:0
 function post(x,d){
  const p=q.sub(x,0,0,h)
  if(g){g.post(p,0,0,d?.105:.074);return}
  p.pole(0,0,-.03,.067,.149,0x685e51,M.METAL,.126,9)
  p.pole(0,0,.037,.878,.065,steel,M.METAL,.064,l?10:6)
  p.pole(0,0,.913,.042,.066,iron,M.METAL,.047,7)
  for(const y of [.67,.764])p.pole(0,0,y,.064,.067,d?0xede5bc:0xeeba3e,M.PLA,.067,l?10:6)
  if(l)for(const t of [-1,1]){
   p.box(0,.618,t*.066,.066,.059,.016,0xb94d2c,M.PLA)
   p.box(0,.116,t*.073,.094,.054,.037,iron,M.METAL)
  }
 }
 post(0,false)
 for(const side of [-1,1]){
  post(side*opening*.5,true)
  if(onPath)continue
  const length=(width-opening)/2-.205,x=side*(opening*.5+.174+length*.5)
  if(g){g.rect(q,x,0,length,.349);continue}
  q.box(x,.073,0,length,.152,.35,0xbcb5a1,M.CONCRETE)
  q.box(x,.154,0,length-.061,.032,.312,0xe0d7ba,M.CONCRETE)
  if(l)for(const t of [-1,1])q.box(x+length*.363*t,.115,0,.172,.062,.362,0xecc856,M.PLA)
 }
}
function seat(q,l,g,place){
 if(!g){parkBench(q,l);return}
 g.rect(q,0,-.017,1.929,.596,.037)
 seatRow(g,q,place)
}
function picnic(q,l,g,site){
 if(g)tableSeats(g,q,site)
 else table(q,l)
}
function nameBoard(q,l,g,site){
 if(g)g.rect(q,0,.072,2.744,.231)
 else timberSign(q,l,site)
}
function water(q,l,g){
 if(g)g.rect(q,0,.242,.398,.699)
 else fountain(q,l)
}
function cans(q,l,g){
 if(g)g.rect(q,0,0,1.7,.712)
 else twinBins(q,l)
}
function cycles(q,l,g){
 for(let i=-1;i<=1;i++){
  const rack=q.sub(.913*i,0,pi/2)
  if(g)g.rect(rack,0,0,i===0?.912:1.711,.286)
  else bikeRack(rack,l,[0x782f34,0,0x32677a][i+1])
 }
}

function draw(b,[fn,x,z,a,y,data],l){
 fn(new Frame(b,x,z,a,y),l,null,data)
}
// Objects with a footprint register the same frame in both passes. Use
// separate stream centres so the two parks never depend on one house.
export function terraceFittings(g,insert){
 const add=(fn,x,z,a,y,data,r=2.5)=>{
  if(g)fn(new Frame(null,x,z,a,y),0,g,data)
  else insert(x,z,draw,[fn,x,z,a,y,data],r)
 }
 for(const spec of filters)add(cycleEnd,spec.x,spec.z,-.0833,0,spec,spec.width*.5+.25)
 add(werryPlay,play.x,play.z,play.angle,.134,play,12.8)
 add(courtPair,courts.x,courts.z,courts.angle,0,courts,26.6)
 const axis=-.083
 add(nameBoard,-1678.76,2271.1,pi+axis,.105,werry)
 add(nameBoard,-1667.49,2480.72,pi+axis,.105,weisshaar)
 add(picnic,-1666.39,2272.32,axis,.105,werry)
 add(picnic,-1678.18,2482.74,axis,.139,weisshaar)
 add(water,-1678.38,2305.97,pi+axis,.105)
 add(water,-1659.49,2481.31,pi+axis,.105)
 add(cycles,-1672.06,2271.01,axis,.105)
 add(cycles,-1673.31,2477.29,axis,.105)
 add(cans,-1678.19,2313.45,axis,.105)
 add(cans,-1671.57,2481.37,axis,.105)
 add(seat,-1662.84,2278.69,axis-pi/2,.105,werry)
 add(seat,-1682.61,2279.32,axis-pi/2,.105,werry)
 add(seat,-1672.05,2305.66,axis+pi,.105,werry)
 const f=new Frame(null,courts.x,courts.z,courts.angle)
 for(const v of [-3.63,3.84]){
  const p=f.sub(16.813,v,pi/2)
  add(seat,p.x,p.z,p.a,.148,weisshaar)
 }
}
