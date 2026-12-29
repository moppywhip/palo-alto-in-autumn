import {M,pi,cos,sin,rng} from '../palette.js'
import {sign} from '../atlas.js'
import {glazing,tablet} from '../display.js'
import {leafPot} from '../stanfordMall/salon.js'
import {letters,glow} from '../stanfordMall/shopfront.js'
import {shaker} from '../barWork.js'
import {wanpo as u} from './gPlan.js'
import {halfRoof} from './melt.js'
import {pane,shell,lamps,shopDoor,visit,sides,paper} from './promenade.js'
import {cover} from './via.js'
import {install} from './structures.js'
import {tableBlock} from './dining.js'

const q=u.q,H=3.789,P=pi/2
const plaster=0xc6bbab,granite=0xd9cdbc,oak=0xc2905f,tea=0x633a27,cake=0xe2af63
const milk=0xfaf3e4,brown=0x3a2519,pearl=0x291e1c,chrome=0xa9adaa,logo=0x9f7044

// Transparent sides, the dark pearls near the bottom and paper seals.
function cup(f,l,kind,straw=false){
 const c=[0xd0a16b,0xf8bd4c,0xd0aeb2,0xc88354,0xa05227][kind]
 f.pole(0,0,0,.026,.036,kind===1?cake:brown,M.GLAZE,.039,10)
 f.pole(0,0,.025,.128,.039,c,M.GLAZE,.05,12)
 if(l===2)for(let j=0;j<22;j++){
  const a=j*2.38,r=.037+.0019*sin(a)
  f.ball(cos(a)*r,.012+(j%4)*.01,sin(a)*r,.0058,kind===1?milk:pearl,M.GLAZE,.006,.006,5)
 }
 f.pole(0,0,.153,.008,.053,kind===1?milk:0xcc6c57,M.FABRIC,.053,11)
 if(straw)f.pipe([.012,.137,.007],[.027,.233,.009],.006,milk,M.MATTE,.007,6)
 if(l===2)sign(f,0,.092,.048,.065,.032,'WANPO',brown,'Avenir Next',640,1)
}
function face(p,_,l){
 halfRoof(p,l,u.w)
 pane(p,0,u.w,8.336,plaster,-.004,3.116,.264,M.STUCCO)
 for(let [a,b]of [[0,.324],[5.631,u.w]])pane(p,a,b,3.167,paper)
 p.box(u.w*.5,7.716,.023,u.w,.158,.328,0xe1d8c6,M.STUCCO)
 p.box(u.w*.5,3.163,1.241,u.w,.088,2.58,0x9bacb4,M.GLASS)
 p.box(u.w*.5,3.201,2.509,u.w,.154,.139,brown,M.METAL)
 for(let i=0;i<=6;i++){
  const x=.061+i*.98
  p.box(x,3.141,1.205,.072,.144,2.611,pearl,M.METAL)
  if(i%3===0)p.pipe([x,3.182,2.37],[x,4.85,.067],.014,brown,M.METAL,.012,5)
 }
 pane(p,.318,5.637,3.116,milk,-.007,2.535,.239,M.STUCCO)
 pane(p,.317,2.381,.578,milk,-.003,0,.257,M.STUCCO)
 pane(p,4.114,5.641,.578,milk,-.003,0,.257,M.STUCCO)
 glazing(p,1.372,2.057,.604,2.542,1,milk,l,-.144,0,.09,.375)
 glazing(p,4.873,1.504,.604,2.542,1,milk,l,-.144,0,.09,.393)
 shopDoor(p,u,l,2.581,milk,-.084,chrome,2.316)
 letters(p,2.935,2.857,.034,3.376,.226,'WANPO TEA SHOP',logo,'Georgia',593,4,false,.034)
 sign(p,u.entry,2.417,.029,.397,.101,'721',brown,'Avenir Next',630,3)
 if(l){
  for(let x of [1.035,1.599])leafPot(p.sub(x,-.348,0,.512),l,.302,0x8c776c,true)
  for(let i=0;i<26;i++)p.box(.323+i*.205,.105,.006,.106,.171,.024,plaster,M.GLASS)
 }
}
function menu(f,_,l){
 f.box(0,H/2,0,2.038,H,.291,oak,M.MAPLE)
 f.box(0,1.668,.163,1.717,1.082,.081,pearl,M.METAL)
 f.box(0,1.672,.208,1.657,1.018,.044,0xe4e9f7,M.GLOW)
 if(l){
  const lists=[['MILK TEA','Brown sugar','Oolong','Black milk tea','Golden pearls'],['FRUIT TEA','Lemon aiyu','Grapefruit','Winter melon','Orange'],['LATTE','Taro milk','Fresh milk','Purple rice','Coconut']]
  for(let i=0;i<3;i++){
   const x=(i-1)*.53
   for(let [j,t] of lists[i].entries()){
    sign(f,x,2.021-j*.136,.236,.379,j?.03:.063,t,j?pearl:tea,'Sans',j?525:736,2)
    if(j)f.box(x,1.968-j*.136,.233,.398,.006,.004,0xbab7a4,M.METAL)
   }
  }
 }
}
function seal(f,_,l){
 f.box(0,.441,0,4.293,.846,.823,0xe3dbcc,M.LIMESTONE)
 f.box(0,.926,0,4.347,.125,.906,granite,M.TERRAZZO)
 f.box(0,.079,.402,4.231,.086,.049,0x8c7449,M.METAL)
 for(let x of [-1.962,-.586,.817,1.946])f.box(x,.478,.413,.012,.763,.008,chrome,M.METAL)
 f.box(1.415,1.073,-.117,.524,.192,.409,brown,M.METAL)
 f.box(1.415,1.355,-.29,.502,.538,.074,0x856052,M.METAL)
 for(let s of sides)f.box(1.415+s*.213,1.397,.003,.029,.487,.043,chrome,M.CHROME)
 f.box(1.415,1.631,-.07,.542,.197,.537,pearl,M.METAL)
 f.pipe([1.133,1.797,-.189],[1.694,1.797,-.189],.146,whiteSeal,M.FABRIC,.146,14)
 cup(f.sub(1.415,.013,0,1.181),l,3)
 f.box(1.415,1.641,.205,.399,.083,.014,0x534042,M.GLAZE)
 if(l)for(let j=0;j<4;j++)f.disk(1.322+j*.062,1.642,.218,.017,.021,j%2?glow:0x81b07c,M.GLOW)
 tablet(f,-1.558,.11,.998,l)
 sign(f,-1.516,.73,.417,.721,.1,'ORDER',logo,'Avenir Next',723,3)
 sign(f,.416,.73,.417,.729,.1,'PICK UP',logo,'Avenir Next',723,3)
 for(let i=0;i<4;i++)cup(f.sub(-.043+.223*i,.229,i*.116,.992),l,i,i===2)
 if(l)for(let k=0;k<2;k++){
  const p=f.sub(-.909+k*.271,.076,0,.99)
  p.pole(0,0,0,.154,.076,0x9e9a88,M.METAL,.075,10)
  const r=rng(14+k)
  for(let i=0;i<12;i++){
   const a=i*2.4,d=.04*sin(a),w=.04*cos(a)
   p.pipe([w,.084,d],[w*1.224,r.b(.201,.286),d*1.323],.008,milk,M.MATTE,.008,5)
  }
 }
}
const whiteSeal=0xe6dcc8
function steep(f,_,l){
 f.box(0,.473,0,4.659,.943,.869,chrome,M.METAL)
 f.box(0,.973,0,4.758,.053,.983,0xb9bcaf,M.CHROME)
 for(let i=0;i<5;i++){
  const x=(i-2)*.777
  f.pole(x,.057,1.008,.271,.205,0xabada4,M.CHROME,.222,14)
  f.pole(x,.057,1.267,.282,.223,i%2?tea:0x905934,M.GLAZE,.221,15)
  f.pole(x,.057,1.546,.068,.237,pearlescent,M.METAL,.245,12)
  f.box(x,1.221,.326,.069,.082,.137,pearl,M.METAL)
  f.box(x,1.39,.276,.203,.078,.021,paper,M.MATTE)
  if(l)sign(f,x,1.389,.289,.177,.043,['EARL GREY','OOLONG','BLACK','GREEN','JASMINE'][i],brown,'Sans',533,1)
  f.box(x,.501,.439,.716,.732,.027,0xe2daca,M.METAL)
  f.box(x,.787,.474,.366,.027,.056,0x76716b,M.CHROME)
 }
 for(let j=0;j<3;j++){
  f.box(0,1.796+j*.401,-.199,4.687,.041,.488,oak,M.MAPLE)
  for(let i=0;i<14;i++){
   const t=f.sub(.302*(i-6.5),-.094,0,1.821+j*.401)
   t.pole(0,0,0,.244,.091,[0xa77850,0xe3cb9d,0x897761,0xb89664][(j+i)%4],M.METAL,.091,9)
   t.pole(0,0,.242,.026,.094,0x8b6c4a,M.METAL,.094,9)
   if(l)t.box(0,.121,.09,.079,.093,.006,milk,M.MATTE)
  }
 }
}
const pearlescent=0x878679
export function teaShop(plan){
 shell(plan,u,{height:H,paving:M.TERRAZZO,wallColor:milk,ceiling:paper,finish:0xdbd1bd})
 cover(plan,u,H,8.77,plaster)
 install(plan,q,face,null,6.488)
 for(let [x,z,a,w,d,draw]of [[5.218,-2.256,P,2.073,.393,menu],[2.425,-5.406,0,4.376,.9,seal],[2.855,-8.489,0,4.757,1.064,steep]]){
  const t=q.sub(x,z,a)
  tableBlock(plan,u,t,w,d)
  install(plan,t,draw,null,w/2+.651)
 }
 lamps(plan,u,[[1.212,-1.002,1.212,-7.815,4],[4.573,-1.303,4.573,-7.821,4],[2.815,-.883,2.816,-6.913,4]],H-.051)
 plan.stand(q.sub(2.743,-6.28,P),shaker,brown,true)
 visit(plan,u,[[1.221,-6.399,P,44,0x2b2927],[1.351,-4.104,-1.337,25,0xc2a779],[4.187,-2.036,-.268,33,0x427564]])
}
