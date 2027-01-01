// @ts-check
/** @import {Obstacles} from './obstacles.js' */
/** @import {Placement,Detail,Material,Outline,PlanPoint} from '../types/geometry.js' */
/** @import {Random} from './palette.js' */
// Lowell pedestrian access and the low gate into the parallel drive.
// All dimensions meet the slant of the public paving at the lot entrance.
import {requireMesh} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {blades} from './calMayfieldGrass.js'
import {bush,tuft} from './garden.js'
import {hedge} from './calYaleLots.js'
import {paths,plot,walkEdge,front,ochre,cream,charcoal} from './lowell658Plan.js'

const f=plot(null),brown=0x664d3a,green=0x708535
const paver=0xc8b69d,grit=0x796655,seal=0x4e4232
/** @param {Outline} p @param {number} y @param {number} c @param {Material} m */
const put=(p,y,c,m,b=.058,edge=-1)=>paths.put(f,p,y,c,m,b,edge)
/**
 * @param {number} x @param {number} X @param {number} z @param {number} Z @param {number} y @param {number} c
 * @param {Material} m @param {number} [b] @param {number} [edge]
 */
const pad=(x,X,z,Z,y,c,m,b,edge)=>put([x,z,x,Z,X,Z,X,z],y,c,m,b,edge)

// The short sidewalk on the west of the lawn turns toward the side gate.
// Underlap the city walk by 4 mm. Its packed vertices are quantized
// separately and can leave a narrow strip of soil between the slabs.
/** @param {number} x */
const lip=x=>walkEdge(x)-.004
const walk=lip(-.604),start=walkEdge(5.128),door=-1.223
put([-.604,walk,-.517,.241,-.832,1.303,-.776,2.534,.457,2.61,
 .517,.781,.234,.001,.265,lip(.265)],.148,grit,M.PEBBLE)
for(let i=0;i<8;i++){
 const z=walk+.879*i
 pad(-.558+.013*i,.22,z+.017,z+.846,.154,paver,M.TRAVERTINE,.12)
}
// Offset pairs of buff slabs with exposed aggregate between them.
put([4.269,lip(4.269),4.667,door+.069,6.641,door+.069,5.958,lip(5.958)],
 .151,grit,M.PEBBLE)
for(let i=0;i<7;i++){
 /** @param {number} t @param {number} j @returns {PlanPoint} */
 const tile=(t,j)=>{
  const a=4.269+.398*t,b=5.958+.683*t
  const half=i%2?.45:.547
  return [j===0?a+.036:j===3?b-.036:a+(b-a)*half+(j===1?-.025:.025),
   start+t*(door-start)]
 }
 const a=(i+.032)/7,b=(i+.971)/7
 for(let j of [0,2]){
  const c=[0xc7b59c,0xceb99e,0xd0c2ae,0xd5c4ac][(i+j)%4]
  put([...tile(a,j),...tile(b,j),...tile(b,j+1),...tile(a,j+1)],
   .158,c,M.TRAVERTINE,.135)
 }
}
// Two shallow risers, plus a broad landing tucked into the doorway.
pad(4.358,6.962,door,-.817,.286,0xbba889,M.TRAVERTINE)
pad(3.813,7.299,-.866,.891,.417,0xcab498,M.TRAVERTINE,.078)

// Irregular dark gravel breaks between the four paved drive bands.
const left=8.526,right=12.432,gateAt=-.486
put([left,lip(left),left,7.126,6.833,11.527,6.785,13.517,12.479,13.468,
 12.512,1.018,right,gateAt,right,lip(right)],.146,seal,M.PEBBLE)
const stone=[0xcbb99f,0xd5bea4,0xcdba9e,0xdacbb8,0xc7b397,0xdac7aa]
for(let i=0;i<5;i++){
 const a=walkEdge(left)+.079+i*1.337
 const w=(right-left)/6
 for(let j=0;j<6;j++){
  const x=left+j*w
  pad(x+.009,x+w-.009,a,a+1.195,.154,stone[(j+3*i)%6],M.TRAVERTINE,.122)
 }
}
put([8.572,.051,8.564,7.221,6.866,11.594,6.812,13.301,
 12.454,13.241,12.398,.056],.151,0xc4af93,M.TRAVERTINE,.089)
// Clipped turf patches, gravel borders and the long bed under the privet.
put([.272,walkEdge(.272),.314,-.513,1.029,-.893,3.72,-1.123,4.633,-1.355,
 4.211,walkEdge(4.211)],.135,green,M.GRASS)
put([6.032,walkEdge(6.032),6.485,-2.94,8.25,-3.146,8.474,walkEdge(8.474)],
 .134,green,M.GRASS)
put([.156,-1.012,.533,.584,4.432,.508,4.422,-1.032,3.996,-1.375,
 1.817,-1.298],.142,0x755032,M.SOIL)
put([6.301,-3.176,6.553,-1.134,7.057,.287,8.527,.372,8.543,-3.386],
 .143,0x7c5b3a,M.SOIL)
put([12.473,walkEdge(12.473),12.326,9.228,13.628,12.361,
 13.735,walkEdge(13.735)],.128,brown,M.SOIL)
// Dark ground in the two segments of the public tree strip. Leave the
// sloping driveway, flares, and the public through-walk entirely exposed.
/** @param {number} x */
const verge=x=>walkEdge(x)-1.504
for(let [a,b] of [[-1.309,8.57],[12.337,13.727]]){
 put([a,verge(a)-1.147,a,verge(a),b,verge(b),b,verge(b)-1.147],
  .119,0x65472f,M.SOIL,.07)
}

/** @param {Placement} q @param {Detail} l @param {Obstacles|null} g */
function gardenPier(q,l,g){
 if(g)return g.rect(q,0,0,.455,.472,.044)
 requireMesh(q)
 q.box(0,.838,0,.407,1.584,.425,ochre,M.STUCCO,15)
 q.box(0,.336,0,.453,.437,.476,0xa58c68,M.CUT_STONE,31)
 q.box(0,1.529,0,.449,.111,.462,0x928366,M.TRAVERTINE,47)
 q.box(0,1.635,0,.492,.107,.496,0xc8b795,M.TRAVERTINE,63)
 if(l)q.box(0,1.691,.003,.342,.048,.331,cream,M.CUT_STONE,31)
}
/** @param {Placement} q @param {Detail} l @param {Obstacles|null} g @param {number} w */
function bars(q,l,g,w,twin=false){
 if(g)return g.rect(q,0,0,w,.102,.023)
 requireMesh(q)
 const count=2*Math.max(1,Math.round(w/.288))
 const a=0x3a3530
 for(let y of [.299,1.365])q.box(0,y,0,w,.088,.087,charcoal,M.METAL,51)
 const n=l?count:Math.ceil(count*.5)
 for(let i=0;i<=n;i++){
  const heavy=i===0||i===n||(twin&&i===Math.floor(n*.5))
  q.box(w*(i/n-.5),.816,.002,heavy?.079:l?.023:.046,1.106,heavy?.072:.029,a,M.METAL,15)
 }
 if(!l||!twin)return
 q.box(0,.919,.035,.116,.218,.068,0x483a2f,M.METAL,31)
 q.box(-.077,.968,.078,.172,.041,.058,0x6f5944,M.METAL,61)
 for(let s of [-1,1])for(let y of [.373,1.298])
  q.pole((w*.5-.03)*s,.054,y-.085,.161,.029,0x64493b,M.METAL,.03,7)
}
/** @param {Placement} f @param {Detail} l @param {Obstacles|null} g */
function gates(f,l,g){
 for(let x of [8.315,12.611])gardenPier(front(f,x,gateAt),l,g)
 bars(front(f,10.466,gateAt),l,g,3.934,true)
 bars(front(f,7.838,gateAt),l,g,.582)
 const a=front(f,-.197,1.333)
 bars(a,l,g,1.795)
 if(g)return
 requireMesh(a)
 for(let s of [-1,1])a.box(.839*s,.942,0,.11,1.693,.113,0x685340,M.HEARTWOOD,31)
}
// The two matching tall planters frame the walk. Give the two boxwoods
// a clipped core to keep their shape when approaching from either end.
/**
 * @param {Placement} f @param {Detail} l @param {Obstacles|null} g @param {number} x @param {number} z
 * @param {Random} R
 */
function planter(f,l,g,x,z,R){
 if(g)return g.rect(f,x,z,.521,.539,.021)
 requireMesh(f)
 const q=f.sub(x,z,0,.128)
 q.box(0,.283,0,.462,.567,.481,0x47473d,M.CUT_STONE,15)
 q.box(0,.549,0,.514,.064,.527,0x595e50,M.STONE,63)
 q.flat(0,.583,0,.454,.464,0x392619,M.SOIL)
 q.ball(0,.747,0,.413,0x465526,M.MOSS,.401,.408,l?10:6)
 if(l)bush(q,0,.415,0,.394,.75,0x68792c,R,l)
}
/** @param {Placement} f @param {Detail} l @param {Obstacles|null} g */
function underPlanting(f,l,g){
 const R=rng(658)
 planter(f,l,g,4.054,-6.509,R)
 planter(f,l,g,6.298,-6.431,R)
 hedge(f,g,l,13.017,-6.177,13.045,-1.758,.942,2.018,.139)
 hedge(f,g,l,13.117,-1.439,13.147,11.87,1.013,3.328,.135)
 hedge(f,g,l,-1.192,-.246,-1.179,-5.948,.514,1.19,.132)
 if(g)return
 requireMesh(f)
 for(let x of [-.612,.697,2.382,3.757,4.764,5.836,6.524,7.482,8.024,12.826,13.512]){
  const z=-8.832+R.b(-.231,.112)
  if(l===2||x>3&&x<8.5)blades(f,x,z,R.b(.371,.558),R,l)
 }
 for(let x of [.666,1.056,1.44,2.83,3.571]){
  bush(f,x,.143,-.249,.389,R.b(.32,.653),0x576c37,R,l,x===1.44?0xddcec3:0)
  if(l)tuft(f,x-.054,.137,-.785,.332,.273,0x6a793a,R)
 }
 if(l)for(let i=0;i<13;i++){
  const r=i/12
  tuft(f,4.111+.315*r,.137,-5.982+4.351*r,.167,.184,R.pick([0x516432,0x6c7835]),R)
 }
}
/** @param {Placement} f @param {Detail} l @param {Obstacles|null} g */
export function arrival(f,l,g){
 gates(f,l,g)
 underPlanting(f,l,g)
 if(g){
  g.rect(f,5.655,.738,2.076,.243,.046)
  return
 }
 requireMesh(f)
 f.sub(5.66,door,pi).box(0,.269,.012,2.655,.043,.075,0xb09474,M.TRAVERTINE,61)
 const q=front(f,5.655,-.866)
 q.box(0,.399,.024,2.741,.059,.081,0xb5a184,M.TRAVERTINE,61)
 // A band of small exposed pebbles at each dark joint.
 if(l===2){
  const R=rng(9013)
  for(let i=0;i<5;i++)for(let j=0;j<38;j++){
   const z=walkEdge(left)+.025+i*1.337
   const x=left+.079+j*.098,r=R.b(.021,.034),q=f.sub(x,z+R.b(-.04,.024),R.b(-.8,.8),.149)
   q.b.quad(q.p(-r,0,-.006),q.p(-r*.49,0,.011),q.p(r,0,.008),q.p(r*.632,0,-.011),
    R.pick([0x766859,0x66594e,0x877967]),M.GRAVEL)
  }
 }
}
