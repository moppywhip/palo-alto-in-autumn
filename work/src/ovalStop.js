// Campus Oval, at the lower end of the red curb in front of the Quad.
// Shelter footprint from the 2025 county aerial. Rounded fascia, wind
// screen and freestanding bench from the campus furnishing standards.
import {Frame} from './mesh.js'
import {pi,M} from './palette.js'
import {palmPoint} from './palmLine.js'
import {margueriteStop} from './stationCircle.js'
import {pic,textFit,sign} from './atlas.js'
import {seatRow} from './benches.js'
import {tintedPane} from './shuttleCabin.js'
import {connected} from './campusBoundary.js'

const cardinal=0x8d1f2b,aluminum=0xb3b5b4,frame=0x292d2b,steel=0x454b4c,cream=0xfff7e1
const [x,z]=palmPoint(292.64,63.73),[xp,zp]=palmPoint(297.14,61.858)
const roof=b=>new Frame(b,x,z,pi-.408504+.212,4.621)
const seats=f=>f.sub(.379,-.181)
const atStop=[xp,zp,1.37,'Campus Oval',['P'],4.439]

export function ovalStop(world,insert){
 if(!connected)return
 insert(xp,zp,margueriteStop,atStop,4)
 insert(x,z,shelter,null,5)
 seatRow(world.nav,seats(roof(null)),'campus-platform',3,.724)
}

export function stopBounds(wall){
 const f=roof(null),b=seats(f)
 wall(xp,zp,xp,zp,.074,3.2)
 const span=(q,a,t,A,T,r,h)=>{
  const [x,,z]=q.p(a,0,t),[X,,Z]=q.p(A,0,T)
  wall(x,z,X,Z,r,h)
 }
 span(f,-1.795,-.609,1.795,-.609,.065,2.41)
 span(f,-1.795,-.609,-1.795,.344,.066,2.41)
 span(b,-1.061,-.024,1.061,-.024,.247,.784)
}
function info(){
 return pic('Oval P line diagram',336,529,(c,w,h)=>{
  const red='#8c1a27',ink='#333b39'
  c.fillStyle='#f8f6ec';c.fillRect(0,0,w,h)
  c.fillStyle=red;c.fillRect(0,0,w,69)
  textFit(c,'Marguerite',w/2,34,276,45,'Serif',650,'#fff')
  textFit(c,'CAMPUS OVAL',w/2,98,268,27,'Sans',750,ink,3)
  c.fillStyle=red;c.fillRect(41,162,6,165)
  for(let j=0;j<2;j++){
   const y=j?327:162
   c.beginPath();c.arc(44,y,14,0,2*pi);c.fill()
   c.fillStyle='#fff';c.beginPath();c.arc(44,y,7,0,2*pi);c.fill()
   c.fillStyle=red
   textFit(c,j?'University Circle':'Campus Oval',186,y-1,221,26,'Sans',710,ink)
   textFit(c,j?'Platform South':'You are here',186,y+25,217,23,'Sans',530,red)
  }
  textFit(c,'Palm Drive',176,242,168,21,'Sans',510,'#797975')
  c.fillStyle=red;c.fillRect(15,382,306,2)
  textFit(c,'Palo Alto Transit Center',w/2,420,297,24,'Sans',735,ink)
  textFit(c,'Caltrain  ·  VTA  ·  SamTrans',w/2,453,288,21,'Sans',550,ink)
  textFit(c,'FREE SHUTTLE',w/2,498,240,21,'Sans',720,red,4)
 })
}
function shelter(b,obj,l){
 const f=roof(b),q=seats(f)
 // Tapered foot plates on the falling edge of the walk.
 for(let t of [-1.793,-.593,.593,1.793]){
  const low=t*.036-.109
  f.box(t,low+.029,-.609,.181,.061,.164,frame,M.METAL)
  f.box(t,1.143+low/2,-.609,.065,2.433-low,.088,frame,M.METAL)
  f.box(t,.118,-.609,.12,.373,.124,steel,M.METAL)
  if(l)for(let k of [-1,1])f.pole(t+.071*k,-.57,low+.052,.026,.012,aluminum,M.METAL,.009,6)
 }
 f.box(-1.793,1.113,.346,.063,2.537,.068,frame,M.METAL)
 for(let y of [.185,2.293]){
  f.box(0,y,-.609,3.566,.06,.071,steel,M.METAL)
  f.box(-1.793,y,-.132,.068,.06,.975,steel,M.METAL)
 }
 for(let u of [-1.199,0,1.199]){
  tintedPane(f,u,1.223,-.61,1.141,2.073,.107)
  if(l)for(let j=-5;j<=5;j++)f.front(u+j*.091,1.136,-.606,.046,.024,cream,M.MATTE)
 }
 const wind=f.sub(-1.792,-.13,-pi/2)
 tintedPane(wind,0,1.225,0,.94,2.112,.111)
 for(let s of [-1,1]){
  let a=wind.sub(0,0,s<0?pi:0)
  a.box(0,1.348,.035,.716,1.126,.067,frame,M.METAL)
  a.box(0,1.348,.068,.693,1.101,.04,aluminum,M.METAL)
  a.front(0,1.348,.092,.657,1.041,cream,M.SIGN,info())
 }
 // Folded top cap and radiused leading edges with a draining slot.
 f.box(0,2.398,0,4.77,.149,1.607,frame,M.METAL)
 f.box(0,2.477,0,4.776,.065,1.611,0xe5dfd3,M.METAL)
 for(let s of [-1,1]){
  f.pipe([-2.391,2.412,.795*s],[2.391,2.412,.795*s],.101,0x626868,M.METAL,.101,l?16:8)
  f.pipe([-2.391,2.449,.795*s],[2.391,2.449,.795*s],.072,0xd3d1c7,M.METAL,.072,l?16:8)
  f.box(s*2.352,2.426,0,.084,.181,1.669,0x485050,M.METAL)
  f.box(s*1.782,2.257,0,.105,.131,1.51,steel,M.METAL)
  f.beam([s*1.793,1.839,-.598],[s*1.793,2.254,.267],.07,.063,steel,M.METAL)
 }
 f.box(0,2.315,.132,2.886,.054,.146,0xffe7bd,M.GLOW)
 f.box(.136,2.241,.728,2.046,.184,.055,cardinal,M.METAL)
 sign(f,.136,2.242,.758,1.894,.126,'CAMPUS OVAL',cream,'Sans',645,3)
 // A clear place at the end for a wheelchair or stroller.
 for(let k=0;k<6;k++)q.box(0,.422,-.186+k*.077,2.174,.073,.069,[0xaa7653,0x936443,0x875f47][k%3],M.PLANK)
 for(let u of [-.878,0,.878]){
  q.box(u,.371,0,.061,.056,.503,frame,M.METAL)
  q.box(u,.126,.013,.066,.502,.084,frame,M.METAL)
  q.box(u,.033+.036*u,.013,.146,.039,.341,frame,M.METAL)
 }
 for(let u of [-1.063,-.363,.363,1.063]){
  const p=[[u,.381,.178],[u,.58,.178],[u,.646,.111],[u,.646,-.126],[u,.591,-.182],[u,.371,-.182]]
  for(let i=1;i<p.length;i++)q.pipe(p[i-1],p[i],.019,steel,M.METAL,.019,l?8:5)
 }
}
