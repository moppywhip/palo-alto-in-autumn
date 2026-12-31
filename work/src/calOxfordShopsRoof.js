// The shared parapet steps around a deep rear workroom. The false
// shingled slope and the two boards below it turn the Oxford corner.
import {M} from './palette.js'
import {span,facet} from './willowApproachCraft.js'
import {downpipe,pane,service,shutter,units} from './calAshMasonry.js'

const stucco=0xc2b596,iron=0x433f38,rust=0x98654c,tin=0x8c8c82
const fascia=0x51525a,soffit=0xe2d6bf,slate=0x87604e,width=31.612
const roof=[0,0,-3.856,-14.722,19.56,-14.687,17.118,-23.852,25.116,-23.898,width,0]
function boards(q,l,w){
 q.box(0,3.337,-.053,w,.587,.106,0x313135,M.PLANK)
 for(let y of [3.196,3.486])q.box(0,y,.008,w-.019,.271,.053,fascia,M.PLANK,61)
 q.box(0,3.653,.034,w+.018,.085,.092,iron,M.METAL)
 if(l)for(let x=-w/2+.113;x<=w/2;x+=3.678)
  q.box(x,3.343,.049,.072,.581,.032,0x534e4e,M.PLANK,13)
}
function parapet(q,h=5.137){
 q.box(0,h/2,-.111,q.len,h,.222,stucco,M.STUCCO,15)
 q.box(0,h,-.115,q.len+.026,.077,.269,tin,M.METAL,31)
}
function eaves(q,l){
 const x=-1.301,X=32.408,z=1.568,Z=.321
 const a=-.139,b=31.638,h=3.682,H=4.451,t=(H-h)/(z-Z)
 facet(q,[x,z,X,z,b,Z,a,Z],(u,v)=>h+(z-v)*t,slate,M.SHAKE,.048)
 facet(q,[X,z,X,-.177,b,-.367,b,Z],u=>h+(X-u)*(H-h)/(X-b),slate,M.SHAKE,.04)
 facet(q,[x,z,a,Z,-1.671,-5.483,-2.847,-5.483],
  (u,v)=>h+(u-x-(v-z)*.219)*(H-h)/(a-x+(z-Z)*.219),slate,M.SHAKE,.04)
 q.box(15.553,3.357,.689,33.709,.639,1.745,soffit,M.STUCCO,47)
 boards(q.sub(15.553,z),l,X-x)
 const edge=span(q,-2.847,-5.483,x,z)
 boards(edge,l,edge.len)
 const p=(u,v)=>q.p(u,3.027,v)
 q.b.quad(p(x,z),p(a,Z),p(-1.463,-5.483),p(-2.847,-5.483),soffit,M.STUCCO)
 const face=span(q,a,Z,b,Z)
 face.box(0,4.765,-.214,face.len,.884,.428,fascia,M.PLANK,31)
 face.box(0,5.228,-.192,face.len+.021,.042,.514,0xa19d95,M.METAL,31)
 for(let x of [0,4.744,13.708,18.156,22.523,27.122,31.574])
  q.box(x,4.819,.359,.109,.797,.102,iron,M.PLANK,29)
}
export function roofline(q,l){
 for(let j=2;j<roof.length-2;j+=2){
  const w=span(q,roof[j],roof[j+1],roof[j-2],roof[j-1])
  parapet(w,j===8?4.224:5.129)
 }
 q.box(width/2,3.642,-.07,width,1.224,.14,stucco,M.STUCCO,15)
 eaves(q,l)
 facet(q,roof,(x,z)=>3.573-z*.021,0xc7bfb4,M.ROOF)
 if(!l)return
 for(let j=0;j<7;j++){
  const x=2.947+4.352*j,t=j===6?4.048:3.896
  const k=span(q,x,-2.652,x-2.869,-12.839)
  k.box(0,t,0,k.len,.386,.449,0xb3afa9,M.METAL,31)
  if(j===6)continue
  units(q,l,3.823,[[x-2.707,-12.903,1.099,.974,1.098]])
 }
 units(q,l,3.806,[[10.299,-9.161,1.169,1.767,1.319],[19.173,-18.954,1.188,1.284,1.096]])
}
const white=0xe8e3d8
// The Oxford wall has a broad end display followed by two high
// openings, then a dry brick planter just short of the driveway.
export function returns(q,l){
 const side=span(q,-3.856,-14.722,0,0)
 const edge=side.len/2
 pane(side,l,edge-1.432,1.518,.037,2.676,2.139,iron,0x87827a,1,2,true)
 side.box(edge-1.512,.283,.094,3.101,.509,.211,rust,M.BRICK,29)
 for(let x of [edge-5.287,edge-7.191])pane(side,l,x,1.592,.026,1.494,1.338,iron,0x70716a,1,1,true)
 downpipe(side,l,edge-14.934,4.98,.059,tin)
 if(l){
  for(let j=0;j<13;j++)side.box(edge-1.419,2.527-j*.157,.113,2.578,.026,.019,0xa29582,M.METAL,1)
  side.box(edge-9.91,4.009,.056,10.028,.733,.166,fascia,M.PLANK)
  side.box(edge-9.91,4.379,.077,10.072,.068,.226,tin,M.METAL)
  const t=side.sub(edge-3.121,.082)
  t.box(0,1.784,0,.287,2.6,.106,stucco,M.STUCCO)
 }
 const entry=span(q,19.56,-14.687,-3.856,-14.722)
 for(let x of [-10.671,-4.523,.681,5.994,10.419])downpipe(entry,l,x,5.005,.096)
 for(let x of [-7.208,-2.493,2.528,7.082,9.274]){
  service(entry,l,x,.048,x>6?0xbba989:iron,1.081,2.117)
  if(l){
   entry.box(x,2.721,.106,.234,.153,.144,tin,M.METAL)
   entry.box(x,2.621,.101,.196,.063,.148,0xffdfaa,M.GLOW)
  }
 }
 if(l){
  for(let x of [5.427,3.427,1.403,-3.645,-5.657])pane(entry,l,x,2.327,.054,1.293,.796,iron)
  for(let x of [1.601,2.769,3.937,5.105,6.273,7.441])entry.box(x,4.123,.163,.123,1.809,.369,tin,M.METAL,29)
  entry.box(4.423,3.292,.244,8.096,.219,.433,0x827c71,M.METAL)
  entry.box(4.372,4.803,.192,7.911,.172,.391,0x989387,M.METAL)
  for(let x of [7.887,8.331]){
   entry.box(x,1.089,.082,.371,1.747,.269,0x8c928e,M.METAL,29)
   entry.disk(x,1.751,.223,.153,.153,iron,M.METAL,8)
   entry.disk(x,1.751,.229,.12,.12,white,M.MATTE,8)
  }
  shutter(entry,l,-8.826,2.493,.119,1.421,1.076,tin)
  downpipe(q,l,31.511,3.061,.052,tin)
 }
 const wall=span(q,17.118,-23.852,19.56,-14.687)
 service(wall,l,-1.901,.075,0x7f7466,1.166,2.173)
 shutter(wall,l,.061,2.54,.059,1.257,.601,0x988f79)
 downpipe(wall,l,4.292,4.81,.097,tin)
 const back=span(q,25.116,-23.898,17.118,-23.852)
 for(let x of [-2.927,1.421])service(back,l,x,.052,0x9b9385,1.341,2.189)
 if(l)back.box(-.062,3.397,.066,7.958,.519,.208,fascia,M.PLANK)
 const alley=span(q,width,0,25.116,-23.898)
 for(let x of [-9.211,-3.881,1.672,6.612,10.787]){
  if(l)pane(alley,l,x,2.03,.04,1.544,.849,iron,0x5d5349,1,2,true)
  downpipe(alley,l,x+1.299,4.992,.095,tin)
 }
}
