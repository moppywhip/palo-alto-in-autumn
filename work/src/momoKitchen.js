// Estimated back of house, informed by the previous occupant's long
// counter and the current table service. A copper pass, a shallow
// register stand and stacked steam trays leave the center aisle open.
import {M,pi,tint,rng,TAU} from './palette.js'
import {sign} from './atlas.js'
import {tablet} from './display.js'
import {silver,iron,paper} from './millwork.js'
import {atRestaurant,momo,check448,bar448,trays448,inner} from './university444Plan.js'
import {menu448,mountain,momoName} from './varsityTwinArt.js'
const sides=[-1,1],white=0xfff6dd,metal=M.METAL,wood=M.PLANK,chrome=M.CHROME
const walnut=0x522f1d,chestnut=0x80462f,molasses=0x381d16,oak=0xb87c4f
const copper=0xbd7547,brass=0xcb965e,bronze=0x96673f,saffron=0xeda327,oxblood=0x6e2a1c,indigo=0x344660
const marble=0xc7af8d,stone=M.LIMESTONE,glaze=M.GLAZE
function bench(q,l,w,d,h,c=oak){
 q.box(0,.096,0,w-.111,.186,d-.104,molasses,wood)
 q.box(0,h*.527,0,w-.051,h-.215,d-.067,walnut,wood)
 q.box(0,h-.037,0,w,.074,d,c,c===oak?wood:stone)
 for(let y of [.163,h-.136])q.box(0,y,0,w-.023,.074,d-.032,chestnut,wood)
 if(!l)return
 const n=Math.ceil(w/.361),dx=(w-.1)/n,v=d*.5
 for(let j=0;j<n;j++){
  const u=(j+.5-n*.5)*dx
  q.front(u,h*.5,v-.029,dx-.02,h-.377,0x854426,wood)
  q.front(u,h*.5,v-.026,dx-.053,h-.409,0x6a3724,wood)
  if(l===2)for(let s of sides)q.box(u+s*(dx*.5-.02),h*.5,v-.028,.018,h-.395,.018,0xb27248,wood)
 }
 q.box(0,h-.101,v-.021,w-.067,.012,.022,brass,metal)
}
function checkIn(f,l){
 const q=check448(f)
 bench(q,l,1.073,1.137,1.126)
 const top=q.sub(0,0,0,1.127)
 tablet(top.sub(.033,-.245,pi),.016,.018,.01,l)
 const screen=top.sub(.007,.291,.019)
 screen.box(0,.055,0,.453,.109,.194,walnut,wood)
 for(let i=0;i<(l===2?6:1);i++){
  const v=screen.sub(-.116+.044*i,-.051+.018*i)
  v.box(0,.213,0,.241,.401,.015,i%2?white:marble,M.FABRIC)
  sign(v,0,.214,.011,.225,.383,menu448())
 }
 if(l){
  for(let i=0;i<2;i++){
   const q=top.sub(-.317+.5*i,-.047+i*.103,.088*(i+.5))
   q.box(0,.024,0,.197,.046,.306,oxblood,wood)
   q.flat(0,.049,0,.172,.257,white,M.FABRIC)
   for(let j=-5;j<=5;j++)q.flat(0,.051,.022*j,.144,.0016,0xa99883)
  }
  const slab=q.sub(-.533,0,pi/2)
  slab.box(0,.623,.011,.827,.556,.027,0xe3d1aa,wood)
  sign(slab,0,.745,.029,.566,.155,mountain(),indigo)
  sign(slab,0,.581,.03,.631,.226,momoName(),oxblood)
 }
}
function ceramicStack(f,l,n,c=white){
 f.pole(0,0,.001,.018*n,.099,c,glaze,.134,13)
 if(l)for(let i=0;i<n;i++){
  f.pole(0,0,.012+i*.018,.009,.133,i%2===0?paper:c,glaze,.136,l===2?14:8)
 }
 f.pole(0,0,n*.018+.002,.003,.113,tint(c,.856),glaze,.112,11)
}
function bamboo(f,l,n=3){
 const lid=n*.077+.035
 f.pole(0,0,.004,lid,.142,oak,wood,.142,13)
 for(let i=0;i<n;i++){
  f.pole(0,0,.024+i*.077,.063,.152,0xc7915e,wood,.152,12)
  f.pole(0,0,.087+i*.077,.006,.152,brass,wood,.152,12)
  if(l)f.front(.002,.055+i*.077,.155,.036,.037,0xaa6c39,wood)
 }
 f.pole(0,0,lid-.017,.023,.151,0xdcab67,wood,.149,12)
 if(l){
  for(let i=-3;i<=3;i++){
   const z=.035*i,w=Math.sqrt(.021-z*z)
   f.flat(0,lid+.011,z,2*w,.029,0xb97b44,wood)
   if(l===2)for(let j=-2;j<=2;j++)if((j+i)%2===0)f.flat(j*.033,lid+.012,z,.021,.031,0xdba565,wood)
  }
  f.ring(0,lid+.012,0,.039,.029,.009,walnut,wood,9)
 }
}
function stemware(p,l){
 if(!l)return
 p.pole(0,0,.001,.01,.036,silver,chrome,.036,7)
 p.pole(0,0,.011,.074,.005,silver,chrome,.004,6)
 p.pole(0,0,.076,.039,.011,0xb0ab95,chrome,.039,7)
 p.pole(0,0,.109,.067,.038,0xb69d88,chrome,.039,9)
 if(l===2){
  p.pole(0,0,.175,.004,.04,0xd9cbb7,chrome,.039,8)
  p.pole(0,0,.177,.002,.034,0x615042,chrome,.034,8)
 }
}
function urn(f,l,i){
 f.pole(0,0,.004,.055,.077,bronze,metal,.074,10)
 f.ball(.003,.123,0,.117,copper,metal,.093,.112,l===2?11:7)
 f.pole(0,0,.177,.066,.099,copper,metal,.121,12)
 f.pole(0,0,.239,.016,.125,brass,metal,.123,12)
 f.pole(0,0,.256,.029,.113,copper,metal,.04,11)
 f.ball(0,.296,0,.018,iron,metal,.025,.019,6)
 if(l){
  for(let s of sides)f.ring(s*.118,.163,0,.041,.052,.008,brass,metal,11,0,TAU)
  f.disk(0,.128,.115,.044,.039,0x573b2a,metal,11)
  sign(f,0,.129,.118,.068,.032,['CHAI','WATER','TEA'][i],paper,'Sans',600,0)
 }
}
function jars(q,l,r,count){
 const colors=[0x793a19,0x96512f,0xaf4623,0xb78832,0x8f824a,0x596541,0x652d1e]
 for(let i=0;i<count;i++){
  const p=q.sub(i*.146,.01),h=.096+.051*(i%3)
  p.pole(0,0,.001,h,.051,r.pick(colors),glaze,.053,l===2?8:6)
  p.pole(0,0,h-.017,.026,.056,brass,metal,.055,7)
  if(l)p.front(0,h*.46,.052,.052,.039,paper,M.MATTE)
 }
}
function bar(f,l){
 const [,from,X]=bar448,to=trays448[1]-.031
 const w=to-from,d=(from+to)*.5
 const q=f.sub(X-.31,-d,-pi/2)
 bench(q,l,w,.619,1.043,marble)
 const surface=q.sub(0,0,0,1.046)
 for(let j=0;j<4;j++)bamboo(surface.sub(-2.827+j*.362,-.017),l,[3,4,2,4][j])
 for(let [i,x]of [-3.596,-3.247,-.841,-.464,1.273,1.669].entries())ceramicStack(surface.sub(x,.007),l,(i*3)%5+2)
 for(let j=0;j<3;j++)urn(surface.sub(2.567+j*.42,0),l,j)
 for(let i=0;i<(l===2?7:2);i++)for(let j=0;j<3;j++)stemware(surface.sub(.159+.114*i,-.134+j*.12),l)
 if(l){
  const trays=surface.sub(-1.307,0)
  trays.box(0,.043,0,.402,.079,.322,chestnut,wood)
  for(let i=0;i<4;i++){
   const y=.087+i*.019
   trays.box(0,y,0,.392,.015,.319,0xe1b880,wood)
   trays.box(0,y+.002,.156,.394,.026,.012,walnut,wood)
  }
 }
 const limit=momo.ceiling-momo.y
 // Hoods and lit heat lamps illuminate the bar. Coordinates correspond
 // to the five local light sources above the pass.
 for(let z of [7.328,9.162,11.009,12.794,14.123]){
  const p=f.sub(-.595,-z)
  p.pole(0,0,2.469,limit-2.465,.011,iron,metal,.011,6)
  p.pole(0,0,2.369,.153,.062,bronze,metal,.044,9)
  p.pole(0,0,2.169,.202,.207,copper,metal,.063,l===2?14:9)
  p.pole(0,0,2.139,.056,.21,brass,metal,.215,12)
  p.pole(0,0,2.126,.024,.191,0xffcf89,M.GLOW,.197,12)
  if(l)p.ball(0,2.125,0,.057,0xffefc4,M.GLOW,.064,.058,7)
 }
 // Recessed shelf on the left wall clears the staff corridor.
 const side=f.sub(-inner+.163,-d,-pi/2),r=rng(491)
 bench(side,l,w-.265,.349,.94)
 for(let h of [1.433,1.937,2.431]){
  side.box(0,h,0,w-.451,.058,.337,walnut,wood)
  side.box(0,h,.169,w-.482,.026,.011,brass,metal)
  side.box(0,h-.043,.117,w-.513,.022,.035,0xffcd94,M.GLOW)
 }
 for(let i=-3;i<=3;i++){
  const x=1.036*i
  side.box(x-.461,1.683,-.013,.036,1.531,.274,chestnut,wood)
  if(!l)continue
  if(i%3)jars(side.sub(x-.269,.021,0,1.465),l,r,4)
  else ceramicStack(side.sub(x,.037,0,1.479),l,9)
  if(i%2)for(let j=-2;j<=2;j++)stemware(side.sub(x+j*.113,.022,0,1.973),l)
  else jars(side.sub(x-.326,.019,0,1.974),l,r,5)
  if(i===-3||i===2)bamboo(side.sub(x,.053,0,.944),l,3)
 }
}
function pass(f,l){
 const [,d,X,D]=trays448
 const q=f.sub(.004,-d-.267),r=rng(129)
 bench(q,l,2*X-.121,.581,1.031)
 const service=q.sub(0,0,0,1.032)
 bamboo(service.sub(-.743,.04),l,2)
 bamboo(service.sub(.917,-.019),l,3)
 for(let j=0;j<2;j++)ceramicStack(service.sub(-1.613+j*.352,.02),l,j===1?5:8)
 const tray=service.sub(1.481,-.001)
 tray.box(0,.051,0,.442,.102,.213,walnut,wood)
 for(let j=0;j<3;j++){
  const t=tray.sub(.131*(j-1),0)
  t.pole(0,0,.036,.217,.056,[saffron,oxblood,molasses][j],glaze,.042,8)
  t.pole(0,0,.246,.051,.047,white,M.MATTE,.007,6)
 }
 // Lit order rail, ticket slips and two rows of working dishes.
 q.box(0,2.221,0,3.562,.066,.484,copper,metal)
 q.box(0,2.168,.167,3.514,.046,.032,brass,metal)
 q.box(0,2.164,-.077,3.326,.06,.089,0xffcd84,M.GLOW)
 for(let s of sides)q.pole(1.72*s,0,1.033,2.195,.021,bronze,metal,.021,8)
 if(l)for(let j=-4;j<=4;j++){
  const x=j*.146,y=2.157-r.b(.061,.123)
  q.box(x,y,.168,.098,(2.159-y)*2,.005,white,M.FABRIC)
  if(l===2)for(let i=0;i<5;i++)q.front(x,2.115-i*.018,.174,.081-i*.003,.003,bronze,M.MATTE)
 }
 const kitchen=f.sub(.679,-D+.279)
 bench(kitchen,l,2.446,.557,.94,marble)
 kitchen.box(0,2.528,.083,2.435,.493,.719,silver,metal)
 kitchen.box(0,2.193,.112,2.526,.237,.779,pan,metal)
 kitchen.box(0,2.091,.396,2.461,.074,.034,silver,metal)
 kitchen.box(0,2.065,.201,2.23,.028,.148,0xfff1d6,M.GLOW)
 for(let i=-1;i<=1;i++){
  const t=kitchen.sub(i*.599,.041,0,.941)
  t.pole(0,0,0,.091,.164,pan,metal,.179,10)
  t.pole(0,0,.093,.312,.184,silver,metal,.19,12)
  t.pole(0,0,.401,.028,.197,grey,metal,.147,10)
  if(l)for(let s of sides)t.box(.197*s,.311,0,.09,.027,.043,iron,metal)
 }
}
const pan=0x5a504a,grey=0x91867d
export function momoKitchen(b,l){
 const f=atRestaurant(b,momo)
 checkIn(f,l)
 bar(f,l)
 pass(f,l)
}
