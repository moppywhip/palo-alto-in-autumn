// Casework, upholstery and real place settings for the four dining areas.
// Seats face +z. The diner's fork reaches .443 m from the origin and .838
// above the floor. The food sits on raised porcelain, close to this mark.
import {M,pi,TAU,sin,cos,round,rng,tint} from './palette.js'
import {vessel} from './ceramic.js'
import {goblet,rocks,glassWall} from './stemware.js'
import {rattan,menu473} from './university473Art.js'
import {at473,center,tables473,stools473,mangoX,mangoD,clear,alcoveMiddle,top473} from './university473Plan.js'
const dark=0x31221e,walnut=0x673822,brass=0xbd8642,silver=0xb9bdbc
const red=0x951d32,burgundy=0x752332,teal=0x126155,leather=0x683824,linen=0xf9eadb
const sides=[-1,1],p=pi/2
const seatEdge=[[.83,0,.77],[.964,.085],[1,.29],[.996,.752],[.923,.961],[.834,1]]

function seat(f,l,kind){
 const tall=kind==='bar'||kind==='mango',bar=kind==='bar'
 const curved=kind==='mango'||kind==='island'||kind==='communal'||kind==='emerald'
 const frame=bar?0x56352b:curved?brass:0x282020
 const cushion=bar?0x884a34:curved?(kind==='communal'?0x16473b:teal):0xb7554c
 const mat=curved?M.METAL:M.MAPLE
 const at=tall?-.268:0
 if(l===0){
  f.box(0,.406,0,.444,.123,.446,cushion,M.FABRIC)
  f.box(0,.667,-.195,.427,.368,.068,curved?cushion:frame,M.FABRIC)
  return
 }
 for(let s of sides){
  for(let v of sides){
   f.pipe([s*.215,at,v*.211],[s*.165,.372,v*.154],.018,frame,mat,.025,l===1?4:6,false)
   if(l===2&&!curved)f.pole(s*.213,v*.211,at,.046,.018,brass,M.METAL,.019,5)
  }
  if(tall)f.box(s*.177,.018,0,.029,.024,.391,brass,M.METAL)
 }
 if(tall)f.box(0,.012,.199,.38,.031,.028,brass,M.METAL)
 if(l===1)f.box(0,.409,0,.432,.126,.432,cushion,M.FABRIC)
 else{
  f.box(0,.348,0,.384,.059,.347,frame,mat)
  vessel(f,0,.363,.023,.469,.103,.464,cushion,bar?M.MATTE:M.FABRIC,seatEdge,10,curved?.869:.484)
 }
 if(curved){
  // Open waist, flaring shell, piping, polished ring under the cushion.
  for(let s of sides)f.pipe([s*.182,.377,-.109],[s*.228,.653,-.137],.024,cushion,M.FABRIC,.033,5,false)
  if(l===2)f.pole(0,.009,.343,.031,.224,brass,M.METAL,.224,12,false)
  const n=l===1?4:10
  for(let i=0;i<n;i++){
   function point(a,h,back){
    const angle=(a/n-.5)*2.76
    const r=.214+back*.044+.034*h
    return f.p(sin(angle)*r,.574+h*(.282-.119*(1-cos(angle))),.008-r*cos(angle))
   }
   let a=point(i,0,0),b=point(i+1,0,0),c=point(i+1,1,0),d=point(i,1,0)
   let A=point(i,0,1),B=point(i+1,0,1),C=point(i+1,1,1),D=point(i,1,1)
   f.b.quad(a,b,c,d,cushion,M.FABRIC)
   f.b.quad(B,A,D,C,cushion,M.FABRIC)
   f.b.quad(d,c,C,D,tint(cushion,1.1),M.FABRIC)
   if(l===2)f.b.quad(A,B,b,a,cushion,M.FABRIC)
   if(i===0)f.b.quad(A,a,d,D,cushion,M.FABRIC)
   if(i===n-1)f.b.quad(b,B,C,c,cushion,M.FABRIC)
  }
 }else{
  for(let s of sides)f.beam([s*.163,.362,-.16],[s*.205,.893,-.242],.034,.041,frame,M.MAPLE)
  f.box(0,.882,-.235,.445,.058,.063,frame,M.MAPLE)
  f.box(0,.606,-.217,.388,.044,.045,frame,M.MAPLE)
  if(bar)f.box(0,.724,-.222,.435,.349,.094,cushion,M.MATTE)
  else{
   f.front(0,.733,-.221,.359,.226,0xffefdc,M.SIGN,rattan())
   f.sub(0,-.229,pi).front(0,.733,.001,.359,.226,0xedd9ba,M.SIGN,rattan())
  }
 }
}

function seatWall(v,l,w,c,tuft=false){
 const h=tuft?1.051:1.097
 v.box(0,.22,.332,w,.435,.567,c,M.FABRIC,31)
 v.box(0,h*.5,.091,w,h,.181,c,tuft?M.MATTE:M.FABRIC)
 v.box(0,.055,.613,w,.112,.045,dark,M.MAPLE)
 if(!l)return
 const n=round(w/(tuft?.659:.162)),dx=w/n
 for(let i=0;i<n;i++){
  let x=dx*(i+.5)-w/2
  v.box(x,.741,.186,dx-.006,.586,.052,tint(c,1+.045*sin(i*17)),M.FABRIC,29)
  if(!tuft)continue
  v.box(x,.443,.39,dx-.008,.052,.461,c,M.MATTE,29)
  if(l===2)for(let t=0;t<2;t++)for(let j=0;j<3;j++){
   const a=x-dx/2+(j+.347+.337*t)*dx/3
   v.disk(a,.643+t*.226,.216,.019,.018,0x44241b,M.MATTE,7)
   v.disk(a,.646+t*.226,.217,.01,.009,0x8e5442,M.MATTE,7)
  }
 }
 if(!tuft)return
 const N=round(w/.965),pitch=w/N
 for(let i=0;i<N;i++)for(let j=0;j<5;j++){
  v.front(i*pitch-w/2+.012+(j+.5)*(pitch-.024)/5,1.239,.016,(pitch-.024)/5,.384,0xfff7dd,M.SIGN,rattan())
 }
 for(let i=0;i<=N;i++)v.box(i*pitch-w/2,1.247,.032,.041,.413,.049,walnut,M.MAPLE)
 v.box(0,1.442,.03,w+.087,.041,.081,walnut,M.MAPLE)
 v.box(0,1.058,.041,w,.038,.114,walnut,M.MAPLE)
}
export function seating473(b,l){
 const q=at473(b)
 for(let s of sides){
  seatWall(q.sub(center+s*.028,-10.652,-s*p),l,9.448,s>0?leather:0x5b2c20,true)
  seatWall(q.sub(s*clear,-alcoveMiddle,s*p),l,4.063,red)
  const m=q.sub(s*mangoX,-mangoD)
  m.pole(0,0,.007,1.018,.423,0x372627,M.MAPLE,.408,l?16:9)
  m.pole(0,0,.992,.062,.918,0xf5e1cd,M.TERRAZZO,.921,l?32:12)
  if(l){
   m.pole(0,0,1.054,.053,.194,brass,M.METAL,.197,15)
   m.pole(0,0,1.108,.006,.189,0x43291d,M.SOIL,.188,15)
  }
 }
 seatWall(q.sub(clear,-10.573,p),l,9.343,red)
 seatWall(q.sub(-clear,-14.999,-p),l,2.331,burgundy)
 tables473(b,(f,w,kind,k,party)=>table(f,l,w,kind,k,party),(f,person,kind)=>{
  if(kind!=='bench')seat(f,l,kind)
 })
 stools473(b,(f,k,kind,i)=>{
  seat(f,l,kind)
  if(l<1)return
  let q=f.sub(0,.465,0,-.276)
  if(kind==='bar'){
   if(k||i%3===2)cocktail(q,l,i,1.092)
  }else{
   if(k||i<4)cocktail(q,l,i,1.055)
   if(l===2&&i===1)q.flat(.09,1.058,.141,.154,.226,0xffffff,M.SIGN,menu473())
  }
 })
}

export function cocktail(q,l,i,y=0){
 const liquid=[0xd88736,0x9e2a36,0xe5ac45,0xe88449,0x955b37][i%5]
 q.pole(0,0,y,.009,.051,0xe0bc72,M.METAL,.051,9)
 if(i%2){
  q.pole(0,0,y+.01,.136,.037,liquid,M.GLAZE,.041,9)
  q.pole(0,0,y+.146,.019,.042,glassWall(1.6),78,.042,9,false)
 }else{
  q.pole(0,0,y+.008,.074,.007,0xcbc8b9,M.CHROME,.006,6,false)
  q.pole(0,0,y+.082,.046,.014,liquid,M.GLAZE,.055,9)
  q.pole(0,0,y+.128,.009,.055,glassWall(1.1),78,.061,9,false)
 }
 if(l===2){
  q.disk(.025,y+.159,0,.029,.03,0x5d893e,M.MATTE,9)
  q.disk(.025,y+.159,.003,.025,.026,0xdbe38b,M.MATTE,9)
  q.pipe([-.032,y+.011,0],[.042,y+.193,.006],.003,0x81461e,M.MAPLE,.003,4)
 }
}
const well=[[.541,0,.744],[.594,.209,.98],[.96,.793],[1,.948],[.966,1,1,brass,M.METAL],[.93,.932],[.651,.393,.842],[.511,.351,.948]]
function platter(q,k){
 const R=rng(k+7743)
 // A curl of paneer with a bright chutney stripe, red chaat with a
 // crown of sev, or seared pieces with a sprig of coriander.
 q.pole(0,0,.011,.007,.089,k%3?0xcf7731:0x804320,M.GLAZE,.089,14)
 if(k%3===2){
  for(let i=0;i<3;i++){
   const v=q.sub((i-1)*.043,cos(i*3.5)*.025,i*1.1)
   v.pole(0,0,.017,.034,.037,0xf6d592,M.MATTE,.036,8)
   v.pole(0,0,.051,.003,.023,0x78913c,M.MATTE,.023,8)
   v.pole(0,0,.054,.003,.013,0xf5d992,M.MATTE,.014,7)
  }
 }else{
  for(let i=0;i<7;i++){
   const a=i*2.395,x=.051*cos(a)*(i!==0),z=.051*sin(a)
   q.sub(x,z,a).box(0,.035,0,R.b(.022,.047),R.b(.029,.041),.039,R.pick([0xb84618,0x992c14,0xde7a29,0xc46218]),M.MATTE)
  }
 }
 for(let i=0;i<9;i++)q.sub(R.b(-.046,.047),R.b(-.044,.043),R()*pi)
  .box(0,R.b(.054,.061),0,.01,.004,i%2?.024:.016,R.pick([0x80a436,0x41873d,0xf3e2ab,0xefe6d1]),M.MATTE)
}
function setting(v,l,kind,k){
 if(l===1){
  v.pole(0,0,0,.024,.099,linen,M.GLAZE,.13,8)
  if(k>0)v.pole(0,0,.024,.031,.074,0xba6b38,M.MATTE,.052,7)
  return
 }
 vessel(v,0,.001,0,.286,.029,.286,linen,M.GLAZE,well,15)
 if(k>0)platter(v,kind)
 else{
  v.box(0,.026,0,.127,.018,.183,0xfff6e4,M.FABRIC)
  v.box(.007,.041,0,.141,.012,.177,0xf4e7cd,M.FABRIC)
  v.box(0,.042,.006,.148,.02,.031,brass,M.METAL)
  for(let s of sides){
   const x=s*.167
   v.box(x,.006,-.054,.012,.01,.107,silver,M.CHROME)
   v.box(x,.007,.038,s<0?.022:.015,.006,.089,silver,M.METAL)
   if(s>0)for(let i=-1;i<=1;i++)v.box(x+i*.008,.009,.091,.004,.004,.032,silver,M.CHROME)
  }
 }
 goblet(v.sub(.218,.138),l,kind%4===0?0x7b172a:0)
 if(kind%5!==2)rocks(v.sub(-.207,.141),l)
}
function table(q,l,w,kind,k,party){
 const stone=kind==='alcove',slab=kind==='communal',n=party.length/2,top=top473
 q.box(0,top-.039,0,w,.078,.799,stone?0xdecdba:slab?0x99512a:0x60311f,stone?M.TERRAZZO:M.MAPLE)
 if(l<1)return
 let supports=n>4?3:n>1?2:1
 for(let j=0;j<supports;j++){
  let x=(j-(supports-1)*.5)*w/supports
  q.pole(x,0,.011,.038,.248,dark,M.METAL,.191,9)
  q.pole(x,0,.039,.661,.054,dark,M.METAL,.048,7,false)
  if(l===2)q.pole(x,0,.044,.055,.059,brass,M.METAL,.058,8,false)
 }
 if(l===2)for(let s of sides)q.box(0,.68,s*.296,w-.187,.047,.046,dark,M.MAPLE)
 for(let i=0;i<n;i++){
  const x=(i-(n-1)*.5)*(w-.042)/n
  for(let j=0;j<2;j++){
   const ket=party[2*i+j]
   setting(q.sub(x,j?.209:-.209,j?pi:0,top),l,k*2+i+j,ket)
  }
  const v=q.sub(x+(i%2?.081:-.082),0,0,top)
  v.pole(0,0,0,.041,.036,slab?red:brass,M.METAL,.04,8)
  v.pole(0,0,.041,.022,.04,0xfdb355,M.GLOW,.04,8)
  if(l===2)v.pole(0,0,.063,.012,.043,brass,M.METAL,.038,9,false)
  if(l===2&&i===1&&!party.some(Boolean))q.flat(x-.033,top+.006,.004,.112,.137,0xffffff,M.SIGN,menu473())
 }
}
