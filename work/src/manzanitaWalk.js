// @ts-check
// The Castilleja and Mariposa lots are a hundred feet deep on each
// side of the block. A ten-foot public strip separates the gardens.
/** @import {Batch} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Random} from './palette.js' */
import {Frame} from './mesh.js'
import {M,pi} from './palette.js'
import {clearUnderstory} from './sitePlants.js'
import {screen} from './southgateScreens.js'
import {bush,tuft} from './garden.js'
import {lantern} from './props.js'

const cedar=0x865039,redwood=0x704635,green=0x486238,privet=0x536735
const middle=-285.583,north=1481.99,south=1485.041

// x, midline, half-width. Narrow locally around the two existing
// trunks rather than moving either of them. End on the inside edges
// of the two surveyed sidewalks, which have a slight skew to the path.
const sections=[
 [-316.447,1483.517,1.062],[-315.58,1483.517,.896],
 [-279,1483.51,.896],[-274.23,1483.047,.827],[-272.71,1482.977,.753],
 [-271.52,1482.977,.753],[-267.05,1483.427,.864],[-264.31,1483.521,.88],
 [-259.45,1483.894,.849],[-257.9,1483.894,.849],[-255.323,1483.528,.882],
 [-254.54,1483.515,1.086]
]

/** @param {{southgate?:boolean,shrub?:number[],s:[number,...number[][]][]}} data */
export function prepareManzanita(data){
 if(!data.southgate)return
 const left=sections.flatMap(([x,z,r])=>[x,z-r])
 const right=sections.slice().reverse().flatMap(([x,z,r])=>[x,z+r])
 // One sidewalk polygon drives the surface, footsteps and ground height.
 data.s.push([2,left.concat(right)])
 clearUnderstory(data,/** @param {number} x @param {number} z */
  (x,z)=>x> -316.46&&x< -254.53&&z>north-.121&&z<south+.117)
}

/** @param {Frame} f @param {boolean} east @param {Detail} l @param {Random} r */
function shoulders(f,east,l,r){
 // Carry the concrete to both existing walks. The underlying public
 // verge is dirt under the trees, between the walk and the fences.
 const start=east?middle:-316.435,end=east?-254.56:middle
 f.flat((start+end)/2,.111,1483.515,end-start,2.985,0x8e7859,M.SOIL)
 if(!l)return
 for(let x=start+1.117;x<end-.3;x+=2.105){
  const i=sections.findIndex(s=>s[0]>=x)
  const [a,b,c]=sections[i-1],[d,e,h]=sections[i],t=(x-a)/(d-a)
  f.flat(x,.141,b+(e-b)*t,.013,(c+(h-c)*t)*2-.039,0x938677,M.STONE)
 }
 // Narrow plantings give way to the bare roots beneath the canopies.
 for(const x of (east?[-284.6,-282,-281.3,-278,-268.2,-265.3,-262.8,-261.3]:
  [-312.4,-311.6,-309.2,-307.7,-303.6,-300.8,-298.2,-297.1,-294.4,-293.8,-288.1])){
  const z=r()>.51?north+.226:south-.247
  tuft(f,x,.109,z,.384,r.b(.179,.427),0x909347,r)
 }
}

/** @param {Batch|null} b @param {Detail} l @param {Obstacles|null} g @param {Random} r */
export function northSide(b,l,g,r){
 const f=b?new Frame(b):new Frame(null)
 screen(f,l,g,r,-307.783,north,middle,north,1.831,cedar)
 screen(f,l,g,r,-307.783,1479.69,-307.783,1481.92,1.796,redwood,[.524,1.083])
 // The driveway is at the opposite side of this garden. Leave its
 // existing two fence runs in place, meeting the rear screen here.
 screen(f,l,g,r,middle,1463.847,middle,1481.921,1.721,0x78533d)
 g?.post(f,-318.876,1481.318,.21)
 if(!b)return
 const q=new Frame(b)
 lantern(q.sub(-318.876,1481.318),l,false,3.54)
 shoulders(q,false,l,r)
 if(!l)return
 q.flat(-313.762,.113,1481.236,5.153,1.426,0x71563f,M.SOIL)
 for(let i=0;i<8;i++){
  const x=-315.872+.646*i
  bush(q,x,.117,1481.288,r.b(.36,.52),r.b(.62,1.163),r()>.46?green:0x7b873c,r,l)
  if(l===2)tuft(q,x,.121,1481.836,.61,r.b(.38,.749),0x939247,r)
 }
}

/** @param {Batch|null} b @param {Detail} l @param {Obstacles|null} g @param {Random} r */
export function southSide(b,l,g,r){
 const f=b?new Frame(b):new Frame(null)
 // Clipped front hedge turns up the walk. The taller privacy screen
 // starts behind the front garden and continues to the parcel corner.
 screen(f,l,g,r,-315.797,south+.313,-308.216,south+.313,1.147,privet,null,.667)
 screen(f,l,g,r,-308.218,south,middle,south,1.626,redwood)
 screen(f,l,g,r,-308.218,south+.076,-308.218,1487.655,1.724,cedar,[.617,1.152])
 screen(f,l,g,r,middle,south+.074,middle,1503.275,1.667,0x7a5143)
 screen(f,l,g,r,-315.785,1485.618,-315.785,1492.288,.574,green,null,.571)
 screen(f,l,g,r,-315.785,1494.126,-315.785,1498.596,.674,green,null,.618)
 screen(f,l,g,r,-310.176,1502.908,-306.613,1502.908,1.316,privet,null,.718)
 g?.post(f,-318.811,1485.63,.045)
 if(!b)return
 const sign=new Frame(b,-318.811,1485.63,pi/2)
 sign.pole(0,0,.095,2.484,.037,0x9c9e93,M.METAL,.037,6)
 sign.box(0,2.334,0,.351,.513,.029,0xc4c4b8,M.METAL)
 if(l)for(const y of [2.152,2.516])sign.box(0,y,.023,.021,.021,.033,0x6d746c,M.METAL)
}

/** @param {Batch|null} b @param {Detail} l @param {Obstacles|null} g @param {Random} r */
export function mariposaSide(b,l,g,r){
 const f=b?new Frame(b):new Frame(null)
 // Leave room for both 126 mm end posts at the survey seam. They
 // meet at the cap without the plank faces overlapping along the path.
 screen(f,l,g,r,middle+.137,north,-264.495,north,1.714,0x866353)
 screen(f,l,g,r,-264.405,north-.283,-258.876,north-.283,1.151,privet,null,.677)
 screen(f,l,g,r,middle+.137,south,-269.225,south,1.584,0x705248)
 screen(f,l,g,r,-269.106,south+.255,-262.517,south+.255,1.158,green,null,.58)
 screen(f,l,g,r,-262.445,south,-257.62,south,.995,0xdcd5c3)
 if(!b)return
 const q=new Frame(b)
 shoulders(q,true,l,r)
 if(!l)return
 for(let i=0;i<6;i++)bush(q,-264.046+i*.704,.111,1481.41,.421,r.b(.649,1.055),green,r,l)
}
