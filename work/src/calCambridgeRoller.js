// @ts-check
// 306 Cambridge. The garage, lobby and shades sit in three different
// planes. Under the first of the six glazed panels you can walk up to
// the handles. The narrow paver strip turns into the planted side yard.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,tint} from './palette.js'
import {entry,glass} from './display.js'
import {site,solids,wall} from './calAshPlan.js'
import {sign} from './atlas.js'
import {pane,units} from './calAshMasonry.js'
import {pavingTwo,lotTwo,twoWalls,parkingTwo} from './calCambridgeTwo.js'
import {patios306} from './calCambridgeDeck.js'

const x0=169.588,z0=-109.36,width=13.011,depth=12.373,roof=6.019,top=6.451
const pale=0xe7e6de,silver=0xbabebd,lead=0x66696b,charcoal=0x3c4142,steel=0x939994
const dark=0x383c3c,head=2.384,door=6.591,offset=-1.289,ribbon=3.348
const pitch=2.017,sill=.167,turn=8.187,step=10.557
pavingTwo.slab(x0-.181,182.616,-108.797,-111.747,0xbfb3a3,M.CONCRETE,sill)
pavingTwo.slab(182.541,183.671,-109.023,-116.422,0xb4a38f,M.BRICKWALK,.158)
pavingTwo.slab(180.041,182.719,-117.463,-126.888,0xb8ad98,M.BRICKWALK,.17)
pavingTwo.slab(169.644,174.785,-121.638,-126.844,0xa98a70,M.PLANK,.195)
pavingTwo.slab(170.431,183.221,-135.416,-138.337,0xc0b49e,M.BRICKWALK,.179)

/** @param {Frame} q @param {Detail} l */
function roller(q,l){
 const a=.796,b=5.798,c=(a+b)/2,w=b-a
 q.box(.398,3.213,-.341,a,6.428,.682,pale,M.STUCCO,13)
 q.box((b+door)/2,3.225,-.344,door-b,6.451,.688,pale,M.STUCCO,9)
 for(const [x,d]of [[.398,a],[(b+door)/2,door-b]])
  q.box(x,.231,-.298,d+.022,.376,.621,lead,M.METAL,1)
 const cap=5.476
 q.box(c,(cap+top)/2,-.231,w,top-cap,.462,pale,M.STUCCO,1)
 q.box(c,2.466,-.272,w,.438,.518,0x717474,M.METAL,33)
 q.box(c,1.219,-.286,w+.019,2.211,.093,0xbdbbb5,M.METAL,1)
 q.box(c,.212,-.222,w-.09,.092,.052,lead,M.METAL,29)
 for(const x of [a+.064,b-.064])q.box(x,1.267,-.178,.117,2.21,.105,steel,M.METAL)
 const tall=2.248
 q.front(c,3.934,-.061,w,3.193,lead,M.METAL)
 for(let i=0;i<5;i++)for(const j of [0,1]){
  const x=a+(i+.5)*w/5,h=j?tall:.793,y=j?5.455-h/2:2.799
  q.box(x,y,-.036,w/5-.015,h,.083,tint(0xbcbcb6,1+.013*((3*i+j)%5)),M.METAL,61)
  if(l===2)for(const s of [-1,1])q.disk(x+s*.42,y-h*.5+.074,.009,.009,.014,lead,M.METAL)
 }
 if(!l)return
 for(let i=0;i<24;i++){
  const y=.281+i*.0826
  q.front(c,y,-.234,w-.155,.012,0x696760,M.METAL)
  if(l===2)q.front(c,y+.013,-.232,w-.157,.01,0xd2d0c6,M.METAL)
 }
 // Alarm bell, twin fire plugs and dark wall light.
 q.disk(.493,2.648,.072,.144,.144,steel,M.METAL)
 q.disk(.493,2.648,.132,.116,.116,0xa73326,M.METAL)
 q.box(.347,1.112,.077,.256,.208,.18,silver,M.METAL)
 for(const x of [.261,.433]){
  q.pipe([x,1.104,.124],[x,1.151,.259],.069,0xa64d34,M.METAL,.081,8)
  q.disk(x,1.146,.271,.073,.063,0xcd6b3b,M.METAL)
 }
}
/** @param {Frame} q @param {Detail} l */
function foyer(q,l){
 const end=door+3*pitch
 q.box((door+width)/2,(5.412+top)*.5,-.375,width-door,top-5.412,.75,pale,M.STUCCO,33)
 q.box((end+width)/2,2.7385,-.317,width-end,5.347,.634,pale,M.STUCCO,1)
 q.front((end+width)/2,.311,.008,width-end,.337,lead,M.METAL)
 const edge=door+pitch
 q.sub(edge,0,pi/2).front((offset+.071)/2,1.283,0,-offset-.071,2.329,0xb8b5ab,M.STUCCO)
 q.sub(door,0,-pi/2).front(-(offset+.071)/2,1.272,0,-offset-.071,2.331,pale,M.STUCCO)
 q.box(door+pitch*.5,head+.04,offset*.5,pitch,.08,-offset+.005,0xcac7bd,M.STUCCO,32)
 q.front(door+pitch*.5,1.392,-6.61,pitch+.171,2.721,0x646457,M.MATTE)
 q.flat(door+pitch*.5,sill-.014,-4.111,pitch+.015,5.254,0x897d70,M.AGGREGATE)
 for(const [x,s] of [[door,-1],[edge,1]]){
  const p=q.sub(x,offset-.063,s*pi/2)
  p.front(-s*2.711,1.444,0,5.422,2.646,0x928b7d,M.STUCCO)
  if(l)for(const u of [1.148,3.561])p.front(-s*u,1.557,.027,.782,.682,0x6b736c,M.MATTE)
 }
 entry(q,door+pitch*.5,offset,pitch-.079,head,steel,l,'',true,0,sill)
 if(l){
  const g=q.sub(door+pitch*.5,offset)
  sign(g,.414,1.585,.061,.365,.094,'306',0xe2e2dc,'Sans',538)
  g.front(.289,1.27,.059,.159,.162,0x486898,M.MATTE)
  g.disk(.325,1.058,.052,.058,.025,pale,M.METAL)
  g.pole(0,.684,head-.02,.037,.126,0xffe6b2,M.GLOW,.122,12)
 }
 for(let i=0;i<3;i++){
  const c=door+(i+.5)*pitch,b=i===1?.437:.582,t=i===2?2.282:head
  // Individual roller blinds leave gaps of different heights above
  // and below the sills. The top lights are glazed separately.
  q.front(c,i?2.928:3.93,-.287,pitch,i?5.041:3.024,dark,M.MATTE)
  q.front(c,4.397,-.181,pitch-.054,1.991,0xcae4e3,M.MATTE)
  glass(q,c,pitch-.021,ribbon+.031,5.431,-.05,.373)
  q.front(c,2.883,-.164,pitch-.042,.877,i?0xdeeae7:0xcdd1ce,M.MATTE)
  glass(q,c,pitch-.031,head+.035,ribbon-.018,-.047,.272)
  if(i){
   q.front(c,(b+t)/2,-.147,pitch-.018,t-b,0xdee6dd,M.MATTE)
   q.front(c,b,-.12,pitch-.021,.038,steel,M.METAL)
   glass(q,c,pitch-.021,.412,head,-.043,.271)
   q.box(c,.281,-.057,pitch-.026,.297,.104,silver,M.METAL,1)
  }
  for(const y of [head,ribbon,5.421])q.box(c,y,-.021,pitch-.089,.083,.158,silver,M.METAL,49)
 }
 for(let i=0;i<4;i++){
  const x=door+i*pitch,b=i?.152:head-.044
  q.box(x,(b+5.449)/2,.016,.103,5.449-b,.184,silver,M.METAL,31)
  if(l)q.front(x,ribbon+.086,.111,.075,.052,charcoal,M.IRON)
 }
 q.box(12.236,5.794,.045,.173,.155,.164,dark,M.METAL,29)
}
/** @param {Frame} q @param {Detail} l */
function wallsAndRoof(q,l){
 const east=q.sub(width,0,-pi/2),west=q.sub(0,-depth,pi/2)
 // Follow the return of the paver passage behind the front six panes.
 for(const side of [east,west]){
  const d=side===east?turn:depth
  side.front(d/2,3.121,-.009,d,6.222,pale,M.STUCCO)
  side.front(d/2,.284,.002,d,.409,lead,M.STUCCO)
  for(const y of [2.114,4.417])side.front(d/2,y,.009,d,.02,0x9e9c8e,M.MATTE)
  side.box(d/2,6.232,.01,d-.098,.417,.121,pale,M.STUCCO,29)
 }
 q.flat(width/2,roof,-turn/2,width,turn,0xc2c0b1,M.AGGREGATE)
 q.flat(step/2,roof,-(turn+depth)/2,step,depth-turn,0xc2c0b1,M.AGGREGATE)
 const gate=q.sub(step,-turn,pi)
 gate.front(-(width-step)/2,3.142,0,width-step,6.258,pale,M.STUCCO)
 const yard=q.sub(step,-turn,-pi/2)
 yard.front((depth-turn)/2,3.127,0,depth-turn,6.219,0xd6d6cc,M.STUCCO)
 pane(yard,l,2.067,1.576,.014,3.871,2.513,lead,0x696865,1,4)
 pane(gate,l,-1.155,1.47,.016,1.246,2.523,lead,0x66706d,1,1)
 q.sub(0,-depth,pi).front(-step/2,3.137,-.002,step,6.251,pale,M.STUCCO)
 q.box(step,6.238,-(depth+turn)/2,.107,.433,depth-turn,pale,M.STUCCO,15)
 q.box((step+width)/2,6.229,-turn,width-step,.388,.114,pale,M.STUCCO,19)
 q.box(step/2,6.245,-depth,step,.405,.157,pale,M.STUCCO,19)
 q.box(width/2,6.245,-.144,width,.405,.157,pale,M.STUCCO,19)
 q.box(width*.5,top+.018,-.164,width+.113,.061,.391,0xe1dfd3,M.METAL,31)
 // Thin groove above the aluminium cladding across both openings.
 q.front(width/2,5.497,.006,width,.016,0xbbbbb1,M.MATTE)
 if(l)for(let t of [2.43,3.611,6.105,8.532,9.062])q.pole(t,-10.547,6.009,.197,.079,lead,M.METAL)
 units(q,l,roof,[[9.457,-10.036,1.455,1.226,.761]])
}
/** @param {Frame} p @param {Detail} l */
function sidewalk(p,l){
 // The lamppost stands directly in front of the pier between the two bays.
 const q=p.sub(175.998,-107.284)
 const pole=0x827f75
 q.pole(0,0,.139,.221,.172,lead,M.IRON,.133,9)
 q.pole(0,0,.34,8.414,.097,pole,M.METAL,.058,8)
 const arm=q.sub(0,0,pi/2)
 arm.pipe([0,8.247,0],[1.341,8.857,0],.051,pole,M.METAL,.049,7)
 arm.pipe([1.332,8.856,0],[2.286,8.984,0],.054,pole,M.METAL,.042,7)
 arm.box(2.481,8.965,0,.719,.145,.293,pole,M.METAL)
 arm.box(2.547,8.884,0,.486,.043,.24,0xe6ddc7,M.GLOW)
 p.box(168.507,.098,-106.896,2.796,.087,.123,0xe4b337,M.CONCRETE,31)
 p.box(177.392,.097,-106.879,1.865,.082,.137,0xb34431,M.CONCRETE,31)
 if(!l)return
 const t=q.sub(0,.115,-pi*.309)
 t.box(0,2.474,.044,.359,.535,.04,silver,M.METAL)
 t.front(0,2.473,.068,.343,.521,pale,M.METAL)
 t.box(0,2.016,.064,.319,.318,.047,silver,M.METAL)
 t.front(0,2.018,.091,.306,.301,pale,M.METAL)
 sign(t,0,2.518,.072,.241,.234,'P',0x337675)
 sign(t,0,2.291,.073,.297,.057,'PARKING',0x337675)
 sign(t,0,2.071,.094,.229,.115,'2 HR',0x337675)
 sign(t,0,1.957,.098,.271,.064,'PARKING',0x337675)
 for(const x of [170.386,176.355,178.925,181.793])p.flat(x,.171,-109.112,.011,.593,0x807667,M.MATTE)
 p.flat(179.117,.145,-107.961,1.116,.684,0x918e83,M.CONCRETE)
 p.flat(179.117,.149,-107.962,1.073,.639,0xb1aca1,M.CONCRETE)
}
/** @param {Frame} p @param {Detail} l */
function draw(p,l){
 const q=p.sub(x0,z0)
 wallsAndRoof(q,l)
 roller(q,l)
 foyer(q,l)
 patios306(p,l)
 sidewalk(p,l)
 lotTwo(p,l)
}
/** @param {Placement} p @param {Obstacles} g */
function walls(p,g){
 const q=p.sub(x0,z0)
 solids(g,q,[[0,door,0,-depth],[door,door+pitch,offset,-depth],[door+pitch,width,0,-turn],[door+pitch,step,-turn,-depth]])
 solids(g,p,[[170.402,183.306,-126.732,-135.541],[169.643,182.67,-121.723,-126.753],
  [170.421,183.201,-135.523,-138.251]])
 g.post(p,175.998,-107.284,.16)
 wall(g,p,182.611,-117.546,182.611,-121.728,.088)
 twoWalls(p,g)
}
export const rollerOffice={...site(59744,draw,walls,pavingTwo),extra:parkingTwo}
