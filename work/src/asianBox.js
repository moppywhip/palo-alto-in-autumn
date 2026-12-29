// Two doors, one stand-up table and the open kitchen at the back of
// suite 21. Use the newer charcoal surround with a deep orange reveal.
import {M,pi,cos,sin,tint} from './palette.js'
import {sign} from './atlas.js'
import {glazing,glass} from './display.js'
import {swing} from './doors.js'
import {envelope} from './villageRoom.js'
import {asianBox as room} from './villageCorners.js'
import {abMark,abMenu,seal,abSteps,circleCard} from './asianInk.js'
import {bamboo,kitchen,rail,showcase,bag,tea,placeSetting,mealBox} from './asianKitchen.js'
import {register} from './shopTill.js'

const coal=0x36353b,frame=0x29272a,clay=0xc56726,steel=0xc0bdb1,black=0x211f20,
 lime=0x93a734,leaf=0x658645,ash=0x5b5149,silver=0xc5c4be,white=0xffffff,cream=0xf9f0de,
 elm=0xa86c34,rattan=0xab773c,shade=0x76502d,dark=0x432b1f,tile=0xe6e1d5,pumpkin=0xe98826
const span=4.89
function sideWall(q,l){
 const L=room.returnLength
 q.box(L*.5,2.658,-.081,L,.568,.318,coal,M.PLANK)
 q.box(L*.5,2.401,-.02,L,.113,.336,frame,M.METAL)
 q.box(L*.5,-.089,-1.341,L,.164,2.847,ash,M.CONCRETE)
 const pier=(a,b,c)=>{
  const x=(a+b)*.5,w=b-a
  q.box(x,1.21,-.041,w,2.429,.206,c,M.STUCCO)
  q.box(x,.076,.047,w,.159,.127,frame,M.METAL)
 }
 pier(.016,.302,coal);pier(3.322,3.809,coal);pier(5.596,8.321,0x514e4c)
 pier(8.321,11.978,0x514e4c)
 for(let [a,b,n]of [[.286,3.357,3],[3.775,5.613,2]]){
  let x=(a+b)*.5,w=b-a
  q.box(x,.351,-.089,w,.701,.168,coal,M.STUCCO)
  q.box(x,.696,-.02,w+.029,.147,.206,coal,M.PLANK)
  q.box(x,.124,-.011,w+.016,.249,.138,coal,M.PLANK)
  glazing(q,x,w-.098,.767,2.329,n,frame,l,-.1,0,.078,.319)
  for(let y of [.767,2.318])q.box(x,y,-.026,w,.047,.193,clay,M.METAL)
  for(let i=0;i<=n;i++)q.box(a+.048+i*(w-.096)/n,1.561,-.01,.091,1.613,.135,frame,M.METAL)
  if(l){
   for(let j=0;j<Math.floor(w/.042);j++)q.box(a+.029+j*.042,.397,-.003,.024,.417,.029,0x4f4540,M.PLANK)
   for(let i=0;i<n;i++){
    const t=q.sub(a+(i+.5)*w/n,0)
    t.front(0,1.554,-.089,.222,.221,white,M.SIGN,seal())
   }
  }
 }
 // The menu case and a recessed service entrance face the loading end.
 q.box(6.809,1.511,.092,1.714,.781,.096,frame,M.METAL)
 for(let j=0;j<2;j++)q.front(6.819+(j-.5)*.813,1.51,.143,.799,.523,white,M.SIGN,abMenu(j))
 if(!l)return
 q.pole(3.564,.083,.032,2.419,.038,silver,M.METAL)
 q.front(3.573,1.461,.128,.351,.423,white,M.SIGN,abSteps())
 q.box(9.347,1.145,.074,1.255,2.273,.085,frame,M.METAL)
 q.box(9.347,1.131,.127,1.133,2.171,.053,coal,M.METAL)
 q.box(8.902,1.014,.181,.041,.299,.062,steel,M.METAL)
 sign(q,9.343,1.476,.157,.431,.068,'KITCHEN',cream,'Narrow',690,2)
 q.box(9.352,.216,.153,1.137,.33,.013,ash,M.METAL)
 q.front(11.015,1.31,.066,.654,.649,black,M.SIGN,abMark(2))
}
export function boxFront(f,l){
 let x=-span/2
 for(const a of [...room.extraDoors,room]){
  const edge=a.offset-a.opening/2
  const end=x<0&&edge>0?-.988:edge
  f.box((x+end)/2,1.237,-.036,end-x,2.475,.211,coal,M.STUCCO)
  if(edge>0)f.box((edge+.988)/2,1.233,-.036,edge-.988,2.467,.211,coal,M.STUCCO)
  const q=f.sub(a.offset,-a.recess)
  for(let s of [-1,1])q.box(s*a.opening*.5,1.228,.048,.09,2.451,.254,frame,M.METAL)
  swing(q,l,null,a.opening,2.179,frame,black,a.hinge,(p,n,s,w)=>{
   p.box(0,.176,0,w-.065,.199,.113,frame,M.METAL)
   if(n){
    p.front(0,1.526,.014,.24,.24,white,M.SIGN,seal())
    const t=p.sub(-s*(w/2-.117),0)
    t.box(0,1.139,.084,.067,.844,.051,frame,M.METAL)
    t.front(0,1.44,.111,.067,.114,white,M.SIGN,seal())
    for(let [i,c]of [...'PULL'].entries())sign(t,0,1.351-i*.052,.112,.04,.044,c,white,'Narrow',744)
   }
  })
  q.box(0,2.325,.105,1.146,.264,.27,coal,M.STUCCO)
  x=a.offset+a.opening/2
 }
 f.box((span/2+x)/2,1.228,-.036,span/2-x,2.458,.211,coal,M.STUCCO)
 // The transom and panel with a recessed border share orange inner trim.
 f.box(0,2.296,-.031,1.998,.319,.226,coal,M.STUCCO)
 f.box(0,.386,-.125,1.976,.777,.073,coal,M.STUCCO)
 for(let [y,h]of [[.109,.221],[.744,.208]])f.box(0,y,-.038,1.995,h,.218,coal,M.STUCCO)
 for(let s of [-1,1]){
  f.box(.953*s,.413,-.018,.081,.612,.178,coal,M.STUCCO)
  f.box(.982*s,1.501,-.055,.034,1.353,.219,clay,M.METAL)
  f.box(.911*s,.433,-.061,.011,.416,.079,clay,M.METAL)
 }
 glass(f,0,1.962,.818,2.172,-.105,.26)
 for(let y of [.219,.827,2.161])f.box(0,y,-.045,y<.3?1.814:1.992,.024,.216,clay,M.METAL)
 f.box(0,2.459,.18,1.452,.107,.227,frame,M.METAL)
 if(l){
  for(let i of [-1,1])f.box(.512*i,2.541,.194,.033,.164,.069,frame,M.METAL)
  for(let k=0;k<5;k++)f.front(0,2.415+k*.021,.295,1.332,.004,0x665650)
  f.front(0,1.539,-.091,.601,.556,white,M.SIGN,abMark(0))
  sign(f,0,1.158,-.094,1.347,.067,'FARM-TO-BOX FRESH FOOD.  EVERY DAY.',cream,'Narrow',729,2)
  for(let i of [0,1]){
   const x=1.026+i*.076
   f.box(x,1.926,.078,.064,.136,.017,cream,M.METAL)
   sign(f,x,1.925,.088,.048,.087,String(2-i),coal,'Narrow',593)
  }
  // The cart medallion is mounted on the right pier.
  f.front(2.329,1.458,.073,.199,.229,black,M.SIGN,abMark(2))
  f.box(-.801,1.006,-.087,.293,.345,.018,frame,M.METAL)
  for(let i=0;i<3;i++)sign(f,-.801,1.104-.097*i,-.073,.261,.041,['PALO ALTO','855 EL CAMINO','SUITE 21'][i],cream,'Narrow',661,1)
  f.front(.832,1.013,-.072,.224,.289,white,M.SIGN,abSteps())
 }
 sideWall(f.sub(span/2,0,-pi/2),l)
}
export function boxStock(f,l){
 envelope(f,room,0x5d5852,0x464448,0xd7d4c6,0x4d4a4a,black)
 if(!l)return
 interior(f,l)
}
function hanging(q,l){
 q.pole(0,0,2.331,.291,.008,frame,M.METAL,.008,6)
 q.pole(0,0,2.272,.091,.045,black,M.METAL,.038,9)
 q.pole(0,0,2.236,.049,.047,steel,M.METAL,.046,9)
 q.ball(0,2.171,0,.059,0xffdd93,M.GLOW,.094,.059,10)
 for(let i=0;i<10;i++){
  const t=q.sub(0,0,i*pi/5)
  t.pipe([.065,2.049,0],[.097,2.181,0],.004,black,M.METAL,.004,4)
  t.pipe([.097,2.181,0],[.04,2.269,0],.004,black,M.METAL,.004,4)
 }
 if(l===2){
  q.pole(0,0,2.047,.011,.069,black,M.METAL,.07,10,false)
  q.pole(0,0,2.171,.009,.102,black,M.METAL,.103,10,false)
 }
}
function ceiling(q,l){
 for(let x=-3;x<=3;x++)q.box(x*.669,2.656,-2.934,.114,.166,5.694,0x575458,M.PLANK)
 for(let j=0;j<2;j++){
  const z=-1.531-1.683*j
  hanging(q.sub(0,z),l)
  for(let s of [-1,1]){
   const t=q.sub(s*1.663,z)
   t.box(0,2.693,0,.49,.077,.519,s>0?black:steel,M.METAL)
   if(s<0)t.box(0,2.649,0,.462,.013,.454,0xffe8c0,M.GLOW)
   else for(let k=-4;k<=4;k++)t.box(.049*k,2.637,0,.021,.039,.484,silver,M.METAL)
  }
 }
 for(let z of [-1.693,-4.563,-5.533])q.box(0,2.614,z,4.753,.107,.103,ash,M.METAL)
 q.box(0,2.515,-5.979,4.659,.224,.674,tile,M.MATTE)
 for(let i=-2;i<=2;i++){
  const x=i*.843
  q.pole(x,-5.338,2.537,.115,.056,frame,M.METAL,.057,8)
  q.pole(x,-5.338,2.515,.031,.063,0xffe8bd,M.GLOW,.071,8)
 }
}
function art(q,l){
 q.box(0,1.326,-.032,5.563,2.649,.046,0x838c34,M.EGGSHELL)
 const t=q.sub(0,0,0,.105)
 if(l===2)bamboo(t,5.558,.897)
 else t.box(0,.447,0,5.556,.897,.059,rattan,M.MAPLE)
 for(let i=0;i<4;i++){
  const g=q.sub((i-1.5)*1.205,.026)
  g.disk(0,1.719,.017,.495,.495,shade,M.PLANK,32)
  g.front(0,1.719,.024,1.01,1.01,cream,M.SIGN,circleCard(3-i))
  g.box(0,2.439,.105,.124,.057,.241,ash,M.METAL)
  g.pole(0,.198,2.342,.127,.071,coal,M.METAL,.061,10)
  g.pole(0,.198,2.326,.017,.052,0xffdfac,M.GLOW,.057,10)
 }
}
function clock(q,l){
 q.disk(0,0,0,.182,.182,black,M.METAL,30)
 q.disk(0,0,.003,.162,.162,cream,M.MATTE,30)
 if(l===2){
  for(let i=0;i<12;i++)q.disk(.143*sin(i*pi/6),.143*cos(i*pi/6),.009,.008,.008,ash)
  q.pipe([0,0,.011],[.112,.06,.011],.005,ash,M.METAL,.004,5)
  q.pipe([0,0,.012],[-.021,.084,.012],.007,black,M.METAL,.006,5)
 }
}
function water(q,l){
 q.box(0,.491,0,1.798,.926,.38,ash,M.MAPLE)
 q.box(0,.958,0,1.875,.051,.506,coal,M.GLAZE)
 for(let i of [-1,1]){
  q.box(i*.446,.533,.206,.868,.766,.021,shade,M.MAPLE)
  q.box(i*.124,.79,.232,.155,.027,.044,steel,M.CHROME)
 }
 if(l!==2)return
 const p=q.sub(.612,.031,0,.99)
 p.pole(0,0,0,.242,.11,steel,M.CHROME,.104,14)
 p.pole(0,0,.239,.279,.119,0x8c9590,M.GLAZE,.127,14)
 p.pole(0,0,.518,.012,.128,steel,M.CHROME,.122,14)
 p.box(0,.263,.142,.028,.035,.102,coal,M.METAL)
 p.box(0,.246,.191,.021,.096,.024,black,M.METAL)
 sign(p,0,.381,.128,.163,.042,'WATER',white,'Narrow',729,4)
 for(let i=-1;i<=1;i++){
  const a=q.sub(.196+i*.098,.055,0,.987)
  a.pole(0,0,0,.165,.037,cream,M.MATTE,.042,9)
  for(let j=0;j<7;j++)a.pole(0,0,.118+j*.013,.005,.046,silver,M.MATTE,.046,9)
 }
 for(let i=0;i<4;i++)q.box(-.611,.993+i*.008,.019,.264,.007,.199,cream,M.MATTE)
}
function interior(f,l){
 ceiling(f,l)
 kitchen(f,l)
 art(f.sub(-2.357,-2.938,-pi/2),l)
 water(f.sub(0,-.368,pi),l)
 const table=f.sub(0,-2.396,0,1.076)
 table.box(0,-.044,0,.724,.087,2.956,0x502d1b,M.GLAZE)
 for(let i=-2;i<=2;i++)table.box(i*.138,.001,0,.137,.009,2.921,tint(dark,1+.068*cos(i*5)),M.MAPLE)
 for(let j of [-1,1])f.box(j*.232,.298,-2.441,.05,.041,2.481,black,M.METAL)
 for(let z of [-1.184,-3.673]){
  for(let j of [-1,1]){
   f.box(j*.263,.505,z,.076,1.012,.091,black,M.METAL)
  }
  f.box(0,.051,z,.595,.091,.13,frame,M.METAL)
 }
 placeSetting(table.sub(.103,-.353,-pi/2,.009),l,1)
 if(l===2)bag(table.sub(-.148,1.165,.31,.009),l)
 rail(f.sub(0,-6.164),l,4.757,.821,1.046)
 rail(f.sub(1.951,-5.38),l,.844,.701,1.046)
 rail(f.sub(-2.185,-5.128),l,.414,.807,.953)
 for(let i=0;i<2;i++)bag(f.sub(1.805+i*.303,-5.318+i*.114,.118-i*.32,1.047),l)
 showcase(f.sub(0,-5.592),l)
 for(let [i,x]of [-.932,.932].entries()){
  f.box(x,2.266,-5.824,1.864,.68,.109,coal,M.METAL)
  f.front(x,2.27,-5.762,1.829,.652,white,M.LIT,abMenu(i))
  f.pole(x,-5.821,2.594,.149,.02,frame,M.METAL,.021,9)
  register(f.sub(x*1.49,-6.276,0,1.046),l,'Asian Box',coal,['Base','Protein','Toppers','Sauce','Sides','Tea'])
  const p=f.sub(x*.891,-5.989,-.067*(i-.5),1.041)
  p.box(0,.159,0,.233,.317,.019,frame,M.METAL)
  p.front(0,.162,.012,.217,.293,white,M.SIGN,abSteps())
 }
 const left=f.sub(-2.114,-5.938)
 left.box(0,1.753,0,.457,1.403,.501,0xe8dec9,M.EGGSHELL)
 clock(left.sub(0,.261,0,1.982),l)
 left.front(0,1.417,.266,.344,.468,white,M.SIGN,abSteps())
 const right=f.sub(2.11,-5.968)
 right.box(0,1.761,0,.416,1.401,.467,rattan,M.MAPLE)
 right.front(0,1.661,.248,.38,.471,white,M.SIGN,abMark(1))
 sign(right,0,1.277,.257,.376,.079,'PICK UP',cream,'Narrow',773,2)
 if(l!==2)return
 for(let j=0;j<4;j++)f.box(-2.181,.993+j*.075,-5.093,.288,.072,.204,cream,M.MATTE)
 mealBox(f.sub(-.712,-6.274,-.093,1.049),l,2)
 tea(f.sub(.659,-6.178,.041,1.049),l)
}
