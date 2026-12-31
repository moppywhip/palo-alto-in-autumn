// Service side of the Palo Alto counter. The long pass, the yellow-lit
// header, two tills, drink fountains and the boarding on the return are
// individual fixtures and can be seen from the street through the doors.
import {M,pi,tint,cos,sin} from './palette.js'
import {sign} from './atlas.js'
import {glass} from './display.js'

const oak=0xc89c69,white=0xf7f0da,linen=0xe8dcc5,ice=0xcfd6cd,coal=0x252422,black=0x191612
const brass=0xb67c3e,sun=0xffbc16,steel=0xa9ada8,hot=0xffdc8a,green=0x718039
function sandwich(f,x,y,z,s){
 for(let [w,Y,h,c]of [[1,0,.201,0xdb8230],[1.18,.242,.273,0x934a1c],[1.104,.434,.073,green],[1.016,.635,.311,0xe7a048]]){
  f.box(x,y+Y*s,z,w*s,h*s,.006,c,M.MATTE,1)
 }
}
const cards=[
 ['SANDWICHES','Starbird','Cali Gold BBQ Bacon','Nashville Hot'],
 ['CHICKEN','Chicken Nuggets','Tenders','Wings'],
 ['FRESH','Salads','Fries','House Lemonade']
]
function display(f,l,j){
 f.box(0,0,0,1.274,.741,.091,coal,M.METAL)
 f.box(0,.405,-.096,.477,.213,.063,steel,M.METAL)
 if(!l)return
 f.front(0,0,.048,1.207,.689,j===1?0xffd266:0xfff4db,M.GLOW)
 const [title,...lines]=cards[j]
 sign(f,0,.23,.053,1.004,.079,title,black,'Sans',790,4)
 for(let [i,line]of lines.entries()){
  const y=.091-.166*i
  sign(f,.098,y,.053,.735,.062,line,coal,'Sans',730,1)
  const x=-.43
  if(j===0)sandwich(f,x,y-.032,.058,.1)
  if(j===1)for(let k of [-1,0,1])f.disk(x+.041*k,y+.006*k,.058+.002*k,.028,.032,[0xba6320,0xdf943e,0x9c5016][k+1])
  if(j===2)f.disk(x,y,.057,.066,.044,[green,0xcc7529,sun][i])
  if(l===2)f.front(.063,y-.054,.06,.69,.006,brass,M.MATTE)
 }
}
function till(f,l){
 f.box(0,.019,0,.187,.032,.15,coal,M.METAL)
 f.pole(0,0,.031,.194,.029,steel,M.METAL,.026,8)
 f.box(0,.249,-.032,.321,.204,.033,coal,M.METAL)
 f.box(0,.183,.049,.249,.135,.025,coal,M.METAL)
 if(l){
  f.front(0,.183,.064,.226,.116,white,M.GLOW)
  sign(f,0,.183,.067,.191,.042,'Starbird',black,'Sans',670,1)
  f.box(.234,.024,.076,.148,.044,.117,black,M.METAL)
  f.front(.234,.028,.137,.061,.01,ice,M.GLOW)
 }
}
function drinkTap(f,l,j){
 const liquid=[0x8e421b,0xe89839,0xf6dc94,0xb73631][j]
 // One clear acrylic hopper, a visible fill line and a sliding tap.
 f.box(0,.185,0,.249,.364,.216,steel,M.METAL)
 f.box(0,.048,.158,.239,.087,.143,ice,M.METAL)
 f.box(0,.091,.161,.221,.013,.123,black,M.METAL,31)
 f.box(0,.581,.052,.238,.436,.283,liquid,M.MATTE)
 f.box(0,.824,.053,.245,.042,.291,white,M.METAL)
 if(!l)return
 glass(f,0,.244,.339,.814,.198,.139)
 f.box(0,.391,.204,.084,.081,.069,ice,M.CHROME)
 f.pole(0,.214,.302,.073,.026,coal,M.MATTE,.021,6)
 f.box(0,.424,.243,.049,.119,.017,black,M.METAL)
 for(let x of [-.114,.114])f.box(x,.575,.195,.015,.453,.02,ice,M.CHROME)
 const label=['TEA','CITRUS','LEMONADE','BERRY'][j]
 f.front(0,.605,.209,.173,.184,sun,M.MATTE)
 sign(f,0,.627,.213,.151,.041,label,coal,'Sans',760,1)
 f.front(0,.57,.213,.092,.007,white,M.MATTE)
 if(l===2){
  for(let i=-4;i<=4;i++)f.flat(i*.022,.098,.163,.008,.108,steel,M.METAL)
  for(let i=0;i<3;i++)f.ball(.06*cos(i*4),.781-i*.037,.172,.021,white,M.GLASS,.014,.019,5)
 }
}
function fountain(f,l){
 f.box(0,.509,0,1.031,.972,.407,coal,M.METAL)
 f.box(0,.133,.189,1.036,.208,.307,steel,M.METAL)
 f.box(0,.247,.274,.963,.023,.129,black,M.METAL)
 f.box(0,.887,.26,1.119,.47,.225,coal,M.METAL)
 f.front(0,.894,.376,1.035,.392,sun,M.GLOW)
 if(!l)return
 sign(f,0,.907,.382,.842,.116,'FOUNTAIN',coal,'Sans',750,3)
 for(let j=0;j<6;j++){
  const x=(j-2.5)*.153
  f.box(x,.615,.241,.103,.15,.067,[0x7d221c,0x375d6c,0x81342b,0x527239,0x995620,0x4a5443][j],M.MATTE)
  f.pole(x,.25,.489,.063,.022,black,M.MATTE,.031,6)
  f.box(x,.442,.221,.057,.231,.019,steel,M.METAL)
 }
}
function drinks(f,l){
 f.box(0,.44,0,3.287,.865,.736,oak,M.PLANK)
 f.box(0,.898,0,3.337,.066,.814,steel,M.METAL)
 for(let x of [-.812,0,.812])f.front(x,.443,.372,.011,.823,brass,M.MATTE)
 for(let i=0;i<4;i++)drinkTap(f.sub(-1.001+.285*i,.015,0,.931),l,i)
 fountain(f.sub(.858,.023,0,.931),l)
 if(!l)return
 for(let i=0;i<4;i++){
  let x=-1.442+.123*(i%2),z=.077-.175*Math.floor(i/2),h=.272-.029*i
  f.pole(x,z,.933,h,.052,white,M.MATTE,.047,8)
  if(l===2)for(let j=0;j<7;j++)f.pole(x,z,1.06+j*.012,.004,.057,sun,M.MATTE,.057,8,false)
 }
}
function prep(f,l){
 // Recessed stainless extraction hood over the visible part of the pass.
 f.box(0,1.604,-2.108,5.853,3.232,.151,steel,M.METAL)
 f.box(0,.472,-1.659,5.747,.936,.783,0x74766d,M.METAL)
 f.box(0,.974,-1.667,5.782,.066,.927,ice,M.METAL)
 f.box(0,2.594,-1.485,5.819,.923,1.02,steel,M.METAL)
 f.box(0,2.101,-1.451,5.837,.121,1.195,ice,M.METAL)
 f.box(0,2.064,-.841,5.608,.041,.036,hot,M.GLOW)
 if(l)for(let j=0;j<6;j++){
  const x=(j-2.5)*.929
  f.front(x,.47,-1.251,.888,.769,steel,M.METAL)
  f.box(x,.703,-1.219,.478,.046,.08,ice,M.CHROME)
  f.box(x,1.134,-1.62,.857,.234,.609,steel,M.METAL)
  f.box(x,1.237,-1.583,.776,.061,.502,coal,M.METAL)
  f.front(x,2.501,-.969,.013,.682,0x808379,M.METAL)
  for(let s of [-1,1])f.front(x+s*.19,1.122,-1.309,.041,.026,s<0?0xad4321:sun,M.GLOW)
 }
}
function returnWall(f,l){
 f.box(0,1.631,0,4.087,3.269,.137,0xe7d8be,M.HERRINGBONE)
 f.box(0,.087,.078,4.043,.185,.081,0x5b4735,M.PLANK)
 f.box(0,1.531,.105,1.769,1.039,.084,coal,M.METAL)
 f.front(0,1.531,.152,1.704,.975,white,M.MATTE)
 if(!l)return
 sign(f,0,2.268,.1,1.66,.204,'CHICKEN',brass,'Sans',770,5)
 for(let [j,s]of ['POSITIVELY','DELICIOUS','SANDWICHES'].entries())sign(f,-.282,1.786-.172*j,.158,.983,.116,s,black,'Sans',830,1)
 sandwich(f,.46,1.323,.169,.444)
 for(let j=0;j<3;j++){
  const h=1.203+j*.346
  f.box(1.296,h,.213,.673,.046,.321,oak,M.PLANK)
  f.box(1.197,h+.122,.147,.183,.206,.039,white,M.MATTE)
  f.front(1.197,h+.13,.17,.149,.13,[sun,steel,coal][j],M.MATTE)
  f.pole(1.451,.225,h+.024,.15,.061,j===2?sun:ice,M.MATTE,.071,9)
 }
}
function partition(f,l){
 // Oak chevrons meet down the centre of the divider opposite the till.
 f.box(0,.55,0,3.229,1.092,.131,oak,M.HERRINGBONE)
 f.box(0,.093,0,3.257,.197,.174,0x4a3d30,M.PLANK)
 f.box(0,1.111,0,3.288,.057,.19,0xddbd8d,M.PLANK)
 if(l){
  for(let x of [-1.455,1.455])f.pole(x,0,1.119,.461,.017,steel,M.CHROME,.017,6)
  glass(f,0,2.879,1.141,1.574,0,.159)
 }
}
export function starCounter(f,l,g){
 if(g){
  g.rect(f,-3.134,-9.658,7.126,6.939,.019)
  g.rect(f,4.618,-10.442,4.229,5.52,.023)
  g.rect(f,1.359,-4.983,.154,3.229,.023)
  g.rect(f,1.558,-10.362,2.369,5.793,.019)
  g.rect(f,.911,-6.854,.951,1.365,.019)
  g.rect(f,-6.586,-5.221,.215,4.087,.039)
  return
 }
 const c=f.sub(-2.064,-6.547)
 c.box(0,.441,0,5.729,.862,.707,oak,M.PLANK)
 c.box(0,.077,0,5.751,.191,.721,0x624a36,M.PLANK)
 c.box(0,.921,0,5.803,.099,.807,ice,M.STONE)
 if(l){
  sign(c,-.392,.538,.37,3.936,.52,'Starbird',black,'Sans',760,2)
  for(let x of [-1.141,1.274])till(c.sub(x,0,0,.972),l)
  for(let i=0;i<2;i++){
   const q=c.sub(2.138+i*.203,.023,0,.973)
   q.box(0,.124,0,.165,.244,.123,i?sun:white,M.MATTE)
   q.front(0,.18,.063,.106,.01,coal,M.MATTE)
   q.box(0,.258,0,.156,.029,.131,linen,M.MATTE)
  }
 }
 c.box(0,2.949,-.31,5.998,.517,1.351,sun,M.MATTE)
 c.box(0,2.694,-.318,6.047,.068,1.397,white,M.MATTE)
 c.box(0,2.627,-.683,5.721,.059,.081,hot,M.GLOW)
 for(let j=0;j<3;j++)display(c.sub((j-1)*1.453,.119,0,2.301),l,j)
 c.box(0,.551,-1.521,5.79,1.118,.102,linen,M.TILE)
 c.box(0,2.386,-1.521,5.79,.792,.102,linen,M.TILE)
 for(let x of [-2.707,0,2.707])c.box(x,1.551,-1.521,.354,.911,.119,linen,M.TILE)
 c.box(0,1.107,-1.525,5.683,.057,.386,steel,M.METAL)
 c.box(-3.715,1.845,-.116,1.691,3.733,.71,linen,M.HERRINGBONE)
 c.box(3.139,1.836,-.365,.461,3.724,1.345,linen,M.TILE)
 f.box(2.388,1.845,-8.02,1.735,3.733,.991,sun,M.MATTE)
 f.box(4.918,1.846,-8.636,3.657,3.711,.281,linen,M.TILE)
 f.box(3.193,2.581,-8.428,6.935,.152,.168,sun,M.MATTE)
 f.box(3.193,2.499,-8.416,6.916,.034,.185,hot,M.GLOW)
 if(l)sign(f,2.4,1.542,-7.519,1.412,.153,'Thirsty?',coal,'Sans',860,1)
 c.front(0,2.478,-1.463,5.74,.357,sun,M.MATTE)
 c.front(0,2.272,-1.457,5.639,.064,hot,M.GLOW)
 prep(c.sub(0,-1.547),l)
 drinks(f.sub(4.876,-8.085),l)
 partition(f.sub(1.359,-4.983,pi/2),l)
 returnWall(f.sub(-6.627,-5.221,-pi/2),l)
}
