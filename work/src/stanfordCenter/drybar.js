// Small blowout salon between the service bay and Tesla. The stations
// face the bar. A mirror behind each chair is revealed when it turns.
import {M,pi} from '../palette.js'
import {sign} from '../atlas.js'
import {glazing} from '../display.js'
import {bottle} from '../stanfordMall/merch.js'
import {leafPot} from '../stanfordMall/salon.js'
import {letters} from '../stanfordMall/shopfront.js'
import {rounded,desk} from '../stanfordMall/retail.js'
import {blowout as u} from './mPlan.js'
import {pane,shell,lamps,shopDoor,visit,sides,sofa,furnishing,sideTable} from './promenade.js'
import {cover} from './via.js'
import {install} from './structures.js'
import {cushion} from './upholstery.js'

const q=u.q,H=3.46,P=pi/2,yellow=0xf2c626,ivory=0xf3f1e9,tile=0xe1dacc,coal=0x3c3a3b
const ash=0xc5bdb1,grey=0x888584,brown=0x947556,steel=0xa2a2a2,white=0xf6f2ed
const lines=[yellow,0xd2ac9f,0xf2eee0,0xb1c5d8,0xa2a2a3]
function wall(f,_,l){
 const {w,width,entry}=u
 pane(f,0,w,9.037,tile,.057,3.241,.424,M.STUCCO)
 f.box(w*.5,8.875,.046,w,.183,.333,ash,M.METAL)
 for(let [a,b]of [[0,1.828],[w-1.549,w]])pane(f,a,b,3.281,tile,.057,0,.424,M.STUCCO)
 f.box(w*.5,4.18,.053,w-2.882,1.916,.165,ivory,M.STUCCO)
 letters(f,5.773,4.137,.149,1.749,.819,'dry',yellow,'Georgia',552,1,false,.081)
 letters(f,7.45,4.137,.15,1.59,.819,'bar',coal,'Georgia',547,1,false,.081)
 shopDoor(f,u,l,3.219,steel,-.26,steel,2.563)
 for(let [a,b]of [[1.835,entry-width*.5],[entry+width*.5,w-1.558]]){
  glazing(f,(a+b)*.5,b-a,.058,3.367,3,white,l,-.236,2.552,.051,.419)
  f.box((a+b)/2,.037,-.142,b-a,.068,.333,ash,M.LIMESTONE)
 }
 f.box(6.305,3.222,-.06,9.045,.082,.456,white,M.EGGSHELL)
 sign(f,u.entry,2.833,-.171,.596,.133,'385A',white,'Avenir Next',611,4)
}
function dryer(p,l,c=yellow){
 p.beam([0,.015,.006],[-.009,.161,-.016],.042,.044,c,M.GLAZE)
 p.pipe([-.067,.17,0],[.138,.17,0],.059,c,M.GLAZE,.049,10)
 p.pipe([.13,.17,0],[.185,.17,0],.052,grey,M.METAL,.034,9)
 p.pipe([-.08,.17,0],[-.064,.17,0],.051,coal,M.METAL,.057,8)
 p.box(-.019,.08,.006,.056,.026,.017,grey,M.METAL)
}
function lamp(f,_,l){
 for(let i=0;i<8;i++){
  const q=f.sub(0,0,i*P/2)
  const r=i%2?.315:.213,h=i%2?2.687:2.461
  q.pole(0,r,h+.168,H-h-.179,.006,steel,M.CHROME,.006,5)
  dryer(q.sub(0,r,0,h),l)
 }
 f.ball(0,2.594,0,.124,0xffe2a4,M.GLOW,.125,.124,8)
 f.pole(0,0,2.66,H-2.668,.021,steel,M.METAL,.022,8)
}
function bar(f,l,w,d){
 f.box(0,.51,0,w-.154,.895,d-.149,ivory,M.EGGSHELL)
 f.box(0,1.021,0,w,.187,d,white,M.TERRAZZO)
 f.box(0,.075,0,w-.096,.098,d-.102,ash,M.METAL)
 for(let s of sides)for(let i=-1;i<=1;i++){
  let p=f.sub(i*1.552,.317*s,s>0?0:pi)
  p.box(0,.871,.259,1.499,.156,.139,white,M.EGGSHELL)
  p.box(0,.878,.343,.239,.026,.027,steel,M.CHROME)
  if(l){
   p.box(.33,1.116,-.049,.288,.01,.23,0xe3d8ce,M.MATTE)
   for(let j=0;j<3;j++)bottle(p.sub(.25+j*.079,-.115,0,1.118),lines[(i+j+3)%5],l,.821,j%2)
   p.pole(-.137,.025,1.113,.114,.034,0xf4e8c4,M.GLAZE,.034,10)
   p.pole(-.137,.025,1.217,.018,.039,white,M.GLAZE,.039,10)
   if(i===0)dryer(p.sub(-.476,-.109,.06,1.109),l)
  }
 }
}
function swivel(f,l,w,d,stool=false){
 f.pole(0,0,.001,.042,.304,steel,M.CHROME,.252,13)
 f.pole(0,0,.033,.461,.063,steel,M.CHROME,.063,8)
 f.box(0,.198,.279,.068,.03,.523,steel,M.METAL)
 f.box(0,.197,.402,.437,.032,.036,steel,M.CHROME)
 const c=stool?ash:0x575656
 rounded(f,.439,.119,.621,.566,.112,c,M.FABRIC,6)
 rounded(f.sub(0,-.26),.454,.561,.649,.158,.063,c,M.FABRIC,6)
 for(let s of sides){
  f.box(s*.298,.633,.016,.039,.204,.145,steel,M.CHROME)
  f.box(s*.302,.759,.026,.064,.062,.381,c,M.MATTE)
 }
}
function glass(f,l,w,d){
 f.box(0,1.594,0,w-.131,2.173,.094,white,M.MAPLE)
 f.box(0,1.587,.068,w-.214,2.044,.046,steel,M.MIRROR)
 f.box(0,.641,.129,w,.078,.344,white,M.EGGSHELL)
 for(let x of sides){
  const b=x*(w*.5-.09)
  f.box(b,1.575,.091,.099,2.174,.12,0xe7dfd4,M.MAPLE)
  for(let j=0;j<5;j++)f.ball(b,.971+j*.351,.178,.045,0xffeba9,M.GLOW,.051,.055,7)
 }
}
function shampoo(f,l,w,d){
 f.box(0,.572,-.216,w-.384,1.086,.397,grey,M.METAL)
 f.pole(0,-.128,.842,.207,.257,white,M.GLAZE,.374,13)
 f.pole(0,-.128,1.049,.013,.326,ash,M.GLAZE,.329,12)
 f.pole(0,-.128,1.062,.005,.053,steel,M.CHROME,.049,10)
 f.pipe([0,.947,-.411],[0,1.237,-.411],.025,steel,M.CHROME,.025,7)
 f.pipe([0,1.234,-.408],[0,1.233,-.189],.025,steel,M.CHROME,.017,7)
 f.box(0,.234,.531,.531,.456,.556,coal,M.MATTE)
 cushion(f.sub(0,.287,0,.68),l,.641,.736,.188,coal,-.415)
 cushion(f.sub(0,.709,0,.426),l,.674,.166,.693,coal)
}
function supplies(p,l,w,d){
 p.box(0,1.531,-.123,w,3.04,.165,ivory,M.EGGSHELL)
 p.box(0,.346,0,w,.667,.521,white,M.MAPLE)
 for(let i=0;i<5;i++){
  const y=.686+i*.441
  p.box(0,y,.056,w,.039,.373,ivory,M.EGGSHELL)
  if(i)p.box(0,y-.023,.139,w-.418,.027,.086,0xffe4ad,M.GLOW)
  if(l)for(let j=0;j<11;j++)bottle(p.sub((j-5)*w*.081,.097,0,y+.021),lines[(Math.floor(j/3)+i)%5],l,1.099+i*.04,(i+j)%2)
 }
}
function film(q,l,w,d){
 q.box(0,.53,0,w,.899,d,white,M.MAPLE)
 q.box(0,1.934,0,w-.332,1.299,.088,grey,M.METAL)
 q.box(0,1.934,.057,w-.45,1.182,.059,coal,M.GLASS)
 sign(q,0,1.919,.092,1.172,.424,'drybar',yellow,'Georgia',491,1,true)
}
export function salon(plan){
 shell(plan,u,{height:H,paving:M.STRIP_OAK,finish:0xb79779,ceiling:ivory,wallColor:ivory})
 cover(plan,u,H,9.06,tile)
 install(plan,q,wall,null,13.066)
 const put=(...a)=>furnishing(plan,u,...a)
 put(3.248,-2.672,0,3.881,.993,(f,l,w,d)=>desk(f,l,w,d,white,M.MAPLE,tile))
 put(1.156,-1.43,-P,1.414,.805,(p,l)=>leafPot(p,l,1.252,white,true))
 put(8.767,-1.755,pi,1.179,.941,sofa,[tile,brown,1,ivory])
 put(11.079,-1.755,pi,1.179,.941,sofa,[tile,brown,1,ivory])
 put(9.927,-1.704,pi,.716,.719,sideTable,[yellow,steel])
 put(.496,-3.323,-P,1.634,.571,supplies)
 put(11.922,-4.061,P,1.811,.57,supplies)
 put(5.948,-7.416,P,4.919,1.337,bar)
 for(let x of [4.62,7.27])for(let i=0;i<3;i++){
  const z=-5.833-1.556*i
  put(x,z,x<5?-P:P,.698,.713,swivel,i===1)
  const c=x<5?.472:11.897
  put(c,z,x<5?-P:P,1.527,.619,glass)
 }
 for(let [x,z,a,k]of [[4.62,-5.833,-P,32],[7.27,-7.389,P,27],[7.27,-8.945,P,21]])plan.seat(q.sub(x,z,a),k,{bench:true,raise:.091,foot:.174})
 put(5.956,-10.719,0,2.285,.437,film)
 for(let i=0;i<3;i++){
  put(1.187+i*1.348,-12.792,0,1.004,2.182,(p,l,w,d)=>shampoo(p.sub(0,-.321),l,w,d))
 }
 put(9.859,-11.047,0,3.542,.616,supplies)
 for(let z of [-5.81,-8.825])install(plan,q.sub(5.941,z),lamp,null,.617)
 install(plan,q.sub(2.646,-11.953),lamp,null,.681)
 lamps(plan,u,[[1.716,-1.356,1.698,-11.849,5],[4.315,-1.694,4.315,-10.918,5],[7.378,-1.602,7.378,-9.627,5],[10.356,-1.35,10.344,-10.561,5]],H-.051)
 visit(plan,u,[[2.749,-3.546,P,44,coal],[3.127,-1.702,-1.671,24,0x838183],[3.568,-5.969,.133,45,coal],[8.305,-7.349,pi,44,coal],[8.407,-8.949,pi,45,grey],[1.799,-10.409,-P,44,coal]])
}
