// From Electioneer Court to Palantine Court, the clothes shops
// flank a considerably deeper, two-door furniture store.
import {M,pi,TAU,sin,cos,rng,tint} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {maxmara,vince,fisher,vintage,reform,T} from './courtPlan.js'
import {letters,wall,boards,rail,brass,milk,glow,black,chrome} from './shopfront.js'
import {panel,sconce} from './fabric.js'
import {portal,litShop,awning,blade} from './boutique.js'
import {boxRug,placard,mirror} from './fittings.js'
import {handbag,stack,form} from './merch.js'
import {lantern,goods,runwayArt} from './atelier.js'
import {leafPot,ring} from './salon.js'
import {display,casework,globe,rounded} from './retail.js'
import {showrooms,runs,library,ticket} from './tailor.js'
import {sofa,crock} from './ddHome.js'

const P=pi/2,seal=0x2c2924,tobacco=0x856848,cream=0xf7ebd5,ink=0x272829,oak=0xc09863,nickel=0xbcb7ae
const ivory=0xe4d9c3,plaster=0xe9e5d8,stone=0xc5b39e,pine=0xd5af7d,cedar=0x926641,cocoa=0x604227
const sage=0x8c8f70,blush=0xb6716a,ox=0x7e342f,slate=0x39434f,biscuit=0xce9f6a
const camel=[0xb98451,0xcb9554,0xab733d,0x453d34,0xc49865,0xb4a391,0xd3af79,0xf3e2c7]
const knits=[0xbda588,0x604b34,0xcab7a1,0x5c5653,0xd4d4d3,0x353638]
const tops=[0x6f7364,0xd8cab5,0x968b75,0xf5ebd9,0x35353a,0xa38474,0x956f55]
const denim=[0x8293a2,0x354054,0x262627,0x697d93,0x646a6c,0x41474c]
const rayon=[0x724640,0xd18781,0x5b6961,0xa3a884,0xe4e1c2,0x443a45,0x9e5e48]
const lush=[0x722f32,0xd1a858,0x334539,0xe2d3b9,0x60858c,0x982c3c,0xd2c4b5,0x2b2e31]
const coats={wood:0xb1875c,trim:tobacco,base:ivory,ink:seal,finish:stone,drape:0xaa927a,brand:'Max Mara',tones:camel,pairs:[camel,knits,tops,camel,camel],h:2.923,skirt:1}
const mantel=[
 [1.082,-1.271,1.317,1.076,0,'window'],[5.027,-1.117,1.499,1.033,0,'window',2],
 [3.116,-5.591,2.241,1.053,0,'table',1],[3.151,-9.612,3.314,.687,-P,'rail'],
 [3.122,-14.148,2.236,.991,0,'low'],[3.279,-17.818,2.698,.699,P,'rail',1],
 [3.964,-21.386,3.706,.838,0,'shop'],[3.789,-24.107,3.952,.721,0,'bag'],
 [.817,-21.072,.793,.889,0,'pot'],[1.432,-27.691,1.662,.299,0,'dress'],
 [3.122,-27.697,1.66,.285,0,'dress'],[4.833,-27.696,1.661,.29,0,'dress']]
runs(maxmara,mantel,-1,2.726,19.317,['bay','bag','wall','glass','bay'])
runs(maxmara,mantel,1,2.511,19.487,['bay','mix','rail','wall'],2)
function camelHair(q,l,u){
 const {w}=u
 portal(q,l,u,T,0xe3d4c0,M.TRAVERTINE,0xaa885d,3.547,.257,1,.337,0,-.154,false,0)
 for(let x of [.129,w-.134])q.box(x,3.221,.041,.174,6.423,.271,tobacco,M.MAPLE)
 rail(q,0,w,3.569,.431,.103,tobacco,.064)
 letters(q,w*.5,4.367,.177,4.061,.654,'Max Mara',seal,'Serif',573,0,false,.067)
 litShop(q,l,u,4.214,ivory,M.STUCCO,tobacco,2,15,stone)
 if(!l)return
 goods(q,l,mantel,coats)
 for(let z of [-6.171,-13.576,-20.761]){
  const t=q.sub(3.119,z)
  boxRug(t,3.919,4.621,0xcdba9d,0xe9d8bd)
  for(let j=0;j<3;j++)globe(t,(j-1)*.571,2.903+.243*sin(j*2.829),.067*cos(j),.239,brass,4.23,l)
 }
}
const clean={wood:0xb79c78,trim:0xa79e8e,base:ivory,finish:0xe2e0d7,drape:0xa09c91,ink:ink,brand:'VINCE',tones:knits,pairs:[knits,tops,denim],skirt:0}
const quiet=[
 [1.062,-1.153,1.021,.933,0,'window',1],[5.141,-1.076,1.394,1.118,0,'window',2],
 [3.171,-5.511,2.148,.892,.02,'shirts'],[3.112,-9.53,3.415,.739,-P,'rail',1],
 [2.912,-14.342,2.171,1.098,0,'table'],[2.43,-18.133,3.688,.82,0,'shop'],
 [2.163,-20.947,3.292,.723,0,'stack'],[5.484,-18.97,2.491,.313,P,'glass'],
 [2.838,-24.272,1.739,.327,0,'dress'],[4.637,-24.27,1.731,.312,0,'dress']]
runs(vince,quiet,-1,2.227,17.092,['wall','bay','stack','rail'])
runs(vince,quiet,1,2.611,17.287,['wall','art','wall','bag'],1)
function sparse(q,l,u){
 const {w}=u
 portal(q,l,u,T,0xefebe2,M.STUCCO,0x9c968b,3.334,.209,1,.106,0,-.19,false,0)
 letters(q,w*.5,4.042,.132,2.444,.506,'VINCE',ink,'Sans',451,4,false)
 litShop(q,l,u,3.926,0xf0eee8,M.STUCCO,nickel,2,15,stone)
 if(!l)return
 goods(q,l,quiet,clean)
 for(let x of [1.923,4.132]){
  q.box(x,3.563,-10.613,.041,.143,18.837,chrome,M.METAL)
  q.box(x,3.479,-10.613,.031,.031,18.697,glow,M.GLOW)
 }
}
const natural={wood:0x9d744a,base:ivory,trim:0x64594c,drape:0x797b6e,finish:0xc2b6a3,ink:cream,brand:'EILEEN FISHER',tones:tops,pairs:[tops,knits,denim,rayon,sherpa()],skirt:1}
function sherpa(){return [0xe2d5bf,0xc0b494,0xd6d0c2,0xe7e0cd]}
const linen=[
 [1.524,-1.19,1.837,1.158,0,'window',1],[5.891,-1.678,2.51,1.198,0,'window',3],
 [3.822,-5.553,2.934,1.199,-.035,'shirts'],[3.712,-9.661,3.359,.774,-P,'rail',1],
 [3.792,-13.737,2.991,1.272,0,'table',0],[3.81,-17.61,2.379,.84,0,'low'],
 [3.746,-21.884,3.027,.721,0,'rail',2],[3.694,-25.411,2.541,1.158,0,'table',1],
 [2.724,-29.496,4.616,.954,0,'shop'],[2.993,-32.091,5.238,.637,0,'books'],
 [6.274,-29.103,.986,.944,0,'pot'],[3.93,-34.731,2.319,.71,0,'bench'],
 [2.863,-37.298,1.653,.307,0,'dress'],[4.568,-37.291,1.679,.301,0,'dress'],[6.286,-37.299,1.654,.304,0,'dress']]
runs(fisher,linen,-1,2.827,28.413,['bay','mix','wall','art','bay','rail','stack'])
runs(fisher,linen,1,2.677,27.776,['wall','bag','bay','glass','wall','mix'],1)
function fibers(q,l,u){
 const {w}=u
 portal(q,l,u,T,0xe3d8c4,M.STUCCO,0x483e35,3.564,.311,2,.343,2.771,-.066,false,0)
 rail(q,.04,w-.04,3.663,.349,.236,0x675442,.024,M.PLANK)
 letters(q,w*.5,4.316,.092,5.277,.459,'EILEEN FISHER',ink,'Sans',502,4,false)
 litShop(q,l,u,4.423,0xece6d8,M.STUCCO,tobacco,3,15,stone)
 if(!l)return
 goods(q,l,linen,natural,(p,w,d,k)=>{
  if(k!=='books')return false
  library(p,l,w,d,2.918,cedar,brass)
  return true
 })
 for(let z of [-5.771,-13.642,-21.893,-29.284]){
  let t=q.sub(3.81,z)
  lantern(t,l,0,0,2.874,4.42,.464,tobacco)
  boxRug(t,4.494,3.381,0xe3d6b6,0xb3915d)
 }
 // Woven hanging between linen looks.
 let p=q.sub(5.802,-2.589)
 for(let j=0;j<45;j++){
  let x=(j-22)*.06,h=3.34-.426*Math.abs(cos(j*.122))
  p.pole(x,.032*sin(j),3.812-h,h,.031,[0x85765c,0xbdb9a4,0xac9f80,0xb09569][j%4],M.FABRIC,.033,5)
 }
}
const sunny={wood:0xc89761,base:0xddccad,finish:0xd7b37e,trim:0x98744a,ink:ink,drape:0xb89e79,brand:'AMERICAN VINTAGE',tones:rayon,pairs:[rayon,camel,tops,sherpa()],skirt:1}
const tees=[
 [1.264,-1.148,1.811,.994,0,'window',2],[5.264,-1.096,.968,.884,0,'window',1],
 [3.035,-5.174,2.177,1.048,0,'shirts',0],[3.126,-9.416,3.038,.704,-P,'rail',2],
 [3.117,-12.918,2.189,.956,0,'low'],
 [2.174,-15.677,3.537,.812,0,'shop'],[2.016,-18.104,3.311,.632,0,'stack'],
 [5.052,-19.574,1.588,.377,0,'dress']]
runs(vintage,tees,-1,2.29,14.199,['bay','stack','wall','glass'])
runs(vintage,tees,1,2.238,16.949,['wall','mix','bay','rail'],2)
function terracotta(q,l,u){
 const {w}=u
 portal(q,l,u,T,0xf1e8d2,M.BRICK,0xa57c4d,3.379,.223,1,.143,0,-.193,false,0)
 for(let x of [.189,w-.193])q.box(x,1.767,.083,.104,3.527,.166,cedar,M.PLANK)
 rail(q,.069,w-.069,3.434,.284,.143,cedar,.047,M.MAPLE)
 letters(q,w*.5,4.274,.14,4.581,.427,'AMERICAN VINTAGE',seal,'Sans',566,2,false)
 litShop(q,l,u,3.943,0xefe5d5,M.STUCCO,cedar,2,15,oak)
 if(!l)return
 goods(q,l,tees,sunny)
 boxRug(q.sub(3.064,-12.898),3.817,3.171,0xddbc86,0x8f713c)
 for(let z of [-5.162,-9.642,-13.146])lantern(q,l,3.21,z,2.815,3.932,.377,oak)
}
const reformKit={wood:0xb3956f,base:cream,finish:0xc7baac,trim:0x9f8b75,drape:0xcbae94,brand:'Reformation',tones:lush,pairs:[lush,rayon,denim],ink:ink,skirt:2}
const dresses=[
 [1.207,-.976,1.603,.928,0,'window',0],[5.122,-1.018,1.164,.956,0,'window',1],
 [3.031,-5.281,1.986,.981,-.015,'table'],[3.027,-9.107,2.621,.743,-P,'rail',1],
 [3.139,-12.904,1.933,.906,0,'low'],[2.223,-16.284,3.321,.792,0,'shop'],
 [2.021,-18.791,3.274,.613,0,'bag'],[5.301,-16.833,.867,.712,0,'pot'],
 [1.23,-24.071,1.738,.319,0,'dress'],[3.059,-24.092,1.739,.318,0,'dress'],[4.881,-24.098,1.766,.331,0,'dress'],
 [3.088,-21.442,2.226,.714,0,'bench']]
runs(reform,dresses,-1,2.984,14.993,['rail','wall','bay','glass'])
runs(reform,dresses,1,2.796,15.364,['display','rail','wall','bag'],1)
function screenArt(){
 return pic('ssc:reformation-display',249,332,(g,w,h)=>{
  g.fillStyle='#e4e2dc';g.fillRect(0,0,w,h)
  textFit(g,'Reformation',w*.473,h*.077,w*.809,h*.073,'Serif',521,'#302d28')
  for(let j=0;j<6;j++){
   let x=46+j%3*77,y=67+Math.floor(j/3)*133
   g.fillStyle=['#6d251d','#ddaf81','#526b53','#864136','#382f2a','#747688'][j]
   g.beginPath();g.moveTo(x-8,y);g.lineTo(x+9,y);g.lineTo(x+19,y+24);g.lineTo(x+12,y+42);g.lineTo(x+28,y+95);g.lineTo(x-27,y+95);g.lineTo(x-12,y+42);g.lineTo(x-18,y+24);g.closePath();g.fill()
   g.fillStyle='#524e48';g.fillRect(x-15,y+106,31,3)
  }
 })
}
function ref(q,l,u){
 const {w}=u
 portal(q,l,u,T,0xeae4d9,M.STUCCO,ink,3.707,.163,1,.162,0,-.112,false,0)
 letters(q,w*.5,4.418,.107,4.072,.722,'Reformation',ink,'Serif',526,-1,false)
 litShop(q,l,u,4.048,0xefe4cd,M.STUCCO,chrome,2,15,stone)
 if(!l)return
 goods(q,l,dresses,reformKit,(p,w,d,k)=>{
  if(k!=='display')return false
  for(let s of [-1,1]){
   let t=p.sub(s*.584,0)
   t.box(0,1.521,.276,.969,1.226,.085,ink,M.METAL)
   t.front(0,1.522,.337,.912,1.168,milk,M.LIT,screenArt())
  }
  return true
 })
 for(let z of [-5.452,-12.873,-21.341]){
  let p=q.sub(3.113,z)
  for(let i=0;i<3;i++)globe(p,(i-1)*.449,2.716+.268*sin(i*4.466),.086*cos(i*2),.154,brass,4.011,l)
 }
 boxRug(q.sub(3.128,-12.993),3.601,3.177,0xc0a583,0xd5be9a)
}
export function palantine(plan){
 showrooms(plan,[
  [maxmara,camelHair,mantel,[[4.212,-22.436,.196,24,tobacco],[3.168,-20.209,3.198,31],[4.641,-10.912,-1.242,26],[1.537,-4.138,1.486,23],[1.631,-15.276,-.18,25]],M.TRAVERTINE,0xd0b99b],
  [vince,sparse,quiet,[[2.243,-19.233,.146,23,ink],[2.326,-17.117,3.261,29],[1.746,-8.721,1.27,31],[4.623,-4.236,-1.721,25]],M.CUT_STONE,0xc8beaf],
  [fisher,fibers,linen,[[3.278,-30.619,.094,28],[2.017,-28.22,3.132,21],[5.349,-20.376,2.873,33],[1.772,-13.871,1.361,31],[5.278,-6.676,-.652,32],[1.711,-9.234,1.511,37],[4.275,-3.927,-.711,26]],M.STRIP_OAK,0xb3916d],
  [vintage,terracotta,tees,[[1.812,-16.747,.156,27],[2.412,-14.577,3.041,26],[4.673,-7.713,-1.563,24],[1.627,-3.736,1.638,35]],M.STRIP_OAK,0xcead7d],
  [reform,ref,dresses,[[2.889,-17.358,.107,21,cream],[2.741,-15.234,3.044,31],[4.508,-3.841,-1.584,27],[1.631,-8.692,1.776,24],[5.134,-21.734,-.316,35]],M.PARQUET,0xb79e80]
 ])
}
