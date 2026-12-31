// Routes and direct mesh measurements for the blocks from the Sherman
// lots to the Sheridan condominium courts. Coordinates are in the Ash frame.
import assert from 'node:assert/strict'
import {Frame} from '../src/mesh.js'
import {specs} from '../src/motors.js'
import {cal,local} from '../src/calBirchPlan.js'

export function survey(data,world){
 const f=cal(null),g=world.nav
 let steps=0
 const where=({x,z})=>local(x,z).map(t=>+t.toFixed(3))
 function travel(points,start){
  const q=f.sub(...points[0]),p=start||{x:q.x,z:q.z}
  if(!start)g.stream.spawn(p,false)
  for(let [u,v]of points.slice(1)){
   const {x,z}=p,end=f.sub(u,v),n=Math.ceil(Math.hypot(end.x-x,end.z-z)/.061)
   const du=(end.x-x)/n,dv=(end.z-z)/n
   for(let j=1;j<=n;j++){
    const y=g.floor(p)
    g.move(p,du,dv)
    const h=g.floor(p)
    assert(Math.hypot(p.x-x-j*du,p.z-z-j*dv)<.021,'Blocked at '+where(p)+' toward '+[u,v])
    assert(Math.abs(y-h)<.178,'Step at '+[where(p),y,h])
    steps++
   }
  }
  return p
 }
 function both(points){
  for(let path of [points,points.slice().reverse()])assert(!travel(path).deck)
 }
 // Check every tire against the grade, including crossfalls in the lot.
 function parked(sites,count){
  const lotCars=[]
  for(const site of sites)site.extra?.({lotCars})
  assert.equal(lotCars.length,count)
  function radius(k,a){
   const [w,d]=specs[k]
   return (w*Math.abs(Math.cos(a))+d*Math.abs(Math.sin(a)))*.5
  }
  const xs=lotCars.map(c=>c[0]),zs=lotCars.map(c=>c[1])
  const x0=Math.min(...xs)-5,x1=Math.max(...xs)+5,z0=Math.min(...zs)-5,z1=Math.max(...zs)+5
  const trees=data.t.filter(([x,z])=>x>=x0&&x<=x1&&z>=z0&&z<=z1)
  for(const [x,z,a,k,color,y]of lotCars){
   const same=world.lotCars.filter(c=>Math.hypot(c[0]-x,c[1]-z)<.194)
   assert.equal(same.length,1,'Parking conflict at '+where({x,z}))
   assert(g.inside(x,z)||g.occupied(x,z,.289),'Unblocked car at '+where({x,z}))
   // A separating axis must exist between every pair of nearby chassis.
   const [length,w,,run]=specs[k],q=new Frame(null,x,z,a)
   for(const other of world.lotCars){
    if(other===same[0])continue
    const [X,Z,b,m,,Y]=other,dx=X-x,dz=Z-z
    if(Math.abs(dx)>6||Math.abs(dz)>6||Math.abs(y-Y)>2)continue
    const clear=[a,b,a+Math.PI*.5,b+Math.PI*.5].some(t=>
     Math.abs(dx*Math.cos(t)+dz*Math.sin(t))>radius(k,a-t)+radius(m,b-t))
    assert(clear,'Cars overlap at '+[where({x,z}),where({x:X,z:Z})])
   }
   for(let [X,Z,,,,diameter]of trees){
    const dx=X-x,dz=Z-z
    if(Math.abs(dx)>5||Math.abs(dz)>5)continue
    const u=Math.max(0,Math.abs(q.u*dx+q.v*dz)-length*.5)
    const v=Math.max(0,Math.abs(q.u*dz-q.v*dx)-w*.5)
    assert(Math.hypot(u,v)>diameter*.5,'Tree at '+where({x:X,z:Z})+' meets car at '+where({x,z}))
   }
   for(const s of [-1,1])for(const t of [-1,1]){
    const [X,,Z]=q.p(s*run/2,0,t*(w/2-.121))
    assert(Math.abs(y-g.height(X,Z))<.008,'Tire height at '+[where({x:X,z:Z}),y,g.height(X,Z)])
   }
  }
  return lotCars
 }
 let contacts=0
 function foot(b,x,z,level){
  const pt=f.sub(x,z),h=level??g.floor(pt),v=b.v
  let support=false
  for(let j=0;j<b.ii;j+=3){
   const k=b.i[j]*5,n=b.i[j+1]*5,m=b.i[j+2]*5
   const X=v[k]-pt.x,Z=v[k+2]-pt.z,U=v[n]-pt.x,V=v[n+2]-pt.z,u=v[m]-pt.x,r=v[m+2]-pt.z
   const a=U*r-V*u,c=u*Z-r*X,d=X*V-Z*U
   if(Math.min(a,c,d)<0&&Math.max(a,c,d)>0)continue
   if(Math.abs(a+c+d)<1e-9)continue
   const y=(v[k+1]*a+v[n+1]*c+v[m+1]*d)/(a+c+d)
   if(Math.abs(y-h)<.006)support=true
   assert(y<h+.012||y>h+1.82,'Obstruction at '+[x,z,y,h])
  }
  assert(support,'Missing floor at '+[x,z,h])
  contacts++
 }
 return {where,travel,both,parked,foot,get steps(){return steps},get contacts(){return contacts}}
}
