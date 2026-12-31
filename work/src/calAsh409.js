// Casual Chic and the low annex at the back of 415 share a line
// against the tall, narrow shaft of the apartments at 411.
import {M,pi,tint} from './palette.js'
import {sign} from './atlas.js'
import {room,counter,tablet} from './display.js'
import {shell,shutter,units,service,downpipe,pane,ink,enamel,aluminum} from './calAshMasonry.js'
import {bay,shelves,edgeLights} from './calAshShop.js'
import {station,waiting} from './calAshSalon.js'
const a=-23.566,b=-18.312,z=13.371,end=40.067,W=b-a
const sun=0xe2ca96,straw=0xc3a676,glass=0x566876,paint=0xe2dccf
function room409(p,l){
 room(p,4.615,3.237,11.678,paint,0xbea27f,0xf5ece1)
 const desk=p.sub(-1.225,-1.56)
 counter(desk,1.872,1.087,.641,0xe1dcd5,0x333337)
 tablet(desk,-.324,.046,1.117,l)
 waiting(p.sub(1.824,-1.281,pi/2),l,1.732,ink)
 shelves(p.sub(-1.969,-2.935,-pi/2),l,1.169,2.27,5,'bottle',409)
 for(let j=0;j<(l===2?5:3);j++){
  const s=j%2?1:-1
  station(p.sub(2.179*s,-4.216-j*1.292,s*pi/2),l,ink,false,false,.073*s)
 }
 for(let i=0;i<4;i++)edgeLights(p,l,0,-1.316-i*2.733,3.188,3.989,4)
}
function entrance(q,l){
 const c=0x383535,x=.648,w=3.367
 const p=bay(q.sub(x,0),l,w,2.858,.291,paint,aluminum,.154,1.082,-1,2,2.412,'409')
 for(let [X,d]of [[-1.824,1.641],[2.472,.383]])
  q.box(X,1.499,-.241,d,3.069,.484,sun,M.STUCCO,13)
 q.box(0,4.151,-.091,W,2.624,.219,sun,M.STUCCO,61)
 q.box(0,5.465,-.114,W+.031,.059,.277,straw,M.CONCRETE,31)
 q.box(x,3.024,.391,w+.533,.393,.82,c,M.METAL,61)
 if(!l)return
 sign(q,x+.19,3.021,.811,2.578,.294,'casual chic salon',0xece4d8,'Sans',440,-1,false,true)
 q.ring(x-1.274,3.021,.813,.134,.136,.012,paint,M.METAL,13,0,pi*2)
 for(let s of [-1,1]){
  q.ring(x-1.274+s*.033,3.023,.817,.061,.061,.01,paint,M.METAL,9,1.089,6.059)
 }
 q.box(-1.419,1.491,.026,.272,.399,.059,straw,M.METAL,31)
 q.front(-1.419,1.491,.063,.189,.299,ink,M.MATTE)
 sign(q,-1.419,1.536,.069,.166,.073,'409',paint,'Sans',560,1)
 room409(p.sub(-.506,0),l)
}
function shaft(f,l){
 const x=-19.923,w=3.19,t=11.867
 f.box(x,(5.287+t)/2,14.273,w,t-5.287,2.037,sun,M.STUCCO,15)
 f.box(x,t+.018,14.273,w+.123,.127,2.142,0xc3ae82,M.CONCRETE,31)
 f.box(x,7.621,26.729,w-.005,4.665,23.357,sun,M.STUCCO,29)
 f.box(x,10.033,26.723,w+.044,.247,23.414,straw,M.CONCRETE,31)
// The two exposed landings stand beside a narrow raised stair core.
 f.box(-22.731,8.277,38.15,1.051,6.138,1.747,sun,M.STUCCO,31)
 f.box(-22.731,11.379,38.15,1.124,.089,1.816,straw,M.CONCRETE,31)
 f.box(-21.89,7.601,38.159,.823,4.694,.467,sun,M.STUCCO,31)
 if(!l)return
 const west=f.sub(-21.548,13.156,pi/2)
 for(let z of [3.011,10.231,19.147])for(let y of [6.452,9.287])pane(west,l,z,y,.041,.971,1.147,aluminum,glass,1,2)
 const rear=f.sub(-19.923,38.41)
 pane(rear,l,.726,8.773,.091,.691,1.329,aluminum,glass,2,1)
 downpipe(rear,l,1.442,10.147,.116,straw)
 // Fascia, side return, and the slim post at the outer corner.
 for(let y of [5.231,7.627]){
  f.box(-21.275,y,38.968,2.191,.123,1.289,sun,M.CONCRETE,63)
  f.box(-21.275,y+.442,39.567,2.134,.831,.137,sun,M.STUCCO,31)
  f.box(-20.261,y+.447,39.026,.101,.808,1.151,sun,M.STUCCO,31)
  f.box(-21.275,y+.866,39.579,2.226,.062,.182,straw,M.CONCRETE,31)
  f.box(-21.318,y+.998,38.46,.985,1.813,.125,0x80664f,M.PLANK,13)
  pane(f,l,-21.318,y+1.222,38.518,.829,1.129,aluminum,glass,2,1,true)
 }
 f.box(-21.231,9.911,38.964,2.519,.159,1.322,sun,M.CONCRETE,63)
 f.box(-20.236,8.753,39.511,.084,2.251,.072,0x9b896d,M.METAL,15)
 if(l!==2)return
 // Roof ladder peeking up behind the parapet at the awning landing.
 for(let x of [-20.117,-19.69]){
  f.pole(x,38.576,7.498,3.762,.026,ink,M.METAL,.026,6,false)
  f.pipe([x,11.251,38.576],[x,11.255,38.169],.029,ink,M.METAL,.029,6,false)
  f.pole(x,38.169,10.097,1.158,.026,ink,M.METAL,.026,6,false)
 }
 for(let i=0;i<11;i++)f.pipe([-20.117,7.634+i*.326,38.562],[-19.69,7.634+i*.326,38.562],.019,ink,M.METAL,.019,5,false)
}
export function chic(f,l){
 const q=shell(f,a,b,z,38.393,5.308,sun)
 f.box(-21.889,2.621,39.221,3.354,5.263,1.692,sun,M.STUCCO,29)
 entrance(q,l)
 shaft(f,l)
 if(!l)return
 const rear=f.sub(-21.533,end)
 service(rear,l,-.254,.051,0x9d784e)
 shutter(rear,l,-.269,3.43,.061,1.617,.729,0x7f7b6e)
 units(f,l,5.34,[[-22.771,18.897,.844,1.123,.563],[-22.864,22.685,.911,1.278,.457],[-22.79,29.505,1.056,2.117,1.04]])
}
