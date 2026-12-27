import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {specs} from '../src/motors.js'
import {setPrinter} from '../src/atlas.js'
import {villagePos,villageLocal} from '../src/villagePlan.js'
import {washCars,washCorner} from '../src/westEncWash.js'
import {westShops} from '../src/westShops.js'

setPrinter(()=>[0,0,1,1])
const data=JSON.parse(readFileSync('geo/world.json')),world=new World(data,null),nav=world.nav
let samples=0,metres=0,cars=0,facades=0,triangles=0
const mesh=new Batch(10000)
function pos(x,z){return villageLocal(x,z).map(v=>v.toFixed(3)).join(',')}
function bounds(x,z,a,X,Z){
 const u=Math.cos(a),v=Math.sin(a)
 return {x,z,u,v,x0:Math.min(x,X)-.51,z0:Math.min(z,Z)-.51,x1:Math.max(x,X)+.51,z1:Math.max(z,Z)+.51}
}
function walk(name,pts){
 let seg=[]
 for(let i=0;i<pts.length-2;i+=2){
  const [x,z]=villagePos(pts[i],pts[i+1]),[X,Z]=villagePos(pts[i+2],pts[i+3])
  const a=Math.atan2(Z-z,X-x),d=Math.hypot(X-x,Z-z),n=Math.ceil(d*18)
  metres+=d
  for(let s of [1,-1]){
   let p=s===1?{x,z}:{x:X,z:Z},y=nav.floor(p)
   for(let j=0;j<=n;j++){
    const t=s===1?j/n:1-j/n,U=x+(X-x)*t,V=z+(Z-z)*t
    nav.move(p,U-p.x,V-p.z)
    const h=nav.floor(p)
    if(Math.abs(h-y)>.181||Math.hypot(U-p.x,V-p.z)>.003||nav.inside(U,V)||nav.occupied(U,V,.298))assert.fail(name+' blocked '+pos(U,V)+' at height '+h)
    samples++
    y=h
   }
  }
  seg.push({...bounds(x,z,a,X,Z),name,d})
 }
 return seg
}
// Polygon clipping lets the walking test also catch a low planter or
// overhanging sign which has been missed by the collision survey.
function hits(tri,x,z,X,Z,y,Y){
 let p=tri
 for(let [axis,k,h]of [[1,1,y],[1,-1,-Y],[0,1,x],[0,-1,-X],[2,1,z],[2,-1,-Z]]){
  let q=[]
  for(let i=0;i<p.length;i++){
   let a=p[i],b=p[(i+1)%p.length],r=k*a[axis]-h,t=k*b[axis]-h
   if(r>=0)q.push(a)
   if(r*t<0)q.push(a.map((v,i)=>v+(b[i]-v)*r/(r-t)))
  }
  if(!q.length)return false
  p=q
 }
 return true
}
function vehicles(list){
 for(const [x,z,a,type,,h]of list){
  const [l,d]=specs[type]
  assert(nav.inside(x,z),'Vehicle outside solids at '+pos(x,z))
  assert(world.lotCars.some(r=>r[0]===x&&r[1]===z&&r[5]===h),'Missing car at '+pos(x,z))
  if(h<1)assert(Math.abs(nav.floor({x,z})+.004-h)<.001,'Ground mismatch at '+pos(x,z))
  for(let [X,Z,b,i,,H]of world.life.list){
   const dx=X-x,dz=Z-z
   if((!dx&&!dz)||Math.abs((H??.137)-h)>2.17||Math.hypot(dx,dz)>6)continue
   const [L,D]=specs[i],co=Math.abs(Math.cos(b-a)),si=Math.abs(Math.sin(b-a))
   if(Math.abs(dx*Math.cos(a)+dz*Math.sin(a))<(l+L*co+D*si)*.5+.063&&Math.abs(dx*Math.sin(a)-dz*Math.cos(a))<(d+D*co+L*si)*.5+.063&&Math.abs(dx*Math.cos(b)+dz*Math.sin(b))<(L+l*co+d*si)*.5+.063&&Math.abs(dx*Math.sin(b)-dz*Math.cos(b))<(D+d*co+l*si)*.5+.063)assert.fail('Two cars overlap at '+pos(x,z)+' and '+pos(X,Z))
  }
 }
 return list.map(([x,z,a,t,,y])=>({...bounds(x,z,a,x,z),x0:x-3.12,z0:z-3.12,x1:x+3.12,z1:z+3.12,y,dim:specs[t],tires:0}))
}
function check(set,park,points){
 const routes=points.flatMap(([k,...pts])=>walk(k,pts)),objects=vehicles(park)
 cars+=objects.length
 facades+=Object.keys(set).length
 for(let level=0;level<3;level++){
  for(let v of objects)v.tires=0
  for(let key of Object.keys(set)){
   const r=data.b.find(r=>r[0]===+key)
   assert(r&&westShops[key]===set[key],'Unwired id '+key)
   mesh.vi=mesh.ii=0
   westShops[key](mesh,r,level)
   const {v,i,ii}=mesh
   triangles+=ii/3
   for(let j=0;j<ii;j+=3){
    let a=i[j]*5,b=i[j+1]*5,c=i[j+2]*5
    const t=Math.min(v[a+1],v[b+1],v[c+1]),T=Math.max(v[a+1],v[b+1],v[c+1])
    const x=Math.min(v[a],v[b],v[c]),X=Math.max(v[a],v[b],v[c]),z=Math.min(v[a+2],v[b+2],v[c+2]),Z=Math.max(v[a+2],v[b+2],v[c+2])
    if(!Number.isFinite(x+X+z+Z+t+T))assert.fail('Bad triangle at '+key)
    if(T<.124)continue
    const along=q=>[a,b,c].map(k=>[(v[k]-q.x)*q.u+(v[k+2]-q.z)*q.v,v[k+1],(v[k+2]-q.z)*q.u-(v[k]-q.x)*q.v])
    if(t<1.987&&T>.353)for(let s of routes){
     if(x>s.x1||X<s.x0||z>s.z1||Z<s.z0)continue
     if(hits(along(s),-.18,-.182,s.d+.18,.182,.353,1.987))assert.fail(key+' clips '+s.name+' near '+pos(v[a],v[a+2])+' at '+[t,T,level])
    }
    for(let q of objects){
     const [L,W,H,B]=q.dim,h=q.y
     if(T<h-.007||t>h+H||x>q.x1||X<q.x0||z>q.z1||Z<q.z0)continue
     const p=along(q)
     if(hits(p,.023-L/2,.023-W/2,L/2-.023,W/2-.023,h+.134,h+H-.036))assert.fail('Vehicle at '+pos(q.x,q.z)+' clips '+key+' at '+pos(v[a],v[a+2])+' height '+[t,T,level])
     if(Math.abs(t-h+.004)<.001&&Math.abs(T-t)<.001)for(let k=0;k<4;k++){
      let u=B*(k&1?.5:-.5),w=W*(k&2?.436:-.436)
      if(hits(p,u-.003,w-.003,u+.003,w+.003,h-.006,h-.002))q.tires|=1<<k
     }
    }
   }
  }
  for(let v of objects)assert.equal(v.tires,15,'Wheels over unsupported area at '+pos(v.x,v.z))
 }
}
check(washCorner,washCars,[
 ['Encina side of Auto Pride',-30,-67,15,-67],
 ['El Camino entrance',-31,-65,-28.54,-53.7,-27.71,-47.4,-22.24,-41.727,-16.648,-42.342],
 ['Tunnel to the shop',-20.3,-45.6,-17.8,-45.82,-16,-46.7,-7.91,-51.337,-1.926,-51.255],
 ['Under the slatted canopy',-3.619,-51.688,3.112,-51.613,5.648,-51.425,8.417,-51.461,11.281,-51.42,11.297,-52.38],
 ['Village to the cashier',17.104,-41.938,16.761,-51.361,9.271,-51.46],
 ['End of the tunnel',17.346,-33.7,16.82,-52.143,16.995,-56.524,18.936,-57.132,19.535,-64,18.712,-68],
 ['Service lane',-12,-33.17,18,-33.041,21.267,-33.278],
 ['South of service hedge',-12,-29,-5,-28.754,17.266,-28.473]
])
console.log(facades+' buildings, '+cars+' parked vehicles supported, '+Math.round(metres)+' m walked in both directions, '+samples+' samples and '+triangles+' triangles checked')

