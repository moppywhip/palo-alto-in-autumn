// The north side of 1650 Bryant is the driveway. Its shallow
// faceted oriel hangs above the entrance, beside a curved canopy.
import {M,rng,pi,sin,cos,atan2,hypot} from './palette.js'
import {E,N,S,W,both,rect,walls,gableX,gableZ,shed} from './bryantNeighborsRoof.js'
import {lights,entry,drain,porchLight,number} from './bryantNeighborsTrim.js'
import {loam,row,strip,slab,stoop} from './bryantNeighborsYard.js'
import {bunch} from './bryantNeighborsGrass.js'
import {property} from './bryantRinconadaYard.js'
import {drive,verge} from './bryantRinconadaColeridge.js'

const cream=0xe1d7c6,plinth=0xb7a58d,umber=0x423327,jet=0x312c28
const taupe=0x705340,glass=0x424745,stone=0xa6a094
const paint={color:cream,material:M.STUCCO,trim:umber,roof:taupe,skirt:.392,foundation:plinth}
const east=155.639,door=1619.657,ledge=1624.382
const plan=[138.604,1618.76,138.604,1624.583,142.479,1624.583,142.479,1627.73,
 east,1627.73,east,1618.547,150.713,1618.547,150.713,1618.417,141.494,1618.417,141.494,1618.76]
const paintBay={...paint,finish:M.ROOF,trim:0x4a382c,skirt:0}
function brow(q,l){
 // A thin bowed hood shades the broad living-room window.
 const s=q.sub(0,.617),r=1.934,y=2.639
 const at=a=>[r*cos(a),y+.548*sin(a)]
 const n=l===2?17:11
 for(let j=0;j<n;j++){
  const a=j*pi/n,b=a+pi/n
  const [x,h]=at(a),[X,H]=at(b)
  s.b.quad(s.p(x,h,0),s.p(X,H,0),s.p(X,H,-.619),s.p(x,h,-.619),jet,M.METAL)
  s.b.quad(s.p(x,y-.039,0),s.p(x,h+.021,0),s.p(X,H+.021,0),s.p(X,y-.039,0),0x2c2a28,M.FABRIC)
  if(l===2)s.beam([x,h+.023,0],[X,H+.023,0],.028,.024,0x525048,M.METAL)
 }
 s.box(0,y-.036,-.304,2*r,.042,.627,jet,M.METAL)
}
function upper(f,l){
 const tower=f.sub(153.63,door,E)
 const profile=[[-1.721,1.478],[-1.25,2.45],[-.427,2.837],[.41,2.837],[1.227,2.404],[1.54,1.485]]
 const point=(x,y,z)=>tower.p(x,y,z)
 const base=3.387,eave=6.147,top=7.364
 for(let i=0;i<profile.length-1;i++){
  const [x,z]=profile[i],[X,Z]=profile[i+1],d=hypot(X-x,Z-z),a=atan2(Z-z,X-x)
  const q=tower.sub((x+X)/2,(z+Z)/2,a)
  q.front(0,(base+eave)/2,0,d,eave-base,cream,M.STUCCO)
  q.box(0,base-.017,-.013,d+.038,.12,.123,plinth,M.STUCCO)
  if(i===1||i===2||i===3)lights(q,l,0,4.793,.537,1.924,1,1,jet,0,glass)
  const P=point(x*1.086,eave,1.147+(z-1.147)*1.086),Q=point(X*1.086,eave,1.147+(Z-1.147)*1.086)
  tower.b.tri(P,Q,point(0,top,-.963),paint.roof,M.ROOF)
  q.box(0,eave-.064,.134,d*1.104,.135,.164,umber,M.PLANK)
 }
 tower.box(0,base-.034,1.351,3.433,.145,2.355,cream,M.STUCCO)
 tower.box(0,base-.041,2.519,2.646,.115,.334,plinth,M.STUCCO)
 const front=f.sub(east+.004,ledge,E)
 gableX(f,l,{...paint,spring:5.567,inset:.234},142.399,1620.537,155.994,1628.034,5.671,7.778,142.486,east)
 gableX(f,l,{...paint,spring:5.431,inset:.265},142.417,1617.386,150.676,1627.957,5.456,8.684,142.415,150.578)
 gableX(f,l,{...paint,spring:5.49},138.587,1617.813,143.677,1625.142,5.668,7.821,138.597,null)
 gableZ(f,l,{...paintBay,spring:5.648},149.967,1617.824,155.617,1620.693,5.78,7.129,1618.532,null)
 f.box(153.512,5.914,1619.744,3.524,.429,3.175,cream,M.STUCCO)
 f.box(153.555,6.173,1621.601,4.265,.185,1.863,taupe,M.ROOF)
 shed(f.sub(137.602,1621.806,W),l,paint,4.947,1.193,3.228,3.584)
 for(const sign of both){
  lights(front,l,sign*.585,5.072,.811,1.892,1,1,jet,0,glass)
  lights(front,l,sign*2.366,4.858,.771,1.546,1,1,jet,0,glass)
 }
}

function tallDoor(f,l){
 const q=f.sub(east+.003,door,E),pane=f.sub(east+.003,ledge,E)
 entry(q,l,.482,0x3e3630,jet,1.207,2.373,0)
 for(const s of both){
  lights(q,l,s*.854,1.659,.313,2.353,1,1,jet,0,glass)
  porchLight(q,l,s*1.308,2.661)
 }
 const sill=q.sub(0,.354)
 sill.flat(0,.485,.246,1.051,.511,0x5d4e3f,M.FABRIC)
 q.box(1.292,1.095,.113,.423,.145,.168,0x362c28,M.METAL)
 for(const u of [-.973,.941]){
  const rail=q.sub(u,2.118)
  rail.pole(0,0,.141,1.019,.023,jet,M.IRON,.023,6,true)
  rail.pole(0,-.954,.417,1.096,.024,jet,M.IRON,.024,6,true)
  rail.beam([0,1.185,.071],[0,1.526,-1.037],.049,.041,jet,M.IRON)
 }
 const flower=q.sub(1.342,1.053)
 flower.pole(0,0,.144,.339,.186,0xb9ac96,M.STUCCO,.229,9,true)
 flower.pole(0,0,.45,.064,.246,cream,M.STUCCO,.248,10,true)
 if(l)bunch(flower.sub(0,0,0,.385),l,0,0,.246,.433,0x445521)
 lights(pane,l,0,1.576,2.84,2.057,1,1,jet,0,0x565747)
 for(const s of both)lights(pane,l,s*2.521,1.584,.707,1.996,1,1,jet,0,glass)
 if(l)pane.box(0,.459,.087,3.129,.145,.261,plinth,M.STUCCO)
 brow(pane,l)
 number(q,l,-1.276,1.868,'1650',jet)
}
function flanks(f,l){
 // A board gate ends the drive under the oak. Tall dark lights
 // continue along the north wall and under the eaves.
 const q=f.sub(153.239,1618.544,N)
 for(const u of [-1.517,.177,1.237])lights(q,l,u,1.548,.536,1.922,1,1,jet,0,glass)
 lights(q,l,0,4.849,1.561,1.42,2,1,jet,0,glass)
 for(const u of [143.893,146.33,148.97]){
  const side=f.sub(u,1618.413,N)
  lights(side,l,0,1.642,1.246,1.577,2,1,jet,0,glass)
  lights(side,l,0,4.592,1.364,1.439,2,1,jet,0,glass)
 }
 const south=f.sub(148.671,1627.735)
 for(const [u,w,h]of [[-4.49,1.657,1.613],[-1.846,1.469,1.458],[.976,1.386,1.791],[4.19,2.49,1.701]]){
  lights(south,l,u,1.59,w,h,2,1,jet,0,glass)
  lights(south,l,u,4.673,w,.83*h,2,1,jet,0,glass)
 }
 drain(south,l,-5.837,5.657,0x997d60)
 drain(south,l,6.415,5.64,0x89705d)
 const rear=f.sub(138.601,1621.485,W)
 for(const u of [-1.442,1.469]){
  lights(rear,l,u,4.648,1.639,1.465,2,1,jet,0,glass)
  lights(rear,l,u,1.559,1.777,1.696,2,1,jet,0,glass)
 }
 // A rear kitchen wing appears on the lower 3DEP section only.
 const wing=rect(138.754,1624.555,142.421,1627.357)
 walls(f,wing,3.183,paint)
 shed(f.sub(140.578,1627.71),l,paint,4.235,3.218,3.276,3.621)
 lights(f.sub(140.521,1627.366),l,0,1.782,2.653,1.463,3,2,jet)
 for(const x of [146.166,149.641,151.147]){
  const y=x>151?6.903:7.14
  const p=f.sub(x,1619.91)
  p.box(0,y,0,.874,.124,.529,0x58483c,M.TIN)
  p.flat(0,y+.065,0,.753,.434,0x4b5f60,M.GLASS)
 }
}
const gate=1603.012
const fences=[
 [123.489,1614.742,123.493,1629.846,1.766,'cedar',0x835b44,.104],
 [123.438,1629.874,138.453,1629.858,1.746,'cedar',0x89684e,.112],
 [123.443,1614.741,148.6,1614.747,1.732,'cedar',0x7d5540,.103],
 [148.596,1614.737,161.391,1614.702,1.654,'cedar',0x725342,.117],
 [151.068,1614.79,151.067,1618.47,1.638,'cedar',0x553b2f,.102],
 [161.472,1594.98,161.416,gate-.73,1.652,M.STUCCO,cream,.248],
 [161.416,gate+.73,161.384,1614.634,1.721,M.STUCCO,cream,.246],
 [161.397,gate-.778,161.391,gate+.787,1.548,'iron',0x3d3729,.07]
]
const grass=0x718644
const grounds=[
 strip(123.42,1594.95,162.417,1614.732,grass,M.GRASS,.119),
 strip(123.484,1614.734,162.438,1629.903,0x6e4e36,M.SOIL,.117),
 strip(124.114,1618.335,137.787,1628.861,0x7b8b45,M.GRASS,.121),
 strip(east,1619.742,160.419,1628.143,0x617532,M.GRASS,.124),
 strip(155.999,1627.191,161.435,1629.864,loam,M.SOIL,.129),
 strip(155.998,1621.15,157.089,1627.668,loam,M.SOIL,.13),
 drive(false,151.13,1616.489,3.142,stone,M.CONCRETE),
 slab([162.505,1617.985,162.505,1619.125,159.546,1620.487,157.093,1620.817,155.633,1618.015],stone,M.CONCRETE,.148),
 strip(157.121,1619.148,159.268,1620.473,0x968e7d,M.CONCRETE,.15),
 ...stoop(east,door,E,2.141,1.031,.482,1.956,.309,0x59463c,M.STONE,.15),
 ...[1621.557,1622.359,1623.184,1624.028,1624.893,1625.747,1626.645].map(z=>strip(157.37,z-.347,158.292,z+.343,0xa18d77,M.STONE,.145)),
 verge(false,1594.856,1614.268),verge(false,1618.683,1629.987),
 strip(164.007,1594.889,165.01,1608.285,0x71874c,M.GRASS,.123),
 ...[1623.024,1623.489,1623.957].map(z=>strip(163.958,z-.192,165.043,z+.193,stone,M.AGGREGATE,.145))
]
const beds=[
 ...row(151.12,1596.221,158.004,1596.481,8,.569,.913,0x4b602f),
 ...row(139.046,1602.428,140.38,1610.836,11,.589,.62,0x4a5e2a),
 ...row(150.431,1614.106,155.276,1614.128,8,.394,.631,0x445d38),
 ...row(124.007,1621.913,124.058,1628.864,8,.607,.947,0x42532b),
 ...row(127.483,1629.334,137.298,1629.418,11,.633,.843,0x455c32),
 ...row(155.929,1628.643,159.793,1629.109,6,.717,.852,0x394b2a),
 ...row(156.487,1621.763,156.511,1626.777,9,.311,.341,0x435a26),
 [159.474,1621.328,.69,.578,0x384d29],[160.271,1626.429,.689,.596,0x364d2b]
]
function garden(f,l){
 for(const z of [1595.118,gate-.843,gate+.85,1614.568]){
  f.box(161.448,1.006,z,.369,1.834,.459,cream,M.STUCCO,31)
  f.box(161.448,1.946,z,.418,.085,.532,0xe6ddca,M.STUCCO,31)
 }
 const R=rng(50790)
 // The young street tree and interrupted, low clumps on either side
 // of the apron replace a continuous turf strip here.
 for(let i=0;i<28;i++){
  const z=1619.183+i*.352
  if(z>1622.72&&z<1624.294)continue
  bunch(f,l,R.b(164.315,164.754),z,R.b(.168,.348),R.b(.298,.491),R.pick([0x5e722d,0x66713a,0x4c602a,0x8c7a3a]))
 }
 for(let i=0;i<19;i++)bunch(f,l,161.916,1595.229+i, .211,.291,R.pick([0x455525,0x63742e,0x7d833d]))
 f.box(160.566,.432,1620.526,.116,.628,.119,0x8e7d69,M.PLANK)
 f.box(160.596,.714,1620.526,.193,.259,.376,0xbbaf99,M.METAL)
}
export const turret=property({
 id:50790,extent:[123.416,1594.941,162.448,1629.93],siding:paint,plan,grounds,fences,beds,
 top:[5.737,5.762,5.741,5.677,5.692,5.893,5.837,5.728,5.695,5.74],
 posts:[[157.081,1618.301,.205],[160.555,1620.524,.152]],
 barriers(g){g.poly(rect(138.754,1624.555,142.421,1627.357))},
 build(f,l){upper(f,l);tallDoor(f,l);flanks(f,l);garden(f,l)}
})
