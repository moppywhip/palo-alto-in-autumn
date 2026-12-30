// Stucco on Lincoln east of Waverley. The corner entry faces Waverley.
// The other three have a walled patio, an open external stair, and a
// recessed double arch across the foot of a narrow two-storey front.
import {M,pi,tint} from './palette.js'
import {vault,ironwork} from './mission.js'
import {dividedLight as light,doorLight,wood,fascia,gardenWalk} from './porchFrame.js'
import {sash} from './carpentry.js'
import {downspout,sconce,stairRun} from './woodwork.js'
import {tiles} from './millwork.js'
import {clipped} from './lincolnDetails.js'
import {bench} from './props.js'
import {bush,tuft,pots} from './garden.js'
import {ivy} from './emersonWest.js'
import {court405} from './lincoln405.js'
import {fanlight} from './fanlight.js'

const ivory=0xe5d7b5,coral=0xe3af93,porcelain=0xede9db,umber=0x684736,walnut=0x81573b
const iron=0x393731,bark=0x64513f,stone=0xbab09d,terra=0xb95f46,red=0xa15040
const moss=0x445d38,lawn=0x5f733d,leaf=0x3e5330,sage=0x70804a
const putty=0xbeb19f,cement=0x908e86
export const waverleyStucco={
 50987:{side:M.STUCCO,color:0xaba095,trim:porcelain,shingles:0x635553,casing:porcelain,
  base:.497,ceiling:2.998,inset:[.412,2.839,1.483],skirt:cement,sill:cement,deck:red,
  sideLights:{0:false,2:false,9:false},streetDrive:false,
  step:[1.635,2.361,2,.329],treads:red,stepMaterial:M.BRICK,curved:true,detail:corner},
 64590:court405,
 50714:{side:M.STUCCO,color:0xe5d8b8,trim:ivory,casing:bark,shingles:0xb36145,finish:M.TILE,
  base:1.037,ceiling:4.165,skirt:ivory,deck:red,step:[.941,1.663,5,.309],
  walk:0xad7758,walkMaterial:M.BRICKWALK,stepMaterial:M.BRICK,treads:0xab6048,
  streetDrive:[10.607,0,2.893],sideLights:{2:false,3:false},detail:stairHouse},
 50774:{side:M.STUCCO,color:coral,trim:porcelain,shingles:0x725342,finish:M.TILE,
  base:.778,ceiling:3.488,skirt:0xc18e78,deck:red,sill:coral,
  inset:[-4.661,-.637,1.396],step:[-2.212,3.021,4,.304],treads:red,stepMaterial:M.BRICK,
  rail:'iron',railColor:iron,walk:0xb4aa98,tree:[400.5,829.5,404.249,829.478],detail:peach}
}

// A wide three-part light with narrow casements to either side.
function library(f,l,x,y,w,h){
 const W=w*.26
 light(f,x,y,w,h,1,0,porcelain,l)
 for(let s of [-1,1]){
  wood(f,x+s*(w*.5-W),y,.128,.067,h,.079,porcelain)
  if(l)for(let i=-1;i<=1;i++)wood(f,x+s*(w-W)*.5,y+i*h*.242,.117,W,.023,.031,porcelain)
 }
}

function corner({f,rear},o,l,nav,r){
 // Bend to the north of the existing tree, then meet the walk on Waverley.
 clipped(f,l,nav,[[-4.833,.521,-4.889,12.204,1.505,1.243],
  [10.364,1.483,10.502,6.743,1.115,1.02],[10.517,6.734,12.874,11.083,1.105,.944]],leaf)
 if(nav){
  nav.rect(f,4.883,3.299,.688,.714)
  nav.rect(f,-.702,1.323,1.588,.488)
  return
 }
 const B=o.base
 gardenWalk(f,l,[[1.635,.604],[1.572,1.793],[-1.232,6.584],[-2.481,12.795],[-2.481,16.084]],1.241,red,false,M.BRICKWALK)
 doorLight(rear,1.635,B,0x985d34,porcelain,l,0)
 for(let s of [-1,1])light(rear,1.635+.795*s,1.628,.274,1.822,1,2,porcelain,l)
 const bay=f.sub(4.996,1.753)
 const wing=f.sub(9.397,.437)
 light(f,-1.317,1.869,1.417,1.591,1,3,porcelain,l)
 library(bay,l,0,1.992,2.923,1.798)
 library(wing,l,0,1.952,2.656,1.635)
 for(const [q,x,w,y] of [[f,-1.414,1.113,4.787],[f,1.472,.873,4.784],
  [bay,-.516,1.328,4.758],[wing,.361,2.396,4.741]]){
  light(q,x,y,w,1.433,w>2?2:1,2,porcelain,l)
 }
 const side=f.sub(-2.84,-5.856,pi/2)
 for(let [x,w] of [[-4.097,1.281],[-1.57,1.635],[2.061,1.851],[4.419,.829]]){
  light(side,x,1.913,w,1.554,w>1.4?2:1,2,porcelain,l)
  if(x>-3)light(side,x,4.733,w*.851,1.444,1,2,porcelain,l)
 }
 for(let [q,w] of [[bay,4.424],[wing,4.506],[side.sub(1.32,0),9.141],[f,5.682]]){
  q.box(0,3.632,.054,w,.102,.139,tint(o.color,.877),M.STUCCO)
  if(l)q.box(0,3.701,.051,w,.047,.157,tint(o.color,1.111),M.STUCCO)
 }
 if(!l)return
 f.flat(-.41,.142,1.369,2.214,.942,red,M.BRICKWALK)
 bench(f.sub(-.702,1.323,.11,.143),1.654,l,0x975e39,walnut)
 downspout(bay,2.029,.012,5.926,putty,l)
 sconce(rear,.625,2.069,.01,l)
 // Stone birdbath under the canopy, behind the brick walk.
 const q=f.sub(4.883,3.295)
 q.pole(0,0,.121,.142,.272,cement,M.STONE,.232,12)
 q.pole(0,0,.254,.661,.124,cement,M.STONE,.083,12)
 q.pole(0,0,.865,.124,.164,cement,M.STONE,.427,16)
 q.pole(0,0,.977,.067,.406,stone,M.STONE,.431,16)
 q.pole(0,0,1.041,.012,.364,0x729291,M.GLASS,.364,16)
 for(let i=0;i<6;i++){
  const x=2.988+i*1.639,z=x<7?2.394:1.573
  bush(f,x,.14,z,r.b(.741,1.022),r.b(1.121,1.908),r.pick([moss,leaf]),r,l,i%3?0:0xd6b272)
 }
 for(let i=0;i<9;i++)bush(side,-5+i*1.27,.14,1.083,.77,r.b(.91,1.553),moss,r,l,i%4?0:0xdf6168)
 pots(f,2.888,1.779,r,l,.853,0xf1dd99)
}

// The outside staircase runs in the crook of the east gable. The
// landing meets the high door in its side wall. Keep this separate
// from the lower brick front stoop.
function stairHouse({f},o,l,nav,r){
 const wing=f.sub(7.028,6.633,.0596)
 const flank=f.sub(5.38,0,pi/2+.058)
 const base=o.base,run=f.sub(4.479,1.472,.058)
 clipped(f,l,nav,[[-6.681,.19,-6.627,10.697,1.216,.961],[-6.63,10.707,-6.018,12.211,1.183,.968]])
 if(nav){
  nav.rect(run,0,1.535,1.384,5.985)
  nav.rect(f,2.828,1.954,1.438,2.199)
  return
 }
 const ironLip=0x49382d,clay=0x9d5439
 const entry=f.sub(.941,0,0,base)
 // Narrow oak stiles carry the glass up into the segmental head.
 entry.arch(0,0,.067,1.022,2.323,umber,M.PLANK,21)
 entry.arch(0,.041,.088,.892,2.207,0x9a5e31,M.PLANK,21)
 entry.arch(0,.638,.116,.739,1.457,0x9b9d93,M.WINDOW,21)
 if(l){
  for(let s of [-1,1]){
   wood(entry,s*.117,1.349,.133,.038,1.465,.046,walnut)
   wood(entry,s*.183,.341,.121,.282,.398,.039,walnut)
   wood(entry,s*.183,.341,.146,.253,.343,.028,0xab764a)
  }
  for(let j=0;j<4;j++)wood(entry,0,.634+j*.347,.139,.796,.051,.048,walnut)
  entry.ball(.386,1.073,.169,.055,0xbda165,M.METAL)
 }
 sconce(f,.082,2.433,.036,l)
 tiles(f,.941,3.521,0,2.061,.772,.302,clay,l)
 for(let u of [-1,1]){
  f.box(.941+.709*u,3.441,.349,.114,.137,.732,umber,M.PLANK)
  f.box(.941+.971*u,.636,.739,.276,1.223,1.438,red,M.BRICK)
  f.box(.941+.971*u,1.232,.736,.356,.073,1.489,0xb27156,M.BRICKWALK)
 }
 for(let x of [-4.082,-1.412]){
  sash(f,x,1.939,.022,1.557,1.846,1,bark,l,0,0x989982)
  f.front(x,2.748,.13,1.604,.274,0xb6b398,M.BLINDS)
  if(l)for(let j=0;j<7;j++)f.box(x,2.647+j*.041,.141,1.611,.018,.078,putty,M.PLANK)
 }
 // Casement dormers over the parapet. Backs die into the sloping tiles.
 for(const [x,w] of [[-.985,1.693],[2.627,1.589]]){
  const q=f.sub(x,-.363)
  q.box(0,5.702,-.771,w,.983,1.582,ivory,M.STUCCO)
  sash(q,0,5.882,.041,w-.222,.467,2,bark,l,1,0x899490)
  tiles(q,0,6.254,-1.916,w+.201,2.073,.152,clay,l)
 }
 const step=3.038,treads=16,depth=.269,D=depth*treads
 const stair=0x925338
 run.box(0,step/2,-.704,1.333,step,1.541,ivory,M.STUCCO)
 run.box(0,step,-.702,1.425,.112,1.546,stair,M.BRICKWALK)
 stairRun(run,1.125,step,treads,depth,stair,0xb7a388,l,true,false)
 for(let s of [-1,1]){
  run.beam([s*.588,step-.119,-.053],[s*.588,.151,D],.337,.133,0x82553e,M.PLANK)
  if(!l)continue
  run.pipe([s*.608,step+.879,-1.322],[s*.608,step+.879,.16],.025,ironLip,M.IRON)
  for(let j=1;j<treads;j++){
   const u=j/treads
   run.box(.608*s,step+.386-(step-.137)*u,D*u,.021,.995,.021,ironLip,M.IRON)
  }
 }
 ironwork(run.sub(-.635,-.667,pi/2,step+.047),1.474,.868,l,iron)
 doorLight(flank,.777,step,0x64432d,umber,l,2)
 light(flank,5.331,2.271,1.681,1.797,2,1,bark,l)
 light(wing,0,2.59,2.291,1.814,3,2,bark,l)
 tiles(wing,0,3.681,0,2.895,.431,.226,o.shingles,l)
 for(let s of [-1,1])wing.box(s*1.013,3.596,.191,.129,.166,.497,bark,M.PLANK)
 if(!l)return
 downspout(f,2.996,.02,5.148,0x746953,l)
 pots(f,1.942,.478,r,l,.561,0xea6c6c,1.272)
 f.flat(0,.134,2.178,8.124,1.024,0xa76547,M.BRICKWALK)
 f.flat(4.183,.138,6.23,1.317,4.046,stone,M.CONCRETE)
 f.flat(6.663,.136,7.819,5.711,1.283,stone,M.CONCRETE)
 ivy(f,-2.836,.636,5.021,l,r)
 for(let s of [-1,1])for(let i=0;i<5;i++){
  const z=.471+i*.665
  bush(f,.922+1.934*s,.152,z,.594,r.b(.713,1.528),s>0?leaf:moss,r,l,s>0?0xd13c24:0xdb8f5d)
 }
 for(let j=0;j<8;j++){
  const x=-4.732+j*.534,z=4.045+r.b(-.55,.491)
  bush(f,x,.153,z,.493,.576,lawn,r,l,0x7973c0)
  tuft(f,x,.153,z,.691,r.b(.312,.631),moss,r)
 }
 for(let j=0;j<6;j++)tuft(wing,-1.253+j*.46,.16,.428,.842,r.b(.814,1.512),sage,r)
}

function peach({f,rear},o,l,nav,r){
 clipped(f,l,nav,[[5.514,-1.367,5.623,6.245,1.153,1.021],[5.625,6.246,3.776,6.585,.813,.924]],moss)
 if(nav)return
 const B=o.base
 doorLight(rear,-2.212,B,walnut,umber,l,3)
 fanlight(rear,l,-3.898,.018,.988,3.082,.944,porcelain)
 const h=2.339
 // Open on both sides of the central pier. Cap and base are slightly
 // wider than the shaft, which stops on the brick sill.
 for(let [x,w] of [[-4.478,.362],[-3.089,.205],[-.765,.287]]){
  f.box(x,(h+B)*.5,-.118,w,h-B,.444,coral,M.STUCCO)
  f.box(x,h-.051,-.117,w+.046,.108,.5,tint(coral,1.104),M.STUCCO)
  f.box(x,B+.112,-.123,w+.039,.278,.481,tint(coral,.931),M.STUCCO)
 }
 for(let [x,w] of [[-3.746,1.117],[-1.947,2.102]])vault(f,x,h,.104,w,1.161,.447,coral,l===2?26:10,.676)
 for(let x of [.375,2.039,3.716])fanlight(f,l,x,.014,1.023,3.843,1.188,porcelain,0x91a6a2)
 const balcony=f.sub(2.068,0)
 light(balcony,0,5.112,3.399,1.548,3,1,porcelain,l)
 light(f,-2.635,5.104,2.556,1.382,3,1,porcelain,l)
 const shelf=4.147
 balcony.box(0,shelf-.083,.263,3.977,.173,.556,0xd09878,M.STONE)
 ironwork(balcony.sub(0,.552,0,shelf),3.831,.957,l,iron)
 for(let s of [-1,1])ironwork(balcony.sub(s*1.915,.273,s*pi/2,shelf),.538,.957,l,iron)
 fascia(f,0,9.645,6.164,porcelain,l)
 tiles(f,-2.578,6.034,0,3.809,.621,.202,o.shingles,l)
 if(!l)return
 for(let i=0;i<6;i++)wood(f,-4.227+i*.656,5.986,.285,.095,.147,.693,0x86442f)
 for(let s of [-1,1]){
  const x=-2.201+s*1.79
  f.box(x,.486,.772,.354,.834,1.327,red,M.BRICK)
  f.box(x,.929,.771,.414,.077,1.388,tint(red,1.211),M.BRICKWALK)
 }
 sconce(rear,-1.311,2.272,.043,l)
 pots(f,-4.336,.496,r,l,.882,0xed9361)
 ivy(f,2.284,.518,4.291,l,r)
 ivy(f,1.81,3.729,4.167,l,r)
 for(let j=0;j<8;j++)bush(f,1.154+j*.535,.152,r.b(4.673,5.357),.496,r.b(.377,.737),lawn,r,l,0xd9c075)
}
