// South-facing views from the playable edge. Inspect actual streamed
// triangles in addition to the joined ground polygons and paint.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Batch,bounds,inside} from '../src/mesh.js'
import {M,mix,smooth} from '../src/palette.js'
import {setPrinter} from '../src/atlas.js'
import {heights} from '../src/land.js'
import {box,overlaps} from './parkedCars.mjs'
import {plantedModel,sprout} from '../src/forest.js'
import {southHorizon,plantSouthernTrees} from '../src/southHorizon.js'
import {surfaces,buildings,trees,stalls} from '../src/southHorizonPlan.js'

const world=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const data=world.oldPaloAlto?world:null
setPrinter(()=>[0,0,1,1])
const jobs=[]
const register=(x,z,make,model,radius)=>jobs.push({x,z,make,model,radius})
southHorizon(register,{oldPaloAlto:false})
assert.equal(jobs.length,0)
southHorizon(register,data??{oldPaloAlto:true})
const planted={t:[],oldPaloAlto:true,r:[['Park Boulevard',0,0,0,0,0,[0,3033]]]}
plantSouthernTrees({...planted,oldPaloAlto:false})
plantSouthernTrees({...planted,r:[]})
assert.equal(planted.t.length,0)
if(data)planted.r=data.r
plantSouthernTrees(planted)
assert.equal(planted.t.length,trees.length)
assert(jobs.length+planted.t.length>950)
for(const [i,t]of planted.t.entries()){
 const [x,z,k,variant,a,h,w,,,,,,stem,root]=plantedModel(t,.105)
 const [X,Z,form,H,W]=trees[i]
 assert.deepEqual([x,z,k],[X,Z,form])
 assert([variant,a,h,w,stem,root].every(Number.isFinite))
 assert(Math.abs(h*14-H)<.005&&Math.abs(w*6-W)<.005)
}
assert.equal(new Set(buildings.map(p=>p[0])).size,buildings.length)
assert(!buildings.some(p=>[65718,59065,42884].includes(p[0])))
if(data){
 const existing=new Set(data.b.map(p=>p[0]))
 for(const [id] of buildings)assert(!existing.has(id),'second copy of '+id)
}
const bryant=data?.s.filter(([,p])=>{
 const [x,z,X,Z]=bounds(p)
 return x<203&&X>121&&Z>2720&&z>2700
})??[]
const ground=surfaces.map(p=>[...bounds(p[1]),...p])
// The survey now continues across z 2929 in front of the Mayfield
// grounds. Both the old horizon and the near mesh used to draw this
// same strip. Check for a second layer even when both are asphalt.
const north=(data?.s??[]).filter(([,p])=>{
 const [x,z,X,Z]=bounds(p)
 return x< -345&&X> -955&&Z>2890&&z<2942
}).map(p=>[...bounds(p[1]),...p])
function at(x,z){
 let layer
 for(const entries of [north,ground])for(const [a,b,A,B,k,o,...holes]of entries){
  if(x<a||x>A||z<b||z>B||!inside(x,z,o)||holes.some(q=>inside(x,z,q)))continue
  // The near sidewalks sit on the verge, 34 mm above grass.
  if(layer!==undefined){
   assert(entries===north&&heights[layer]!==heights[k],'overlapping southern surfaces at '+[x,z])
   if(heights[k]<heights[layer])continue
  }
  layer=k
 }
 return layer
}
for(const [x,z]of trees)assert.equal(at(x,z),0,'street tree off grass')
for(const [x,z]of [[-748,2935],[-741,2949],[-748,3021],[-284.71,3114],
 [341.26,2770],[252.622,2891],[82.46,2826],[-.2,2774]])assert.equal(at(x,z),1)
// East of Alma the existing Bryant wedge is deliberately left out.
let points=0
for(const [x,z,X,Z] of [[-1198,2805,-953,2929],[-1198,2929,-353,3150],
 [-353,3033,-266,3150],[-16,2720,data?199:135,2942],[199,2720,452,2942]]){
 for(let u=x+.293;u<X;u+=4.721)for(let v=z+.311;v<Z;v+=3.631){
  const existing=bryant.some(([,p,...h])=>inside(u,v,p)&&!h.some(q=>inside(u,v,q)))
  assert.equal(at(u,v)===undefined,existing,'uncovered or double ground at '+[u,v])
  points++
 }
}

if(data)for(let x=-952.69;x<-753;x+=.823){
 for(const z of [2928.982,2929.018,2932.643,2936.341,2940.981,2941.019]){
  assert.notEqual(at(x,z),undefined,'gap across Page Mill at '+[x,z])
  points++
 }
}

// Intersect the projected edges of the mesh with vertical planes
// through each eye. A ray down the street should reach the distant
// asphalt, even at a point with no tree or visible parapet in front.
const probes=[
 ['Ivy roof',-697.364,2815.613,23.669,1.397],
 ['El Camino',-747.36,2821.075,1.72,1.492],
 ['Square',-747.36,2821.075,1.72,2.148],
 ['Bryant',170.1,2658.8,1.72,1.566],
 ['Waverley',341.2,2635,1.72,1.57]
]
const rays=probes.map(([tag,x,z,y,angle])=>{
 const slice=Array.from({length:93},(_,j)=>{
  const a=angle+1.26*(j/92-.5)
  return {u:Math.cos(a),v:Math.sin(a),ground:-1,sky:-1}
 })
 return {tag,x,z,y,angle,slice}
})
function sweep({x,z,y,angle,slice},b,isGround){
 const projected=new Float64Array(b.vi)
 for(let j=0;j<b.vi;j++){
  const t=Math.atan2(b.v[5*j+2]-z,b.v[5*j]-x)
  projected[j]=((t-angle)/1.26+.5)*92
 }
 for(let j=0;j<b.ii;j++){
  const i1=b.i[j],i2=b.i[j+(j%3===2?-2:1)]
  const l=projected[i1],r=projected[i2],last=Math.min(92,Math.floor(Math.max(l,r)))
  const x1=b.v[5*i1]-x,z1=b.v[5*i1+2]-z
  const dx=b.v[5*i2]-x-x1,dz=b.v[5*i2+2]-z-z1
  for(let i=Math.max(0,Math.ceil(Math.min(l,r)));i<=last;i++){
   const ray=slice[i],det=ray.u*dz-ray.v*dx
   if(Math.abs(det)<1e-7)continue
   const t=(x1*ray.v-z1*ray.u)/det,d=(x1*dz-z1*dx)/det
   if(d<5||t<0||t>1)continue
   const slope=(b.v[5*i1+1]*(1-t)+b.v[5*i2+1]*t-y)/d
   ray.sky=Math.max(ray.sky,slope)
   if(isGround)ray.ground=Math.max(ray.ground,slope)
  }
 }
}

// Project the lowest branch mesh with the same height trim and stem
// taper as the Metal scene. These are now instances outside the street
// batch. Check the five actual sight lines including the tree geometry.
const models=new Map()
let foliage=0
for(const t of planted.t){
 const [x,z,k,id,angle,h,w,,,,,,stem,root]=plantedModel(t,.105)
 const views=rays.filter(v=>Math.hypot(v.x-x,v.z-z)<385)
 if(!views.length)continue
 const code=k*6+id
 if(!models.has(code))models.set(code,sprout(k,id,0))
 const {vi,v:source,ii,i}=models.get(code),v=new Float32Array(vi*5)
 const trim=Math.min(4.04*Math.max(-.644,1-h),3.48*h-.239)
 const u=Math.cos(angle),s=Math.sin(angle)
 for(let j=0;j<vi*5;j+=5){
  const dx=source[j],y=source[j+1],dz=source[j+2]
  const scale=w*mix(stem,1,smooth(1.68,4.469,y))
  v[j]=x+(dx*u+dz*s)*scale
  v[j+1]=root+h*y+trim*smooth(.16,3.8,y)*(1-smooth(4,13.74,y))
  v[j+2]=z+(dz*u-dx*s)*scale
 }
 assert(v.every(Number.isFinite))
 foliage+=vi
 for(const eye of views)sweep(eye,{vi,v,ii,i},false)
}
const totals=[0,0,0],b=new Batch()
let paint=0,lotStripes=0,cars=0
const lamps=[0,0,0,0,0,0]
for(const {x,z,make,model,radius} of jobs){
 // Account for the same 45 m streaming grid and three detail levels
 // as the native Ultra renderer. Ignore extra radius from neighbours.
 const views=[[],[],[]]
 for(const eye of rays){
  const d=Math.hypot(eye.x-(Math.floor(x/45)+.5)*45,eye.z-(Math.floor(z/45)+.5)*45)-Math.max(0,radius-29)
  if(d<=385)views[d<127?2:d<215?1:0].push(eye)
 }
 const slot=make.name==='squareStall'
 if(slot&&(model[3]&2))cars++
 if(make.name==='lotLight')assert.equal(at(x,z),0)
 for(let l=0;l<3;l++){
  b.vi=b.ii=0
  make(b,model,l)
  totals[l]+=b.vi
  for(let j=0;j<b.vi;j++){
   const [X,Y,Z,u,v]=b.v.subarray(5*j,5*j+5)
   assert(Number.isFinite(X+Y+Z+u+v),make.name)
   assert(Math.hypot(X-x,Z-z)<radius+.15,make.name+' exceeds assigned cell')
   const m=b.n[j*4+3]
   if(l===2&&make.name==='pageSignal'&&m>=63&&m<=68){
    const [nx,,nz]=b.n.subarray(j*4,j*4+3)
    // The lamps looking up/down El Camino (+/-z) use materials
    // 66-68. Those on the transverse road use 63-65.
    assert.equal(Math.abs(nz)>Math.abs(nx),m>=66)
    assert((m>=66?(z-2931)*nz:(x+743)*nx)<0,'signal faces away from approaching traffic')
    lamps[m-63]++
   }
   if(l===2&&slot){
    assert.equal(at(X,Z),6,'vehicle or stripe off parking lot at '+[X,Z])
    if(b.n[j*4+3]===M.WHITELINE)lotStripes++
   }else if(l===2&&(m===M.WHITELINE||make.name==='turns'&&m===M.SIGN)){
    paint++
    if(data||Z>=2929)assert.equal(at(X,Z),1,'paint over island at '+[X,Z])
   }
  }
  for(let i=0;i<b.ii;i++)assert(b.i[i]<b.vi,make.name)
  for(const view of views[l])sweep(view,b,make.name==='ground')
 }
}
assert(lamps.every(n=>n===2*4*4))
assert(paint>=1100)
assert(cars>52&&lotStripes===stalls.filter(p=>p[3]&1).length*4)
// Model 8 is the longest vehicle used here. The 30 cm allowance is
// larger than the difference in widths across all seven types.
const parked=stalls.filter(p=>p[3]&2).map(([x,z,a])=>
 box([x+1.305*Math.cos(a),z+1.305*Math.sin(a),a+Math.PI/2,8,0,.124]))
for(let i=0;i<parked.length;i++)for(let j=0;j<i;j++)
 assert(!overlaps(parked[i],parked[j],.3),'cars too close in the Page Mill rows')
assert(Math.max(...totals)<57000)
const seen={}
for(const {tag,slice,y} of rays){
 const degrees=v=>Math.atan(v)*180/Math.PI
 const floor=Math.min(...slice.map(o=>degrees(o.ground)))
 const heights=slice.map(o=>degrees(o.sky)).sort((a,b)=>a-b)
 const mid=heights[46]
 if(y>20){
  assert(floor> -4.5,tag+' ground cut short')
  assert(mid> -2.75,tag+' lacks tree and roof silhouettes')
 }else{
  assert(floor> -.52,tag+' ground cut short')
  assert(mid>2.6,tag+' lacks tree and roof silhouettes')
 }
 seen[tag]=[Number(floor.toFixed(2)),Number(mid.toFixed(2))]
}
console.log({trees:trees.length,buildings:buildings.length+2,paint,cars,lotStripes,points,totals,foliage,seen})
