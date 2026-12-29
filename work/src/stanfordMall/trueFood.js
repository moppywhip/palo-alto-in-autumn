// True Food Kitchen at BB1140. The changing depth of the terrace follows
// the pedestrian walk while the wall behind it follows the lease line.
// Preserve the passage between the rolling herb carts and the open doors.
import {M,pi,TAU,sin,cos,min,max,abs,tint,rng,floor,ceil} from '../palette.js'
import {pic,sign,textFit} from '../atlas.js'
import {glass,glazing,tablet} from '../display.js'
import {bush,tuft} from '../garden.js'
import {point,along,local,range} from './axis.js'
import {tfk,TFK,tfkDoor,tfkFoot,tfkD,tfkN,tfkSpan} from './gardenPlan.js'
import {fasciaY} from './gardenShell.js'
import {drifts,blades} from './flowers.js'
import {rail,span,wall,slab,soffitLamp,openPair,letters,black,milk,glow,brass,chrome} from './shopfront.js'
import {rackway,box,desk,lamp,stand,fill,casework} from './retail.js'
import {bottle} from './merch.js'
import {cup} from './table.js'
import {kitchen,diningRoom,truePeople} from './trueRoom.js'

export const leaf=0x708631,fruit=0xd2b73e,pearl=0xf3eee4,salt=0xe7e4d4
export const felt=0x729025,soil=0x30291f,steel=0x242526,cedar=0xb48660,honey=0xe3b976
const aged=0x896046,herbs=[0x418041,0x64964b,0x738338,0x47753f]
const gleam=0xe2e3d1,maize=0xf2c840,blackened=0x3d3733,pine=0x242917
const H=4.072,D=tfkDoor-TFK
import {lumber,setting} from './trueCraft.js'
function graphic(){
 return pic('ssc.true',396,171,(g,w,h)=>{
  textFit(g,'True Food',209,58,347,87,'"Avenir Next",Sans',420,'#f9f7ed',2)
  textFit(g,'kitchen',306,127,148,41,'"Avenir Next",Sans',510,'#f9f7ec',4)
  g.lineWidth=5.3;g.strokeStyle='#ffcb24';g.lineCap='round'
  for(let [x,y,X,Y]of [[17,112,214,123],[22,113,217,143],[32,147,213,116],[21,136,205,108],[18,123,214,133],[28,156,198,134]]){
   g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
  }
 })
}
function facade(b,k,l){
 const q=tfk(b)
 for(let x of [0,4.911,10.918,13.649,16.04,20.792])q.box(x,H*.512,-.137,.151,H+.032,.387,steel,M.METAL,15)
 const a=D-1.174,u=D+1.174
 for(let [x,X,n]of [[.072,4.93,3],[4.93,10.923,4],[10.923,a,2],[u,20.795,3]]){
  glazing(q,(x+X)/2,X-x,.087,H,n,steel,l,-.114,2.921,.058,.363)
  q.box((x+X)/2,.133,-.062,X-x,.229,.129,steel,M.METAL,31)
  if(l===2&&x<9)q.box((x+X)/2,1.293,-.076,X-x,.042,.096,steel,M.METAL)
 }
 openPair(q,D,-.122,u-a,H,steel,l,{split:2.908,silver:0x997c5e})
 const m=10.671,d=2.043
 lumber(q,0,m,3.986,fasciaY-3.986,.074,l)
 q.box((m+tfkSpan)/2,4.821,d/2-.211,tfkSpan-m,1.933,d+.414,0xaf7c56,M.MAPLE)
 lumber(q,m,tfkSpan,3.831,fasciaY-3.831,d+.033,l,0xc4966a)
 lumber(q.sub(m,d,pi/2),-d,0,3.873,2.091,.021,l,0xc39164)
 lumber(q.sub(tfkSpan,d,-pi/2),0,d,3.871,2.111,.021,l,0xc39164)
 rail(q,m-.061,tfkSpan+.062,5.968,.187,.124,steel,d+.024)
 q.box((m+tfkSpan)/2,3.819,d/2,tfkSpan-m+.022,.092,d,0xc89761,M.PLANK)
 for(let y of [4.832,4.813])q.front(D+.443,y,d+(y>4.82?.129:.042),4.351,1.767,y>4.82?milk:soil,y>4.82?M.LIT:M.SIGN,graphic(),1.032)
 if(!l)return
 for(let x of [11.638,13.315,16.562,19.676])soffitLamp(q,x,3.777,1.447,l,0xa79269,.108)
 sign(q,18.345,1.49,-.082,1.104,.197,'TRUE FOOD',milk,'Sans',515,8)
 for(let j=0;j<5;j++)q.front(18.354,1.266-.052*j,-.078,j%2?.474:.724,.017,milk,M.GLOW)
 sign(q,D,3.47,-.081,1.271,.137,'1140',milk,'Sans',600,9)
}
function parasol(f,l){
 const n=8,h=2.423,d=1.324
 f.pole(0,0,0,h+.37,.032,0xd8d8c8,M.METAL,.026,7)
 f.pole(0,0,h+.312,.058,.047,steel,M.METAL,.041,6)
 const color=0xc8d775
 for(let j=0;j<n;j++){
  const pt=k=>[d*cos(k*TAU/n),h,d*sin(k*TAU/n)]
  let A=pt(j),B=pt(j+1)
  let a=f.p(...A),b=f.p(...B),c=f.p(0,h+.311,0)
  f.b.tri(c,b,a,tint(color,j%2?.993:1.076),M.FABRIC)
  f.b.tri(f.p(0,h+.307,0),f.p(A[0],h-.014,A[2]),f.p(B[0],h-.014,B[2]),0xb1c861,M.FABRIC)
  f.beam(A,B,.037,.033,color,M.FABRIC)
  if(l){
   f.pipe([0,h+.291,0],A,.012,gleam,M.METAL,.013,4,false)
   f.pipe([0,h-.169,0],[A[0]*.459,h+.126,A[2]*.459],.011,gleam,M.METAL,.011,4,false)
   f.box(A[0],h-.041,A[2],.032,.073,.031,copper,M.METAL)
  }
 }
}
const copper=0x896146
function railCase(f,w,l,wall=true){
 let P=rng(f.x*13.729+f.z)
 f.box(0,.465,0,w,.882,.469,0xc09065,M.MAPLE,31)
 if(l)for(let i=0;i<5;i++)f.box(0,.127+i*.161,.239,w,.145,.023,tint(0xd4b288,P.b(.818,1.142)),M.PLANK,1)
 f.box(0,.929,0,w+.034,.063,.496,0x383733,M.METAL,31)
 f.flat(0,.965,0,w-.09,.422,0x453a2f,M.SOIL)
 const n=ceil(w/.915)
 for(let i=0;i<=n;i++)for(let s of [-1,1])f.box(w*(i/n-.5),.471,s*.231,.046,.929,.074,steel,M.METAL,31)
 if(!l)return
 for(let x=.129-w*.5;x<w*.5;x+=.314){
  const c=P.pick(herbs)
  bush(f,x,.956,0,.224,P.b(.219,.316),c,P,l,wall?.47:0)
  if(l===2&&P()<.331)for(let j=0;j<4;j++)bush(f,x+P.b(-.083,.048),.896-j*.119,.231+j*.011,.146,.183,c,P,1)
 }
}
function herbCart(f,l,c,k){
 const w=1.023
 f.box(0,.711,0,w,.28,.421,c,M.METAL)
 f.box(0,.853,0,w+.043,.043,.462,c,M.METAL)
 f.flat(0,.877,0,w-.023,.386,soil,M.SOIL)
 for(let s of [-1,1]){
  f.box(0,.179,s*.171,w-.118,.021,.026,chrome,M.METAL)
  for(let t of [-1,1]){
   f.box(s*.462,.361,t*.171,.022,.613,.022,chrome,M.CHROME,15)
   let q=f.sub(s*.462,t*.171,pi*.5)
   q.pipe([-.023,.057,0],[.023,.057,0],.057,0x494844,M.MATTE,.057,7)
  }
 }
 if(!l)return
 const P=rng(f.x+f.z*.117)
 for(let j=-1;j<=1;j++){
  bush(f,j*.281,.867,0,.244,.362,P.pick(herbs),P,l)
  if(l===2){
   for(let i=0;i<7;i++)f.ball(.289*j+P.b(-.156,.108),P.b(1.03,1.184),P.b(-.104,.127),.029,0x87ab57,M.LEAF,.032,.042,5)
  }
 }
 const g=f.sub(.04,.139,0,1.137)
 g.box(0,-.052,0,.023,.209,.019,ash,M.MAPLE)
 g.box(0,.041,0,.262,.107,.023,ash,M.MAPLE)
 if(l===2)sign(g,0,.039,.018,.236,.086,k?'BASIL':'MINT',soil,'Sans',549,6)
}
const ash=0xdcb985
function aluminum(q,l,c){
 q.box(0,.448,0,.434,.043,.411,c,M.METAL)
 q.box(0,.699,-.218,.432,.206,.037,c,M.METAL)
 if(!l)return
 for(let s of [-1,1]){
  q.pipe([s*.217,.011,.231],[s*.171,.436,.151],.018,c,M.METAL,.023,5)
  q.pipe([s*.215,.011,-.226],[s*.161,.441,-.161],.018,c,M.METAL,.023,5)
  q.pipe([s*.161,.441,-.161],[s*.218,.841,-.229],.022,c,M.METAL,.023,5)
  q.pipe([s*.19,.123,.186],[s*.19,.123,-.186],.013,c,M.METAL,.014,5,false)
 }
 q.box(0,.818,-.234,.477,.047,.052,c,M.METAL)
}
const patio=[
 [8.99,1.598,.0,1.377,0,[23,33,0,22]],
 [8.981,4.192,0,1.426,1,[0,0,29,27]],
 [11.785,1.911,0,.856,2,[25,24]],
 [11.775,4.801,0,.845,1,[21,31]],
 [18.697,1.435,0,1.436,2,[34,0,26,0]],
 [18.73,3.729,0,1.487,1,[25,29,33,26]]
]
function terrace(f,l,plan){
 const ends=[
  [7.222,3.471,-pi*.5,5.643],
  [10.334,6.163,-.069,6.38],[18.591,5.579,-.069,4.186],
  [20.682,3.054,pi*.5,4.862]
 ]
 for(let [x,z,a,w]of ends){
  const q=f.sub(x,z,a)
  if(plan)box(plan,q,0,0,w,.474)
  else railCase(q,w,l)
 }
 for(let s of [-1,1])for(let z of [1.801,3.377,4.917]){
  let q=f.sub(D+s*1.391,z,s===1?pi/2:-pi/2)
  if(plan)box(plan,q,0,0,1.014,.441)
  else herbCart(q,l,z===3.377?maize:pearl,s<0)
 }
 for(let [x,z,a,w,k,people]of patio){
  const q=f.sub(x,z,a),n=w>.961?2:1
  if(plan)box(plan,q,0,0,w,.767)
  else{
   q.box(0,.751,0,w,.049,.782,honey,M.MAPLE)
   q.pole(0,0,.031,.713,.063,0xdedccb,M.METAL,.064,9)
   q.pole(0,0,0,.052,.281,0xd9d8c0,M.METAL,.267,8)
   if(k!==1||w<1.2)parasol(q,l)
  }
  for(let s of [-1,1])for(let i=0;i<n;i++){
   let t=q.sub((i-(n-1)*.5)*.691,.695*s,s<0?0:pi)
   let person=people[(s===1?n:0)+i]
   if(plan){
    box(plan,t,0,0,.439,.471)
    if(person)plan.seat(t,person)
   }else{
    aluminum(t,l,[0xa9c951,0xe3d9ca,0xe8bc26][k])
    if(l)setting(t,.561,.783,l,person)
   }
  }
 }
}
export function trueFood(plan){
 const q=tfk(null)
 fill(plan,q,tfkFoot,0xbe8852,M.STRIP_OAK)
 plan.add(-1.898,33.951,12.34,facade)
 plan.add(1.794,30.867,10.941,(b,k,l)=>terrace(tfk(b,.15),l))
 terrace(tfk(null,.15),0,plan)
 plan.nav.push(g=>{
  span(g,q,0,D-1.051,-.096,.201)
  span(g,q,D+1.051,tfkSpan,-.096,.201)
  g.rect(q,.094,-tfkD*.5,.178,tfkD)
  span(g,q,0,tfkN(-tfkD),-tfkD+.074,.192)
 })
 plan.add(-11.151,32.319,17.131,(b,k,l)=>diningRoom(tfk(b),l))
 plan.add(-13.983,28.301,11.223,(b,k,l)=>kitchen(tfk(b),l))
 truePeople(plan,q)
}
