// Former First National Bank of San José at 414. The arcade is open.
// See the 1958 elevation and 2022 photo survey linked in references/calAsh.md.
import {M,pi} from './palette.js'
import {glass,glazing,entry} from './display.js'
import {sign,pic} from './atlas.js'
import {apron,site,frontage,solids,outline} from './calAshPlan.js'
import {cap,pane,service,units,shutter,aluminum,sash} from './calAshMasonry.js'
import {pave414,park414,tellerLot} from './calAshParking.js'
import {patio,bikeRack} from './calAshPatios.js'

const bank=f=>frontage(f,-37.46,-21.29,-13.94)
const tan=0xbda181,sand=0xe2c6a5,stone=0xe9dcc6,trim=0x92877c,shadow=0x4a4037
const height=7.656,half=8.085,depth=33.984,bay=5.226,col=.491,walk=2.574
const axes=[-1.5*bay,-.5*bay,.5*bay,1.5*bay]
const deck=apron()
pave414(deck)
deck.slab(-37.467,-21.278,-16.533,-13.789,0xb5a995,M.AGGREGATE,.154)
deck.slab(-21.307,-21.057,-46.979,-16.538,0xcdbca6,M.CONCRETE,.179)
deck.slab(-37.47,-33.227,-48.186,-46.478,0xcdbda7,M.AGGREGATE,.165)
const cyan=0x0584bd
export const civic414=[{name:'California Avenue',base:.154,
 style:{steel:true,coffee:true,round:true,seat:'steel',legs:cyan,table:cyan,chairs:[cyan]},
 rows:[[-29.467,-15.165,pi/2,5,1],[-24.103,-15.002,pi/2,5,0]]}]

// The precast brise soleil consists of three 15-by-10-foot panels.
// The half-depth ribs behind the faceted face catch the evening sun.
// Keep the same negative space at medium detail with one cutout per bay.
const cutouts=()=>pic('414 precast screen',396,264,(g,w,h)=>{
 g.fillStyle='#f4eee6'
 for(let i=0;i<6;i++)for(let j=0;j<4;j++){
  const x=33+66*i,y=33+66*j
  g.fillRect(x-28,y-28,56,56)
  g.fillRect(x-33,y-7,66,14)
  g.fillRect(x-7,y-33,14,66)
  for(let [u,v]of [[-16,-16],[-16,16],[16,-16],[16,16],[0,0]])
   g.clearRect(x+u-5.5,y+v-5.5,11,11)
 }
})
function screen(q,l,x){
 const y=5.554,W=bay-col+.012,H=3.098
 if(l<2){
  if(l)q.front(x,y,-.174,W,H,stone,M.SIGN,cutouts())
  else q.front(x,y,-.174,W,H,0xc7b7a2,M.CONCRETE)
  return
 }
 const dx=W/6,dy=H/4
 for(let i=0;i<6;i++)for(let j=0;j<4;j++){
  const cx=x+(i-2.5)*dx,cy=y+(j-1.5)*dy
  const part=(u,v,w,h,faces)=>q.box(cx+u*dx,cy+v*dy,-.254,w*dx,h*dy,.154,stone,M.AGGREGATE,faces)
  for(let s of [-1,1]){
   part(s*.381,0,.112,.876,13)
   part(0,s*.381,.65,.112,49)
   part(s*.201,0,.248,.147,49)
   part(0,s*.201,.147,.248,13)
   q.box(cx+.459*dx*s,cy,-.292,.089*dx,.19*dy,.111,sand,M.CONCRETE,49)
   q.box(cx,cy+.459*dy*s,-.292,.19*dx,.089*dy,.111,sand,M.CONCRETE,13)
  }
  for(let a of [-1,1])for(let b of [-1,1])
   q.box(cx+a*.12*dx,cy+b*.12*dy,-.26,dx*.094,dy*.094,.134,stone,M.CONCRETE,61)
 }
}
function colonnade(q,l){
 q.box(0,7.379,-depth/2,2*half,.553,depth,sand,M.STUCCO,47)
 q.flat(0,height,-depth/2,2*half,depth,0xcabca6,M.ROOF)
 for(let i of axes)q.box(i,3.578,-.265,col,7.151,.535,tan,M.STUCCO,15)
 for(let i of [-1,0,1])screen(q,l,i*bay)
 q.box(0,3.893,-.255,2*half,.228,.387,tan,M.STUCCO,47)
 if(!l)return
 cap(q,16.222,7.736,.582,stone,.109,-.234)
 for(let x of [-6.35,-3.175,0,3.175,6.35]){
  q.box(x,7.079,-1.449,.6,.055,.6,shadow,M.METAL,47)
  q.box(x,7.046,-1.449,.526,.018,.526,0xe8deca,M.MATTE,47)
 }
 if(l===2)for(let i=0;i<7;i++)
  q.flat((i-3)*2.192,.157,-1.487,.017,2.172,0x897b68,M.CONCRETE)
}

function closedBranch(q,l){
 const x=-2.871,z=-walk,w=2.18
 q.box((x-half)*.5,3.573,z-.104,half+x,7.094,.21,tan,M.STUCCO,13)
 const r=q.sub(0,z)
 const edge=r.sub(8.001,-1.345,-pi/2)
 if(!l){
  r.front(x+w*2.5,3.595,0,5*w,7.059,0x526369,M.GLASS)
  edge.front(0,3.595,0,2.693,7.059,0x526369,M.GLASS)
  return
 }
 const c=0x908a7a
 for(let i=0;i<5;i++){
  const u=x+(i+.5)*w
  if(i===1)entry(r,u,0,w,3.868,c,l,null,true,2.354,.154)
  else{
   glass(r,u,w,.154,3.868,0,.743)
   for(let y of [.189,2.354,3.868])r.box(u,y,0,w-.014,.078,.121,c,M.METAL)
  }
 }
 for(let i of [0,3,4,5])r.box(x+w*i,2.014,0,.071,3.73,.137,c,M.METAL,31)
 pane(r,l,x+2.5*w,5.491,0,5*w,3.266,c,0x405056,2,5,false,.063)
 glazing(edge,0,2.693,.154,3.864,1,c,l,0,2.354,.057,.721)
 pane(edge,l,0,5.491,0,2.696,3.262,c,0x566062,2,1,false,.044)
 // An empty bank room behind the corner glazing. The old teller counter,
 // blind panels and a strip of acoustic ceiling stop short of that return.
 r.flat(1.822,.151,-5.44,12.339,10.879,0x9b8b76,M.TERRAZZO)
 r.box(1.302,3.876,-5.433,13.471,.143,10.882,0xaa9f8a,M.STUCCO,47)
 r.front(2.539,1.975,-10.819,10.923,3.682,0x786957,M.STUCCO)
 r.box(-2.985,1.977,-5.461,.212,3.681,10.88,0x8a755b,M.STUCCO,5)
 r.box(1.923,.652,-6.954,6.374,1.02,.739,0x695647,M.PLANK,29)
 r.box(1.923,1.193,-6.954,6.492,.071,.872,0x968270,M.TRAVERTINE,29)
 r.box(-5.477,1.513,.031,1.582,2.279,.099,shadow,M.METAL,29)
 r.front(-5.477,1.517,.087,1.491,2.163,0x9d8b74,M.PLANK)
 // Dark temporary covering over the boarded opening. The taped notices
 // and vacant windows have no historic artwork or phone numbers.
 r.front(-5.477,1.519,.093,1.397,2.061,0x242626,M.MATTE)
 r.front(-6.986,1.561,.023,.728,.509,0xf4eee4,M.MATTE)
 r.front(-6.986,1.696,.026,.728,.234,0xb1433b,M.MATTE)
 sign(r,-6.986,1.701,.033,.678,.099,'PRIVATE LOT',0xf5f0e6,'Narrow',700,4)
 for(let j=0;j<2;j++)r.front(-6.986,1.497-j*.057,.027,.461,.019,shadow)
 for(let i of [0,2,4]){
  const u=x+(i+.5)*w
  r.front(u,1.28,-.073,w-.043,2.19,0x788c8b,M.MATTE)
  if(i===0)r.front(u-.321,1.591,.064,.231,.263,0xece1d0,M.MATTE)
 }
 r.front(x+w*1.819,1.627,.086,.252,.294,0xf4eee4,M.MATTE)
 r.box(-3.718,1.269,.044,.553,.594,.151,trim,M.METAL,29)
 r.box(-3.718,1.355,.145,.466,.091,.064,shadow,M.METAL,29)
 r.box(-3.718,1.283,.193,.466,.036,.091,aluminum,M.METAL,29)
 if(l===2){
  for(let x of [-6.17,-4.79])for(let y of [.531,1.53,2.506])r.disk(x,y,.093,.014,.014,sash,M.METAL,6)
  for(let i=0;i<6;i++)r.box(i*1.051-.695,1.407,-6.923,.086,.419,.554,0x483e32,M.PLANK,29)
  for(let i=0;i<15;i++)r.box(2.58,3.754,-.323-i*.663,10.706,.051,.026,0x6c6658,M.METAL,33)
  for(let i=0;i<16;i++)r.box(-2.385+i*.643,3.751,-5.223,.025,.041,10.407,0x807662,M.METAL,44)
  for(let x of [-.472,2.123,4.719])for(let z of [-1.595,-6.912])
   r.box(x,3.72,z,1.194,.049,.556,0xddd1b4,M.MATTE,47)
 }
}
function drive(q,l){
 const side=q.sub(half,0,-pi/2),west=q.sub(-half,0,pi/2)
 side.box(19.231,3.569,-.144,27.954,7.093,.278,tan,M.STUCCO,13)
 west.box(-17.532,3.569,-.114,29.919,7.093,.222,tan,M.STUCCO,15)
 if(!l)return
 for(let x of [5.364,10.837,16.311,21.784,27.259,32.918]){
  side.box(x,3.586,.023,.286,7.042,.226,sand,M.STUCCO,13)
  if(x<32.5)west.box(-x,3.586,.023,.272,7.042,.216,sand,M.STUCCO,13)
 }
 const window=side.sub(29.931,.056)
 pane(window,l,0,1.508,0,1.557,1.198,trim,0x374a4c,1,2)
 window.box(0,.956,.208,1.692,.132,.556,trim,M.METAL,31)
 window.box(0,2.729,.813,3.796,.131,1.933,shadow,M.METAL)
 window.box(0,2.712,1.778,3.806,.232,.088,trim,M.METAL,31)
 const fascia=window.sub(1.851,.832,-pi/2)
 fascia.box(0,2.689,.041,1.688,.283,.061,0xe9ad49,M.METAL)
 sign(fascia,0,2.688,.079,1.569,.167,'CAUTION   LOW CLEARANCE',sash,'Sans',720,0)
 service(west,l,-25.816,.015,0x958671)
 shutter(west,l,-28.829,3.03,.018,1.694,.649,trim)
}
function lane(q,l){
 const r=q.sub(0,-depth,pi)
 r.box(2.011,3.514,-.854,3.016,7.141,1.69,tan,M.STUCCO,13)
 r.box(-2.608,3.419,-.342,7.982,6.967,4.003,tan,M.STUCCO,31)
 r.box(-7.256,3.424,-.927,1.492,7.019,1.398,tan,M.STUCCO,29)
 r.box(7.841,3.585,-.239,.495,7.115,.492,tan,M.STUCCO,13)
 r.box(5.566,3.695,-.79,4.822,.682,1.567,sand,M.STUCCO,45)
 const door=r.sub(5.658,-1.464)
 pane(door,l,0,5.513,0,4.246,3.087,trim,0x506266,2,3)
 if(!l){
  door.front(0,1.767,0,4.366,3.413,0x567678,M.GLASS)
  return
 }
 const lattice=pic('414 rear concrete',392,336,(g,w,h)=>{
  g.fillStyle='#ffffff'
  g.fillRect(0,0,w,h)
  for(let x=0;x<w;x+=7)for(let y=0;y<h;y+=7){
   g.fillStyle='#695f58'
   g.fillRect(x+1,y+1,5,5)
   g.fillStyle='#968672'
   g.fillRect(x+2,y+2,4,4)
  }
 })
 r.front(-2.591,3.511,1.667,7.837,6.714,0xbfb49e,M.SIGN,lattice)
 for(let i=-3;i<=3;i++)r.box(-2.591+i*1.114,3.515,1.677,.049,6.741,.049,stone,M.CONCRETE,29)
 for(let y of [3.224,5.993])shutter(r,l,1.67,y,0,1.525,.862,trim)
 pane(door,l,0,1.754,.009,4.268,3.218,trim,0x53737b,1,3)
 service(door,l,.029,.132,0x777269,1.227,2.157)
 door.front(0,1.295,.183,1.097,1.758,0x526064,M.GLASS)
 units(q,l,height,[[-4.083,-26.271,1.83,2.673,.874],[-2.921,-29.879,1.667,1.899,.833],
  [-.174,-30.481,2.126,2.112,1.021],[1.217,-32.691,1.115,1.892,.671]])
}
function building(f,l){
 const q=bank(f)
 colonnade(q,l)
 closedBranch(q,l)
 drive(q,l)
 lane(q,l)
 park414(f,null,l)
 for(let p of civic414)patio(p,f,l)
 if(l){
  const racks=f.sub(-21.208,-9.231,pi/2,.142)
  for(let i of [-1,1])bikeRack(racks.sub(0,i*.613,0),l,i===1?0x30393e:0)
 }
}
function walls(f,g){
 park414(f,g)
 for(let p of civic414)patio(p,f,0,g)
 g.rect(f,-21.821,-9.231,.543,1.827,.044)
 g.rect(f,-20.595,-9.231,.089,.757,.046)
 const q=bank(f)
 outline(g,q,[-half,-walk,half,-walk,half,-depth+.653,6.544,-depth+.653,
  6.544,-depth-1.663,-1.371,-depth-1.663,-1.371,-depth,-3.479,-depth,
  -3.479,-depth+1.465,-half,-depth+1.465])
 for(let x of axes)g.rect(q,x,-.265,col,.535,.037)
 solids(g,q,[[-6.273,-4.681,-walk,-walk+.094],[-4.027,-3.387,-walk,-walk+.223],
  [-8.082,-7.58,-depth+.492,-depth],[7.985,8.502,-30.777,-29.081]])
}
export const formerBank={...site(44746,building,walls,deck),extra:tellerLot.add}
