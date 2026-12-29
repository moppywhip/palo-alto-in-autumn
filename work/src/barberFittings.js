// 490 University. Swivel chairs, the long mirror, comb jars, clippers,
// toy vehicles and the little side tables in the waiting area.
import {M,pi,cos,sin,rng} from './palette.js'
import {sign} from './atlas.js'
import {vessel} from './ceramic.js'
import {silver} from './millwork.js'
import {cushion} from './graduateCraft.js'
import {oldClock,card490,barberCard,ballpark490} from './barberPrint.js'
import {barberSeats,cuttingD} from './presidentRetailPlan.js'

const walnut=0x543122,oak=0x855032,sable=0x291f1d,black=0x161719,ivory=0xf1e8cc,
 buff=0xd5cbb2,brass=0xc39856,red=0xad2827,steel=0x889394,mint=0x197e81
const pair=[-1,1]
const flare=[
 [1,0,.489,black,M.MATTE],[.991,.231,.822,black,M.MATTE],
 [.967,.339],[.947,.551],[.825,.664],[.632,.779],[.441,.887],[.307,1]
]
const lever=[
 [.736,0,.677],[.966,.138],[1,.282],[.488,.452],[.454,.658],[.481,.837],[.635,.906],[.689,1]
]
const seat=[
 [.833,0,.618],[.907,.117,.778],[.941,.229,.734],
 [.957,.251,1,steel,M.CHROME],[.991,.352,1,steel,M.CHROME],
 [.989,.41],[1,.607],[.99,.77],[.971,.911],[.903,1]
]
const shampoo=[
 [.79,0,.66],[.925,.45],[1,.854],[.992,.941],[.936,1],[.827,1],
 [.772,.934],[.723,.494,.82],[.513,.212,.75],[.111,.147,.669]
]
const dispenser=[
 [.89,0,.622],[1,.058],[1,.728],[.946,.802],[.632,.861],[.413,.901],[.4,1]
]
const beacon=[
 [.84,0,.61],[1,.073],[.937,.662],[.827,.872],[.577,.954],[.337,1]
]
function hydraulic(f,l,high){
 if(!high){
  const leather=0x241f1b
  cushion(f,0,.114,-.08,.744,.299,.661,leather,l,.363)
  cushion(f,0,.341,.006,.691,.122,.597,0x302721,l,.329)
  cushion(f,0,.393,-.359,.692,.571,.159,0x352b26,l,.558)
  for(let s of pair){
   cushion(f,s*.339,.217,-.048,.102,.458,.69,0x28201b,l,.461)
   for(let t of pair)f.pole(s*.281,t*.243-.051,0,.172,.027,sable,M.PLANK,.044,7)
  }
  if(l===2){
   for(let j=-2;j<=2;j++)f.box(j*.101,.67,-.279,.007,.433,.003,0x1d1816,M.FABRIC)
   f.box(0,.584,-.27,.614,.009,.006,sable,M.FABRIC)
  }
  return
 }
 const trim=0xc1bfad,leather=0x171818,N=l===2?28:12
 vessel(f,0,.007,0,.691,.097,.691,silver,M.CHROME,flare,N)
 vessel(f,0,.096,0,.26,.361,.26,steel,M.CHROME,lever,N)
 vessel(f,0,.413,0,.644,.168,.611,leather,M.FABRIC,seat,N,.413)
 cushion(f,0,.548,-.279,.589,.528,.151,leather,l,.491)
 cushion(f,0,1.142,-.337,.352,.119,.177,black,l,.461)
 // The headrest rides in a plated channel up the back. A knurled
 // thumb screw sets the height of the hoop and bolster.
 f.box(0,.869,-.37,.093,.476,.038,steel,M.CHROME)
 f.box(0,1.099,-.351,.044,.178,.041,trim,M.CHROME)
 f.box(0,.878,-.401,.16,.31,.046,sable,M.METAL)
 f.pipe([0,.893,-.396],[0,.893,-.466],.043,black,M.GLASS,.047,9)
 for(let s of pair){
  f.pipe([s*.247,.56,-.287],[s*.244,.957,-.32],.031,steel,M.CHROME,.024,7)
  f.box(s*.327,.584,-.001,.061,.153,.449,black,M.METAL)
  for(let p of pair){
   let x=s*.326,z=p*.164-.011
   f.pipe([x,.513,z],[x+s*.007,.748,z+p*.027],.028,steel,M.CHROME,.039,7)
   if(l===2){
    f.ball(x+s*.026,.547,z,.018,trim,M.CHROME,.04,.04)
    f.pole(x,z+p*.021,.681,.027,.036,trim,M.CHROME)
   }
  }
  f.box(s*.341,.742,.006,.125,.046,.534,trim,M.CHROME)
  cushion(f,s*.346,.761,.011,.111,.066,.53,black,l,.556)
  // Curved rails outside the calf support and a ribbed footplate.
  const track=[[.232,.47],[.315,.433],[.444,.245],[.595,.17],[.684,.169]]
  for(let j=1;j<track.length;j++){
   const [z,a]=track[j-1],[Z,b]=track[j]
   f.pipe([s*.241,a,z],[s*.241,b,Z],.024,silver,M.CHROME,.024,7)
   if(l===2)f.ball(s*.241,a,z,.024,silver,M.CHROME)
  }
 }
 f.beam([0,.44,.288],[0,.22,.436],.089,.448,leather,M.FABRIC)
 f.box(0,.149,.574,.498,.044,.248,silver,M.CHROME)
 f.box(0,.172,.567,.437,.009,.199,black,M.MATTE)
 if(!l)return
 f.pipe([-.064,.298,.019],[-.279,.247,-.217],.023,silver,M.CHROME)
 f.pipe([-.279,.247,-.217],[-.261,.214,-.349],.024,black,M.MATTE,.039,8)
 f.pipe([.284,.51,-.172],[.418,.735,-.33],.013,silver,M.CHROME,.016,8)
 f.ball(.423,.752,-.339,.037,walnut,M.GLAZE,.054,.035)
 if(l===2){
  for(let i=-4;i<=4;i++){
   f.box(i*.042,.179,.571,.012,.005,.164,0x484844,M.METAL)
   f.box(i*.054,.854,-.202,.004,.376,.003,0x454240,M.MATTE)
  }
  for(let s of pair)for(let j=0;j<3;j++){
   f.ball(s*.229,.695+j*.139,-.352,.016,brass,M.CHROME,.016,.008)
  }
  f.box(0,.975,-.426,.136,.058,.007,brass,M.METAL)
 }
}

function bulletin(f,x,y,w,h,k,l,wood=0x25201b){
 f.box(x,y,.026,w,h,.049,wood,M.PLANK)
 f.front(x,y,.055,w-.039,h-.041,buff,M.STUCCO)
 sign(f,x,y,.059,w-.074,h-.081,barberCard(k))
 if(l===2)for(let s of pair){
  f.front(x+s*(w/2-.024),y,.058,.004,h-.039,brass,M.METAL)
  f.front(x,y+s*(h/2-.021),.062,w-.05,.006,brass,M.METAL)
 }
}

function news490(f,l){
 // Waiting wall, mirror over the low rail, and framed clippings.
 const v=f.sub(2.106,-4.344,pi/2)
 v.box(0,.768,.016,7.313,1.517,.035,walnut,M.PLANK)
 v.front(0,1.759,.042,5.102,1.509,0x8b8c84,M.MIRROR)
 for(let y of [.966,2.539])v.box(0,y,.067,5.312,.084,.087,sable,M.PLANK)
 for(let x of [-2.622,-.225,2.622])v.box(x,1.749,.059,.067,1.53,.069,sable,M.PLANK)
 v.box(0,.915,.102,6.981,.056,.135,walnut,M.MAPLE)
 for(let x of [-3.11,3.099])for(let j=0;j<2;j++)bulletin(v,x,1.421+.687*j,.458,.613,j+(x<0?1:3),l)
 for(let j=0;j<10;j++)bulletin(v,-2.582+j*.566,2.791+(j%2)*.036,.404,.381+(j%2)*.064,j%8,l,j%4===1?walnut:black)
 if(l===2)for(let j=-14;j<=14;j++)v.front(j*.225,.578,.038,.011,.608,sable,M.MAPLE)
 const end=f.sub(0,-8.381)
 end.box(-.836,.911,.268,1.904,1.783,.481,sable,M.PLANK)
 for(let j=0;j<3;j++){
  const x=-1.443+j*.601
  end.box(x,.957,.526,.582,1.538,.043,walnut,M.MAPLE)
  end.pole(x+.218,.576,.65,.188,.016,brass,M.CHROME)
  bulletin(end,x,2.008,.347,.422,j+3,l)
 }
 end.box(1.021,1.113,.029,1.116,2.223,.06,walnut,M.PLANK)
 end.front(1.021,1.102,.067,.989,2.107,oak,M.PLANK)
 for(let y of [.586,1.604])end.front(1.021,y,.071,.815,.881,walnut,M.MAPLE)
 end.ball(.59,.934,.119,.049,brass,M.CHROME)
 // A TV high in the corner, as described by the local paper. A quiet
 // ballfield drawn in the frame keeps the small screen discoverable.
 const tv=end.sub(-.845,.611)
 tv.box(0,2.472,0,1.331,.79,.106,black,M.METAL)
 sign(tv,0,2.472,.058,1.257,.719,ballpark490(),0xe2d9bd,'Sans',640,0,true)
 tv.disk(.591,2.096,.059,.005,.005,0x8eaf52,M.GLOW,7)
 const stand=f.sub(1.647,-4.841,pi/2)
 stand.box(0,.328,-.013,.75,.592,.557,walnut,M.PLANK)
 stand.box(0,.648,.003,.78,.061,.619,oak,M.MAPLE)
 if(l){
  for(let j=0;j<6;j++){
   const q=stand.sub(.143+.008*j,.071,.085*j-.242)
   q.box(0,.681+j*.015,0,.212,.013,.259,j%2?ivory:steel,M.FABRIC)
   if(j===5)q.flat(0,.689+j*.015,0,.196,.251,ivory,M.SIGN,barberCard(5))
  }
  stand.box(-.174,.792,-.056,.23,.232,.321,black,M.METAL)
  stand.front(-.174,.797,.108,.198,.117,steel,M.GLAZE)
  stand.front(-.177,.708,.111,.143,.016,brass,M.METAL)
  stand.box(-.184,.912,-.017,.047,.01,.155,ivory,M.FABRIC)
 }
}

function trimmer(f,x,y,z,l,j){
 const q=f.sub(x,z,.239*j-.3,y)
 const c=j===1?0x831f1d:j===2?milk:sable
 q.box(0,.017,.004,.048,.028,.139,c,M.GLAZE)
 q.box(0,.024,-.058,.056,.024,.061,silver,M.CHROME)
 q.box(0,.008,-.091,.063,.012,.038,steel,M.CHROME)
 if(l===2){
  for(let i=-4;i<=4;i++)q.box(i*.006,.016,-.102,.002,.006,.019,black,M.METAL)
  q.box(0,.033,.033,.016,.006,.027,steel,M.METAL)
  q.box(-.031,.029,-.028,.017,.011,.04,black,M.MATTE)
 }
}
const milk=0xe7dfcd
function basin(q,l){
 vessel(q,0,.913,.294,.529,.097,.386,milk,M.GLAZE,shampoo,l===2?26:15,.791)
 const joint=[[.112,.94],[.113,1.077],[.138,1.096],[.191,1.095],[.243,1.083],[.248,1.066]]
 for(let i=1;i<joint.length;i++){
  let [x,h]=joint[i-1],[X,H]=joint[i]
  q.pipe([0,h,x],[0,H,X],.013,steel,M.CHROME,.013,8)
 }
 q.pole(0,.298,.927,.002,.021,steel,M.CHROME,.021,12)
 for(let s of pair){
  q.pole(s*.107,.107,.928,.061,.021,silver,M.CHROME,.018,9)
  q.box(s*.107,.988,.107,.062,.011,.018,steel,M.CHROME)
  q.box(s*.107,.991,.107,.017,.011,.062,steel,M.CHROME)
 }
}
function flasks(f,x,z,l,j){
 let R=rng(6357+j)
 const colors=[0x517270,0xe6d8bb,0x734021,0x922521,0x337d7b,0x112828,0xede3d3]
 for(let i=0;i<6;i++){
  let q=f.sub(x+.081*(i%3),z+.093*(i<3?0:1),R.b(-.37,.236),.929)
  const h=i===5?.112:R.b(.162,.24),color=R.pick(colors),w=i===5?.078:.066
  vessel(q,0,0,0,w,h,w,color,M.GLAZE,dispenser,l===2?10:7)
  q.pole(0,0,h-.01,.021,.016,black,M.METAL,.016,7)
  q.front(0,.424*h,w*.501,.052,h*.402,i%2?ivory:mint,M.MATTE)
  if(l===2){
   q.front(0,.452*h,w*.533,.029,.006,black)
   q.front(0,.363*h,w*.532,.021,.003,sable)
   if(i<3)q.box(0,h+.012,.022,.016,.007,.057,black,M.MATTE)
  }
 }
}
function service(f,l,j){
 const d=cuttingD[j]
 const q=f.sub(-2.116,-d,-pi/2)
 q.flat(0,.003,1.089,1.778,1.201,0x262624,M.MATTE)
 q.box(0,.441,.246,1.963,.811,.489,walnut,M.MAPLE)
 q.box(.002,.883,.262,2.008,.088,.596,j===1?0xcbab7f:oak,M.PLANK)
 q.box(.003,.946,.026,2.012,.216,.047,sable,M.MAPLE)
 for(let k=-1;k<2;k++){
  for(let i=0;i<4;i++){
   const h=.181+i*.187
   q.box(k*.644,h,.5,.622,.168,.028,k===0?oak:walnut,M.PLANK)
   q.box(k*.644,h+.029,.528,.163,.024,.031,silver,M.METAL)
   if(l===2){
    q.front(k*.644,h-.029,.517,.109,.036,brass,M.METAL)
    q.front(k*.644,h-.027,.52,.084,.027,buff)
   }
  }
 }
 if(!l)return
 if(j!==1)basin(q.sub(-.422,0),l)
 else{
  const bin=q.sub(-.457,.248)
  bin.box(0,1.087,0,.485,.317,.26,sable,M.METAL)
  bin.box(0,1.106,.139,.422,.216,.021,steel,M.METAL)
  bin.front(0,1.114,.152,.378,.161,0x4f6567,M.CHROME)
  sign(bin,0,1.087,.156,.332,.069,'STERILIZER',ivory,'Sans',620)
 }
 q.box(.184,.932,.393,.643,.009,.274,0x232429,M.MATTE)
 flasks(q,.219,.118,l,j)
 for(let i=0;i<3;i++)trimmer(q,.037+i*.094,.941,.401,l,(i+j)%3)
 q.pole(.689,.338,.929,.18,.066,0x236869,M.GLAZE,.071,13)
 q.pole(.689,.338,1.107,.028,.073,silver,M.CHROME,.069,13)
 q.pole(.689,.338,1.132,.021,.021,silver,M.CHROME)
 if(j===0){
  const till=q.sub(-.917,.082)
  till.box(0,1.122,.173,.311,.375,.314,black,M.METAL)
  till.front(0,1.133,.335,.284,.028,steel,M.METAL)
  till.front(0,1.232,.336,.24,.109,0x2d4540,M.GLASS)
 }
 if(l!==2)return
 const hook=q.sub(.895,.157)
 for(let i=0;i<=8;i++){
  const h=.972+.178*sin(i*.33)
  hook.box(0,h,(i-3)*.023,.02,.109,.016,i%2?walnut:sable,M.PLANK)
 }
 hook.box(0,.952,.076,.071,.05,.324,silver,M.METAL)
 // The coiled lead hangs below the worktop, on the barber's side.
 const coil=i=>[.335+.087*cos(i*.431),.784+.136*sin(i*.431)-i*.0013,.597-.0006*i]
 let a=[.289,.95,.503]
 for(let i=0;i<43;i++){
  const b=coil(i)
  q.pipe(a,b,.0051,sable,M.MATTE,.0051,5,false)
  a=b
 }
 q.pipe(a,[.282,.925,.201],.0051,sable,M.MATTE,.0051,5)
 for(let k=0;k<5;k++){
  let u=.851-.022*k,t=.448+.011*k
  q.box(u,.934,t,.012,.005,.159,j%2?mint:sable,M.MATTE)
  for(let i=0;i<9;i++)q.box(u+.008,.935,t+i*.01-.064,.022,.004,.003,sable,M.MATTE)
 }
}
function stationEnds(f,l){
 // Fill the ends of the counter under the mirror with a towel
 // cubby and a lidded bin. The two gaps have different widths.
 for(let [i,d]of [2.94,5.265].entries()){
  const q=f.sub(-2.113,-d,-pi/2)
  if(!i){
   q.box(0,.427,.222,.236,.799,.383,sable,M.MAPLE)
   for(let y of [.087,.356,.643])q.box(0,y,.378,.211,.025,.237,walnut,M.PLANK)
   if(l)for(let j=0;j<3;j++)for(let t of pair){
    let x=t*.043,y=.145+j*.269
    q.pipe([x,y,.355],[x,y,.491],.043,milk,M.FABRIC,.043,10)
    q.disk(x,y,.493,.017,.018,buff,M.FABRIC,9)
   }
  }else{
   q.pole(0,.29,.012,.519,.126,steel,M.CHROME,.149,17)
   q.pole(0,.29,.515,.037,.154,black,M.MATTE,.154,17)
   q.pole(0,.29,.546,.067,.153,steel,M.CHROME,.128,17)
   q.box(0,.042,.433,.111,.027,.102,black,M.MATTE)
  }
 }
}
function mirror(f,l){
 const q=f.sub(-2.114,-4.251,-pi/2)
 q.box(.073,1.832,.027,7.119,1.771,.051,sable,M.PLANK)
 // Silvered wall panels reflect the other customers and the street.
 q.front(.062,1.863,.057,6.994,1.517,0x99a49e,M.MIRROR)
 for(let i of [-3.418,-1.297,1.006,3.548]){
  q.box(i,1.867,.079,.04,1.573,.038,oak,M.METAL)
  if(l===2)q.front(i,1.869,.101,.021,1.535,brass,M.CHROME)
 }
 for(let y of [1.107,2.634])q.box(.057,y,.068,7.011,.054,.063,walnut,M.MAPLE)
 if(!l)return
 for(let j=0;j<3;j++)for(let k=0;k<2;k++)bulletin(q.sub(0,.127),-3.538+.373*k,1.598+.353*j,.293,.341,j+3*k,l)
 for(let i=0;i<3;i++){
  const a=q.sub(cuttingD[i]-4.251,.167)
  a.box(0,2.54,-.033,1.309,.113,.143,sable,M.METAL)
  a.pipe([-.604,2.51,.038],[.604,2.51,.038],.024,0xfff3cf,M.GLOW,.024,10)
 }
 for(let j=0;j<5;j++)bulletin(q,-3.058+j*.739,2.921,.42,.405,1+j,l)
 const clock=q.sub(.833,.162)
 clock.pipe([0,2.848,-.144],[0,2.848,-.005],.214,black,M.GLAZE,.218,22)
 sign(clock,0,2.848,0,.451,.451,oldClock())
}

function car(f,w,c,l,truck=false){
 const s=w/.229
 f.box(0,.046*s,0,w,.041*s,.093*s,c,M.GLAZE)
 f.box(.016*s,.083*s,0,truck?w*.343:w*.611,.053*s,.084*s,c,M.GLAZE)
 f.front(.017*s,.084*s,.043*s,truck?.051*s:.127*s,.035*s,0x21353b,M.GLASS)
 f.box(.029*s,.084*s,.043*s,.007*s,.041*s,.005*s,c,M.GLAZE)
 for(let i of pair)for(let j of pair){
  let x=.075*s*i,z=.041*s*j
  f.pipe([x,.024*s,z],[x,.024*s,z+j*.016*s],.024*s,black,M.MATTE,.024*s,10)
  let Z=z+j*.018*s
  f.pipe([x,.024*s,Z],[x,.024*s,Z+j*.004*s],.013*s,silver,M.CHROME,.012*s,9)
 }
 if(!l)return
 for(let i of pair){
  f.box(i*.109*s,.038*s,0,.014*s,.014*s,.109*s,silver,M.CHROME)
  f.box(-.114*s,.052*s,i*.026*s,.007*s,.012*s,.016*s,ivory,M.GLOW)
 }
 if(truck){
  f.box(.082*s,.078*s,0,.062*s,.026*s,.099*s,c,M.GLAZE)
  vessel(f,.022*s,.109*s,0,.043*s,.02*s,.036*s,c,M.GLAZE,beacon,10)
 }
}
function toys(f,l){
 f.box(-.605,.157,-.427,2.919,.312,.468,walnut,M.PLANK)
 f.box(-.59,.333,-.429,2.916,.036,.471,ivory,M.MATTE)
 if(!l)return
 car(f.sub(-.904,-.334,-.162,.351),.177,0xc15d28,l)
 car(f.sub(-.211,-.309,.108,.351),.223,0xebdfa4,l)
 car(f.sub(.086,-.332,-.103,.351),.203,red,l,true)
 car(f.sub(.456,-.291,.438,.351),.184,0x234f6a,l)
 const loader=f.sub(-1.444,-.348,-.139,.351)
 car(loader,.296,0xeba426,l,true)
 for(let s of pair)loader.beam([.037,.093,s*.051],[.177,.049,s*.051],.027,.02,0xf0a724,M.GLAZE)
 loader.box(.183,.028,0,.032,.051,.131,0xd69213,M.METAL)
 loader.box(.166,.052,0,.026,.019,.132,0xf6bd39,M.GLAZE)
 for(let i=0;i<2;i++){
  const q=f.sub(i?.687:-1.821,-.289,.091-i*.114)
  q.box(0,.552,0,.264,.402,.073,i?walnut:mint,M.PLANK)
  sign(q,0,.561,.041,.243,.362,card490(i))
  q.sub(0,-.041,pi).front(0,.561,0,.212,.323,ivory,M.FABRIC)
 }
}
export function equipment490(f,l){
 mirror(f,l)
 stationEnds(f,l)
 for(let i=0;i<3;i++)service(f,l,i)
 barberSeats(f.b,(q,k,high)=>hydraulic(q,l,high))
 news490(f,l)
 toys(f,l)
}
