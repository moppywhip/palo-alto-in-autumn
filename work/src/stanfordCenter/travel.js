// Separate sales rooms at 608 and 609. The luggage store is the
// peach storefront looking west. The blue map and sloping header
// belong to the older travel shop beneath the cross passage.
import {M,pi,tint,rng,sin,cos} from '../palette.js'
import {pic,sign} from '../atlas.js'
import {glazing} from '../display.js'
import {letters} from '../stanfordMall/shopfront.js'
import {desk,rounded} from '../stanfordMall/retail.js'
import {handbag} from '../stanfordMall/merch.js'
import {canvasShade} from './sonoma.js'
import {furnishing,shell,pane,shopDoor,lamps,visit,sides} from './promenade.js'
import {install} from './structures.js'
import {cover} from './via.js'
import {luggage,travel} from './circlePlan.js'

const P=pi/2,peach=0xe2bb9d,ash=0xb08762,stone=0x938476,steel=0x969999,coal=0x221e20
const pearl=0xf2ebdd,bark=0x70503c,iron=0x4f4a45,air=0x588ea0,chalk=0xfff4df,red=0xae2e31
const cloth=[0x40454a,0x244344,0x665142,0x573c4e,0x343033,0x1e313e]
const vivid=[0x8c4478,0x338c99,0xa6322f,0xe25b36,0xcaa157,0xb8b4a7]
const H=4.189,T=7.949
export function routeMap(){
 return pic('Travel boutiques horizon',664,168,(g,w,h)=>{
  const grad=g.createLinearGradient(0,0,6,h)
  grad.addColorStop(0,'#bdd7d6')
  grad.addColorStop(1,'#5691a4')
  g.fillStyle=grad;g.fillRect(0,0,w,h)
  const r=rng(631)
  g.fillStyle='#e8d7ae'
  for(let [x,y,A,B]of [[97,46,61,33],[144,78,24,19],[151,104,34,19],[162,132,16,25],[320,87,37,36],
    [301,64,29,25],[358,48,72,18],[435,45,93,32],[406,75,19,25],[467,84,14,21],[510,128,34,16],[579,149,12,4],[204,11,25,18]]){
   g.beginPath()
   for(let i=0;i<59;i++){
    const a=i*2*pi/59,s=r.b(.782,1.177)
    g.lineTo(x+A*s*cos(a),y+B*s*sin(a))
   }
   g.fill()
  }
  g.strokeStyle='#f9ece590';g.lineWidth=1.15
  for(let i=0;i<19;i++){
   g.beginPath();g.moveTo(i*36,0);g.lineTo(i*36,h);g.stroke()
   if(i<7){g.beginPath();g.moveTo(0,i*28);g.lineTo(w,i*28);g.stroke()}
  }
  g.strokeStyle='#fff7d6';g.lineWidth=1.4;g.setLineDash([4,4])
  for(let x of [164,329,518]){
   g.beginPath();g.moveTo(57,72);g.quadraticCurveTo(89+x*.277,-11,x,134-x*.048);g.stroke()
  }
 })
}
function blade(f,x,y,l,band=false){
 const q=f.sub(x,.038)
 q.box(0,y+.364,.584,.039,.043,1.178,iron,M.METAL)
 for(let d of [.358,.964])q.pole(0,d,y+.261,.102,.014,steel,M.METAL)
 for(let s of sides){
  const p=q.sub(s*.018,.665,-s*P)
  p.box(0,y,0,.886,.52,.042,pearl,M.METAL)
  if(!l)continue
  if(band){
   for(let [i,c]of [red,0x265497,0xd49e3b].entries())p.box(0,y+(i-1)*.171,.022,.873,.171,.01,c,M.MATTE)
   for(let [i,t]of ['GOING','IN','STYLE'].entries())sign(p,0,y+(1-i)*.166,.034,i===1?.253:.641,.143,t,i?pearl:coal,'Serif',624,2)
  }else{
   sign(p,0,y+.033,.025,.777,.138,'Going In Style',red,'Serif',512,0)
   sign(p,0,y-.119,.026,.63,.077,'LUGGAGE & GIFTS',iron,'Sans',451,1)
  }
 }
}
function luggageStreet(f,_,l){
 const {w,entry,width}=luggage,left=entry-width*.5,right=entry+width*.5
 pane(f,0,w,T,peach,.025,3.118,.243,M.STUCCO)
 for(let [a,b]of [[0,.628],[left-.374,left],[right,right+.353],[w-.496,w]])pane(f,a,b,3.16,peach,.025)
 for(let [a,b,n]of [[.629,left-.375,5],[right+.351,w-.492,1]]){
  f.box((a+b)*.5,.197,.019,b-a,.394,.439,stone,M.CUT_STONE)
  glazing(f,(a+b)/2,b-a,.387,3.123,n,coal,l,-.088,2.593,.109,.222)
  for(let i=0;i<n;i++){
   let x=a+(b-a)*(i+.5)/n
   f.box(x,.374,.179,(b-a)/n-.008,.042,.171,0xac9883,M.TRAVERTINE)
  }
 }
 shopDoor(f,luggage,l,3.15,coal,-.104,steel,2.555)
 for(let i=0;i<3;i++)canvasShade(f,l,2.462+3.995*i,3.978,3.325,1.513,1.649,0xe2d8c6,iron,.067)
 blade(f,left-.239,2.684,l)
 if(l){
  let e=f.sub(right+.161,.224,-P)
  e.box(0,2.635,.016,.365,.266,.087,coal,M.METAL)
  sign(e,0,2.631,.069,.259,.124,'608',pearl,'Sans',643,1)
  letters(f,5.471,5.391,.064,5.176,.513,'Going In Style',0x752e2d,'Serif',547,0,false)
 }
 f.box(w*.5,T,-.076,w,.059,.302,stone,M.METAL)
}
function travelWindow(f,_,l){
 const {w,entry,width}=travel
 const a=.324,b=w-.321,left=entry-width*.5,right=entry+width*.5
 pane(f,0,a,H,pearl,.019)
 pane(f,b,w,H,pearl,.019)
 pane(f,a,b,H,pearl,.019,3.26)
 for(let [i,j]of [[a,left],[right,b]]){
  glazing(f,(i+j)*.5,j-i,.306,2.539,i===a?3:1,steel,l,-.194,0,.025,.216)
  f.box((i+j)*.5,.161,-.069,j-i,.322,.29,0xb29378,M.AGGREGATE)
 }
 if(l){
  f.front(w/2,2.939,-.101,b-a,.874,pearl,M.POSTER,routeMap())
  const n=14
  for(let j=0;j<n;j++)f.box(a+(b-a)*(j+.5)/n,2.924,-.066,.013,.813,.042,chalk,M.METAL)
  letters(f,2.168,.173,.109,2.748,.154,'GOING IN STYLE',pearl,'Serif',512,5)
 }
 // The glazing stops at a segmental head, below the high passage.
 for(let j=0;j<16;j++){
  const p=k=>[a+(b-a)*k/16,3.42-.41*((8-k)/8)**2,.018]
  let X=p(j),Y=p(j+1)
  f.b.quad(f.p(...X),f.p(...Y),f.p(Y[0],3.609,.018),f.p(X[0],3.609,.018),pearl,M.STUCCO)
  f.pipe(X,Y,.038,ash,M.METAL,.038,6)
 }
 shopDoor(f,travel,l,2.558,iron,-.174,steel,2.364)
 blade(f,a-.134,2.824,l,true)
}
function roller(f,l,c,k,hard,opened){
 const h=k*.624,w=k*.427,d=k*.271
 for(let s of sides)for(let t of sides){
  let X=s*w*.377,Z=t*d*.316
  f.pipe([X-.021,.044,Z],[X+.018,.044,Z],.044,coal,M.MATTE,.044,6)
 }
 rounded(f,.077,h,w,d,.062,c,hard?M.GLAZE:M.FABRIC,5)
 if(!l)return
 const y=h+.088
 f.box(0,y,-.023,.192,.039,.059,coal,M.MATTE)
 if(hard){
  if(l>1)for(let j=-3;j<=3;j++)f.box(j*w*.101,.071+h/2,d*.499,.016,h*.788,.023,tint(c,1.286),M.GLAZE)
 }else{
  for(let i of [.255,.749]){
   f.box(0,.09+h*i,d*.522,w*.73,h*.388,.05,tint(c,1.193),M.FABRIC)
   if(l>1)f.box(0,.079+h*(i+.192),d*.556,w*.667,.012,.077,coal,M.METAL)
  }
 }
 f.box(0,y-.134,d*.5+.029,.087,.032,.012,steel,M.METAL)
 if(opened){
  for(let s of sides)f.box(.091*s,y+.194,-d*.208,.017,.381,.021,steel,M.METAL)
  f.box(0,y+.388,-d*.208,.215,.031,.047,coal,M.MATTE)
 }
}
function trunk(p,l,w,d,[c,lit=false]){
 p.box(0,.104,0,w,.211,d,lit?ash:stone,M.CUT_STONE)
 for(let i=0;i<c.length;i++){
  const q=p.sub(w*((i+.5)/c.length-.5),0,.21*sin(i*3.814),.216)
  roller(q,l,c[i],i%2?1.177:.973,i%3===0,!(i%2))
 }
}
function gallery(p,l,w,d,[tones,goods=0]){
 const n=Math.floor(w/(goods?.432:.592)),rows=goods?4:3,dy=2.555/rows
 p.box(0,1.281,-d*.43,w,2.558,.068,ash,M.MAPLE)
 for(let s of sides)p.box(w*.5*s,1.319,0,.039,2.617,d,bark,M.MAPLE)
 for(let j=0;j<rows;j++){
  const y=.108+j*dy
  p.box(0,y-.035,0,w,.072,d,pearl,M.MAPLE)
  for(let i=0;i<n;i++){
   let q=p.sub(((i+.5)/n-.5)*w,.017,0,y)
   let c=tones[(j+i*5)%tones.length]
   if(goods===1)handbag(q,c,l,1.094,2)
   else if(goods===2){
    for(let m=0;m<(l?3:1);m++){
     let b=q.sub((m-1)*.116,.078)
     b.box(0,.154,0,.106,.307,.181,c,M.MATTE)
     if(l)b.box(0,.219,.097,.086,.057,.026,pearl,M.MATTE)
    }
   }else roller(q,l,c,1.071,i%2,false)
  }
  p.box(0,y+.804*dy,.095,w,.022,.056,0xffdaa3,M.GLOW)
 }
}
function packing(f,l,w,d,i){
 f.box(0,.49,0,w,.981,d,ash,M.MAPLE)
 f.box(0,.981,0,w+.011,.064,d+.017,bark,M.MAPLE)
 if(!l)return
 for(let a=0;a<3;a++){
  for(let j=0;j<5;j++){
   const p=f.sub((j-2)*.212,(a-1)*.176,0,1.018)
   p.box(0,.062,0,.162,.114,.128,i?air:vivid[(a+j)%6],M.MATTE)
   if(l>1){
    p.box(0,.132,0,.151,.031,.117,pearl,M.GLAZE)
    for(let s of sides)p.box(.031*s,.166,0,.014,.037,.012,steel,M.METAL)
   }
  }
 }
}
function sales(p,l,w,d){
 desk(p,l,w,d,ash,M.MAPLE,bark,'Going In Style',pearl)
 if(l)p.front(0,1.926,-1.431,w,.79,0xe4dbcd,M.POSTER,routeMap())
}
export function travelStores(plan){
 const a=luggage,b=travel
 for(let u of [a,b]){
  cover(plan,u,H,T,peach)
  shell(plan,u,{height:H,paving:u===a?M.STRIP_OAK:M.AGGREGATE,finish:u===a?0xab8b66:0x978a7b,skip:u===a?[1]:[]})
  install(plan,u.q,u===a?luggageStreet:travelWindow,null,u.w+.811)
 }
 // Glazed returns facing into the covered walk.
 for(let [x,z,A,w,d,fn,k]of [
  [2.482,-.872,0,3.419,.846,trunk,[[vivid[1],vivid[3],vivid[0],vivid[4],vivid[2]]]],
  [7.454,-.793,0,4.433,.746,trunk,[cloth]],[13.776,-.709,0,1.37,.735,trunk,[[0xcfb082,air]]],
  [1.746,-4.381,-P,4.152,.641,gallery,[cloth]],[.669,-8.051,-P,2.746,.631,gallery,[vivid,1]],
  [2.216,-12.174,-P,4.744,.676,gallery,[cloth,1]],[6.836,-14.644,0,6.628,.649,gallery,[vivid]],
  [12.516,-13.37,0,3.798,.765,sales],[14.184,-10.353,P,4.159,.794,trunk,[vivid,true]],
  [14.151,-4.477,P,4.118,.819,trunk,[cloth,true]],
  [4.528,-10.493,P,3.43,.873,trunk,[cloth,true]],[4.121,-5.875,P,2.98,.961,trunk,[vivid.slice(1)]],
  [8.232,-6.213,.144,3.599,.981,trunk,[cloth,true]],[8.116,-10.757,0,3.934,1.088,trunk,[vivid,true]],
  [11.731,-9.607,0,1.312,.754,packing,0]
 ])furnishing(plan,a,x,z,A,w,d,fn,k)
 for(let j=0;j<4;j++){
  furnishing(plan,b,.613,-2.181-j*2.779,-P,2.517,.622,gallery,[j%2?cloth:vivid,j%2+1])
  furnishing(plan,b,6.492,-2.376-j*2.788,P,2.468,.609,gallery,[j%2?vivid:cloth,j===2?1:2])
 }
 furnishing(plan,b,2.529,-.748,0,2.764,.729,trunk,[[0xc04b68,0x226290,0x953533,0xc0a277]])
 furnishing(plan,b,3,-3.317,.026,1.277,.778,packing,1)
 furnishing(plan,b,3.282,-5.466,.029,1.583,.762,packing,0)
 furnishing(plan,b,3.523,-8.232,P,2.1,.814,trunk,[[0x265780,0xdabeb1,0xba6a31]])
 furnishing(plan,b,3.728,-11.631,0,3.781,.823,sales)
 lamps(plan,a,Array.from({length:4},(_,i)=>[2.542,-2.269-i*3.341,13.031,-2.269-i*3.341,7]),H)
 lamps(plan,b,[1.794,3.629,5.474].map(x=>[x,-1.656,x,-11.945,6]),H)
 visit(plan,a,[[11.611,-14.281,1.682,26],[10.906,-12.467,-1.182,37],[8.657,-5.275,-1.629,34],[5.461,-10.61,3.014,25],[2.253,-7.317,3.143,31]])
 visit(plan,b,[[2.691,-12.747,1.392,39],[1.683,-6.829,-3.083,22],[3.164,-10.666,-1.687,27],[4.935,-5.758,.413,36]])
}
