import {M,pi,sin,cos} from '../palette.js'
import {sign} from '../atlas.js'
import {glazing} from '../display.js'
import {along} from '../stanfordMall/axis.js'
import {letters,soffitLamp} from '../stanfordMall/shopfront.js'
import {desk,rounded} from '../stanfordMall/retail.js'
import {leafPot} from '../stanfordMall/salon.js'
import {necklace} from '../stanfordMall/merch.js'
import {cartier as u} from './nPlan.js'
import {sides,paper,bronze,marble,bone,gold,walnut,pane,dado,shopDoor,shell,furnishing,lamps,visit,sofa,sideTable,cabinet} from './promenade.js'
import {jewelry,flowerLight} from './jewelry.js'
import {install,block} from './structures.js'

const ivory=0xf4eee3,bronzed=0x625246,vermillion=0x981d22,blush=0xdac5b7,green=0x738272
const h=4.045,panel=0x946443
function front(f,_,l){
 const {w}=u
 dado(f,0,w,7.761,ivory,l,2.618,3.875)
 f.box(.014,3.758,-.039,.102,7.487,.082,bronze,M.METAL)
 for(let [a,b]of [[0,1.426],[5.634,6.603],[14.028,w]])pane(f,a,b,3.883,ivory)
 glazing(f,3.53,4.208,.058,3.876,3,bronzed,l,-.113,3.091,.042,.407)
 glazing(f,7.242,1.278,.051,3.876,1,bronzed,l,-.126,3.091,.041,.402)
 glazing(f,12.183,3.692,.051,3.876,2,bronzed,l,-.126,3.091,.038,.401)
 shopDoor(f,u,l,3.876,bronzed,-.133,gold,3.071)
 letters(f,3.527,5.489,.046,3.016,1.073,'Cartier',0x453b32,'Script',400,-1,false,.041)
 if(l){
  sign(f,6.186,1.559,.011,.326,.072,'305A',bronzed,'Sans',500,3)
  for(let x of [1.434,5.631,6.618,14.02])f.box(x,1.941,-.061,.067,3.876,.122,bronzed,M.METAL)
 }
}
// Dark bronze display fins on the long return toward The Plaza.
function vitrine(f,l,w,d){
 f.box(0,1.79,-d*.477,w,3.588,.075,panel,M.MAPLE)
 f.box(0,1.8,-d*.368,w*.919,3.479,.045,0xc59765,M.MAPLE)
 if(l)for(let i=0;i<26;i++)f.box((i-12.5)*w*.035,1.813,-d*.33,.024,3.391,.041,0x86562d,M.MAPLE)
 for(let j=0;j<3;j++){
  const q=f.sub((j-1)*.637,.091),h=j===1?1.257:1.008
  rounded(q,.022,h,.441,.352,.109,j===0?vermillion:ivory,M.MATTE,5)
  necklace(q.sub(0,0,0,h+.022),j===0?blush:vermillion,l,1.226)
  soffitLamp(q,0,3.417,.177,l,bronze,.081)
 }
}
function turn(f,w,l){
 dado(f,-w/2,w/2,7.75,ivory,l,2.565,3.887)
 const a=-w*.5
 for(let [x,X]of [[a,a+1.354],[a+3.929,a+6.111],[a+8.693,w*.5]])pane(f,x,X,3.89,ivory)
 for(let x of [a+2.638,a+7.404]){
  glazing(f,x,2.568,.216,3.897,1,bronzed,l,-.081,0,.058,.39)
  pane(f,x-1.289,x+1.289,.22,bronzed,0)
  vitrine(f.sub(x,-.781),l,2.711,1.259)
 }
 letters(f,-.273,5.174,.041,2.811,.901,'Cartier',bronzed,'Script',400,-1,false)
}
function salon(q,l,w,d){
 // Timber cabinets, a low plinth and a bright central stone panel.
 q.box(0,1.796,-d*.374,w,3.591,.151,panel,M.MAPLE)
 q.box(0,1.268,.092,w-.158,2.446,d*.626,ivory,M.LIMESTONE)
 for(let i of sides){
  let p=q.sub(i*w*.292,.218)
  p.box(0,1.351,0,w*.275,2.407,.169,0xdfb18e,M.MAPLE)
  p.box(0,1.391,.088,w*.232,2.153,.043,0x9d7451,M.MAPLE)
  p.box(0,1.381,.119,w*.211,2.086,.04,0xe2b095,M.MATTE)
  p.box(0,1.359,.163,w*.185,1.674,.039,0xf2e6c9,M.LIMESTONE)
  p.box(0,1.132,.241,w*.21,.082,.326,gold,M.METAL)
  necklace(p.sub(0,.247,0,1.176),vermillion,l,1.18)
  soffitLamp(p,0,2.201,.248,l,gold,.061)
 }
 letters(q,0,2.951,.236,1.843,.695,'Cartier',ivory,'Script',400,-1,true)
}
function central(q,l,w,d,plan){
 // An oval jewelry island with curved ends and an opening for staff.
 if(!plan)q.flat(0,.006,0,w+.718,d+.749,0xbea394,M.FABRIC)
 for(let i=0;i<16;i++){
  if(i===3||i===4)continue
  const t=pi*i/8
  const x=(w-.931)*.5*cos(t),z=(d-1.033)*.5*sin(t)
  const p=q.sub(x,z,Math.atan2((d-1.033)*cos(t),-(w-.931)*sin(t))+pi)
  const span=Math.hypot((d-1.033)*cos(t),(w-.931)*sin(t))*.192
  if(plan)block(plan,p,span,.776)
  else jewelry(p,l,span,.776,[ivory,gold,blush,i%4===1?1:0,.801])
 }
 if(!plan)flowerLight(q,l,h,3)
}
export function cartierShop(plan){
 shell(plan,u,{front:2,height:h,finish:0xe8ded1,wallColor:ivory})
 const f=u.q,wing=along(f,u.p[1],u.p[2])
 const put=(...r)=>furnishing(plan,u,...r)
 install(plan,f.sub(u.w*.5,0),(q,_,l)=>front(q.sub(-u.w*.5,0),_,l),null,8.87)
 install(plan,wing,(q,_,l)=>turn(q,wing.len,l),null,6.228)
 block(plan,wing.sub(0,-.728),wing.len-.37,1.446)
 central(put(9.09,-7.401,0,5.563,4.742,central,null,false),0,5.563,4.742,plan)
 put(4.188,-3.264,pi,2.694,.73,jewelry,[walnut,gold,paper,1])
 put(13.559,-3.581,pi,2.273,.749,jewelry,[walnut,gold,paper,0])
 put(2.925,-12.734,-pi*.5,3.573,.804,jewelry,[ivory,gold,bone,0])
 for(let j=0;j<3;j++){
  put(.647,-3.152-j*5.151,-pi*.5,3.717,.601,cabinet,[panel,gold,[blush,ivory,bone,vermillion],'jewel',3,3.337])
 }
 put(14.997,-12.496,pi*.25,4.937,.756,salon)
 put(18.522,-8.163,pi*.247,2.53,.647,deskTop)
 put(10.701,-15.974,-pi*.17,3.369,.88,jewelry,[ivory,gold,paper,2])
 put(8.39,-17.832,pi,6.931,.262,(q,l,w,d)=>q.box(0,2.029,0,w,4.055,d,ivory,M.TRAVERTINE))
 put(7.927,-18.249,pi,4.783,.858,salon)
 put(4.621,-16.978,0,6.231,.873,salon)
 put(4.325,-16.227,0,1.731,.721,(q,l,w,d)=>desk(q,l,w,d,ivory,M.TRAVERTINE,gold,'Cartier',bronze))
 put(4.832,-6.861,-pi*.5,2.179,.912,sofa,[green,gold])
 put(3.225,-10.088,pi*.068,.71,.806,sofa,[blush,gold])
 put(3.799,-8.987,0,.631,.61,sideTable,[marble,gold])
 put(1.923,-2.208,.2,.493,.493,(q,l)=>leafPot(q,l,1.193,ivory,true))
 for(let x of [8.975,12.723]){
  for(let z of [-11.998,-13.638])put(x,z,z<-13?0:pi,.763,.791,sofa,[green,bronze])
  put(x,-12.824,0,.976,.743,deskTop)
 }
 lamps(plan,u,[[1.483,-2.143,1.483,-16.07,6],[6.004,-1.992,6.004,-16.292,6],[11.741,-2.136,11.741,-15.237,6],[13.018,-2.559,18.903,-8.323,5],[10.821,-16.128,6.523,-21.328,3]],h)
 visit(plan,u,[[11.367,-5.152,2.451,29],[8.911,-4.37,-1.53,24],[7.881,-8.062,-2.594,25],[14.163,-6.317,-2.114,38],[18.021,-7.331,-1.093,26],[1.52,-12.618,3.048,32],[4.63,-15.311,-1.662,33],[5.411,-15.281,-1.86,30],[9.558,-7.293,.746,36,0x332d28]])
}
function deskTop(q,l,w,d){
 q.box(0,.426,0,w*.512,.826,d*.371,panel,M.MAPLE)
 rounded(q,.815,.078,w,d,.163,marble,M.TRAVERTINE,5)
 if(l)necklace(q.sub(0,0,-.752,.901),vermillion,l,.773)
}
