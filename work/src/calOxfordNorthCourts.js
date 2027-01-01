// Two offset apartment rows, their narrow common passage, and the
// lower return at the back. Align each porch with its own west wall.
import {M,pi,tint,rng} from './palette.js'
import {outline} from './calAshPlan.js'
import {facet} from './willowApproachCraft.js'
import {downpipe} from './calAshMasonry.js'
import {pots} from './garden.js'
import {skin,hip,sash,stovepipe,cottageDoor,postLight,chalk,ashlar,bronze} from './calOxfordNorthJoinery.js'

const cream=0xe8dfcf,paint=0xe0dac5,clay=0x997461,blue=0x637678,green=0x607565
const first=[-111.071,-330.437,-111.071,-327.596,-100.779,-327.596,-100.779,-328.741,
 -96.787,-328.741,-96.787,-327.673,-92.066,-327.673,-92.066,-328.701,-90.517,-328.701,
 -90.517,-331.304,-92.16,-331.304,-92.16,-333.804,-110.296,-333.804,-110.296,-330.437]
const second=[-108.662,-339.184,-108.662,-336.466,-88.994,-336.466,-88.994,-334.642,
 -86.704,-334.642,-86.704,-332.331,-79.454,-332.331,-79.454,-342.048,
 -108.083,-342.048,-108.083,-339.184]
function shallow(q,l,w,d,h,c){
 q.box(0,h-.163,0,w,.273,d,0xe7ddcc,M.PLANK,47)
 q.flat(0,h,0,w+.058,d+.056,c,M.ROOF)
 if(l)for(let s of [-1,1]){
  q.box(w*.5*s,h-.024,0,.071,.067,d+.036,ashlar,M.METAL,31)
  q.box(.002,h-.021,s*d*.5,w+.041,.068,.064,ashlar,M.METAL,31)
 }
}
function slopes(f,l,near){
 if(near){
  skin(f,l,first,2.557,cream,M.STUCCO)
  const hipRoof=f.sub(-101.631,-330.648,pi/2)
  hip(hipRoof,l,7.492,19.094,2.481,3.722,0x7b594e,0xdfd5bf,6.314)
  shallow(f.sub(-110.739,-329.081),l,1.967,3.213,2.801,clay)
  shallow(f.sub(-91.295,-330.061),l,2.458,3.329,2.745,clay)
  stovepipe(f,l,-108.841,-330.258,3.248,.798,0xe5dac8)
  for(let [x,z]of [[-105.124,-332.35],[-101.747,-331.6],[-96.499,-332.121],[-94.12,-331.276]])
   stovepipe(f,l,x,z,2.99,.746,0x997e6a,true)
 }else{
  skin(f,l,second,2.567,paint,M.STUCCO)
  hip(f.sub(-94.009,-339.261,pi/2),l,6.662,29.424,2.494,3.597,0x775c52,0xcdc3af,11.664)
  hip(f.sub(-83.272,-337.061),l,8.01,10.426,2.479,3.268,0x776358,0xdacdbb,2.844)
  shallow(f.sub(-108.132,-337.836),l,2.193,3.422,2.746,clay)
  shallow(f.sub(-88.309,-335.676),l,2.461,2.758,2.761,0x8a735e)
  const a=f.sub(-79.462,-335.416)
  facet(a,[0,3.072,1.273,3.072,1.273,-3.371,0,-3.371],x=>2.665-x*.426,
   0x857168,M.TIN,.079,ashlar)
  for(let z of [-3.307,3.073]){
   a.beam([-.008,2.626,z],[1.288,2.074,z],.142,.092,ashlar,M.PLANK)
   a.box(1.149,1.073,z,.097,2.149,.088,bronze,M.METAL,15)
  }
  a.box(1.272,2.049,-.148,.109,.156,6.471,ashlar,M.PLANK,15)
  stovepipe(f,l,-100.541,-338.839,3.364,.671,0xb6a899,true)
  stovepipe(f,l,-85.834,-340.068,3.171,.763,0xb4a588,true)
  stovepipe(f,l,-83.581,-337.343,3.114,.688,0xa99e8c)
 }
}
// One shallow stoop per front door. Keep the opposing landings
// offset so the narrow common walk stays open from end to end.
function entry(q,l,g,x,c,side=1,box=false){
 const f=q.sub(x,0),w=1.192,d=.418,h=.292
 if(g){g.rect(f,0,d*.5,w,d,.023);return}
 f.box(0,h/2,d/2,w,h,d,0xb4a794,M.CONCRETE,29)
 cottageDoor(f,l,0,h,c,.873,chalk,.142)
 postLight(f,l,side*.687,2.037)
 if(!l)return
 const y=1.427
 if(box){
  f.box(side*.748,y,.09,.34,.238,.173,tint(c,.76),M.METAL,29)
  f.box(side*.748,y+.117,.107,.382,.047,.194,c,M.METAL,29)
  f.front(side*.748,y+.021,.18,.231,.05,ashlar,M.PLANK)
 }
 const mat=f.sub(.001,.277)
 mat.flat(0,h+.005,0,.811,.217,0x7f5b3d,M.FABRIC)
 if(l===2)for(let i of [-1,1])mat.flat(0,h+.007,.073*i,.768,.016,0x9f815d,M.FABRIC)
}
function doors(f,l,g,near){
 if(near){
  entry(f.sub(-111.071,-329.757,pi/2),l,g,0,green,1,true)
  entry(f.sub(0,-327.596),l,g,-104.117,0x644a3b,-1,true)
  entry(f.sub(0,-333.804,pi),l,g,107.737,0x6d6156,-1,true)
  entry(f.sub(0,-333.804,pi),l,g,96.433,green,-1)
  entry(f.sub(-90.517,-330.407,-pi/2),l,g,0,blue,1,true)
 }else{
  entry(f.sub(-108.662,-338.504,pi/2),l,g,0,0x77543b)
  entry(f.sub(0,-336.466),l,g,-103.731,blue,-1,true)
  entry(f.sub(0,-336.466),l,g,-99.544,0x675d4a)
  entry(f.sub(0,-336.466),l,g,-91.353,green,-1,true)
  entry(f.sub(0,-332.331),l,g,-85.625,0x634636,1,true)
 }
}
function frames(f,l,near){
 const west=near?f.sub(-111.071,0,pi/2):f.sub(-108.662,0,pi/2)
 sash(west,l,near?-328.271:-337.17,1.435,.916,1.312,1,near?.672:.471)
 if(near){
  const p=f.sub(0,-327.596),b=f.sub(0,-333.804,pi)
  for(let [x,d]of [[-109.377,.458],[-106.234,.851],[-102.361,.327]])sash(p,l,x,1.427,1.681,1.231,2,d)
  sash(f.sub(0,-327.673),l,-94.287,1.569,1.649,1.074,2,.687)
  sash(f.sub(0,-328.741),l,-98.632,1.864,1.203,.597,2,.371)
  for(let [x,d]of [[109.138,.633],[105.356,.443],[102.68,.684],[98.671,.773],[93.937,.496]])
   sash(b,l,x,1.398,x>109?1.302:1.731,1.271,2,d)
  sash(f.sub(-110.296,0,pi/2),l,-332.064,1.456,1.984,1.299,2,.372)
  sash(f.sub(-92.16,0,-pi/2),l,332.473,1.754,1.161,.786,2,.888)
  downpipe(p,l,-100.927,2.479,.071,0xafa78f)
  downpipe(b,l,109.968,2.478,.066,0xaca28e)
 }else{
  const p=f.sub(0,-336.466)
  for(let [x,d]of [[-106.674,.278],[-101.541,.517],[-96.873,.465],[-94.592,.802],[-90.089,.394]])
   sash(p,l,x,1.451,x> -91?1.056:1.714,1.263,x> -91?1:2,d)
  const q=f.sub(0,-332.331)
  for(let [x,d]of [[-83.167,.712],[-80.878,.386]])sash(q,l,x,1.416,1.714,1.342,2,d)
  sash(f.sub(0,-334.642),l,-87.837,1.622,1.548,.984,2,.494)
  sash(f.sub(-108.083,0,pi/2),l,-340.671,1.557,1.779,1.097,2,.435)
  const r=f.sub(-79.454,0,-pi/2)
  for(let x of [333.851,337.086,340.311])sash(r,l,x,1.746,1.694,.597,2,.739)
  if(l)for(let x of [81.25,85.386,88.572,92.011,95.102,98.022,100.604,104.027,106.657])
   sash(f.sub(0,-342.048,pi),l,x,1.592,1.452,1.043,2,(x%2)*.246+.43)
  downpipe(q,l,-79.557,2.487,.087,0xc9b79e)
  downpipe(p,l,-108.459,2.551,.082,0xb6ac99)
 }
}
export function apartmentCourt(f,l,g,near){
 doors(f,l,g,near)
 if(g){
  outline(g,f,near?first:second)
  if(!near)for(let z of [-338.723,-332.343])g.rect(f,-78.313,z,.107,.098,.036)
  return
 }
 slopes(f,l,near)
 frames(f,l,near)
 if(l===2){
  const r=rng(near?13019:22544)
  for(let [x,z,c]of near?[
   [-111.489,-328.956,0xe7745a],[-104.968,-327.321,0xd8ad35],[-106.938,-334.082,0xe098a7]
  ]:[[-104.562,-336.205,0xdc9c35],[-92.282,-336.241,0xeee5cd],[-86.401,-332.109,0xc36962]])
   pots(f,x,z,r,l,.692,c,.149)
 }
}
