// Site for Sore Eyes. Display cabinets behind glass on the left, wire
// pegs on the right. The island is a continuous, glass-topped counter,
// with narrower fitting stations at intervals on either side.
import {M,pi,TAU,sin,cos,rng} from './palette.js'
import {sign,pic} from './atlas.js'
import {glass} from './display.js'
import {silver} from './millwork.js'
import {framePair} from './university415Frames.js'
import {eyes,atPair,island460,ring460,mirrors460,rearDesk} from './university460Plan.js'
import {rowSide,fig} from './varsityPairRooms.js'

const white=0xf3f1ec,powder=0xe3e1d9,birch=0xd4ccb8,pearl=0xf6f5f1
const gray=0x54575d,dark=0x25272b,gilt=0xb38954,matte=0xd5d4ca
const steel=M.CHROME,metal=M.METAL,vinyl=M.VINYL,lacquer=M.GLAZE,sides=[-1,1]
const side=(f,s,d)=>rowSide(f,eyes,s,d)
const brands=[
 ['DITA','TOM FORD','Gucci','Maui Jim','CÉLINE','FENDI','Lafont','Bebe','Anna Sui','Alain Mikli'],
 ['LINDBERG','FLEXURE','FYSH','GANT','KATE SPADE','Modo','N.O.W.','Oakley','Nike','Guess Kids']
]
function displayWall(q,l,w,n,s,k){
 const closed=s<0
 const R=rng(109*q.x+63*q.z)
 q.box(0,1.134,.047,w,2.202,.091,white,M.MAPLE)
 q.box(0,.375,.185,w-.037,.595,.331,matte,vinyl)
 q.box(0,.699,.219,w,.068,.404,white,M.LIMESTONE)
 q.box(0,2.121,.152,w-.019,.276,.303,white,M.MAPLE)
 if(!l)return
 const section=w/n
 for(let j=0;j<n;j++){
  const a=q.sub((j+.5-n*.5)*section,0),name=brands[s>0?1:0][(j+k)%10]
  a.box(0,.371,.351,section-.013,.579,.034,white,vinyl)
  a.box(0,.622,.387,.126,.022,.047,silver,steel)
  a.box(0,1.341,.095,section-.088,1.216,.044,closed?0xc4c7c7:pearl,vinyl)
  a.box(0,1.98,.176,section-.105,.026,.196,0xfffaeb,M.GLOW)
  a.box(0,1.962,.257,.093,.031,.079,dark,metal)
  a.box(0,1.943,.258,.073,.009,.058,0xfff4df,M.GLOW)
  if(j===0||l===2)a.box(0,.78,.244,.299,.078,.027,white,vinyl)
  if(l===2||j===0)sign(a,0,.779,.26,.266,.058,name,dark,name==='Maui Jim'?'Script':'Sans',574,2)
  const batch=j+k,columns=section>.701?3:2
  const kind=R.pick([0,1,2,4,5,6,8,9])
  for(let i=0;i<columns;i++){
   const p=a.sub((i-(columns-1)*.5)*.209,0)
   if(!closed)p.pole(0,.209,.854,1.094,.006,silver,steel,.006,5)
   for(let m=0;m<6;m++){
    if(l<2&&m%2===1||R()<.066)continue
    const y=.918+m*.183,shades=closed&&(k<2||batch<5&&m%3||R()<.46)
    const t=p.sub(0,.242,0,y)
    if(!closed){
     t.box(0,.016,-.021,.009,.008,.074,silver,metal)
     t.box(0,.015,.012,.093,.009,.011,silver,steel)
    }
    const key=(m+k*23)*173+i*34+19*j
    framePair(t.sub(R.b(-.006,.006),R.b(.014,.029),R.b(-.071,.071),closed?.006:.014),l,key,shades,R()>.39?kind:-1)
   }
  }
  if(closed){
   for(let i=0;i<6;i++){
    const y=.914+.183*i
    a.box(0,y,.206,section-.039,.012,.183,0x630000,78)
    a.box(0,y,.299,section-.064,.009,.008,0xacc3be,steel)
   }
   glass(a,0,section-.052,.758,1.933,.315,.229)
   for(let i of sides)a.box(i*(section*.5-.035),1.341,.319,.048,1.226,.043,white,vinyl)
   a.pole(section*.419,.347,1.255,.136,.009,silver,steel,.009,6)
   a.box(0,1.923,.321,section-.051,.058,.041,white,vinyl)
  }
 }
 for(let i=0;i<=n;i++){
  const x=(i-n*.5)*section
  q.box(x,1.388,.164,.051,1.321,.323,white,vinyl)
 }
}
function endRack(p,l,s){
 p.box(0,1.329,.158,.454,1.261,.314,white,vinyl)
 if(!l)return
 for(let i=0;i<5;i++){
  const y=.839+.229*i
  p.box(0,y,.321,.401,.021,.159,powder,M.LIMESTONE)
  for(let j of sides)framePair(p.sub(j*.094,.364,.041*j,y+.011),l,514+j*8+i*33,s===1||i<2,i%2?0:2)
 }
}
function mirror(p,l){
 p.disk(0,1.379,.073,.294,.55,0xc5c6bd,steel,l?36:18)
 p.ring(0,1.379,.078,.294,.55,.013,dark,metal,l?36:18,0,TAU)
 p.ring(0,1.38,.083,.283,.536,.009,silver,steel,l?36:18,0,TAU)
 p.box(0,.618,.053,.511,.068,.099,white,vinyl)
}
function racks(f,l){
 for(let s of sides){
  for(let d of mirrors460)mirror(side(f,s,d),l)
  displayWall(side(f,s,1.286),l,1.934,2,s,0)
  displayWall(side(f,s,5.676),l,4.313,6,s,2)
  displayWall(side(f,s,9.828),l,1.694,2,s,8)
  endRack(f.sub(s*1.963,-3.372),l,s)
 }
 displayWall(side(f,1,11.978),l,2.438,3,1,5)
}
function computer(p,l,w=.446){
 const c=0xddd9cf
 p.box(0,.013,-.064,.214,.026,.193,silver,steel)
 p.beam([0,.026,-.111],[0,.235,-.035],.018,.132,silver,metal)
 p.box(0,.266,0,w,.318,.035,dark,metal)
 const back=p.sub(0,-.025,pi)
 back.front(0,.266,0,w-.009,.312,c,metal)
 back.disk(0,.28,.004,.016,.016,dark,M.MATTE,9)
 p.front(0,.277,.023,w-.018,.251,0x5d8291,M.GLOW)
 if(l){
  const s=w/.446
  p.front(0,.386,.026,.41*s,.024,white,M.MATTE)
  p.front(-.122*s,.26,.027,.144*s,.19,0xd2d5cc,vinyl)
  p.front(-.124*s,.306,.031,.07*s,.086,0x4a5142,M.GLASS)
  for(let i=0;i<6;i++)p.front(.076*s,.18+.032*i,.028,s*(.177+.021*cos(i)),.015,powder,M.MATTE)
  p.box(0,.013,.134,.298,.018,.118,powder,vinyl)
  for(let i=0;i<4;i++)p.box(.003,.021,.095+.024*i,.264,.006,.016,silver,metal)
 }
}
function fitting(p,l,i){
 const chrome=0xbdbeb9
 p.pole(0,0,0,.014,.095,chrome,steel,.088,14)
 p.pole(0,0,.011,.383,.009,silver,steel,.009,7)
 for(let s of sides){
  const q=p.sub(0,0,s===1?0:pi)
  q.disk(0,.402,.012,.111,.15,0xbac1bd,steel,l?22:10)
  q.ring(0,.402,.013,.107,.147,.012,silver,metal,l?22:10,0,TAU)
 }
 if(l){
  const q=p.sub(.254,.193,-.133)
  q.box(0,.012,0,.207,.024,.164,birch,M.FABRIC)
  framePair(q.sub(0,.018,0,.024),l,1066+i,false,i+4,gilt)
 }
}
function cases(f,l){
 const {from,to,w,top}=island460,c=(from+to)*.5,d=to-from
 const p=f.sub(0,-c)
 p.box(0,.34,0,w,.593,d,gray,metal)
 p.box(0,.039,0,w-.057,.082,d-.047,0x282629,metal)
 p.box(0,.64,0,w-.008,.022,d-.013,0x665a52,M.FABRIC)
 p.box(0,top-.009,0,w,.018,d,0x760000,78)
 for(let s of sides){
  const end=p.sub(0,d*.5*s,s>0?0:pi)
  glass(end,0,w,.651,top-.01,0,.394)
  end.front(0,.594,.006,w,.013,0x303136,metal)
  const side=p.sub(s*w*.5,0,-s*pi/2)
  glass(side,0,d,.644,top,0,.371)
  side.box(0,top-.009,0,d+.009,.018,.012,silver,metal)
 }
 if(!l)return
 for(let i=0;i<8;i++){
  const h=d/8,u=p.sub(0,(i-3.5)*h)
  u.box(0,.666,0,w-.033,.021,h-.026,i%3?0x403735:0x726358,M.FABRIC)
  for(let s of sides){
   u.box(s*(w/2-.007),.73,h*.5,.017,.179,.017,silver,metal)
   const tray=u.sub(s*.214,0,-s*pi/2,0)
   for(let j=-1;j<=1;j++){
    if(!j&&i%3===2)continue
    framePair(tray.sub(j*.184,.024,.02*cos(j),.678),l,381+j*4+i*17+s*9,i%3===1)
   }
  }
 }
 fitting(f.sub(0,-3.762,pi/2,top),l,0)
 fitting(f.sub(0,-6.691,-pi*.5,top),l,2)
 computer(f.sub(.024,-4.731,pi*.5,top),l)
 computer(f.sub(-.026,-7.819,-pi*.5,top),l)
 fig(p.sub(0,.037,0,top),l,125,.292,.282,0xc8c8bc)
}

function shore(n){
 // One drawing extends across three separated portrait panels.
 return pic('460 coast '+n,131,206,(g,w,h)=>{
  const R=rng(741),a=146
  const c=g.createLinearGradient(0,0,0,h)
  for(let [p,t]of [[0,'#4f8cca'],[.35,'#bbe1ed'],[.441,'#ddecf6'],[.446,'#3d86b8'],[1,'#135984']])c.addColorStop(p,t)
  g.fillStyle=c;g.fillRect(0,0,w,h)
  g.translate(-a*n,0)
  g.fillStyle='#748496'
  g.beginPath();g.moveTo(0,67);g.lineTo(51,79);g.lineTo(99,80);g.lineTo(146,92);g.lineTo(0,96);g.fill()
  for(let j=0;j<430;j++){
   g.fillStyle=R.pick(['#9bcbdd','#78b5cf','#5080ac'])
   g.fillRect(R()*a*3,94+R()*74,3+R()*18,.35+.92*R())
  }
  function land(x){return 158+21*sin(x/64)-.137*x}
  for(let i=0;i<3*a;i++){
   const y=land(i)
   g.fillStyle=R.pick(['#e6dfd2','#e1ecf0','#ecfafc']);g.fillRect(i,y-R()*5,1.1,h-y+57)
   g.fillStyle=R.pick(['#afa799','#aabca9','#809383']);g.fillRect(i,y+R()*5,1.1,h-y+7)
   g.fillStyle=R.pick(['#2f483b','#395d48','#415a3b']);g.fillRect(i,y+17+R()*7,1.1,h-y)
  }
  for(let j=0;j<1607;j++){
   const x=R()*a*3,y=land(x)+14+R()*97
   g.fillStyle=R.pick(['#192d2a','#436443','#52764b','#8e9c56','#6b8d68'])
   g.beginPath();g.arc(x,y,R()*4,0,TAU);g.fill()
  }
 })
}
function desk(f,l){
 const p=rearDesk(f),q=f.sub(-.713,-12.742)
 q.front(0,1.397,0,2.911,2.803,0xe1ded7,M.STUCCO)
 q.box(1.461,1.373,-.074,.098,2.769,1.359,white,M.STUCCO)
 q.box(0,.493,.274,2.679,.736,.558,powder,vinyl)
 q.box(0,.899,.287,2.742,.068,.615,pearl,M.LIMESTONE)
 p.box(0,.439,0,2.846,.862,.592,pearl,M.MAPLE)
 p.box(0,.894,0,2.912,.054,.643,white,M.LIMESTONE)
 p.box(0,.076,.295,2.821,.105,.018,0xb0a696,metal)
 const back=f.sub(0,-eyes.depth)
 back.box(1.374,1.069,.017,1.017,2.121,.041,birch,M.MAPLE)
 back.box(1.35,1.029,.051,.888,2.044,.043,powder,M.MAPLE)
 back.box(1.731,1.112,.109,.144,.037,.069,silver,steel)
 sign(back,1.351,1.709,.084,.722,.079,'OPTOMETRY',dark,'Sans',468,5)
 for(let [i,x]of [-.578,0,.578].entries()){
  q.box(x,1.603,.069,.496,.859,.092,0x574e44,M.MAPLE)
  sign(q,x,1.606,.122,.461,.806,shore(i),white,'Sans',515,1,true)
 }
 q.pipe([-1.139,2.513,.124],[1.427,2.513,.124],.192,0xd5d3ce,metal,.19,14)
 q.pipe([-1.148,2.517,.136],[-1.256,2.47,1.019],.181,0xd9d5cd,metal,.173,14)
 for(let i of [-1,0,1]){
  q.box(i*.834,2.505,.309,.384,.158,.071,white,metal)
  q.front(i*.834,2.517,.351,.361,.129,i?0x3c4246:0x9c9d97,metal)
  if(l===2)for(let j=-2;j<=2;j++)q.box(i*.834,2.514+j*.023,.359,.35,.006,.013,steelColor,metal)
 }
 if(!l)return
 for(let i=-2;i<=2;i++){
  const x=i*.515
  q.box(x,.494,.559,.504,.679,.022,white,vinyl)
  q.box(x,.802,.589,.089,.016,.061,silver,steel)
 }
 fig(q.sub(-1.062,.382,0,.935),l,1064,.477,.793,0x857560)
 computer(p.sub(.284,.094,pi+.303,.921),l,.477)
 const v=p.sub(-.447,.074,.041,.921)
 v.box(0,.056,0,.769,.112,.337,gray,metal)
 v.box(0,.109,.003,.724,.029,.305,0x918877,M.FABRIC)
 for(let x of [-.217,0,.217])framePair(v.sub(x,.079,-.223*x,.125),l,Math.floor(4981*x),x>0)
 const r=q.sub(.933,.441,0,.935)
 r.box(0,.133,0,.483,.244,.321,dark,vinyl)
 r.box(0,.224,-.027,.439,.134,.231,matte,metal)
 r.box(0,.179,.184,.346,.046,.104,white,M.FABRIC)
 if(l===2){
  for(let j=0;j<4;j++)q.box(-.641+j*.135,.983,.504,.101,.079,.089,[0xaca294,0xadab93,0x485764,0xab8497][j],vinyl)
  q.box(.082,.998,.452,.39,.123,.194,0x7f7370,metal)
  q.box(.093,1.083,.459,.391,.074,.177,gray,vinyl)
  q.box(.109,1.167,.471,.407,.107,.163,dark,M.MAPLE)
  for(let i=-1;i<=1;i++)q.box(.171,1.087+i*.082,.557,.22,.044,.016,white,M.FABRIC)
 }
}
const steelColor=0xbbbcb8
function pendants(f,l){
 for(let [i,x]of ring460.entries())for(let s of sides){
  const y=s>0?2.309:2.571,z=s>0?-1.344:-1.981,u=x+.118*s
  f.pole(u,z,y+.091,2.947-y,.0039,silver,steel,.0039,5)
  f.pole(u,z,3.004,.031,.038,gray,metal,.038,8)
  f.pole(u,z,y+.078,.064,.029,silver,steel,.026,9)
  f.ball(u,y,z,.047,0xfff5df,M.GLOW,.066,.047,l?9:6)
  if(!l)continue
  f.ball(u,y,z,.097,0x730000,78,.11,.097,l===2?15:8)
  f.ring(u,y,z,.096,.11,.004,silver,steel,17,0,TAU)
  const q=f.sub(u,z,.974)
  q.ring(0,y,0,.096,.11,.003,white,M.GLOW,14,3.914,5.254)
 }
}
export function site460(b,l){
 const f=atPair(b,eyes)
 racks(f,l)
 cases(f,l)
 desk(f,l)
 pendants(f,l)
}
