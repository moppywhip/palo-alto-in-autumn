import {M,TAU,sin,cos,rng,pi,tint} from '../palette.js'
import {pic,textFit,sign} from '../atlas.js'
import {glass,glazing,tablet} from '../display.js'
import {chrome,black,milk,glow,openPair,letters,rail,wall,canopy} from './shopfront.js'
import {fasciaY} from './gardenShell.js'
import {partitions,casework,runway} from './retail.js'
import {portrait} from './salon.js'
import {bottle,handbag} from './merch.js'

const iron=0x242121,brown=0x594434,paper=0xf4efe8,parchment=0xe6d6bd,maple=0xc69d72
const cream=[0xc58b68,0xd29a7f,0xc4876d,0xcb9b86,0xcfab8c,0xd6c7ac,0x944e42,0x7b4a34,0xae7c5f,0xab6a51]
const red=0xc54951,rose=0xe6728a
function front(q,l,{door,w}){
 const a=door-.981,b=door+.981
 wall(q,0,.191,0,5.171,paper,M.BRICK,.421,.233)
 wall(q,w-.186,w,0,5.171,paper,M.BRICK,.421,.233)
 wall(q,.184,w-.178,4.892,.276,iron,M.METAL,.249,.133)
 wall(q,0,w,5.168,fasciaY-5.168,paper,M.BRICK,.431,.231)
 for(let [x,X,j]of [[.185,a,0],[b,w-.184,1]]){
  let U=(x+X)*.5
  wall(q,x,X,0,.592,paper,M.BRICK,.544,.377)
  q.box(U,.604,.114,X-x,.091,.589,paper,M.LIMESTONE)
  glazing(q,U,X-x,.661,3.586,1,iron,l,.139,0,.087,.395)
  if(l){
   sign(q,U,1.85,.158,(X-x)*.798,.219,'JONES ROAD',paper,'Sans',879,1)
   sign(q,U,1.646,.161,(X-x)*.45,.126,'B E A U T Y',paper,'Sans',471)
   let f=j?q:q.sub(2*U,.38,pi)
   sign(f,U,j?1.062:2.839,j?.155:.245,1.448,.95,'JR',rose,'Sans',892,-12)
  }
  q.box(j?b:a,1.866,-.102,.13,3.548,.702,iron,M.METAL)
 }
 const T=q.sub(0,-.418)
 openPair(T,door,0,1.941,3.616,iron,l,{split:2.676,transom:'1155',silver:iron})
 for(let j=0;j<3;j++){
  let x=(j+.5)*(w-.401)/3+.199
  glazing(q,x,(w-.404)/3,3.521,4.887,2,iron,l,.124,4.089,.051,.42)
 }
 canopy(q,.162,w-.162,1.237,3.483,iron,iron,l,{h:.368,n:4,lights:true,roof:iron})
 letters(q,w*.5,3.642,1.301,3.526,.512,'JONES ROAD',paper,'Sans',884,-2)
}
function wallGrid(){
 return pic('ssc.jones.contact-sheet',315,308,(g,w,h)=>{
  const C=['#e7ae97','#b4836c','#e5b394','#dfd1be','#a88370','#d9ae95']
  const R=rng(76502)
  let U=w/10,H=h/10
  g.fillStyle='#f9eee2';g.fillRect(0,0,w,h)
  for(let i=0;i<10;i++)for(let j=0;j<10;j++){
   g.save();g.translate(U*(i+.5),H*(j+.5));g.rotate(R.b(-.091,.085))
   g.fillStyle=R.pick(C);g.fillRect(-.43*U,-.42*H,.862*U,.862*H)
   const dark=R.pick(['#48312b','#554137','#271b17'])
   g.fillStyle=dark
   if(R()>.258){
    g.beginPath();g.arc(0,-1,9,0,TAU);g.fill()
    g.fillRect(-9,2,18,9);g.beginPath()
    g.fillStyle=R.pick(C);g.ellipse(1,-2,6,7,R.b(-.231,.237),0,TAU);g.fill()
    g.fillStyle=dark;g.fillRect(-2,-3,2,1);g.fillRect(4,-3,2,1)
    g.fillStyle='#b8916a';g.fillRect(0,2,4,1)
   }else{
    g.fillStyle=dark
    g.fillRect(-9,-9,18,18)
    g.fillStyle=R.pick(C)
    for(let k=0;k<3;k++)g.fillRect(k*5-6,-5,3,11)
   }
   g.restore()
  }
  g.fillStyle='#fff4e9';g.fillRect(11,44,293,37)
  textFit(g,'JONES ROAD',w*.5,66,278,32,'Sans',897,'#211d19',0)
 })
}
function sample(t,l,typ){
 t.box(0,.022,0,.456,.044,.329,typ?milk:iron,M.MATTE,31)
 const P=rng(t.z+t.x)
 for(let j=0;j<(l===2?4:2);j++){
  let x=(j-1.5)*.103
  if(typ===2){
   bottle(t.sub(x,0,0,.045),P.pick(cream),l,.704,0,iron)
   if(l===2)t.box(x,.097,.102,.049,.105,.049,black,M.MATTE)
  }else{
   t.pole(x,.061,.042,.048,.041,iron,M.MATTE,.043,7)
   t.pole(x,.061,.088,.013,.035,P.pick(cream),M.MATTE,.035,7)
   if(l===2){
    t.pole(x,-.061,.042,.081,.044,typ?milk:black,M.MATTE,.044,7)
    t.pole(x,-.061,.121,.016,.046,iron,M.MATTE,.046,7)
   }
  }
 }
 if(l===2)t.box(0,.046,.139,.31,.012,.033,typ?black:paper,M.MATTE)
}
function trolley(q,l,w){
 q.box(0,.929,0,w,.059,1.224,black,M.METAL)
 q.box(0,.974,0,w-.123,.041,1.107,parchment,M.MAPLE)
 q.box(0,.212,0,w-.36,.063,.968,iron,M.METAL)
 for(let i of [-1,1])for(let j of [-1,1]){
  let x=i*(w*.5-.222),z=j*.439
  q.box(x,.542,z,.051,.741,.058,black,M.METAL,15)
  q.box(x,.179,z,.092,.099,.11,chrome,M.CHROME)
  q.pipe([x,.099,z+.068],[x,.099,z-.069],.091,black,M.MATTE,.091,9)
  if(l===2)q.pipe([x,.099,z+.079],[x,.099,z-.079],.044,chrome,M.CHROME,.044,7)
 }
 for(let i=0;i<4;i++)for(let j=0;j<2;j++){
  const x=(i-1.5)*.471
  sample(q.sub(x,j?.288:-.288,j?0:pi,.996),l,(i+j)%3)
  if(l===2&&i===1)q.box(x,1.147,j?.059:-.059,.41,.304,.042,paper,M.MATTE)
 }
}
function halo(q,l,r){
 q.pole(0,0,3.397,1.333,.013,chrome,M.CHROME,.013,6)
 q.pole(0,0,3.331,.034,r,0xceb69e,M.METAL,r,22)
 q.pole(0,0,3.071,.28,r*.899,glow,M.GLOW,r*.921,20)
 q.pole(0,0,3.039,.047,r*.956,chrome,M.CHROME,r,21)
 q.pole(0,0,3.022,.019,r*.93,glow,M.GLOW,r*.948,19)
 const n=l===2?31:14
 for(let j=0;j<n;j++){
  const f=q.sub(0,0,TAU*j/n)
  f.box(0,3.207,r-.034,.05,.274,.071,j%2?0xd3cabb:milk,M.CHROME,15)
 }
}
export const jones={
 width:1.937,floor:0xe4cfb4,tile:M.STRIP_OAK,
 fixtures:[
  [.577,-5.989,.8,8.595],[3.114,-4.521,1.224,1.904],[3.114,-7.342,1.224,1.904],
  [3.36,-10.177,2.108,.818],[5.512,-5.29,.858,2.618],[.795,-11.716,1.014,1.703]
 ],
 guests:[[3.133,-11.273,1.332,25,iron],[1.702,-6.629,3.007,22,brown],[4.533,-3.276,2.981,31,0xd8beab]],
 bulbs:[[2.992,-2.299,3.621,.931],[1.987,-5.713,3.436,.877],[4.493,-7.673,3.349,1.05],[3.571,-10.666,3.576,.909]],
 draw(q,l,s){
  const {w,d}=s
  partitions(q,w,d,4.719,paper)
  front(q,l,s)
  if(!l)return
  for(let z of [-3.226,-6.719,-10.063])halo(q.sub(3.123,z),l,.678)
  for(let x of [1.458,4.801])runway(q,l,x,-.746,x,-11.593,4.669,9,iron)
  const photo=q.sub(.143,-5.989,-pi/2)
  for(let i=0;i<4;i++){
   const f=photo.sub((i-1.5)*2.025,0)
   f.box(0,2.46,.057,1.913,2.739,.074,paper,M.MATTE)
   f.front(0,2.46,.099,1.906,2.726,0xffffff,M.POSTER,portrait(i))
  }
  const counter=photo.sub(0,.439)
  casework(counter,8.585,.896,.733,0x3a332c,M.METAL,0xe1ccab)
  for(let j=0;j<15;j++){
   const x=.543*(j-7)
   sample(counter.sub(x,.112,0,.899),l,j%3)
   if(l===2)for(let i of [-1,0,1])bottle(counter.sub(x+.092*i,-.201,0,.899),i===0?milk:0x252122,1,.773,2,iron)
  }
  const E=q.sub(w-.149,-5.271,pi/2)
  E.box(0,2.344,0,6.512,4.674,.172,maple,M.STRIP_OAK,15)
  letters(E,0,3.614,.131,4.021,.523,'JONES ROAD',black,'Sans',873,0,false)
  E.box(0,1.965,.178,2.083,1.158,.11,iron,M.METAL)
  E.front(0,1.965,.239,2.011,1.072,0x727974,M.POSTER,wallGrid())
  for(let t of [-1,1]){
   let f=E.sub(t*.689,.56)
   f.box(0,.349,0,.813,.17,.713,iron,M.FABRIC)
   f.box(0,.623,-.269,.813,.449,.185,black,M.FABRIC)
   for(let s of [-1,1]){
    f.box(s*.379,.207,.022,.027,.383,.041,black,M.METAL)
    f.box(s*.379,.061,.021,.031,.029,.701,black,M.METAL)
    f.box(s*.383,.426,.019,.066,.133,.648,black,M.FABRIC)
   }
  }
  trolley(q.sub(3.114,-4.521,pi/2),l,1.904)
  trolley(q.sub(3.114,-7.342,pi/2),l,1.904)
  let pay=q.sub(3.36,-10.177)
  casework(pay,2.108,.934,.818,iron,M.METAL,parchment)
  for(let s of [-1,1])tablet(pay,.533*s,-.015,.935,l)
  q.front(3.084,2.187,.164-d,3.595,3.429,0xffffff,M.POSTER,wallGrid())
  const boxes=q.sub(.793,-11.722,-pi/2)
  casework(boxes,1.643,.64,.905,black,M.METAL,iron)
  for(let j=0;j<3;j++){
   let y=.663+j*.417
   boxes.box(0,y,0,1.558,.032,.494,iron,M.METAL)
   for(let i=-1;i<=1;i++)handbag(boxes.sub(i*.483,.023,0,y+.017),i?black:brown,l,1.163)
  }
  q.box(5.476,1.127,.166-d,1.108,2.247,.097,0x706d6a,M.METAL)
  q.box(5.153,.988,.249-d,.153,.04,.076,chrome,M.CHROME)
 }
}
