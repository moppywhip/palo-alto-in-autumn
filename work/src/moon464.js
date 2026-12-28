// The folded glazing leaves a small display area against each jamb.
// A dryer is visible in the left window and a tall planter in the right.
// Deeper into the narrow room the manicure tables stand opposite the
// massage chairs, leaving an aisle through to the treatment area.
import {M,pi,TAU,cos,sin,rng,tint} from './palette.js'
import {silver,iron} from './millwork.js'
import {tablet} from './display.js'
import {sign,pic} from './atlas.js'
import {vessel} from './ceramic.js'
import {atPair,moon,stations,cutting464,bench464,footSpa,atPolish} from './university460Plan.js'
import {rowSide,fig} from './varsityPairRooms.js'

const white=0xfaf0d9,cream=0xebd7be,oak=0xaa744a,cherry=0x713829,bronze=0x645041
const rose=0xca8b80,coal=0x333034,navy=0x253965,gold=0xd7b26b
const sides=[-1,1],wood=M.MAPLE,glaze=M.GLAZE,steel=M.CHROME,metal=M.METAL
const lacquers=[
 [0xf5dbcb,0xfee9d4,0xfbe6de,0xdaa495,0xf1ada0,0xc59072,0xeba395,0xdaa176],
 [0xedbeb8,0xf4a5a9,0xf6c0c8,0xc86f7e,0xeb818e,0xf39997,0xbd465b,0x9d3755],
 [0xc83b51,0xe8656a,0xb22d47,0xb23c49,0xd35656,0x961a38,0x9f2831,0x791831],
 [0x5c2645,0x801c3f,0x893e5e,0x640d26,0x9b2941,0x612041,0x53203c,0x542034],
 [0x503049,0x50495b,0x653866,0x7e6972,0x9a6584,0xbf8faa,0x986c82,0x524061],
 [0x233955,0x45736c,0x696e73,0x927353,0x8b7f59,0xabc7bb,0x523d78,0x21262d]
]
const side=(f,s,d)=>rowSide(f,moon,s,d)
function bottle(p,l,c,cork=coal,big=false){
 const w=big?.024:.021,h=big?.056:.041
 p.pole(0,0,.002,h,w,c,glaze,w-.002,l===2?7:5)
 p.pole(0,0,h,h-.006,w*.469,cork,glaze,w*.452,l===2?7:5)
 if(l===2&&big){
  p.pole(0,0,h-.006,.013,w-.001,gold,metal,w*.611,7)
  p.front(0,h*.515,w,.016,.018,white,M.MATTE)
 }
}
function colorBar(q,l,i){
 const R=rng(i+2814),W=1.56
 q.box(0,1.496,.057,W,.902,.116,cherry,wood)
 q.box(0,1.509,.115,W-.055,.828,.049,cream,M.MATTE)
 q.box(0,1.928,.073,W+.057,.056,.188,oak,wood)
 q.box(0,1.888,.138,W-.071,.021,.051,0xffe8c7,M.GLOW)
 const n=17
 for(let j=0;j<6;j++){
  const y=1.109+j*.126
  q.box(0,y,.142,W-.072,.019,.096,0x814830,wood)
  if(!l)continue
  for(let k=0;k<n;k++){
   if(R()<.066||l===1&&k%2===1)continue
   const a=q.sub((k-8)*.08+R.b(-.01,.01),.159+R.b(-.009,.006),0,y+.011)
   const c=lacquers[(i===1?5-j:j+i)%6]
   bottle(a,1,R.pick(c),i===2?white:coal)
  }
 }
}
function polishTable(q,l,i){
 const w=.913,H=.787
 q.box(0,H-.038,0,w,.076,.516,cream,M.LIMESTONE)
 for(let s of sides){
  q.box(s*.394,.361,0,.101,.718,.453,cherry,wood)
  q.box(s*.391,.048,0,.128,.093,.507,bronze,wood)
  q.box(s*.395,.644,0,.142,.149,.482,tint(cherry,1.335),wood)
 }
 q.box(0,H+.016,0,.481,.031,.382,white,M.FABRIC)
 q.ball(-.005,H+.057,-.071,.192,0xe4b3ad,M.FABRIC,.061,.074,11)
 q.pole(.326,0,H+.003,.037,.083,silver,steel,.074,11)
 q.pipe([.311,H+.017,0],[.321,1.227,0],.012,silver,steel)
 q.pipe([.316,1.221,0],[.167,1.336,0],.014,silver,steel)
 q.ball(.32,1.221,0,.027,bronze,metal)
 q.box(.089,1.331,0,.312,.061,.084,white,glaze)
 q.box(.076,1.297,0,.251,.014,.065,0xffecd8,M.GLOW)
 if(!l)return
 // A white cure lamp, the brush pot and a few bottles selected on the worktop.
 q.ball(-.334,.837,-.118,.106,white,glaze,.087,.107,12)
 q.box(-.334,.833,-.025,.134,.061,.04,0x454453,M.VINYL)
 q.front(-.334,.852,-.004,.071,.014,0x84a2d3,M.GLOW)
 const R=rng(i+783)
 for(let k=0;k<4;k++){
  const j=lacquers[(i*3+Math.floor(R()*2))%6]
  bottle(q.sub(-.399+k*.056,.168,R.b(-.14,.14),H),l,R.pick(j),coal,true)
 }
 q.pole(.358,-.128,H,.077,.027,tint(rose,1+i*.083),glaze,.034,8)
 if(l===2)for(let k=0;k<6;k++){
  const x=.359+R.b(-.034,.038),z=R.b(-.153,-.093)
  q.pipe([.355,.837,-.131],[x,.987,z],.004,R.pick([oak,silver,gold]),metal,.006,5)
 }
 for(let j=0;j<4;j++){
  const p=q.sub(.235+.011*j,.156,j*.245-.318)
  p.box(0,.807+j*.007,0,.143,.007,.021,j%2?0xcf99a1:white,M.FABRIC)
 }
}
function shampoos(q,l,seed){
 const R=rng(seed)
 for(let i=0;i<6;i++){
  const x=(i-2.5)*.096,c=R.pick([cream,white,0xbf686f,0xad8451,0xd5c0a4,0x526649])
  const h=R.b(.135,.208)
  q.pole(x,0,.002,h,.036,c,glaze,.031,7)
  q.pole(x,0,h,.037,.018,i%2?bronze:coal,metal,.016,7)
  if(l===2){
   q.front(x,h*.54,.036,.047,.064,white)
   q.front(x,h*.633,.038,.039,.014,gold)
   if(i%3===1)q.box(x,h+.039,.017,.016,.013,.049,coal,M.VINYL)
  }
 }
}
function salonMirror(p,l,i){
 p.box(0,1.492,.062,1.13,1.453,.107,cherry,wood,29)
 p.box(0,1.517,.116,1.012,1.318,.034,gold,metal,29)
 p.front(0,1.507,.139,.975,1.271,0xbbbcb7,steel)
 p.box(0,2.199,.112,1.12,.066,.116,oak,wood)
 p.box(0,2.161,.135,1.022,.033,.064,0xffe0ac,M.GLOW)
 p.box(0,.896,.087,1.336,.078,.196,cream,M.LIMESTONE)
 if(l){
  shampoos(p.sub(-.279,.123,0,.937),l,i+464)
  const q=p.sub(.384,.119,0,.941)
  q.box(0,.057,0,.153,.114,.104,oak,wood)
  for(let j=-2;j<=2;j++){
   q.beam([j*.021,.077,0],[j*.038,.237-.015*Math.abs(j),.018],.017,.013,j%3?coal:bronze,M.VINYL)
   q.ball(j*.038,.224,.014,.019,0x553837,M.MATTE,.039,.023,5)
  }
 }
}
function rollAway(f,l){
 const p=f.sub(-1.873,-4.507,-pi*.5)
 for(let s of sides)for(let t of sides){
  p.pole(s*.304,t*.19,.083,.827,.025,bronze,metal)
  p.ball(s*.304,.063,t*.19,.045,iron,M.VINYL,.058,.039,7)
 }
 for(let j=0;j<4;j++)p.box(0,.231+j*.215,0,.633,.136,.462,cherry,wood)
 if(l){
  p.box(0,.949,.007,.667,.043,.511,cream,M.LIMESTONE)
  shampoos(p.sub(0,-.081,0,.974),l,17448)
  p.box(.091,1.013,.122,.411,.081,.171,white,M.FABRIC)
  for(let j=0;j<4;j++)p.box(0,.223+j*.215,.244,.124,.02,.037,gold,metal)
 }
}

function washstand(f,l){
 const q=f.sub(-1.734,-7.18,-pi/2)
 q.box(0,.418,0,1.693,.808,.744,oak,wood)
 q.box(0,.804,.022,1.748,.071,.782,cream,M.LIMESTONE)
 for(let s of sides){
  q.box(.412*s,.436,.382,.798,.602,.037,cherry,wood)
  q.box(s*.077,.513,.421,.034,.133,.044,silver,steel)
 }
 q.box(0,1.478,-.352,1.659,1.244,.063,white,M.TRAVERTINE)
 vessel(q,0,.83,.091,.725,.174,.514,white,glaze,undefined,l===2?27:12)
 q.pole(-.012,-.183,.852,.279,.022,silver,steel)
 q.pipe([-.014,1.109,-.181],[-.012,1.117,.042],.024,silver,steel)
 q.pole(-.011,.04,1.087,.057,.026,silver,steel)
 if(l){
  q.box(0,1.649,-.219,1.587,.051,.194,oak,wood)
  shampoos(q.sub(.361,-.219,0,1.679),l,1487)
  for(let j=0;j<4;j++)q.box(-.486+.007*cos(j),.879+j*.085,.103,.269,.079,.381,white,M.FABRIC)
 }
}
function reception(f,l){
 const p=stations(f)
 p.box(0,.487,0,1.133,.969,.628,cherry,wood)
 p.box(0,.994,0,1.197,.057,.684,oak,wood)
 p.box(0,.121,.301,1.162,.166,.067,bronze,metal)
 p.front(0,.618,.322,1.006,.468,navy,M.MATTE)
 sign(p,-.135,.697,.33,.67,.161,'Beautiful',white,'Script',400,0)
 sign(p,.014,.533,.33,.885,.13,'Moon Salon',gold,'Fraunces',552,1)
 if(!l)return
 for(let x of [-.467,.467])p.box(x,.604,.328,.014,.469,.016,gold,metal)
 tablet(p.sub(0,0,pi-.116),-.177,-.059,1.024,l,2)
 p.box(-.157,1.044,.12,.263,.042,.204,coal,M.VINYL)
 p.box(-.162,1.067,.128,.236,.009,.182,white,M.FABRIC)
 p.box(-.219,1.074,.114,.011,.014,.173,navy,M.MATTE)
 for(let x of [-.472,-.41,-.348])bottle(p.sub(x,.191,0,1.023),l,lacquers[2][Math.floor((x+.49)*27)],coal,true)
 p.pole(.477,.196,1.022,.162,.077,gold,metal,.078,11)
 p.pole(.477,.196,1.089,.062,.078,rose,glaze,.078,11)
}
function window(f,l){
 const p=f.sub(1.532,-1.177,-.063)
 p.box(0,.386,0,.658,.751,.553,oak,wood)
 p.box(0,.726,0,.694,.089,.591,cherry,wood)
 p.box(0,.407,.278,.529,.497,.031,cherry,wood)
 fig(p.sub(0,0,0,.772),l,46384,.476,.889,0x794b35)
 if(!l)return
 // A flowering spray beside the taller indoor plant.
 const v=f.sub(1.174,-.993,0,.113)
 v.pole(0,0,0,.359,.098,0xa02038,glaze,.181,12)
 const R=rng(307)
 for(let j=0;j<7;j++){
  const a=TAU*j/7,x=cos(a)*R.b(.147,.257),z=sin(a)*R.b(.092,.153),h=R.b(.856,1.242)
  v.pipe([0,.299,0],[x,h,z],.006,0x4a602a,M.MATTE,.007,5)
  for(let i=0;i<3;i++){
   const p=v.sub(x+.031*i,z+.023*cos(i),i+1,h-.046*i)
   p.ball(0,0,0,.029,0xb13550,glaze,.031,.037,6)
   for(let k=0;k<4;k++)p.ball(.024*cos(k*pi*.5),.033*sin(k*pi*.5),.014,.018,0xbd4865,M.MATTE,.022,.012,5)
  }
 }
}
function backroom(f,l){
 const p=f.sub(0,-moon.depth)
 p.box(0,1.116,.058,1.31,2.224,.127,bronze,wood,29)
 p.box(.01,1.073,.137,1.148,2.127,.056,cherry,wood)
 p.front(0,1.694,.172,.744,.209,cream,M.MATTE)
 sign(p,0,1.694,.178,.636,.105,'Skin Care',bronze,'Fraunces',532,1)
 p.box(-.461,1.019,.204,.186,.048,.064,silver,steel)
 for(let s of sides){
  const q=p.sub(s*1.476,.859),c=s>0?oak:bronze
  q.box(0,1.156,0,1.243,2.297,1.952,c,wood)
  q.box(0,2.26,.044,1.31,.143,1.99,cherry,wood)
  q.box(0,1.509,.977,1.082,1.132,.072,cream,M.MATTE)
  for(let v of sides)q.box(v*.286,.48,.976,.556,.776,.044,cherry,wood)
  if(l){
   for(let j=0;j<4;j++){
    const y=.93+.284*j
    q.box(0,y,1.024,1.119,.029,.223,oak,wood)
    if(j%2===1)shampoos(q.sub(.131*s,1.067,0,y+.016),l,j+s*6)
    else for(let k=-1;k<=1;k++)for(let u=0;u<3;u++){
     q.box(.304*k+.009*cos(k+j+u),y+.048+.068*u,1.069,.256,.061,.136,u%2?cream:white,M.FABRIC)
    }
   }
  }
 }
 const c=side(f,1,12.141)
 c.box(0,1.166,.183,1.708,2.233,.381,oak,wood)
 c.box(0,1.37,.374,1.626,1.601,.056,cream,M.TRAVERTINE)
 c.box(0,1.863,.418,1.161,.247,.044,navy,wood)
 sign(c,0,1.857,.448,1.106,.144,'Beautiful Moon Salon',white,'Fraunces',566,3)
 for(let [i,t]of ['Hair • Nails','Wax • Threading','Facials','Eyelash Extensions'].entries()){
  sign(c,0,1.566-i*.216,.411,1.372,.096,t,bronze,'Sans',562,3)
 }
}
function blossom(i){
 // A small ink study of a flowering branch over three chair backs.
 return pic('464 petals '+i,185,203,(g,w,h)=>{
  const R=rng(654+i)
  g.fillStyle=['#d2b893','#e1c5a3','#dcc8a7'][i]
  g.fillRect(0,0,w,h)
  for(let k=0;k<730;k++){
   g.fillStyle=R.pick(['#f5dfbf','#dab99b','#caa278'])
   g.fillRect(R()*w,R()*h,1.1,.8)
  }
  g.fillStyle=i===1?'#e2917a':'#e4aa78'
  g.beginPath();g.arc([109,62,116][i],69,44,0,TAU);g.fill()
  function twig(x,y,a,n){
   const d=R.b(23,52),u=x+cos(a)*d,v=y+sin(a)*d
   g.beginPath();g.moveTo(x,y);g.lineTo(u,v)
   g.strokeStyle=R.pick(['#684836','#845539','#633c31'])
   g.lineWidth=.82+.91*n;g.stroke()
   if(n){
    twig(u,v,a+R.b(-.327,.381),n-1)
    twig(u,v,a+R.b(.297,1.228)*(n%2?1:-1),n-1)
   }else for(let j=0;j<4;j++){
    const U=u+R.b(-14,12),V=v+R.b(-11,14)
    g.fillStyle=R.pick(['#f8ebcf','#d48774','#cc5b61','#c9555b','#feeacd'])
    for(let k=0;k<5;k++){
     const v=k*TAU/5
     g.beginPath();g.arc(U+cos(v)*3.6,V+sin(v)*3.6,R.b(1.86,3.77),0,TAU);g.fill()
    }
    g.fillStyle='#944939';g.beginPath();g.arc(U,V,1.52,0,TAU);g.fill()
   }
  }
  twig(i===1?w+4:-5,h-.7,i===1?-1.857:-1.046,4)
 })
}
function receptionWall(f,l){
 const p=side(f,1,3.047)
 p.box(0,1.419,.046,1.398,.702,.098,cherry,wood)
 p.front(0,1.414,.099,1.322,.632,0xca9871,M.FABRIC)
 for(let i=-1;i<=1;i++){
  const q=p.sub(i*.426,.105)
  q.box(0,1.427,0,.375,.473,.041,oak,wood)
  q.front(0,1.427,.024,.339,.437,white,M.MATTE)
  if(!l)continue
  q.disk(.004,1.556,.026,.043,.039,gold,metal,11)
  q.front(0,1.471,.026,.228,.039,bronze,M.MATTE)
  for(let j=0;j<4;j++)q.front(0,1.417-j*.034,.026,j===3?.127:.254,.01,0x9a8576,M.MATTE)
 }
}
export function moon464(b,l){
 const f=atPair(b,moon)
 reception(f,l)
 receptionWall(f,l)
 window(f,l)
 for(let [i,d]of bench464.entries()){
  polishTable(atPolish(f,d),l,i)
  colorBar(side(f,1,d),l,i)
 }
 for(let [i,d]of cutting464.entries())salonMirror(side(f,-1,d),l,i)
 rollAway(f,l)
 washstand(f,l)
 for(let [i,d]of footSpa.entries()){
  const q=side(f,-1,d)
  q.box(0,1.298,.017,1.111,2.366,.053,cherry,wood)
  q.box(0,1.347,.059,1.004,2.04,.055,cream,M.FABRIC)
  q.box(0,2.253,.113,.774,.103,.119,bronze,metal)
  q.box(0,2.212,.157,.736,.043,.07,0xffdf9c,M.GLOW)
  if(!l)continue
  q.box(0,1.801,.096,.718,.794,.029,oak,wood)
  sign(q,0,1.798,.114,.677,.749,blossom(i))
 }
 backroom(f,l)
}
