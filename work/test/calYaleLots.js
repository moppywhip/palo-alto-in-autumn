import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {localSites} from '../src/localSites.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {specs} from '../src/motors.js'
import {Frame,normal,sub} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {onRamp} from '../src/crosswalk.js'
import {checkSiteFaces} from './planeFaces.js'

// Shared survey, contact and mesh checks for each residential group.
export function lots(sites,ids,nCuts,nCars){
 const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
 const world=new World(data),g=world.nav,f=ash(null)
 const properties=sites.map(s=>s.id)
 assert.deepEqual([...properties].sort(),ids)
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
 assert.equal(cuts.length,nCuts)
 for(let k of cuts){
  const [x,z,u,v,w,d]=k
  for(let a=-w+.013;a<w;a+=.129){
   for(let t of [.23,d*.5,d-.039,d-.001]){
    const X=x+u*a-v*t,Z=z+v*a+u*t
    assert(Math.abs(g.height(X,Z)-onRamp(k,X,Z))<1e-5,'Apron covered at '+where({x:X,z:Z}))
   }
  }
 }

 return {f,g,world,both,travel,where,finish(){
  const lotCars=[]
  for(let s of sites)s.extra?.({lotCars})
  assert.equal(lotCars.length,nCars)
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
  checkSiteFaces(sites,data,localSites,(id,b,l)=>{
   exposed(id,b)
   perLevel[l]+=b.ii/3
  })
  console.log({steps,aprons:cuts.length,cars:lotCars.length,perLevel})
 }}
}
