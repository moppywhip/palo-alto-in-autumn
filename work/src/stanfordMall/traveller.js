import {M,pi,sin,cos,rng,tint,TAU} from '../palette.js'
import {sign,pic} from '../atlas.js'
import {rail,letters,boards,wall,glow,brass,black,milk} from './shopfront.js'
import {fitOut,roomShell,entryPair,casement} from './lease.js'
import {sconce,panel} from './fabric.js'
import {rowLamps,litShop} from './boutique.js'
import {banana,T} from './aislePlan.js'
import {leafPot,ring} from './salon.js'
import {boxRug,mirror} from './fittings.js'
import {goods,lantern} from './atelier.js'
import {casework,globe,rounded} from './retail.js'

const P=pi/2,oak=0x936445,wood=0x5f3b28,cream=0xe8dec8,bronze=0x786145,iron=0x332f29,sand=0xb7a17c,fern=0x4d5b3c
const goodsPlan={wood,trim:brass,tones:[0xdfc9a2,0x44342a,0x64634d,0xb8875c,0x453c33,0xe6dfce,0x9b613f,0x3c3d3a],finish:cream,ink:brass,base:sand,drape:0x97745a,brand:'BANANA REPUBLIC',skirt:1}
const cases=[
 [3.007,-1.217,4.59,1.288,0,'window',2],[11.984,-1.211,4.267,1.281,0,'window',0],
 [1.131,-2.682,.981,.848,0,'pot'],[14.187,-2.849,1.072,.957,0,'pot'],
 [7.629,-5.812,4.803,1.489,0,'shirts'],[7.613,-8.174,3.387,1.126,0,'table',1],
 [3.108,-7.637,3.592,.711,-P,'rail'],[12.337,-7.923,3.182,.682,P,'rail',3],
 [2.811,-12.371,3.426,.664,-P,'rail',2],[11.762,-12.12,3.887,.699,P,'rail'],
 [7.646,-12.033,3.827,1.576,0,'center',5],
 [11.27,-15.772,4.115,1.368,0,'shirts'],[3.816,-15.913,3.283,1.241,0,'table'],
 [4.386,-20.761,5.769,.958,0,'shop'],[10.698,-20.271,3.459,1.441,0,'table',1],
 [1.183,-20.429,.983,.879,0,'pot'],[8.271,-23.371,.984,.719,0,'pot'],
 [4.397,-23.546,6.071,.628,0,'mural'],[11.928,-23.883,2.319,.548,0,'bench'],

 [14.545,-17.246,3.652,.888,P,'window',1],[14.502,-22.695,4.23,.754,P,'window',4]]
for(let i=0;i<5;i++)cases.push([.617,-5.536-i*3.72,3.593,.738,-P,['bag','bay','shoe','bay','stack'][i],i])
for(let i=0;i<3;i++)cases.push([14.67,-4.883-i*3.64,3.423,.693,P,['bay','mix','glass'][i],i])
for(let i=0;i<4;i++)cases.push([8.741+i*1.746,-27.371,1.645,.276,0,'dress'])
for(let i=0;i<2;i++)cases.push([2.624+i*3.45,-27.24,3.241,.761,0,'bay',2])
function canopyLeaves(){
 return pic('ssc:expedition',512,221,(g,w,h)=>{
  const r=rng(867)
  g.fillStyle='#e7c894';g.fillRect(0,0,w,h)
  g.fillStyle='#e9b35e';g.beginPath();g.arc(368,69,57,0,6.29);g.fill()
  for(let j=0;j<5;j++){
   g.fillStyle=['#bea26b','#a78853','#847f4c','#575f40','#2d3e2d'][j]
   g.beginPath();g.moveTo(0,h)
   for(let i=0;i<=21;i++)g.lineTo(i*26,88+j*27+sin(i*.41-j*.6)*26+r.b(-4,6))
   g.lineTo(w,h);g.fill()
  }
  for(let [x,y,k]of [[79,57,1.258],[432,82,.888],[389,141,.599],[168,136,.527],[34,81,.863]]){
   g.save();g.translate(x,y);g.scale(k,k)
   g.lineWidth=5;g.strokeStyle='#45352a';g.beginPath();g.moveTo(0,0);g.lineTo(19,177);g.stroke()
   for(let i=0;i<11;i++){
    g.save();g.rotate(-1.33+i*.554);g.fillStyle=i%3?'#345142':'#43583b'
    g.beginPath();g.moveTo(0,0);g.lineTo(19,-8);g.lineTo(52,-7);g.lineTo(68,12);g.lineTo(46,4);g.lineTo(34,10);g.lineTo(31,3);g.lineTo(18,6);g.fill()
    g.restore()
   }g.restore()
  }
 })
}
function front(q,l,u){
 const {w,d}=u,X=u.entry-u.width*.5,B=u.entry+u.width*.5
 for(let [v,V]of [[0,.648],[5.784,X],[B,9.497],[w-.747,w]]){
  panel(q,l,v,V,0,4.391,sand,M.LIMESTONE,0,.149,.401)
  rail(q,v,V,.184,.545,.375,wood,-.061,M.STONE)
  for(let y of [.476,3.944,4.132])rail(q,v-.037,V+.036,y,.524,.066,cream,-.028,M.LIMESTONE)
 }
 for(let [v,V]of [[.647,5.813],[9.49,w-.746]]){
  casement(q,l,v,V,.351,4.114,3,iron,-.152,.165,3.037,.325,.073)
  wall(q,v,V,0,.387,sand,M.LIMESTONE,.42,.054)
  rail(q,v,V,.383,.402,.071,iron,.014)
 }
 entryPair(q,l,u,4.124,bronze,-.196,brass,true,2.771)
 for(let x of [6.02,9.065])sconce(q,l,x,2.529,.199,.777,iron)
 panel(q,l,0,w,4.115,T,cream,M.LIMESTONE,1.338,.022)
 rail(q,-.059,w+.052,4.191,.489,.161,sand,.123,M.CUT_STONE)
 rail(q,-.021,w+.024,4.348,.358,.147,cream,.067,M.CUT_STONE)
 rail(q,.021,w-.023,5.774,.369,.123,sand,.087,M.LIMESTONE)
 rail(q,.015,w-.026,5.884,.393,.071,cream,.086,M.LIMESTONE)
 letters(q,w*.5,5.051,.079,10.231,.711,'BANANA REPUBLIC',iron,'Serif',472,6,false,.079)
 if(l===2)sign(q,u.entry,3.743,-.058,.673,.118,'172A',milk,'Sans',577,3)
}
function shop(q,l,u){
 front(q,l,u)
 litShop(q,l,u,5.581,0xd9d0bc,M.STUCCO,wood,4,13,wood)
 let right=q.sub(u.w,0,P)
 for(let [z,Z]of [[0,9.178],[9.178,15.103],[19.484,20.412],[25.124,u.d]])q.box(u.w-.059,2.827,-(z+Z)*.5,.121,5.65,Z-z,cream,M.STUCCO,15)
 if(!l)return
 boxRug(q.sub(7.75,-6.731),6.52,5.322,0xbe8d59,wood)
 boxRug(q.sub(7.71,-12.089),6.021,3.664,0x876047,sand)
 goods(q,l,cases,goodsPlan,(p,w,d,k)=>{
  if(k!=='mural')return false
  p.box(0,2.538,0,w,5.072,d,wood,M.MAPLE)
  p.front(0,2.696,d*.5+.044,w-.277,2.356,0xffead8,M.POSTER,canopyLeaves())
  p.box(0,1.443,d*.5+.086,w-.202,.083,.186,brass,M.CHROME)
  return true
 })
 for(let x of [3.624,7.581,11.731])for(let z of [-5.716,-12.058,-19.83]){
  lantern(q,l,x,z,3.058,5.504,.531,bronze,0xffeac4)
 }
 for(let z of [-2.526,-8.677,-15.234,-21.561,-26.443]){
  q.box(u.w*.5,5.227,z,u.w-.189,.382,.313,wood,M.PLANK)
  q.box(u.w*.5,5.009,z,u.w-.22,.047,.328,brass,M.METAL)
 }
}
export function traveller(plan){
 fitOut(plan,banana,shop,cases,[[4.512,-21.871,.108,21,wood],[5.328,-19.687,-3.055,26],[6.397,-4.539,2.873,20],[3.958,-7.734,1.673,28],[9.478,-10.616,2.513,35],[10.401,-14.317,2.719,24],[3.822,-12.669,1.679,32],[10.719,-22.285,-.317,23],[12.641,-3.678,-1.182,37]],rowLamps(banana,[2.913,7.509,12.357],-2.081,25.597,5.462,4.209,.718),M.PARQUET,0x8f694b)
}
