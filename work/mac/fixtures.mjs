// Bake the authored lamp coordinates and a compact lookup into the Metal
// program. Coordinates come from the same plans as the lamp geometry.
// Each floor cell sees only lights whose radius intersects its footprint.
import {willows} from '../src/willowsPlan.js'
import {taste} from '../src/university423Plan.js'
import {optician} from '../src/university415Plan.js'
import {mealZones} from '../src/university403Plan.js'
import {venetiaZones} from '../src/venetiaPlan.js'
import {patioZones} from '../src/patioPlan.js'
import {evvia,evviaLights} from '../src/evviaPlan.js'
import {steam,steamFrame} from '../src/steamPlan.js'

const steamLights=[]
function put(x,y,d,r,k,c){
 steamLights.push([...steamFrame(null).p(x,y,-d),r,k,c])
}
for(let i=-1;i<=1;i++)put(i*1.884,2.944,1.187,3.23,.386,0xffddab)
for(let j=0;j<7;j++)put(-2.211,2.828+Math.sin(j*2.89)*.207,3.551+1.726*j,2.89,.384,0xffce8a)
for(let j=0;j<6;j++)put(2.723,3.403,3.528+j*1.813,3.332,.354,0xffdfab)
for(let j=0;j<6;j++)put(-1.291+j*.739,2.093,15.524,1.938,.172,0xffdbac)
for(let j=0;j<5;j++)for(let s of [-1,1])put(s*1.002,4.551,3.292+j*1.462,4.341,.348,0xffe4c4)

export const venues=[
 {plan:evvia,lights:evviaLights,top:3.612,width:evvia.half,depth:evvia.depth},
 {plan:steam,lights:steamLights,top:4.81,width:steam.half,depth:18.006},
 ...[...patioZones,...mealZones,optician,...venetiaZones,taste,willows].map(plan=>({plan,lights:plan.lights,top:plan.ceiling,width:plan.half,depth:plan.depth}))
]
// Local x increases along the storefront, d toward the rear. Keep the
// bottom plane at floor level and soften the drop at the outer walls.
export function local({x,z,a=0},X,Z){
 const u=Math.cos(a),v=Math.sin(a)
 return [(X-x)*u+(Z-z)*v,(X-x)*v-(Z-z)*u]
}
export function cells({plan,width,depth,lights},pitch=1.25){
 const w=Math.ceil(2*width/pitch),h=Math.ceil(depth/pitch)
 const refs=[],rows=[]
 const centers=lights.map(([x,,z])=>local(plan,x,z))
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const offset=refs.length
  const x0=i*pitch-width,y0=j*pitch
  for(const [k,[x,y]] of centers.entries()){
   const dx=Math.max(0,x0-x,x-x0-pitch),dy=Math.max(0,y0-y,y-y0-pitch)
   if(Math.hypot(dx,dy)<=lights[k][3]+.002)refs.push(k)
  }
  rows.push([offset,refs.length-offset])
 }
 return {w,h,refs,rows,pitch}
}
const float=n=>n.toFixed(8)+'f'
const vec=(...v)=>'float'+v.length+'('+v.map(float).join(',')+')'
export function source(){
 const fixtures=[],indices=[],spans=[],conditions=[]
 for(const room of venues){
  const {plan,lights,top,width,depth}=room
  const {x,z,y,a=0}=plan
  const {w,h,rows,refs,pitch}=cells(room)
  const ca=Math.cos(a),sa=Math.sin(a)
  const X=x+.5*sa*depth,Z=z-.5*ca*depth
  const r=Math.hypot(width,depth/2)
  const begin=spans.length
  spans.push(...rows.map(([i,n])=>'ushort2('+(i+indices.length)+','+n+')'))
  indices.push(...refs.map(i=>i+fixtures.length))
  for(let [px,py,pz,radius,gain,color] of lights){
   const intensity=[16,8,0].map(shift=>gain*((color>>shift&255)/255)**1.69)
   fixtures.push('{'+vec(px,py,pz,1/(radius*radius))+','+vec(...intensity,0)+'}')
  }
  conditions.push(` if(all(abs(p.xz-${vec(X,Z)})<${float(r+.08)})&&p.y>${float(y-.072)}&&p.y<${float(top)}){
  float2 d=p.xz-${vec(x,z)};
  float2 uv=float2(dot(d,${vec(ca,sa)})+${float(width)},dot(d,${vec(sa,-ca)}));
  float2 gap=min(uv,${vec(width*2,depth)}-uv);
  if(all(gap>0.f)){
   uint2 q=min(uint2(uv*${float(1/pitch)}),uint2(${w-1},${h-1}));
   edge=smoothstep(0.f,.161f,min(gap.x,gap.y))*smoothstep(${float(y-.072)},${float(y)},p.y)*(1.f-smoothstep(${float(top-.21)},${float(top)},p.y));
   return lampRanges[${begin}+q.y*${w}+q.x];
  }
 }`)
 }
 if(indices.length>65535||fixtures.length>65535||!indices.length)throw Error('invalid local lighting buffers')
 return `constant Fixture lamps[]={${fixtures.join(',\n')}};
constant ushort lampKeys[]={${indices.join(',')}};
constant ushort2 lampRanges[]={${spans.join(',')}};
inline ushort2 localLamps(float3 p,thread float &edge){
${conditions.join('\n')}
 return ushort2(0);
}`
}
