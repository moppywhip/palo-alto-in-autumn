// The Pink and Victoria's Secret doors share one room. The middle
// cross-aisle and the two parallel store paths follow the public drawing
// in the 2015 architectural submission.
import {M,pi,rng,tint,TAU,sin,cos} from '../palette.js'
import {local,point} from './axis.js'
import {pic,sign,textFit} from '../atlas.js'
import {ribbon,lightbox} from './ccShell.js'
import {wall,rail,brass,glow,letters,black,chrome,milk,span,openPair} from './shopfront.js'
import {sconce} from './fabric.js'
import {box,fill,worker,partitions,lamp,stand,rackway,display,rack,desk,globe,runway,rounded,casework} from './retail.js'
import {wardrobe,mirror,spots,boxRug,fitting} from './fittings.js'
import {casement,address,roomShell} from './lease.js'
import {bottle,stack,handbag} from './merch.js'
import {portrait,ring,leafPot} from './salon.js'
import {victoria as u,H} from './ccPlan.js'
const {entry:E,d,w}=u,second=5.032,P=pi/2,Y=4.091
const ebony=0x211f20,rose=0xea9fbd,dust=0xe7c5c6,snow=0xf9f3e8,plum=0x652a45,cream=0xf1dfd7,brown=0x523e42
const fabric=[[0x493e4a,0x544c56,0x8c777c,0xe997af,0xf8b5c7,0xe9d7d4],[0xf4e8d9,0xcebbb0,0xb08479,0x665451,0x453738,0x2b2728],[0x1f1f23,0x513033,0x713646,0x9c3e51,0xcf6177,0xd993a3]]
function lattice(){
 return pic('ssc-pink-woven',556,154,(g,w,h)=>{
  g.fillStyle='#de4185';g.fillRect(0,0,w,h)
  for(let i=-12;i<35;i++)for(let j=-6;j<17;j++){
   g.beginPath()
   g.ellipse(i*18+(j%2)*9,j*16,4,7,0,0,TAU)
   g.fillStyle='#ffe2e4';g.fill()
  }
 })
}
function crest(){
 return pic('ssc-pink-crest',148,148,(g,w,h)=>{
  g.translate(w*.5,h*.516)
  g.beginPath();g.moveTo(0,56);g.bezierCurveTo(-120,-27,-30,-84,0,-31);g.bezierCurveTo(30,-84,120,-27,0,56)
  g.fillStyle='#222';g.fill();g.lineWidth=6;g.strokeStyle='#fff';g.stroke()
  for(let t of [-1,1])for(let i=0;i<11;i++){
   let a=(i-3.5)*.158
   g.beginPath();g.ellipse(t*65*cos(a),72*sin(a),6,3,t*.782,0,TAU);g.fill()
  }
  textFit(g,'PINK',0,-1,67,27,'Sans',780,'#fff',2)
 })
}
function pinkFront(q,l){
 let width=10.158
 wall(q,0,width,3.312,H-3.312,snow,M.BRICK,.251,.067)
 for(let [x,X]of [[0,1.531],[8.582,width]])wall(q,x,X,0,3.318,snow,M.BRICK,.245,.062)
 for(let x of [1.414,8.698]){
  q.box(x,2.988,.108,.604,5.984,.283,snow,M.MAPLE)
  for(let y of [.214,3.358,4.446,5.401,5.792])q.box(x,y,.119,.707,y<1?.417:.169,.364,cream,M.MAPLE)
 }
 for(let [x,X]of [[1.701,3.968],[6.091,8.408]]){
  casement(q,l,x,X,.137,3.137,2,snow,-.094,.131,2.667,.284,.091)
  wall(q,x,X,0,.137,dust,M.LIMESTONE,.271,.089)
 }
 openPair(q,second,-.173,2.119,3.167,snow,l,{silver:chrome,split:2.701})
 rail(q,1.381,8.749,3.251,.402,.274,snow,.091,M.MAPLE)
 rail(q,1.093,8.977,5.981,.466,.18,cream,.058)
 rail(q,1.034,9.031,6.125,.554,.114,snow,.071)
 rail(q,1.532,8.57,3.484,.558,.231,dust,.096)
 if(l)q.front(second,4.464,.144,6.756,1.806,milk,M.SIGN,lattice())
 letters(q,second,3.757,.331,1.844,.567,'PINK',ebony,'Sans',835,5,false,.023)
 q.front(1.067,6.957,.212,1.588,1.455,milk,M.SIGN,crest())
 address(q,l,second,3.216,.299,.498,1220,black)
}
function blackFront(q,l){
 let u=12.841,v=20.236
 ribbon(q,l,10.168,u,0,H)
 ribbon(q,l,v,w,0,H)
 ribbon(q,l,u,v,6.191,H-6.191)
 wall(q,u,v,3.079,3.117,ebony,M.METAL,.298,.152)
 for(let [x,X]of [[u,u+.431],[u+1.944,E-1.278],[E+1.276,v-1.937],[v-.441,v]])wall(q,x,X,0,3.083,ebony,M.METAL,.39,.168)
 for(let [x,X]of [[u+.413,u+1.959],[v-1.951,v-.428]])casement(q,l,x,X,.141,3.071,1,ebony,-.207,.157,0,.32,.048)
 openPair(q,E,-.218,2.488,3.109,ebony,l,{silver:brass,split:2.771,brassKick:true})
 if(l){
  for(let x=u+.054;x<v;x+=.143)q.box(x,4.643,.166,.072,2.976,.049,0x2d292b,M.METAL,5)
  for(let x of [u+1.011,v-1.018]){
   let f=q.sub(x,-.841)
   f.box(0,.26,0,1.203,.52,1.114,black,M.METAL)
   bottle(f.sub(0,0,.064,.541),0xc85079,l,6.229,1,brass)
  }
 }
 letters(q,E,3.718,.253,5.924,.433,'VICTORIA’S SECRET',0xffefdf,'Serif',460,6,true,.023)
 lightbox(q,l,23.463,3,.167)
 address(q,l,E,2.953,-.094,.618,1220,milk)
}
function shelves(q,l,w,t,j){
 const wood=j%2?ebony:snow
 let n=Math.max(2,Math.floor(w/.292))
 q.box(0,1.336,-.161,w,2.671,.142,wood,M.MAPLE)
 for(let s of [-1,1])q.box((w-.024)*s*.5,1.36,0,.073,2.727,.525,wood,M.MAPLE)
 for(let i=0;i<5;i++){
  let y=.434+i*.404
  q.box(0,y-.029,0,w,.058,.511,wood,M.MAPLE)
  q.box(0,y-.016,.235,w,.023,.018,brass,M.METAL,1)
  let R=rng(i+13)
  for(let k=0;k<n;k++){
   let f=q.sub((k+.5-n*.5)*(w-.124)/n,.048,0,y)
   let c=t[(i+Math.floor(k/3))%t.length]
   if(l!==2||k%3===1)f.box(0,.117,0,.157,.237,.137,c,M.MATTE,31)
   else bottle(f,c,1,1.868,k%2)
  }
 }
 q.box(0,2.413,0,w,.411,.486,wood,M.MAPLE)
 sign(q,0,2.43,.256,w*.762,.188,'FRAGRANCE',j%2?milk:black,'Serif',486,4)
 q.box(0,2.177,.161,w-.048,.045,.079,glow,M.GLOW)
}
function tray(q,l,w,d,j){
 const tones=fabric[j]
 for(let [y,k]of [[.079,.941],[.758,1],[1.069,.634]]){
  q.pole(0,0,y,.066,w*.5*k,j===1?ebony:dust,M.MAPLE,w*.5*k,16)
  if(y>.21)for(let i=0;i<9;i++){
   let f=q.sub(0,0,i*TAU/9)
   bottle(f.sub(.386*w*k,0,0,y+.072),tones[i%tones.length],l,1.491,1,brass)
  }
 }
 q.pole(0,0,.104,.655,w*.361,j===1?0x37302f:cream,M.GLAZE,w*.34,11)
 q.pole(0,0,.801,.27,w*.196,brass,M.METAL,w*.209,9)
}
const dividers=[
 [8.831,-7.155,.223,13.977],[8.831,-25.246,.217,7.942],
 [22.621,-7.378,7.768,.298],[11.684,-7.349,5.677,.286],[22.701,-14.618,7.581,.284],[11.643,-14.616,5.616,.309],
 [22.761,-21.639,7.566,.28],[11.454,-21.642,5.219,.281]
]
const rows=[
 [1.843,-1.215,2.414,.686,0,'rack',0],[7.479,-1.116,2.073,.674,0,'rack',0],
 [.533,-5.663,5.122,.624,-P,'rack',0],[8.245,-5.445,4.618,.716,P,'rack',1],
 [4.643,-5.261,3.291,1.172,0,'display',0],[2.176,-9.344,3.037,.622,-P,'rack',1],
 [6.638,-9.252,2.881,.668,P,'rack',0],[4.564,-12.552,3.439,1.216,0,'display',2],
 [4.373,-17.476,4.066,.902,0,'pink',0],[1.617,-19.413,.719,.756,0,'tree',0],
 [3.277,-23.951,4.211,.731,0,'rack',1],[7.233,-24.582,2.624,.623,P,'rack',0],
 [2.257,-28.936,3.484,.381,0,'room',1],[6.402,-28.932,3.555,.421,0,'room',2],
 [13.883,-.833,1.3,1.172,0,'inside'],[19.198,-.813,1.267,1.114,0,'inside'],
 [12.052,-5.19,1.654,1.693,0,'tray',1],[21.918,-4.47,1.682,1.656,0,'tray',2],
 [16.582,-4.969,2.517,1.288,0,'display',2],
 [9.348,-4.333,4.955,.571,-P,'frag',1],[26.065,-3.967,4.986,.648,P,'frag',2],
 [10.434,-6.884,2.432,.656,0,'frag',2],[24.473,-6.851,3.319,.648,0,'frag',1],
 [12.177,-10.871,2.886,1.263,0,'display',1],[22.521,-10.839,3.269,1.373,0,'display',2],
 [9.431,-11.077,4.159,.648,-P,'rack',1],[26.042,-11.247,4.382,.712,P,'rack',2],
 [16.714,-10.456,1.427,1.431,0,'tray',0],
 [12.32,-14.132,3.675,.614,0,'rack',1],[22.542,-14.119,4.159,.679,0,'rack',2],
 [10.309,-18.226,2.329,.769,P,'rack',1],[13.214,-18.481,2.342,.918,0,'display',1],
 [21.637,-18.186,3.481,.827,0,'display',2],[25.926,-17.869,4.73,.678,P,'rack',2],
 [11.691,-21.089,3.717,.695,0,'frag',1],[23.552,-21.161,4.06,.71,0,'frag',2],
 [16.624,-24.393,5.73,1.13,0,'cash',2],
 [11.311,-28.96,3.702,.431,0,'room',1],[22.332,-28.956,4.126,.411,0,'room',1],
 [25.847,-26.328,2.611,.691,P,'rack',0]
]
function core(q,l){
 for(let [j,[x,z,W,D]]of dividers.entries()){
  q.box(x,Y*.5,z,W,Y,D,j<2?snow:0x433739,M.STUCCO)
  if(j>1){
   let r=x>20?x-W*.5:x+W*.5
   q.box(r,Y*.5,z,.363,Y,.671,ebony,M.MAPLE)
   q.box(r,3.591,z,.509,.176,.797,brass,M.METAL)
   q.box(r,.225,z,.452,.45,.754,black,M.METAL)
  }
 }
 for(let z of [-7.354,-14.615,-21.641]){
  q.box(16.553,3.998,z,4.904,.227,.439,ebony,M.MAPLE)
  rail(q,14.146,18.906,3.854,.317,.064,brass,z)
 }
 if(!l)return
 boxRug(q.sub(4.422,-5.307),5.476,4.119,dust,plum)
 for(let x of [1.493,6.643,10.911,15.27,18.902,24.875])runway(q,l,x,-1.421,x,-27.631,Y-.186,13,brass)
 for(let z of [-4.597,-10.81,-18.211,-24.589]){
  let p=q.sub(E,z)
  p.pole(0,0,3.218,.851,.018,brass,M.METAL)
  p.pole(0,0,3.188,.053,.764,brass,M.METAL,.75,16)
  for(let j=0;j<12;j++){
   let A=j*TAU/12
   globe(p,cos(A)*.727,2.956+.071*sin(A*4),sin(A)*.721,.074,brass,3.219,l)
  }
 }
 for(let [x,z,a]of [[8.663,-10.448,P],[.21,-14.239,-P],[9.121,-24.784,-P],[26.445,-23.361,P]]){
  mirror(q.sub(x,z,a),l,1.693,2.831,brass)
 }
 for(let [x,z,a,k]of [[4.977,-29.077,0,0],[16.678,-29.091,0,2],[26.415,-13.73,P,4]]){
  let f=q.sub(x,z,a)
  f.box(0,2.101,.023,1.721,2.565,.089,ebony,M.MAPLE)
  f.front(0,2.1,.072,1.652,2.479,milk,M.SIGN,portrait(k))
 }
}
function draw(q,l){
 pinkFront(q,l);blackFront(q,l)
 roomShell(q,u,Y,cream,M.STUCCO,15,ebony)
 core(q,l)
 spots(q,l,rows,(p,W,D,key,j)=>{
  if(key==='rack')rack(p,W-.093,l,fabric[j],1,brass)
  if(key==='frag')shelves(p,l,W,fabric[j],j)
  if(key==='display')display(p,W,D,.794,j?ebony:rose,l,fabric[j],1,true)
  if(key==='tray')tray(p,l,W,D,j)
  if(key==='cash'||key==='pink')desk(p,l,W,D,j?ebony:dust,M.MAPLE,snow,j?'VICTORIA’S SECRET':'PINK',j?milk:black)
  if(key==='room')fitting(p,l,W,3.111,ebony,brass,plum,'')
  if(key==='tree')leafPot(p,l,1.159,dust)
 })
}
export function victoria(plan){
 let q=u.q
 fill(plan,q,u.p,0xe9ddd0,M.TERRAZZO)
 plan.nav.push(g=>{
  for(let [a,b]of [[0,second-1.042],[second+1.042,E-1.219],[E+1.219,w]])span(g,q,a,b,-.119,.272)
  for(let x of [.062,w-.062])g.rect(q,x,-d*.5,.128,d)
  g.rect(q,w*.5,.063-d,w,.126)
 })
 rackway(plan,q,rows)
 rackway(plan,q,dividers)
 for(let [x,z,W,D]of dividers.slice(2))box(plan,q,x>20?x-W*.5:x+W*.5,z,.366,.68)
 for(let x of [2.483,6.495,11.582,16.503,22.964])for(let z of [-2.687,-7.817,-12.619,-17.432,-22.468,-26.957])lamp(plan,q,x,z,3.869,.889)
 for(let person of [[2.388,-2.168,1.638,22,plum],[6.718,-3.835,-2.971,30,snow],[4.225,-8.277,-1.619,23,0x333716],[2.194,-15.37,-2.713,28,rose],[3.011,-18.599,1.517,27,ebony],[4.89,-16.219,-1.456,35,0x51403a],[11.397,-3.558,2.172,22,0x733933],[19.072,-3.852,3.392,29,ebony],[21.117,-2.728,-1.366,24,dust],[24.725,-5.925,-1.491,32,plum],[14.863,-9.418,-2.749,26,0x925f46],[24.991,-10.228,.136,30,0xb7663f],[13.536,-12.599,1.947,25,cream],[15.677,-18.11,2.674,32,brown],[21.683,-19.476,1.733,29,plum],[15.277,-25.641,1.554,23,ebony],[18.11,-25.613,1.521,27,ebony],[17.35,-23.287,-1.83,33,0x536052],[14.546,-23.371,-1.471,26,snow],[23.714,-27.156,-1.739,27,plum]])stand(plan,q,...person)
 worker(plan,q,w,d,draw)
}
