// The concrete piers and spaces at the outer corners line up with
// the municipal accessibility drawing of the ground floor.
import {M} from './palette.js'
import {wall,ash} from './calAshPlan.js'
import {west,east,north,south,split,bank,slab,upper,stairs,rise,fall,lip} from './calYaleGaragePlan.js'
import {inclines} from './calYaleGarageSteps.js'

const deck=0x928e86,soffit=0xbcb4a4,beam=0x998e79,wood=0x554334
const W=east-west,D=south-north
const bays=(W-6.39)/15
export const grid=[west+.226,...Array.from({length:16},(_,i)=>west+3.195+bays*i),east-.226]
export const entries=[
 [north,-141.416,-139.814], [north,-103.307,-101.746],
 [south,-103.401,-101.764], [south,-65.224,-63.631]
]
export function garagePaving(p){
 p.slab(west,east,north,south,0x777570,M.ROAD,slab)
 p.slab(west-.044,east+.079,north-.38,north+.089,0xb3a997,M.CONCRETE,.144)
 p.slab(west-.024,east+.052,south-.118,-51.077,0x736f67,M.ROAD,.144)
 p.slab(east-.061,-56.969,north-.435,-51.038,0x736f69,M.ROAD,.142)
 // Leave room for the raised rear court of 2335. Its brick edge
 // and maple planter stand above this alley's asphalt.
 p.put(ash(null),[-150.775,north-.347,-150.775,-63.766,-148.789,-63.766,
  -148.789,-62.674,-149.282,-62.674,-149.282,-55.738,-150.775,-55.738,
  -150.775,-51.183,west+.081,-51.183,west+.081,north-.347],.141,0x736f68,M.ROAD)
 for(let x of [-135.287,-121.816,-98.734,-83.953,-75.454,-64.765])
  p.slab(x-.756,x+.756,-94.506,-93.668,0x786049,M.SOIL,.151)
}
function floor(f){
 // Each opening cuts both sides of the slab. None of the aisles below
 // can see through a tread, overhanging deck or through a curb return.
 const openings=stairs.map(({x,start,end,width})=>[
  x-width/2,x+width/2,Math.min(start,end),Math.max(start,end)])
 openings.push([rise,lip,split-bank,split+bank])
 for(const [x,X,z,Z]of openings){
  const top=upper,bottom=upper-.212
  for(const [a,b,c,d]of [[x,z,X,z],[X,z,X,Z],[X,Z,x,Z],[x,Z,x,z]])
   f.b.quad(f.p(a,bottom,b),f.p(c,bottom,d),f.p(c,top,d),f.p(a,top,b),beam,M.CONCRETE)
 }
 const columns=[west,east,...openings.flatMap(([x,X])=>[x,X])].sort((a,b)=>a-b)
 const rows=[north,south,...openings.flatMap(([,,z,Z])=>[z,Z])].sort((a,b)=>a-b)
 for(let j=1;j<columns.length;j++)for(let i=1;i<rows.length;i++){
  const x=columns[j-1],X=columns[j],z=rows[i-1],Z=rows[i]
  if(!openings.some(([a,b,c,d])=>x>=a&&X<=b&&z>=c&&Z<=d))span(x,X,z,Z)
 }
 function span(x,X,z,Z){
  const u=(x+X)*.5,v=(z+Z)*.5,d=Z-z,w=X-x
  f.flat(u,upper,v,w,d,deck,M.CONCRETE)
  f.box(u,upper-.106,v,w,.212,d,soffit,M.CONCRETE,32)
 }
}
function interior(f,l,g,i){
 const pier=(x,z,w,d)=>{
  if(g)g.rect(f,x,z,w,d,.038)
  else f.box(x,upper/2,z,w,upper-.14,d,soffit,M.CONCRETE,15)
 }
 for(let j=0;j<grid.length;j++){
  const x=grid[j]
  for(let z of [north+.216,south-.213]){
   const corner=j===0&&z<north+1||j===grid.length-1&&z>south-1
   if(corner)continue
   pier(x,z,.369,.454)
   if(g||!l)continue
   f.box(x,2.942,z,.494,.433,.475,beam,M.CONCRETE,63)
  }
  if(x>rise-.261&&x<fall+1.141)continue
  if(j===0||j===grid.length-1)continue
  if(i===0){
   pier(x,split,.388,.479)
   if(g)continue
   f.box(x,upper-.428,split,.293,.427,D-.383,beam,M.CONCRETE,47)
   f.box(x,2.987,split,.615,.837,.516,soffit,M.CONCRETE,15)
  }
 }
 if(!i&&!g){
  for(let s of [-1,1]){
   const z=split+s*7.529
   f.box((west+east)/2,upper-.339,z,W-.254,.251,.426,soffit,M.CONCRETE,47)
   for(const x of grid)if(x>=rise-.26&&x<fall+1.142)
    f.box(x,upper-.428,(s<0?north+split-bank:south+split+bank)/2,.293,.427,D/2-bank-.249,beam,M.CONCRETE,47)
   if(!l)continue
   for(let j=1;j<grid.length-1;j+=2){
    f.box(grid[j]+1.644,3.189,z,1.262,.121,.167,wood,M.METAL,47)
    f.box(grid[j]+1.644,3.128,z,1.175,.043,.129,0xffedc7,M.GLOW,47)
   }
  }
 }
}
function perimeter(g,f,i){
 const rail=(x,z,X,Z)=>wall(g,f,x,z,X,Z,.115)
 if(i){
  for(const x of [west,east])rail(x,north,x,south)
  for(const z of [north,south])rail(west,z,east,z)
  return
 }
 for(const z of [north,south]){
  let x=west
  for(const [side,a,b]of entries){
   if(side!==z)continue
   rail(x,z,a,z);x=b
  }
  rail(x,z,east,z)
 }
 for(const x of [west,east]){
  rail(x,north,x,-85.736)
  rail(x,-80.577,x,-70.683)
  rail(x,-65.649,x,south)
 }
}
export function structure(f,l,g,i=0){
 if(!g)floor(f)
 if(g)perimeter(g,f,i)
 inclines(f,l,g,i)
 interior(f,l,g,i)
}
