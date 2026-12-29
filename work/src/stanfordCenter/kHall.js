// A single continuous route connects the vaulted doors, north pavilion
// and the raised edge of the home gallery without crossing a fixture.
import {M,rng,tint,pi,cos,sin,hypot,min,max,ceil} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {glass} from '../display.js'
import {site,range} from '../stanfordMall/axis.js'
import {stand,box,fill,display,rack,runway,desk,rounded} from '../stanfordMall/retail.js'
import {chrome,brass,glow,soffitLamp} from '../stanfordMall/shopfront.js'
import {handbag,shoe,stack,bottle,necklace,form,suede,silk} from '../stanfordMall/merch.js'
import {riser,fineRail,wardrobe} from '../stanfordMall/fittings.js'
import {install,block} from './structures.js'
import {macys,macysWall,K,survey,westDoor,southDoor,northDoor} from './anchors.js'
import {openCourt,atrium} from './atrium.js'
const biscuit=0xe4d9c9,plaster=0xe5e0d9,ink=0x28292a,coal=0x473a35,cream=0xfcf2df
const gray=0xa19c90,linen=0xbfa994,pink=0xeec487,oak=0xa3734b,pearl=0xeae5e2,merlot=0x68322d
const beauty=[0xebb985,0xd89979,0xd9e9cd,0xe5b2bc,0xc6a277,0xcb7162,0x496968,0x251f1e]
const couture=[0xbd453a,0xe29c53,0x385268,0x374235,0x393334,0x88553e,0x5b494f,0xead0aa,0xefe6d7]
const denim=[0x202739,0x2b3f59,0x395671,0x577288,0x597084,0x8ca1b0,0xdec8a0]
const sets=[couture,denim,silk,[0x2a3434,0x342c2b,0x8b856d,0x968965,0x957f63,0xddc694,0xeee1bd]]
const goods=['Estée Lauder','CLINIQUE','FRAGRANCES','JEWELRY','HANDBAGS','SHOES','DRESSES','DENIM']
function tag(q,l,title,k){
 if(!l)return
 const dark=k===0||k===2||k===4
 const inkColor=dark?cream:ink
 const w=min(2.591,title.length*.171+.318)
 q.box(0,0,0,w,.472,.107,dark?ink:cream,M.METAL)
 for(let s of [0,pi]){
  const f=q.sub(0,0,s)
  sign(f,0,0,.061,w-.193,.194,title,inkColor,k===0?'Serif':'Sans',k===1?610:519,k===0?0:9,dark)
  if(k===1)f.front(0,-.155,.06,w*.841,.015,ink)
 }
}
function lip(q,l,w,c,r){
 for(let s of [-1,1]){
  const h=q.sub(s*(w*.5-.057),0)
  h.box(0,.154,0,.048,.311,.514,brass,M.METAL)
  h.box(0,.325,0,.129,.042,.587,brass,M.METAL)
 }
 q.box(0,.349,0,w,.037,.567,c,M.METAL)
 if(!l)return
 for(let i=0;i<6;i++)bottle(q.sub(w*((i+.5)/6-.5),.028,r.b(-.097,.109),.371),r.pick(beauty),l,r.b(1.024,1.197),i%2)
}
function beautyIsland(q,[k,w,d],l){
 const c=[0x132843,0xb3d2b6,0x241d20,0x5e493c][k],R=rng(q.x+3*q.z)
 const enamel=k===1?0xf1f3df:0xfaf0df
 const lit=k===1?0xf7ffe9:0xfff7e0
 const edge=k===0?brass:chrome
 rounded(q,.013,.081,w-.191,d-.104,.083,coal,M.METAL,5)
 rounded(q,.091,k===3?.579:.766,w-.079,d-.046,.178,c,M.MAPLE,5)
 if(!l)return
 if(k===3){
  q.box(0,.674,0,w-.036,.043,d-.118,enamel,M.STONE)
  for(let s of [-1,1]){
   const f=q.sub(0,0,s>0?0:pi)
   glass(f,0,w-.107,.718,1.086,d*.496,.424)
   f.box(0,1.092,d*.49,w,.028,.044,edge,M.CHROME)
   f.box(0,1.047,d*.47,w,.019,.028,lit,M.GLOW)
   for(let j=0;j<5;j++){
    const g=f.sub(w*((j+.5)/5-.5),d*.308,0,.698)
    g.box(0,.035,0,.306,.069,.308,pearl,M.FABRIC)
    necklace(g.sub(0,0,0,.069),j%2?0x403a3a:0xd4b79b,l,.84)
   }
  }
  q.flat(0,1.087,0,w-.061,d-.033,0x610000,78,[0,0,1,1])
  for(let i of [-1,1])for(let j of [-1,1])q.box(i*w*.493,.858,j*d*.49,.042,.47,.041,edge,M.CHROME)
 }else{
  q.box(0,.84,0,w,.057,d,enamel,M.STONE)
  for(let s of [-1,1]){
   const f=q.sub(0,0,s>0?0:pi)
   f.box(0,.788,d*.485,w-.241,.052,.043,lit,M.GLOW)
   if(l===2)sign(f,0,.44,d*.492,1.441,.165,goods[k],k===1?ink:cream,k===0?'Serif':'Sans',540,3)
   for(let j=-2;j<=2;j++){
    const p=f.sub(j*w*.183,.456,0,.868)
    p.box(0,.021,0,w*.17,.042,.305,c,M.MATTE)
    for(let n=0;n<3;n++){
     if(k===2||j%2===0)bottle(p.sub(.152*(n-1),0,0,.042),R.pick(beauty),l,k===2?1.125:.837,(j+n)%2?1:0)
     else p.pole(.129*(n-1),0,.041,.029,.047,R.pick(beauty),M.MATTE,.045,9)
    }
   }
  }
  lip(q.sub(0,0,0,.869),l,w*.769,enamel,R)
  for(let x of [-1,1])q.box(x*w*.349,1.465,0,.034,1.232,.035,edge,M.CHROME)
  q.box(0,2.108,0,w*.748,.071,.172,edge,M.METAL)
  q.box(0,2.066,0,w*.717,.022,.129,glow,M.GLOW)
  tag(q.sub(0,0,0,1.814),l,goods[k],k)
 }
}
function shoes(q,[w,d,k],l){
 const R=rng(q.x*.64+q.z)
 q.box(0,.436,0,w*.813,.796,.517,0x765640,M.MAPLE)
 for(let j=0;j<3;j++){
  const f=q.sub(0,0,0,.331+j*.379)
  const b=w-(j===2?.52:.09)
  f.box(0,0,0,b,.044,d-j*.214,j===2?0xa7805c:biscuit,M.MAPLE)
  f.box(0,.012,0,b+.02,.014,d-j*.214+.021,brass,M.METAL)
  if(!l)continue
  for(let i=0;i<6;i++){
   const p=f.sub(b*((i+.5)/6-.5),.096*(i%2?1:-1),R.b(-.596,.463),.031)
   if(k===4)handbag(p,R.pick(suede),l,R.b(.921,1.212),i%3)
   else shoe(p,R.pick(suede),l,R.b(1.04,1.29),j!==0)
  }
  if(j<2)f.box(0,.18,0,w*.383,.368,.267,0x714d37,M.MAPLE)
 }
 if(l){
  const t=q.sub(-w*.356,0,.26,1.142)
  t.box(0,.146,0,.261,.296,.017,cream,M.STUCCO)
  sign(t,0,.142,.009,.211,.113,'Sale',0xa62d34,'Serif',652)
 }
}
function bay(plan,p,X,Z,a,k,j=0){
 const f=p.sub(X,Z,a)
 const R=rng(X*41+Z)
 if(k<4){
  install(plan,f,beautyIsland,[k,3.308,1.372],2.093)
  block(plan,f,3.337,1.368)
 }else if(k<=5){
  install(plan,f,shoes,[3.094,1.184,k],1.855)
  block(plan,f,3.076,1.163)
 }else{
  const fabrics=sets[j%4],b=R()
  if(b<.28){
   install(plan,f,(f,_,l)=>display(f,3.177,1.492,.808,oak,l,fabrics,0,true),null,2)
   block(plan,f,3.152,1.444)
  }else if(b<.792){
   install(plan,f,(f,_,l)=>rack(f,2.615,l,fabrics,j%3,chrome,1.553),null,1.692)
   block(plan,f,2.691,.756)
  }else{
   const looks=[[-.642,0,.321,fabrics[3],false,1.023],[.114,.296,-.207,fabrics[0],true,1],[.756,-.215,-.321,fabrics[2],false,.921]]
   install(plan,f,(f,_,l)=>riser(f,l,2.543,1.374,.161,pearl,M.STONE,looks),null,1.677)
   block(plan,f,2.521,1.347)
  }
 }
}
function floorTile(f,[w,d],l){
 f.box(0,4.301,0,w,.176,d,plaster,M.STUCCO)
 if(!l)return
 for(let j=0;j<4;j++)for(let k=0;k<4;k++){
  const x=w*((j+.5)/4-.5),z=d*((k+.5)/4-.5)
  if((j+k)%2===0)soffitLamp(f,x,4.225,z,l,chrome,.116)
  if(j===0&&k===2){
   f.box(x,4.212,z,.596,.023,.591,gray,M.METAL)
   for(let i=0;i<7;i++)f.box(x+(i-3)*.069,4.197,z,.028,.012,.448,coal,M.METAL)
  }
 }
 for(let j=0;j<5;j++)for(let s of [-1,1]){
  if(s<0)f.flat((j/5-.5)*w,.012,0,.009,d,0x928475,M.STONE)
  else f.flat(0,.012,(j/5-.5)*d,w,.009,0x998f83,M.STONE)
 }
}
function col(q,_,l){
 q.box(0,2.289,0,.633,4.582,.631,biscuit,M.STUCCO)
 q.box(0,.214,0,.671,.428,.674,0x917456,M.MAPLE)
 if(l){
  q.box(0,.438,0,.68,.019,.679,brass,M.METAL)
  for(let j of [0,1,2,3]){
   const f=q.sub(0,0,j*pi/2)
   f.front(0,2.261,.319,.238,3.541,0x918071,M.STONE)
   f.front(0,2.267,.324,.117,3.491,0xfff1d4,M.GLOW)
  }
 }
}
function fanlight(q,[w,d],l){
 // Deep reveal behind the fanlight, a suspended lintel and acoustic
 // panelling above the doors. The structural slab starts behind it.
 const H=10.823
 q.box(0,H,-d*.5-.114,w,.286,d-.228,plaster,M.STUCCO)
 q.box(0,(H+4.201)*.5,-d,w,H-4.201,.193,biscuit,M.STUCCO)
 for(let s of [-1,1]){
  q.box(s*(w*.5-.09),(H+4.201)*.5,-d*.5-.131,.187,H-4.201,d-.262,biscuit,M.STUCCO)
  q.box(s*(w*.5-.09),4.298,-d*.5-.13,.215,.213,d-.26,oak,M.PLANK)
 }
 q.box(0,4.307,-d+.061,w,.205,.181,oak,M.MAPLE)
 q.box(0,4.18,-d+.059,w,.057,.208,brass,M.CHROME)
 if(!l)return
 for(let j=-3;j<=3;j++){
  const p=q.sub(w*j/7,-d+.125)
  soffitLamp(q,w*j/7,H-.118,-d*.5,l,chrome,.171)
  p.box(0,7.47,0,w/7-.068,5.763,.071,plaster,M.STUCCO)
  p.box(0,4.541,.072,w/7-.097,.041,.116,glow,M.GLOW)
  p.box(0,4.499,.099,w/7-.083,.122,.165,brass,M.METAL)
 }
}
function floorplan(plan,q){
 install(plan,macysWall(null,1).sub(westDoor,0),fanlight,[15.66,3.308],8.94)
 install(plan,macysWall(null,0).sub(southDoor,0),fanlight,[15.465,4.142],8.973)
 fill(plan,q,range(.091,.087,K.w-.081,K.d-.088),0xe7ded0,M.TERRAZZO,1.911)
 // The floor plate opens around the flights. Keep the double-height
 // entrance windows free of a false ceiling through the fanlight.
 for(let [x,z,X,Z]of [
  [.177,.206,31.876,15.49],[3.223,15.49,31.876,31.15],
  [.177,31.15,31.876,91.343],[31.876,.206,48.811,36.923],
  [31.876,57.235,48.811,91.343],[48.811,.206,77.051,87.531],[62.039,87.531,77.051,91.343]
 ]){
  const N=ceil((X-x)/9.496),D=ceil((Z-z)/9.514),w=(X-x)/N,d=(Z-z)/D
  for(let i=0;i<N;i++)for(let j=0;j<D;j++)install(plan,q.sub(x+(i+.5)*w,z+(j+.5)*d),floorTile,[w,d],hypot(w,d)*.51)
 }
 for(let x of [9.081,19.18,29.173,50.201,60.289,71.118])for(let z of [11.546,19.518,36.273,49.103,57.503,72.817,85.752]){
  if(z===85.752&&x===50.201)continue
  const f=q.sub(x,z)
  block(plan,f,.689,.691)
  install(plan,f,col,null,.571)
 }
 for(let [x,z,w,d,c]of [[16.01,11.71,25.011,14.113,0x907c70],[42.006,12.117,20.561,13.445,0x998f82],[16.201,67.324,25.125,10.396,0xb8a49a],[39.052,75.121,15.617,21.939,0x938478],[64.446,68.286,17.77,11.512,0xa5948a]]){
  install(plan,q.sub(x,z),(f,_,l)=>{
   f.flat(0,.017,0,w,d,c,M.FABRIC)
   for(let s of [-1,1]){
    f.flat(s*(w*.5-.15),.021,0,.051,d,linen,M.STONE)
    f.flat(0,.021,s*(d*.5-.15),w,.049,linen,M.STONE)
   }
  },null,hypot(w,d)*.52)
 }
}
function merchandise(plan,q){
 for(let [x,z,k,a=0]of [
  [6.611,28.664,0],[13.685,28.725,1],[22.624,28.374,2],[27.151,29.19,3,pi/2],
  [6.5,34.3,0],[13.745,34.3,1],[21.846,34.3,2],[27.227,36.331,3,pi/2],
  [6.6,17.513,1],[13.812,17.391,0],[23.531,17.315,2],
  [35.093,28.332,2],[44.223,27.986,3],[35.067,17.211,3],[44.233,17.416,2],
  [58.416,83.446,4,pi/2],[64.583,84.129,4],[70.136,84.127,4],
  [43.643,85.165,5],[37.823,85.104,5],[32.223,85.273,5],
  [43.703,79.81,5],[37.883,79.798,5],[32.283,79.541,5]
 ])bay(plan,q,x,z,a,k)
 for(let [x,z,w,d,n,m,k]of [
  [6.35,6.227,17.128,6.027,4,2,6],[34.36,6.273,21.311,5.649,5,2,7],
  [6.21,40.734,17.76,13.118,4,4,4],[34.98,33.354,10.941,0,3,1,4],
  [6.553,65.684,18.121,4.539,4,2,5],[6.2,76.712,17.846,8.635,4,3,7],
  [33.147,65.789,11.221,8.063,3,3,6],
  [57.798,5.896,14.151,11.951,4,3,6],[57.959,29.016,14.105,6.443,4,2,6],
  [58.095,40.373,13.831,12.876,4,4,7],[57.914,65.462,14.103,13.271,4,4,6]
 ]){
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const X=x+i*w/(n-1),Z=z+(m===1?0:j*d/(m-1))
   if(i===2&&j===1&&k===5)continue
   if(X>66&&X<68.728&&Z<20)continue
   bay(plan,q,X,Z,k===5?0:((i+j)%3?0:pi/2),k,k===7?1:i+2*j)
  }
 }
 for(let [x,z,a,k]of [[14.403,2.451,0,6],[34.081,2.416,0,7],[59.331,2.816,0,4],[2.663,41.583,pi*.5,4],[2.669,68.775,pi*.5,5],[14.838,89.163,pi,6],[65.233,89.06,pi,6],[74.012,68.636,-pi*.5,7]]){
  for(let j=-1;j<2;j++){
   const f=q.sub(x,z,a).sub(4.631*j,0)
   install(plan,f,(f,_,l)=>{
    wardrobe(f,l,4.578,.791,3.014,oak,brass,k===7?denim:couture,k===5?2:0)
    if(j===0)tag(f.sub(0,.312,0,3.329),l,goods[k],k)
   },null,2.856)
   block(plan,f,4.594,.853)
  }
 }
 for(let [x,z,a,w]of [[23.47,58.317,0,3.876],[49.297,69.861,pi*.5,3.521],[60.753,20.941,pi,3.443],[10.373,38.478,0,3.316]]){
  const p=q.sub(x,z,a)
  install(plan,p,(f,_,l)=>desk(f,l,w,.996,0x864936,M.PLANK,pearl,'macys',cream),null,w*.56+.178)
  block(plan,p,w,.973)
  plan.stand(p.sub(.321,-1.082,pi),26+Math.floor(x)%12,0x4c3437)
 }
}
export function macysHall(plan){
 const q=macys(null)
 floorplan(plan,q)
 openCourt(plan)
 merchandise(plan,q)
 for(let [x,z,a,k]of [[5.33,27.197,1.389,23],[14.6,30.451,-1.46,32],[33.042,18.625,-.739,39],[69.319,30.803,-1.319,26],[59.696,81.932,.518,30],[40.096,77.073,2.11,35],[10.317,70.516,.288,41],[30.895,56.167,2.294,25],[23.197,66.691,-1.155,29]])
  stand(plan,q,x,z,a,k)
 plan.stand(q.sub(46.746,42.17,2.59,atrium.rise),36)
 for(let [x,z]of [[16,23],[39,23],[54,58],[35,58],[53.78,81],[67.87,8.2],[40.36,41.816],[3.3,23.1],[60.917,44.24],[11.425,50.664]])
  plan.light(...survey(q,x,z),5.137,.534)
}
