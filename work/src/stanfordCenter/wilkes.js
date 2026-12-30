import {M,pi,sin,cos} from '../palette.js'
import {sign} from '../atlas.js'
import {form,handbag,shoe,folded} from '../stanfordMall/merch.js'
import {rack,display} from '../stanfordMall/retail.js'
import {espresso,takeout} from '../stanfordMall/counter.js'
import {furnishing,visit,lamps,sides,rug,cabinet} from './promenade.js'
import {wilkes as u,high} from './wilkesPlan.js'
import {vitrine} from './wilkesHall.js'
import {bouquet} from './homeDecor.js'
import {install} from './structures.js'

const P=pi/2
const cream=0xeadfce,almond=0xd6bd9a,cocoa=0x794932,chestnut=0x633521,brass=0xb79f7d
const bronze=0x927756,latte=0xb19378,ivory=0xf0e9db,carbon=0x262526,milk=0xffebbe
const clothes=[
 [0xc4b098,0xe3d5c5,0xf7f0e2,0xbfae9a,0x493d33,0x4c4f4b],
 [0x283043,0x494348,0x303439,0x181d25,0x34302e,0x635d5a,0x6d2e38],
 [0x32343b,0x5a534d,0xe5dbcb,0xd2c0a7,0xab9887,0x937454,0x643a32],
 [0x382929,0x90282b,0xeac99e,0xebdfd3,0xfaf3e5,0xe9cbce],
 [0x748776,0xe2ddd4,0xb58161,0xf9f0df,0xe2c089,0x944318],
 [0x1d2024,0x494337,0x957c67,0x4d5c65,0x1f3029,0x322f30],
]
const shoes=[cocoa,carbon,0x403e38,chestnut,0xc38954,0x993e31,0xd3b283]
function outfit(p,l,w,d,k){
 const cloth=clothes[k]
 p.box(0,.156,0,w,.282,d,almond,M.MAPLE)
 p.box(0,.337,0,w+.024,.084,d+.022,ivory,M.LIMESTONE)
 const n=Math.floor(w/.933)
 for(let j=0;j<n;j++){
  const f=p.sub(w*((j+.5)/n-.5),j%2?.053:-.073,.298*sin(2*j+3*k),.38)
  form(f,l,cloth[(j*2+1)%cloth.length],k===3||k===4,1+.067*cos(3*j))
  if(!l)continue
  if(j%2)handbag(f.sub(.331,.172,.242),cocoa,l,.961,j%3)
  else shoe(f.sub(-.171,.246,.46),shoes[k],l,1.127,k>2)
 }
}
function stand(p,l,w,d,k){
 rack(p,w-.052,l,clothes[k],k===3||k===4?2:0,bronze,1.696)
}
function island(p,l,w,d,k){
 display(p,w,d,.793,k===1?cocoa:brass,l,clothes[k],1,k===2)
}
function counter(p,l,w,d,bar){
 p.box(0,.11,0,w-.146,.219,d-.136,bronze,M.METAL)
 p.box(0,.538,0,w-.037,.882,d-.041,almond,M.MAPLE)
 p.box(0,1.021,0,w,.083,d,ivory,M.TRAVERTINE)
 p.box(0,.953,d*.5-.017,w-.069,.021,.024,milk,M.GLOW)
 if(l)for(let j=0;j<7;j++)p.box((j-3)*(w-.031)/7,.526,d*.5-.018,.011,.784,.011,latte,M.MAPLE)
 const f=p.sub(0,0,0,1.067)
 bouquet(f.sub(w*.363,-.014),l,.629,1)
 if(bar){
  espresso(f.sub(-w*.258,.043,pi),l,1.021,bronze)
  for(let i=0;i<3;i++)takeout(f.sub(i*.187,.054),l,ivory,cocoa,.932,false)
 }else{
  f.box(-.641,.156,0,.043,.314,.045,bronze,M.METAL)
  f.box(-.641,.318,0,.462,.274,.045,carbon,M.METAL)
  f.box(-.641,.321,.023,.41,.237,.012,0x353934,M.GLASS)
  for(let j=0;j<4;j++)folded(f.sub(.138,.076,0,j*.086),0,0,clothes[2][j],l,.384,.086,.423)
 }
}
function surround(f,l,w,d,[brand,k,face]){
 const cut=k===3||k===4,kiton=brand==='Kiton'
 const pl=clothes[k],base=k===1?cocoa:brand.startsWith('Chl')?0x53604c:latte
 f.box(0,2.133,-d*.5+.058,w,4.266,.117,cream,M.MATTE)
 for(let s of sides){
  f.box(s*(w/2-.077),1.912,0,.154,3.846,d,base,M.MAPLE)
  f.box(s*(w/2-.146),1.923,d*.5-.021,.038,3.829,.063,brass,M.METAL)
 }
 f.box(0,3.688,0,w,.931,d,ivory,M.MATTE)
 f.box(0,.102,0,w,.196,d-.028,base,M.MAPLE)
 f.box(0,3.128,0,w,.076,d-.089,brass,M.METAL)
 f.box(0,3.071,.191,w-.39,.055,.065,milk,M.GLOW)
 const label=kiton?1.354:brand.startsWith('Brunello')?3.896:1.693
 sign(f,0,3.499,d/2+.012,label,kiton?.314:.282,brand,kiton?0x602524:carbon,face,584,brand==='ZEGNA'?11:3)
 if(kiton)f.disk(.032,3.633,d/2+.023,.035,.034,0xa2201d,M.MATTE,10)
 for(let s of sides){
  const a=w*.29,t=f.sub(s*a,.074)
  rack(t,w*.264,l,pl,s<0&&cut?2:0,brass,2.062,true)
  t.box(0,2.254,0,w*.283,.057,.592,latte,M.MAPLE)
  t.box(0,2.219,.216,w*.28,.023,.044,milk,M.GLOW)
  if(l){
   if(cut)handbag(t.sub(.289,-.013,.331,2.292),shoes[k],l,1.119,1)
   else for(let i of sides)shoe(t.sub(i*.223,0,.968,2.286),chestnut,l,1.107,false)
  }
 }
 const b=w*.227
 f.box(0,1.565,-.096,b,2.912,.392,k===1?0x987254:0xb9a286,M.MAPLE)
 for(let s of sides)f.box((b/2-.023)*s,1.613,.128,.034,2.873,.037,milk,M.GLOW)
 for(let i=0;i<4;i++){
  let q=f.sub(0,.254,0,.62+i*.603)
  q.box(0,0,0,b,.053,.339,brass,M.METAL)
  if(l){
   if(cut||i===3)handbag(q.sub(0,-.006,0,.029),shoes[(i+k)%7],l,1.098,i%3)
   else for(let j=0;j<2;j++)folded(q.sub(0,0,0,.032+.088*j),0,0,pl[(i+j)%pl.length],l)
  }
 }
}
function cove(f,v,l){
 const [w,d,k,kiton]=v
 rug(f,w-.644,d-.66,0xe4d9c6,k===3?0x615442:k===4?0x455b48:0xb3a595,1)
 if(kiton)return
 for(let j=0;j<4;j++){
  const X=j%2?d:w,Z=j%2?w:d
  const p=f.sub(0,0,j*P,high)
  p.box(0,-.149,(Z-.557)*.5,X-.126,.292,.529,cream,M.MATTE)
  p.box(0,-.154,Z*.5-.541,X-.627,.069,.018,milk,M.GLOW)
  p.box(0,-.294,Z*.5-.291,X-.161,.026,.091,latte,M.MAPLE)
 }
}
function salon(plan,x,z,brand,k,face,w=8.047){
 const put=(...a)=>furnishing(plan,u,...a),s=z<-17?1:-1,a=s===1?0:pi
 put(x,z,a,w,.955,surround,[brand,k,face])
 const v=z+s*3.949
 install(plan,u.q.sub(x,v,a),cove,[w,7.729,k,brand==='Kiton'],6.211)
 if(brand!=='Kiton')for(let t of sides)put(x+t*w*.429,v-.719*s,a+P,2.568,.66,stand,(k+(t===1?0:1))%6)
 if(brand==='Kiton'){
  put(x+1.432,-2.973,a,1.159,.913,outfit,3)
  put(x-1.687,-2.976,a,1.129,.927,outfit,1)
  return
 }
 put(x+s*1.273,v+.073*s,a,2.192,.94,island,k)
 put(x-s*1.277,v-.131*s,a,1.093,1.023,outfit,k)
}
export function wilkesWings(plan){
 const put=(...a)=>furnishing(plan,u,...a)
 const fronts=[
  [34.456,-1.02,'Kiton',2,'Bodoni 72',9.013],
  [10.757,-1.143,'Chloé',4,'Didot',8.226],
  [9.803,-30.867,'Brunello Cucinelli',0,'Baskerville',7.307],
  [43.896,-1.107,'Brioni',1,'Snell Roundhand',7.454],
  [56.213,-1.148,'ZEGNA',5,'Bodoni 72',7.629]
 ]
 for(let a of fronts)salon(plan,...a)
 // Corner displays face out onto the two trellises and Camino, leaving
 // both the west-to-east and north-to-south aisles open to the court.
 for(let [x,z,a,w,k]of [
  [3.413,-1.197,0,3.147,3],[1.17,-4.036,P,2.519,4],
  [1.195,-27.991,P,3.126,3],[3.823,-30.698,pi,3.277,0],
  [16.777,-30.711,pi,2.783,2],[21.223,-30.709,pi,2.664,4],
  [25.002,-30.715,pi,2.661,3],[23.021,-1.249,0,4.212,1],
  [49.617,-1.169,0,2.003,0],[51.335,-30.749,pi,2.62,4],
  [64.891,-1.179,0,4.573,2],[67.591,-3.839,-P,2.676,1],
  [67.595,-28.387,-P,2.367,3],[65.456,-30.779,pi,3.507,4],
 ])put(x,z,a,w,.992,outfit,k)
 for(const [x,z,a,w,k,style]of [
  [.827,-9.048,-P,4.449,4,'bags'],[.827,-23.134,-P,4.631,3,'shoes'],
  [27.309,-.969,pi,2.781,1,'folded'],[17.904,-.971,pi,4.272,3,'bags'],
  [27.668,-30.864,0,2.339,1,'jewel'],[41.447,-30.894,0,2.592,1,'shoes'],
  [67.94,-7.732,P,5.024,1,'shoes'],[67.926,-24.273,P,3.638,2,'folded'],
  [59.438,-23.261,pi,1.428,3,'bags'],[54.659,-23.279,pi,1.388,0,'shoes']
 ])put(x,z,a,w,.641,cabinet,[k===1?latte:cream,brass,style==='shoes'?shoes:clothes[k],style,3,2.922,almond])
 for(let [x,z,a,w,k]of [
  [4.094,-9.02,P,3.632,4],[3.823,-22.436,P,3.019,3],
  [15.504,-26.177,P,3.286,0],[21.046,-25.121,0,3.624,4],
  [26.356,-26.09,P,3.228,2],[10.146,-21.584,.083,3.423,3],
  [18.314,-20.34,P,3.467,3],[24.693,-19.833,0,3.68,4],
  [7.876,-10.691,0,3.614,3],[17.593,-5.763,P,3.771,0],
  [25.461,-6.117,P,3.532,1],[17.236,-10.698,pi,3.133,4],
  [27.133,-11.661,P,3.52,0],[51.201,-25.796,P,2.778,0],
  [43.192,-19.533,0,2.91,1],[48.663,-21.787,P,2.933,0],
  [63.387,-24.32,P,3.843,5],[62.116,-7.481,P,3.441,2],
  [49.764,-7.148,P,3.523,1],[45.903,-12.476,0,2.253,1],
  [54.031,-10.248,0,2.797,5],[57.564,-18.851,P,2.369,1]
 ])put(x,z,a,w,.661,stand,k)
 for(let [x,z,a,w,k]of [
  [4.417,-12.839,0,2.129,3],[12.514,-11.164,P,2.228,4],
  [21.611,-6.358,.096,2.177,0],[21.892,-12.254,0,3.279,4],
  [14.243,-18.933,0,2.683,1],[22.134,-22.047,0,2.583,2],
  [6.992,-19.733,pi,1.782,3],[18.761,-27.091,P,2.237,2],
  [42.931,-10.231,0,2.787,0],[51.742,-11.939,0,2.027,1],
  [57.397,-12.964,P,2.134,5],[57.101,-20.994,0,2.477,4],
  [45.28,-22.981,0,2.493,2],[64.983,-8.867,P,2.172,2],
  [64.063,-27.96,0,2.818,1],[60.353,-18.291,P,1.699,0],
 ])put(x,z,a,w,.965,island,k)
 for(let [x,z,a,w,k]of [[26.964,-22.511,P,1.718,0],[27.169,-24.497,P,1.183,1],[26.959,-20.532,P,1.721,2]])
  put(x,z,a,w,.691,vitrine,k)
 put(47.806,-26.122,0,4.231,.919,counter,true)
 put(46.788,-30.822,0,4.639,.661,cabinet,[latte,brass,clothes[0],'perfume',3,2.779,cream])
 put(51.911,-18.378,0,4.892,.884,counter,false)
 put(11.517,-18.561,0,2.358,.883,counter,false)
 const rows=[]
 for(let x of [2.713,6.862,11.562,15.968,20.104,24.313,28.164,40.562,44.684,48.898,52.728,56.528,60.577,65.641]){
  rows.push([x,-2.714,x,-29.426,9])
 }
 lamps(plan,u,rows,high-.009,.081,bronze)
 visit(plan,u,[
  [47.328,-27.147,1.391,44,ivory],[49.268,-25.174,-1.713,31,0x684243],
  [51.142,-19.219,1.529,28,0x29262b],[53.327,-17.432,-1.961,22,0x513024],
  [11.366,-19.613,1.609,26,0x38353b],[10.786,-17.626,-.859,33,0x986959],
  [34.595,-9.552,-1.621,38,0x302d33],[34.377,-21.375,.488,35,0x5f4334],
  [31.121,-18.707,-.834,21,0x794832],[33.271,-26.459,1.22,29,0xb29674],
  [27.984,-21.976,2.653,23,0xd3bd9f],[4.263,-20.141,1.648,31,0x403e45],
  [19.664,-6.503,.104,22,0x671f26],[34.891,-3.347,2.74,24,0x543337],
  [44.731,-9.392,-2.269,33,0x333c4e],[66.481,-7.905,.12,38,0x394154]
 ])
}
