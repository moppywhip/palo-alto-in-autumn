// Lady Ellen's short sightline reveals both return walls. The continuous
// canopy along Gap is visible at 3.49 m in the roof cloud. Opposite the
// juice bar the patchwork mirrors and the four wraps follow Free People's
// notes on the Stanford Studio fit-out.
import {M,pi,sin,cos,tint,rng,TAU} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {tablet,glass} from '../display.js'
import {gap,freePeople,T,D,F} from './aislePlan.js'
import {rail,wall,letters,canopy,boards,milk,black,brass,chrome,glow} from './shopfront.js'
import {panel,doors,drain,sconce} from './fabric.js'
import {casement,entryPair,fitOut} from './lease.js'
import {litShop,rowLamps,portal,blade,awning} from './boutique.js'
import {leafPot,portrait} from './salon.js'
import {goods,lantern,runwayArt} from './atelier.js'
import {casework,display,rounded} from './retail.js'
import {boxRug,mirror,riser,placard} from './fittings.js'
import {stack,folded,form,jacket} from './merch.js'
import {drifts} from './flowers.js'

const P=pi/2,ink=0x292d31,blue=0x002b51,oak=0xc5a16f,pale=0xf2efe4,brushed=0xbcb3a2,iron=0x59574f
const jean=[0x456480,0x334867,0x778995,0xb4cedd,0x28292e,0x515156,0x3a4154]
const tartan=[0xa32c34,0xc84044,0x2a3b46,0x554122,0x99572b,0xcaac75,0x506157,0xb1afa2]
const primary=[0xf4ddb8,0x5393b4,0xb74241,0xe6e9e1,0xb5b72e,0xca6983,0x25223a]
const soft=[0xf1e8cd,0x9fb3ca,0x9b5268,0xe0c78c,0xe0b6b9,0xe0c9a1]
const kids=[0xf8d66b,0xa2c0a9,0x84a5c2,0xf0b7be,0x958080]
const denims={wood:oak,trim:ink,base:pale,finish:0xbbb9b4,ink:blue,drape:0x577189,tones:jean,pairs:[jean,tartan,primary,soft,kids],h:2.843,brand:'GAP'}
const store=[
 [3.102,-1.264,4.197,1.277,0,'window'],[7.25,-1.291,3.114,1.382,0,'sweat',1],
 [15.677,-1.235,4.261,1.273,0,'window',2],[20.523,-1.189,3.788,1.314,0,'kids',4],
 [1.088,-5.824,4.896,1.041,P,'window',3],[.928,-10.866,3.532,.517,P,'art',4],
 [1.017,-15.793,4.896,1.037,P,'window',1],[.634,-21.037,4.347,.715,-P,'wall',1],
 [4.351,-6.612,2.519,1.261,0,'table',0],[11.322,-5.391,4.784,1.379,0,'shirts',1],[17.638,-6.411,4.287,1.287,0,'shirts',2],
 [4.687,-10.774,4.151,.818,-P,'rail',0],[7.603,-10.868,4.261,.835,-P,'rail',1],
 [11.691,-10.607,3.119,1.191,0,'window',3],[15.87,-10.822,4.009,.854,P,'rail',2],[19.214,-10.699,4.166,.821,P,'rail',3],
 [4.952,-15.714,4.922,1.371,0,'shirts'],[11.991,-15.732,3.614,1.324,0,'table',1],
 [17.708,-15.787,4.712,1.463,0,'shirts',4],
 [5.112,-19.6,6.052,1.006,0,'shop'],[5.132,-22.448,5.666,.718,0,'stack'],
 [9.334,-19.767,.975,.812,0,'pot'],[14.831,-19.323,3.692,.694,0,'bench'],
 [20.243,-19.661,3.061,.797,0,'rail',3],[21.18,-23.676,3.293,.69,0,'mix',3]]
for(let i=0;i<5;i++)store.push([22.704,-3.861-i*3.878,3.712,.743,P,['stack','bay','bay','stack','wall'][i],[2,2,0,4,3][i]])
for(let i=0;i<6;i++)store.push([9.294+i*1.834,-23.93,1.769,.287,0,'dress'])
function square(){
 return pic('ssc:gap',219,235,(g,w,h)=>{
  g.fillStyle='#062749';g.fillRect(0,0,w,h)
  for(let i=0;i<3;i++){
   g.save();g.translate(w*(.206+i*.295),h*.599);g.scale(.474,1.431)
   textFit(g,'GAP'[i],0,0,135,114,'Serif',524,'#fdfbf6',-6)
   g.restore()
  }
 })
}
function logo(t,x,y,z,w){
 t.box(x,y,z,w,w*1.054,.209,blue,M.METAL)
 t.front(x,y,z+.11,w-.034,w*1.054-.036,milk,M.LIT,square())
}
function gapStudio(p,l,w,d,k,j){
 if(k!=='sweat'&&k!=='kids')return false
 let young=k==='kids'
 p.box(0,.24,0,w,.478,d,young?oak:blue,M.MAPLE)
 p.box(0,.489,0,w+.028,.033,d+.026,pale,M.MAPLE)
 let n=young?4:3
 for(let r=0;r<n;r++){
  const x=(r+.5-n*.5)*(w-.264)/n,y=.512
  const f=p.sub(x,0,.093*cos(r*4),y)
  const h=young?.761:1.083
  const tone=young?primary[r+1]:[blue,0x9f2839,0x7a7875][r]
  form(f,l,tone,false,h)
  if(l===2&&!young){
   f.box(0,1.486,.179,.313,.169,.071,tone,M.FABRIC)
   sign(f,0,1.486,.217,.287,.129,'GAP',pale,'Serif',772,5)
  }
 }
 if(young)sign(p,0,.263,d*.5+.005,w*.557,.208,'GapKids',blue,'Serif',589,1)
 return true
}
function american(q,l,u){
 let {w,d}=u
 const gray=0xd3c8b4
 portal(q,l,u,T,gray,M.CUT_STONE,iron,4.281,.431,5,.228,3.139,-.159,true,0)
 for(let x of [4.957,17.591])q.box(x,2.171,.041,.239,4.342,.376,gray,M.LIMESTONE)
 const t=q.sub(0,-19.371,P)
 panel(t,l,0,19.371,4.27,T,gray,M.TRAVERTINE,2.349)
 for(let [x,X]of [[.369,5.732],[5.964,12.746],[13.018,19.086]]){
  casement(t,l,x,X,.261,4.274,3,iron,.017,.171,3.147)
  wall(t,x,X,0,.26,gray,M.CUT_STONE,.282,.093)
 }
 for(let [x,X]of [[0,.369],[5.732,5.964],[12.746,13.018],[19.086,19.371]])panel(t,l,x,X,0,4.28,gray,M.TRAVERTINE,0,.084)
 logo(t,9.283,5.131,.141,1.993)
 logo(q,u.entry,5.097,.218,2.043)
 for(let [x,name]of [[3.693,'GAP'],[19.726,'GapKids']])letters(q,x,4.972,.141,3.761,.68,name,blue,'Serif',613,1,false)
 canopy(q,.084,w-.088,1.517,3.371,brushed,0xe5ddd1,l,{h:.224,n:12})
 for(let x=.162;x<w-.126;x+=3.812)q.pipe([x,3.424,1.446],[x,4.147,-.003],.025,iron,M.METAL)
 for(let x of [.162,5.839,12.936])sconce(t,l,x,2.449)
 rail(t,0,19.371,3.228,.369,.18,brushed,.074)
 litShop(q,l,u,4.443,pale,M.STUCCO,iron,5,14,brushed)
 if(!l)return
 goods(q,l,store,denims,(p,w,d,k,j)=>gapStudio(p,l,w,d,k,j))
 for(let [x,z,name]of [[4.126,-6.502,'Women'],[17.667,-6.587,'Men'],[18.074,-15.724,'GapKids'],[5.198,-19.606,'Checkout'],[14.437,-22.568,'Fitting rooms']]){
  let p=q.sub(x,z)
  p.box(0,3.088,0,2.413,.753,.113,blue,M.METAL)
  sign(p,0,3.096,.062,2.157,.36,name,pale,'Serif',599,1)
  for(let s of [-1,1])p.pole(s*.922,0,3.406,1.042,.011,iron,M.METAL)
 }
 for(let x of [3.914,6.721])tablet(q,x,-19.613,.943,l)
 for(let x of [3.121,10.143,19.036])runwayArt(q.sub(x,-1.869,0,2.424),l,2.719,1.486,iron,Math.floor(x))
}
const plaster=0xded0b5,barn=0x764b37,saffron=0xd58d3c,bluegray=0x4d5d67,rose=0xb86e67
const autumn=[0xad6140,0xc69139,0x777657,0x5d4553,0xaf7048,0x414b54,0x713343,0xe5d5ac]
const sheer=[0xf2e4db,0xb9807f,0xaf5e63,0x947371,0xf9e6c5,0x9e4d45]
const knit=[0x516775,0xa2b4b7,0xdfac54,0x8d8a7e,0x99503a,0x384857]
const folk={wood:0x986a4e,trim:iron,base:plaster,finish:0xd3bca0,drape:0xa27a66,ink:0xffe4c5,tones:autumn,pairs:[autumn,sheer,knit],h:2.907,brand:'Free People',skirt:2}
const free=[
 [2.497,-1.276,3.771,1.246,0,'window',2],[6.652,-1.153,3.006,1.227,0,'window',1],
 [8.848,-1.277,1.292,1.129,0,'pot'],
 [15.641,-1.111,3.579,1.335,0,'window',0],[20.567,-1.611,4.772,1.219,0,'window',2],
 [24.287,-3.176,4.267,1.037,-P,'window',1],[24.327,-6.519,.789,.803,0,'pot'],
 [24.679,-10.441,4.576,.734,P,'bay',2],[24.633,-15.121,4.063,.69,P,'mix'],
 [.672,-4.818,4.574,.729,-P,'bay'],[.679,-9.374,4.317,.751,-P,'wall',1],[.634,-13.427,3.29,.612,-P,'bag'],
 [4.194,-6.913,4.166,.72,-P,'rail',1],[7.551,-6.62,3.942,.764,-P,'rail',2],
 [12.003,-5.667,4.244,1.433,.013,'table',1],[16.903,-6.718,3.964,.768,P,'rail'],
 [20.694,-6.984,4.122,.724,P,'rail',2],
 [5.166,-11.362,4.736,1.489,0,'shirts'],[10.562,-11.492,3.464,1.532,0,'center',1],
 [15.624,-11.891,3.492,.819,0,'rail',1],[20.697,-11.412,3.327,1.317,0,'table'],
 [5.166,-15.672,7.311,.996,0,'wrap'],[10.011,-15.664,.978,.813,0,'pot'],
 [13.794,-14.692,3.474,.954,0,'low'],[19.221,-14.71,4.215,.788,0,'bench'],
 [22.889,-14.616,.738,.687,0,'pot'],[5.031,-17.982,6.779,.418,0,'fresco']]
for(let j=0;j<9;j++)free.push([10.026+j*1.647,-17.819,1.604,.317,0,'mirror',j])
function needlepoint(){
 return pic('ssc:needlepoint',392,261,(g,w,h)=>{
  g.fillStyle='#c59b78';g.fillRect(0,0,w,h)
  let R=rng(3223)
  for(let i=0;i<11;i++)for(let j=0;j<7;j++){
   let x=19+i*36,y=18+j*37
   g.save()
   g.translate(x,y);g.rotate(pi/4)
   for(let a=0;a<4;a++){
    g.fillStyle=R.pick(['#cb8b4e','#994635','#585654','#aaa39a','#e9d5b2','#a66850'])
    g.fillRect(0,0,11,11);g.rotate(P)
   }
   g.strokeStyle='#ebcfa3';g.lineWidth=2;g.strokeRect(-12,-12,24,24);g.restore()
  }
 })
}
function workshop(p,l,w,d,k,j){
 if(k==='fresco'){
  p.box(0,1.991,0,w,3.957,d,0x6d4934,M.MAPLE)
  p.front(0,1.974,d*.5+.017,w-.217,3.664,0xfbeddf,M.POSTER,needlepoint())
  p.box(0,2.41,d*.5+.067,3.273,.726,.068,0x584035,M.MAPLE)
  sign(p,0,2.407,d*.5+.123,2.916,.443,'Free People',0xf9d29e,'Script',553,2)
 }else if(k==='wrap'){
  casework(p,w,.926,d,0xa9886a,M.MAPLE,0xb79567)
  for(let i=0;i<4;i++){
   const t=p.sub(w*(i-1.5)*.232,0)
   tablet(t,.078,-.026,.926,l)
   t.box(0,.452,d*.5,.022,.648,.042,iron,M.METAL)
   for(let x of [-.571,-.343]){
    t.box(x,1.047,-.181,.227,.251,.21,0xb88a54,M.FABRIC)
    t.pipe([x-.043,1.169,-.19],[x,1.273,-.19],.012,barn,M.FABRIC)
    t.pipe([x+.043,1.169,-.19],[x,1.273,-.19],.012,barn,M.FABRIC)
   }
  }
 }else if(k==='mirror'){
  let R=rng(1311+j)
  p.box(0,1.394,-.161,w,2.795,.113,0x74503a,M.PLANK)
  for(let s of [-1,1])p.box(s*(w*.5-.061),1.385,0,.116,2.781,.242,0x967658,M.PLANK)
  p.box(0,2.771,.056,w+.037,.179,.256,barn,M.PLANK)
  sign(p,0,2.761,.194,.364,.115,String(1+j),pale,'Serif',721,2)
  for(let i=0;i<7;i++){
   let q=p.sub((i-3)*.19,.038+(i%2)*.047,i%2?.322:-.322),tone=R.pick(autumn)
   q.box(0,1.388,0,.232,2.558,.033,tone,M.FABRIC)
   if(l===2)for(let a=0;a<8;a++){
    let y=.267+a*.313,mir=R()>.732
    q.box(0,y,.021,.18,.292,.012,mir?brushed:R.pick(sheer),mir?M.MIRROR:M.FABRIC,1)
    if(mir)q.box(0,y,.032,.117,.219,.01,0xebd8c4,M.MIRROR,1)
   }
  }
 }else return false
 return true
}
function folkArt(q,l,u){
 const {w,d}=u
 portal(q,l,u,T,plaster,M.BRICK,0x814e31,3.874,.429,4,.299,2.761,-.063,false,0)
 for(let i=0;i<5;i++){
  const x=[.234,4.821,8.529,17.887,w-.241][i]
  const p=q.sub(x,.076)
  p.box(0,2.324,0,.263,4.649,.352,barn,M.PLANK)
  p.box(0,.342,0,.343,.682,.427,0xb49267,M.CUT_STONE)
  if(l)for(let s of [-1,1])p.beam([0,3.369,0],[s*.796,3.911,0],.137,.184,barn,M.PLANK)
 }
 rail(q,.013,w-.012,3.923,.452,.231,barn,.059,M.PLANK)
 const t=q.sub(w,0,-P)
 panel(t,l,0,d,3.822,T,plaster,M.STUCCO)
 panel(t,l,5.513,d,0,3.823,0xd8c3a1,M.STUCCO)
 wall(t,.002,5.524,0,.298,plaster,M.CUT_STONE,.291,.062)
 casement(t,l,.174,5.517,.297,3.826,3,barn,.021,.165,2.769)
 t.box(2.799,3.791,.111,5.893,.293,.339,barn,M.MAPLE)
 canopy(t,.044,5.463,1.443,3.063,iron,camel,l,{h:.18,n:4,slats:true})
 for(let x of [5.832,10.033,14.177,17.619])sconce(t,l,x,2.991)
 doors(t,16.217,l,1,0xae957b)
 for(let i=0;i<3;i++){
  let x=7.07+i*2.737
  t.box(x,2.581,.085,2.464,3.418,.162,0x745035,M.PLANK)
  t.box(x,2.566,.163,2.328,3.275,.036,0xe8dac3,M.STUCCO)
  if(l)t.front(x,2.566,.187,2.176,3.165,pale,M.POSTER,portrait([2,3,0][i]))
 }
 for(let [x,w1]of [[4.41,7.946],[17.049,6.313],[22.418,3.681]]){
  awning(q,l,x,w1,2.971,1.242,0xc2ac82)
  if(l)for(let i=0;i<w1/.173;i++)q.pole(x-w1*.497+i*.173,1.252,2.624,.226,.014,i%2?plaster:0xba7756,M.FABRIC,.018,5)
 }
 let c=11.811
 q.box(c,4.269,.218,6.402,1.121,.178,0xefe5ca,M.STUCCO)
 letters(q,c,4.273,.341,5.769,.874,'Free People',barn,'Script',579,2,false)
 letters(t,2.892,4.544,.117,4.723,.732,'Free People',barn,'Script',528,3,false)
 litShop(q,l,u,4.622,plaster,M.BRICK,iron,5,13,barn)
 if(!l)return
 goods(q,l,free,folk,(p,w,d,k,j)=>workshop(p,l,w,d,k,j))
 for(let z of [-4.514,-10.749,-15.57]){
  let y=4.238
  q.box(w*.5,y,z,w-.227,.281,.367,barn,M.PLANK)
  for(let i=0;i<7;i++){
   let x=1.961+i*3.536
   q.beam([x-.882,4.389,z],[x,3.687,z],.092,.148,barn,M.PLANK)
   lantern(q,l,x,z,2.842+.332*cos(i*7.953),4.247,.303+i%3*.026,iron)
  }
 }
 for(let [x,z,w0,d0]of [[11.844,-5.654,4.887,3.027],[5.113,-11.489,5.871,3.634],[20.763,-11.468,4.217,3.268]]){
  let f=q.sub(x,z)
  boxRug(f,w0,d0,barn,0xb6835c)
  if(l===2)for(let j=0;j<2;j++)for(let i=0;i<6;i++){
   f.sub((i-2.5)*w0*.131,(j-.5)*d0*.689,pi*.25).flat(0,.022,0,.314,.314,i%2?rose:bluegray,M.FABRIC)
  }
 }
 // Hand-cut medallions tangled into the loom behind the first display.
 for(let j=0;j<11;j++){
  let p=q.sub(1.691+j*.479,-2.442,0,3.916)
  let down=.392+1.484*(.5+.5*sin(j*3.133+1.551))
  p.pole(0,0,-down,down,.009,0xc78e53,M.FABRIC)
  for(let i=0;i<6;i++){
   let a=i*TAU/6
   p.ball(.129*cos(a),-down+.135*sin(a),0,.057,[rose,light,brass][(i+j)%3],M.FABRIC,.089,.042,7)
  }
  p.ball(0,-down,0,.089,0xbc7936,M.FABRIC,.098,.051,7)
 }
}
const light=0xe0dac9,camel=0xbba27d
export function ell(plan){
 fitOut(plan,gap,american,store,[[3.666,-20.811,.067,26,blue],[6.437,-20.691,-.111,31,blue],[4.337,-18.393,-3.061,28],[2.531,-7.666,2.749,24],[6.513,-8.227,2.839,22],[8.392,-6.277,.337,32],[13.672,-3.971,1.857,27],[20.971,-5.396,.091,34],[19.344,-14.363,-.992,39],[14.817,-12.673,-1.042,20],[7.852,-14.672,2.918,30],[9.821,-18.366,1.938,21],[20.711,-21.882,2.406,37]],rowLamps(gap,[3.426,9.123,14.639,20.648],-2.161,22.719,4.969,4.174,.926),M.STRIP_OAK,0xb79d7b)
 fitOut(plan,freePeople,folkArt,free,[[3.253,-16.883,.089,22,barn],[6.013,-16.887,-.121,27,barn],[3.611,-14.527,2.871,25],[10.107,-3.814,-1.488,24],[6.687,-8.667,-1.572,31],[1.907,-9.139,1.479,32],[9.366,-12.921,.663,26],[15.726,-5.944,1.178,28],[18.77,-9.523,-.376,33],[21.048,-12.668,.317,36],[20.282,-15.921,1.273,21],[22.409,-5.083,.293,29]],rowLamps(freePeople,[3.269,8.941,14.563,20.643],-2.211,16.767,4.644,4.118,.838),M.PARQUET,0xba8861)
}
