// The two streamlined depot wings flank a walk-through public arcade.
// Measurements follow the roof and the two passenger platform outlines.
import {boardingMarks} from './caltrainPlatform.js'
import {boardingPaint} from './caltrainBoarding.js'
import {Frame} from './mesh.js'
import {M,pi} from './palette.js'
import {seatRow} from './benches.js'
import {bench,hoop} from './props.js'
import {depotBin,platformLight} from './depotFixtures.js'
import {sign,textFit,pic} from './atlas.js'
import {waitingRoom} from './depotShelter.js'
import {depotPassage} from './depotTunnel.js'
import {trackX} from './track.js'
const ochre=0xdfbd82,lip=0xefdbac,teak=0x784a2e,caramel=0xba8052,brass=0xb29973
const iron=0x404544,alloy=0x989894,red=0xc4202e,silver=0xd5d2c9
export {depot,depotWalls} from './depotHall.js'
import {hallProps} from './depotHall.js'
function shelter(f,l,n){
 f.box(0,3.287,0,n,.231,3.158,lip,M.STUCCO)
 for(let d of [-1,1]){
  f.box(0,3.231,d*1.587,n+.044,.072,.062,teak)
  f.box(0,3.409,d*1.537,n+.072,.062,.094,caramel)
 }
 const span=n>19?4:2
 for(let j=0;j<=span;j++){
  let x=(n-1.202)*(j/span-.5)
  f.pole(x,-.521,0,3.191,.149,ochre,M.STUCCO,.149,11)
  f.pole(x,-.521,2.911,.236,.151,caramel,M.METAL,.244,9)
  f.pole(x,-.521,0,.262,.196,caramel,M.STUCCO)
  if(j===span||!l)continue
  const c=x+.5*(n-1.202)/span
  f.box(c,3.103,0,1.44,.091,.19,0xffe1af,M.GLOW)
  if(j===1||j===0)bench(f.sub(c,.051),2.944,l,0x8d6b53)
 }
}
function stationBoard(f,d,l){
 let white=0xfaf9f3
 for(let x of [-1.609,1.609])f.pole(x,0,0,2.653,.047,alloy,M.METAL)
 f.box(0,2.209,0,3.546,.961,.116,0x393c3e,M.METAL)
 for(let v of [0,pi]){
  let side=f.sub(0,0,v)
  side.front(0,2.247,.063,3.521,.821,white)
  side.front(0,1.856,.067,3.523,.127,red)
  side.disk(-1.281,2.246,.069,.281,.281,red,M.MATTE,25)
  sign(side,-1.281,2.246,.084,.766,.195,'Caltrain',0x201e19,'Sans',720,-3)
  sign(side,.357,2.264,.074,2.462,.487,'Palo Alto',0x202025,'Sans',670,0,false,true)
 }
 if(!l)return
 f.box(0,1.47,0,3.23,.396,.116,0x21262a)
 for(let side of [f,f.sub(0,0,pi)])sign(side,0,1.47,.068,2.997,.216,d>0?'SOUTHBOUND   •   SAN JOSE':'NORTHBOUND   •   SAN FRANCISCO',0xfbd281,'Narrow',660,4,true)
}
function ticket(f,l){
 f.box(0,1.034,0,1.034,2.077,.51,alloy,M.METAL)
 f.box(0,1.951,.032,1.23,.311,.562,red,M.METAL)
 f.box(0,.971,.246,.918,1.58,.056,0x474e55,M.METAL)
 if(!l)return
 sign(f,0,1.954,.329,1.179,.229,'TICKETS',0xfff6e9,'Narrow',623,9)
 f.front(-.115,1.334,.283,.469,.389,0xafdae1,M.LIT,pic('ticketmachine',118,95,(c,w,h)=>{
  c.fillStyle='#46819a';c.fillRect(0,0,w,h)
  textFit(c,'PALO ALTO',59,16,86,12)
  for(let j=0;j<3;j++){c.fillStyle='#9fd3d8';c.fillRect(9,31+j*18,99,12)}
 }))
 f.box(-.112,.581,.281,.611,.253,.081,0x252927,M.METAL)
 f.box(-.115,.654,.317,.528,.032,.052,brass,M.METAL)
 f.box(.287,1.274,.292,.202,.491,.047,silver,M.METAL)
 f.box(.286,1.396,.324,.139,.058,.038,0x1c232a,M.METAL)
 for(let j=0;j<4;j++)f.box(-.256+j*.104,1.001,.293,.077,.053,.04,j===3?0x3b9969:0xe1decc)
}
function platformProps(b,[x,z,d,type,n],l){
 const f=new Frame(b,x,z,-d*pi/2,.459)
 if(type===0)stationBoard(f,d,l)
 if(type===1)shelter(f,l,n)
 if(type===2)ticket(f,l)
 if(type===3)platformLight(f,l,d>0&&z> -48,z===12.714||z===62.61||z===-52.61)
 if(type===4)depotBin(f,l)
 if(type===5)hoop(f,l,n)
}
export function station(world,insert){
 depotPassage(world,insert)
 waitingRoom(world,insert)
 hallProps(world,insert,ticket)
 if(world.data?.oldPaloAlto){
  for(const m of boardingMarks())insert(m.x,m.z,boardingPaint,m,2)
 }
 let g=world.nav
 const item=(x,z,d,t,n)=>{
  let f=new Frame(null,x,z,-d*pi/2)
  insert(x,z,platformProps,[x,z,d,t,n],n&&t===1?n*.531:2)
  if(t===0)for(let a of [-1.609,1.609])g.disc(x,z+a,.047,1)
  if(t===1){
   let span=n>19?4:2
   for(let j=0;j<=span;j++)g.post(f,(n-1.202)*(j/span-.5),-.521,.149)
   for(let j of [0,1])g.rect(f,(n-1.202)*((j+.5)/span-.5),.03,2.943,.591)
   for(let j of [0,1])seatRow(g,f.sub((n-1.202)*((j+.5)/span-.5),.051,0,.459),'Caltrain',3,.894)
   world.light.add(x,z,7,.66)
  }
  if(t===2)g.rect(f,0,0,1.04,.612)
  if(t===3){g.disc(x,z,.143,1);world.light.add(x,z,6,.71)}
  if(t===4)g.rect(f,0,0,.66,.66,.015)
  if(t===5)g.rect(f,0,0,1.745,.433)
 }
 for(let d of [-1,1]){
  const off=(z,r)=>trackX(z,d)-d*r
  for(let z of [-90.97,-18.517,16.51,66.419])item(off(z,d>0?5.888:5.037),z,d,0)
  for(let z of [-138.48,-122.31,-92.413,-52.61,-14.831,12.714,51.216,62.61,77.19]){
   if(d>0&&z< -115||d<0&&z< -48)continue
   item(off(z,d>0?5.592:5.272),z,d,3)
  }
  for(let z of [-44.366,53.64])item(off(z,d>0?6.082:4.933),z,d,4)
  for(let z of [-27.67,56.41])item(off(z,d>0?5.671:4.913),z,d,2)
 }
 for(let [x,z,d,n] of [[-229.851,29.68,1,12.91],[-229.516,-19.845,1,9.797]])item(x,z,d,1,n)
 for(let i=0;i<7;i++)item(-231.574,-12.983-i*1.247,1,5,[0x6d706e,0,0xa35b49,0xffdeb6,0,0,0x2a556a][i])
 for(let z=-112;z< -48;z+=11.6)world.light.add(-232,z,7.163,.8)
}
