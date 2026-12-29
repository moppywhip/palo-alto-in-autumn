// The 717 lease widens behind Wanpo. At the entrance you can watch
// noodles being made through the glass ahead of the open kitchen.
import {M,pi,sin,cos,tint,rng} from '../palette.js'
import {sign} from '../atlas.js'
import {glazing,tablet} from '../display.js'
import {bottle} from '../stanfordMall/merch.js'
import {letters,glow,black} from '../stanfordMall/shopfront.js'
import {lamp} from '../stanfordMall/retail.js'
import {outdoor,beech} from '../stanfordMall/table.js'
import {taro as u} from './gPlan.js'
import {halfRoof} from './melt.js'
import {pane,shell,lamps,shopDoor,visit,sides,paper} from './promenade.js'
import {cover} from './via.js'
import {install} from './structures.js'
import {meals,tableBlock,chopsticks,tumbler} from './dining.js'

const q=u.q,H=4.903,P=pi/2,oak=0xca914e,vin=0xac251a,iron=0x2b3034,ash=0x9e704b
const wall=0xc4bbac,copper=0xb17148,white=0xf7efe0,coal=0x332b28,steel=0x9d9f98,indigo=0x173049

// A shifted series of waves, painted into the white ceramic sign.
function wave(f,l,x,y,w){
 f.box(x,y,.062,w,w*.577,.131,paper,M.GLAZE)
 if(l){
  for(let s of sides)for(let j=0;j<6;j++){
   const t=f.sub(x,0),r=w/2
   function z(k){return y+s*(.124*w+j*.022*w+.032*w*sin(k*.691+j*.237))}
   for(let k=0;k<21;k++){
    const a=-r+w*k/21
    t.beam([a,z(k),.136],[a+w/21,z(k+1),.136],.008,.008,0xbac0bd,M.MATTE)
   }
  }
 }
 letters(f,x,y,.154,w*.923,.176*w,'TARO SAN',indigo,'Avenir Next',789,3,false,.032)
 f.box(x+.445*w,y-.196*w,.149,w*.086,w*.179,.026,vin,M.GLAZE)
 sign(f,x+.445*w,y-.196*w,.166,w*.066,w*.072,'太',white,'Sans',684,1)
}
function door(f,l){
 halfRoof(f,l,u.w)
 pane(f,0,u.w,8.327,wall,-.003,2.912,.263,M.STUCCO)
 pane(f,-.07,.224,2.973,wall)
 pane(f,5.703,u.w+.037,2.973,wall)
 f.box(u.w/2,7.716,.023,u.w,.158,.328,0xe1d8c6,M.STUCCO)
 wave(f,l,u.entry,4.972,2.334)
 for(let x of [.421,1.677,2.914,4.151,5.457]){
  f.box(x,3.029,.791,.093,.178,1.687,iron,M.METAL)
  if(x!==2.914)f.pipe([x,3.091,1.457],[x,4.326,.099],.011,steel,M.METAL,.012,5)
 }
 f.box(2.939,3.107,.858,5.558,.053,1.615,0x9ba4a4,M.GLASS)
 f.box(2.939,3.085,1.673,5.608,.228,.089,iron,M.METAL)
 f.box(2.939,2.888,1.619,5.491,.301,.128,0x997454,M.MAPLE)
 sign(f,2.939,2.89,1.691,5.056,.18,'TARO SAN  JAPANESE NOODLE BAR',black,'Avenir Next',689,2,false,true)
 for(let [a,b]of [[.224,2.097],[3.723,5.709]]){
  glazing(f,(a+b)*.5,b-a,.079,2.879,2,oak,l,-.082,2.45,.121,.347)
  f.box((a+b)*.5,.094,-.059,b-a,.125,.168,oak,M.MAPLE)
 }
 shopDoor(f,u,l,2.931,oak,-.103,steel,2.417)
 sign(f,2.924,2.607,.013,.463,.133,'717',white,'Sans',590,3)
}
function noodleBowl(f,l,full,k){
 chopsticks(f,coal)
 tumbler(f,-.197,-.023,0xbbae8f)
 if(!full)return
 f.pole(0,0,0,.013,.066,coal,M.GLAZE,.075,13)
 f.pole(0,0,.012,.091,.067,0x192638,M.GLAZE,.132,l===2?19:12)
 f.pole(0,0,.101,.006,.131,white,M.GLAZE,.132,16)
 f.pole(0,0,.099,.008,.123,0xb88652,M.GLAZE,.122,16)
 const R=rng(k)
 for(let i=0;i<(l===2?15:6);i++){
  const t=R.b(-.071,.059)
  f.pipe([-.075,.109,t],[.025,.11,t+.009],.007,0xf1dba7,M.GLAZE,.006,5)
 }
 for(let j=0;j<4;j++){
  f.sub(-.053,-.041+j*.019,-.378).ball(0,.121,0,.049,0x995d3d,M.MATTE,.009,.022,6)
  f.ball(.057,.118,-.044+j*.027,.029,j%2?0x658231:0x8c9437,M.MATTE,.026,.018,6)
 }
 f.ball(-.001,.133,.065,.032,white,M.GLAZE,.019,.031,8)
 f.ball(-.001,.147,.065,.019,0xcf771d,M.GLAZE,.007,.018,7)
}
function net(p,l,base,r){
 p.pole(0,0,base+.217,H-base-.218,.013,iron,M.METAL,.012,5)
 p.ball(0,base,0,r*.821,0xffe9bd,M.GLOW,r*1.17,r*.893,10)
 const n=l===2?14:l?9:5
 for(let k=0;k<n;k++){
  const f=p.sub(0,0,k*pi*2/n)
  let last=[.039,base-r*1.262,0]
  for(let j=0;j<7;j++){
   const a=(j+1)*pi/7
   const T=[r*sin(a)+.019,base-1.256*r*cos(a),.05*sin(a*3+k)]
   f.pipe(last,T,.011,0xba9d74,M.PLANK,.009,4,false)
   last=T
  }
 }
}
function noodleStation(plan){
 const f=q.sub(.517,-3.153,-P)
 tableBlock(plan,u,f,3.367,2.19)
 install(plan,f,(p,_,l)=>{
  p.box(0,.467,.806,3.361,.914,.582,wall,M.LIMESTONE)
  p.box(0,.939,.792,3.413,.093,.679,white,M.MAPLE)
  p.box(0,1.697,.928,3.295,1.474,.018,0xa0b2ac,M.GLASS)
  for(let x of [-1.677,.171,1.677])p.box(x,1.698,.921,.031,1.487,.036,iron,M.METAL)
  p.box(0,2.453,.926,3.387,.053,.059,black,M.METAL)
  p.box(0,2.92,-1.14,3.478,2.288,.363,tint(wall,.882),M.STUCCO)
  sign(p,0,2.288,-.941,2.718,.229,'fresh noodles made here',0xdbf9f0,'Snell Roundhand',574,2,true,true)
  p.box(-.661,.719,.035,1.065,1.437,.727,0x689190,M.METAL)
  p.box(-.664,1.608,.118,1.077,.35,.639,0x88a5a4,M.METAL)
  p.box(-.659,1.463,.517,.969,.162,.296,coal,M.METAL)
  for(let y of [1.191,1.413])p.pipe([-1.028,y,.633],[-.318,y,.633],.089,steel,M.CHROME,.089,10)
  p.box(-.699,1.197,.676,.487,.438,.039,0xe7d3a9,M.MATTE)
  p.box(-.69,1.001,.873,.497,.024,.408,0xe7d3a9,M.MATTE)
  if(l)for(let j=0;j<17;j++)p.box(-.876+.024*j,1.017,.873,.016,.014,.374,0xffebbe,M.MATTE)
  for(let i=0;i<3;i++){
   p.box(.945,.997+i*.093,.438,1.164,.088,.589,steel,M.METAL)
   p.box(.945,1.041+i*.093,.741,.949,.011,.044,iron,M.METAL)
  }
  p.pole(.376,.742,.95,.21,.081,coal,M.GLAZE,.097,7)
  tablet(p,.99,.852,.991,l)
 },0,2.468)
 install(plan,q.sub(1.624,-3),(f,_,l)=>{
  f.pole(0,0,H-.102,.086,1.461,white,M.STUCCO,1.463,26)
  f.pole(0,0,H-.118,.024,1.372,black,M.MATTE,1.378,28)
  net(f,l,3.791,.446)
  net(f.sub(-.757,.31),l,4.061,.283)
  net(f.sub(.719,-.586),l,4.129,.337)
 },null,1.912)
 lamp(plan,q,1.824,-3.014,4.346,.986)
}
function range(plan){
 const t=q.sub(4.041,-15.629)
 tableBlock(plan,u,t,8.874,.997)
 install(plan,t,(p,_,l)=>{
  p.box(0,.459,0,8.817,.921,.724,white,M.GLAZE)
  p.box(0,.96,0,8.945,.114,1.017,oak,M.MAPLE)
  if(l)for(let j=0;j<30;j++){
   const x=(j-15)*.292
   p.box(x,.445,.368,.006,.896,.019,0xb1a392,M.MATTE)
   p.beam([x,.668,.372],[x+.146,.807,.372],.012,.014,steel,M.MATTE)
   p.beam([x+.146,.807,.372],[x+.289,.668,.372],.012,.014,steel,M.MATTE)
  }
  for(let k=0;k<10;k++){
   const f=p.sub((k-4.5)*.757,.21,0,1.02)
   noodleBowl(f,l,k===5||k===8,k)
   if(k!==6&&k!==9)bottle(f.sub(.312,-.516),k%3?0x405b31:0xb8814c,l,1.236,2)
  }
 },null,4.992)
 const kitchen=q.sub(2.236,-18.718)
 tableBlock(plan,u,kitchen,5.786,1.164)
 install(plan,kitchen,(f,_,l)=>{
  f.box(0,1.439,-.517,5.832,2.867,.095,0xc1c4bb,M.METAL)
  f.box(0,.492,0,5.655,.969,1.166,steel,M.METAL)
  f.box(0,2.618,.103,5.764,.721,1.606,copper,M.METAL)
  f.box(0,2.262,.344,5.658,.068,1.102,coal,M.METAL)
  for(let j=0;j<5;j++){
   const x=(j-2)*1.103
   f.box(x,.472,.571,.963,.736,.062,0xb7bcb6,M.CHROME)
   f.box(x,.765,.635,.873,.032,.092,black,M.METAL)
   f.pole(x,.12,.962,.041,.376,black,M.METAL,.354,9)
   f.pole(x,.12,.988,.268,.293,kCopper,M.METAL,.319,14)
   if(l)f.box(x,2.227,.701,.852,.025,.066,glow,M.GLOW)
  }
 },null,3.31)
 visit(plan,u,[[2.19,-17.694,-P,47,iron],[4.141,-16.568,P,46,black],[7.446,-16.51,P,46,iron]])
 lamp(plan,q,3.995,-15.032,4.276,1.189)
 lamp(plan,q,1.771,-18.021,3.155,.873)
}
const kCopper=0x785348
function highSeats(plan){
 for(let x of [1.336,2.111,2.891,3.662,5.281,6.058,6.835]){
  const t=q.sub(x,-14.668,pi)
  tableBlock(plan,u,t,.478,.473,.013,true)
  if(x!==3.662)plan.seat(t,23+Math.floor(x),{bench:true,raise:.223,foot:.241})
  install(plan,t,(p,_,l)=>{
   p.pole(0,0,.586,.088,.243,coal,M.MAPLE,.244,10)
   for(let s of sides){
    for(let h of sides)p.beam([s*.181,.592,.162*h],[s*.204,0,.188*h],.048,.043,coal,M.MAPLE)
    p.box(s*.17,.298,0,.048,.041,.349,iron,M.METAL)
   }
   p.box(0,.273,.191,.431,.034,.044,black,M.METAL)
  },null,.521)
 }
}
function lanterns(plan){
 for(let [x,z,a,w]of [[5.696,-5.117,P,7.697],[-.617,-9.503,-P,8.779],[11.314,-12.678,P,6.123]]){
  const t=q.sub(x,z,a)
  install(plan,t,(p,_,l)=>{
   p.box(0,2.318,0,w,4.612,.175,ash,M.MAPLE)
   p.box(0,1.712,.101,w,2.181,.068,copper,M.METAL)
   p.box(0,1.71,.149,w-.104,2.013,.098,0xaf8065,M.MAPLE)
   for(let i=0;i<5;i++){
    p.box(0,1.353+.34*i,.279,w-.13,.048,.336,coal,M.MAPLE)
    if(l)for(let j=0;j<7;j++){
     const b=p.sub(((j+.5)/7-.5)*(w-.267),.298,0,1.381+.34*i)
     bottle(b,j%2?0x635a40:0xf7eedc,l,.99,2)
     bottle(b.sub(.186,0),0x643c29,l,.97,2)
    }
   }
   p.box(0,2.969,.225,w,.074,.206,0xffc892,M.GLOW)
   for(let i=0;i<3;i++)p.box((i-1)*.329*w,2,.274,.077,2.751,.29,iron,M.METAL)
  },null,w*.5+.693)
  tableBlock(plan,u,t.sub(0,.169),w,.408)
 }
}
function courtTables(plan){
 for(let x of [1.082,4.853]){
  const t=q.sub(x,1.987)
  install(plan,t,(p,_,l)=>{
   p.pole(0,0,0,2.661,.036,iron,M.METAL,.029,7)
   p.pole(0,0,2.229,.39,1.372,indigo,M.FABRIC,.086,8)
   p.pole(0,0,2.151,.103,1.338,indigo,M.FABRIC,1.345,8)
   if(l)for(let i=0;i<8;i++)p.sub(0,0,i*pi/4).pipe([0,2.575,0],[1.328,2.205,0],.012,steel,M.METAL)
  },null,1.514)
 }
 meals(plan,u,[[1.082,1.987,0,1.273,[35,29]],[4.853,1.987,0,1.311,[29,31,24]]],{dish:noodleBowl,style:outdoor,wood:ash})
}
export function noodleShop(plan){
 shell(plan,u,{height:H,ceiling:wall,paving:M.TERRAZZO,finish:0xbab2a8,wallColor:wall})
 cover(plan,u,H,8.76,wall)
 install(plan,q, (p,_,l)=>door(p,l),null,6.517)
 noodleStation(plan)
 range(plan)
 highSeats(plan)
 lanterns(plan)
 courtTables(plan)
 meals(plan,u,[
  [4.191,-2.265,0,1.277,[22,24]],[4.174,-4.989,0,1.279,[]],[4.131,-7.789,0,1.267,[24,35,22,31]],
  [.994,-7.05,0,1.273,[26,23,24]],[.998,-9.99,0,1.326,[]],[1.002,-12.423,0,1.341,[31,34]],
  [5.656,-11.591,0,1.466,[27,26,31]],[8.623,-11.516,0,1.564,[33,21]],[9.326,-13.946,P,1.352,[]]
 ],{dish:noodleBowl,wood:oak,style:beech,seatColor:coal})
 visit(plan,u,[[3.923,-9.536,-.32,44,coal]])
 lamps(plan,u,[[1.388,-6.413,1.388,-13.137,4],[3.842,-1.674,3.88,-8.537,4],[3.971,-11.576,9.721,-11.561,5],[4.197,-14.047,9.762,-14.047,4]],H-.048)
}
