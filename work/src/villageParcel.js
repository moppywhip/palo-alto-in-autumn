// 13A. The public part of the shipping shop stops at the two scales.
// The bundled labels have no addresses or actual shipping information.
import {M,pi,rng,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {shopDoor,envelope,placard} from './villageRoom.js'
import {parcel as s} from './villageSuitePlan.js'
import {counter,tablet} from './display.js'
const brown=0x4b3326,walnut=0x714422,paper=0xe9e3d8,white=0xfffbf2,blue=0x117ca3,teal=0x095171,
 yellow=0xfbb832,black=0x262529,silver=0xa8a39c,oak=0xc49b6a,kraft=0xbe915a
function shippingLabel(){
 return pic('parcel-coded-label',77,53,(p,w,h)=>{
  const r=rng(65)
  p.fillStyle='#fcf8f0';p.fillRect(0,0,w,h)
  p.fillStyle='#282727'
  for(let i=0;i<6;i++)p.fillRect(5,i*3+5,r.b(7,33),1)
  for(let i=0;i<3;i++)p.fillRect(46,i*4+7,r.b(7,21),1.5)
  for(let i=0;i<27;i++)if(r()<.71)p.fillRect(7+i*2.31,31,r.b(.93,2.71),16)
  p.fillRect(0,26,77,1.33)
 })
}
function mark(p,x,y,h){
 p.save();p.translate(x,y);p.scale(h/100,h/100)
 for(let k of [1,.917]){
  p.save();p.scale(k,k)
  p.beginPath();p.moveTo(-42,-42)
  p.quadraticCurveTo(0,-54,42,-42)
  p.lineTo(42,10);p.quadraticCurveTo(42,30,0,50)
  p.quadraticCurveTo(-42,30,-42,10);p.closePath()
  p.fillStyle=k===1?'#ffbe22':'#482f20';p.fill();p.restore()
 }
 p.beginPath();p.moveTo(-38,-17);p.lineTo(-38,-38)
 p.quadraticCurveTo(0,-49,40,-38);p.quadraticCurveTo(3,-39,-38,-17)
 p.fillStyle='#ffbf24';p.fill()
 textFit(p,'ups',1,3,66,48,'Sans',770,'#ffc331',-2)
 p.restore()
}
export function parcelHeader(){
 return pic('the-ups-store-13',361,84,(p,w,h)=>{
  p.fillStyle='#482e21';p.fillRect(0,0,w,h)
  mark(p,47,42,73)
  textFit(p,'The UPS Store',218,44,254,44,'Sans',700,'#fff9e7',-4)
 })
}
function services(i){
 return pic('parcel-options-'+i,177,225,(p,w,h)=>{
  p.fillStyle=i===1?'#117daa':'#ffb62e';p.fillRect(0,0,w,h)
  p.fillStyle=i===0?'#ffd392':'#0a506b';p.fillRect(0,106,w,119)
  const labels=[['Packing','Shipping'],['Copies','Printing'],['Mailbox','Services'],['Notary','Services']][i]
  for(let j=0;j<2;j++)textFit(p,labels[j],w/2,27+38*j,w-15,32,'Sans',716,i===1?'#fff':'#523123',-3)
  const r=rng(i+74)
  for(let j=0;j<12;j++){
   p.fillStyle=r.pick(['#564025','#db863b','#d69f52','#f8c36b','#fefce5'])
   const x=r.b(-15,165),y=r.b(106,185),a=r.b(21,69)
   p.fillRect(x,y,a,a*.757)
   p.fillStyle='#e9d3a2';p.fillRect(x+a*.414,y,a*.216,a*.166)
  }
  mark(p,w*.492,145,81)
 })
}
function carton(f,l,w,h,d,r){
 const c=tint(kraft,r.b(.87,1.137))
 f.box(0,h*.5,0,w,h,d,c,M.MATTE)
 if(!l)return
 f.flat(0,h+.002,0,.057,d-.005,0xe4ba84,M.FABRIC)
 f.front(0,h-.024,d/2+.003,.056,.047,0xe1ba85,M.MATTE)
 if(l===2&&h>.131&&w>.188){
  f.front(w*.187,h*.427,d/2+.004,.098,.072,white,M.SIGN,shippingLabel())
  f.flat(-w*.241,h+.004,0,.076,.135,white,M.SIGN,shippingLabel())
 }
}
function mail(q,l,w,d){
 q.box(0,.954,-.009,w-.014,1.789,d-.035,brown,M.METAL)
 if(!l)return
 const W=w/23
 for(let i=0;i<23;i++)for(let j=0;j<8;j++){
  const x=(i-11)*W,y=.39+j*.179,z=d/2
  q.box(x,y,z-.019,W-.012,.169,.027,0xbebbb1,M.METAL,1)
  q.front(x-.008,y+.039,z,.058,.032,brown,M.METAL)
  if(l===2){
   q.front(x-.008,y+.039,z+.002,.046,.023,paper,M.MATTE)
   if(j===3||j===6)sign(q,x-.008,y+.039,z+.006,.039,.016,String((j*23+i)%32+101),black,'Narrow',750,4)
   q.disk(x-.034,y-.028,z,.016,.016,brown,M.METAL,8)
   q.disk(x-.034,y-.028,z+.003,.009,.01,silver,M.CHROME,8)
   q.front(x+.063,y,z,.014,.072,0x605747,M.METAL)
  }
 }
 q.box(0,2.01,0,w-.011,.311,d-.033,teal,M.MATTE)
 sign(q,0,2.007,d/2+.006,1.849,.153,'Mailbox Services',white,'Sans',660,-1)
}
function copier(q,l){
 q.box(0,.408,0,1.061,.736,.652,0xcbc9c3,M.MATTE)
 for(let y of [.157,.357,.552]){
  q.box(0,y,.333,1.055,.191,.024,white,M.MATTE)
  q.box(0,y+.04,.349,.313,.038,.012,black,M.MATTE)
 }
 q.box(.39,.778,0,.279,.201,.623,silver,M.METAL)
 q.box(-.111,.868,-.233,.693,.299,.211,black,M.MATTE)
 q.box(.022,.997,0,1.126,.111,.679,white,M.MATTE)
 q.box(-.176,1.083,-.03,.681,.071,.479,black,M.MATTE)
 q.box(-.223,1.147,-.023,.688,.078,.537,paper,M.MATTE)
 q.flat(-.175,.789,.017,.491,.311,white,M.MATTE)
 if(l)q.front(.271,1.002,.343,.233,.087,blue,M.GLOW)
}

function supply(q,w,l,r){
 q.box(0,1.091,-.181,w,2.103,.072,oak,M.PLANK)
 for(let j=0;j<6;j++){
  const y=.227+j*.321
  q.box(0,y,0,w,.041,.447,white,M.METAL)
  if(l)for(let i=0;i<7;i++){
   let x=(i-3)*w/7
   if(j<2){
    for(let n=0;n<3;n++)q.pole(x,.035,y+.023+n*.077,.069,.082,n===1?paper:0xd6ba87,M.MATTE,.082,11)
   }else{
    const c=j===3?0xd1a163:r.pick([white,yellow,0xf2e7cc,kraft])
    q.box(x,y+.153,.018,.191,.253,.092,c,M.MATTE)
    q.front(x,y+.202,.071,.184,.026,j%2?white:blue,M.MATTE)
    if(l===2)q.front(x,y+.119,.076,.097,.069,white,M.SIGN,shippingLabel())
   }
  }
  if(l)q.front(0,y,.226,w,.022,teal,M.MATTE)
 }
}
function packWall(q,w,d,l,r){
 // Rear work area behind the public desk.
 q.box(0,.396,-.537,w-.042,.762,.881,oak,M.PLANK)
 q.box(0,.805,-.524,w-.013,.067,.935,paper,M.MATTE)
 q.box(0,2.402,1.743,w-.014,.62,.088,teal,M.MATTE)
 q.box(0,2.137,1.766,w-.022,.064,.094,yellow,M.MATTE)
 if(!l)return
 for(let k=0;k<4;k++)sign(q,(k-1.5)*.996,2.432,1.795,.879,.127,['Packing','Shipping','Printing','Returns'][k],white,'Sans',700,-1)
 for(let i=0;i<7;i++){
  const x=.596*(i-3),h=r.b(.241,.417)
  carton(q.sub(x,-.413,.018,.847),l,r.b(.316,.501),h,.484,r)
  if(i%3!==1)carton(q.sub(x-.029,-.369,r.b(-.136,.103),.854+h),l,.37,.232,.378,r)
  const fw=.537,y=1.947
  q.box(x,y,-1.446,fw,.044,.622,brown,M.PLANK)
  carton(q.sub(x,-1.39,.01,y+.023),l,.471,r.b(.183,.518),.416,r)
 }
 for(let i=0;i<3;i++){
  q.box(-1.651+i*.271,.311,.475,.224,.575,.497,blue,M.MATTE)
  q.box(-1.651+i*.271,.618,.475,.239,.064,.527,black,M.MATTE)
 }
}
function stations(q,w,d,l,r){
 counter(q,w-.061,.961,d-.106,0xb47b48,paper,M.PLANK,.006)
 q.box(0,.411,d/2-.042,w-.059,.638,.044,0x684734,M.PLANK)
 q.front(0,.617,d/2-.012,w-.063,.057,yellow)
 if(!l)return
 q.front(0,.376,d/2-.009,1.107,.259,white,M.SIGN,parcelHeader())
 for(let k of [-1,1]){
  const a=q.sub(k*.816,0)
  tablet(a,.129,-.184,.978,l)
  tablet(a,.411,.387,.979,l,1)
  a.box(-.231,1.031,.171,.619,.098,.452,black,M.METAL)
  a.box(-.231,1.089,.171,.611,.031,.447,silver,M.METAL)
  a.front(-.232,1.035,.398,.236,.047,0xa2d9d1,M.GLOW)
  if(k===1)carton(a.sub(-.228,.135,.137,1.109),l,.421,.276,.292,r)
 }
 q.box(1.441,1.103,-.146,.397,.257,.353,silver,M.METAL)
 q.front(1.441,1.143,.045,.31,.051,black,M.MATTE)
 q.flat(1.441,1.235,-.142,.245,.162,paper,M.SIGN,shippingLabel())
}
export function parcelFront(f,v,l){
 shopDoor(f,v,l,s,{b:.269,h:2.24,spacing:1.178,hardware:silver,glassStrength:.281})
 if(!l)return
 f.box(.989,1.967,.017,2.486,.248,.011,brown,M.MATTE,3)
 for(let i=0;i<3;i++)sign(f,.17+.816*i,1.965,.026,.761,.134,['Packing','Shipping','Printing'][i],white,'Narrow',700,1)
}
export function parcelStock(f,l){
 const r=rng(6105)
 envelope(f,s,0xb2926f,paper,0xe2ddd1,white,walnut)
 for(let i=0;i<5;i++){
  const z=-1.05-1.789*i
  f.box(0,2.711,z,4.339,.071,.083,white,M.MATTE)
  if(l)for(let k of [-1,1]){
   f.box(.984*k,2.693,z,1.389,.092,.457,silver,M.METAL)
   f.box(.984*k,2.641,z,1.309,.027,.39,white,M.GLOW)
  }
 }
 for(let [id,x,z,w,d]of s.pieces){
  const q=f.sub(x,z)
  if(id==='mail')mail(q.sub(0,0,-pi/2),l,d,w)
  if(id==='copy')copier(q.sub(0,0,pi/2),l)
  if(id==='bins')packWall(q,w,d,l,r)
  if(id==='service')stations(q,w,d,l,r)
  if(id==='supplies')supply(q.sub(0,0,pi/2),d,l,r)
  if(id==='window'){
   q.box(0,.361,0,w-.043,.203,d-.048,brown,M.PLANK)
   if(!l)continue
   for(let k of [-1,1]){
    const a=.612*k
    placard(q,a,1.134,0,.602,.771,services(k===1?0:1))
    q.sub(a,-.038,pi).front(0,1.138,0,.594,.767,white,M.SIGN,services(k===1?3:2))
    for(let j of [-1,1])q.pole(a+.192*j,-.038,1.493,1.158,.005,silver,M.METAL,.005,4)
   }
   for(let j=0;j<3;j++)carton(q.sub(-.719+.724*j,.031,.013,.467),l,.435,.238,.277,r)
  }
 }
 if(l){
  const right=f.sub(2.159,-4.101,pi/2)
  for(let i=0;i<3;i++)placard(right,.653*(i-1),1.741,.014,.575,.746,services(i+1))
 }
}
