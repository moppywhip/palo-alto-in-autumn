// East side of the Bryant and North California intersection. The two
// driveways cross different blocks of sidewalk. The house at 310 has
// a brick path that bends twice around the old redwood.
import {Frame,inside} from './mesh.js'
import {M,pi,rng,tint,hypot} from './palette.js'
import {bush,tuft} from './garden.js'
import {clearBed} from './emersonWalkGates.js'
import {californiaHouse} from './bryantCalifornia310.js'
import {utility} from './bryantCaliforniaPole.js'
import {house2257} from './bryantCaliforniaGarden.js'

const brick=0xa26248,grout=0x75503e,soil=0x725237
const cream=0xc5b7a4,green=0x476033,dark=0x38502a
const walk=.156,drive=.145
const apron=[204.532,2449.859,204.631,2457.74,204.569,2461.783,
 210.011,2461.783,209.971,2457.542,209.91,2449.409]
const steps=[[2457.74,2458.126,.244],[2458.126,2458.52,.332],[2458.52,2460.079,.421]]
const track=[
 [187.63,2451.151],[187.53,2452.332],[187.533,2453.165],
 [187.75,2453.913],[188.083,2454.594],[188.678,2455.17],[189.542,2455.542],
 [190.613,2455.808],[191.525,2456.018],[192.394,2456.387],[193.147,2456.976],
 [193.386,2457.36],[193.386,2457.788]
]

// Each pair supplies the miter between consecutive paving sections.
const edges=track.map(([x,z],j)=>{
 const [a,b]=track[Math.max(j-1,0)],[A,B]=track[Math.min(j+1,track.length-1)]
 const r=.77/hypot(A-a,B-b),dx=(B-b)*r,dz=(a-A)*r
 return [[x-dx,z-dz],[x+dx,z+dz]]
})
const path=[...edges.map(a=>a[0]),...edges.map(a=>a[1]).reverse()].flat()
const bed=[189.945,2454.518,191.221,2454.761,193.316,2455.291,195.075,2455.594,
 202.873,2455.594,202.873,2459.417,194.609,2459.417,194.581,2457.13,
 194.076,2456.164,192.792,2455.526]
const lawn=[191.014,2450.911,203.711,2449.917,203.711,2457.182,193.216,2455.758,
 190.971,2454.392,190.437,2453.076]
const young=[[176.75,2455.63],[176.74,2463.22]]

function grade(x,z){
 if(x>=192.383&&x<=194.389)for(let [a,b,h] of steps)if(z>=a&&z<=b)return h
 if(inside(x,z,path))return walk
 if(inside(x,z,apron))return drive
 return null
}

function brickWalk(f,l){
 const b=f.b
 b.poly([lawn],.116,0x768841,M.GRASS)
 b.poly([bed],.128,soil,M.SOIL)
 b.poly([apron],drive,0xb9aea0,M.AGGREGATE)
 if(l){
  for(let z of [2452.183,2454.613,2456.964,2459.397])
   f.flat(207.283,drive+.002,z,5.309,.014,0x726754,M.CONCRETE)
  for(let x of [206.433,208.237])f.flat(x,drive+.001,2455.803,.016,11.455,0x776e65,M.CONCRETE)
 }
 b.poly([path],walk,0xb47859,M.BRICKWALK,1,2.12)
 for(let i=1;i<edges.length;i++)for(let j of [0,1]){
  const [x,z]=edges[i-1][j],[X,Z]=edges[i][j]
  f.beam([x,walk-.019,z],[X,walk-.019,Z],.054,.109,brick,M.BRICK)
 }
 for(let [a,d,y] of steps){
  f.box(193.386,(.112+y)/2,(a+d)/2,2.006,y-.112,d-a,brick,M.BRICK,15)
  f.flat(193.386,y,(a+d)/2,2.009,d-a,0xaf7053,M.BRICKWALK)
  if(l)f.box(193.386,y-.027,a,2.041,.054,.099,brick,M.BRICK)
 }
 // Brick edging under the porch window and at the driveway.
 for(let [x,z,X,Z] of [[194.674,2457.083,194.674,2459.442],
    [194.674,2457.083,195.301,2455.675],[195.301,2455.675,202.871,2455.675],
    [202.871,2455.675,202.871,2459.433],[204.281,2449.981,204.412,2461.647]]){
  f.beam([x,.209,z],[X,.209,Z],.188,.146,brick,M.BRICK)
  if(l)f.beam([x,.304,z],[X,.304,Z],.038,.167,grout,M.BRICK)
 }
}

function supports(f,l,g){
 // Two young roadside trees in the survey. Leave their trunks to
 // the shared tree renderer. Only the stakes and bands live here.
 for(let [x,z] of young)for(let s of [-1,1]){
  const Z=z+s*.294
  if(g){g.post(f,x,Z,.036);continue}
  if(!l)continue
  f.pipe([x,.119,Z],[x+s*.022,1.728,z+s*.221],.033,0x916d49,M.PLANK,.029,7)
  for(let h of [1.024,1.591])f.beam([x,h,Z-s*.037],[x+s*.022,h-.017,z],.04,.032,dark,M.FABRIC)
 }
}

function privet(f,l,g){
 const runs=[[179.704,2457.517,179.704,2470.422,2.675,.684],
  [179.779,2470.426,193.516,2470.498,2.456,.639],
  [193.542,2470.498,210.924,2470.529,2.662,.714],
  [180.012,2452.453,179.924,2456.353,.946,.791],
  [180.178,2452.33,183.645,2451.966,.842,.672],
  [210.966,2450.122,210.996,2461.621,1.588,.723]]
 const R=rng(310)
 for(let [x,z,X,Z,h,w]of runs){
  if(g){g.wall(x,z,X,Z,w*.787);continue}
  const d=hypot(X-x,Z-z),n=Math.ceil(d/(w*1.194)),t=1/n
  const c=h<1?0x566b3c:0x41592b
  f.beam([x,h*.499+.101,z],[X,h*.499+.101,Z],h*.916,w*1.171,tint(c,.872),M.MOSS)
  for(let i=0;i<n;i++){
   const a=(i+.5)*t,u=x+(X-x)*a,v=z+(Z-z)*a
   bush(f,u,.124,v,w*R.b(.88,1.164),h*R.b(.977,1.043),tint(c,R.b(.941,1.103)),R,l)
  }
 }
}

function garden(f,l){
 const R=rng(2413)
 for(let [x,z,w,h] of [[182.453,2454.291,1.202,1.217],[184.336,2455.419,1.038,.915],
   [186.115,2451.858,.679,.888],[187.543,2456.583,.953,1.082],
   [190.413,2457.98,1.139,.912],[191.54,2457.62,.838,.982],[194.959,2454.614,.931,.936],
   [198.886,2456.685,.736,1.611],[201.482,2456.427,.649,1.306],[203.625,2453.453,.742,1.01],
   [203.504,2450.797,.816,1.23],[203.186,2458.46,.819,2.364],[200.915,2457.84,.767,1.912]]){
  bush(f,x,.116,z,w,h,R.pick([green,dark,0x435b37,0x4f6c31]),R,l)
 }
 for(let i=0;i<9;i++)bush(f,195.567+i*.826,.137,2457.637+R.b(-.529,.527),R.b(.523,.771),R.b(.514,1.038),
  R.pick([0x466038,0x496e38,0x576036]),R,l,R.pick([0,0xb55746,0xbd6c35]))
 if(!l)return
 for(let i=0;i<14;i++)tuft(f,186.446+R.b(-.224,.058),.11,2451.955+i*.298,
  R.b(.484,.788),R.b(.344,.683),R.pick([0x728248,0x939761,green]),R)
 for(let i=0;i<9;i++)tuft(f,195.327+i*.872,.118,2455.948,R.b(.757,1.147),R.b(.447,.783),
  R.pick([0x79934b,0x757f47,0x487343]),R)
}

const house310={
 id:48105,extent:[186.47,2449.397,210.028,2461.792],grade,
 prepare(data){clearBed(data,178.843,2449.267,211.728,2471.207)},
 draw(b,row,l){
  const f=new Frame(b)
  brickWalk(f,l)
  californiaHouse(f,row,l)
  utility(f,l)
  supports(f,l)
  privet(f,l)
  garden(f,l)
 },
 walls(g,row){
  const f=new Frame(null)
  g.poly(row[4])
  g.drives.push({id:48105,f:f.sub(207.24,2446.943,pi),drive:[0,0,5.423],ds:0})
  utility(f,0,g)
  supports(f,0,g)
  privet(f,0,g)
 }
}

export const bryantCalifornia=[house2257,house310]
