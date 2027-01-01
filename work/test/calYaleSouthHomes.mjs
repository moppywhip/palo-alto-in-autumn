import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {localSites} from '../src/localSites.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {yaleSouthHomes} from '../src/calYaleSouthHomes.js'
import {specs} from '../src/motors.js'
import {Frame,normal,sub} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {onRamp} from '../src/crosswalk.js'
import {checkSiteFaces} from './planeFaces.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=ash(null)
const properties=yaleSouthHomes.map(s=>s.id)
assert.deepEqual([...properties].sort(),[44353,44354,44355,44356,44357,44358,59066,66443,66444])
for(const id of properties)assert.equal(localSites[id].id,id)
let steps=0
const where=({x,z})=>atAsh(x,z).map(v=>+v.toFixed(3))
function travel(route){
 const start=f.sub(...route[0])
 const p={x:start.x,z:start.z}
 g.stream.spawn(p,false)
 for(let j=1;j<route.length;j++){
  const {x,z}=p,{x:X,z:Z}=f.sub(...route[j])
  const n=Math.ceil(Math.hypot(X-x,Z-z)/.072),dx=(X-x)/n,dz=(Z-z)/n
  for(let i=1;i<=n;i++){
   const y=g.floor(p)
   g.move(p,dx,dz)
   const Y=g.floor(p)
   assert(Math.hypot(p.x-x-i*dx,p.z-z-i*dz)<.023,'Blocked at '+where(p)+' toward '+route[j])
   assert(Math.abs(y-Y)<.166,'Abrupt rise at '+[where(p),y,Y])
   steps++
  }
 }
 return p
}
function both(points){
 for(let route of [points,points.slice().reverse()])assert(!travel(route).deck)
}

// Check the sloping edge across each driveway.
const cuts=g.aprons.filter(a=>properties.includes(a[7]))
assert.equal(cuts.length,4)
for(let k of cuts){
 const [x,z,u,v,w,d]=k
 for(let a=-w+.013;a<w;a+=.129){
  for(let t of [.23,d*.5,d-.039,d-.001]){
   const X=x+u*a-v*t,Z=z+v*a+u*t
   assert(Math.abs(g.height(X,Z)-onRamp(k,X,Z))<1e-5,'Apron covered at '+where({x:X,z:Z}))
  }
 }
}

// Each way along the west walk, past the planting strips and
// service masts. Both the gravel lane and the inset entries connect.
both([[-325.459,-87.211],[-325.632,-43.965],[-325.791,-13.529],[-325.893,-9.533]])
both([[-323.291,-74.963],[-345.841,-74.806],[-345.738,-71.995],[-344.096,-69.827],[-344.166,-66.067],[-344.371,-66.07]])
both([[-325.861,-67.152],[-330.913,-67.152]])
both([[-325.935,-35.163],[-332.974,-35.163]])
both([[-325.577,-42.118],[-328.256,-42.118]])
both([[-323.85,-59.314],[-347.87,-59.217],[-355.315,-59.087],[-355.345,-57.711]])
both([[-326.671,-59.121],[-329.047,-57.612],[-331.899,-56.452]])
both([[-339.043,-59.344],[-344.477,-57.639],[-344.713,-54.988]])
both([[-335.847,-8.313],[-335.847,-13.76],[-337.461,-13.56]])
both([[-337.812,-8.958],[-351.112,-9.017],[-364.265,-9.192]])
both([[-350.391,-9.082],[-350.391,-17.527]])
both([[-345.277,-6.127],[-345.143,-11.102],[-344.987,-13.893],[-345.367,-30.173],
 [-345.899,-32.679],[-345.696,-38.031]])
both([[-343.699,-3.96],[-347.967,-4.101],[-358.65,-4.119]])
both([[-359.867,-8.891],[-359.849,-11.736],[-362.086,-12.219],[-362.087,-14.196]])
both([[-359.867,-9.224],[-359.849,-11.606],[-358.633,-13.547],[-358.57,-28.672]])
// Continuous public walk from the Cambridge approach to the far
// picket gate. Keep the walker behind the trunks on the new verge.
both([[-325.571,-77.283],[-325.86,-13.573],[-326.146,-10.195],[-327.531,-8.918],
 [-345.112,-9.106],[-358.343,-9.205],[-369.214,-9.253]])
for(let u=-328.31;u>-363.9;u-=.197){
 const q=f.sub(u,-9.105+(u+345.74)*.00719)
 assert.equal(g.skin(q.x,q.z),2,'Bare walk at '+where(q))
 assert(!g.occupied(q.x,q.z,.294),'Blocked walk at '+where(q))
}
// Test tread elevations directly so a flattened approach cannot pass
// simply by preserving the same route through the yard.
for(const [u,v,y] of [[-330.913,-67.152,.894],[-332.974,-35.163,.648],[-335.847,-13.76,.919],
 [-350.391,-17.527,.726],[-362.087,-14.196,.591]]){
 const q=f.sub(u,v)
 assert(Math.abs(g.height(q.x,q.z)-y)<.002,'Missing landing at '+where(q))
}
// The wire drop, lamp, gate leaves and gallery rail are collidable.
for(const [u,v] of [[-324.782,-46.318],[-356.754,-7.481],[-346.757,-11.586],[-344.257,-12.61],
 [-337.795,-12.697],[-334.423,-12.692],[-327.285,-39.323]]){
 const q=f.sub(u,v)
 assert(g.inside(q.x,q.z)||g.occupied(q.x,q.z,.044),'Missing barrier at '+where(q))
}
const lotCars=[]
for(let s of yaleSouthHomes)s.extra?.({lotCars})
assert.equal(lotCars.length,5)
for(const [x,z,a,k,,h]of lotCars){
 assert.equal(world.lotCars.filter(([X,Z])=>Math.hypot(X-x,Z-z)<.025).length,1)
 assert(g.inside(x,z)||g.occupied(x,z,.143),'Missing car at '+where({x,z}))
 const q=new Frame(null,x,z,a),[,w,,d]=specs[k]
 for(let s of [-1,1])for(let t of [-1,1]){
  const [X,,Z]=q.p(s*d/2,0,t*(w/2-.12))
  assert(Math.abs(g.height(X,Z)-h)<.009,'Wheel at '+where({x:X,z:Z}))
 }
}
// On the small north gable the glass can sit behind the projecting
// wall even with the jambs and sill in front. Probe the centre of
// each window triangle against nearby vertical facade triangles.
function exposed(id,b){
 const panes=[],walls=[]
 const pt=i=>b.v.subarray(5*b.i[i],5*b.i[i]+3)
 for(let i=0;i<b.ii;i+=3){
  const m=b.n[4*b.i[i]+3],glass=m===M.WINDOW||m===M.BLINDS
  if(!glass&&m!==M.CLAP&&m!==M.STUCCO&&m!==M.BRICK)continue
  const a=pt(i),d=pt(i+1),e=pt(i+2),n=normal(sub(d,a),sub(e,a))
  if(Math.abs(n[1])>.012)continue
  if(glass){
   const p=[0,1,2].map(j=>(a[j]+d[j]+e[j])/3)
   panes.push({p,n})
  }else walls.push({a,d,e,n})
 }
 for(const {p,n} of panes)for(const {a,d,e,n:N} of walls){
  if(n[0]*N[0]+n[2]*N[2]<.999)continue
  const t=(a[0]-p[0])*n[0]+(a[2]-p[2])*n[2]
  if(t<.002||t>.214)continue
  const k=Math.abs(n[0])>.7?2:0,h=p[k]+t*n[k]
  const edge=(u,v)=>(v[k]-u[k])*(p[1]-u[1])-(v[1]-u[1])*(h-u[k])
  const s=[edge(a,d),edge(d,e),edge(e,a)]
  assert(Math.min(...s)<-.0001&&Math.max(...s)>.0001,'Buried window '+[id,...atAsh(p[0],p[2]),p[1]])
 }
}
const perLevel=[0,0,0]
checkSiteFaces(yaleSouthHomes,data,localSites,(id,b,l)=>{
 exposed(id,b)
 perLevel[l]+=b.ii/3
})
console.log({steps,aprons:cuts.length,cars:lotCars.length,perLevel})
