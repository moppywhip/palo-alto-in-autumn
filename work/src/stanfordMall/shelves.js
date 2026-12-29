// The architects' Aesop Stanford photographs show shelves suspended
// from paired uprights, a striped wash table and illuminated fabric.
// The coffee store across the aisle has individual capsule sleeves.
import {M,pi,TAU,sin,cos,tint,rng} from '../palette.js'
import {sign} from '../atlas.js'
import {tablet} from '../display.js'
import {aesop,nespresso,cuyana,T} from './courtPlan.js'
import {rail,wall,boards,black,glow,chrome,brass,milk,letters} from './shopfront.js'
import {portal,blade,litShop,awning} from './boutique.js'
import {runs,showrooms,ticket} from './tailor.js'
import {goods,lantern} from './atelier.js'
import {casework,globe,desk,rounded} from './retail.js'
import {bottle,handbag} from './merch.js'
import {boxRug} from './fittings.js'
import {espresso,takeout} from './counter.js'
import {crock} from './ddHome.js'
import {leafPot} from './salon.js'
const white=0xf6f1e8,sand=0xcca979,pine=0xd0a776,stone=0xbeb9af,steel=0x9a9890,taupe=0x978366,charcoal=0x242322
const brown=0x664027,cocoa=0x51402e,cream=0xe4d5bb,bronze=0x84674e,oak=0xb38659,P=pi*.5
const skincare={wood:pine,base:cream,trim:steel,ink:charcoal,brand:'Aēsop',finish:stone,tones:[brown,charcoal]}
const apothecary=[
 [1.107,-.798,1.557,.673,0,'bath',1],[.477,-5.324,5.331,.556,-P,'bottles'],
 [4.094,-5.136,5.171,.552,P,'bottles'],[.539,-9.751,2.897,.689,-P,'bottles'],
 [4.047,-11.73,6.71,.637,P,'wash'],[.482,-14.689,5.713,.538,-P,'bottles'],
 [2.246,-5.304,1.946,.699,P,'bath',2],[2.319,-12.784,2.431,.671,P,'bath'],
 [2.349,-18.603,3.414,.693,0,'shop'],[1.641,-21.127,2.486,.599,0,'bottles'],
 [3.783,-20.954,.834,.714,0,'pot']]
function stock(p,l,w,d){
 const n=Math.round(w/1.541),R=rng(p.x*4311+p.z)
 for(let i=0;i<n;i++){
  const b=w/n-.172,f=p.sub(w*((i+.5)/n-.5),.09)
  for(let s of [-1,1])f.box(s*b*.341,1.922,-.203,.046,3.833,.123,pine,M.MAPLE)
  for(let j=0;j<6;j++){
   let y=.546+j*.396
   if(i%2===0&&j===0)f.box(0,.431,-.019,b,.218,.415,0xd9b688,M.MAPLE)
   f.box(0,y,-.009,b,.037,.418,pine,M.MAPLE)
   if(j===5)continue
   const C=Math.max(5,Math.floor(b/.134))
   const s=R.b(.78,1.113)
   for(let k=0;k<C;k++){
    let x=(k-(C-1)*.5)*(b-.128)/C
    if(j===1&&k===2)continue
    let c=R.pick([0x582e13,0x7b431d,0x77472b,0x4e2b1c])
    if(l===2)bottle(f.sub(x,.074,0,y+.023),c,l,s,j%3,charcoal)
    else f.box(x,y+.113,.029,.09,.171,.091,c,M.MATTE)
   }
  }
  f.box(0,2.522,.157,b-.074,.018,.04,glow,M.GLOW)
 }
}
function wash(p,l,w,d,k){
 p.box(0,.827,0,w,.348,d,0xaeada5,M.METAL)
 for(let s of [-1,1])for(let u of [-1,1])p.box(w*s*.431,.341,d*u*.424,.053,.684,.058,steel,M.METAL)
 if(l===2)for(let j=0;j<Math.ceil(w/.033);j++)p.box(-w*.5+.022+.033*j,1.013,.03,.009,.021,d-.146,steel,M.METAL)
 const count=k==='wash'?6:1
 for(let j=0;j<count;j++){
  let f=p.sub((j+.5-count*.5)*w/count,0,0,1.022)
  f.pole(.009,-.21,.002,.224,.017,chrome,M.CHROME)
  f.pipe([.009,.221,-.21],[.009,.221,-.013],.015,chrome,M.CHROME)
  f.pole(.009,-.011,.177,.067,.017,chrome,M.CHROME)
  bottle(f.sub(.172,.068),brown,l,1.261,2,charcoal)
  bottle(f.sub(.307,.068),0x6d321a,l,1.127,1,charcoal)
 }
}
function basin(q,l,u){
 let {w,d}=u
 portal(q,l,u,T,0xd3d2ca,M.METAL,steel,3.687,.159,1,.111,0,-.012,false,0)
 for(let x of [.218,1.991,3.981,w-.141])q.box(x,3.161,.049,.021,6.277,.223,chrome,M.METAL)
 rail(q,.047,w-.024,3.648,.215,.061,steel)
 letters(q,w*.488,4.369,.162,2.315,.684,'Aēsop',charcoal,'Serif',514,1,false,.021)
 blade(q,l,.211,3.299,.331,steel,'Aēsop',charcoal)
 litShop(q,l,u,3.886,0xd7d5cb,M.FABRIC,steel,1,15,taupe)
 if(!l)return
 goods(q,l,apothecary,skincare,(p,w,d,k)=>{
  if(k==='bottles')stock(p,l,w,d)
  else if(k==='bath'||k==='wash')wash(p,l,w,d,k)
  else return false
  return true
 })
 for(let i=0;i<6;i++)for(let s of [-1,1]){
  let x=s<0?.138:w-.138,z=-1.731-i*3.731
  q.box(x,1.943,z,.025,3.869,.061,glow,M.GLOW)
 }
 for(let z of [-5.344,-12.918,-18.633]){
  q.box(w*.5,2.832,z,3.503,.022,.025,chrome,M.CHROME)
  q.box(w*.5,2.816,z,3.487,.014,.021,glow,M.GLOW)
  for(let s of [-1,1])q.pole(w*.5+1.492*s,z,2.832,1.053,.006,steel,M.METAL,.006,4)
 }
}
const pods=[0x564835,0x946339,0xc3ab77,0xb73325,0x6f412c,0x6e2632,0x293939,0x4e6476,0x2e3c5e,0x1b554b,0x945448,0xb9ae97]
const pulp={wood:cocoa,trim:brass,base:stone,ink:milk,brand:'NESPRESSO',finish:oak,tones:pods}
const tasting=[
 [1.424,-1.077,2.088,.867,0,'machine'],[6.051,-.926,2.469,1.119,0,'machine'],
 [.594,-4.934,4.644,.683,-P,'beans'],[7.031,-5.972,6.46,.73,P,'beans',4],
 [.581,-10.267,5.191,.735,-P,'pods'],[7.065,-11.831,4.263,.748,P,'pods'],
 [3.833,-5.791,2.697,1.286,.02,'machine'],[3.789,-10.699,3.66,.931,0,'bar'],
 [2.336,-15.374,3.716,.862,0,'bar'],[6.692,-15.513,.941,.812,0,'pot'],
 [1.104,-18.034,1.698,.77,0,'pot'],[4.736,-18.887,4.499,.935,0,'shop'],
 [3.681,-23.672,6.371,1.166,0,'pods',1]]
function machine(q,l,c,k=1){
 let steel=0x8e8c81
 q.box(0,.044,.039,.24,.072,.444,charcoal,M.METAL)
 q.box(0,.214,-.038,.191,.347,.307,c,M.METAL)
 q.box(0,.324,.069,.188,.15,.197,c,M.METAL)
 q.box(0,.272,.165,.114,.101,.076,chrome,M.CHROME)
 q.pole(0,-.056,.392,.017,.087,steel,M.CHROME)
 q.pole(0,.149,.078,.091,.053,white,M.MATTE,.064,9)
 q.pole(0,.151,.168,.004,.054,0x5a3925,M.FABRIC,.053,9)
 if(l===2)q.pole(0,-.026,.408,.01,.02,glow,M.GLOW)
}
function sleeves(q,l,w,d,h,k=0){
 const N=Math.ceil(w/.368)
 q.box(0,h*.5,0,w,h,d*.869,cocoa,M.MAPLE)
 for(let i=0;i<N;i++){
  let x=w*((i+.5)/N-.5),c=pods[(i+k)%pods.length]
  for(let j=0;j<11;j++){
   let y=.469+j*.183
   q.box(x,y,d*.429,w/N-.028,.166,.229,tint(c,j%2?.9:1.073),M.MATTE)
   if(l===2){
    q.box(x,y,d*.5+.083,w/N-.075,.024,.017,0xdac094,M.METAL)
    sign(q,x,y+.034,d*.5+.091,.105,.052,'N',milk,'Serif',677,0)
   }
  }
 }
 q.box(0,2.583,d*.392,w,.119,.186,glow,M.GLOW)
}
function boutique(q,l,u){
 let {w}=u
 portal(q,l,u,T,0x35322e,M.METAL,charcoal,3.811,.293,2,.243,0,-.087,false,0)
 boards(q,.044,w-.064,3.889,2.602,.151,l,cocoa,.145,M.MAPLE,.146)
 letters(q,w*.5,4.716,.198,5.471,.514,'NESPRESSO',milk,'Sans',597,6)
 blade(q,l,w-.176,3.713,.333,charcoal,'N',milk)
 litShop(q,l,u,4.107,0xdfd1bf,M.STUCCO,charcoal,3,15,cocoa)
 if(!l)return
 goods(q,l,tasting,pulp,(p,w,d,k,j)=>{
  if(k==='pods')sleeves(p,l,w,d,2.718,j)
  else if(k==='bar'){
   casework(p,w,.981,d,cocoa,M.MAPLE,ivory)
   espresso(p.sub(-w*.25,.039,0,.986),l)
   for(let i=0;i<4;i++)takeout(p.sub((i+.387)*.296,.066,0,.986),l,white,cocoa,.758,false)
   sign(p,0,.594,d*.5+.017,2.041,.153,'TASTING',white,'Sans',573,4)
  }else if(k==='beans'||k==='machine'){
   casework(p,w,.934,d,j?oak:cocoa,M.MAPLE,stone)
   let n=Math.ceil(w/.642)
   for(let i=0;i<n;i++)machine(p.sub((i+.5-n*.5)*(w-.164)/n,0,.144*sin(i),.934),l,pods[(i+j*2+4)%pods.length])
   if(k==='beans'){
    p.box(0,1.874,-.246,w,1.887,.132,oak,M.MAPLE)
    for(let z=0;z<4;z++){
     p.box(0,1.647+.352*z,0,w,.031,.426,cocoa,M.MAPLE)
     for(let i=0;i<n;i++)crock(p.sub((i+.5-n*.5)*w/n,.031,0,1.667+.352*z),i%2?cream:steel,l,.89,1)
    }
   }
  }else return false
  return true
 })
 for(let z of [-5.615,-10.793,-17.624])for(let x of [2.95,3.832,4.639])lantern(q,l,x,z,2.577+.232*cos(x*4.432),4.138,.291,bronze)
}
const ivory=0xe1ddcd
const honey=0x956b41,ink=0x2b2b26
const carry={wood:honey,trim:bronze,ink:charcoal,finish:0xd6bca2,base:ivory,tones:[0x463929,0x201f20,0xb07847,0x783d35,0xc29e7b],brand:'CUYANA'}
const atelier=[
 [.985,-.926,1.264,.71,0,'stand',2],[4.733,-.883,1.216,.743,0,'stand'],
 [2.79,-4.826,2.047,1.143,0,'table',1],[2.843,-7.698,1.837,.92,0,'low'],
 [2.106,-10.484,3.316,.895,0,'shop'],[2.984,-13.128,4.419,.629,0,'bag']]
runs(cuyana,atelier,-1,2.471,9.385,['bag','wall'])
runs(cuyana,atelier,1,2.216,10.565,['bag','glass','bay'])
function bags(q,l,u){
 let {w}=u
 portal(q,l,u,T,0xede1ca,M.TRAVERTINE,bronze,3.293,.264,1,.249,0,-.169,false,0)
 letters(q,w*.5,4.131,.122,3.242,.541,'CUYANA',ink,'Sans',561,6,false)
 awning(q,l,w*.5,w-.123,2.871,1.018,cream)
 litShop(q,l,u,4.081,0xe9dbc7,M.STUCCO,bronze,2,15,honey)
 if(!l)return
 goods(q,l,atelier,carry)
 boxRug(q.sub(2.792,-4.817),3.746,2.862,0xe4d5b5,0xbca88a)
 for(let z of [-5.537,-10.529])globe(q,2.724,2.672,z,.274,brass,4.095,l)
}
export function shelves(plan){
 showrooms(plan,[
  [aesop,basin,apothecary,[[2.184,-19.617,.027,31,charcoal],[2.759,-17.187,3.056,27],[3.232,-9.347,-1.64,26],[1.427,-7.586,1.663,23]],M.TERRAZZO,0xc3bfaf],
  [nespresso,boutique,tasting,[[4.673,-19.964,.156,24,charcoal],[3.545,-17.522,3.081,29],[4.267,-11.814,-.041,22,charcoal],[3.838,-9.527,2.839,27],[1.702,-4.261,1.653,33],[6.048,-4.652,-1.628,39],[2.581,-14.132,3.095,20]],M.CUT_STONE,0xbab2a4],
  [cuyana,bags,atelier,[[1.728,-11.578,.077,22,ivory],[4.281,-6.195,-1.476,28],[1.493,-7.213,1.545,30]],M.STRIP_OAK,0xb59773]
 ])
}
