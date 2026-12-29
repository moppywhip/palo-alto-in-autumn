// The end of Garden Walk turns down Orchard here. The glass to stone
// transition on the return follows the two lines of scan hits above
// the southerly service door.
import {M,pi,sin,cos,tint,rng,TAU} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {glass} from '../display.js'
import {lulu,lukfook,T,W,F,aisle} from './aislePlan.js'
import {rail,wall,letters,boards,milk,black,brass,chrome,glow,slab} from './shopfront.js'
import {panel,doors,drain,sconce} from './fabric.js'
import {casement,entryPair,fitOut} from './lease.js'
import {portal,litShop,rowLamps} from './boutique.js'
import {ring,leafPot,caseRow,tray} from './salon.js'
import {goods,lantern} from './atelier.js'
import {box,desk,casework,globe,display,rounded} from './retail.js'
import {placard,mirror,boxRug} from './fittings.js'
import {bottle,stack,necklace,form} from './merch.js'

const P=pi/2,steel=0x353635,red=0xd72e44,pale=0xddd6c9,iron=0x272828,oak=0xbca382,light=0xebe3d7,camel=0xcfa77b
const oxblood=0x723042,dark=0x353239,gold=0xc39958,copper=0x927247,jade=0x508974
const violet=[0x876c89,0xd86b6d,0xcbacae,0xd495a3,0xe7c7ce,0x51435c]
const active=[0x26282e,0x485252,0x2d3e54,0xbbc4b8,0x304241,0x80424b,0x515156,0x686450]
const sun=[0xcde2cf,0xbfcdd0,0xd5ddd5,0xa4aba3,0xb2c4df,0x9eb2a6]
const yoga={wood:oak,base:light,trim:steel,tones:active,pairs:[active,violet,sun],drape:0x6e787a,ink:iron,finish:pale,h:2.826,brand:'lululemon'}
const studio=[
 [3.628,-1.194,5.498,1.228,0,'window',1],[13.447,-1.173,4.777,1.581,0,'window',2],
 [1.323,-5.196,4.539,1.066,P,'window',0],[.91,-9.876,3.436,.392,P,'art',3],
 [16.673,-4.643,3.647,.693,P,'stack'],[16.644,-8.865,4.336,.747,P,'bay',2],
 [3.826,-6.032,3.813,.788,P,'rail'],[9.099,-5.611,3.789,1.418,0,'shirts',2],
 [13.416,-6.057,4.044,.801,-P,'rail',1],[7.211,-9.761,2.482,1.056,.122,'mats'],[11.278,-9.736,2.456,1.156,-.09,'bottles'],
 [8.796,-12.477,4.181,.954,0,'center',1],[3.842,-12.316,4.181,.756,P,'rail',1],
 [14.237,-12.267,4.231,.796,-P,'rail',2],
 [5.247,-16.916,4.488,1.267,0,'shirts'],[12.568,-16.836,4.533,1.276,0,'shirts',1],
 [4.679,-20.416,4.643,.763,0,'rail',2],[12.561,-20.436,4.952,.731,0,'rail'],
 [6.01,-24.12,4.874,1.446,0,'table',1],[12.921,-24.286,5.477,1.014,0,'shop'],
 [9.83,-24.217,.837,.78,0,'pot'],[13.517,-27.92,5.171,.747,0,'stack'],
 [4.378,-29.2,3.337,.658,0,'bench'],[8.153,-28.523,1.735,.414,.018,'glass'],
 [.661,-30.316,3.968,.712,-P,'bay',1],[16.717,-26.968,2.49,.421,P,'art',4]]
for(let i=0;i<4;i++){
 studio.push([.654,-13.848-i*3.948,3.796,.698,-P,['bag','stack','wall','bay'][i],(i+1)%3])
 if(i<3)studio.push([16.662,-13.351-i*4.252,4.034,.694,P,['mix','shoe','bay'][i],(i+2)%3])
}
for(let i=0;i<9;i++)studio.push([1.568+i*1.78,-32.583,1.711,.378,0,'dress'])
function roundel(){
 return pic('ssc:lulu',211,211,(g,w,h)=>{
  g.fillStyle='#cc1836';g.beginPath();g.arc(w*.5,h*.5,w*.497,0,TAU);g.fill()
  g.fillStyle='#fff7ed'
  for(let s of [-1,1]){
   g.save();g.translate(w*.5,0);g.scale(s,1)
   g.beginPath();g.moveTo(-2,36);g.lineTo(31,36);g.bezierCurveTo(23,41,16,46,16,64)
   g.bezierCurveTo(16,93,67,143,88,126);g.bezierCurveTo(73,151,47,157,35,128)
   g.bezierCurveTo(23,99,22,52,0,52);g.lineTo(-2,52);g.closePath();g.fill()
   g.restore()
  }
 })
}
function bottleBar(p,w,d,k,l){
 const mats=k==='mats'
 let R=rng(mats?765:2619)
 casework(p,w,.724,d,pale,M.MAPLE,light)
 p.box(0,.883,-.121,w-.243,.331,d-.389,camel,M.MAPLE)
 for(let i=0;i<(mats?7:12);i++){
  let x=(i-(mats?3:5.5))*(mats?.299:.168),z=mats?.304:.346
  let c=R.pick(i%3?sun:violet),r=R.b(.117,.129)
  for(let j=0;j<2;j++){
   let t=p.sub(x,z-j*.462,R.b(-.211,.134),j?1.049:.724)
   if(mats){
    t.pole(0,0,0,.676,r,c,M.FABRIC,r,l===2?13:7)
    t.pole(0,0,.136,.264,r+.003,i%3?steel:light,M.FABRIC,r+.003,11)
    if(l===2){
     t.pole(0,0,.677,.004,r*.384,iron,M.FABRIC,r*.399,8)
     t.front(0,.282,r+.006,.097,.097,milk,M.SIGN,roundel())
    }
   }else bottle(t,c,l,1.131,j%2,steel)
  }
 }
 p.box(0,2.012,-.447,1.476,.328,.054,iron,M.METAL)
 for(let s of [-1,1])p.pole(.537*s,-.447,1.058,.981,.019,steel,M.METAL)
 sign(p,0,2.018,-.405,1.262,.141,mats?'Yoga mats':'Water bottles',milk,'Sans',573,1)
}
function studioFront(q,l,u){
 const {w,d}=u
 portal(q,l,u,T,0xdbd6ce,M.STUCCO,steel,4.312,.217,4,.128,2.941,-.113,false,0)
 const t=q.sub(0,-d,P)
 const lo=F-lukfook.w-d
 panel(t,l,-lo,0,0,T,pale,M.CUT_STONE,1.166)
 drain(t,l,-1.246,T)
 panel(t,l,0,20.881,0,T,0xd6ccbe,M.CUT_STONE,2.834)
 panel(t,l,20.881,d,4.312,T,0xddd6c8,M.STUCCO)
 casement(t,l,20.881,d-.146,.133,4.312,7,steel,.02,.144,2.944)
 rail(t,20.816,d,.079,.268,.143,iron)
 for(let x of [4.463,9.469,20.623])sconce(t,l,x,3.056)
 doors(t,6.914,l,2,0xbcb3a7)
 for(let j=0;j<6;j++){
  const x=11.889+1.316*j
  t.box(x,2.706,.061,1.206,3.651,.076,j%2?0x737576:0x6d6a68,M.METAL)
  if(l)for(let i=0;i<30;i++)t.box(x,1.031+.116*i,.109,1.151,.048,.042,0x948977,M.METAL)
 }
 for(let i=0;i<2;i++){
  let p=i?t:q,x=i?26.884:8.769
  p.front(x-2.099,5.298,.113,1.138,1.138,milk,M.LIT,roundel())
  letters(p,x+.814,5.285,.126,4.306,.754,'lululemon',iron,'Sans',683,-2,false,.047)
  if(l)rail(p,i?20.861:0,i?d:w,4.331,.174,.091,steel,.042)
 }
 litShop(q,l,u,4.609,light,M.STUCCO,steel,4,14,steel)
 if(!l)return
 goods(q,l,studio,yoga,(p,w,d,k,j)=>{
  if(k!=='mats'&&k!=='bottles')return false
  bottleBar(p,w,d,k,l)
  return true
 })
 for(let [x,z,W,C,w1]of [[8.92,-6.377,5.133,0xbfc7c6,3.931],[5.281,-17.22,5.57,0xc5baa9,2.978],[12.034,-16.792,5.66,0xc4cbc7,2.969]])boxRug(q.sub(x,z),W,w1,C,pale)
 for(let [x,z,txt]of [[3.241,-14.789,'Women'],[13.968,-14.712,'Men'],[13.471,-24.448,'Checkout'],[5.876,-29.988,'Fitting rooms']]){
  let p=q.sub(x,z)
  p.box(0,2.979,0,2.307,.513,.072,steel,M.METAL)
  for(let s of [-1,1])p.pole(s*.882,0,3.248,1.38,.011,iron,M.METAL)
  sign(p,0,2.961,.052,2.041,.234,txt,milk,'Sans',606,1)
 }
 for(let i=0;i<8;i++){
  let x=1.641+i*2.01
  q.box(x,3.91,-3.813,.151,.062,5.317,steel,M.METAL)
  q.box(x,3.878,-3.82,.098,.021,5.131,glow,M.GLOW)
 }
 q.front(13.079,3.532,-28.117,1.157,1.157,milk,M.LIT,roundel())
}
const pieces=[
 [1.454,-.873,2.327,.721,0,'neck'],[6.495,-.892,2.153,.729,0,'neck'],
 [1.485,-5.765,5.282,.667,-P,'case',1],[6.464,-5.763,5.082,.691,P,'case',2],
 [1.493,-12.16,5.631,.692,-P,'case',2],[6.471,-12.174,5.812,.672,P,'case',1],
 [3.937,-9.417,3.695,.871,-P,'case',0],
 [3.974,-16.118,4.619,.841,0,'shop'],
 [3.841,-20.038,5.637,.718,0,'neck'],
 [.833,-16.033,.826,.742,0,'pot'],[7.174,-16.128,.751,.747,0,'pot']]
const cases={wood:0x6e4930,base:pale,finish:0xb48958,trim:brass,brand:'六福珠寶',tones:[jade,copper,red],ink:milk}
function caseDisplay(q,l,w,d,k,j){
 const front=k==='neck',n=Math.round(w/1.281)
 const h=front?.808:.747
 casework(q,w,h,d,front?oxblood:0xb48450,M.MAPLE,0xe5cfa6,gold)
 q.box(0,h+.039,0,w-.067,.078,d-.053,0xf3e6cc,M.FABRIC)
 const rise=front?.817:.436
 q.box(0,h+rise,0,w,.041,d,brass,M.METAL)
 q.box(0,h+rise-.024,0,w-.082,.017,d-.067,glow,M.GLOW)
 for(let i=0;i<=n;i++)q.box((i/n-.5)*(w-.032),h+rise*.5,0,.021,rise,d,gold,M.CHROME,3)
 for(let s of [-1,1]){
  let p=q.sub(0,s*(d*.5-.011),s<0?pi:0)
  glass(p,0,w-.045,h+.05,h+rise-.023,0,.246)
  for(let x of [w*.5-.028,-w*.5+.028])p.box(x,h+rise*.5,0,.037,rise,.047,gold,M.CHROME)
 }
 if(front){
  for(let k=0;k<n;k++){
   const f=q.sub((k+.5-n/2)*w/n,0,0,h+.089)
   necklace(f,k%2?light:0x79172c,l,1.462)
   for(let s of [-1,1])tray(f.sub(.398*s,.081),.311,l,pale)
  }
 }else caseRow(q.sub(0,.034,0,h+.089),w-.083,l,j===1?0xf3e3ca:0x855956,j)
}
function jewel(q,l,u){
 const {w,d}=u
 portal(q,l,u,T,pale,M.TRAVERTINE,copper,3.693,.389,1,.536,0,-.126,false,1.541)
 q.box(w*.5,4.648,.077,w-.04,1.744,.177,0x583f38,M.METAL)
 for(let x of [.224,w-.224])q.box(x,2.791,.096,.332,5.451,.148,0xaa7950,M.METAL)
 for(let i=0;i<2;i++)rail(q,.009,w-.009,3.767+i*1.761,.314,.087,gold,.071)
 letters(q,w*.5,4.862,.211,3.033,.635,'六福珠寶',0xeeca85,'Serif',674,11,true)
 letters(q,w*.5,4.19,.206,4.877,.331,'LUKFOOK JEWELLERY',0xf7d691,'Serif',639,4,true)
 litShop(q,l,u,4.216,0xe6cfb4,M.TRAVERTINE,brass,3,15,copper)
 if(!l)return
 goods(q,l,pieces,cases,(p,w,d,k,j)=>{
  if(k!=='neck'&&k!=='case')return false
  caseDisplay(p,l,w,d,k,j)
  return true
 })
 for(let s of [-1,1])for(let i=0;i<4;i++){
  let t=q.sub(s<0?.193:w-.193,-4.461-i*3.029,-s*P)
  t.box(0,1.916,0,2.637,2.616,.178,copper,M.METAL)
  t.box(0,1.923,.032,2.523,2.508,.157,i%3?oxblood:pale,M.MAPLE)
  t.box(0,1.242,.258,2.479,.093,.452,light,M.LIMESTONE)
  for(let j=0;j<3;j++)necklace(t.sub(.658*(j-1),.349,0,1.291),i%3?pale:0x725145,l,1.342)
  sign(t,0,2.741,.129,2.083,.196,['六福珠寶','BRIDAL','COLLECTION','LUKFOOK'][(i+(s+1))%4],i%3?milk:iron,'Serif',598,6,true)
 }
 for(let z of [-4.679,-9.494,-13.426,-16.023])for(let x of [3.57,4.424])lantern(q,l,x,z,2.739+.248*cos(x*4.541),4.212,.312,brass)
}
export function orchard(plan){
 box(plan,lulu.q,.097,-lulu.d-.892,.194,1.784)
 fitOut(plan,lulu,studioFront,studio,[[12.778,-25.563,.142,27,iron],[11.963,-23.17,3.117,21],[4.918,-2.683,1.071,33],[2.121,-7.792,2.318,31],[10.016,-7.333,-.334,25],[8.071,-8.737,2.78,30],[15.633,-10.778,-1.778,23],[7.872,-14.377,1.398,26],[6.11,-18.096,1.207,22],[1.765,-21.418,1.493,24],[14.872,-21.573,-2.349,29],[4.313,-30.699,2.689,20],[11.512,-30.14,-2.311,32]],rowLamps(lulu,[3.112,8.716,14.583],-2.437,31.471,5.452,4.276,.848),M.STRIP_OAK,0xc0a983)
 fitOut(plan,lukfook,jewel,pieces,[[.643,-4.238,-.112,21,dark],[2.296,-4.463,1.52,24],[5.648,-11.077,-1.673,30],[3.189,-17.073,.196,28,dark],[3.749,-14.711,3.271,32],[4.562,-3.267,.14,33]],rowLamps(lukfook,[1.979,5.782],-2.691,19.14,4.447,3.894,.893),M.LIMESTONE,0xe1d6bd)
}
