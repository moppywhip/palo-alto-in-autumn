import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,atan2,hypot,abs,max,min,round,ceil,blend,tint,rng,cream,rail,coal,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver,iron,paper,bronze,door,pane,barnLamp,archBand} from './millwork.js'
import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'
import {bush,pots,tuft,bed} from './garden.js'
import {perimeter,grating,strip,cap} from './westJoinery.js'
import {village,villagePos,villageLocal,villagePolygon,villageAngle} from './villagePlan.js'
import {surface,drive,driverFoot,visit,curb,trace,streetBay,pointSign} from './westEncPlan.js'
import {chalk,sandstone,lime,quoin,travertine,umber,copper,pink,fall,darkClay,orangeTile,brick,sepia,dark,bronzed,dove,trim,shadow,green,teal,cool,gray,brass,black,sage,moss,olive,jade,soil,darkBlue,ocean,water,pool,plaster,light,pale,terrace,post,lead,creamTile,oliveDrab,westFacing,eastFacing,Y,roofArea,casement,clinicEaves,course,clinicWall,services,turret,archPass,splitWall,clinicEntry,medicalCross} from './westEncMed.js'
import {paint} from './motors.js'

// Druker Building at 49 Wells. The shallow wall on the north returns
// around two sides of the glass corner. Its high point is the vertical
// blade behind the six projecting sun screens.
const origin=b=>village(b).sub(-8.987,-272.282,-.0156)
const width=22.442,deep=35.48
const plan=[0,0,12.02,0,12.02,-1.088,19.107,-1.088,19.107,0,width,0,width,-8.733,21.637,-8.733,21.637,-26.964,width,-26.964,width,-deep,0,-deep]
const sidewalk=surface([-12.441,-270.34,21.923,-271.081,18.034,-281.388,16.173,-296.048,15.896,-306.544,13.537,-312.269,-9.793,-311.619,-11.684,-307.814,-11.956,-277.521],.152,0xc3b6a5,M.CONCRETE)
const parking=surface([-19.899,-271.918,-19.891,-276.281,-20.196,-313.463,-9.939,-313.597,-9.317,-271.617],.161,0x83807b,M.ROAD)
const wagon=surface([-8.932,-271.622,19.323,-272.081,19.726,-270.191,17.541,-269.453,-12.439,-268.829,-14.753,-270.341,-14.11,-272.033],.149,0xc7bdb0,M.CONCRETE)
const grove=[[-7.039,-270.912],[-1.788,-270.929],[12.058,-270.737],[19.522,-273.994],[17.253,-281.782],[15.548,-296.732]]
const tiles=[0xe7d6c4,0xeadac3,0xe5cfba,0xdbc6b0,0xcbb699,0xe5d7bf,0xd0b796]
const ashlar=0xddc9b3,ochre=0xc4a083,stucco=0xe4ccae,stamped=0xdcbf9d
const frame=0x58646b,drip=0x8f9da6,navy=0x333d44,porcelain=0xd4d4cc,galv=0xabab9f
const lacquer=0x9e412a,honey=0xbf875e,blackGlass=0x466979,shot=0x536978,slate=0x778892
const forecourt=[[-10.876,-290.131],[-10.858,-293.324],[-10.836,-295.701]]
const canopy=f=>f.sub(-19.938,-296.16,-.0148)
const wellsSouth=[-22.141,-260.361,6.981,-261.101,26.033,-261.584,29.966,-261.181,32.722,-259.656]
const wellsNorth=[-21.927,-269.161,11.481,-269.989,15.417,-270.181,18.661,-270.832,20.942,-272.546,21.819,-275.368,21.177,-278.68,18.534,-287.942,16.142,-297.816,15.434,-308.694,15.662,-315.547]
const wellsEast=[21.834,-315.361,21.851,-307.645,22.871,-299.156,25.026,-290.824,27.783,-282.993,31.442,-275.616,34.919,-269.477,39.152,-264.891,41.671,-262.517]
const street=surface([...wellsNorth,...wellsEast,36.317,-257.291,...Array.from({length:wellsSouth.length/2},(_,i)=>[wellsSouth.at(-2*i-2),wellsSouth.at(-2*i-1)]).flat()],.134,0x777572,M.ROAD)
const westCars=Array.from({length:11},(_,i)=>{
 return [-17.319+i*.029,-310.193+i*2.635,(i%4===0?0:pi)-.0141,[1,2,0,-1,8,1,11,3,4,-1,2][i],paint[[1,7,10,13,19,4,14,2,1,6,17][i]]]
}).filter(q=>q[3]!==-1)
export const drukerCars=drive([...westCars,[-4.414,-267.891,-.023,1,paint[17],street.y]],parking.y)
export function drukerGrade(x,z){return parking.at(x,z)??sidewalk.at(x,z)??wagon.at(x,z)??street.at(x,z)}
export function drukerFoot(g,r){
 if(r[0]!==65620)return false
 const f=origin(null),v=village(null)
 const poly=[]
 for(let j=0;j<plan.length;j+=2){
  let [x,,z]=f.p(plan[j],0,plan[j+1])
  poly.push(x,z)
 }
 g.poly(poly,.108)
 g.rect(f,21.977,-17.788,1.431,16.697)
 for(let x of [12.602,15.485,18.496])g.post(f,x,.763,.114)
 for(let [x,z]of grove)g.post(v,x,z,.118)
 for(let [x,z]of forecourt)g.post(v,x,z,.326)
 driverFoot(g,drukerCars)
 g.rect(canopy(v),-.079,0,.199,30.856)
 g.rect(f,23.43,-2.533,.32,2.113)
 g.rect(f,23.128,-32.88,.644,3.115)
 g.post(f,.943,1.339,.062)
 return true
}
export function drukerGuests(dine,stand){
 const f=origin(null)
 stand(f.sub(17.879,.395,-1.541),30)
 stand(f.sub(18.245,1.862,2.741),34)
 stand(f.sub(24.551,-7.429,-1.725),28)
 stand(f.sub(-3.195,-4.256,1.378),20)
}
// The polished trim tiles change subtly across the portals and broad
// blank piers. Only a selection needs to be raised to catch edge light.
function pier(q,x,w,h,l,seed,c=ashlar,y=.093){
 const p=q.sub(x,0),R=rng(seed)
 p.box(0,(y+h)*.5,-.098,w,h-y,.218,c,M.LIMESTONE)
 if(l>1){
  let n=max(2,round(w/.432)),r=max(1,round((h-y)/.415)),W=w/n,H=(h-y)/r
  for(let j=0;j<r;j++)for(let i=0;i<n;i++){
   p.front((i-(n-1)*.5)*W,y+(j+.5)*H,.019,W-.012,H-.012,R.pick(tiles),M.LIMESTONE)
  }
 }
 for(let i=1;i<4;i++){
  let y=2.343+3.695*(i-1)
  p.box(0,y,.031,w+.014,.129,.078,0xa88f79,M.STONE)
 }
 p.box(0,h,.011,w+.079,.103,.128,porcelain,M.METAL)
}
function wall(q,w,h,l,side=0){
 const opening=w/2-8.471
 splitWall(q,w,0,h,side===3?[[opening,2.827]]:[],(p,W,b,t)=>{
  p.box(0,(t+b)/2,-.176,W+.012,t-b,.342,stucco,M.STUCCO)
  if(!b){
   p.box(0,1.262,-.073,W+.022,2.369,.198,stamped,M.STUCCO)
   p.front(0,2.373,.032,W,.026,ochre)
  }
 })
 for(let i of [6.103,9.861,h-.473])q.front(0,i,.032,w,.026,ochre)
 q.box(0,h,.036,w+.146,.16,.205,porcelain,M.METAL)
 if(l)for(let x=-w/2+1.33;x<w*.5;x+=1.313){
  const b=side===3&&abs(x-opening)<1.434?2.851:0
  q.front(x,(h+b)*.5,.032,.015,h-b,0xb99678)
 }
 if(side===0)return
 const n=side===1?3:side===2?6:10
 for(let j=0;j<n;j++){
  let x=(j+.5-n*.5)*w/n,W=side===2?1.496:1.219
  for(let k of side===1?[2]:[1,2]){
   let y=k===2?8.987:5.042
   q.box(x,y,.023,W+.124,1.672,.169,0xcaa888,M.STUCCO)
   pane(q,x,W,y-.768,y+.771,1,navy,M.WINDOW,l,.114,y-.143,.044,0x6c8085)
   q.box(x,y-.811,.156,W+.147,.072,.219,porcelain,M.STONE)
  }
 }
}
function grid(q,w,b,t,n,glaze,l){
 q.box(0,(b+t)*.5,-.084,w,t-b,.189,navy,M.GLASS)
 for(let j=0;j<n;j++){
  let x=w*((j+.5)/n-.5)
  q.front(x,(b+t)*.5,.023,w/n-.028,t-b,glaze,M.WINDOW)
  q.box(x-w/(2*n),(b+t)*.5,.039,.043,t-b,.092,frame,M.METAL)
 }
 q.box(w*.5,(b+t)*.5,.039,.043,t-b,.092,frame,M.METAL)
 q.box(0,b,.026,w+.037,.067,.096,drip,M.METAL)
 q.box(0,t,.026,w+.037,.067,.096,drip,M.METAL)
 for(let i=1;i<3;i++)q.box(0,b+(t-b)*i/3,.031,w+.025,.049,.079,frame,M.METAL)
 if(l){
  q.box(0,b-.019,.066,w+.017,.026,.081,galv,M.METAL)
  q.box(0,t+.009,.066,w+.027,.032,.085,porcelain,M.METAL)
 }
}
function formedShade(q,w,b,h,n,c=drip){
 q.box(0,b+h*.5,-.059,w,h,.213,c,M.METAL)
 q.box(0,b,.085,w+.044,.052,.152,frame,M.METAL)
 q.box(0,b+h,.085,w+.044,.047,.133,frame,M.METAL)
 for(let i=1;i<n;i++)q.box(w*(i/n-.5),b+.5*h,.054,.022,h,.031,frame,M.METAL)
}
function screenRoof(q,l){
 const a=11.192,A=22.293,y=14.306,Y=10.347,z=1.192,Z=-26.995
 const height=x=>y+(Y-y)*(x-a)/(A-a)
 q.b.quad(q.p(a,y,z),q.p(A,Y,z),q.p(A,Y,Z),q.p(a,y,Z),0xb2aba1,M.METAL)
 q.b.quad(q.p(a,y-.185,z),q.p(a,y-.185,Z),q.p(A,Y-.185,Z),q.p(A,Y-.185,z),0x867c70,M.METAL)
 for(let u of [z,Z])q.beam([a,y-.069,u],[A,Y-.069,u],.184,.126,drip,M.METAL)
 q.box(A,Y-.072,(z+Z)/2,.15,.198,z-Z,frame,M.METAL)
 q.box(a,y-.074,(z+Z)/2,.176,.17,z-Z,porcelain,M.METAL)
 // Deep continuous soffit shades the upper storey on Urban Lane.
 if(l)for(let j=0;j<17;j++){
  const v=Z+(j+.5)*(z-Z)/17
  q.beam([a,y+.02,v],[A,Y+.02,v],.036,.052,galv,M.METAL)
  q.beam([a,y-.214,v],[A,Y-.214,v],.073,.081,frame,M.METAL)
 }
 for(let x of [13.312,17.128,20.712]){
  let h=height(x)
  if(h>10.67)q.pole(x,-.202,10.242,h-10.345,.071,frame,M.METAL,.066)
 }
}
function wellsCanopy(f,l){
 for(let x of [12.602,15.485,18.496]){
  f.pole(x,.763,.149,10.438,.127,lacquer,M.METAL,.135,9)
  f.pole(x,.763,.142,.223,.188,galv,M.METAL,.172,9)
 }
 for(let j=0;j<6;j++){
  let y=3.564+j*1.195
  f.box(15.521,y,.75,6.399,.143,.134,lacquer,M.METAL)
  for(let k=0;k<5;k++)f.box(15.439,y+.074,.398+k*.256,7.393,.097,.141,porcelain,M.METAL)
  for(let x of [12.013,13.887,15.621,17.435,19.014]){
   f.box(x,y+.062,.694,.075,.101,1.832,drip,M.METAL)
   if(l)f.beam([x,y-.209,.393],[x,y+.021,.891],.036,.043,frame,M.METAL)
  }
 }
 f.box(15.709,9.794,.747,6.817,.157,.152,lacquer,M.METAL)
 f.box(15.721,9.934,.667,7.691,.127,1.479,porcelain,M.METAL)
 f.box(15.611,2.839,.487,8.577,.183,1.983,porcelain,M.METAL)
 f.box(15.612,2.807,1.477,8.674,.161,.149,drip,M.METAL)
}
function address49(f,l){
 let q=f.sub(15.527,-1.117),w=6.962
 room(q,w,2.852,4.577,0x918077,0xbab5ac,0xcdc7bd)
 entry(q,1.992,0,2.433,2.695,navy,l,'49',true,2.044,.159)
 glazing(q,-1.381,w-2.742,.195,2.704,4,frame,l,.028,2.035,.044,.474)
 q.box(.768,1.442,.056,.116,2.598,.183,navy,M.METAL)
 q.box(0,2.745,.399,w+.119,.13,1.533,frame,M.METAL)
 q.front(2.041,1.232,.103,2.199,.071,porcelain)
 q.front(-1.749,1.545,.097,2.621,.471,teal,M.METAL)
 sign(q,-1.744,1.582,.109,2.322,.236,'Druker Building',dove,'Sans',628,1)
 if(l){
  q.flat(1.895,.168,.585,2.489,.927,navy,M.FABRIC)
  q.front(-3.019,1.587,.107,.441,.571,porcelain)
  sign(q,-3.026,1.571,.142,.279,.299,'P',darkBlue,'Sans',694)
  counter(q.sub(-.911,-3.037),3.576,1.123,.701,0x8a5333,creamTile,M.PLANK)
  tablet(q,-1.568,-3.051,1.214,l)
  let R=rng(2988)
  pots(q,-2.851,-.738,R,l,1.399,0,.155)
  q.box(-.671,1.894,-4.524,2.533,.803,.088,teal,M.METAL)
  medicalCross(q,-1.545,1.87,-4.456,.467)
  sign(q,-.414,1.912,-4.471,1.561,.276,'Sutter Health',dove,'Sans',659)
  for(let x of [-2.384,-.863,.993,2.476])q.box(x,2.735,-1.82,.118,.078,1.666,light,M.GLOW)
 }
}
function wellSide(f,l){
 let q=f.sub(width,-4.394,eastFacing)
 // Short blue return from the corner towards the first split-face pier.
 grid(q.sub(-2.193,0),4.473,2.947,6.084,3,0x4f7186,l)
 grid(q.sub(-2.193,0),4.473,7.039,10.004,3,0x4b6c82,l)
 formedShade(q.sub(-2.193,0),4.483,6.089,.971,3)
 q.box(-2.153,1.464,-.193,4.517,2.828,.372,ashlar,M.LIMESTONE)
 pane(q,-2.137,4.241,.249,2.716,4,frame,M.WINDOW,l,.019,2.126,.04,blackGlass)
 q.box(-2.181,2.782,.313,4.42,.169,.929,porcelain,M.METAL)
 pier(q,2.171,4.392,10.338,l,9864)
 q=f.sub(21.627,-17.847,eastFacing)
 const w=18.468
 q.box(0,1.112,-.127,w,2.122,.253,0xbc9f85,M.STUCCO)
 formedShade(q,w,2.071,.674,10)
 grid(q,w,2.761,5.629,11,0x547688,l)
 formedShade(q,w,5.631,1.115,10,0x87929a)
 grid(q,w,6.762,9.573,11,0x486b7c,l)
 formedShade(q,w,9.579,.635,10)
 q.box(0,10.206,.144,w+.053,.126,1.047,porcelain,M.METAL)
 q.box(0,.428,.431,16.793,.628,1.129,ashlar,M.LIMESTONE)
 if(l){
  let R=rng(4457)
  for(let j=-8;j<=8;j++)bush(q,j*.943,.663,.5,.58,R.b(.464,.763),R.pick([jade,moss,sage]),R,l)
 }
 q=f.sub(width,-31.198,eastFacing)
 pier(q,0,8.553,13.392,l,5783)
 for(let [z,u,h]of [[-8.71,0,10.343],[-26.982,pi,13.391]]){
  f.sub(22.039,z,u).box(0,h/2,0,.869,h,.16,ashlar,M.LIMESTONE)
 }
}
function drukerBuilding(f,l){
 const roof=12.41
 f.box(6.331,roof-.068,-deep*.5,12.651,.19,deep,capGray,M.ROOF)
 f.box(17.139,13.096,-31.305,10.244,.183,8.389,capGray,M.ROOF)
 f.box(16.647,9.95,-13.463,9.865,.103,26.883,frame,M.ROOF)
 wall(f.sub(4.406,0),8.819,12.414,l,1)
 pier(f,10.398,3.164,14.456,l,58)
 f.box(11.839,8.496,-13.431,.292,11.886,26.819,ashlar,M.LIMESTONE)
 f.box(12.124,1.388,-.517,.178,2.681,1.224,ashlar,M.LIMESTONE)
 f.box(19.104,1.386,-.511,.141,2.672,1.086,drip,M.METAL)
 address49(f,l)
 let p=f.sub(17.129,-.054),w=10.453
 grid(p,w,2.813,6.198,6,blackGlass,l)
 formedShade(p,w,6.198,1.038,6)
 grid(p,w,7.254,10.087,6,0x46647e,l)
 p.b.quad(p.p(-w*.5,10.085,0),p.p(w*.5,10.085,0),p.p(w*.5,10.376,0),p.p(-w*.5,13.742,0),0x617689,M.GLASS)
 f.box(20.776,1.398,-.229,3.241,2.758,.407,navy,M.METAL)
 pane(f,20.751,3.204,.223,2.743,3,frame,M.WINDOW,l,.025,2.143,.048,blackGlass)
 wellSide(f,l)
 screenRoof(f,l)
 wellsCanopy(f,l)
 wall(f.sub(0,-deep*.5,pi*.5),deep,roof,l,3)
 wall(f.sub(width*.5,-deep,pi),width,13.369,l,2)
 let exit=f.sub(0,-8.471,pi*.5)
 clinicEntry(exit,2.827,l,'',.076)
 exit.box(0,3.079,.773,4.419,.226,1.638,ashlar,M.METAL)
 let signface=f.sub(10.294,.071)
 sign(signface,0,6.648,.041,1.216,.718,'49',frame,'Sans',507,3,true)
 sign(signface,0,6.082,.042,2.575,.29,'Wells Avenue',frame,'Sans',541,1)
 services(f.sub(8.804,-19.233),7.428,21.343,roof,15.052,l,0xb3ae9d,4)
 if(l){
  let q=f.sub(0,-27.736,westFacing)
  q.box(0,1.144,.074,3.629,1.832,.264,frame,M.METAL)
  for(let i=0;i<6;i++)q.box(0,.56+.234*i,.249,3.387,.132,.129,galv,M.METAL)
  for(let x of [-1,1])q.pole(x*2.62,.048,.162,3.485,.052,galv,M.METAL)
 }
}
const capGray=0xbdb1a5
function wellParking(b,l){
 parking.draw(b)
 let q=canopy(village(b))
 q.box(-.079,1.328,0,.211,2.371,30.959,plaster,M.STUCCO)
 q.box(-.078,2.499,0,.357,.173,31.069,gray,M.METAL)
 for(let i=0;i<6;i++){
  let z=-15.34+6.138*i
  q.box(-.048,3.066,z,.151,1.741,.161,frame,M.METAL)
  q.beam([-.143,3.641,z],[2.801,4.628,z],.174,.118,frame,M.METAL)
  q.beam([.008,2.683,z],[1.467,4.059,z],.13,.111,frame,M.METAL)
 }
 const h=x=>3.763+x*.323
 for(let i=0;i<25;i++){
  let z=-15.216+i*1.217,Z=z+1.199
  const p=(x,z,u=0)=>q.p(x,h(x)+u,z)
  b.quad(p(-.201,Z),p(2.713,Z),p(2.713,z),p(-.201,z),0x3c535a,M.GLASS)
  b.quad(p(-.201,z,-.072),p(2.713,z,-.072),p(2.713,Z,-.072),p(-.201,Z,-.072),slate,M.METAL)
  q.beam([-.233,h(-.224),z],[2.726,h(2.726),z],.083,.077,frame,M.METAL)
 }
 q.box(2.728,h(2.728),0,.096,.118,30.638,galv,M.METAL)
 streetBay(village(b),-17.312,-310.193,-.0148,11,l,2.635,.164,5.273,0xe4e3d7,false)
 if(l){
  for(let i=0;i<11;i++)q.box(.582,.203,-14.018+i*2.637,.183,.112,1.681,galv,M.CONCRETE)
  for(let z of [-13.049,11.788])pointSign(q,7.182,z,pi*.5,.168,dove,.786)
  for(let z of [-7.675,6.778]){
   q.box(.237,1.661,z,.089,.751,.674,drip,M.METAL)
   let p=q.sub(.291,z,eastFacing)
   p.front(0,1.731,.02,.63,.588,teal)
   sign(p,0,1.73,.03,.425,.365,'P',dove,'Sans',676)
  }
 }
}
function wellFurnishing(b,l){
 const f=village(b),R=rng(43574),v=origin(b)
 sidewalk.draw(b)
 wagon.draw(b)
 for(let [x,z]of grove){
  let p=f.sub(x,z,x>14?1.228:-.02)
  p.box(0,.13,0,3.258,.086,1.192,soil,M.SOIL)
  p.pole(0,0,.139,1.769,.061,umber,M.BARK,.039,7)
  p.pipe([0,1.354,0],[.253,3.101,.043],.054,umber,M.BARK,.024,6)
  p.pipe([0,1.188,0],[-.234,3.228,-.077],.053,sepia,M.BARK,.025,6)
  for(let j=0;j<4;j++)bush(p,R.b(-.344,.324),2.772+.233*j,R.b(-.267,.274),j===3?.637:.901,R.b(1.203,1.841),R.pick([moss,0x8c7834,olive,0x84883c]),R,l)
  if(l)for(let u of [-1,1]){
   p.pole(.214*u,0,.168,1.192,.026,wood,M.PLANK)
   p.pipe([.221*u,1.191,.006],[0,1.222,0],.023,frame,M.METAL)
   tuft(p,u*.734,.183,.041,.546,.244,olive,R)
  }
 }
 for(let x of [-6.441,-3.823,2.591,7.623,13.783]){
  f.sub(x,-270.114,-.011).flat(0,.156,0,.023,2.573,0x928d81,M.CONCRETE)
 }
 street.draw(b)
 for(let [path,k]of [[wellsNorth,0],[wellsSouth,1],[wellsEast,2]])visit(f,path,(p,w,j)=>{
  if(k===0&&j===0){
   let a=w*.5-13.639
   p.box(a, .144,0,27.263,.105,.171,capGray,M.CONCRETE)
   p.box(a,.181,0,27.262,.033,.168,0xb8a895,M.CONCRETE)
  }else{
   p.box(0,.141,0,w+.104,.107,.164,capGray,M.CONCRETE)
   if(l)p.box(0,.194,0,w+.053,.022,.128,k===1&&j>0?0xb86c5d:0xc3b7a4,M.CONCRETE)
  }
 },true)
 f.flat(16.029,.156,-270.63,1.526,.631,0xd4a543,M.CONCRETE)
 for(let j=0;j<11;j++)f.flat(16.099,.166,-269.817+.787*j,3.071,.314,0xe5e5dd,M.WHITELINE)
 if(l){
  for(let j=-3;j<=3;j++)f.sub(23.207,-265.766,-.316).flat(0,.148,j*.79,3.173,.358,0xe2e2db,M.WHITELINE)
  f.flat(12.916,.154,-267.943,.26,3.716,0xd9d8cd,M.WHITELINE)
  for(let j=0;j<8;j++)f.flat(-20.34+4.143*j,.146,-264.453-.106*j,2.093,.052,0xe5c86f,M.WHITELINE)
  for(let j=0;j<5;j++)f.flat(16.051,.176,-270.857+j*.112,1.415,.037,0xf9cb64,M.CONCRETE)
 }
 
 for(let [x,z]of forecourt){
  if(l)pots(f,x,z,R,l,.956,0,.166)
 }
 v.box(23.121,.217,-32.867,.622,.17,3.097,soil,M.SOIL)
 for(let j=0;j<4;j++)bush(v,23.156,.267,-34.159+j*.86,.422,.527,moss,R,l)
 for(let j=0;j<3;j++){
  let p=v.sub(23.45,-1.811-.674*j,eastFacing)
  for(let s of [-1,1])p.pole(s*.167,0,.138,.661,.023,frame,M.METAL)
  p.ring(0,.795,0,.167,.167,.024,frame,M.METAL,7,0,pi)
 }
 let q=v.sub(.943,1.339)
 q.pole(0,0,.14,2.203,.032,galv,M.METAL)
 q.box(0,2.106,0,.389,.521,.067,galv,M.METAL)
 q.front(0,2.113,.038,.365,.49,dove)
 sign(q,0,2.194,.057,.304,.131,'2 HR',green,'Sans',641)
}
const wood=0x87654b
export const drukerSite={
 65620(b,r,l){
  drukerBuilding(origin(b),l)
  wellParking(b,l)
  wellFurnishing(b,l)
 }
}
