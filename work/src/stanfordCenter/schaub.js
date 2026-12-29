import {M,pi} from '../palette.js'
import {glazing,tablet,glass} from '../display.js'
import {sign} from '../atlas.js'
import {canvasShade} from './sonoma.js'
import {furnishing,sides,shell,pane,shopDoor,lamps,visit} from './promenade.js'
import {cover} from './via.js'
import {install,block} from './structures.js'
import {schaub as u} from './mPlan.js'
import {dryGoods,chiller,bottle} from './marketGoods.js'

const P=pi/2,H=4.087,tan=0xd7b993,green=0x165646,brass=0xb18c4f,iron=0x373631,oak=0x925e38
const silver=0xb1afa3,cream=0xffebce,brown=0x4c3428,red=0xb6211b,white=0xeee3d1,lead=0x5e675e
const q=u.q
function front(f,_,l){
 const w=u.w
 pane(f,0,w,9.126,tan,-.021,2.946,.355,M.STUCCO)
 pane(f,0,w,3.674,cream,.454,2.87,.842,M.STUCCO)
 for(let [a,b]of [[0,.689],[2.303,2.776],[9.847,10.279],[w-.396,w]]){
  pane(f,a,b,3.471,cream,.457,0,.732,M.STUCCO)
 }
 for(let [a,b,n]of [[.684,2.311,1],[2.774,4.984,1],[7.416,9.849,1],[10.269,w-.389,2]]){
  glazing(f,(a+b)*.5,b-a,.128,2.927,n,silver,l,-.085,0,.064,.437)
  f.box((a+b)*.5,.065,-.124,b-a,.127,.213,tan,M.LIMESTONE)
 }
 shopDoor(f,u,l,2.911,silver,-.128,iron,2.802)
 f.box(u.entry,.011,.761,3.007,.02,1.33,iron,M.FABRIC)
 sign(f,6.209,2.684,.046,.532,.123,'395',iron,'Georgia',627,3)
 f.flat(w*.5,.005,.914,w-.213,1.941,white,M.PENNY)
 canvasShade(f,l,w*.5,w,4.181,2.934,2.651,green,cream,.342)
 f.pipe([.068,4.452,2.591],[w-.052,4.452,2.591],.122,cream,M.METAL,.124,12)
 if(l)for(let j=0;j<10;j++){
  const x=.782+j*1.447
  f.pipe([x,4.254,2.593],[x,7.066,.087],.024,cream,M.METAL,.021,6)
 }
 const name=8.397
 for(let x of [name-2.67,name+2.67])f.pole(x,2.655,3.672,.739,.021,iron,M.METAL)
 f.box(name,3.939,2.749,6.167,.637,.117,0x433e39,M.METAL)
 sign(f,name-1.823,3.932,2.82,2.168,.316,'SCHAUB’S',cream,'Georgia',615,1,false,true)
 sign(f,name+1.129,3.931,2.82,3.381,.239,'MEAT • FISH • POULTRY',cream,'Georgia',593,1,false,true)
 for(let s of sides){
  const p=f.sub(s<0?2.484:10.056,1.049,s*P)
  p.box(0,2.989,0,1.41,.536,.075,oak,M.MAPLE)
  sign(p,0,2.987,.051,1.221,.188,'SCHAUB’S',cream,'Georgia',644,2)
 }
}
function chalk(f,l){
 f.box(0,.563,0,.654,.91,.081,brown,M.MAPLE)
 f.front(0,.562,.047,.595,.841,0x212421)
 for(let s of sides){
  f.beam([s*.29,.957,0],[s*.29,.004,-.346],.053,.051,brown,M.MAPLE)
  f.box(s*.309,.152,0,.033,.303,.04,brown,M.MAPLE)
 }
 sign(f,0,.858,.054,.518,.084,'Schaub’s',cream,'Georgia',683,2)
 let i=0
 for(let t of ['Fred’s Steak','Fresh Fish','Poultry','Sandwiches'])sign(f,0,.673-.144*i++,.055,.445,.084,t,t==='Fred’s Steak'?0xffc38a:white,'Snell Roundhand',630,2)
}
function brassFan(q,l){
 q.pole(0,0,3.056,H-3.063,.022,brass,M.METAL)
 q.pole(0,0,3.052,.141,.16,brass,M.METAL,.113,11)
 q.pole(0,0,3.196,.036,.124,brass,M.METAL,.086,10)
 for(let i=0;i<5;i++){
  const a=q.sub(0,0,i*2*pi/5+.388)
  a.box(.174,3.082,0,.187,.021,.046,brass,M.METAL)
  a.box(.466,3.091,0,.539,.024,.137,brown,M.MAPLE)
 }
}
function fridge(f,l,w,d){
 f.box(0,1.2,-d*.369,w,2.4,d*.161,silver,M.METAL)
 for(let s of sides)f.box(s*(w*.5-.036),1.209,0,.072,2.418,d,iron,M.METAL)
 f.box(0,.118,0,w,.236,d,iron,M.METAL)
 f.box(0,2.27,0,w,.322,d,red,M.GLAZE)
 sign(f,0,2.267,d*.5+.016,w*.77,.225,'Coca-Cola',cream,'Snell Roundhand',688,1,true)
 for(let i=0;i<5;i++){
  const y=.241+.379*i
  f.box(0,y,0,w,.033,d-.081,white,M.METAL)
  f.box(0,y+.019,d*.336,w,.031,.031,0xfff5d8,M.GLOW)
  if(l)for(let j=0;j<16;j++){
   const p=f.sub((j-7.5)*(w-.218)/16,.099,0,y+.017)
   p.pole(0,0,0,.182,.051,j<7?brown:j<11?0xa4d28a:0xe8a737,M.GLAZE,.054,6)
   p.pole(0,0,.034,.122,.055,j<7?red:j<11?green:0xf8c559,M.GLAZE,.056,7)
   p.pole(0,0,.182,.086,.046,lead,M.METAL,.026,6)
  }
 }
 glass(f,0,w,.241,2.101,d*.47,.213)
 f.box(0,1.18,d*.49,.039,1.889,.056,iron,M.METAL)
}
function scale(f,l,w,d){
 f.box(0,.533,0,w,1.065,d,oak,M.MAPLE)
 f.box(0,1.078,0,w+.06,.068,d+.063,silver,M.METAL)
 for(let s of sides){
  let p=f.sub(s*w*.238,.018)
  if(s>0) {
   p.box(0,1.21,0,.617,.191,.468,0xe3ddcc,M.GLAZE)
   p.pole(0,0,1.303,.054,.222,iron,M.METAL,.239,12)
   p.pole(0,0,1.354,.02,.297,silver,M.CHROME,.326,13)
   p.box(0,1.238,.241,.33,.094,.031,iron,M.METAL)
   sign(p,0,1.237,.26,.228,.052,'0.00',0xd1eea0,'Menlo',600,1,true)
  }else tablet(p,0,0,1.113,l)
 }
}
function workSurface(f,l,w,d,k){
 f.box(0,.482,0,w,.938,d,silver,M.METAL)
 f.box(0,.967,0,w,.056,d+.051,white,M.TERRAZZO)
 for(let i=-3;i<=3;i++){
  const t=f.sub(i*w*.141,0)
  t.box(0,.501,d*.5,w*.135,.786,.042,0xa29e8d,M.METAL)
  t.box(0,.778,d*.5+.038,.343,.048,.066,iron,M.METAL)
  if(i%2===0){
   t.box(0,1.045,0,.786,.091,.457,tan,M.MAPLE)
   if(l)t.box(0,1.118,-.066,.513,.058,.126,0x6e3024,M.GLAZE)
  }
 }
}
// White glazed backsplash with two narrow rows of green accent tile.
// A suspended frame supports the lettering above the counter.
function kitchen(f,l,w,d,section){
 f.box(0,1.553,0,w,3.096,.071,0xe9e4cd,M.EGGSHELL)
 for(let h of [1.533,1.783])f.box(0,h,.036,w,.029,.013,green,M.GLAZE)
 if(!l)return
 for(let j=0;j<Math.floor(w/.326);j++){
  const x=(j+.5)*.326-w*.5
  f.box(x,1.658,.043,.112,.112,.016,j%2?green:0xb67443,M.GLAZE)
  f.box(x,1.549,.038,.006,3.043,.009,0xbabbaf,M.MATTE)
 }
 for(let i=0;i<13;i++)f.box(0,.121+i*.243,.036,w,.006,.008,0xbabbaf,M.MATTE)
 const a=f.sub(-w*.21,0)
 a.box(0,2.318,.084,2.698,.674,.069,brown,M.MAPLE)
 a.front(0,2.318,.126,2.613,.61,cream,M.EGGSHELL)
 sign(a,0,2.319,.131,2.331,.227,section? 'MEAT & POULTRY':'FRESH SEAFOOD',green,'Georgia',633,2)
 for(let x of [w*.099,w*.344]){
  f.box(x,2.379,.16,w*.231,1.086,.25,silver,M.METAL)
  for(let s of sides){
   f.box(x+s*w*.055,2.341,.296,w*.102,.957,.049,0xcecec5,M.METAL)
   f.box(x+s*.069,2.254,.345,.031,.268,.045,lead,M.METAL)
  }
 }
 f.box(0,2.989,.402,w,.059,.157,0xfff4cb,M.GLOW)
}
function globe(f,l){
 f.pole(0,0,2.935,.37,.033,brass,M.METAL)
 f.pole(0,0,2.883,.097,.126,brass,M.METAL,.093,11)
 f.ball(0,2.744,0,.18,0xfff6df,M.GLOW,.18,.18,l?10:6)
}
export function butcher(plan){
 const put=(...a)=>furnishing(plan,u,...a)
 shell(plan,u,{height:H,paving:M.PENNY,finish:0xe3ae86,ceiling:0xffe6ce,wallColor:0xf1ebdb,wallMat:M.EGGSHELL})
 cover(plan,u,H,9.126,tan)
 install(plan,q,front,null,15.773)
 for(let [x,z,a]of [[4.244,1.211,.137],[9.382,.543,-.32]]){
  const p=q.sub(x,z,a)
  install(plan,p,(f,_,l)=>chalk(f,l),null,.703)
  block(plan,p.sub(0,-.144),.658,.456)
 }
 // The public aisle follows a 45 degree return into the fish case.
 put(11.755,-6.939,P,6.637,1.143,chiller,[1,['Strip','Fred’s Steak','Ribeye','Tri-Tip','Beef Ribs','Chuck','Flank','Lamb']])
 put(10.476,-11.77,.785,2.984,1.143,chiller,[1,['Chicken','Pork','Sausages','Lamb']])
 put(5.415,-13.047,0,7.346,1.143,chiller,[2,['Prawns','Halibut','Salmon','Crab','Bass','Trout','Sole','Tuna']])
 put(5.598,-17.998,0,9.969,.953,workSurface)
 put(15.211,-6.561,P,5.488,.919,workSurface)
 put(5.599,-18.573,0,9.946,.097,kitchen,0)
 put(15.817,-6.999,P,5.882,.106,kitchen,1)
 put(13.278,-12.868,.775,4.604,.119,(f,l,w)=>{
  f.box(0,1.531,0,w,3.068,.101,silver,M.METAL)
  for(let x of [-1.184,1.185]){
   f.box(x,1.28,.083,2.227,2.563,.086,lead,M.METAL)
   f.box(x,1.246,.139,2.056,2.453,.062,0xc8c5b7,M.METAL)
   f.box(x+.749,1.007,.235,.122,.444,.183,iron,M.METAL)
   f.box(x,1.72,.197,.768,.572,.032,lead,M.METAL)
   f.box(x,1.72,.225,.706,.523,.022,0x796956,M.GLASS)
   if(l)f.box(x,.239,.188,2.012,.426,.029,0x807e71,M.CHROME)
  }
 })
 put(10.611,-2.665,0,3.179,.937,scale)
 put(7.415,-2.327,0,1.613,.563,dryGoods,[1,brown,3])
 put(4.362,-6.531,-P,3.799,1.774,scale)
 put(4.578,-3.578,0,2.318,.881,dryGoods,[2,oak,3])
 put(3.077,-6.488,P,3.931,.543,dryGoods,[3,oak,4])
 put(.537,-5.454,-P,7.167,.491,dryGoods,[2,brown,5])
 put(1.044,-10.915,-P,2.459,.926,fridge)
 put(4.241,-8.965,pi,2.451,.477,dryGoods,[3,oak,5])
 put(13.684,-2.328,0,2.253,.517,dryGoods,[1,brown,3])
 install(plan,q.sub(7.128,-7.235),(f,_,l)=>{
  for(let [x,z]of [[-3.177,1.777],[1.328,.696],[.363,-3.291]])brassFan(f.sub(x,z),l)
  // Suspended soffit over the service lane and its opal pendants.
  f.box(6.914,-.235+H,.37,5.336,1.016,8.302,0xf0e2cb,M.EGGSHELL)
  f.box(-1.567,H-.233,-7.421,10.675,1.019,3.801,0xf0e2cb,M.EGGSHELL)
  for(let z of [-2.362,0,2.743])globe(f.sub(5.165,z),l)
  for(let x of [-4.46,-1.731,1.838])globe(f.sub(x,-6.697),l)
  for(let b of [-1.663,1.032])f.pole(6.621,b,2.717,.683,.016,brass,M.METAL)
  f.box(6.618,2.341,-.317,.047,.769,3.319,red,M.MAPLE)
  const a=f.sub(6.584,-.317,P)
  sign(a,0,2.344,.005,3.085,.425,'Fred’s Steak',cream,'Georgia',632,2)
  if(l)for(let j=0;j<15;j++)bottle(f.sub(4.86,-2.819+j*.119,0,1.373),l,1+j%5,j)
 },null,12.097)
 lamps(plan,u,[[1.882,-2.893,1.882,-9.125,4],[5.578,-1.698,5.58,-10.436,5],[9.884,-1.731,9.884,-10.06,5],[11.276,-12.345,14.316,-6.444,3],[3.797,-14.761,10.256,-14.227,4]],H-.031)
 visit(plan,u,[[13.067,-5.128,pi,46,cream],[13.024,-8.24,-2.868,47,white],[7.718,-14.024,1.523,46,white],[9.817,-7.619,.069,31],[8.923,-8.552,.49,25],[2.127,-6.175,.214,32],[4.229,-10.039,-1.13,24],[1.376,-3.039,2.971,26],[9.357,-3.816,1.528,44,cream]])
}
