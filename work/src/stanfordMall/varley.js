// Cream transoms, painted-panel clothing recesses and a glass partition
// copied in proportion from the Palo Alto opening photographs.
import {M,pi,TAU,cos,sin,rng,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {wall,rail,brass,milk,glow,letters} from './shopfront.js'
import {desk,display,globe,rack,runway,rounded} from './retail.js'
import {caseRow,leafPot} from './salon.js'
import {shoe,handbag,jacket,stack} from './merch.js'
import {mirror,wardrobe,boxRug,riser,fineRail,spots,fitting} from './fittings.js'
import {casement,fitOut,roomShell,entryPair,address} from './lease.js'
import {varley as u} from './aaPlan.js'
import {high} from './aaShell.js'
const {w,d,entry:E,width}=u
const seam=0xb49c7a,oat=0xe1d1b9,russet=0x7d3137,chalk=0xf3eada,iron=0x393835,wood=0xc79b70,H=4.186
const tones=[
 [0x3c2527,0x883139,0xa75b5c,0xf7ece0,0xdeceb5,0xad8362],
 [0x393937,0x383738,0x594f46,0xa69377,0xd9c8a9,0xf1e8dc],
 [0xe4d8c4,0xc1b095,0x887158,0x544e4a,0x393538,0x362b2f]
]
function face(q,l){
 wall(q,0,w,3.588,high-3.588,chalk,M.STUCCO,.36,.017)
 for(let [a,b]of [[0,.373],[3.349,E-width*.5],[E+width*.5,6.003],[w-.365,w]]){
  wall(q,a,b,0,3.591,chalk,M.STUCCO,.358,.031)
  rail(q,a,b,.151,.411,.302,seam,-.118,M.LIMESTONE)
  if(l)rail(q,a-.015,b+.015,3.531,.425,.12,oat,-.124)
 }
 for(let x of [.375,6.004]){
  casement(q,l,x,x+2.968,.211,3.588,3,oat,-.121,.143,2.327,.37,.047)
  wall(q,x,x+2.968,0,.217,oat,M.LIMESTONE,.335,.041)
  if(l)for(let y of [1.174,3.024])rail(q,x,x+2.968,y,.082,.039,oat,-.119)
 }
 entryPair(q,l,u,3.579,oat,-.165,brass,true,2.599)
 rail(q,0,w,3.613,.411,.167,0xe1d4c0,-.041)
 rail(q,0,w,3.714,.481,.062,chalk,-.041)
 rail(q,0,w,5.171,.375,.091,oat,-.081)
 if(l){
  rail(q,.02,w-.02,5.276,.497,.123,chalk,-.065)
  for(let x of [.171,w-.177]){
   q.box(x,2.193,.118,.175,.56,.168,seam,M.METAL)
   q.box(x,2.193,.172,.14,.44,.141,glow,M.GLOW)
  }
 }
 letters(q,w*.5,4.461,.158,2.861,.551,'VARLEY',iron,'Sans',509,12,false,.041)
 address(q,l,E,2.981,-.117,.455,1030,iron)
}
function shade(q,l,k=1){
 q.pole(0,0,3.016,.992,.011,seam,M.METAL)
 q.pole(0,0,2.739,.309*k,.382*k,0xd9b688,M.FABRIC,.251*k,11)
 q.pole(0,0,2.729,.023,.381*k,0xffdfad,M.GLOW,.38*k,11)
 if(l===2){
  for(let s=0;s<10;s++){
   let p=q.sub(0,0,s*TAU/10)
   p.pipe([.378*k,2.733,0],[.252*k,2.739+.3*k,0],.008,seam,M.METAL,.008,4)
  }
  for(let j=0;j<4;j++)q.pole(0,0,2.746+j*.087*k,.011,(.384-j*.035)*k,seam,M.METAL,(.384-j*.035)*k,11)
 }
}
function entrance(q,l){
 const mid=4.653
 for(let [x,X,c]of [[.1,2.76,0],[6.56,w-.1,1]]){
  let p=q.sub(0,-5.553)
  wall(p,x,X,0,1.873,oat,M.MAPLE,.119)
  casement(p,l,x,X,1.87,3.926,4,oat,.002,.122,2.831,.311,.046)
  fineRail(p.sub((x+X)*.5,.411),l,X-x-.216,tones[c],1,brass)
  for(let a of [x,X])p.box(a,2.01,0,.065,4.02,.168,oat,M.MAPLE)
 }
 rail(q,.125,w-.125,4.034,.711,.306,oat,-5.535,M.MAPLE)
 boxRug(q.sub(mid,-2.849),3.786,3.993,0xc6b394,0x7a695b)
 // Reeds gathered in a ribbed drum under a flat limestone top.
 let t=q.sub(mid,-3.487)
 t.pole(0,0,.034,.053,.483,seam,M.LIMESTONE,.482,19)
 t.pole(0,0,.076,.701,.286,wood,M.MAPLE,.288,17)
 t.pole(0,0,.782,.071,.789,0xe7cbaa,M.LIMESTONE,.788,25)
 if(l===2)for(let j=0;j<43;j++)t.sub(0,0,j*TAU/43).pole(.281,0,.083,.705,.015,seam,M.PLANK,.015,5)
 let R=rng(352)
 for(let j=0;j<3;j++)stack(t.sub((j-1)*.449,-.015,.067*j,.851),[russet,oat,iron][j],l,R,2)
 for(let x of [4.342,4.911])handbag(t.sub(x-mid,-.436,0,.853),wood,l,.882)
 let lamp=q.sub(mid,-2.94)
 globe(lamp,0,3.215,0,.358,seam,H,l)
 for(let j=0;j<6;j++){
  let m=j*.084-.206
  lamp.pole(0,0,3.215+m,.018,Math.sqrt(.136-m*m),seam,M.METAL,Math.sqrt(.136-m*m),13)
 }
}
function wreath(q,l,x){
 let t=q.sub(x,-.845,0,2.547)
 t.pole(0,0,.235,.822,.011,seam,M.METAL)
 for(let j=0;j<15;j++){
  let a=j*TAU/15
  t.ball(cos(a)*.282,sin(a)*.284,.013,.098,0x425733,M.SHRUB,.091,.081,4)
  if(l===2)t.ball(cos(a)*.259,sin(a)*.263,.127,.017,glow,M.GLOW,.021,.021,4)
 }
}
const P=pi/2,rows=[
 [1.847,-1.019,2.369,1.061,0,'show',1],[7.425,-1.023,2.589,1.211,0,'show',0],
 [.496,-3.162,2.531,.689,-P,'wall',1],[8.799,-3.194,2.212,.63,P,'boots',2],
 [4.653,-3.487,1.251,1.238,0,'drum'],[1.429,-5.171,2.811,.991,0,'screen'],[7.947,-5.171,2.721,.915,0,'screen'],
 [6.291,-4.589,.716,.67,0,'tree'],
 [.511,-8.827,4.689,.644,-P,'wall',1],[8.761,-8.811,4.757,.622,P,'wall',2],
 [4.691,-8.654,3.779,1.107,0,'table',0],
 [.552,-12.811,2.524,.618,-P,'boots',2],[8.821,-12.971,2.347,.616,P,'wall',0],
 [4.769,-12.858,3.132,.724,0,'hang',1],
 [4.344,-16.518,3.428,.915,0,'cash'],
 [.512,-16.329,2.931,.655,-P,'wall',0],[8.795,-16.678,2.731,.599,P,'boots',1],
 [7.657,-18.362,.682,.691,0,'tree'],
 [1.457,-21.971,2.376,.42,0,'curtain'],[7.662,-21.974,2.333,.421,0,'curtain']
]
function draw(q,l){
 face(q,l);roomShell(q,u,H,chalk,M.STUCCO,15,oat)
 if(!l)return
 entrance(q,l)
 for(let x of [1.864,7.441])wreath(q,l,x)
 for(let x of [1.144,8.122]){
  runway(q,l,x,-.876,x,1.341-d,H-.118,13,seam)
  rail(q.sub(x,-d*.5,pi/2),-d*.5,d*.5,H-.044,.154,.081,glow,-.082)
 }
 for(let x of [3.542,5.841])shade(q.sub(x,-8.551),l,1.04)
 for(let z of [-15.163,-19.118])mirror(q.sub(w-.205,z,P),l,1.149,2.713,seam)
 spots(q,l,rows,(p,W,D,k,j)=>{
  if(k==='show')riser(p,l,W,D,.228,oat,M.MAPLE,[[-.606,.069,.297,tones[j][1],true],[.242,-.145,-.132,tones[j][3],false]])
  if(k==='wall'||k==='boots')wardrobe(p,l,W,D,2.771,oat,seam,tones[j],1,k==='boots'?3:1)
  if(k==='hang')fineRail(p,l,W,tones[j],1,brass)
  if(k==='curtain')fitting(p,l,W,3.11,wood,seam,iron,'')
  if(k==='tree')leafPot(p,l,1.16,0x7e6141)
  if(k==='cash')desk(p,l,W,D,0xb99775,M.MAPLE,chalk,'VARLEY',iron)
  if(k==='table'){
   display(p,W,D,.841,wood,l,tones[j],0,true)
   let t=p.sub(.047,0,.167,.846)
   leafPot(t,l,.671,wood)
   for(let a of [0,1.64,2.65,3.672,5.382])t.ball(cos(a)*.218,.686,sin(a)*.19,.117,russet,M.FLOWER,.127,.099,5)
   for(let a of [-1,1])p.box((W*.5-.182)*a,.421,.445,.039,.669,.018,seam,M.METAL)
  }
 })
}
export function varley(plan){
 fitOut(plan,u,draw,rows,[[1.624,-3.86,-2.8,25,0x786854],[5.218,-9.766,1.43,35,russet],[7.401,-7.372,-.116,27,iron],[3.143,-17.522,1.423,28,oat],[4.471,-15.119,-1.444,23,0xbc693c],[2.059,-10.78,2.882,21,iron]],
  [[4.645,-2.582,3.882,.936],[4.582,-6.432,3.848,.958],[4.576,-10.777,3.854,.93],[4.237,-15.412,3.89,.962],[4.294,-19.983,3.425,.863]],M.PARQUET,0xd6b48e)
}
