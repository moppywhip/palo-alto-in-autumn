// 651 Emerson. The same six tall timber windows are seen from both
// the garden and the dining room. Measurements follow the surveyed
// side walls. Joinery, ceiling and banquette proportions are estimated.
import {pi,sin,cos,rng,tint,M} from './palette.js'
import {sign} from './atlas.js'
import {glazing,glass,entry} from './display.js'
import {archBand,silver,iron,paper} from './millwork.js'
import {rocks,goblet} from './stemware.js'
import {leaf,trail} from './unionCraft.js'
import {bottle} from './unionBar.js'
import {lathe} from './tableware.js'
import {pizzaPlan,courtFrame,pizzaWindows,mirrors651,banquette,stools,piatti,whitePendents,wallPendents} from './emersonForestPlan.js'
const shell=0xeee7df,gloss=0xf3f0e3,honey=0xb47c49,oak=0xc0905f,leather=0x97522d
const steel=0x989083,dark=0x242b29,stove=0x3b4341,brass=0xb48645,cedar=0x674429
const top=3.519

// The underside of each pizza is irregular. Blackening sits along the
// inflated rim, with the white mozzarella pressed down into the tomato.
export function pie(p,l,seed){
 const r=rng(seed),n=l===2?25:12
 lathe(p,[[.001,.001],[.111,.003],[.133,.008],[.148,.018,0xaf622d],[.151,.029],
  [.146,.036,0xbc7230],[.134,.042],[.122,.034],[.119,.024],[.108,.013],[.001,.013]],0xd6994b,0,n,
  (a,h,y,c)=>{const R=h*(1+.025*sin(a*6+seed)+.024*cos(a*3));return [R*cos(a),y+.003*sin(5*a)*h/.15,R*sin(a),c]})
 p.pole(0,0,.012,.008,.121,0xb63611,M.GLAZE,.125,n)
 for(let i=0;i<n;i++){
  const a=i*2.4,R=.137+r.b(-.006,.006)
  if(i%4)p.ball(cos(a)*R,.038,sin(a)*R,.006,r.pick([0x561905,0x442113,0xa05013]),0,r.b(.002,.005),.009,5)
  const k=i<7?.081:.112
  if(i<8)p.ball(k*cos(a),.021,k*sin(a),.03,0xf4d490,M.GLAZE,.007,.023,7)
  if(i===8)p.ball(-.013,.022,.004,.023,0xfee5ac,M.GLAZE,.003,.031,7)
  if(i%3===1)p.ball(.082*cos(a+.247),.025,.093*sin(a+.247),.012,0x4e6327,M.MATTE,.004,.018,5)
 }
}

function herb(p,l,r,hang=0){
 p.pole(0,0,0,.172,.073,gloss,M.GLAZE,.106,11)
 p.pole(0,0,.166,.021,.108,0xd2c7b3,M.GLAZE,.109,11)
 p.pole(0,0,.184,.005,.097,0x48362a,M.SOIL,.097,11)
 if(!l)return
 for(let j=0;j<13;j++)leaf(p.sub(0,0,2.4*j,.188),r,l,r.b(.071,.213),r.b(.069,.291))
 if(hang)for(let j=-1;j<=1;j++)trail(p.sub(.051,.077,j,.179),r,l,hang-j)
}
function plate(p,l,d=1,scale=1){
 const r=.114*scale
 for(let j=0;j<d;j++){
  let y=.015*j
  p.pole(0,0,y,.021,r*.686,paper,M.GLAZE,r,l===2?15:9)
  p.pole(0,0,y+.017,.009,r,0xe8e5d8,M.GLAZE,r+.002,14)
 }
 p.pole(0,0,.015*d+.012,.001,r*.772,0xf1efe0,M.GLAZE,r*.818,11)
}
function bentwood(p,l){
 p.box(0,.447,.006,.414,.047,.387,0xbd8a54,M.PLANK)
 for(let s of [-1,1]){
  p.beam([.179*s,0,-.192],[s*.172,.761,-.186],.044,.042,honey,M.PLANK)
  p.beam([.186*s,0,.188],[s*.172,.423,.154],.043,.044,honey,M.PLANK)
  p.box(.171*s,.394,0,.027,.071,.336,0x8d512d,M.PLANK)
  if(l)p.box(.173*s,.221,-.025,.023,.024,.321,honey,M.PLANK)
 }
 if(!l){p.box(0,.752,-.183,.418,.099,.048,oak,M.PLANK);return}
 // Bowed rail with a sweep toward the front and a pair of splayed legs.
 const rail=a=>[.237*sin(a),.741+cos(a)*.047,-.094-.141*cos(a)]
 for(let j=-4;j<4;j++)p.beam(rail(.323*j),rail(.323*(j+1)),.036,.069,oak,M.PLANK)
 for(let s of [-1,1])p.beam([.078*s,.422,-.19],[s*.048,.761,-.229],.024,.027,honey,M.PLANK)
}
function drinks(q,l,k){
 if(!l)return
 q.box(0,.038,-.044,.124,.021,.183,0xf4efe4,M.FABRIC)
 q.box(.026,.047,-.038,.081,.011,.181,0xded6c1,M.FABRIC)
 for(let v of [-1,1]){
  q.box(v*.023,.061,-.047,.011,.011,.168,silver,M.CHROME)
  q.box(v*.023,.069,.039,v>0?.022:.014,.009,.061,silver,M.CHROME)
 }
 rocks(q.sub(.163,.124),l,.101,.034,.039)
 if(k%2)goblet(q.sub(-.15,.129),l,0,.179)
}
function place(q,l,d,i){
 const p=q.sub(-2.231,-d),busy=piatti[i]
 p.box(0,.726,0,.711,.067,.818,0xc18c58,M.PLANK)
 p.pole(0,0,.019,.673,.052,iron,M.METAL,.049,7)
 p.box(0,.031,0,.474,.041,.487,0x393832,M.METAL)
 bentwood(p.sub(.624,0,pi/2),l)
 if(!l)return
 for(let s of [-1,1]){
  const u=p.sub(s*.205,0,s*pi/2,.763)
  plate(u,l,1,busy?1.4:.963)
  if(!busy)drinks(u,l,i)
  else{
   if(s>0)pie(u.sub(0,0,.13,.026),l,i+24)
   else u.pole(0,0,.029,.023,.081,0xce9446,M.GLAZE,.094,13)
   rocks(u.sub(.202,.106),l,.117,.033,.039,0xe0aa5b)
   goblet(u.sub(-.182,.088),l,0x74281c,.191)
  }
 }
 p.pole(0,.273,.762,.149,.032,0x39472d,M.GLAZE,.032,7)
 p.pole(0,.273,.909,.083,.019,0x4f6041,M.GLAZE,.013,7)
 p.pole(0,.273,.801,.068,.033,0xd9ba85,M.MATTE,.033,7)
 p.pole(0,-.3,.76,.075,.033,0x779477,M.GLAZE,.039,7)
}

function sideLights(q,l){
 const r=rng(998)
 for(let d of whitePendents){
  const p=q.sub(.693,-d)
  p.pole(0,0,2.319,1.197,.006,0x75563b,M.METAL,.008,5)
  p.pole(0,0,3.476,.045,.079,brass,M.METAL,.079,11)
  p.pole(0,0,2.262,.092,.051,brass,M.METAL,.023,11)
  // Broad milk-glass shades casting one pool per pair of stools.
  lathe(p,[[.003,2.137],[.114,2.139],[.147,2.16],[.159,2.191],[.155,2.222],[.131,2.249],[.062,2.279],[.003,2.283]],0xffe5bd,M.GLOW,l?15:8)
 }
 for(let d of wallPendents){
  const p=q.sub(-2.221,-d)
  p.pole(0,0,2.374,1.129,.007,dark,M.METAL,.008,5)
  p.pole(0,0,2.182,.137,.175,dark,M.METAL,.041,l?14:8)
  p.pole(0,0,2.301,.138,.04,dark,M.METAL,.032,8)
  p.pole(0,0,2.17,.023,.178,brass,M.CHROME,.177,l?14:8)
  p.pole(0,0,2.16,.017,.147,0xffebc9,M.GLOW,.166,l?14:8)
  p.ball(0,2.159,0,.064,0xffd5a3,M.GLOW,.062,.064)
  if(!l)continue
  const pot=p.sub(-.749,0,-pi/2,2.051)
  pot.box(0,-.035,0,.29,.062,.364,oak,M.PLANK)
  pot.box(0,.123,-.163,.29,.336,.046,brass,M.METAL)
  herb(pot,l,r,6)
 }
}
function sideWall(p,l){
 // The high kick plate hides the back of the leather bench from outside.
 const w=p.sub(-3.371,-7.063,-pi/2)
 w.box(0,.43,0,14.153,.86,.227,shell,M.STUCCO)
 w.box(0,3.301,0,14.154,.683,.231,shell,M.STUCCO)
 for(let [i,d] of pizzaWindows.entries()){
  const q=p.sub(-3.367,-d,-pi/2),span=i===5?1.13:1.875
  const last=i===5
  const left=i===0?.04:(pizzaWindows[i-1]+d)/2
  const right=last?14.143:(d+pizzaWindows[i+1])/2
  for(let [a,b]of [[left,d-span/2],[d+span/2,right]]){
   const x=(a+b)/2-d
   q.box(x,1.921,0,b-a+.009,2.181,.225,gloss,M.STUCCO)
  }
  glazing(q,0,span,.816,2.993,last?2:3,0xe0e2db,l,-.028,2.216,.049,.245)
  q.box(0,.839,0,span+.182,.087,.319,gloss,M.PLANK)
  if(!l)continue
  q.box(0,2.93,.091,span+.149,.084,.167,0xb3a594,M.METAL)
  q.box(0,2.765,.089,span-.024,.313,.018,0x77746c,M.FABRIC)
  q.box(0,2.607,.091,span-.024,.024,.04,0x534e42,M.METAL)
  for(let s of [-1,1]){
   q.box(s*(span/2+.03),1.861,.108,.08,2.145,.071,gloss,M.PLANK)
   for(let j=0;j<2;j++)q.box(s*(span/2-.069)+.021*j,2.533,.087,.004,.751,.004,0xd2cfc3,M.METAL)
  }
 }
 p.box(-3.162,.45,-7.832,.136,.891,12.606,oak,M.PLANK)
 p.box(-2.811,.218,-7.842,.616,.439,12.508,honey,M.PLANK)
 p.box(-2.826,.441,-7.842,.582,.089,12.486,leather,M.FABRIC)
 p.box(-3.076,.709,-7.86,.125,.406,12.477,0x9c5428,M.FABRIC)
 p.box(-3.089,.927,-7.86,.187,.051,12.51,oak,M.PLANK)
 for(let d of [1.59,14.06])p.box(-2.824,.447,-d,.73,.896,.064,honey,M.PLANK)
 if(l)for(let i=1;i<=12;i++)p.box(-3.012,.701,-1.455-i*.978,.016,.37,.017,0x64351e,M.FABRIC)
 banquette.forEach((d,i)=>place(p,l,d,i))
}

function displayArch(p,l,r,k){
 const w=2.327
 p.box(0,1.911,0,w,3.269,.135,oak,M.PLANK)
 p.arch(0,1.032,.071,w-.118,2.286,0x514944,M.MIRROR,l===2?24:11)
 archBand(p,0,2.213,.212,w-.116,1.105,.068,honey,M.PLANK,l,21)
 for(let s of [-1,1]){
  p.box(s*1.182,1.731,.176,.205,3.53,.394,oak,M.PLANK)
  if(l)p.box(s*1.105,1.63,.364,.028,1.159,.024,0xefdb9d,M.METAL)
 }
 for(let i=0;i<3;i++){
  const y=1.098+i*.447
  p.box(0,y,.216,2.221,.043,.328,cedar,M.PLANK)
  p.box(0,y,.379,2.204,.024,.022,brass,M.METAL)
  if(l)p.box(0,y-.026,.198,2.151,.012,.038,0xffdb96,M.GLOW)
  if(!l)continue
  if(k===0&&i===0){
   // The stainless espresso machine and open shelf of cups.
   p.box(-.157,1.273,.368,.646,.304,.417,steel,M.METAL)
   p.box(-.157,1.321,.588,.647,.169,.079,silver,M.CHROME)
   for(let j=-1;j<=1;j++){
    const x=-.157+j*.181
    p.pole(x,.58,1.183,.079,.031,iron,M.CHROME,.021,7)
    p.pipe([x,1.217,.593],[x+.046,1.21,.742],.014,iron,M.PLANK)
    p.pole(x,.501,1.426,.081,.037,paper,M.GLAZE,.043,9)
   }
   continue
  }
  for(let j=0;j<16;j++){
   const X=-1+j*.133
   if(i===2&&k!==1&&j<5){
    if(j===2)herb(p.sub(X,.223,0,y+.024),l,r)
    continue
   }
   if(i===2&&(j===15||j===0))continue
   if(i===0&&k===2&&j>9){
    if(j===12)plate(p.sub(.644,.228,0,y+.023),l,6)
    continue
   }
   if(k===0&&i===1&&j>=8){
    p.pole(X,.22,y+.023,.101,.041,gloss,M.GLAZE,.051,10)
    continue
   }
   if(l===2)bottle(p,X,y+.022,.226,r,l,j+k*3+i)
   else p.pole(X,.226,y+.022,.247,.048,0x473825,M.METAL,.039,6)
  }
 }
 if(l)for(let j=-1;j<=1;j++)p.box(j*.625,.482,.542,.569,.716,.047,0x293732,M.GLASS)
}

function bar(p,l){
 const r=rng(2242)
 const wall=p.sub(3.106,-8.827,pi/2)
 wall.box(0,.449,.252,17.389,.879,.641,dark,M.METAL)
 wall.box(0,.931,.302,17.471,.111,.772,steel,M.METAL)
 wall.box(0,.974,.69,17.421,.044,.032,silver,M.CHROME)
 for(let [i,d] of mirrors651.entries())displayArch(p.sub(3.058,-d,pi/2),l,r,i)
 // Rail on the back of the long curved maple counter. Split lengths
 // keep the change in height near the espresso end visible.
 p.box(.778,.511,-8.109,.877,.976,11.887,honey,M.PLANK)
 p.box(.779,1.018,-8.108,1.011,.086,11.939,0xd3ac84,M.STONE)
 p.pipe([.278,1.017,-2.118],[.278,1.017,-14.093],.064,oak,M.PLANK,.064,l?14:7)
 p.pipe([.182,.212,-2.368],[.182,.212,-13.883],.025,steel,M.CHROME,.025,8)
 if(l){
  for(let j=0;j<128;j++)p.box(.326,.509,-2.248-.0922*j,.059,.918,.068,tint(oak,r.b(.866,1.098)),M.PLANK)
  for(let j=0;j<9;j++)p.pipe([.182,.212,-2.388-j*1.422],[.376,.153,-2.388-j*1.422],.026,silver,M.CHROME)
 }
 for(let [i,d]of stools.entries()){
  let q=p.sub(.083,-d)
  q.box(0,.741,0,.368,.048,.344,0xbabcb8,M.METAL)
  for(let s of [-1,1]){
   for(let k of [-1,1])q.box(.155*s,.361,.15*k,.032,.728,.031,silver,M.METAL)
   if(l){
    q.box(s*.155,.247,0,.024,.034,.295,silver,M.METAL)
    q.box(0,.245,.147*s,.318,.032,.031,steel,M.METAL)
   }
  }
  if(!l)continue
  let t=q.sub(.42,0,-pi/2,1.065)
  plate(t,l)
  drinks(t,l,i)
 }
 const station=p.sub(1.569,-1.886)
 station.box(0,.491,0,1.528,.976,.674,honey,M.PLANK)
 station.box(0,.981,0,1.591,.078,.705,0xc9b293,M.STONE)
 station.pipe([-.787,.99,.349],[.769,.99,.349],.048,oak,M.PLANK)
 if(l){
  station.box(.172,1.148,.014,.466,.289,.042,dark,M.METAL)
  station.box(.172,1.086,-.096,.039,.127,.179,silver,M.METAL)
  herb(station.sub(-.449,.047,0,1.024),l,r)
 }
 // Chilled antipasti, a glass vitrine with a row of ripe tomatoes on top.
 const q=p.sub(.799,-7.641,pi/2,1.064)
 q.box(0,.027,0,2.069,.051,.602,silver,M.CHROME)
 for(let s of [-1,1]){
  glass(q,0,2.046,.054,.548,s*.29,.213)
  glass(q.sub(1.022*s,0,s*pi/2),0,.576,.054,.548,0,.164)
  for(let k of [-1,1])q.box(1.014*s,.293,.286*k,.014,.497,.014,silver,M.CHROME)
 }
 q.box(0,.556,0,2.063,.025,.608,steel,M.CHROME)
 q.box(0,.256,0,2.038,.013,.552,0xc8ddcb,M.GLASS)
 if(l){
  for(let j=-3;j<=3;j++)for(let h of [.056,.264]){
   const x=j*.264
   q.pole(x,0,h,.099,.071,paper,M.GLAZE,.119,11)
   q.pole(x,0,h+.084,.019,.095,r.pick([0xad3421,0x59622d,0xdb8a24,0xa9631f]),0,.093,7)
  }
  q.box(.137,.601,0,.764,.059,.343,cedar,M.PLANK)
  for(let i=0;i<18;i++){
   const x=(i%6-2.5)*.103+.14,z=(Math.floor(i/6)-1)*.109
   q.ball(x,.674,z,.052,i%3?0xd6381a:0xe56527,M.GLAZE,.049,.054,8)
   q.ball(x,.723,z,.018,0x476532,M.MATTE,.006,.016,5)
  }
  for(let s of [-1,1])herb(q.sub(s*.826,0,0,.569),l,r)
  for(let j=0;j<5;j++){
   let z=-3.387-j*1.072
   plate(p.sub(.994,z,0,1.064),l,3+j%3)
   if(j>2)continue
   herb(p.sub(.907,z+.36,0,1.065),l,r)
  }
 }
}

function kitchen(p,l){
 const k=p.sub(3.013,-11.654,pi/2)
 k.box(.118,1.783,0,4.864,3.534,.223,0xa0a099,M.METAL)
 k.box(.118,2.627,.458,4.849,.544,1.054,steel,M.METAL)
 k.box(.118,2.399,.99,4.857,.069,.037,silver,M.CHROME)
 k.box(.118,2.331,.488,4.705,.027,.783,0xffdb97,M.GLOW)
 if(l)for(let j=0;j<7;j++){
  let q=k.sub(-1.822+j*.538,.422)
  q.pole(0,0,2.143,.171,.019,dark,M.METAL,.012,7)
  q.pipe([0,2.191,0],[0,1.924,.008],.019,steel,M.CHROME)
  q.pipe([0,1.881,.031],[0,1.881,.127],.17,j%2?0x936341:steel,M.METAL,.186,17)
  q.pipe([0,1.881,.127],[0,1.881,.139],.163,silver,M.CHROME,.166,17)
  q.pipe([0,1.881,.139],[0,1.881,.142],.145,j%2?0xa87849:0x837f79,M.METAL,.137,17)
 }
 const pizza=p.sub(3.027,-15.92,pi/2)
 pizza.box(0,1.867,.086,3.673,3.396,.284,0x653622,M.BRICK)
 pizza.box(.432,.82,.357,1.799,.784,.488,dark,M.METAL)
 pizza.arch(.432,.982,.62,1.417,.658,0x231b18,0)
 archBand(pizza,.432,1.096,.633,1.396,.546,.082,silver,M.METAL,l,15)
 pizza.box(.432,.985,.685,1.593,.086,.427,silver,M.METAL)
 if(l)for(let j=0;j<7;j++)pizza.ball(.159+j*.107,1.084,.64,.093,j%2?0x933014:0xee7221,M.GLOW,.054,.023,6)
 const end=p.sub(1.487,-15.564)
 end.box(0,.499,0,1.709,.983,.672,honey,M.PLANK)
 end.box(0,1,0,1.794,.096,.726,0xceaf83,M.STONE)
 if(l)for(let j=-2;j<=2;j++)plate(end.sub(.278*j,0,0,1.053),l,4+(j+4)%3)
 const prep=p.sub(1.845,-16.769)
 prep.box(0,.424,0,1.193,.834,1.663,stove,M.METAL)
 prep.box(0,.877,0,1.245,.106,1.736,silver,M.CHROME)
 for(let j=-2;j<=2;j++)prep.box(.001,.943,j*.293,.875,.038,.238,0x535758,M.METAL)
 if(l)pie(prep.sub(-.13,.057,0,.963),l,239)
 // Back corner under the chalkboard. The photograph from the door
 // shows a green wall, a niche and a stainless kitchen swing door.
 p.box(-1.234,1.781,-18.125,4.433,3.553,.162,0x2b453f,M.STUCCO)
 p.box(1.996,1.781,-18.134,2.201,3.553,.127,shell,M.STUCCO)
 p.box(1.579,1.138,-18.009,1.132,2.361,.166,steel,M.METAL)
 p.pole(1.579,-17.91,1.019,.014,.031,silver,M.METAL,.032,7)
 p.pipe([1.579,1.621,-17.943],[1.579,1.621,-17.885],.23,silver,M.CHROME,.23,17)
 p.pipe([1.579,1.621,-17.895],[1.579,1.621,-17.881],.179,0x27302f,M.GLASS,.179,17)
 p.box(1.579,1.007,-17.887,.764,.047,.089,silver,M.METAL)
 const c=p.sub(-1.977,-17.756)
 c.box(0,.333,0,2.552,.64,.551,honey,M.PLANK)
 c.box(0,.441,.064,2.567,.105,.612,leather,M.FABRIC)
 c.box(0,.773,-.101,2.559,.368,.206,leather,M.FABRIC)
 c.box(0,.964,-.117,2.59,.066,.224,oak,M.PLANK)
 const nook=p.sub(-2.134,-16.867)
 nook.box(0,.726,0,1.475,.069,.748,oak,M.PLANK)
 for(let u of [-1,1]){
  nook.pole(.428*u,0,.013,.683,.053,iron,M.METAL,.054,7)
  nook.box(.428*u,.021,0,.39,.043,.477,iron,M.METAL)
  bentwood(nook.sub(u*.39,.606,pi),l)
  if(l)for(let s of [-1,1]){
   let t=nook.sub(.39*u,.198*s,s>0?pi:0,.762)
   plate(t,l)
   drinks(t,l,u)
  }
 }
 const chalk=c.sub(.5,-.171)
 chalk.box(0,2.038,0,1.172,1.499,.081,honey,M.PLANK)
 chalk.box(0,2.038,.049,1.104,1.428,.022,0x2d312e,M.MATTE)
 const niche=c.sub(1.816,-.054)
 niche.box(0,.484,0,1.026,.932,.569,honey,M.PLANK)
 niche.box(0,.989,.034,1.061,.091,.632,0xe0dbcb,M.STONE)
 niche.box(0,1.711,-.188,1.06,1.153,.054,0x222221,M.STUCCO)
 niche.box(0,1.252,-.033,1.065,.045,.385,oak,M.PLANK)
 if(!l)return
 for(let [i,t] of ['PIZZA','Margherita','Funghi','Napoletana','Salsiccia','Prosciutto Pie','Panna'].entries())
  sign(chalk,0,2.568-.182*i,.067,i===0?.479:.778,i===0?.139:.122,t,i===0?0xffcf5c:gloss,i===0?'Narrow':'Script',515,2)
 for(let j=-2;j<=2;j++)niche.pole(.173*j,-.036,1.275,.124,.049,gloss,M.GLAZE,.059,11)
 for(let j=0;j<8;j++){
  let q=p.sub(2.446,-15.721,.06*sin(j*2.429))
  q.box(0,1.095+.053*j,0,.471,.049,.472,0xc4986c,M.PLA)
  q.box(0,1.108+.053*j,0,.475,.019,.482,0xe3be88,M.MATTE)
 }
}

export function pizzeria(b,l){
 const p=pizzaPlan.frame(b)
 // Tile borders meet the dark aggregate at the door and at the pass.
 p.flat(-.021,.002,-.939,6.676,1.883,0xffffff,M.PENNY)
 p.flat(-.021,.002,-7.981,6.676,12.201,0xffffff,M.BLACK_TERRAZZO)
 p.flat(-.021,.002,-16.15,6.676,4.137,0xffffff,M.PENNY)
 for(let d of [1.881,14.082])p.box(-.076,.006,-d,6.534,.009,.023,steel,M.METAL)
 p.box(3.132,1.801,-9.156,.216,3.643,18.258,shell,M.STUCCO)
 p.box(0,3.581,-9.152,6.635,.126,18.214,gloss,M.STUCCO)
 p.box(-2.053,3.501,-7.09,2.566,.044,14.047,0x624734,M.PLANK)
 for(let j=0;j<22;j++)p.box(-2.056,3.341,-.303-.6449*j,2.568,.286,.094,cedar,M.PLANK)
 p.box(-2.188,3.247,-7.107,.104,.147,14.084,cedar,M.PLANK)
 p.box(-.769,3.317,-7.111,.094,.363,14.11,gloss,M.PLANK)
 p.box(-.919,3.14,-7.178,.043,.048,13.851,silver,M.METAL)
 if(l)for(let j=0;j<15;j++){
  let d=.662+j*.892
  p.pole(-.919,-d,3.071,.085,.014,silver,M.METAL,.014,5)
  p.pipe([-.919,3.092,-d],[-1.015,2.982,-d],.049,gloss,M.METAL,.049,8)
  p.pipe([-1.015,2.982,-d],[-1.02,2.976,-d],.041,0xffecc5,M.GLOW,.041,8)
 }
 for(let j=0;j<9;j++){
  let q=p.sub(1.826,-.973-1.667*j)
  q.box(0,top-.009,0,.365,.039,.21,iron,M.METAL)
  if(l)for(let k of [-1,1])q.pole(.079*k,0,top-.037,.015,.059,0xffe4ad,M.GLOW,.059,7)
 }
 const front=p.sub(-2.741,-1.001)
 front.box(0,.437,0,1.037,.865,.58,oak,M.PLANK)
 front.box(0,.901,0,1.076,.091,.624,0xe6dec9,M.STONE)
 if(l){
  front.box(.174,1.108,.098,.343,.281,.059,iron,M.METAL)
  front.box(.174,1.116,.061,.319,.246,.032,0x4a5651,M.GLASS)
  front.box(.162,.986,-.021,.056,.078,.184,iron,M.CHROME)
  herb(front.sub(-.312,0,0,.948),l,rng(802))
 }
 sideWall(p,l)
 bar(p,l)
 kitchen(p,l)
 sideLights(p,l)
}

export function pizzaCourt(b,l){
 const f=courtFrame(b).sub(0,-13.99,0,.162)
 // An inset work bay behind the window cuts into the projecting kitchen.
 f.box(-1.442,2.197,-.179,5.753,4.438,.321,0x415547,M.STUCCO)
 f.box(3.545,.479,-.104,1.586,.996,.227,0xd9d5c8,M.STUCCO)
 f.box(2.932,3.661,-.124,2.811,1.749,.239,0xe4dec8,M.STUCCO)
 glazing(f,3.543,1.52,.981,2.844,2,gloss,l,.013,2.356,.037,.287)
 f.box(3.549,.998,.069,1.54,.073,.34,0xe5ddcb,M.STONE)
 entry(f,2.157,.026,1.183,2.801,0xe7be25,l,'',false,2.326,.009)
 f.box(2.157,.478,.035,1.141,.832,.101,0xeac127,M.PLANK)
 f.box(2.157,.503,.097,.923,.611,.044,0xeabe25,M.PLANK)
 f.box(2.987,3.913,-2.095,2.893,.674,4.131,shell,M.STUCCO)
 f.box(2.966,.005,-2.161,2.971,.042,4.346,0xa9947e,M.PENNY)
 f.box(1.578,1.918,-1.971,.274,3.951,4.071,0xc5a488,M.PLANK)
 f.box(2.894,1.933,-4.123,2.968,4.017,.137,shell,M.TILE)
 f.box(3.501,.463,-.65,1.58,.924,1.019,0x744e35,M.PLANK)
 f.box(3.501,.963,-.566,1.586,.083,1.062,silver,M.METAL)
 f.box(4.302,2.997,-2.076,.226,1.46,4.318,0x47544e,M.STUCCO)
 f.box(4.304,.481,-2.064,.182,.991,4.319,honey,M.PLANK)
 for(let d of [-2.713,-1.277]){
  f.pole(2.719,d,2.421,1.219,.009,steel,M.METAL,.01,5)
  f.pole(2.719,d,2.326,.139,.169,0xffde9f,M.GLOW,.052,11)
 }
 for(let y of [1.045,1.451,1.861,2.27]){
  f.box(2.903,y,-3.939,2.271,.04,.371,oak,M.PLANK)
  if(l)for(let j=0;j<4;j++){
   let h=f.sub(2.101+.521*j,-3.911,0,y+.021)
   if(j%2===1)plate(h,l,8)
   else for(let k=0;k<5;k++)h.box(0,.029+k*.058,0,.427,.055,.419,0xd6a26d,M.MATTE)
  }
 }
 for(let j=-9;j<=9;j++)f.box(-1.482+j*.287,1.769,.031,.059,3.581,.049,0x5e4a32,M.PLANK)
 for(let j=0;j<12;j++)f.box(-1.442,.241+j*.274,.062,5.628,.041,.031,0x655037,M.PLANK)
 if(l){
  const r=rng(672)
  for(let j=0;j<3;j++)herb(f.sub(3.083+.45*j,-.303,0,1.007),l,r)
  for(let i=0;i<25;i++){
   const x=i*.216-3.984
   f.pipe([x,.125,.106],[x+.214,3.476,.088],.031,cedar,M.BARK,.016,5)
   for(let j=0;j<13;j++)leaf(f.sub(x+.018*j,.097,r.b(-1.54,1.536),.193+j*.251),r,1,.289,.179)
  }
  for(let u of [-3.329,.853])for(let j=0;j<6;j++){
   let v=f.sub(u+r.b(-.481,.485),.173,0,3.397+r.b(-.24,.33))
   trail(v,r,l,15+2*j)
  }
 }
}
