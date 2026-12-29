// The 2026 redivision of CC. A glass portal, panelled menswear room,
// stacked sweater tables, striped awning and fitting rooms at the back.
import {M,pi,TAU,cos,sin,tint,rng} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {rack,desk,display,runway,globe} from './retail.js'
import {roomShell,fitOut,casement,address,entryPair} from './lease.js'
import {sconce,panel} from './fabric.js'
import {wall,rail,letters,chrome,black,brass,milk,glow,canopy} from './shopfront.js'
import {jcrew as u,H} from './ccPlan.js'
import {boxRug,wardrobe,spots,mirror,riser,placard,fitting} from './fittings.js'
import {form,jacket,folded} from './merch.js'
import {leafPot} from './salon.js'
import {sofa} from './ddHome.js'
const {w,d,entry:E,width:a}=u
const P=pi/2,Y=4.45
const oyster=0xf1eee1,navy=0x243443,pine=0x35534e,oak=0xbb9469,bow=0x94392e,brass1=0xb98946,blue=0x7390a0
const looks=[[0xf7f2e6,0xd2b38f,0x813730,0x353038,0x675a48,0x664336],[0xe5e6d9,0x96a7a7,0x476976,0x323f50,0x202430,0x343732],[0xe3bc6c,0xbf8e69,0x903128,0x646549,0x2f5049,0x232d2f]]
function front(q,l){
 let A=E-a*.5,B=E+a*.5
 panel(q,l,0,w,3.807,H,oyster,M.LIMESTONE,2.418)
 for(let [x,X]of [[0,.683],[4.893,A],[B,7.681],[w-.676,w]])wall(q,x,X,0,3.813,navy,M.METAL,.32,.078)
 for(let [x,X]of [[.684,4.895],[7.677,w-.677]]){
  casement(q,l,x,X,.304,3.813,3,navy,-.134,.166,2.832,.32,.066)
  wall(q,x,X,0,.312,navy,M.MAPLE,.329,.084)
  rail(q,x,X,.131,.382,.123,0x867664,-.078,M.TRAVERTINE)
 }
 entryPair(q,l,u,3.798,navy,-.163,brass,true,2.703)
 rail(q,0,w,3.866,.374,.153,navy,.047)
 rail(q,.011,w-.013,5.357,.418,.08,0xb9ae95,-.04)
 rail(q,.013,w-.015,5.496,.451,.145,oyster,-.016)
 for(let x of [.304,w-.347])sconce(q,l,x,2.154,.184,.621,navy)
 letters(q,w*.5,4.588,.109,3.476,.707,'J.CREW',navy,'Serif',589,4,false,.074)
 address(q,l,E,3.276,-.114,.411,1240,milk)
 if(!l)return
 for(let [x,X]of [[.543,5.002],[7.521,w-.549]]){
  canopy(q,x,X,1.017,3.731,navy,navy,l,{n:4,h:.122})
  let n=23,dx=(X-x)/n
  for(let i=0;i<n;i++){
   q.box(x+dx*(i+.5),3.641,1.07,dx-.002,.244,.021,i%2?oyster:navy,M.FABRIC)
   q.box(x+dx*(i+.5),3.809,.503,dx-.002,.024,1.119,i%2?oyster:navy,M.FABRIC)
  }
 }
}
function sail(){
 return pic('ssc-1240-flag',614,371,(g,w,h)=>{
  g.fillStyle='#a9c6cc';g.fillRect(0,0,w,h)
  g.fillStyle='#385164';g.fillRect(0,193,w,h)
  let R=rng(117)
  for(let j=0;j<56;j++){
   g.fillStyle=R.pick(['#7c909d','#aac3c9','#263e59'])
   g.fillRect(R()*w,196+R()*170,R.b(31,153),R.b(2,8))
  }
  for(let [x,y,s,c]of [[241,227,1.192,'#f8e5bc'],[423,248,.776,'#ac4338'],[124,211,.541,'#e2cb7e']]){
   g.save();g.translate(x,y);g.scale(s,s)
   g.fillStyle='#f9f2d4';g.fillRect(-2,-151,4,148)
   g.beginPath();g.moveTo(3,-142);g.lineTo(3,-22);g.lineTo(88,-22);g.fill()
   g.fillStyle=c;g.beginPath();g.moveTo(-4,-118);g.lineTo(-5,-18);g.lineTo(-77,-13);g.fill()
   g.fillRect(-84,-8,183,15)
   g.restore()
  }
 })
}
let rows=[
 [2.577,-1.048,3.563,1.243,.061,'window',0],[9.982,-1.123,3.686,1.239,-.051,'window',1],
 [4.109,-4.602,2.656,1.239,-.067,'edit',0],[8.162,-4.773,2.851,1.27,.091,'edit',1],
 [3.327,-8.456,3.034,.716,-P,'rail',2],[9.634,-8.045,3.137,.748,P,'rail',0],
 [6.253,-10.806,3.697,1.618,.051,'edit',2],
 [3.153,-13.565,.801,.793,0,'leaf'],[9.089,-13.496,.829,.806,0,'leaf'],
 [6.347,-15.327,4.346,.947,0,'checkout'],
 [3.812,-19.319,3.32,.751,P,'rail',1],[8.271,-19.441,3.149,.706,-P,'rail',0],
 [5.731,-23.072,3.952,1.42,0,'edit',1],
 [5.087,-26.649,2.513,.965,-.018,'seat'],
 [1.591,-28.96,2.631,.446,0,'room'],[10.726,-28.948,2.755,.436,0,'room']
]
for(let i=0;i<5;i++)for(let j of [0,1])rows.push([j?w-.531:.546,-4.837-i*4.662,4.228,.727,j?P:-P,'case',j?(i+1)%3:i%3])
function draw(q,l){
 front(q,l);roomShell(q,u,Y,oyster,M.STUCCO,15,navy)
 if(!l)return
 for(let x of [1.63,4.024,8.218,10.714])runway(q,l,x,-1.621,x,-28,Y-.213,17,snow)
 for(let z of [-2.724,-7.461,-12.181,-17.026,-21.56,-26.215]){
  rail(q,.11,w-.103,Y-.177,.27,.294,oyster,z,M.MAPLE)
  for(let x of [2.023,6.113,10.463])globe(q,x,3.102,z,.178,brass,Y-.162,l)
 }
 boxRug(q.sub(6.156,-4.564),8.088,3.618,0xba9f78,0x74453b)
 boxRug(q.sub(6.18,-22.447),7.246,4.381,0xa1a095,navy)
 for(let x of [.16,w-.158])mirror(q.sub(x,-26.332,x<2?-P:P),l,1.914,2.965,brass1)
 let p=q.sub(6.22,-28.993)
 p.box(0,2.012,.001,4.471,2.692,.089,navy,M.MAPLE)
 p.front(0,2.019,.055,4.31,2.549,milk,M.SIGN,sail())
 spots(q,l,rows,(f,W,D,key,j)=>{
  let t=looks[j]
  if(key==='window')riser(f,l,W,D,.295,oak,M.MAPLE,[[-1.042,.024,.302,t[0],false],[0,-.128,-.112,t[1],j===0],[1.04,.121,-.208,t[2],false]])
  if(key==='case')wardrobe(f,l,W,D,2.999,j===1?navy:oak,brass,t,0,j)
  if(key==='rail')rack(f,W-.092,l,t,j===2?1:0,brass1)
  if(key==='edit'){
   display(f,W,D,.783,oak,l,t,1)
   placard(f.sub(.113,.051,0,.789),l,.367,.242,'J.CREW')
  }
  if(key==='leaf')leafPot(f,l,1.417,navy)
  if(key==='checkout')desk(f,l,W,D,pine,M.PLANK,oyster,'J.CREW',milk)
  if(key==='seat')sofa(f,l,W,0x9f6645)
  if(key==='room')fitting(f,l,W,3.198,oak,brass1,navy,'')
 })
}
const snow=0xf4f0e1
export function jcrew(plan){
 fitOut(plan,u,draw,rows,[[3.123,-2.523,1.321,25,navy],[7.173,-3.723,-1.326,27,bow],[10.983,-5.266,.094,22,0x766240],[8.263,-7.837,.152,28,navy],[2.585,-7.293,-2.926,31,0x9d6843],[1.951,-11.088,2.553,23,pine],[6.778,-12.474,1.677,20,0xc6956b],[4.783,-16.364,1.579,29,0x343138],[7.376,-16.401,1.63,27,navy],[5.506,-14.113,-1.583,30,blue],[3.031,-18.309,-.055,21,pine],[9.515,-19.619,3.117,32,bow],[7.268,-24.417,1.461,34,navy]],
 [[2.821,-2.427,3.838,.966],[9.581,-2.411,3.796,1.011],[6.026,-6.661,4.462,1.063],[3.611,-11.422,3.726,1.086],[9.367,-11.426,3.781,1.062],[6.285,-15.749,4.815,1.108],[3.61,-20.855,3.842,.947],[9.247,-20.552,3.792,.955],[6.31,-25.268,4.29,1.031]],M.STRIP_OAK,0xd5b491)
}
