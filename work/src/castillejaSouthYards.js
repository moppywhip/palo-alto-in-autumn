// @ts-check
// Three 60-foot frontages on the east side of Castilleja. The lot
// origin is the shared street corner of 1535 and 1545. Positive x goes
// south. Negative z goes into the properties, to the rear line at -30.48.
/** @import {Batch} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Random} from './palette.js' */
/** @typedef {[number,number,number,number,number,number,([number,number]|null)?,number?]} Run */
import {Frame} from './mesh.js'
import {M,pi} from './palette.js'
import {screen} from './southgateScreens.js'
import {bush,tuft,gardenTree} from './garden.js'
import {strapLeaves} from './straps.js'

const cedar=0x846042,boxwood=0x415831,laurel=0x506638
/** @template {Batch|null} B @param {B} b */
const lots=b=>new Frame(b,-316.06,1521.62,pi/2)

/** @type {Record<number,Run[]>} */
const runs={
 1535:[
  // Left end returns to the existing partition beside the taller villa.
  [-18.37,-9.368,-16.82,-9.368,1.781,cedar,[.136,1.123]],
  [-4.49,-9.109,-4.49,-7.981,1.765,cedar],
  [-4.49,-7.981,-.001,-7.981,1.78,0x9f5f36,[.453,3.51]],
  [0,-7.981,0,-23.51,1.761,cedar],
  [-18.29,-30.437,-7.25,-30.437,1.688,laurel,null,.517]
 ],
 1545:[
  // The front hedge turns in along the adjoining gated lane. Its south
  // end is the only opening from this sidewalk into the porch garden.
  [.39,-6.981,.39,-.81,1.124,boxwood,null,.775],
  [.39,-.76,9.448,-.76,1.182,boxwood,null,.848],
  [.01,-7.981,.741,-7.981,1.793,cedar],
  [16.051,-8.101,18.217,-8.101,1.861,cedar,[.394,1.18]],
  [18.29,-8.101,18.29,-30.417,1.811,cedar],
  [0,-30.421,18.29,-30.421,1.715,laurel,null,.536],
  [17.671,-.701,17.671,-8.047,.477,laurel,null,.513]
 ],
 1555:[
  [18.291,-8.084,19.516,-8.084,1.666,cedar,[.049,1.115]],
  // Recess the timber gate behind the white walled court. Pick up
  // the long existing hedge running back to Mariposa on the south.
  [32.878,-10.004,36.581,-10.004,1.838,0x9d7148,[.138,3.428]],
  [32.591,-5.962,32.591,-9.996,1.016,boxwood,null,.576],
  [36.298,-.817,36.298,-6.877,.712,laurel,null,.534]
 ]
}

/** @param {number} home @param {Batch|null} b @param {Detail} l
 * @param {Obstacles|null} g @param {Random} r */
export function boundaries(home,b,l,g,r){
 const f=b?lots(b):lots(null)
 for(const run of runs[home])screen(f,l,g,r,...run)
 if(home===1545)g?.post(f,6.083,-3.167,.107)
 if(home===1555){
  // Low plaster wall at the opposite edge of the drive, with grasses
  // outside it. Stop before the next house's front path.
  g?.rect(f,38.179,-1.127,3.19,.227,.048)
 }
 if(!b)return
 const q=lots(b)
 if(home===1555){
  q.box(38.179,.562,-1.127,3.19,.899,.227,0xdfd6bd,M.STUCCO)
  q.box(38.179,1.022,-1.127,3.243,.089,.272,0xebe3d2,M.STUCCO)
  if(!l)return
  q.flat(38.232,.122,-.592,3.286,.793,0x745139,M.SOIL)
  for(let i=0;i<8;i++)tuft(q,36.782+i*.401,.127,-.646,.837,r.b(.554,.789),0x90954d,r)
  return
 }
 if(!l)return
 if(home===1535){
  // Open lawn. Narrow beds along the stair and the short wing.
  q.flat(-4.742,.121,-4.609,.683,8.997,0x765644,M.SOIL)
  for(let i=0;i<16;i++){
   const z=-.586-i*.538
   bush(q,-4.764,.123,z,.336,r.b(.482,.851),i%3?boxwood:laurel,r,l)
   if(l===2&&i%2)strapLeaves(q,-4.512,.124,z,.398,.577,0x737840,r)
  }
  for(let i=0;i<8;i++)bush(q,-15.329+i*.637,.12,-5.786,.539,r.b(.499,.897),laurel,r,l)
 }else{
  gardenTree(q,6.083,-3.167,5.854,2.193,0xba7137,1545,l,0,true)
  for(let i=0;i<6;i++)bush(q,1.127+i*.703,.116,-6.957,.584,r.b(.812,1.127),laurel,r,l)
  q.flat(9.105,.122,-5.82,.759,1.804,0x75553d,M.SOIL)
  for(let j=0;j<4;j++)bush(q,9.079,.123,-5.208-.396*j,.396,r.b(.411,.649),laurel,r,l)
  // Short trellis above the return by the chimney.
  const top=q.sub(.356,-7.981)
  top.box(0,2.114,0,.872,.073,.128,cedar,M.PLANK)
  for(const dir of [-1,1]){
   top.box(.395*dir,1.999,0,.068,.314,.124,cedar,M.PLANK)
   for(let k=0;k<4;k++)
    top.beam([-.372+.18*k,2.022-.087*dir,.02],[-.195+.18*k,2.022+.087*dir,.02],.031,.032,cedar,M.PLANK)
  }
  for(let i=0;i<8;i++)tuft(q,17.239,.118,-1.452-.882*i,.444,.511,0x77713c,r)
  // Brick end pier beside the broad drive. It sits in the hedge.
  q.box(17.684,.674,-.797,.403,1.112,.403,0x9e6748,M.BRICK)
  q.box(17.684,1.25,-.797,.462,.09,.462,0xb87b59,M.BRICK)
 }
}
