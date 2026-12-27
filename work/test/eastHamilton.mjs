// Walk both old office entries, cross the narrow court to the shared
// parking area, and return to Hamilton via Lane 39.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {Batch,Frame,inside} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {specs} from '../src/motors.js'
import {sullivanCars} from '../src/eastHamilton550Parking.js'
import {parking524} from '../src/eastHamilton524.js'
import {clinicCars} from '../src/eastHamilton512.js'

const d=JSON.parse(readFileSync('geo/world.json'))
const {abs,hypot,atan2,round,ceil}=Math
const w=new World(d,null),g=w.nav,labels=new Set(),height=(x,z)=>g.floor({x,z})
setPrinter(id=>{labels.add(String(id));return [0,0,1,1]})
function buildingCheck(id,low,high){
 const r=d.b.find(a=>a[0]===id)
 assert(r,'missing Hamilton record '+id)
 assert.equal(d.b.filter(a=>a[0]===id).length,1)
 for(let l=0;l<3;l++){
  const b=new Batch()
  building(b,r,l)
  let h=-99
  for(let n=0;n<b.vi;n++){
   const x=b.v[5*n],y=b.v[5*n+1],z=b.v[5*n+2]
   assert(Number.isFinite(x+y+z))
   h=Math.max(h,y)
  }
  assert(h>=low&&h<=high,'roof '+[id,l,h])
 }
}
function checkLabels(list){
 for(let name of list)assert([...labels].some(a=>a.includes(name)),'unlettered '+name)
}
function checkParking(cars){
 for(let car of cars){
  const [x,z,a,k]=car
  assert(w.lotCars.some(([X,Z])=>abs(X-x)<.002&&abs(Z-z)<.002),'missing car at '+[x,z])
  assert(g.inside(x,z),'car collision at '+[x,z])
  const q=new Frame(null,x,z,a)
  const [L,W]=specs[k]
  for(let t of [-1,1])for(let s of [-1,1]){
   let [u,,v]=q.p(t*L*.49,0,s*W*.48)
   assert(!d.b.some(r=>inside(u,v,r[4])),'car into wall '+[x,z])
  }
 }
}
function checkCuts(id,n){
 const cuts=g.aprons.filter(a=>a[7]===id)
 assert.equal(cuts.length,n,'drive cuts '+id)
 for(let [x,z,u,v,W,D] of cuts){
  const low=g.height(x-.168*v,z+.168*u),high=g.height(x-(D-.03)*v,z+(D-.03)*u)
  assert(low<.091&&high>.117,'drive slope '+[id,x,z,low,high])
  for(let [X,Z,,k]of w.life.list){
   const dx=X-x,dz=Z-z
   if(abs(dz*u-dx*v)<2.7)assert(abs(dx*u+dz*v)>W+specs[k][0]/2,'car over driveway at '+[x,z,X,Z])
  }
 }
}
const player=new Walker(w),p=player.p,follow=player.follow,dt=1/60
follow.enabled=true
let samples=0,frames=0,visible=0
function walk(path,step=.066,film=true){
 let last=height(...path[0])
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[X,Z]=path[i]
  const n=ceil(hypot(X-x,Z-z)/.051)
  for(let j=0;j<=n;j++){
   let u=x+(X-x)*j/n,v=z+(Z-z)*j/n,y=height(u,v)
   assert(!g.occupied(u,v,.316)&&!g.inside(u,v),'blocked route at '+[u,v])
   assert(abs(y-last)<step,'high step at '+[u,v,last,y])
   samples++
   last=y
  }
 }
 if(!film)return
 for(let route of [path,path.slice().reverse()]){
  const [x,z]=route[0]
  player.go({x,z,a:0,b:-.023})
  for(let [X,Z] of route.slice(1)){
   p.a=atan2(Z-p.z,X-p.x)
   let n=round(hypot(X-p.x,Z-p.z)/(2.156*dt))
   for(let j=0;j<n+16;j++){
    player.stepFrame(dt,0,j<n?1:0,false,1,false)
    const q=follow.camera
    assert(follow.active&&q.y-height(q.x,q.z)>.617,'low camera '+[q.x,q.z,q.y])
    for(let k=1;k<=13;k++){
     const a=p.x+(q.x-p.x)*k/13,b=p.z+(q.z-p.z)*k/13
     assert(!g.occupied(a,b,.106),'camera crosses wall '+[a,b])
    }
    frames++
    if(follow.visibility>.95)visible++
   }
   assert(hypot(X-p.x,Z-p.z)<.229,'stuck '+[p.x,p.z,X,Z])
  }
 }
}
buildingCheck(57624,6.009,6.19)
buildingCheck(57625,6.71,6.81)
checkLabels(['512','518','Baywell Psychiatry Group','Neev','& Movement Disorder'])
checkParking(clinicCars)
checkCuts(57624,2)
walk([[520.31,150.447],[581.094,150.447]],.044,false)
walk([[543.738,150.397],[543.738,155.926]],.169)
walk([[556.961,150.397],[556.961,156.045]],.152)
walk([[549.981,150.397],[549.981,176.503],[565.341,176.503],[565.203,150.397]])
assert(height(543.738,155.926)>.8&&height(556.961,156.045)>.724)
buildingCheck(57626,14.122,14.411)
checkLabels(['524','Bain Capital Ventures'])
checkParking(parking524)
walk([[570.643,150.247],[570.643,154.069],[574.137,154.069]])
walk([[565.486,151.47],[565.486,185.657],[573.423,185.657],[573.423,175.399]])
walk([[565.486,185.657],[572.614,185.657],[572.614,196.777]])
buildingCheck(57594,17.696,17.817)
buildingCheck(57627,1.949,3.927)
buildingCheck(900550,3.5,4.184)
checkLabels(['SULLIVAN & CROMWELL LLP','550'])
checkCuts(57594,3)
checkParking(sullivanCars)
const campusCars=w.lotCars.filter(([x,z])=>x>582.2&&x<675&&z>151&&z<210&&!(x<596&&z>199))
assert.equal(campusCars.length,sullivanCars.length,'generated parking over surveyed bays')
for(let [x,z,a,k] of campusCars){
 const [L,D]=specs[k]
 const q=new Frame(null,x,z,a)
 for(let [X,Z,t,h,r,diameter] of d.t){
  const u=abs((X-x)*q.u+(Z-z)*q.v),v=abs((Z-z)*q.u-(X-x)*q.v)
  assert(u>L*.5+diameter*.5||v>D*.5+diameter*.5,'car amid trees '+[x,z,X,Z])
 }
}
// Both public sidewalks remain clear around the utility boxes. The
// approach through the former shed outline ends at the property fence.
walk([[582.242,150.435],[674.457,150.435],[675.127,151.728],[675.127,211.258]],.05,false)
walk([[636.454,150.435],[636.454,154.701]])
walk([[675.127,163.831],[669.513,163.831]],.13)
walk([[592.789,148.86],[592.789,182.616],[606.441,182.616],[606.441,202.749],[676.797,202.749]])
walk([[606.441,182.616],[675.127,182.616]])
walk([[636.484,182.616],[636.484,173.486]],.13)
walk([[647.654,182.616],[647.654,174.971],[636.484,174.971]],.059)
walk([[599.791,225.191],[599.791,211.146]])
assert(height(636.484,173.486)>.739&&height(669.513,163.831)>.63,'side and back entry heights')
assert(visible>frames*.905)
console.log({samples,frames,visible})
