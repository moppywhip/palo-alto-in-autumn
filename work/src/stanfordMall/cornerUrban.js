// Number 18. The City photo of the former steel storefront shows
// exposed ties supporting three glazed bays in front of the sign. The
// warehouse floor wraps to the left behind the old 16B showroom.
import {M,pi,rng,sin,cos,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {glass} from '../display.js'
import {urban,west,far,W} from './cornerPlan.js'
import {barrier,wall,rail,slab,boards,letters,milk,glow,black,chrome,brass} from './shopfront.js'
import {fitOut,entryPair,casement} from './lease.js'
import {panel,sconce,mast} from './fabric.js'
import {lamp,runway,casework,rounded} from './retail.js'
import {rowLamps} from './boutique.js'
import {goods,lantern,runwayArt} from './atelier.js'
import {ticket,library,runs} from './tailor.js'
import {sofa,crock,pendant} from './ddHome.js'
import {leafPot,ring} from './salon.js'
import {stack,handbag} from './merch.js'
import {boxRug,placard} from './fittings.js'

const P=pi*.5,steel=0x3d3833,blackened=0x272523,cinder=0x595149,red=0x933822
const umber=0x885338,teak=0x9b683e,cream=0xf1e6ce,oatmeal=0xd1be94,pearl=0xe7e3d5,alum=0x807965
const brick=0xb5826a,chalk=0xe8dbcd,spruce=0x446357,blue=0x3f5e70,cognac=0xa75828,lemon=0xf0c844,orchid=0xc07a90
const denim=[0x475764,0x374861,0x2c3145,0x73818d,0x364555,0x6d8b9b,0x9da4a2]
const cords=[0x3d3636,0x573521,0x805034,0x44584a,0xb18555,0xd9b79f,0x8c6643,0x979273]
const wind=[0x322a38,0xad4c41,0x635d3c,0xf2eecc,0x314755,0x718aa5,0x463c6d,0xbbaa99]
const lace=[0xabc0d2,0xe1d7bf,0x7b9a89,0xde9f9e,0xe9c8c8,0x857686,0xa7aec3,0x97897f]
const knit=[0x425162,0xdd9157,0xc53a21,0x703442,0x455737,0x6f6948,0xd9af64,0x7c5048]
const indie={wood:teak,finish:0xc4b3a3,trim:steel,base:alum,ink:cream,tones:wind,pairs:[denim,cords,wind,lace,knit],skirt:1,drape:0x373437,brand:'URBAN OUTFITTERS'}
const uo=[
 [2.354,-1.515,3.919,1.639,0,'window',3],[9.776,-1.548,3.866,1.659,0,'window',1],
 [6.127,-5.098,3.93,1.179,.036,'table',3],[3.026,-8.833,2.419,.707,-P,'rail',0],[8.822,-9.015,3.748,.779,P,'rail',3],
 [6.352,-11.104,1.498,1.092,.103,'center',1],[3.733,-13.872,2.81,1.109,.039,'shirts',4],[8.447,-14.27,2.719,.759,P,'rail',0],
 [6.011,-17.757,3.876,1.376,.029,'table',2],[3.261,-20.771,2.233,.741,-P,'rail',0],[8.668,-21.004,3.349,.739,P,'rail',4],
 [5.118,-24.921,5.608,1.241,.003,'jeans',0],[8.046,-28.632,1.478,.821,.317,'center',2],
 [4.148,-29.229,4.364,.839,.017,'rail',0],[5.86,-33.434,3.747,1.534,.144,'table',4],
 [2.677,-37.34,3.327,.746,-P,'rail',1],[9.043,-37.257,2.929,.745,P,'rail',2],
 [5.164,-40.822,4.665,.831,0,'shop'],[5.199,-43.477,5.134,.725,0,'stack'],
 [1.872,-45.853,1.877,.612,0,'bag'],[10.508,-45.612,1.351,.984,0,'pot',0x877c6a],
 [-1.979,-25.666,3.465,.769,-P,'rail',2],[-5.846,-25.939,2.426,1.136,.098,'shirts',3],
 [-9.013,-25.927,2.304,.751,P,'rail',3],[-8.103,-31.314,3.153,1.147,-.291,'center',4],
 [-3.078,-30.937,3.319,.739,-P,'rail',1],[-1.321,-34.778,2.407,.987,.124,'mix',4],
 [-4.924,-35.922,3.258,1.312,.019,'record',3],[-9.442,-36.94,3.537,1.386,.187,'sofa',2],
 [-9.322,-35.551,1.983,.747,.214,'pottery'],[-13.717,-37.038,1.163,1.192,.298,'pot',0x7c623f],
 [-3.181,-39.884,3.723,1.011,.047,'record',1],[-9.212,-40.483,2.633,3.036,0,'bed',1],
 [-13.288,-40.171,2.316,.713,-P,'wares',2],
 [-14.979,-46.276,1.916,.294,0,'dress'],[-13.064,-46.276,1.907,.284,0,'dress'],[-11.141,-46.276,1.895,.274,0,'dress'],
 [-9.208,-46.276,1.883,.303,0,'dress'],[-7.268,-46.276,1.891,.299,0,'dress'],
 [-3.94,-46.133,3.498,.64,0,'wares',0],[-.402,-46.097,2.637,.608,0,'bag',3]]
runs(urban,uo,-1,2.88,22.283,['wall','mix','bay','art','stack','bay','wall'])
runs(urban,uo,1,2.838,23.411,['art','bay','rail','bag','glass','bay','mix','wall'],1)
runs(urban,uo,1,23.579,44.797,['stack','wall','art','rail','bay','shoe','glass','bag'])
for(let [x,z,w,a,k,j]of [[-2.932,-23.354,4.932,pi,'wall',3],[-8.672,-23.356,5.391,pi,'bay',4],[-11.59,-28.839,4.003,-P,'bag',1],[-11.557,-32.194,2.398,-P,'glass',0],[-14.834,-35.187,2.177,pi,'wares',2],[-16.743,-37.403,4.36,-P,'wares',3],[-16.766,-42.346,4.517,-P,'art',4]])uo.push([x,z,w,.684,a,k,j])

function steelAndGlass(q,l,u){
 let {w,entry,width}=u
 // Steel portals at the door jambs and two outer edges. Keep panes
 // recessed so the shadows survive at all three detail levels.
 const a=entry-width*.5,b=entry+width*.5,h=3.55,frame=[0.113,a,b,w-.112]
 entryPair(q,l,u,h,steel,-.338,chrome,false,2.777)
 for(let [x,X]of [[.17,a-.043],[b+.043,w-.162]]){
  casement(q,l,x,X,.209,h,2,blackened,-.301,.174,0,.307)
  wall(q,x,X,0,.223,steel,M.METAL,.413,-.107)
 }
 panel(q,l,0,w,h,7.374,0xc5c4b6,M.STAINED,1.246,-.061)
 for(let x of frame){
  q.box(x,3.788,-.032,.179,7.576,.527,steel,M.METAL)
  q.box(x,3.761,.277,.271,7.518,.081,blackened,M.METAL)
  q.beam([x,5.19,.316],[x,h,1.718],.143,.191,blackened,M.METAL)
  q.box(x,h,.939,.182,.162,1.778,steel,M.METAL)
  q.box(x,5.17,.32,.261,.361,.119,cinder,M.METAL)
  if(l)for(let j=0;j<9;j++)q.disk(x,.467+j*.811,.327,.03,.03,alum,M.METAL,7)
 }
 for(let y of [3.526,5.233,7.469])rail(q,0,w,y,.468,.168,steel,.072)
 rail(q,0,w,h,.171,.17,blackened,1.734)
 for(let i=0;i<3;i++){
  const x=frame[i],X=frame[i+1],r=(X-x)*.5
  q.box(x+r,h+.045,.943,r*2-.1,.045,1.412,0x92a29f,M.GLAZE)
  for(let a of [1/3,2/3])q.box(x+a*r*2,4.879,.081,.059,4.987,.277,steel,M.METAL)
  if(l){
   for(let j=0;j<=6;j++)q.box(x+.071+(X-x-.141)*j/6,h-.022,.924,.028,.067,1.522,cinder,M.METAL)
   for(let j=1;j<=2;j++)q.pole(x+(X-x)*j/3,.885,3.449,.062,.089,glow,M.GLOW)
  }
 }
 letters(q,6.073,3.84,1.761,6.685,.382,'URBAN OUTFITTERS',milk,'Sans',713,3,true,.061)
 if(!l)return
 for(let x of [4.906,7.128])q.box(x,3.713,1.7,.034,.374,.074,steel,M.METAL)
 for(let x of [3.417,8.846])sconce(q,l,x,2.764,-.088,.319,cinder)
 for(let j=0;j<3;j++)for(let i=0;i<7;i++){
  let a=frame[j]+(frame[j+1]-frame[j])*(i+.5)/7
  q.box(a,6.381,.093,.017,1.997,.029,0x67594f,M.METAL)
 }
}
function lp(p,l,w,d,index){
 casework(p,w,.737,d,teak,M.MAPLE,steel)
 const n=Math.max(1,Math.floor(w/.473)),k=w/n
 for(let i=0;i<n;i++){
  const q=p.sub(k*(i+.5-n*.5),-.113,0,.741)
  for(let s of [-1,1])q.box(s*(k-.029)*.5,.121,.112,.023,.242,d-.143,teak,M.PLANK)
  const c=wind[(i+index)%wind.length]
  for(let j=0;j<(l===2?9:4);j++)q.box(0,.194,j*.045-.212,k-.051,.372,.043,lace[(i*3+j)%lace.length],M.MATTE)
  q.box(0,.204,.212,k-.058,.399,.035,c,M.MATTE)
  q.disk(0,.205,.241,.156,.156,black,M.MATTE,14)
  q.disk(0,.205,.247,.076,.076,knit[(i+3)%knit.length],M.MATTE,11)
  q.disk(0,.205,.25,.012,.012,milk,M.MATTE,7)
 }
 sign(p,0,.541,d*.5+.019,w*.482,.142,'VINYL',cream,'Sans',727,6)
}
function industrial(q,l,u){
 steelAndGlass(q,l,u)
 const {w,d,p}=u,T=5.574
 slab(q,p,T,.162,cinder,M.METAL,0x7c7568,0x6b6359)
 for(let i=1;i<p.length;i++){
  let [x,z]=p[i],[X,Z]=p[(i+1)%p.length]
  let f=q.sub(X,Z,Math.atan2(z-Z,x-X)),a=Math.hypot(X-x,Z-z)
  wall(f,0,a,0,5.614,i%3===2?0x927158:i%2===0?chalk:brick,i%3===2?M.PLANK:i%2===0?M.STUCCO:M.BRICK,.167,.166)
  rail(f,0,a,.132,.096,.265,steel,.201)
  if(l){
   rail(f,0,a,3.248,.245,.189,teak,.259)
   rail(f,0,a,4.996,.149,.202,steel,.242)
   if(a>10){
    for(let x1=2.469;x1<a-.111;x1+=4.917)f.box(x1,2.824,.271,.162,5.538,.206,steel,M.METAL)
   }
  }
 }
 if(!l)return
 goods(q,l,uo,indie,(p,w,d,k,i)=>{
  if(k==='record')lp(p,l,w,d,i)
  else if(k==='wares')library(p,l,w,d,2.689,teak,ink,i)
  else if(k==='sofa'){
   sofa(p,l,w-.288,spruce)
   boxRug(p.sub(0,.886),4.866,4.073,cognac,cream)
  }else if(k==='pottery'){
   rounded(p,.037,.328,w,d,.153,teak,M.PLANK)
   for(let j=0;j<4;j++)crock(p.sub((j-1.5)*.368,sin(j)*.156,0,.368),[milk,brick,spruce,steel][j],l,1.356+.403*cos(j))
  }else if(k==='bed'){
   p.box(0,.231,0,w,.451,d,teak,M.PLANK)
   p.box(0,.588,-1.427,w,.946,.181,steel,M.PLANK)
   p.box(0,.512,0,w-.126,.244,d-.073,chalk,M.FABRIC)
   p.box(0,.666,.385,w+.04,.098,d-.808,0x9ba58f,M.FABRIC)
   for(let i of [-1,1]){
    p.box(.568*i,.738,-.924,1.01,.209,.656,cream,M.FABRIC)
    p.box(.516*i,.794,-.731,.638,.19,.499,lace[i===1?1:5],M.FABRIC)
   }
   for(let i=0;i<4;i++)p.box(0,.737,1.049+.11*i,w+.088,.087,.109,i%2?0xd8b879:brick,M.FABRIC)
  }else if(k==='jeans'){
   casework(p,w,.682,d,teak,M.PLANK,steel)
   const R=rng(455)
   for(let i=-5;i<=5;i++)for(let j of [-1,1])stack(p.sub(i*.469,.308*j,0,.689),denim[(i+6)%denim.length],l,R,4)
   placard(p.sub(0,.449,0,1.038),l,.568,.359,'DENIM',steel,cream)
  }else return false
  return true
 })
 for(let j=0;j<10;j++){
  let z=-2.311-j*4.614,x=z> -22.778?.185:z> -34.566?-11.928:-17.085
  q.box((w+x)*.5,5.183,z,w-x,.441,.201,steel,M.METAL)
  q.box((w+x)*.5,4.99,z,w-x,.088,.404,cinder,M.METAL)
  for(let i=x+1.579;i<w-1.018;i+=3.751)lantern(q,l,i,z,3.293+j%3*.177,T,.366,steel,0xf8deb2)
 }
 for(let x of [1.841,5.766,10.31]){
  q.pipe([x,4.338,-.292],[x,4.338,.281-d],.201,alum,M.METAL,.201,9)
  for(let z=-1.89;z>-d+.349;z-=2.321)q.pipe([x,4.337,z],[x,4.337,z-.073],.218,steel,M.METAL,.218,9)
 }
 for(let x of [2.983,9.235,-3.772,-8.687,-13.264])runway(q,l,x,x< -11?-35.1:x<0?-23.823:-2.151,x,-45.813,3.91,x<0?9:21,iron)
 ticket(q,l,-40.715,5.199,2.147,'CHECKOUT',cognac,steel,5.639)
 ticket(q,l,-35.82,-5.071,2.514,'MUSIC',spruce,steel,5.639)
 ticket(q,l,-45.202,-11.198,3.078,'FITTING ROOMS',blue,steel,5.574)
 for(let [x,z,i]of [[-11.257,-38.016,0],[-4.906,-33.982,1],[2.035,-24.774,3],[9.627,-4.699,1]]){
  let p=q.sub(x,z)
  p.pole(0,0,3.117,2.153,.014,steel,M.METAL)
  leafPot(p.sub(0,0,0,2.889),l,.881,0xb78041)
 }
 for(let i=0;i<10;i++)q.box(5.204+i*.191,4.171,-46.273,.059,1.117,.041,steel,M.METAL)
}
const ink=blackened,iron=steel
export function cornerUrban(plan){
 let lamps=rowLamps(urban,[2.197,6.184,9.943],-2.793,W-1.87,4.82,3.884,1.015)
 for(let x of [-2.533,-7.477,-12.37])for(let z=x< -10?-37.072:-25.172;z> -46;z-=4.773)lamps.push([x,z,3.815,.916])
 fitOut(plan,urban,industrial,uo,[
  [2.011,-4.592,-1.098,29],[10.387,-6.739,1.431,34],[8.924,-5.017,-1.191,22],[1.64,-7.536,-2.96,25],
  [4.325,-10.151,1.519,26],[7.693,-12.738,1.693,35],[6.146,-16.488,3.016,30],[3.382,-16.639,1.719,36],
  [7.691,-20.424,1.506,22],[9.084,-24.617,-1.447,23],[2.308,-23.132,.365,21],[.207,-27.046,-.114,38],
  [-4.34,-27.914,-2.865,31],[-10.398,-27.391,1.167,30],[-5.662,-31.642,1.62,22],[-1.597,-32.863,-1.419,33],
  [6.523,-31.599,-2.7,28],[9.294,-34.013,1.308,26],[.765,-36.277,1.057,27],[-5.223,-37.497,.436,29],
  [-14.786,-39.219,1.836,31],[-3.45,-41.015,.327,21],[-11.342,-44.645,-1.737,30],[4.069,-39.772,3.038,29],
  [3.796,-42.026,.096,23,spruce],[5.559,-41.964,.182,25,blackened],[7.977,-39.459,-1.466,36]],lamps,M.CONCRETE,0xb4aba0,{flags:0})
 const f=urban.q
 plan.nav.push(g=>barrier(g,f,[...urban.p.slice(1),urban.p[0]],.171))
}
