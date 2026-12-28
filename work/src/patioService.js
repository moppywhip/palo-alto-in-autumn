// Brown high-tops in the bar and the smaller yard. Cast black cafe
// chairs and round-footed steel tables on the stone court behind them.
import {M,pi,sin,cos,tint,rng} from './palette.js'
import {patioSeating} from './patioPlan.js'
import {glassWall} from './stemware.js'
const wood=M.PLANK,steel=M.METAL,china=M.STONE,glass=M.CHROME,cloth=M.FABRIC
const iron=0x252528,gun=0x353535,mahogany=0x542d20,dark=0x382624,oak=0x99532e
const linen=0xe1d5bb,ivory=0xffefdb
function cafeTable(t,w,d,h,type,i,l){
 const mesh=type==='iron',c=mesh?iron:mahogany,s=type==='tall'
 const N=s?0:mesh&&w>1.46?2:1
 if(s)for(let u of [-1,1])for(let z of [-1,1])t.box(u*(w/2-.092),.524,z*(d/2-.1),.081,1.032,.081,mahogany,wood)
 for(let a=0;a<N;a++){
  const u=(a-(N-1)*.5)*.921
  t.pole(u,0,.022,h-.046,.064,c,steel,.05,l===2?10:7,false)
  t.pole(u,0,.002,.064,.265,iron,steel,.176,9)
  if(l){
   t.pole(u,0,h-.126,.088,.083,gun,steel,.188,8)
   t.pole(u,0,.066,.05,.128,gun,steel,.081,8)
  }
 }
 t.box(0,h-.052,0,w,.082,d,c,mesh?steel:wood)
 t.box(.001,h-.013,.001,w-.056,.025,d-.055,mesh?0x3d4141:tint(s?0x9c6241:oak,.956+.092*cos(i*7.925)),mesh?steel:wood)
 if(!l)return
 if(mesh){
  for(let k=-7;k<=7;k++)t.box(k*(w-.117)/15,h+.002,0,.012,.006,d-.084,gun,steel)
  for(let z of [-.263,-.126,0,.126,.263])t.box(0,h+.003,z,w-.076,.004,.012,0x454445,steel)
 }else{
  t.box(0,h-.13,0,w-.124,.091,d-.124,dark,wood)
  if(!s)t.pole(0,0,.235,.057,.255,0x362f30,steel,.26,11)
 }
 if(w>1.27){
  const a=t.sub(.063*sin(i*2.271),0,.345*cos(i*3.291),h)
  a.box(0,.079,0,.162,.147,.093,0x1e2325,steel)
  a.box(.002,.149,0,.145,.036,.081,linen,cloth)
  for(let j of [-1,1]){
   const x=.119*j
   a.pole(x,0,.005,.109,.03,j>0?0xded5c3:0x473127,glass,.026,7)
   a.pole(x,0,.113,.026,.027,0x999798,glass,.025,7)
  }
 }
}
function chair(q,h,type,i,l){
 const counter=type==='counter',black=type==='iron'||counter,tall=type==='tall',seat=h-.307
 const c=counter?0xa19c95:black?iron:tint(mahogany,.943+.184*cos(i*1.991)),m=black?steel:wood
 const w=black?.023:.046
 if(type==='bar'){
  q.pole(0,0,.044,seat-.069,.046,iron,steel,.058,9)
  q.pole(0,0,0,.037,.212,gun,steel,.157,9)
  q.pole(0,0,seat-.092,.077,.219,dark,wood,.212,11)
  q.pole(0,0,seat-.043,.054,.211,0x462827,M.FABRIC,.201,11)
  if(l){
   q.pole(0,0,.257,.027,.19,0xaa8664,glass,.188,11)
   for(let s of [-1,1])q.beam([s*.129,seat-.072,-.146],[s*.179,seat+.281,-.215],.023,.029,iron,steel)
   q.box(0,seat+.234,-.219,.387,.133,.04,dark,wood)
   q.box(0,seat+.26,-.201,.357,.079,.042,0x653622,cloth)
  }
  return
 }
 if(counter){
  for(let s of [-1,1]){
   q.box(.178*s,.271,0,.016,.022,.36,c,steel)
   q.box(0,.251,.177*s,.369,.021,.023,c,steel)
   q.box(.184*s,.834,-.197,.019,.321,.023,c,steel)
  }
  q.box(0,.978,-.203,.396,.054,.027,c,steel)
  q.box(0,.947,-.204,.375,.018,.018,0x545250,steel)
 }
 q.box(0,seat-.047,-.002,.433,.073,.419,c,m)
 q.box(0,seat-.011,.002,.409,.027,.398,black?0x373839:tall?0x84492b:0x4e3128,black?steel:tall?wood:cloth)
 for(let s of [-1,1])for(let j of [-1,1]){
  const a=.179*s,b=.161*j
  q.beam([a*1.133,.005,b*1.147],[a,seat-.036,b],w,w,c,m)
 }
 if(!l||counter)return
 for(let s of [-1,1])q.beam([s*.182,seat-.041,-.175],[s*.188,seat+.414,-.246],w,w,c,m)
 if(black){
  // A fan backed chair with a crisscross of wire.
  q.ring(0,seat+.371,-.242,.178,.103,.023,iron,steel,9)
  q.box(0,seat+.148,-.192,.397,.022,.026,iron,steel)
  q.box(0,seat+.381,-.231,.402,.026,.031,iron,steel)
  if(l===2)for(let s of [-1,1])for(let j=0;j<3;j++){
   q.pipe([s*(j*.096-.154),seat+.156,-.194],[s*(j*.096-.039),seat+.371,-.23],.009,gun,steel,.01,5,false)
  }
 }else{
  for(let j=0;j<3;j++)q.box(0,seat+.15+.116*j,-.2-.019*j,.406,.07,.033,c,wood)
  q.box(0,.258,.18,.398,.045,.037,tint(c,1.308),wood)
  for(let s of [-1,1])q.box(s*.19,.23,-.007,.038,.052,.378,c,wood)
 }
}
export function drink(q,l,id,full=true){
 const type=id%5,juice=type===3||type===4
 const h=type===2?.132:.186
 const beer=[0xdaa237,0x7f3921,0x713c24,0xb75124,0xc5c6ab][type]
 q.pole(0,0,.002,.006,.065,id%2?linen:0xa33925,cloth,.066,8)
 q.pole(0,0,.01,.012,.039,glassWall(6.2),78,.042,9)
 q.pole(0,0,.022,h-.015,.042,glassWall(2.4),78,.052,10,false)
 q.pole(0,0,h+.005,.003,.052,0xd9d9cd,glass,.052,10,false)
 if(full)q.pole(0,0,.022,h-.03,.039,beer,M.GLAZE,.049,10)
 if(!l||!full)return
 if(!juice)q.pole(0,0,h-.012,.016,.049,ivory,china,.048,10)
 q.pipe([.014,.031,.038],[.013,h-.014,.048],.0026,0xe8d3a3,glass,.004,5,false)
 if(juice&&full){
  q.pipe([-.024,h-.007,.005],[-.053,h+.091,.01],.004,0x302428,steel,.005,5,false)
  q.disk(.041,h+.007,.017,.029,.031,0x97af38,china,9)
  if(l===2)for(let s of [-1,1])q.box(.009*s,h+.01,.019*s,.021,.011,.021,0xdbcc9e,glass)
 }
}
function burger(q,l,i,r){
 q.box(0,.017,0,.315,.027,.231,0x292723,steel)
 q.box(0,.034,.003,.297,.011,.218,0xf6e5c5,cloth)
 const t=q.sub(-.058,-.016,0,.04)
 t.pole(0,0,0,.031,.072,0xb45d21,china,.081,11)
 t.pole(0,0,.033,.026,.08,0x5e311c,china,.079,10)
 for(let k=0;k<4;k++){
  const a=k*pi/2+.41
  t.sub(.05*cos(a),.05*sin(a),a).box(0,.065,-.009,.082,.009,.083,0xf2b53f,china)
 }
 t.pole(0,0,.07,.009,.077,0xc64528,china,.072,9)
 t.pole(0,0,.083,.015,.089,0x69a03f,china,.075,9)
 t.ball(0,.11,0,.084,0xd88c3a,china,.033,.08,9)
 t.pole(0,0,.121,.073,.002,0xe6c183,wood,.004,5)
 if(l===2)for(let j=0;j<8;j++){
  const x=r.b(-.045,.045)
  t.box(x,.143-x*x*1.21,r.b(-.018,.018),.008,.004,.004,0xf1db9a,china)
 }
 for(let j=0;j<(l===2?15:8);j++){
  const t=q.sub(r.b(.049,.109),r.b(-.055,.056),r.b(.2,3.42))
  t.beam([-.056,.051+.0018*j,0],[.054,.047+r.b(.011,.034),.017],.011,.013,r.pick([0xd68d2c,0xf3ba44,0xe49726]),china)
 }
}
function plate(q,l,i,r,salad){
 q.pole(0,0,.007,.013,.106,0xe2dfd1,china,.146,12)
 q.pole(0,0,.021,.005,.146,ivory,china,.145,13)
 q.pole(0,0,.025,.006,.109,tint(0xf5d38e,r.b(.806,1)),china,.115,12)
 const c=salad?[0x77a545,0x426229,0xce3831,0xf8d962,0x638f31]:[0xc26531,0x99422b,0xd27824,0xe49136]
 for(let j=0;j<(l===2?15:7);j++){
  const a=j*2.401+.17*i,R=.031+.072*j/15
  const t=q.sub(R*cos(a),R*sin(a),r.b(-2,2))
  t.box(0,.037+r()*.022,.001,.036+r()*.031,.019+r()*.016,.034,r.pick(c),china)
 }
 q.ball(0,.062,0,.065,salad?0x85a03a:0xc16226,china,.015,.05,6)
 if(l===2){
  q.ball(-.053,.064,.02,.024,0xebdcab,china,.016,.026,6)
  q.pole(.091,-.079,.024,.03,.029,ivory,china,.039,7)
  q.pole(.091,-.079,.054,.003,.034,0xbf371d,china,.033,7)
 }
}
function cover(t,h,k,type,i,l){
 const r=rng(i*181+412),x=i%3===0?-.195:.204
 const v=t.sub(0,0,0,h+.004)
 const bar=type==='bar'
 drink(v.sub(x,.492),l,i,k>0||i%2===0)
 if(k<0)return
 const p=v.sub(0,.443,.092*sin(1.573*i))
 if(type!=='iron'&&i%3===2)burger(p,l,i,r)
 else if(!bar||i%2===0)plate(p,l,i,r,i%3===1)
 if(l===2){
  const n=v.sub(-x,.422,.231*cos(i*.488))
  n.box(0,.002,.005,.077,.007,.186,ivory,cloth)
  n.box(.023,.011,.002,.012,.007,.173,0xc7bdac,glass)
 }
}
export function service412(b,l,rear){
 patioSeating(b,(t,w,d,h,type,i)=>{
  cafeTable(t,w,d,h,type,i,l)
 },(q,k,h,type,i)=>{
  chair(q,h,type,i,l)
  if(k&&l)cover(q,h,k,type,i,l)
 },rear)
}
