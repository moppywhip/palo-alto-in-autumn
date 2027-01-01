// The mattress floor facing El Camino. Two banks flank a clear aisle
// to the double doors. Display cards sit at the foot of each bed.
import {M,tint,cos,sin} from './palette.js'
import {pic,textFit} from './atlas.js'
import {cushion} from './upholstery.js'
import {glass,room,entry} from './display.js'
import {canopy,entryCheeks} from './calOxfordWestCanvas.js'
import {block,cuts,face,front,lid,chalk,ink,steel,nickel,ledge} from './calOxfordWestPlan.js'

const denim=0x102e69,navy=0x253754,mist=0xe8e9e4,pearl=0xf3eee4
const walnuts=[0x765441,0x66524c,0x9f7958]
function wordmark(){
 return pic('2080 Sleepworld',483,56,(c,w,h)=>{
  // The initial M extends below the other rounded letters.
  c.strokeStyle='#fff';c.lineWidth=6.1;c.lineCap='round';c.lineJoin='round'
  c.beginPath();c.moveTo(9,32)
  c.bezierCurveTo(1,52,14,50,14,32);c.lineTo(14,15)
  c.bezierCurveTo(15,7,20,17,24,24)
  c.bezierCurveTo(30,14,35,7,35,17);c.lineTo(35,37);c.stroke()
  textFit(c,"ancini’s",92,25,111,27,'Arial Rounded MT Bold',700,'#fff',1)
  textFit(c,'SLEEPWORLD',313,25,310,36,'Sans',900,'#fff',.725,true)
 })
}
function windowCard(){
 return pic('2080 Finance window',128,171,(c,w,h)=>{
  c.fillStyle='#272e5c';c.fillRect(0,0,w,h)
  c.fillStyle='#b0394b';c.fillRect(0,0,w,116)
  for(let j=0;j<7;j++){
   c.fillStyle=j%2?'#cf434a':'#a62741'
   c.beginPath();c.moveTo(w/2,92);c.lineTo(j*w/7,0);c.lineTo((j+1)*w/7,0);c.fill()
  }
  textFit(c,'0%',64,51,106,67,'Helvetica Neue',800,'#fff',2)
  textFit(c,'Financing',64,99,108,24,'Helvetica Neue',600,'#fff')
  textFit(c,"Mancini’s",64,135,93,17,'Arial Rounded MT Bold',800,'#fff')
  textFit(c,'SLEEPWORLD',64,151,90,11,'Helvetica Neue',900,'#fff',1,true)
 })
}
function mattress(a,l,i,row){
 const wood=walnuts[i%3],c=[0xe2ded6,0xebebe8,0xdbdce0,0xded5c4][i%4]
 const edge=[navy,0x53545c,0x4c606b][i%3],h=.612+.026*(i%3)
 const w=i%3===1?1.88:1.616,k=l&&row===0?1:0
 a.box(0,.324,.013,w-.048,.239,2.047,wood,M.PLANK,31)
 a.box(0,.753,-1.052,w+.096,1.13,.074,wood,M.PLANK,31)
 a.box(0,.818,-1.004,w-.096,.765,.047,tint(wood,1.127),M.MAPLE,1)
 cushion(a,k,0,h-.021,0,w,.337,2.029,edge,-1,0,0,.061)
 cushion(a,k,0,h+.144,0,w+.013,.142,2.048,c,-1,0,0,.067)
 if(!l)return
 for(let s of [-1,1]){
  const t=a.sub(w*.434*s,.918)
  t.box(0,.214,0,.072,.145,.086,tint(wood,.694),M.PLANK,15)
  if(row===0&&l===2){
   a.front(s*(w*.5-.262),h-.024,1.019,.221,.059,0xd5cdb9,M.FABRIC)
   a.front(s*(w*.5-.262),h-.024,1.027,.172,.026,edge,M.FABRIC)
  }
  if(row===0||l===2)cushion(a,k,s*w*.231,h+.283,-.657,.68,.185,.442,
   pearl,-1,-.207,.033*s,.086)
 }
 // A dark runner wraps over the end and a small white spec card
 // stands in a clear holder to one side.
 a.box(0,h+.219,.721,w-.109,.014,.386,edge,M.FABRIC,29)
 a.front(0,h-.006,1.032,w-.112,.181,tint(edge,1.172),M.FABRIC)
 const card=a.sub(.341,1.053,.091)
 card.box(0,h+.002,.017,.262,.264,.022,pearl,M.MATTE)
 card.front(0,h+.087,.031,.248,.073,denim,M.MATTE)
 for(let j=0;j<3;j++)card.front(-.017,h+.013-.039*j,.033,.198-j*.034,.01,steel,M.MATTE)
}
function balloons(q,l){
 if(!l)return
 for(let i=0;i<3;i++){
  const x=.211*cos(2.1*i),z=.217*sin(2.1*i),h=2.37+.204*i
  q.pipe([0,.397,0],[x,h-.169,z],.0047,nickel,M.METAL,.0047,4,false)
  q.ball(x,h,z,.17,i===1?0x849ac0:0x285bc0,M.METAL,.207,.166,l===2?10:7)
  q.pole(x,z,h-.216,.036,.026,denim,M.MATTE,.012,6)
 }
}
function showroom(q,l){
 room(q,23.014,3.104,10.184,0xc8b599,0xb29d80,0xeae7da,.162)
 q.flat(0,.167,-5.139,22.829,10.087,0xb09c81,M.FABRIC)
 for(let i=0;i<3;i++){
  const z=-1.622-i*3.526
  for(let j=0;j<6;j++){
   q.box(j*3.686-9.183,3.067,z,1.425,.036,.526,0xffeccf,M.GLOW,45)
  }
 }
 for(let [i,x]of [-7.948,-5.324,-2.661,-.046,4.563,7.066,9.52].entries()){
  mattress(q.sub(x,-1.974),l,i,0)
  if(l)mattress(q.sub(x-.091,-5.623),l,i+2,1)
 }
 balloons(q.sub(-3.984,-1.75),l)
 balloons(q.sub(8.308,-.957),l)
}
function vista(q,l,a,b,n){
 const u=(b+a)/2,w=b-a
 glass(q,u,w,.356,3.027,-.029,.254)
 q.box(u,.186,-.172,w+.06,.343,.357,chalk,M.STUCCO,15)
 for(let y of [.356,3.028])q.box(u,y,-.037,w+.086,.061,.123,nickel,M.METAL,61)
 for(let i=0;i<=n;i++){
  const x=a+w*i/n
  q.box(x,1.689,-.039,.053,2.666,.103,steel,M.METAL,13)
  if(l===2)q.front(x,1.687,.015,.019,2.605,0xe2ded7,M.CHROME)
 }
}
export function sleepworld(f,l,g){
 const x=2.251,w=2.177
 if(g)return block(g,f,2,x,w,.518)
 const q=front(f,2),h=q.len*.5
 lid(f,l,2)
 showroom(q,l)
 // Blank return at the party wall and two unequal runs of bays on either side
 // of the recessed entrance. A deep blue canopy runs almost to
 // the edge of the angled north window.
 q.box((-h-9.206)/2,2.301,-.178,h-9.206,4.726,.404,chalk,M.STUCCO,15)
 q.box(h-.228,2.307,-.182,.449,4.668,.413,chalk,M.STUCCO,15)
 q.box(0,3.847,-.217,q.len-.007,1.649,.403,chalk,M.STUCCO,3)
 q.box(0,4.685,-.182,q.len+.039,.061,.496,nickel,M.METAL,61)
 vista(q,l,-9.222,x-w/2,5)
 vista(q,l,x+w/2,h-.422,4)
 entryCheeks(q,l,x,w,.543,3.043,steel)
 entry(q,x,-.539,2.064,3.044,nickel,l,'2080',true,2.588,ledge)
 const L=cuts[2]-2.099,R=cuts[3]+.256
 canopy(f,l,[face(L),face(R)],3.041,3.994,.685,.81,denim)
 q.front(-5.206,3.505,.816,7.652,.923,0xf2f3fc,M.SIGN,wordmark())
 if(!l)return
 for(let x of [-7.935,-.594,5.387,9.048]){
  q.box(x,3.014,.372,1.129,.038,.077,0xf4e8c4,M.GLOW,45)
 }
 q.front(-1.979,1.625,-.102,.856,1.144,mist,M.SIGN,windowCard())
 for(let u of [-2.333,-1.624])q.pole(u,-.113,2.191,.907,.006,ink,M.METAL,.006,4,false)
}
