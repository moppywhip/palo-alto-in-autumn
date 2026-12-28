// Nobu Hotel Palo Alto. The two entrances sit on opposite faces of a
// split limestone corner. The bar and sushi counter are visible along
// Hamilton. The separate Japanese garden is modeled in eastNobuGarden.
import {Frame} from './mesh.js'
import {pi,M,cos,sin,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {room,entry,glazing,glass,counter,tablet} from './display.js'
import {nobuTower} from './eastNobuTower.js'
import {nobuStreet,ashlar,name,spots} from './eastNobuStreet.js'
import {northDining} from './eastNobuDining.js'
import {landing,rampX} from './eastNobuSite.js'

const walnut=0x774a34,pale=0xefdfc3,stone=0xd5c399,ink=0x221e1c
const steel=0x938a76,frame=0x3b2b24,oak=0xb68055,black=0x2d2725
const bronze=0x8f7052,glow=0xffd7a6
function orchids(q,l){
 q.pole(0,0,0,.246,.089,tint(steel,.773),M.STONE,.14,10)
 q.pole(0,0,.217,.038,.143,steel,M.METAL,.14,10)
 q.pole(0,0,.255,.008,.129,frame,M.SOIL)
 if(!l)return
 const R=rng(1)
 for(let j=0;j<8;j++){
  let a=j*2.397,r=R.b(.131,.296)
  let x=r*cos(a),z=r*sin(a),y=R.b(.54,.79)
  q.pipe([0,.245,0],[x*.267,y-.097,z*.449],.007,0x3f5525,M.PLANK,.006,5)
  q.pipe([x*.267,y-.097,z*.449],[x,y,z],.006,0x485d39,M.PLANK,.004,5)
  for(let k=0;k<3;k++){
   let o=q.sub(x,z,a,0)
   o.disk(.023*cos(k*2.094),y+.022*sin(k*2.094),.003*k,.032,.028,0xfff0dd,M.FABRIC,6)
  }
  q.ball(x,y,z,.013,0xdcaf48,M.PLANK,.019,.019,5)
 }
}
function reception(f,l){
 // Approximate the elements seen through the full-height entrance, including
 // the white dog-leg stair at the east side of the lobby.
 f.box(.079,1.876,-4.505,6.348,3.426,.185,0x97734d,M.PLANK)
 f.box(.079,2.142,-4.358,6.109,2.616,.143,pale,M.TRAVERTINE)
 f.box(.079,3.163,-4.199,6.086,.067,.073,glow,M.GLOW)
 f.box(.079,1.192,-4.31,6.032,.113,.137,oak,M.PLANK)
 for(let x of [-2.347,-1.564,-.781,0,.781,1.564,2.347]){
  f.box(x,2.203,-4.249,.021,1.924,.028,0x98704e,M.PLANK)
 }
 const d=f.sub(-.178,-3.29)
 counter(d,2.867,1.346,.863,walnut,0xb68d59,M.PLANK,landing)
 d.box(0,1.103,.449,2.862,.029,.033,glow,M.GLOW)
 if(l){
  for(let i=-20;i<=20;i++)d.box(i*.067,.807,.441,.03,.587,.039,0x93603c,M.PLANK)
  tablet(d,.823,-.059,1.337,l)
 }
 orchids(d.sub(-.298,.072,0,1.362),l)
 const p=f.sub(-1.701,-.769,-pi/2,landing)
 for(let i=0;i<13;i++){
  p.box(i*.264,.08+i*.163,0,.273,.162,1.049,0xcdad7e,M.PLANK)
  if(l)p.box(i*.264,.161+i*.163,.037,.276,.063,1.148,pale,M.STONE)
 }
 p.beam([-.123,.041,.518],[3.315,2.181,.518],.261,.118,oak,M.PLANK)
 p.beam([-.109,1.069,.56],[3.267,3.118,.56],.061,.083,walnut,M.PLANK)
 for(let j=0;j<=6;j++)p.box(.527*j,1.136+.325*j-.493,.562,.023,1.056,.025,frame,M.METAL)
 const v=f.sub(-1.078,-1.288,pi/2)
 glass(v,0,2.56,.611,2.236,0,.211)
}
function lobby(b,l){
 const f=new Frame(b,rampX,152.781,pi)
 const k=f.sub(-.772,-.134)
 k.flat(0,landing-.001,-4.352,4.245,9.025,0xc1aa87,M.TRAVERTINE)
 k.box(0,3.388,-3.573,4.212,.172,7.517,pale,M.TRAVERTINE)
 if(l)spots(k.sub(0,-2.851),l,4,4.394,3.271)
 f.box(.013,.262,.11,2.695,.196,.241,steel,M.STONE)
 entry(f,0,0,2.544,3.344,ink,l,'',true,2.813,landing,true)
 for(let s of [-1,1]){
  const a=f.sub(1.278*s,.607,pi*s/2)
  glazing(a,0,1.119,landing,3.34,1,ink,l,0,0,.046,.369)
  f.box(s*1.296,1.761,1.13,.106,3.291,.139,black,M.METAL)
  f.box(s*1.211,1.791,1.122,.019,3.204,.047,bronze,M.METAL)
 }
 f.box(1.594,1.847,1.577,.479,3.057,.151,frame,M.PLANK)
 sign(f,1.594,2.834,1.664,.458,.286,'180',pale,'Sans',388,3)
 f.box(1.594,1.481,1.659,.393,2.117,.033,stone,M.TRAVERTINE)
 if(l){
  f.box(.983,1.371,.087,.174,.239,.048,steel,M.METAL)
  f.front(.983,1.371,.114,.135,.193,0x293336,M.GLASS)
  f.box(.983,1.448,.119,.101,.012,.015,0xb6d6ad,M.GLOW)
  spots(f.sub(-.263,.611),l,2,2.096,3.341)
 }
 reception(f,l)
}
function emersonLobby(f,l){
 const w=3.601
 room(f,w,3.266,3.452,pale,0x826953,pale,.172,.044)
 f.box(0,1.629,-3.126,3.218,2.869,.138,oak,M.PLANK)
 f.box(0,1.683,-3.039,2.913,2.315,.086,0xe1c29c,M.FABRIC)
 f.box(0,2.809,-2.941,2.881,.069,.094,glow,M.GLOW)
 const q=f.sub(.498,-2.448)
 counter(q,1.786,1.199,.891,frame,oak,M.PLANK,.172)
 orchids(q.sub(.456,-.167,0,1.208),l)
 tablet(q,-.473,.098,1.19,l)
 entry(f,0,0,2.211,3.229,black,l,'',true,2.778,.15,true)
 for(let s of [-1,1]){
  glazing(f,1.435*s,.591,.168,3.213,1,black,l,-.027,0,.054,.449)
  f.box(1.782*s,1.742,.288,.197,3.193,.713,ink,M.METAL)
  f.box(1.687*s,1.759,.558,.044,3.19,.172,bronze,M.METAL)
 }
 f.box(0,3.129,.428,w+.057,.232,.949,ink,M.METAL)
 f.box(0,3.169,.739,w+.209,.116,1.625,tint(ink,.85),M.METAL)
 f.box(0,3.073,.537,w-.208,.063,1.135,walnut,M.PLANK)
 f.flat(0,.153,.472,2.276,1.178,0x292726,M.FABRIC)
 if(l)spots(f.sub(0,.826),l,3,2.739,3.036)
}
function service(b,l){
 const f=new Frame(b,-35.756,151.761,pi)
 const width=7.774
 f.box(-.024,1.864,-.221,width,3.753,.406,0x9b7b5a,M.STUCCO)
 ashlar(f,l,width-.013,.179,3.371,4)
 // Single dark bronze roll door, slat ends, guides and the small personnel
 // door visible to its right. The lip and sill follow the dropped curb.
 f.box(-.017,1.356,.067,2.853,2.469,.067,0x472c20,M.METAL)
 f.box(-.019,2.608,.111,2.981,.116,.132,frame,M.METAL)
 for(let s of [-1,1])f.box(-.019+s*1.421,1.384,.129,.055,2.461,.089,frame,M.METAL)
 f.box(-.019,.172,.122,2.765,.065,.098,0x211c17,M.METAL)
 f.box(2.644,1.439,.081,1.303,2.599,.109,0x987f6c,M.STONE)
 f.box(2.644,1.41,.148,1.208,2.537,.043,pale,M.METAL)
 f.box(2.281,1.31,.214,.217,.059,.153,steel,M.METAL)
 f.box(-3.151,1.459,.051,1.256,2.639,.079,walnut,M.PLANK)
 f.box(-3.139,2.647,.194,1.614,.236,.462,frame,M.METAL)
 f.front(-3.146,1.43,.114,.971,2.385,0x756452,M.PLANK)
 f.flat(.018,.147,1.26,4.377,2.272,0xaca599,M.CONCRETE)
 f.flat(-3.247,.153,.853,1.191,1.513,0x52483b,M.FABRIC)
 if(!l)return
 for(let j=0;j<29;j++){
  f.box(-.019,.224+j*.081,.118,2.724,.065,.031,0x503726,M.METAL,29)
  if(l===2)f.box(-.019,.248+j*.081,.134,2.729,.013,.011,0x72513c,M.METAL,29)
 }
 f.front(-1.974,1.228,.033,.726,.17,0x6f392c,M.METAL)
 sign(f,-1.978,1.226,.043,.692,.121,'NO PARKING',pale,'Sans',551,0)
 f.box(1.254,1.036,.144,.117,.172,.049,steel,M.METAL)
 f.disk(1.256,1.039,.187,.039,.039,pewter,M.CHROME,9)
 f.box(-3.597,1.171,.188,.046,.518,.078,steel,M.METAL)
 f.box(-3.337,1.834,.154,.198,.168,.049,pale,M.METAL)
 const p=f.sub(3.402,.619)
 p.box(0,.889,.046,.557,1.533,.516,tint(steel,.778),M.METAL)
 p.box(0,1.687,.088,.588,.061,.58,bronze,M.METAL)
 for(let j=0;j<6;j++)p.front(0,1.443-.062*j,.31,.441,.037,ink,M.METAL)
}
const pewter=0xaca496

function right(b,l){
 const F=(z,x=-9.136)=>new Frame(b,x,z,-pi/2)
 const a=new Frame(b,-11.235,151.596,pi)
 a.box(0,1.979,-.224,4.189,3.972,.436,0xb39d7b,M.STONE)
 ashlar(a,l,4.194,.149,3.403,2)
 name(a,l,.104,2.016,.033,2.336)
 a.box(0,3.373,.214,4.161,.107,.504,pale,M.METAL)
 a.box(0,3.331,.464,4.088,.029,.051,glow,M.GLOW)
 for(let [A,B,n]of [[151.593,160.929,5],[164.51,177.521,7]]){
  const q=F((A+B)/2)
  q.box(0,1.991,-.262,B-A,3.946,.491,0xb69f7b,M.STUCCO)
  ashlar(q,l,B-A,.158,3.417,n)
  q.box(0,3.362,.087,B-A,.111,.21,frame,M.METAL)
  if(l)q.box(0,3.285,.094,B-A-.083,.027,.048,glow,M.GLOW)
  q.box(0,.239,.032,B-A-.038,.144,.093,tint(stone,.859),M.STONE)
 }
 name(F(158.582),l,0,1.997,.043,2.31)
 emersonLobby(F(162.713,-9.517),l)
 const p=F(175.371)
 p.box(0,1.36,.023,1.321,2.374,.121,tint(stone,.681),M.STONE)
 p.box(0,1.36,.083,1.258,2.297,.046,tint(stone,.967),M.STONE)
 p.box(-.416,1.157,.155,.143,.036,.089,steel,M.METAL)
 if(l){
  p.box(.812,1.685,.109,.139,.204,.189,ink,M.METAL)
  p.box(.816,1.548,.131,.064,.039,.097,pale,M.METAL)
  for(let j=0;j<3;j++)p.box(0,.275+j*.079,.112,1.115,.032,.021,0xa39078,M.STONE)
 }
}
function returnWall(f,l){
 // The south wall continues inside the enclosed court, visible only above
 // the garden canopy and through the back of the planting.
 f.box(-24.317,3.939,164.782,30.392,.356,21.239,0x817565,M.STUCCO)
 f.box(-39.411,1.99,163.988,.367,3.925,24.551,0x9c836c,M.STUCCO)
 f.box(-24.521,1.981,170.323,30.014,3.832,11.847,0xbc9676,M.STONE)
 f.box(-24.47,2.181,176.461,30.163,4.221,1.316,0xe1c594,M.STONE)
 if(!l)return
 f.box(-31.784,1.813,165.212,.181,3.494,7.414,oak,M.PLANK)
 f.box(-15.932,1.937,154.438,.187,3.611,4.043,pale,M.STUCCO)
 f.box(-11.744,2.032,155.942,.157,3.809,6.691,stone,M.TRAVERTINE)
}
export function hotel(b,r,l){
 nobuTower(b,l)
 nobuStreet(b,l)
 lobby(b,l)
 right(b,l)
 returnWall(new Frame(b),l)
 northDining(b,l)
 service(b,l)
}
