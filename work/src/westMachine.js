import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'


// 635 High. The former industrial span has a shallow barrel roof that
// becomes visible behind the low front parapet from across the street.
const gray=0x898c82,stone=0xb1ab99,deep=0x4a514a,metal=0xb6b4ac
const corner=(b)=>new Frame(b,-71.338,204.701,1.537)
function roof(f,l){
 let n=l?16:7
 const p=(a,t)=>[6.58*a,3.719+1.556*(1-a*a),-t]
 for(let j=0;j<n;j++){
  let a=j*2/n-1,b=(j+1)*2/n-1
  const at=(x,t)=>f.p(...p(x,t))
  f.b.quad(at(a,3.31),at(b,3.31),at(b,21.953),at(a,21.953),0x999082,M.TIN)
  for(let v of [3.31,21.953]){
   f.b.quad(f.p(a*6.58,3.611,-v),f.p(b*6.58,3.611,-v),at(b,v),at(a,v),gray,M.STUCCO)
  }
  if(l===2)f.beam(p(a,3.317),p(a,21.949),.026,.051,metal,M.METAL)
 }
 for(let k=0;k<4;k++){
  const q=f.sub(-5.229,-6.027-4.263*k)
  q.box(0,4.51,0,1.789,.417,2.884,metal,M.METAL)
  q.box(0,4.733,0,1.961,.087,2.943,0xe5e2d3,M.TIN)
  if(l)for(let j=0;j<8;j++)q.box(0,4.788,j*.354-1.244,1.947,.038,.072,stone,M.METAL)
 }
 if(l){
  f.box(.211,5.578,-17.629,2.568,.765,2.884,stone,M.TIN)
  f.box(.214,5.971,-17.627,2.657,.137,2.995,metal,M.METAL)
  for(let i of [-1,1])f.pole(1.83*i,-18.349,4.904,.968,.084,metal,M.METAL)
 }
}
function glazedDoor(f,x,w,b,t,l,door=false){
 let q=f.sub(x,0)
 q.box(0,(b+t)/2,-.025,w,t-b,.123,deep,M.METAL)
 const n=door?2:w>2.997?3:2
 for(let j=0;j<n;j++)for(let i=0;i<4;i++){
  const x=w*((j+.5)/n-.5),h=(t-b)/4,y=b+(i+.5)*h
  let c=door?(i===0?0xafb5a9:0x98a8a2):0xa7b5ae
  q.box(x,y,.061,w/n-.013,h-.013,.058,metal,M.METAL)
  q.front(x,y,.094,w/n-.071,h-.082,tint(c,1+(i-j)*.017),M.BLINDS)
  if(l)q.front(x,y+.056-h*.5,.109,w/n-.081,.021,0xbcb6ad,M.METAL)
 }
 if(door){
  q.box(0,2.699,.046,w,.496,.118,0x302d28,M.METAL)
  sign(q,0,2.682,.122,1.071,.293,'635',0xe5dcc8,'Sans',531,5)
  if(l)for(let d of [-1,1]){
   q.pole(d*.101,.246,.848,.542,.019,0x747575,M.CHROME)
   for(let y of [.867,1.381])q.pipe([d*.103,y,.093],[d*.103,y,.241],.015,metal,M.CHROME)
   q.box(d*.093,1.546,.111,.06,.151,.022,deep,M.METAL)
  }
 }
}
function facade(q,w,l){
 const skin=0x85877c
 q.box(0,3.447,-.056,w+.066,1.166,.19,skin,M.STUCCO)
 q.box(0,4.036,-.023,w+.12,.102,.244,metal,M.METAL)
 for(let s of [-1,1]){
  const t=q.sub(s*4.849,0)
  let aperture=reveal(t,0,3.566,.611,2.915,.178,0x68695e)
  glazedDoor(aperture,0,3.567,.593,2.91,l)
  t.box(0,.379,-.063,3.769,.596,.247,skin,M.STUCCO)
  t.box(0,.617,.026,3.693,.073,.156,stone,M.STONE)
  t.box(s*2.044,1.474,-.076,.596,2.95,.245,skin,M.STUCCO)
  t.box(-s*2.016,1.464,-.073,.526,2.931,.232,skin,M.STUCCO)
  if(l){
   t.box(-s*2.011,2.139,.075,.29,.492,.072,0xadc0c0,M.METAL)
   t.box(-s*2.011,2.165,.115,.257,.259,.027,paper,M.METAL)
   t.box(-s*2.012,2.329,.133,.24,.049,.021,0x476d6d,M.METAL)
  }
  const R=rng(s+635)
  t.box(0,.181,.691,3.824,.122,1.292,0x725034,M.SOIL)
  t.box(0,.254,1.319,4.046,.183,.154,0x959484,M.CONCRETE)
  if(l)for(let j=-3;j<=3;j++)bush(t,j*.522,.221,.728,.551,.479,0x4e633a,R,l)
 }
 const entry=reveal(q,0,5.214,.156,2.925,.431,deep,M.METAL)
 glazedDoor(entry,-1.24,2.692,.219,2.447,l,true)
 glazedDoor(entry,1.357,2.49,.217,2.443,l)
 entry.box(1.363,2.665,.033,2.511,.479,.124,metal,M.METAL)
 entry.front(1.369,2.689,.101,2.386,.351,0x959e97,M.GLASS)
 q.flat(0,.158,.192,5.246,1.467,0x9b644e,M.BRICKWALK)
 // Continuous concrete vehicle apron with scored joints.
 q.flat(.033,.147,3.252,w+.144,6.804,0xbeb59e,M.CONCRETE)
 if(l){
  for(let j=-1;j<=1;j++)q.flat(j*3.307,.149,3.231,.014,6.457,0x797464,M.STONE)
  for(let j=0;j<3;j++)q.flat(.059,.149,1.046+j*2.451,w-.113,.011,0x777468,M.STONE)
  q.pole(6.712,.238,.244,3.638,.053,deep,M.METAL)
  q.pipe([6.711,3.817,.242],[6.711,3.859,-.131],.055,deep,M.METAL)
 }
 const wing=q.sub(w/2-.456,.21)
 wing.box(0,1.874,2.297,.48,3.796,5.068,0xdac9ac,M.STUCCO)
 wing.box(-.141,2.023,4.763,.861,4.046,.466,0xe1d1bd,M.STUCCO)
 if(l){
  wing.box(-.291,3.619,2.403,.063,.058,4.511,iron,M.METAL)
  wing.box(-.311,3.439,2.47,.041,.573,4.293,0x46483d,M.FENCE)
 }
}
function clark(b,r,l){
 b.poly([r[4]],3.764,0x9c998c,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  if(i===2){facade(q,w,l);return}
  q.front(0,1.913,-.031,w+.041,3.867,0xa1a194,M.STUCCO)
  cap(q,w,3.811,gray,M.METAL)
  if(i===0){
   q.box(-2.319,1.627,.029,6.707,2.953,.094,0x8f8e81,M.METAL)
   if(l)for(let j=0;j<12;j++)q.box(-2.309,.403+j*.218,.103,6.519,.147,.064,0x76776e,M.METAL)
   grating(q,3.891,3.207,.804,2.974,3,metal,23,l,.064,3,.063,0x687578)
   door(q,1.524,.091,1.184,2.723,deep,l)
   sign(q,1.503,2.537,.213,.481,.164,'635',paper)
   q.box(0,3.285,.481,w-.966,.162,1.157,stone,M.METAL)
  }else if(i===1||i===5){
   let n=round(w/4.169)
   for(let j=0;j<n;j++)grating(q,w*((j+.5)/n-.5),2.781,2.287,3.147,4,metal,23,l,.031,1)
  }
 })
 roof(corner(b),l)
}
export const machineFront={60105:clark}
export function machineWalls(g){
 const f=corner(null)
 for(let d of [-1,1])g.rect(f,d*4.85,.691,3.824,1.292)
 g.rect(f,6.721,2.659,.406,5.029)
}

