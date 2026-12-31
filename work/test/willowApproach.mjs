// Crossing from both paths must leave the creek deck and return to it
// without snapping onto the lower bank or walking through a tree.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Frame,Batch,inside} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {specs} from '../src/motors.js'
import {willow} from '../src/creekPlan.js'
import {localSites} from '../src/localSites.js'
import {willowApproach} from '../src/willowApproach.js'

const data=JSON.parse(readFileSync('geo/world.json')),world=new World(data),g=world.nav
const ids=[57438,57487,2200677,2208984,2208999,57470,57472,57469,57467,57471,57468,2700339,57436,57466,57437]
assert.deepEqual(willowApproach.map(s=>s.id).sort(),ids.slice().sort())
const pathFrame=new Frame(null,363,-740,-.51)
const point=(p,u,v)=>{
 const [x,,z]=p.p(u,0,v)
 return [x,z]
}
let samples=0,triangles=0,cars=0,aprons=0
function travel(points,minimum=.92,low=-.027){
 for(const path of [points,points.slice().reverse()]){
  const [x,z]=path[0],p={x,z}
  g.stream.spawn(p,false)
  let high=0
  for(const [X,Z] of path.slice(1)){
   const a=p.x,b=p.z,n=Math.ceil(Math.hypot(X-a,Z-b)/.127)
   for(let j=0;j<n;j++){
    const y=g.floor(p)
    g.move(p,(X-a)/n,(Z-b)/n)
    const drift=Math.hypot(p.x-a-(X-a)*(j+1)/n,p.z-b-(Z-b)*(j+1)/n)
    assert(drift<.061,'Path obstruction at '+[p.x,p.z])
    const Y=g.floor(p)
    assert(Y>low&&Math.abs(Y-y)<.158,'Height jump at '+[p.x,p.z,y,Y])
    high=Math.max(high,Y)
    samples++
   }
  }
  assert(high>=minimum,'Path did not reach the expected level at '+[x,z,high,minimum])
 }
}
const start=[willow.point(-1),willow.point(willow.length+1),[346.1,-731.49]]
const end=[[378.58,-748.14],[381.2,-750.03]]
travel([...start,[358.41,-734.64],[363.33,-736.98],...end])
travel([...start,...[[-10.15,.071],[-5.04,-2.167],[-1.595,-3.079],[2.07,-2.488],
 [7.081,-1.337],[11.827,-.143],[15.79,.569]].map(p=>point(pathFrame,...p)),...end])
// From both directions along the bend, up each front stair, through the
// narrower lane beside the closed gate and down to the two garage doors.
travel([[256.58,-716.252],[265,-716.973],[282.419,-716.763],[291.255,-716.79],
 [293.21,-715.662],[294.11,-714.466],[294.08,-700.23],[294.088,-650.38]],.139)
travel([[294.12,-702.5],[289.986,-702.49]],.583)
travel([[265.39,-716.993],[265.36,-712.606]],.477)
travel([[294.11,-672.694],[291.649,-672.81],[289.14,-674.034],[287.39,-674.166]],.273)
travel([[294.05,-676.317],[286.423,-677.817],[277.353,-677.715],[269.33,-677.629]],.149)
travel([[294.09,-696.31],[289.78,-696.29],[281,-696.127],[278.146,-695.783],[276.183,-695.273],
 [275.427,-694.899],[275.307,-690.355],[275.182,-685.34]],.143)
travel([[294.083,-652.431],[288.017,-652.436]],1.143)
travel([[294.081,-661.315],[289.102,-661.452],[278.697,-661.561],[270.827,-661.683]],.152)
// At the next pair of curb cuts the two paths go in opposite vertical
// directions. At the bottom of the ramp a closed grille stops movement.
travel([[223.322,-699.777],[228.773,-702.656],[237.792,-707.333],[245.97,-711.722],
 [249.605,-713.682],[253.34,-715.304],[256.58,-716.252]],.139)
travel([[236.67,-706.869],[236.645,-696.396]],1.524)
travel([[230.658,-706.121],[231.911,-703.671],[231.911,-696.114]],.139,-.944)
travel([[243.421,-713.252],[245.729,-708.555],[245.838,-700.882],[246.54,-694.831]],.139)
assert(g.height(231.91,-696.114)<-.871&&g.occupied(231.91,-695.35,.264))
assert(g.inside(247.58,-668.152)&&g.occupied(244.31,-666.971,.32))
assert(g.groundCuts.some(rows=>rows.some(([kind,p,...holes])=>
 kind===0&&inside(231.913,-698.379,p)&&holes.some(h=>inside(231.913,-698.379,h))
)),'Garage descent is covered by a terrain tile')
for(let p of [[244.312,-714.982],[229.57,-709.358],[236.647,-703.446],[245.74,-704.599],[299.7,-656.4],[299,-721],[299.6,-705.3],[299.8,-690.4],[299.3,-670.2],[265.2,-722.3],[291,-720.7],
 [294.36,-701.9],[294.16,-694.57],[287.66,-676.71],[377.07,-747.72],[367.55,-742.1],[345,-730.98],
 [383,-751],[390,-758],[409,-767],[384,-748],[373.31,-729.51],[500.72,-778.66],[434.52,-759.11]]){
 assert(!g.occupied(...p,.328),'Blocked street view at '+p)
}
for(let [x,z,u,v,w,d,wing,id]of g.aprons){
 if(!ids.includes(id))continue
 for(let a of [0,w-wing-.15,-w+wing+.15]){
  let h=0
  for(let j=0;j<19;j++){
   const k=d*j/19,H=g.height(x+a*u-v*k,z+a*v+u*k)
   assert(H>=h-.002&&H-h<.033,'Apron at '+[id,x,z,a,k,h,H])
   h=H
  }
  assert(h>.122)
 }
 aprons++
}
assert.equal(aprons,10)
const redwoods=data.t.filter(t=>t[0]>469&&t[0]<478&&t[1]>-717&&t[1]<-710&&t[3]>30)
assert.equal(redwoods.length,2)
assert(redwoods.every(t=>t[2]===4))
for(const [x,z,a,k,,y]of world.lotCars){
 if(x<249||x>537||z> -646||z< -852)continue
 const f=new Frame(null,x,z,a),[,w,,axles]=specs[k]
 for(let u of [-1,1])for(let v of [-1,1]){
  const p=point(f,u*axles/2,v*(w/2-.129))
  assert(Math.abs(y-g.height(...p))<.008,'Wheel height at '+p)
 }
 cars++
}
assert(cars>=83)

// Intersect triangles in their strongest projection. Shared edges and
// small float roundoff along mitres are allowed. Painted faces, caps and
// walk surfaces that occupy the same plane over an area are a failure.
const signed=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])
function commonArea(poly,clip){
 const dir=Math.sign(signed(...clip))
 for(let j=0;j<3;j++){
  const a=clip[j],b=clip[(j+1)%3],out=[]
  for(let i=0,k=poly.length-1;i<poly.length;k=i,i++){
   const p=poly[k],q=poly[i],x=signed(a,b,p)*dir,y=signed(a,b,q)*dir
   if((x>=0)!==(y>=0)){
    const t=x/(x-y)
    out.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])])
   }
   if(y>=0)out.push(q)
  }
  if(out.length<3)return 0
  poly=out
 }
 let area=0
 for(let i=1;i+1<poly.length;i++)area+=signed(poly[0],poly[i],poly[i+1])
 return Math.abs(area)*.5
}
function checkFaces(list,l){
 list.sort((a,b)=>a.x-b.x)
 for(let i=0;i<list.length;i++){
  const {id,n,verts,poly,X,y,Y}=list[i],a=verts[0]
  for(let j=i+1;j<list.length;j++){
   const t=list[j]
   if(t.x>=X)break
   if(t.y>=Y||t.Y<=y)continue
   if(Math.abs(t.n[0]*n[0]+t.n[1]*n[1]+t.n[2]*n[2])<.999985)continue
   const offPlane=p=>Math.abs((p[0]-a[0])*n[0]+(p[1]-a[1])*n[1]+(p[2]-a[2])*n[2])>.00021
   if(t.verts.some(offPlane))continue
   const area=commonArea(t.poly,poly)
   assert(area<=.00021,'Coplanar faces at '+[id,t.id,l,...a,area])
  }
 }
}
function surfaces(b,l,id,seen,groups){
 assert(b.vi>48&&b.ii%3===0)
 for(let i=0;i<5*b.vi;i++)assert(Number.isFinite(b.v[i]),'Invalid vertex on '+id)
 const point=k=>[b.v[k*5],b.v[k*5+1],b.v[k*5+2]]
 for(let i=0;i<b.ii;i+=3){
  const verts=[b.i[i],b.i[i+1],b.i[i+2]].map(point),[a,c,d]=verts
  const [x,y,z]=c.map((t,i)=>t-a[i]),[X,Y,Z]=d.map((t,i)=>t-a[i])
  const normal=[y*Z-z*Y,z*X-x*Z,x*Y-y*X],size=Math.hypot(...normal)
  assert(size>1e-9,'Flat triangle at '+[id,l,i])
  const key=[a.join(','),c.join(','),d.join(',')].sort().join('|')
  assert(!seen.has(key),'Repeated triangle at '+[id,l,i])
  seen.add(key)
  triangles++
  // Leaves, grass and cutout foliage can deliberately overlap.
  const m=b.n[b.i[i]*4+3]
  if((m>=25&&m<=35)||(m>=99&&m<=124)||size<.00042)continue
  const n=normal.map(t=>t/size),k=n.findIndex(t=>Math.abs(t)===Math.max(...n.map(Math.abs)))
  const u=(k+1)%3,v=(k+2)%3
  groups[k].push({id,n,verts,poly:verts.map(p=>[p[u],p[v]]),
   x:Math.min(a[u],c[u],d[u]),X:Math.max(a[u],c[u],d[u]),
   y:Math.min(a[v],c[v],d[v]),Y:Math.max(a[v],c[v],d[v])})
 }
}
setPrinter(()=>[0,0,1,1])
for(let l=0;l<3;l++){
 const seen=new Set(),groups=[[],[],[]]
 for(const site of willowApproach){
  assert.equal(localSites[site.id],site)
  assert(data.localSites.includes(site.id))
  const b=new Batch(),r=data.b.find(r=>r[0]===site.id)
  site.draw(b,r,l)
  site.extra?.({lotCars:[],nav:{rect(){},post(){}}},(x,z,draw,object)=>draw(b,object,l))
  surfaces(b,l,site.id,seen,groups)
 }
 for(const list of groups)checkFaces(list,l)
}
console.log({sites:ids.length,samples,aprons,cars,triangles})
