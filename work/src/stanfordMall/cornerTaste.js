// The small food bays on the east front, from the gelateria on the
// former Therabody lease to the Chipotle counter north of Pinkberry.
import {pi,M,rng,sin,cos,TAU,tint} from '../palette.js'
import {sign,pic} from '../atlas.js'
import {glass,tablet} from '../display.js'
import {bacio,berry,chipotle} from './cornerPlan.js'
import {milk,black,brass,glow,chrome,wall,rail,boards,canopy,letters} from './shopfront.js'
import {portal,rowLamps,litShop,awning,blade} from './boutique.js'
import {showrooms,ticket} from './tailor.js'
import {tables,beech,bistro,outdoor} from './table.js'
import {rounded,globe,lampwell,casework,desk,runway} from './retail.js'
import {panel,sconce} from './fabric.js'
import {spots,placard} from './fittings.js'
import {cold,menu,prep,mixer,espresso,takeout,mixing} from './counter.js'
import {soft,gelato} from './sandCoffee.js'
import {ring,leafPot,roundArch} from './salon.js'
import {lantern} from './atelier.js'
import {bottle} from './merch.js'
import {crock} from './ddHome.js'

const P=pi*.5,pearl=0xf4eddf,cream=0xf8e8c8,ochre=0xd9a33e,ivory=0xf1e5ce,white=0xedeee8
const cocoa=0x744631,fudge=0x542e22,teak=0x986541,latte=0xcd9667,base=0xcaac85,honey=0xc6883d
const lime=0x96be37,pink=0xdc5c99,leaf=0x7da337,tangerine=0xe87f22,mango=0xffc321
const gold=0xd9b862,pewter=0xa5a498,steel=0x777879,zinc=0x626971,iron=0x383634,coal=0x282626
const mint=0x95b8ae,sea=0x518c88,berryRed=0xbf4644,chili=0x912d1c,terra=0x9e4121
const shades=[cream,0xaeca81,0xedb4bb,cocoa,0xebd294,0x722e27,0xb47039,white,0xfabc40]
const melon=[berryRed,0xe2c684,0x72663e,mango,0xcf6269,lime,0x5f4850,0xd2a664]
const fruits=[0xd35f32,0x89a43a,0xf8b331,0x74572f,white,0x505638,0xd9debf,0x69a1bd]
const sorbet=(p,l,kind,guest,R)=>{
 if(l<2||!guest)return
 let q=p.sub(.044,.067,0,.776)
 q.pole(0,0,.001,.083,.043,white,M.MATTE,.069,11)
 q.pole(0,0,.076,.015,.072,gold,M.METAL,.072,11)
 for(let j=0;j<3;j++)q.ball(sin(j*2.11)*.027,.117,cos(j*2.11)*.029,.041,R.pick(shades),M.FABRIC,.037,.037,7)
 q.pipe([.012,.102,.006],[.079,.241,-.01],.006,0xb4cab1,M.MATTE)
 q.flat(-.119,.003,.042,.104,.087,cream,M.MATTE)
}
const crema=[.16,.445,.517,.906]
const dessert=[
 [.786,-2.073,.053,.701,[21,28],0,beech,true,sorbet],
 [.814,-4.448,-.03,.691,[0,23],0,beech,true,sorbet],
 [4.957,-1.787,.04,.73,[0,35],0,beech,true,sorbet]]
const scoops=[
 [.721,-6.664,.879,.892,0,'botany'],[4.908,-3.894,.838,.826,.014,'cone'],
 [2.566,-8.487,4.79,.958,0,'flavors'],[4.481,-7.201,1.514,.952,P,'pay'],
 [1.13,-11.476,1.683,.796,0,'espresso'],[3.047,-11.41,1.978,.771,0,'cream'],[4.669,-11.442,1.137,.732,0,'case'],
 [2.78,-12.221,5.51,.136,0,'rear'],[.593,-15.54,4.998,.743,-P,'work'],
 [2.861,-18.196,4.798,.869,0,'cold']]
function scoopTray(p,l,w){
 p.box(0,.426,0,w,.822,.914,mint,M.METAL)
 p.box(0,.158,0,w+.019,.216,.947,0xc6a968,M.CHROME)
 p.box(0,.859,0,w+.059,.073,.983,white,M.LIMESTONE)
 for(let i=0;i<35;i++)p.box((i-17)*w/35,.461,.463,.051,.457,.017,0xc6ddd1,M.METAL)
 for(let s of [-1,1]){
  p.pipe([s*(w*.5-.011),.881,.415],[s*(w*.5-.011),1.361,.426],.018,brass,M.CHROME)
  p.pipe([s*(w*.5-.011),1.359,.428],[s*(w*.5-.011),1.359,-.281],.018,brass,M.CHROME)
 }
 p.box(0,1.388,.091,w-.027,.027,.682,0xc7dddb,M.GLAZE)
 glass(p,0,w-.024,.941,1.353,.422,.169)
 p.box(0,1.335,.446,w,.043,.067,brass,M.CHROME)
 p.box(0,1.314,.392,w-.041,.029,.043,0xfff4db,M.GLOW)
 const N=11,R=rng(183)
 for(let i=0;i<N;i++){
  let x=(i+.5-N*.5)*(w-.126)/N
  const c=i%2?0xd3b570:white
  p.box(x,1.094,.431,.212,.097,.017,c,M.MATTE)
  if(l===2)p.box(x,1.101,.444,.137,.013,.01,0x917c65,M.MATTE)
  for(let s of [-1,1]){
   let q=p.sub(x,s*.196,0,.921),t=shades[(i+2*s+9)%9]
   q.pole(0,0,.003,.064,.169,chrome,M.CHROME,.189,15)
   q.pole(0,0,.059,.013,.165,t,M.FABRIC,.166,13)
   if(l===2)for(let j=0;j<4;j++)q.ball(cos(j*1.671)*.052,.086,sin(j*1.671)*.042,.081,tint(t,R.b(.965,1.097)),M.FABRIC,R.b(.026,.054),.082,9)
   if((i+s)%5===0)q.pipe([0,.053,0],[.062,.261,-.092],.013,pewter,M.CHROME)
  }
 }
}
function bacioStore(q,l,u){
 const {w,d}=u
 portal(q,l,u,7.893,0xf2e9d7,M.CUT_STONE,sea,3.469,.288,1,.259,0,-.112,false,0)
 for(let x of [.139,w-.149]){
  q.box(x,1.786,.094,.184,3.631,.138,mint,M.METAL)
  sconce(q,l,x,2.641,.189,.341,brass)
 }
 awning(q,l,w*.5,w-.064,3.001,1.171,0xd4e2d4,'GELATO  •  CAFFÈ',sea,brass)
 letters(q,w*.5,4.27,.136,4.078,.679,'Bacio di Latte',cocoa,'Serif',606,1,false,.031)
 sign(q,w*.5,3.789,.082,2.341,.139,'GELATO   •   ITALIANO',cocoa,'Sans',543,4)
 litShop(q,l,u,3.935,0xf3ebdc,M.STUCCO,white,2,15,mint)
 if(!l)return
 tables(q,l,null,dessert,beech)
 spots(q,l,scoops,(p,w,d,k)=>{
  switch(k){
   case 'flavors':scoopTray(p,l,w);break
   case 'cone':
    p.pole(0,0,0,.628,.311,white,M.CUT_STONE,.269,19)
    p.pole(0,0,.627,.034,.396,brass,M.CHROME,.404,21)
    gelato(p.sub(0,0,0,.661),l,0xcfb879,3.264)
    break
   case 'pay':desk(p,l,w,d,mint,M.MAPLE,gold,'Bacio di Latte',cocoa);break
   case 'botany':leafPot(p,l,1.567,0xc8b489,true);break
   case 'cream':
    prep(p,l,w,honey,M.PLANK,cream,chrome,.916)
    for(let j=0;j<4;j++){
     let t=p.sub((j-1.5)*.379,0,0,.932)
     crock(t,shades[j],l,.962)
     for(let i=0;i<3;i++)t.pole((i-1)*.073,0,.271,.171,.006,honey,M.MATTE,.057,9)
    }
    break
   case 'case':cold(p,l,w,2.072,brass,4,[sea,white,pearl]);break
   case 'espresso':
    prep(p,l,w,teak,M.PLANK,cream)
    espresso(p.sub(0,0,0,.96),l,1.093,brass)
    break
   case 'rear':
    wall(p,-w*.5,w*.5,0,3.914,cream,M.STUCCO,.095,.016)
    menu(p.sub(-.536,.103,0,2.888),l,3.793,1.046,sail,0x534a38,['GELATO','CAFFÈ','AFFOGATO'])
    break
   case 'work':prep(p,l,w,chrome,M.METAL,white);break
   case 'cold':cold(p,l,w,1.612,chrome);break
  }
 })
 for(let x of [.198,w-.192])for(let i=0;i<18;i++){
  const g=q.sub(x,-.628-i*.527,x<2?-P:P)
  g.box(0,.497,0,.522,.983,.047,i%3?mint:0x90b0aa,M.MAPLE)
  g.box(0,1.043,0,.528,.067,.071,brass,M.CHROME)
 }
 let p=q.sub(5.418,-5.918,P)
 ring(p,0,2.242,.026,.762,brass,M.CHROME,.032,22)
 sign(p,0,2.222,.074,1.29,.288,'Bacio',cocoa,'Serif',574,2)
 for(let x of [.817,2.147,3.434,4.788])lantern(q,l,x,-8.249,2.569,3.933,.249,brass,0xfff0cd)
 for(let z of [-2.011,-4.368])globe(q,.868,2.382,z,.221,brass,3.921,l)
}
const sail=0xf6ecde
const bowls=[
 [.68,-1.654,.038,.677,[27,0],0,beech,true,sorbet],
 [.716,-3.948,-.08,.688,[0,31],0,beech,true,sorbet]]
const scooped=[
 [3.923,-2.696,2.115,.669,P,'tall'],[1.421,-6.095,2.423,.868,0,'fruit'],[3.311,-6.074,1.289,.866,0,'counter'],
 [.697,-7.786,1.931,.716,-P,'mixer'],[1.77,-9.076,2.448,.741,0,'soft'],[3.669,-9.076,1.079,.862,0,'cold'],
 [2.279,-9.827,4.461,.094,0,'back']]
function pinkLogo(q,x,y,z,w,c){
 let p=q.sub(x,z,0,y)
 p.ball(-.487*w,.021*w,.008,.061*w,pink,M.MATTE,.064*w,.023*w,12)
 p.pipe([-.495*w,.068*w,.027],[-.545*w,.113*w,.027],.022*w,c,M.MATTE,.009*w,9)
 p.pipe([-.485*w,.076*w,.028],[-.466*w,.136*w,.028],.024*w,leaf,M.MATTE,.003*w,9)
 sign(p,.071*w,.011*w,.052,.941*w,.211*w,'pinkberry',c,'Sans',658,0)
}
function pinkberry(q,l,u){
 const {w,d}=u
 portal(q,l,u,7.71,0xebeadd,M.EGGSHELL,0x989990,3.303,.187,1,.114,0,-.107,false,0)
 for(let i=0;i<11;i++)rail(q,.054,w-.062,3.44+i*.159,.074,.114,0xdfdecb,.082,M.STUCCO)
 rail(q,0,w,3.387,.471,.097,white,.041)
 pinkLogo(q,w*.523,5.899,.149,3.453,leaf)
 litShop(q,l,u,3.671,white,M.STUCCO,white,2,15,lime)
 if(!l)return
 tables(q,l,null,bowls,beech)
 spots(q,l,scooped,(p,w,d,k)=>{
  switch(k){
   case 'tall':cold(p,l,w,1.791,chrome,4,fruits);break
   case 'fruit':
    mixing(p,l,w,.812,lime,melon,3)
    p.box(0,.384,.426,w,.663,.022,lime,M.STUCCO)
    pinkLogo(p,0,.425,.457,1.504,white)
    break
   case 'counter':
    desk(p,l,w,d,white,M.MAPLE,lime)
    for(let j=0;j<3;j++)takeout(p.sub(-.456+j*.12,.191,0,.943),l,pink,white,.824)
    break
   case 'mixer':
    prep(p,l,w,white,M.TILE,chrome)
    for(let j=0;j<4;j++)mixer(p.sub((j-1.5)*.424,.05,0,.958),l,j,white)
    break
   case 'soft':soft(p,l,w);break
   case 'cold':cold(p,l,w,1.94,white,4,[white,pink,lime,tangerine]);break
   case 'back':
    wall(p,-w*.5,w*.5,0,3.723,white,M.STUCCO,.125,.037)
    menu(p.sub(0,.111,0,2.896),l,3.771,.858,white,0x6e873e,['YOGURT','TOPPINGS','SMOOTHIES'])
    break
  }
 })
 for(let i=0;i<6;i++){
  let x=(i%3)*.897+1.395,z=-3.729-(i>>1)*.723
  lantern(q,l,x,z,2.355+.27*cos(i*3.116),3.712,.174+.052*sin(i),chrome,i%2?0xfcf2d1:0xc2e576)
 }
 for(let i=0;i<5;i++){
  let p=q.sub(.151,-1.206-i*.926,-P)
  p.disk(0,1.729+.183*sin(i),.022,.373,.373,[mango,pink,lime,leaf,tangerine][i],M.MATTE,19)
  p.disk(.112,1.867+.183*sin(i),.029,.122,.127,white,M.MATTE,11)
 }
}

const salsa=[0x8b5c32,0xb75826,0x593725,0x8f9f41,0xd44726,0xd9d563,0x5d903d,0xd7d5ab]
function bowl(q,l,k,guest,R){
 if(l<2||!guest)return
 let p=q.sub(0,.047,0,.778)
 p.pole(0,0,.004,.043,.093,0xd3be9c,M.PLA,.126,12)
 p.pole(0,0,.048,.012,.119,salsa[3],M.MATTE,.118,11)
 for(let i=0;i<15;i++)p.ball(R.b(-.073,.073),.069,R.b(-.067,.072),.023,R.pick(salsa),M.MATTE,.015,.019,5)
 p.pipe([-.081,.049,-.011],[-.146,.117,.113],.006,black,M.MATTE)
 takeout(p.sub(.181,.092,.19),l,pearl,chili,1.126)
}
const dining=[
 [1.329,-1.426,.017,.884,[21,25],0,beech,false,bowl],[5.883,-1.355,-.015,.823,[0,35],0,beech,false,bowl],
 [1.113,-4.154,.014,1.422,[32,24,0,30],0,beech,false,bowl],[5.999,-4.097,.01,1.438,[25,0,26,29],0,beech,false,bowl],
 [1.138,-7.033,.024,1.466,[0,21,0,31],0,beech,false,bowl],[6.044,-6.927,.016,1.439,[0,31,29],0,beech,false,bowl],
 [5.995,-9.312,.012,.866,[23,22],0,beech,false,bowl]]
const limeRice=[
 [.748,-9.461,1.148,.692,0,'pickup'],[1.26,-12.994,1.916,.883,0,'sale'],
 [4.563,-13.029,4.611,.864,0,'salsa'],[5.955,-11.927,1.266,.444,P,'guide'],
 [.857,-15.443,2.879,.897,-P,'drink'],[2.51,-16.759,2.164,.832,0,'grill'],[4.778,-16.772,2.364,.817,0,'grill'],
 [6.654,-15.897,2.388,.733,P,'rice'],[3.651,-17.719,7.248,.151,0,'rear']]
function chiliMark(q,l,w=.279){
 ring(q,0,0,0,w,cream,M.METAL,.019,22)
 let pts=[[-.104,-.673],[.192,-.511],[.341,-.291],[.471,.139],[.272,.298],[-.032,.317],[-.082,.054],[.008,-.334],[-.117,-.732]]
 for(let j=1;j<pts.length;j++){
  let [x,y]=pts[j-1],[X,Y]=pts[j]
  q.pipe([x*w,y*w,.021],[X*w,Y*w,.021],.026*w,cream,M.METAL,.025*w,5)
 }
 q.pipe([.231*w,.278*w,.017],[.041*w,.594*w,.017],.044*w,cream,M.METAL)
}
function pepper(q,l,u){
 const {w,d}=u
 portal(q,l,u,7.552,0x818484,M.CHARCOAL,iron,3.177,.731,1,.165,2.594,-.271,false,0)
 for(let i=0;i<11;i++)rail(q,.032,w-.039,3.58+i*.374,.043,.016,0x555860,.068)
 canopy(q,.578,w-.682,1.402,3.113,iron,0x565553,l,{h:.183,n:4})
 for(let x of [1.071,3.632,6.027])q.pipe([x,3.207,1.302],[x,4.143,.071],.026,steel,M.CHROME)
 let g=q.sub(3.538,.194,0,4.658)
 g.box(0,0,0,4.889,1.018,.229,cream,M.METAL)
 g.box(0,0,.094,4.772,.916,.127,chili,M.METAL)
 sign(g,.458,.046,.182,3.676,.468,'CHIPOTLE',white,'Sans',837,5,true)
 sign(g,.448,-.247,.183,2.652,.101,'M E X I C A N   G R I L L',white,'Sans',729,1)
 chiliMark(g.sub(-1.899,.192),l,.369)
 for(let x of [1.454,2.858,4.246,5.659]){
  q.pipe([x,5.567,.051],[x,5.674,.881],.023,iron,M.METAL)
  q.pole(x,.878,5.51,.175,.114,iron,M.METAL,.064,11)
  q.pole(x,.878,5.501,.022,.087,glow,M.GLOW)
 }
 litShop(q,l,u,4.189,0xaaa69d,M.CONCRETE,steel,0,15,iron)
 if(!l)return
 tables(q,l,null,dining,beech)
 spots(q,l,limeRice,(p,w,d,k)=>{
  switch(k){
   case 'salsa':
    mixing(p,l,w,.957,chrome,salsa,2)
    for(let j=0;j<29;j++)p.box((j-14)*w/29,.461,.433,w/29-.008,.772,.059,j%2?0x9b9991:0xafa89a,M.METAL)
    p.box(0,.096,.447,w,.156,.062,0x585856,M.METAL)
    p.box(0,.906,.464,w,.146,.143,0xd2c19e,M.MAPLE)
    break
   case 'sale':
    desk(p,l,w,d,steel,M.METAL,chrome)
    for(let j=0;j<5;j++)p.box(-.649+.169*j,1.095,.157,.148,.296,.121,0xba985e,M.MATTE)
    break
   case 'pickup':
    p.box(0,1.007,-.254,w,1.953,.129,iron,M.METAL)
    for(let j=0;j<4;j++){
     p.box(0,.219+j*.423,0,w,.048,d,teak,M.MAPLE)
     if(j===1||j===3)for(let i=0;i<3;i++){
      const f=p.sub((i-1)*.304,.081,0,.246+j*.423)
      f.box(0,.137,0,.206,.273,.178,0xc5975e,M.MATTE)
      f.box(0,.198,.098,.092,.121,.011,cream,M.MATTE)
     }
    }
    sign(p,0,1.906,-.159,w*.879,.105,'PICKUP',milk,'Sans',777,4)
    break
   case 'grill':
    prep(p,l,w,chrome,M.METAL,steel)
    for(let j=0;j<4;j++){
     let x=(j-1.5)*.506
     p.box(x,.969,.031,.414,.074,.446,iron,M.METAL)
     p.pole(x,.024,1.007,.231,.156,chrome,M.METAL,.167,15)
     p.pole(x,.024,1.239,.017,.171,pewter,M.METAL,.103,11)
     p.pole(x,.024,1.261,.051,.051,iron,M.METAL)
    }
    p.box(0,2.311,0,w,.431,.955,steel,M.METAL)
    p.box(0,2.076,0,w-.113,.029,.796,glow,M.GLOW)
    break
   case 'drink':cold(p,l,w,1.978,iron,5,[white,chili,black,mango,sea]);break
   case 'guide':
    p.pole(0,0,0,.126,.138,chrome,M.METAL)
    p.pole(0,0,.094,1.239,.03,steel,M.METAL)
    p.box(0,1.431,0,.59,.456,.094,iron,M.METAL)
    sign(p,0,1.455,.054,.464,.089,'ORDER',milk,'Sans',712,4)
    break
   case 'rice':
    prep(p,l,w,chrome,M.METAL,steel)
    for(let j=0;j<3;j++){
     const s=p.sub((j-1)*.598,.011,0,.961)
     s.pole(0,0,.027,.307,.222,white,M.METAL)
     s.pole(0,0,.337,.036,.227,chrome,M.CHROME)
     s.box(0,.205,.218,.247,.085,.033,steel,M.METAL)
    }
    break
   case 'rear':wall(p,-w*.5,w*.5,0,4.237,steel,M.METAL,.153,.018);break
  }
 })
 menu(q.sub(3.69,-13.689,0,3.181),l,6.294,1.124,0x4a3227,cream,['BURRITOS','BOWLS','TACOS','SIDES','DRINKS'])
 for(let x of [1.043,3.717,6.305])q.pole(x,-13.687,3.729,.54,.023,steel,M.METAL)
 for(let x of [.157,w-.158]){
  let t=q.sub(x,-5.896,x<1?-P:P)
  for(let j=0;j<8;j++)t.box(0,.215+j*.158,.026,11.297,.148,.091,j%2?teak:0x9b7753,M.PLANK)
  for(let i=0;i<4;i++){
   let p=t.sub((i-1.5)*2.524,.081,0,2.562)
   p.box(0,0,0,1.715,1.657,.071,0x8d6546,M.PLANK)
   for(let j=0;j<7;j++)for(let k=0;k<7;k++){
    let m=(j*k+11*i)%5
    p.box((j-3)*.217,(k-3)*.216,.061+.011*m,.203,.201,.084,[cocoa,teak,terra,honey,fudge][m],M.MAPLE)
   }
  }
 }
 for(let x of [1.146,6.051]){
  q.pipe([x,3.88,-.456],[x,3.857,-12.894],.158,chrome,M.METAL,.158,12)
  for(let z of [-1.414,-4.101,-6.961,-9.436]){
   q.pole(x,z,2.897,.844,.014,iron,M.METAL)
   q.pole(x,z,2.713,.197,.181,0xbab1a3,M.METAL,.073,12)
   q.pole(x,z,2.677,.051,.155,glow,M.GLOW,.164,14)
  }
 }
}
export const outdoorBowl=bowl,iceDish=sorbet
export function cornerTaste(plan){
 showrooms(plan,[
  [bacio,bacioStore,scoops,[[3.46,-9.683,.173,25,pearl],[1.266,-9.895,.261,24,mint],[3.179,-7.307,2.962,32],[2.356,-6.125,-2.68,23],[1.774,-7.447,2.416,27],[4.019,-5.661,-.967,33]],M.TERRAZZO,0xdecdb3],
  [berry,pinkberry,scooped,[[1.614,-7.226,.229,22,lime],[3.345,-7.282,.067,21,pink],[2.462,-4.963,2.784,29],[1.733,-3.347,.869,26]],M.PENNY,0xcccab9],
  [chipotle,pepper,limeRice,[[1.744,-14.636,.341,26,coal],[3.753,-14.214,.046,21,coal],[5.443,-14.778,.347,24,iron],[4.672,-11.947,3.078,22],[3.177,-11.787,-2.741,32],[2.051,-11.583,2.718,27],[5.649,-10.687,2.081,25],[1.837,-9.243,-1.525,31]],M.CONCRETE,0xa49d94]
 ])
 for(let [u,series]of [[bacio,dessert],[berry,bowls],[chipotle,dining]])tables(u.q,0,plan,series,beech)
}
