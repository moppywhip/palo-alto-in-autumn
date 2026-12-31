import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {setPrinter} from '../src/atlas.js'
import {World} from '../src/world.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {crosswalks,zebraCrossings} from '../src/calZebras.js'
import {checkCell} from '../src/verify.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,b=world.batch,f=ash(null)
const {hypot,abs,ceil,sin,cos}=Math
setPrinter(()=>[0,0,1,1])
let vertices=0,steps=0,highest=0,signs=0
// Use the dispatch used by the renderer. This includes low detail and
// catches paint in the old parking strip beneath the curb extension.
crosswalks({nav:{disc(){},height:(x,z)=>g.height(x,z)}},(x,z,render,row,r)=>{
 const sign=r<3
 if(sign){
  assert(g.occupied(x,z,.02),'Missing sign '+atAsh(x,z))
  assert(g.height(x,z)>.12&&!g.acrossLanding(x,z,.147),'Post on a ramp '+atAsh(x,z))
  signs++
 }
 for(let l=0;l<=2;l++){
  b.vi=b.ii=0
  render(b,row,l)
  checkCell({x,z,k:'pedestrian crossing',extra:r},b)
  for(let i=0;i<b.vi*5;i+=5){
   const X=b.v[i],Z=b.v[i+2]
   assert(hypot(X-x,Z-z)<r,'Object extends beyond its visible area')
   if(!sign)assert(g.skin(X,Z)===1&&g.height(X,Z)<.036,'Stripe off road '+atAsh(X,Z))
   vertices++
  }
 }
})
assert.equal(signs,4)
function approach([u,v]){
 const q=f.sub(u,v)
 const cut=[...data.diagonal,...data.ramps].find(([x,z])=>hypot(x-q.x,z-q.z)<.002)
 assert(cut,'Missing ramp '+[u,v])
 const [x,z,a,h]=cut,d=cut.length>5?h:1.496
 return [{x:x-sin(a)*(d+.07),z:z+cos(a)*(d+.07)},q]
}
for(const plan of zebraCrossings)for(const pair of plan.paths)for(const s of [0,1]){
 const [start,A]=approach(pair[s]),[end,B]=approach(pair[1-s])
 const p={x:start.x,z:start.z}
 g.stream.spawn(p,false)
 for(const q of [A,B,end]){
  const {x,z}=p,n=ceil(hypot(q.x-x,q.z-z)/.035),dx=(q.x-x)/n,dz=(q.z-z)/n
  for(let i=1;i<=n;i++){
   const y=g.floor(p)
   g.move(p,dx,dz)
   const dh=abs(g.floor(p)-y)
   assert(dh<.034,'Lip at '+atAsh(p.x,p.z)+' step '+dh)
   highest=Math.max(highest,dh)
   assert(hypot(p.x-x-i*dx,p.z-z-i*dz)<.011,'Obstruction at '+atAsh(p.x,p.z))
   steps++
  }
 }
}
console.log({signs,vertices,steps,highest})
