// The raised wall beside the old pizza shop turns a full six metres
// before meeting the restaurant. The two entrances still reflect the
// older split between Zareen’s and the coffee operator next door.
import {M,pi,rng} from './palette.js'
import {bounds} from './mesh.js'
import {sign} from './atlas.js'
import {ring,pavement} from './willowApproachCraft.js'
import {cal,kitchenWest as x,courtWest as step,courtEast as X,kitchenFront as z,courtFront as Z,deck} from './calBirchPlan.js'
import {site,metal,ink,dark,paper,sash,blade,room,serviceDoor,conduit,panel,edge,ventilator} from './calBirchJoinery.js'
import {courtyard} from './calBirchPergola.js'

const wall=0xc1a07c,sand=0xd3b785,stone=0xcfbca7,slate=0x24262c,red=0x9c3428,grey=0xb3aea2
const H=7.861,h=6.139,Y=4.121,back=42.746
const line=[x,z,step,z,step,Z,X,Z,X,back,50.964,back,50.964,40.251,48.902,40.251,
 48.902,45.389,46.671,45.389,46.671,39.713,x,39.713]
const tiled=pavement(),empty=cal(null)
tiled.put(empty,[step-.071,13.542,X+.279,13.542,X+.279,Z+.249,step-.071,Z+.249],deck,0xbba88f,M.AGGREGATE)
tiled.put(empty,[X+.283,13.691,61.899,13.691,61.899,42.917,X+.283,42.917],.148,0xa3937d,M.BRICKWALK)
const extent=bounds(tiled.slabs.flatMap(t=>t.points))
function walls(g,q){
 g.poly(ring(q,line))
 courtyard(q,0,g)
}
function pizza(p,l){
 const w=step-x
 panel(p,0,w,4.047,H,0,sand)
 panel(p,0,1.331,.023,4.047,0,sand)
 panel(p,w-1.275,w,.023,4.047,0,sand)
 const a=p.sub(0,-.134)
 edge(p,1.331,0,1.331,-.153,.033,4.089,wall)
 edge(p,w-1.275,-.148,w-1.275,0,.033,4.083,wall)
 p.box(w/2,4.094,-.103,w-.832,.114,.217,wall,M.STUCCO,32)
 sash(a,l,[1.354,2.797,3.882,4.97,6.069,8.154],
  {doors:[1,2],frame:grey,width:.064,head:4.055,sill:.263,transom:2.542,coating:.354,fill:stone})
 room(a,l,1.303,w-1.233,4.092,6.931,0x837563,0x846848,M.TERRAZZO)
 a.box(4.419,3.273,0,6.866,.061,.162,grey,M.METAL,51)
 sign(a,3.88,2.925,.092,.637,.236,'369',paper,'Sans',620,4)
 for(let u of [.683,8.79]){
  p.box(u,2.49,.091,.209,.602,.179,dark,M.METAL,61)
  p.front(u,2.494,.19,.131,.231,0xb9834e,M.METAL)
 }
 p.box(w*.5,H+.034,-.056,w+.03,.086,.204,0x98795d,M.TIN,31)
 // Ghost marks of the sign above the last vacant shopfront.
 p.front(w*.5,5.346,.009,4.193,.764,0xc7ad7e,M.STUCCO)
 for(let i=-2;i<=2;i++)p.disk(w*.5+i*.911,5.347,.015,.026,.023,0x685336,M.METAL,6)
 if(!l)return
 for(let u of [2.034,5.496,7.101])a.front(u,1.352,-.086,u<3?1.287:u<6?.936:1.939,2.147,0xaaa08f,M.MATTE)
 a.front(3.531,1.684,.009,.488,.724,0xe5d3ad)
 a.front(3.531,1.837,.012,.428,.249,red)
 for(let [label,y]of [['SQUARE',1.892],['PIE GUYS',1.78]])sign(a,3.531,y,.017,.371,.097,label,paper,'Sans',710,1)
 sign(a,3.531,1.529,.013,.385,.109,'CLOSED',ink,'Sans',710,1)
 a.box(4.995,.702,-3.845,5.872,1.111,.977,0x685142,M.PLANK,31)
 a.box(4.995,1.284,-3.855,5.916,.081,1.014,0x999086,M.STONE,31)
 for(let u of [2.609,4.606,6.603])a.front(u,2.81,-6.885,1.769,1.224,0x403932,M.MATTE)
}
function diningRoom(p,l){
 const cumin=0xca792b,claret=0x882b21,turquoise=0x438386,wood=0x79513c
 if(!l)return
 for(let [a,b]of [[.616,8.211],[8.887,16.785]])room(p,l,a,b,Y+.009,7.524,0xc99565,0x96765b,M.TERRAZZO)
 // A continuous service counter, illuminated menu strips, a pickup
 // ledge on the right and deep window tables opposite the hot line.
 p.box(11.94,.687,-4.323,5.314,1.055,1.107,wood,M.VERTICAL_SIDING,31)
 p.box(11.94,1.236,-4.326,5.424,.083,1.165,0xe4bf8f,M.STONE,31)
 p.box(10.187,1.498,-4.21,.623,.477,.109,ink,M.METAL,31)
 for(let i=0;i<4;i++){
  const u=10.12+1.627*i
  p.box(u,2.669,-7.408,1.549,1.114,.148,dark,M.METAL,29)
  p.front(u,2.663,-7.33,1.437,1.006,i===2?turquoise:claret,M.MATTE)
  sign(p,u,3.006,-7.326,1.006,.218,['KABABS','CURRIES','THALIS','CHAI'][i],paper,'Sans',700,3)
  if(l===2)for(let j=0;j<4;j++)p.front(u,2.721-j*.129,-7.325,.804+.106*((i+j)%4),.027,0xffe0b1)
 }
 p.box(3.885,.701,-6.136,5.264,1.069,1.363,0x68452f,M.PLANK,31)
 p.box(3.885,1.26,-6.151,5.351,.091,1.443,0x493f36,M.STONE,31)
 for(let i=0;i<6;i++){
  const u=1.336+i*.708
  p.box(u,.679,-1.278,.534,1.022,.173,i%2?turquoise:claret,M.PLANK,31)
  p.box(u,.608,-1.589,.533,.08,.541,wood,M.PLANK,31)
  for(let x of [-.18,.18])p.box(u+x,.387,-1.781,.05,.477,.051,dark,M.METAL,15)
 }
 p.box(3.098,.94,-2.16,4.262,.093,.881,0xae7244,M.PLANK)
 for(let u of [1.287,4.894])p.pole(u,-2.148,.144,.767,.077,ink,M.METAL,.074,8)
 for(let [i,u]of [1.773,3.492,5.21,10.041,12.174,14.419].entries()){
  const z=i>2?-3.522:-2.1,y=2.723-.183*(i%2)
  p.pole(u,z,y,Y-y+.036,.014,dark,M.METAL,.012,5)
  p.pole(u,z,y-.279,.301,.212,i%3===0?claret:i%3===1?cumin:turquoise,M.METAL,.039,11)
  p.pole(u,z,y-.312,.044,.156,0xffc877,M.GLOW,.194,9)
 }
}
function front(p,l){
 const w=X-step
 const a=p.sub(0,-.214),shadow=0x574133
 panel(p,0,w,Y,h,0,wall)
 for(let [x,X]of [[0,.648],[3.142,3.626],[5.453,5.944],[8.143,8.977],[10.674,11.177],[13.484,13.992],[16.619,w]]){
  p.box((x+X)/2,2.043,-.114,X-x,4.155,.245,wall,M.STUCCO,x===0?5:X===w?9:13)
 }
 const opts={head:Y-.046,sill:.464,transom:2.627,fill:wall,frame:0x3d322b,width:.067,coating:.336}
 sash(a,l,[.667,1.867,3.112],opts)
 sash(a,l,[3.645,4.549,5.439],{...opts,doors:[0,1],num:361})
 sash(a,l,[5.964,7.031,8.124],opts)
 sash(a,l,[8.997,10.648],opts)
 sash(a,l,[11.204,12.311,13.465],{...opts,doors:[0,1],num:365})
 sash(a,l,[14.02,15.328,16.585],opts)
 diningRoom(a,l)
 p.box(w*.5,h,-.043,w+.028,.108,.214,0x785b42,M.TIN,29)
 p.box(w*.5,Y,-.13,w,.131,.269,shadow,M.STUCCO,32)
 blade(p,l,10.956,5.161,.076,4.583,.674,'ZAREEN’S',slate,'Sans',false,765,4)
 p.box(10.955,4.623,.063,4.538,.333,.106,0x2d2826,M.METAL,61)
 sign(p,10.957,4.623,.125,4.247,.19,'PAKISTANI & INDIAN KITCHEN',0xffca78,'Sans',600,1)
 for(let u of [1.816,4.543,7.051]){
  const t=p.sub(u,0),c=0x633a2e
  t.beam([0,3.97,.017],[0,3.291,1.159],.084,2.417,c,M.FABRIC)
  t.box(0,3.159,1.183,2.413,.279,.069,0x703b2b,M.FABRIC,61)
 }
 p.front(14.936,3.351,0,2.017,.583,0x73392a,M.METAL)
 sign(p,14.941,3.35,.013,1.764,.197,'PICKUP',paper,'Sans',680,4)
}
function lane(f,l){
 const side=f.sub(X,back,-pi/2),d=back-Z
 panel(side,0,d,.013,h,0,0x9b8166)
 side.box(d/2,h-.072,-.083,d-.015,.107,.204,0x684c3d,M.TIN,31)
 serviceDoor(side,l,3.917,.145,1.076,2.482,0x6f5033,true)
 conduit(side,l,1.322,1.217,4.716)
 for(let u of [5.723,10.614,16.385,19.805]){
  side.front(u,2.429,.023,1.924,1.387,stone,M.STUCCO)
  side.front(u,2.426,.034,1.728,1.165,0x474744,M.WINDOW)
  if(!l)continue
  for(let a of [-.484,0,.484])side.box(u+a,2.429,.056,.043,1.224,.063,grey,M.METAL,13)
  side.box(u,1.741,.081,1.99,.092,.19,0x92735c,M.STONE,61)
 }
 // Trellised planting along the two windows near the front.
 if(l){
  const r=rng(361)
  for(let u of [14.817,17.842,21.917]){
   side.box(u,2.752,.043,.077,5.159,.106,0x4b5137,M.METAL,29)
   for(let k=0;k<10;k++){
    const y=.497+k*.521
    side.b.spray(side.p(u+r.b(-.248,.239),y,.153),side.a,.071,.887,1.179,r.b(-.31,.317),r.pick([0x324e37,0x44542a,0x6a713e]),M.SHRUB,[0,1,0],.9,k%2)
   }
  }
  for(let v of [6.351,12.393,21.474])side.pole(v,.058,.141,5.826,.073,0x675241,M.METAL,.066,7)
 }
 const rear=f.sub(0,back)
 panel(rear,50.964,X,.041,h,0,0xbba18b)
 serviceDoor(rear,l,52.399,.141,1.187,2.571,0x625449)
 rear.front(56.478,3.254,.021,2.992,1.089,0x5c5548,M.FLUTED_METAL)
 edge(f,50.964,40.251,50.964,back,.013,5.07,wall)
 panel(f,48.902,50.964,.023,5.064,40.251,0x856f59)
 edge(f,48.902,45.389,48.902,40.251,.013,4.93,wall)
 panel(f,46.671,48.902,.017,4.953,45.389,wall)
 edge(f,46.671,39.713,46.671,45.389,.042,4.952,wall)
 panel(f,x,46.671,.021,5.063,39.713,wall)
 serviceDoor(f.sub(0,45.389),l,47.743,.133,.951,2.332,0x887561)
}
function roof(f,l){
 const main=5.082
 // An offset high parapet runs up the first side return of the court.
 const R=(a,b,A,B,y,c=0xc2b59d)=>f.flat((a+A)/2,y,(b+B)/2,A-a,B-b,c,M.TIN)
 R(x,z,step,39.713,main)
 R(step,Z,X,39.713,main)
 // The narrow kitchen extension projects into the parking area.
 R(46.671,39.713,48.902,45.389,4.951)
 R(48.902,39.713,50.964,40.251,5.062)
 R(50.964,39.713,X,back,4.992)
 const u=39.617,v=24.869
 R(u,z,step,v,7.173,0xd7c5a8)
 edge(f,u,z,u,v,main,7.259,0xd6b486)
 panel(f,u,step,main,7.222,v,0xc8aa81)
 edge(f,step,v,step,Z,h,7.258,sand)
 f.b.quad(f.p(x,main,17.571),f.p(u,main,17.571),f.p(u,7.706,z),f.p(x,7.706,z),0xd7c7b6,M.TIN)
 for(let [a,b,h,w,d]of [[33.656,31.891,.992,1.574,2.322],[43.27,25.497,.827,1.114,1.408],
 [47.641,34.162,1.295,1.157,1.547],[51.946,22.484,.812,1.449,1.569],[54.209,23.579,1.12,1.238,2.17],[56.938,36.658,.823,1.25,1.623]])ventilator(f,l,a,main,b,w,d,h)
 if(l){
  f.box(40.779,5.987,33.449,1.191,1.823,1.093,0x8a7c6b,M.FLUTED_METAL,31)
  f.box(40.769,6.94,33.44,1.466,.109,1.282,0xa5a196,M.METAL,31)
  for(let a of [36.809,40.126,52.052,57.813])f.pole(a,28.087,main-.051,.898,.115,metal,M.METAL,.13,8)
 }
}
function draw(b,r,l){
 const f=cal(b)
 tiled.draw(b)
 courtyard(f,l)
 pizza(f.sub(step,z,pi),l)
 edge(f,x,z,x,39.713,.031,H,sand)
 edge(f,step,Z,step,z,.014,H,sand)
 const returnWall=f.sub(step,Z,-pi/2)
 returnWall.front(3.022,2.821,.029,3.717,2.824,0xcdb188,M.STUCCO)
 if(l){
  returnWall.front(5.511,1.639,.033,.402,.669,0x4e3929,M.METAL)
  returnWall.pole(.335,.098,.14,7.589,.057,0xb59977,M.METAL,.061,6)
 }
 front(f.sub(X,Z,pi),l)
 lane(f,l)
 roof(f,l)
}
export const kitchen=site(44745,draw,walls,tiled.grade,extent)
