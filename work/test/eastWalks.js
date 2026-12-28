// Shared first- and third-person route checks. Run the site tests from work/.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {Batch,Frame,inside} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {specs} from '../src/motors.js'

const d=JSON.parse(readFileSync('geo/world.json'))
const {abs,hypot,atan2,round,ceil}=Math
const w=new World(d,null),g=w.nav,labels=new Set(),height=(x,z)=>g.floor({x,z})
setPrinter(id=>{labels.add(String(id));return [0,0,1,1]})
function buildingCheck(id,low,high,clear=[],minX=-Infinity){
 const r=d.b.find(a=>a[0]===id)
 assert(r,'missing building record '+id)
 assert.equal(d.b.filter(a=>a[0]===id).length,1)
 for(let l=0;l<3;l++){
  const b=new Batch()
  building(b,r,l)
  for(let path of clear)headroom(b,...path)
  let h=-99
  for(let n=0;n<b.vi;n++){
   const x=b.v[5*n],y=b.v[5*n+1],z=b.v[5*n+2]
   assert(Number.isFinite(x+y+z))
   if(x>minX)h=Math.max(h,y)
  }
  assert(h>=low&&h<=high,'roof '+[id,l,h])
 }
}
// Sweep a vertical slice through the actual triangles as well as the
// nav mesh. A wall through a flight of stairs can otherwise go unnoticed.
function headroom(b,x,low,high){
 const V=b.v,I=b.i
 for(let i=0;i<b.ii;i+=3){
  const line=[]
  for(let j=0;j<3;j++){
   const a=I[i+j]*5,c=I[i+(j+1)%3]*5
   if((V[a]>x)===(V[c]>x))continue
   const t=(x-V[a])/(V[c]-V[a])
   line.push([V[a+2]+t*(V[c+2]-V[a+2]),V[a+1]+t*(V[c+1]-V[a+1])])
  }
  if(line.length<2)continue
  const [[u,y],[v,Y]]=line
  const n=Math.ceil(Math.hypot(u-v,y-Y)/.081)||1
  for(let j=0;j<=n;j++){
   let z=u+(v-u)*j/n
   if(z<low||z>high)continue
   let gap=y+(Y-y)*j/n-height(x,z)
   assert(gap<.192||gap>1.914,'mesh obstructs route '+[x,z,gap])
  }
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
function report(){
 assert(visible>frames*.904)
 console.log({samples,frames,visible})
}
export {d,w,g,height,buildingCheck,checkLabels,checkParking,checkCuts,walk,report}
