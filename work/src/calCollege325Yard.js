// @ts-check
// The grey hatchback sits on the left half of the driveway. A
// narrow path branches behind the hedge, along the new street tree.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng,tint} from './palette.js'
import {apron,ash,wall} from './calAshPlan.js'
import {motorCourt} from './calCambridgePublic.js'
import {paint} from './motors.js'
import {bush,tuft,gardenTree} from './garden.js'
import {hedge} from './calYaleLots.js'
import {square} from './willowApproachCraft.js'

export const yard325=apron(),drive=.16
const f=ash(null)
const grey=0x9d907c,cork=0x976a50
export const parked325=motorCourt([],drive,[[150.399,-177.041,pi/2+.054,1,paint[10],drive+.002]])
yard325.put(f,[146.119,-182.773,150.887,-182.774,151.091,-179.397,151.876,-178.317,
 151.966,-173.176,146.454,-173.167,146.249,-172.751,144.247,-172.721,144.241,-175.568,
 145.454,-176.441,146.379,-178.766],drive,0xae9582,M.AGGREGATE)
yard325.put(f,[144.378,-173.06,146.431,-173.078,146.381,-174.184,144.389,-174.167],.302,grey,M.CONCRETE)
yard325.put(f,[144.811,-178.854,146.08,-178.582,145.998,-180.054,141.893,-180.233,
 140.468,-179.788,139.639,-178.462,139.147,-177.447,139.11,-175.329,140.018,-173.344,
 141.876,-172.714,144.334,-173.054,144.264,-175.692],.146,0xba905f,M.GRAVEL)
yard325.put(f,[137.877,-181.178,146.348,-181.185,146.282,-179.664,140.363,-179.498,140.138,-173.018,
 137.992,-170.951],.151,0xb29d7f,M.SOIL)
yard325.put(f,[152.008,-181.377,152.932,-181.366,152.784,-156.869,151.25,-156.516,
 151.436,-157.961,152.166,-159.824],.149,0x987753,M.SOIL)
yard325.put(f,square(143.961,-160.801,1.493,5.939),.156,0xb19f8c,M.CONCRETE)
yard325.put(f,square(148.342,-156.811,7.445,2.051),.155,0x9d7056,M.BRICKWALK)
/** @param {Placement} f @param {Obstacles|null} g @param {Detail} l */
function boxwood(f,g,l){
 // Clipped block along the join between driveway concrete and gravel.
 hedge(f,g,l,144.219,-178.378,145.662,-178.332,1.24,1.057,.147)
 if(!g&&f.b){
  const q=ash(f.b).sub(144.95,-178.353,.031)
  q.box(0,.641,0,1.856,.784,.853,0x44582a,M.MOSS,31)
  const r=rng(18263)
  if(l)for(const z of [-.345,.351])for(let i=0;i<6;i++){
   bush(q,(i-2.5)*.359,.57,z,.347,r.b(.517,.651),r.pick([0x476327,0x657335,0x4a682d,0x3a5626]),r,l)
  }
 }
 hedge(f,g,l,141.154,-174.094,143.709,-174.197,.951,1.142,.138)
 hedge(f,g,l,138.864,-172.456,138.839,-169.364,1.489,1.295,.123)
 hedge(f,g,l,152.239,-179.353,152.369,-174.876,.737,1.617,.164)
}
/** @param {Placement} f @param {Obstacles} g */
export function yardBounds(f,g){
 boxwood(f,g,0)
 wall(g,f,152.63,-179.211,152.617,-157.076,.061)
 wall(g,f,138.168,-170.285,138.164,-144.389,.069)
 wall(g,f,138.172,-144.39,153.274,-144.309,.052)
 g.post(f,141.117,-174.513,.158)
 g.post(f,141.701,-155.047,.151)
 g.post(f,151.728,-151.732,.142)
 parked325.occupy(g)
}
/** @param {Frame} f @param {Detail} l */
export function garden325(f,l){
 boxwood(f,null,l)
 const r=rng(32558)
 for(const [x,z,d,h,c]of [[152.622,-168.174,22.098,1.684,0x7d6352],[138.166,-157.291,25.883,1.758,cork]]){
  const p=f.sub(x,z,pi*.5)
  p.box(0,.131+h/2,0,d,h,.069,c,M.VERTICAL_SIDING,31)
  p.box(0,h+.123,0,d+.101,.059,.133,tint(c,1.194),M.PLANK,31)
  if(!l)continue
  const n=Math.ceil(d/2.163)
  for(let i=0;i<=n;i++)p.box((i/n-.5)*d,.187+h/2,0,.125,h+.073,.122,tint(c,.731),M.PLANK,31)
  for(const s of [-1,1])p.box(0,h-.185,.046*s,d-.127,.092,.059,tint(c,1.163),M.PLANK)
 }
 f.box(145.708,1.03,-144.36,15.069,1.706,.11,cork,M.VERTICAL_SIDING,31)
 f.box(145.709,1.917,-144.36,15.109,.071,.178,tint(cork,1.183),M.PLANK,31)
 if(!l)return
 gardenTree(f,141.117,-174.513,3.447,1.299,0x73462c,32547,l,0,true)
 gardenTree(f,141.701,-155.047,4.358,1.73,0x5d783d,32556,l)
 gardenTree(f,151.728,-151.732,4.114,1.771,0x8b723a,32564,l)
 for(const x of [139.118,139.738,140.591,141.531,143.484]){
  bush(f,x,.156,r.b(-175.29,-173.711),r.b(.339,.727),r.b(.56,1.24),r.pick([0x437032,0x648435,0x405427]),r,l)
 }
 for(const z of [-178.648,-176.726,-174.632])bush(f,152.47,.157,z,.518,r.b(1.056,1.816),0x5e672d,r,l,0xdba765)
 // Drought-tolerant yard and irrigation pipe in the decomposed granite.
 for(let i=0;i<37;i++){
  const x=r.b(139.164,145.646),z=r.b(-181.089,-175.556)
  if(x>144&&z> -179.214)continue
  tuft(f,x,.147,z,r.b(.093,.33),r.b(.091,.279),r.pick([0x746439,0x796f40,0x74854b]),r)
 }
 f.pole(144.033,-175.027,.149,.275,.044,0x655642,M.METAL)
 f.pole(144.033,-175.027,.415,.061,.069,0x4e663c,M.PLANK)
 for(let i=0;i<4;i++)f.flat(148.703,drive+.006,-174.327-2.072*i,i===0?6.116:4.505,.016,grey,M.MATTE)
 for(let i=-1;i<=1;i++)f.flat(148.633+1.431*i,drive+.005,-178.63,.019,8.061,grey,M.MATTE)
}
