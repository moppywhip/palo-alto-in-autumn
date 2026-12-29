import {M,pi,sin} from '../palette.js'
import {sign} from '../atlas.js'
import {glazing,tablet} from '../display.js'
import {furnishing,sides,shell,pane,lamps,visit} from './promenade.js'
import {cover} from './via.js'
import {install,block} from './structures.js'
import {farmers as u} from './mPlan.js'
import {bottle,dryGoods,chiller} from './marketGoods.js'
import {produceBin,clothCanopy} from './produce.js'

const {q}=u,P=pi/2,H=4.329,wall=0xd1aa86,forest=0x184734,moss=0x41694e,ink=0x2f2920
const oat=0xd6be95,cypress=0x17574d,walnut=0x6f432d,cream=0xffefcd,metal=0x89836d,cedar=0xaa6633
function frontage(p,_,l){
 pane(p,0,u.w,9.154,wall,-.027,2.886,.349,M.STUCCO)
 for(let [a,b]of [[0,.662],[4.179,5.737],[8.622,9.689],[14.278,14.862],[18.202,u.w]]){
  pane(p,a,b,3.091,wall,.143,0,.527,M.STUCCO)
 }
 for(let [a,b,n]of [[.662,4.179,2],[9.689,14.278,3],[14.862,18.202,2]]){
  glazing(p,(a+b)*.5,b-a,.31,2.887,n,ink,l,-.193,0,.049,.319)
  p.box((a+b)*.5,.158,-.131,b-a,.319,.269,wall,M.STUCCO)
 }
 for(let x of [5.77,8.591])p.box(x,1.437,0,.133,2.873,.383,ink,M.METAL)
 p.box(7.18,2.815,0,2.871,.16,.369,ink,M.METAL)
 p.flat(7.164,.006,-.387,2.61,1.501,0x484238,M.FABRIC)
 sign(p,7.155,2.814,.193,.494,.105,'399',cream,'Georgia',611,3)
 p.box(9.519,3.511,1.536,18.644,.122,3.102,forest,M.METAL)
 p.box(9.519,3.496,3.113,18.664,.533,.193,forest,M.METAL)
 sign(p,9.476,3.495,3.219,8.318,.344,'SIGONA’S FARMERS MARKET',cream,'Georgia',648,3,false,true)
 for(let i=0;i<6;i++){
  const a=.919+3.438*i
  p.pipe([a,3.746,2.978],[a,5.812,.026],.028,metal,M.METAL,.029,6)
  p.box(a,3.446,1.569,.086,.112,3.068,ink,M.METAL)
  if(l){
   p.box(a,3.318,.848,.601,.057,.195,cream,M.GLOW)
   p.pipe([a,5.812,-.077],[a,5.812,.033],.118,metal,M.METAL,.101,9)
  }
 }
}
function marketFront(plan){
 install(plan,q.sub(9.509,0),(f,_,l)=>frontage(f.sub(-9.509,0),_,l),null,11.31)
 for(let [x,w,k,n]of [[1.515,2.391,0,4],[4.112,2.746,4,5],[10.215,2.716,9,5],[13.169,3.126,2,6],[16.44,3.351,8,6]]){
  const a=q.sub(x,2.353)
  install(plan,a,(f,_,l)=>produceBin(f,l,w,1.041,[k,n]),null,w/2+.651)
  block(plan,a,w,1.042)
 }
 for(let [i,x]of [1.395,4.664,9.762,13.141,16.639].entries()){
  const a=q.sub(x,3.088+(i%2)*.209,.19+.144*i)
  install(plan,a,(f,_,l)=>clothCanopy(f,i===1||i===3?cypress:i===2?0x646861:oat,l),null,1.791)
  block(plan,a,.476,.476)
 }
}
function cheeseCase(f,l,w,d){
 const butter=0xe6bc68
 f.box(0,.365,0,w,.708,d,metal,M.METAL)
 f.box(0,.724,0,w,.045,d+.027,ink,M.METAL)
 for(let i=0;i<3;i++){
  const h=.764+i*.177,z=.324-i*.361
  f.box(0,h-.026,z,w,.053,.364,walnut,M.MAPLE)
  for(let j=0;j<8;j++){
   const a=f.sub((j-3.5)*(w-.18)/8,z,0,h)
   const c=[0xb06b36,0xe4c783,0xb63d1f,0x56594a,0xc9842d,0xcfc29f][(i+j*2)%6]
   if((j+3*i)%3===1){
    a.pole(0,0,0,.133,.147,c,M.MATTE,.146,12)
    a.pole(0,0,.134,.006,.119,cream,M.MATTE,.115,11)
    if(l)a.pole(0,0,.141,.003,.077,forest,M.MATTE,.077,8)
   }else for(let k of sides){
    const p=a.sub(k*.088,0,k*.072)
    p.box(0,.022,0,.171,.032,.236,c,M.MATTE)
    p.box(0,.082,0,.171,.089,.23,butter,M.MATTE)
    p.box(0,.129,0,.171,.016,.235,c,M.MATTE)
    if(l)p.flat(0,.14,0,.128,.101,cream)
   }
   if(l&&j%2){
    a.box(0,.178,.163,.196,.128,.013,ink,M.MATTE)
    sign(a,0,.182,.171,.158,.034,['Gouda','Brie','Comté','Gruyère'][j>>1],cream,'Georgia',621,0)
   }
  }
 }
}
function cheeseLoft(f,_,l){
 for(let x of [-3.702,3.702])for(let z of [-1.119,1.14])f.box(x,1.596,z,.212,3.197,.236,walnut,M.PLANK)
 for(let x of sides)f.box(x*3.7,3.219,0,.295,.191,3.084,walnut,M.PLANK)
 for(let z of [-1.193,.026,1.229])f.box(0,3.382,z,7.973,.232,.262,cedar,M.PLANK)
 for(let i=0;i<7;i++){
  const t=f.sub((i-3)*1.192,0)
  t.box(0,3.586,0,.169,.233,3.071,walnut,M.PLANK)
  t.box(0,3.168,.917,.581,.079,.152,cream,M.GLOW)
 }
 f.box(0,2.722,1.465,3.587,1.07,.133,0xdebd8c,M.MAPLE)
 sign(f,0,2.892,1.542,3.116,.348,'Sigona’s',walnut,'Snell Roundhand',647,3)
 sign(f,0,2.482,1.542,2.853,.161,'ARTISAN CHEESE',ink,'Georgia',644,3)
 for(let x of [-3.39,-2.518,2.518,3.39]){
  const a=f.sub(x,1.488,sin(x)*.262)
  a.box(0,2.878,0,.476,.534,.023,0xb72820,M.FABRIC)
  a.front(0,2.875,.016,.281,.091,cream)
  a.front(0,2.875,.018,.086,.29,cream)
 }
}
function tasting(f,l,w,d){
 f.box(0,.481,0,w,.971,d,cedar,M.PLANK)
 f.box(0,.998,0,w+.103,.069,d+.073,ink,M.TERRAZZO)
 for(let j=-2;j<=2;j++){
  const p=f.sub(j*w*.179,-.107)
  p.pole(0,0,1.032,.486,.166,metal,M.CHROME,.169,13)
  p.pole(0,0,1.527,.051,.182,ink,M.METAL,.167,13)
  p.box(0,1.377,.162,.224,.144,.019,cream,M.MATTE)
  sign(p,0,1.388,.175,.198,.059,'Olive Oil',forest,'Georgia',551,1)
  p.pipe([0,1.13,.15],[0,1.13,.287],.019,ink,M.METAL)
  p.pole(0,.277,1.074,.099,.016,metal,M.CHROME)
  if(l)for(let s of sides)bottle(p.sub(.277*s,0,0,1.034),l,0,j+4)
 }
}
function till(f,l,w,d){
 f.box(0,.471,0,w,.933,d,cedar,M.MAPLE)
 f.box(0,.957,0,w+.049,.067,d+.058,metal,M.METAL)
 f.flat(-.31,.992,0,w-.849,d-.067,ink,M.FABRIC)
 tablet(f,w*.341,0,.999,l)
 if(l)for(let j=0;j<3;j++){
  f.box(-.977,.993+j*.091,.147,.258,.108,.238,0xb78052,M.MAPLE)
  f.front(-.977,1.02+j*.093,.273,.222,.054,cream)
 }
}
export function farmersMarket(plan){
 const put=(...a)=>furnishing(plan,u,...a)
 shell(plan,u,{height:H,wallColor:0xe6d7bd,ceiling:0xf6ecd6,finish:0xbdac96,paving:M.TERRAZZO,scale:4.462})
 cover(plan,u,H,9.154,wall)
 marketFront(plan)
 for(let z of [-3.173,-5.547])put(4.639,z,0,3.241,.917,till)
 put(.621,-4.315,-P,6.825,.544,dryGoods,[2,forest,5])
 put(3.244,-8.441,0,5.114,.64,dryGoods,[1,cedar,5])
 put(3.244,-9.115,pi,5.114,.647,dryGoods,[1,cedar,5])
 put(3.085,-12.359,0,4.953,.856,tasting)
 put(3.578,-15.525,0,6.521,.639,dryGoods,[0,forest,5])
 put(8.603,-11.171,-P,6.584,.664,dryGoods,[3,cedar,4])
 put(7.936,-11.171,P,6.584,.657,dryGoods,[0,cedar,4])
 for(let j=0;j<2;j++){
  put(11.239+3.99*j,-4.043,0,3.435,1.152,produceBin,[j?10:4,5,1])
  put(11.239+3.99*j,-5.296,pi,3.435,1.142,produceBin,[j?12:7,5,1])
 }
 put(18.333,-4.629,P,7.336,.514,dryGoods,[2,forest,5])
 put(13.627,-9.022,0,6.835,1.067,chiller,[0,['Cerignola','Kalamata','Castelvetrano','Picholine','Peppers','Artichokes']])
 put(13.841,-14.314,0,6.837,1.054,cheeseCase)
 install(plan,q.sub(13.832,-14.933),cheeseLoft,null,5.007)
 for(let x of [10.12,17.547])for(let z of [-16.052,-13.793])block(plan,q.sub(x,z),.223,.251)
 put(11.819,-18.286,0,10.611,.916,dryGoods,[3,walnut,5])
 put(11.502,-20.727,0,11.681,.592,dryGoods,[2,metal,5])
 lamps(plan,u,[[1.88,-1.131,1.881,-14.174,6],[6.714,-1.207,6.625,-14.478,6],[9.456,-2.293,9.562,-19.096,7],[13.18,-1.557,13.338,-12.724,5],[16.818,-1.159,16.729,-19.033,8],[6.238,-17.688,7.564,-19.364,2]],H-.042)
 visit(plan,u,[[4.555,-4.367,P,44,forest],[3.458,-2.241,-1.169,24],[6.961,-6.776,-2.891,25],[15.213,-7.909,-1.411,29],[12.248,-10.44,1.699,44,forest],[12.586,-12.712,-1.53,27],[14.026,-15.464,P,45,forest],[11.009,-3.029,-1.19,33],[2.574,-11.532,-1.762,28],[3.219,3.644,-1.621,30],[12.533,3.768,-1.17,25],[11.723,4.023,-.616,22],[15.054,.954,-1.518,44,forest]])
}
