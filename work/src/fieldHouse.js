// L-shaped ticket, concessions and restroom building at the north
// entrance. Its two tiled ridges are at different elevations. The
// overhang on the grandstand side is an open public queue.
import {M,pi,round} from './palette.js'
import {pitched,wall,cream} from './clay.js'
import {sign} from './atlas.js'
const concrete=0xc6b8a6,face=0xe6ceb0,sill=0xbaaa91,trim=0x794d36,brown=0x533a30,
  dark=0x282a28,steel=0x858985,cedar=0x365647,silver=0xbcbcb5,amber=0xb16a4c
function shell(q,w,d,y,top,l,g){
 if(g){g.rect(q,0,0,w,d,.065);return}
 q.box(0,.433,0,w+.021,.637,d+.023,sill,M.STONE)
 q.box(0,(y+.724)*.5,0,w,y-.724,d,face,M.STUCCO)
 q.box(0,.753,0,w+.064,.049,d+.065,cream,M.STUCCO)
 pitched(q,w,d,y,top,l,amber,wall,.469,.417)
 if(l)for(let s of [-1,1]){
  q.box(w*.5*s,y-.095,0,.138,.228,d+.883,trim,M.PLANK)
  q.box(w*.5*s,y-.235,0,.164,.091,d+.707,brown,M.PLANK)
  let n=round(d/.586)
  for(let j=0;j<n;j++)q.beam([w*.5*s-s*.058,y-.171,d*((j+.5)/n-.5)],[(w*.5+.414)*s,y-.319,d*((j+.5)/n-.5)],.108,.069,trim,M.PLANK)
 }
}
function utility(q,l,restroom=''){
 q.box(0,1.27,.044,1.147,2.273,.12,brown,M.METAL)
 q.box(0,1.248,.091,1.054,2.174,.062,0x775d4d,M.METAL)
 if(l){
  q.box(0,.298,.124,.941,.247,.018,steel,M.METAL)
  q.box(.35,1.04,.139,.131,.259,.032,silver,M.METAL)
  q.pipe([.354,1.091,.209],[.195,1.091,.209],.019,dark,M.METAL)
  for(let i=0;i<10;i++)q.box(0,1.819+i*.034,.147,.68,.022,.053,trim,M.PLANK)
 }
 if(restroom){
  q.box(-.837,1.561,.037,.337,.443,.048,cedar,M.METAL)
  sign(q,-.837,1.437,.067,.277,.083,restroom,cream,'Narrow',750,4)
  q.disk(-.836,1.683,.068,.033,.033,cream)
  for(let s of [-1,1]){
   q.box(-.836+s*.026,1.549,.067,.021,.086,.012,cream)
   q.beam([-.836+s*.022,1.627,.067],[-.836+s*.058,1.553,.067],.018,.015,cream)
  }
  q.front(-.836,1.588,.072,.068,.098,cream)
 }
}
function shutter(q,w,l,ticket=false){
 q.box(0,1.747,.054,w+.181,1.449,.133,brown,M.METAL)
 q.box(0,1.747,.096,w+.04,1.31,.113,0x927966,M.METAL)
 q.box(0,1.041,.136,w+.294,.081,.455,concrete,M.STONE)
 q.box(0,1.083,.186,w+.274,.019,.396,silver,M.METAL)
 q.box(0,2.474,.114,w+.131,.169,.216,trim,M.METAL)
 if(l){
  for(let j=0;j<23;j++)q.front(0,1.139+.056*j,.158,w-.059,.012,0x684d3c,M.METAL)
  for(let s of [-1,1]){
   q.box(s*(w*.5-.023),1.781,.17,.063,1.363,.052,brown,M.METAL)
   q.box(s*.27,1.187,.17,.176,.046,.061,steel,M.METAL)
   q.beam([s*w*.369,.691,.051],[s*w*.369,.996,.299],.064,.051,brown,M.METAL)
  }
 }
 if(ticket)sign(q,0,2.472,.232,w*.617,.138,'TICKETS',cream,'Sans',700,11)
}
function lamp(q){
 q.box(0,2.424,.076,.209,.299,.139,brown,M.METAL)
 q.box(0,2.397,.153,.187,.21,.067,0xe7d3aa,M.MATTE)
 q.box(0,2.547,.143,.253,.085,.163,brown,M.METAL)
}
export function fieldHouse(f,l,g){
 const long=f.sub(-104.239,33.391,pi*.5-.007),side=f.sub(-110.781,44.684,-.008)
 shell(long,8.487,19.842,3.217,4.607,l,g)
 shell(side,6.418,13.993,3.109,4.221,l,g)
 // Flat shelter against the snack windows, under the live oak.
 for(const z of [39.052,45.15,51.718]){
  if(g){g.rect(f,-101.809,z,.432,.433);continue}
  f.box(-101.809,.571,z,.467,.907,.454,sill,M.STONE)
  f.box(-101.809,1.912,z,.298,1.958,.301,wall,M.STUCCO)
  f.box(-101.809,2.553,z,.411,.123,.404,trim,M.PLANK)
 }
 if(g)return
 const shade=f.sub(-104.667,45.073,-.009)
 shade.box(0,2.864,0,6.105,.138,14.918,0xb59e7f,M.TIN)
 shade.box(0,2.747,0,5.804,.102,14.762,0x805c45,M.PLANK)
 for(let s of [-1,1]){
  shade.box(2.991*s,2.799,0,.157,.276,14.906,trim,M.PLANK)
  shade.box(0,2.79,7.403*s,6.074,.217,.123,trim,M.PLANK)
 }
 if(l){
  for(let i=-12;i<=12;i++)shade.box(0,2.658,i*.591,5.927,.162,.095,trim,M.PLANK)
  for(let z of [-5.01,-.31,4.43])shade.box(-1.043,2.549,z,.276,.043,1.256,0xddcfc1,M.MATTE)
 }
 const counter=side.sub(3.209,0,-pi/2)
 for(let x of [-3.829,-.119,3.591])shutter(counter.sub(x,0),2.794,l)
 for(let x of [-5.772,-1.919,1.721,5.567])lamp(counter.sub(x,0))
 for(let x of [-1.417,1.21])shutter(side.sub(x,6.997),1.741,l,true)
 const courtyard=long.sub(4.244,0,-pi/2)
 utility(courtyard.sub(-.595,0),l,'WOMEN')
 utility(courtyard.sub(4.376,0),l,'MEN')
 for(let x of [-1.971,2.648,6.978]){
  lamp(courtyard.sub(x,0))
  courtyard.box(x,2.31,.033,1.126,.594,.047,0x926f53,M.STUCCO)
  if(l)for(let i=0;i<4;i++)for(let j=0;j<2;j++)courtyard.front(x+(i-1.5)*.244,2.31+(j-.5)*.237,.061,.178,.169,0x49382d)
 }
 for(let x of [-1.82,1.24])utility(long.sub(x,-9.921,pi),l)
 for(let x of [-7.77,6.213])utility(long.sub(-4.245,x,pi/2),l)
 utility(side.sub(-3.209,-1.227,pi/2),l)
}

