// Street-facing dining room and the glimpses into the garden through
// its bronze screen. The participants share frames with their chairs.
import {Frame} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {room,glazing,counter} from './display.js'
import {rocks} from './stemware.js'
import {spots} from './eastNobuStreet.js'

const shoe=0x352622,oak=0xa46b3d,cedar=0x81502b,cypress=0xbd8759,steel=0x74624e
const light=0xffd5a4,warm=0xffedc6,linen=0xe3d5bd,leather=0xbd9f78,ink=0x24201e
const H=.366,mid=-23.948
const hall=b=>new Frame(b,mid,151.611,pi,H)
const frontTable=(b,i)=>hall(b).sub((i-3.5)*1.951,-1.361+(i%3)*.061)
const gardenTable=(b,i)=>new Frame(b,-13.014-i*1.82,179.626,pi,.22)
function sidechair(f,d){
 return f.sub(.578*d,0,pi*d/2)
}
function setting(f,l,i){
 const c=f.sub(0,.328)
 c.pole(0,0,.758,.022,.127,linen,M.MATTE,.145,11)
 c.pole(.196,.102,.75,.041,.05,0x58615b,M.STONE,.059,8)
 if(!l)return
 c.pole(0,0,.778,.019,.114,0xf5ead2,M.STONE,.118,11)
 c.box(-.214,.777,-.059,.093,.035,.174,0xf7f0dd,M.FABRIC)
 if(l===2){
  c.pole(.194,.102,.786,.012,.047,0x593528,M.STONE)
  if(i%2){
   c.pole(.174,-.104,.754,.074,.044,warm,M.MATTE,.046,9)
   c.pole(.174,-.104,.829,.006,.033,0x936336,M.STONE,.04,8)
  }else{
   rocks(c.sub(.188,-.098,0,.753),l,.093,.041,.051)
  }
  c.box(-.113,.764,.198,.027,.024,.037,pearl,M.STONE)
  for(let z of [.189,.204])c.pipe([-.156,.782,z],[.111,.782,z],.005,0x4c2f1f,M.PLANK,.004,5)
 }
}
const pearl=0xcec2a5
function chair(f,l){
 f.box(0,.395,0,.501,.081,.507,cedar,M.PLANK)
 f.box(0,.456,0,.481,.088,.461,leather,M.FABRIC)
 f.box(0,.887,-.265,.516,.059,.068,oak,M.PLANK)
 for(let s of [-1,1]){
  f.box(.207*s,.219,.194,.033,.424,.039,cedar,M.PLANK)
  f.beam([.217*s,0,-.208],[.217*s,.876,-.264],.044,.046,cedar,M.PLANK)
 }
 if(l)for(let v=-3;v<=3;v++)f.beam([.049*v,.439,-.226],[.049*v,.87,-.264],.016,.024,oak,M.PLANK)
}
function table(f,l,i){
 f.box(0,.72,0,.793,.077,.861,oak,M.PLANK)
 f.box(0,.041,0,.497,.064,.581,ink,M.METAL)
 f.box(0,.35,0,.102,.675,.111,ink,M.METAL)
 for(let s of [-1,1]){
  let q=sidechair(f,s)
  chair(q,l)
  if(l)setting(q,l,i+s)
 }
 if(l===2&&i%3===1){
  f.pole(0,.268,.761,.108,.051,0x686758,M.MATTE,.03,9)
  f.pole(0,.268,.867,.057,.029,pearl,M.STONE,.026,8)
 }
}
export function nobuGuests(dine){
 for(let i of [0,2,5,6])for(let d of [-1,1])dine(sidechair(frontTable(null,i),d))
 for(let i of [1,4])for(let d of [-1,1])dine(sidechair(gardenTable(null,i),d))
}
function foldingScreen(f,l,w,n){
 f.box(0,1.396,0,w,2.591,.137,cedar,M.PLANK)
 const d=w/n
 for(let i=0;i<n;i++){
  const x=(i+.5-n*.5)*d
  f.front(x,1.456,.083,d-.063,2.298,0xf0ce9d,M.FABRIC)
  f.box(x+d/2,1.421,.094,.044,2.495,.069,shoe,M.PLANK)
  if(l===2)for(let j=1;j<7;j++)f.box(x,.46+j*.31,.092+(j%2)*.007,d-.061,.016,.009,pearl,M.PLANK)
 }
 f.box(0,2.664,.164,w,.053,.064,light,M.GLOW)
 f.box(0,.355,.153,w,.13,.16,cedar,M.PLANK)
}
function bar(f,l){
 const width=5.096,r=f.sub(0,-1.834)
 r.box(0,1.604,-.082,width,2.271,.106,0x62412c,M.PLANK)
 for(let x of [-2.597,-.861,.861,2.597])r.box(x,1.579,-.018,.099,2.331,.323,cedar,M.PLANK)
 const R=rng(318)
 for(let j=0;j<3;j++){
  const y=.966+.504*j
  r.box(0,y,.071,width,.061,.341,oak,M.PLANK)
  r.box(0,y+.416,.177,width-.101,.034,.031,glow,M.GLOW)
  if(l)for(let i=-15;i<=15;i++){
   const x=i*width/32
   if(i%5===0||R()<.113)continue
   let p=r.sub(x,.102),h=R.b(.16,.23),c=R.pick([0x37514a,0xa4783e,0x613a27,0x85765b,0x353b29,0x72533b])
   p.pole(0,0,y+.034,h,.051,c,M.METAL,.049,6)
   p.pole(0,0,y+h+.036,.08,.023,c,M.METAL,.017,6)
   if(l===2)p.front(0,y+h*.421+.038,.052,.063,.077,R.pick([pearl,linen,0x722f1c]),M.FABRIC)
  }
 }
 const c=f.sub(.02,.028)
 counter(c,width,1.113,.864,cedar,cypress,M.PLANK,.014)
 c.box(.083,1.186,-.206,width-.113,.132,.344,oak,M.PLANK)
 if(l)for(let j=0;j<7;j++)c.box(0,.309+.09*j,.442,width-.276,.026,.036,light,M.GLOW)
 for(let i=-2;i<=2;i++){
  const p=c.sub(i*.911,.64,pi,.331)
  chair(p,l)
  for(let s of [-1,1])for(let t of [-1,1])p.box(s*.214,-.175,t*.202,.034,.355,.036,cedar,M.PLANK)
  if(l)setting(p,l,i)
 }
 if(l)c.box(0,.313,.572,width-.279,.042,.047,steel,M.CHROME)
}
const glow=0xffd28c
function ceiling(f,l){
 for(let k of [-1,1]){
  const room=f.sub(3.746*k,-3.741)
  room.box(0,2.78,0,7.319,.101,6.945,0xecd6b8,M.TRAVERTINE)
  for(let t of [-1,1]){
   room.box(3.678*t,2.799,0,.082,.048,7.018,glow,M.GLOW)
   room.box(0,2.799,3.51*t,7.319,.046,.093,light,M.GLOW)
  }
  if(l){
   spots(room.sub(0,.298),l,3,5.279,2.718)
   for(let j=0;j<5;j++)room.box(0,2.701,.323+j*.052,1.113,.015,.028,steel,M.METAL)
  }
 }
}
export function northDining(b,l){
 const f=hall(b)
 room(f,15.807,2.935,7.524,0xd5ad83,0x93714b,pale,.003,.127)
 ceiling(f,l)
 foldingScreen(f.sub(2.705,-7.31),l,9.877,17)
 bar(f.sub(-4.967,-5.311),l)
 for(let i=0;i<8;i++)table(frontTable(b,i),l,i)
 // Lantern niches between the central booth and the bar.
 for(let [x,z]of [[-.344,-2.898],[.536,-6.146],[7.543,-5.032]]){
  const k=f.sub(x,z)
  k.box(0,1.417,0,.292,2.842,.316,shoe,M.PLANK)
  k.front(0,1.426,.163,.194,1.896,light,M.GLOW)
  if(l)for(let j=0;j<21;j++)k.box(0,.538+.0926*j,.172,.211,.013,.018,cedar,M.PLANK)
 }
 const booth=f.sub(4.33,-5.442)
 booth.box(0,.378,0,6.146,.7,1.029,cedar,M.PLANK)
 booth.box(0,.532,.097,6.11,.181,.866,pearl,M.FABRIC)
 booth.box(0,.839,-.372,6.142,.721,.311,linen,M.FABRIC)
 for(let x of [-2.119,0,2.119]){
  const t=booth.sub(x,1.047)
  t.box(0,.71,0,1.319,.082,.846,oak,M.PLANK)
  t.box(0,.36,0,.168,.668,.172,shoe,M.PLANK)
  for(let s of [-1,1])chair(t.sub(s*.333,.655,pi),l)
 }
 // The glass runs to the edge of the corner piers, behind the low planters.
 for(let s of [-1,1]){
  const p=f.sub(s*3.879,0)
  glazing(p,0,7.531,.007,2.88,6,shoe,l,0,0,.045,.36)
  if(l)for(let i=-2;i<=2;i++){
   p.box(i*1.255,.205,.054,.065,.051,.084,steel,M.CHROME)
   p.box(i*1.255,2.61,.073,.083,.164,.053,steel,M.METAL)
  }
 }
 f.box(0,1.393,.002,.283,3.034,.361,shoe,M.PLANK)
 for(let i of [-1,0,1]){
  const p=f.sub(i*7.736,.157)
  p.box(0,1.512,0,.206,3.08,.292,shoe,M.METAL)
  if(l)for(let j=-2;j<=2;j++)p.box(j*.051,1.381,.162,.025,2.897,.042,cypress,M.PLANK)
 }
 // Projecting louvered brow. Thin edges and brackets are visible underneath.
 const e=f.sub(.009,1.185)
 for(let a of [0,1])e.box(0,2.813,a*.753,15.94,.105,.136,ink,M.METAL)
 for(let u of [-7.85,-3.876,0,3.876,7.851])e.box(u,2.817,-.237,.116,.12,2.054,ink,M.METAL)
 const step=l?123:52
 for(let k=0;k<step;k++)e.box((k+.5-step/2)*15.743/step,2.783,.062,l?.051:.096,.081,1.289,cedar,M.PLANK,45)
}
const pale=0xe7d6bf
export function gardenDining(b,l){
 for(let i=0;i<7;i++)table(gardenTable(b,i),l,i+31)
}
