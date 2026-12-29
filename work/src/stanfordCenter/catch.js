// 711. The Fish Bar occupies the long wall on the car-park side. A
// second counter faces the bar across a long patterned communal table.
// Two patio doors, pointed corner and short service return share a plan.
import {M,pi,sin,cos,rng} from '../palette.js'
import {sign} from '../atlas.js'
import {lamp} from '../stanfordMall/retail.js'
import {patio} from '../stanfordMall/table.js'
import {bottle} from '../stanfordMall/merch.js'
import {shaker} from '../barWork.js'
import {install} from './structures.js'
import {lamps,sides} from './promenade.js'
import {meals,chopsticks,tumbler,tableBlock} from './dining.js'
import {pacific as u} from './gPlan.js'
import {bend,catchWalk,catchExterior,streetMarket} from './marketFacade.js'

const q=u.q,P=pi/2,sand=0xd2b48b,teak=0xb27b4e,white=0xf6efdc,ochre=0xd19b39,brass=0x976f49
const pale=0xd6dfd9,ink=0x293837,blue=0x718a9c,horizon=0xb5cad6,jade=0x365151
function bowl(p,l,full,seed){
 p.pole(0,0,0,.019,.117,pale,M.GLAZE,.167,14)
 if(full){
  const R=rng(seed)
  p.pole(0,0,.018,.072,.082,0x4d728a,M.GLAZE,.138,13)
  p.pole(0,0,.092,.003,.136,0xf7efe0,M.GLAZE,.144,13)
  for(let j=0;j<(l>1?24:13);j++){
   const w=j*2.399,v=.103*Math.sqrt((j+1)/(l>1?24:13))
   const f=p.sub(sin(w)*v,cos(w)*v,w)
   if(sin(w)>.024)f.box(0,R.b(.107,.116),0,.041,.029,.03,R.pick([0xc65049,0x963741,0xeb8760]),M.GLAZE)
   else f.ball(0,R.b(.105,.118),0,.023,R.pick([0x538544,0x81ac41,0xd8d376,0xffc45b]),M.MATTE,.013,.026,6)
  }
  if(l===2)for(let j=0;j<7;j++)p.pole(R.b(.012,.092),R.b(-.069,.066),.131,.004,.008,0x65812e,M.MATTE,.006,6)
 }
 chopsticks(p.sub(.049,.007),teak)
 tumbler(p,-.198,.079,0x9dafa1)
 p.box(-.028,.01,-.158,.218,.018,.045,white,M.FABRIC)
}
function wicker(f,l,d){
 const n=l===2?19:l?14:7
 f.pole(0,0,.227,d-.222,.013,ink,M.METAL,.014,5)
 f.ball(0,.184,0,.171,0xffe5ac,M.GLOW,.179,.164,7)
 for(let j=0;j<n;j++){
  const p=f.sub(0,0,j*2*pi/n)
  let a=[.352,0,0]
  for(let [x,y]of [[.366,.201],[.327,.467],[.201,.566],[.046,.615]]){
   p.pipe(a,[x,y,0],.014,sand,M.MAPLE,.014,4,false)
   a=[x,y,0]
  }
  if(l)for(let [x,y]of [[.359,.014],[.362,.159],[.357,.279],[.344,.366],[.288,.499]]){
   p.pipe([x,y,0],[x*cos(2*pi/n),y,x*sin(2*pi/n)],.011,sand,M.MAPLE,.011,4,false)
  }
 }
}
function trellis(plan,x,z,w,d,n){
 const t=q.sub(x,z)
 install(plan,t,(p,_,l)=>{
  for(let s of sides)p.box(0,3.535,s*d/2,w,.187,.168,teak,M.MAPLE)
  for(let j=0;j<n;j++){
   let b=w/n,X=(j+.5-n/2)*b
   p.box(X-b*.5,3.525,0,.13,.168,d,teak,M.MAPLE)
   if(l)for(let s of sides){
    for(let h of sides)p.beam([X,3.514,s*d/2],[X+h*b/2,3.514,0],.093,.124,sand,M.MAPLE)
    for(let k=1;k<4;k++)p.box(X+s*b*k/8,3.552,0,.065,.097,d*(1-k*.25),teak,M.MAPLE)
   }
   if(j%2===0)for(let s of sides)p.box(X,4.529,s*d*.49,.044,2.104,.044,ironColor,M.METAL)
   wicker(p.sub(X,0,0,2.287),l,1.251)
  }
  p.box(w/2,3.525,0,.142,.166,d,teak,M.MAPLE)
 },0,w/2+2.411)
 for(let i=0;i<n;i++)lamp(plan,t,(i+.5-n/2)*w/n,0,3.38,.953)
}
const ironColor=0x33312e
function tile(p,l,w){
 const n=Math.round(w/.348),d=w/n
 p.box(0,.513,-.083,w,.913,.127,0xece2cd,M.GLAZE)
 if(!l)return
 for(let j=0;j<n;j++){
  const x=(j+.5)*d-w/2
  for(let k=0;k<3;k++){
   const y=.08+(k+.5)*.279,a=blue+(k%2?0x80704:0),b=horizon
   for(let s of sides){
    const g=s*((j+k)%2?1:-1)
    const A=p.p(x-.132,y+g*.121,0),B=p.p(x,y,.002),C=p.p(x+.132,y+g*.121,0)
    p.b.tri(...(g>0?[A,B,C]:[C,B,A]),s>0?a:b,M.GLAZE)
   }
  }
 }
}
function stool(f,l){
 f.box(0,.635,0,.421,.061,.409,0xe1ccb1,M.FABRIC)
 for(let s of sides){
  f.beam([s*.226,.008,.218],[s*.184,.618,.149],.024,.024,white,M.METAL)
  f.beam([s*.229,.008,-.203],[s*.178,.921,-.241],.029,.031,white,M.METAL)
  if(l)f.box(s*.206,.268,0,.022,.021,.438,white,M.METAL)
 }
 f.box(0,.252,.17,.43,.025,.024,white,M.METAL)
 f.box(0,.904,-.233,.423,.186,.049,0x805835,M.MAPLE)
}
function counter(plan,x,z,a,w,n,guests,island=false){
 const f=q.sub(x,z,a)
 tableBlock(plan,u,f,w,island?1.291:.907)
 install(plan,f,(p,_,l)=>{
  p.box(0,.976,0,w,.106,island?1.276:.914,island?ink:sand,island?M.GLAZE:M.TRAVERTINE)
  if(!island){
   p.box(0,.515,-.127,w,.917,.594,teak,M.MAPLE)
   tile(p.sub(0,.218),l,w)
   p.box(0,.899,.342,w,.025,.069,0xffeac3,M.GLOW)
   if(l)for(let i=0,m=Math.ceil(w/.577);i<m;i++)p.box((i+.5-m*.5)*w/m,.475,-.425,w/m-.015,.882,.034,0x737268,M.METAL)
  }else{
   for(let j of [-1,0,1])p.box(j*w*.427,.49,0,.131,.944,1.106,ink,M.METAL)
   if(l)for(let j=0;j<n;j++)for(let s of sides){
    const X=(j+.5-n*.5)*w/n
    for(let k=0;k<3;k++){
     p.beam([X-.337,1.031,s*.212*k/3],[X-.066,1.031,s*(.136+.212*k/3)],.015,.004,white,M.MATTE)
     p.beam([X-.069,1.031,s*(.136+.212*k/3)],[X+.191,1.031,s*.212*k/3],.015,.004,white,M.MATTE)
    }
   }
  }
 },0,w/2+1.116)
 for(let s of island?sides:[1])for(let j=0;j<n;j++){
  const X=(j+.5-n*.5)*w/n
  const t=f.sub(X,s*(island?1.013:.818),s===1?pi:0)
  tableBlock(plan,u,t,.463,.481,.014,true)
  const k=guests[(s===1?0:n)+j]
  if(k)plan.seat(t,k,{foot:.216,raise:.202,bench:true})
  install(plan,t,(p,_,l)=>{
   stool(p,l)
   if(l)bowl(p.sub(0,.563,0,1.035),l,k,j+.6)
  },0,1.176)
 }
}
function herbs(f,l,w){
 f.box(0,0,0,w,.274,.393,teak,M.MAPLE)
 const R=rng(f.x+f.z)
 for(let x of [w*.5-.11,.12-w*.5])f.box(x,1.017,0,.063,2.175,.403,ink,M.METAL)
 f.box(0,-.141,0,w-.227,.026,.158,0xffe1b3,M.GLOW)
 for(let i=0;i<w/.232;i++){
  const p=f.sub(-w*.5+(i+.42)*.229,.093,0,.146)
  p.ball(0,.024,.104,.172,R.pick([0x73833d,0x627430,0x364731]),M.SHRUB,.181,.178,7)
  if(!l)continue
  for(let j=0;j<6;j++){
   const z=j*.136,w=R.b(-.139,.121)
   p.ball(w,.102-z,.163+R.b(-.079,.123),.081,R.pick([0x47612e,0x697c41,0x8a9c3c]),M.SHRUB,.126,.061,6)
  }
 }
}
function pass(plan){
 const back=q.sub(9.209,-4.689,-P)
 tableBlock(plan,u,back,8.819,1.483)
 install(plan,back,(p,_,l)=>{
  p.box(0,2.766,-.573,8.836,5.89,.544,jade,M.TILE)
  p.box(0,.455,.141,8.784,.887,1.123,teak,M.MAPLE)
  p.box(0,.932,.139,8.831,.078,1.219,sand,M.TRAVERTINE)
  p.box(0,1.982,.128,5.193,1.986,.056,ink,M.METAL)
  for(let j=0;j<4;j++){
   const Y=1.011+j*.479
   p.box(.016,Y,.317,5.216,.042,.455,brass,M.METAL)
   p.box(.016,Y+.359,.41,5.036,.026,.188,0xffde99,M.GLOW)
   if(l)for(let i=0;i<(l===2?27:15);i++){
    const v=p.sub((i-(l===2?13:7))*4.89/(l===2?26:14),.51,0,Y+.025)
    const R=rng(i+2.518*j)
    bottle(v,R.pick([0x716440,0xd09641,0x566151,0x997445,0x5f4e36]),l,R.b(1.218,1.727),2,ironColor)
    if(l>1)v.box(0,.102,.052,.092,.083,.017,white,M.MATTE)
   }
  }
  for(let s of sides){
   p.box(s*3.511,1.761,.081,1.454,1.527,.038,ink,M.METAL)
   p.box(s*3.511,3.019,.226,1.581,.971,.159,ironColor,M.METAL)
   for(let i=0;i<4;i++){
    p.box(s*3.51,1.173+i*.267,.339,1.409,.029,.677,teak,M.MAPLE)
    for(let j=-1;j<=1;j++)p.pole(s*3.501+j*.38,.432,1.185+i*.267,.146,.139,white,M.GLAZE,.163,10)
   }
  }
 },null,5.298)
 const fish=q.sub(14.057,-.435,pi)
 tableBlock(plan,u,fish,5.994,.588)
 install(plan,fish,(p,_,l)=>{
  p.box(0,.483,0,5.993,.936,.584,teak,M.MAPLE)
  p.box(0,.961,0,6.021,.086,.653,pale,M.TRAVERTINE)
  p.box(-1.231,2.123,.016,1.655,.844,.146,ink,M.METAL)
  sign(p,-1.217,2.155,.099,1.279,.374,'Fish Bar',0x6dbefb,'Snell Roundhand',558,0,true,true)
  for(let X of [-2.097,-.367])p.box(X,1.777,0,.084,1.554,.166,sand,M.MAPLE)
  p.box(-1.229,1.429,0,1.663,.052,.624,sand,M.MAPLE)
  if(l)for(let i=0;i<9;i++){
   const x=i*.339-.211
   p.pole(x,0,1.009,.165,.126,jade,M.GLAZE,.161,11)
   p.ball(x,1.165,0,.119,i%3?0xd2ac45:0x80964e,M.MATTE,.086,.104)
  }
 },null,3.446)
 const station=q.sub(10.751,-5.023,P,3.389)
 install(plan,station,(p,_,l)=>herbs(p,l,7.634),null,4.224)
 install(plan,q.sub(14.699,-2.268,0,3.388),(p,_,l)=>herbs(p,l,5.029),null,3.037)
 const wall=q.sub(9.18,-11.314)
 tableBlock(plan,u,wall,.397,4.346)
 install(plan,wall,(p,_,l)=>{
  p.box(0,2.719,0,.397,5.799,4.355,white,M.TILE)
  const a=p.sub(.207,0,-P)
  a.box(-.43,1.145,0,1.349,2.28,.126,teak,M.PLANK)
  a.box(.061,.994,.143,.036,.548,.064,brass,M.METAL)
  sign(a,-.437,1.577,.077,.891,.111,'KITCHEN',white,'Sans',562,1)
 },0,2.694)
 counter(plan,11.687,-5.856,-P,5.054,6,[24,32,0,0,30,33])
 counter(plan,15.006,-2.312,pi,5.456,6,[35,25,33])
 plan.stand(q.sub(10.566,-5.183),shaker,ink,true)
 plan.stand(q.sub(14.994,-1.267,-P),46,white)
}

function banquettes(plan){
 const t=q.sub(20.108,-12.544)
 tableBlock(plan,u,t,9.894,.93)
 install(plan,t,(p,_,l)=>{
  p.box(0,.223,0,9.888,.415,.891,teak,M.MAPLE)
  p.box(0,.426,.189,9.893,.091,.525,sand,M.FABRIC)
  p.box(0,.811,-.186,9.851,.749,.214,white,M.FABRIC)
  if(l)for(let k=0;k<49;k++){
   const x=(k-24)*.201
   for(let s of sides)p.beam([x+s*.068,.499,-.073],[x-s*.043,1.172,-.071],.066,.016,ochre,M.FABRIC)
  }
  p.box(0,1.219,-.181,9.952,.08,.279,teak,M.MAPLE)
  p.box(0,1.644,-.17,9.954,.113,.128,teak,M.MAPLE)
  for(let j=0;j<=9;j++){
   let x=(j-4.5)*1.078
   p.box(x,1.409,-.172,.054,.451,.11,sand,M.MAPLE)
   if(j<9)for(let d of sides)p.beam([x+.549+d*.51,1.268,-.172],[x+.549-d*.512,1.576,-.172],.038,.041,sand,M.MAPLE)
  }
  p.pole(-.273,-.05,.204,5.45,.262,white,M.STUCCO,.277,16)
 },0,5.442)
 meals(plan,u,[[16.551,-11.397,0,1.441,[24,29,26],-1],[18.802,-11.397,0,1.385,[],-1],[21.365,-11.397,0,1.282,[33,25,21,32],-1],[23.79,-11.396,0,1.311,[],-1]],{dish:bowl,wood:teak,seatColor:white})
}
function welcome(plan){
 const p=bend.sub(7.856,-1.553)
 tableBlock(plan,u,p,1.775,.653)
 install(plan,p,(f,_,l)=>{
  f.box(0,.496,0,1.744,.997,.662,0x496373,M.MAPLE)
  f.box(0,1.022,0,1.819,.062,.724,sand,M.MAPLE)
  sign(f,0,.717,.339,1.414,.243,'Pacific Catch',white,'Snell Roundhand',657,0)
  for(let i=0;i<7;i++)f.box(-.419,1.061+i*.014,.024,.49,.012,.311,i%2?teak:white,M.MATTE)
  f.box(.486,1.147,0,.241,.191,.167,ink,M.METAL)
  f.box(.489,1.246,.088,.374,.234,.055,ink,M.METAL)
 },0,1.293)
 plan.stand(p.sub(.153,-.814,P),44,ink)
}
function rafters(plan){
 install(plan,q.sub(19.573,-6.618),(p,_,l)=>{
  for(let z of [-4.226,4.126]){
   p.pipe([-9.621,4.9,z],[7.041,4.9,z],.214,white,M.METAL,.214,l?12:6)
   for(let x of [-8.03,-3.392,1.813,6.471]){
    p.pole(x,z,4.431,.341,.166,white,M.METAL,.163,9)
    p.pole(x,z,4.379,.061,.228,white,M.METAL,.233,12)
    if(l)for(let j=0;j<4;j++)p.pole(x,z,4.371+.009*j,.014,.094+.033*j,0xb3afa0,M.METAL,.094+.033*j,10)
   }
  }
  for(let i=0;i<9;i++){
   const x=i*2.091-9.423
   p.box(x,5.414,0,.173,.359,13.141,white,M.STUCCO)
   if(l)for(let s of sides)p.beam([x,5.441,0],[x,5.033,s*6.347],.118,.127,white,M.METAL)
  }
  p.box(.52,3.133,-6.661,20.945,.132,.133,teak,M.MAPLE)
  if(l)for(let j=1;j<17;j++)
   p.box(.519,3.216+j*.131,-6.665,20.927,.019,.133,0xc3bba8,M.MAPLE)
  for(let x of [-7.876,-4.816,6.596,9.216]){
   p.box(x,1.837,-6.614,2.123,2.14,.198,teak,M.MAPLE)
   p.box(x,1.839,-6.492,1.891,1.933,.067,0x8a8f83,M.MIRROR)
   for(let s of sides){
    p.box(x+s*.362,1.844,-6.413,.053,1.938,.093,teak,M.MAPLE)
    p.box(x,1.83+s*.319,-6.416,1.903,.054,.095,teak,M.MAPLE)
   }
  }
 },0,13.162)
}
export function pacificCatch(plan){
 rafters(plan)
 streetMarket(plan)
 catchExterior(plan)
 catchWalk(plan)
 pass(plan)
 banquettes(plan)
 welcome(plan)
 trellis(plan,19.519,-7.531,8.811,2.179,4)
 trellis(plan,26.071,-7.68,4.324,2.159,2)
 counter(plan,19.739,-7.595,0,6.711,8,[31,29,0,26,27,0,0,25,0,29,35,0,0,0,23,24],true)
 const rows=[
  [14.227,-5.123,.741,.919,[32,28],0,true],[14.108,-8.543,-.812,.928,[],0,true],
  [11.702,-10.767,0,1.377,[24,31,32]],[14.193,-11.369,0,.884,[]],
  [16.589,-4.514,P,1.28,[]],[19.625,-4.371,P,1.283,[21,34,24]],
  [22.407,-4.218,.672,.814,[28,32],0,true],[25.226,-4.656,P,1.327,[24,21]],
  [21.448,-1.405,0,1.344,[21,30]],[23.789,-1.401,0,1.397,[]],[26.149,-1.403,0,1.346,[24,32,31]],
  [25.668,-7.503,P,1.318,[26,29,31]],[26.798,-10.012,0,1.38,[]],[26.879,-12.817,.764,.877,[29,32],0,true],
  [29.793,-12.864,-.744,1.258,[24,23]],[29.884,-9.712,.682,.832,[],0,true],
  [28.932,-4.198,-.853,.854,[21,26],0,true],[30.904,-5.679,.623,.881,[],0,true]
 ]
 meals(plan,u,rows,{dish:bowl,wood:0x9b633f,seatColor:white})
 meals(plan,{name:u.name,q:bend},[[2.464,1.59,0,1.344,[33,22,29]],[5.368,1.591,0,1.335,[]]],{dish:bowl,style:patio,wood:teak})
 lamps(plan,u,[[13.392,-1.659,27.28,-1.659,7],[12.345,-5.066,28.932,-5.066,9],[11.457,-11.333,29.692,-11.333,9],[29.713,-9.366,34.652,-9.366,4]],5.614,.088,teak)
}
