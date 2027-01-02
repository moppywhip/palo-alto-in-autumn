// Test the composition in open space independently of the native mesh
// sweep. The latter uses the same chair positions via --print.
import assert from 'node:assert/strict'
import {Service,diningSeats,starSeats,odoriSeats,cohoSeats} from '../src/dining.js'
import {Follow} from '../src/follow.js'

const {sin,cos,tan,abs,PI}=Math
function check(cam,x,y,z,id){
 const dx=x-cam.x,dy=y-cam.y,dz=z-cam.z
 const horizontal=cos(cam.a)*dx+sin(cam.a)*dz
 const depth=horizontal*cos(cam.b)+dy*sin(cam.b)
 const scale=depth*tan(cam.fov*PI/360)
 const X=(-sin(cam.a)*dx+cos(cam.a)*dz)/scale
 const Y=(dy*cos(cam.b)-horizontal*sin(cam.b))/scale
 assert(depth>.4&&abs(X)<1.18&&abs(Y)<.99,id+' outside portrait at '+[X,Y])
}
const all=[]
globalThis.cameraLimit=()=>1
try{
 for(const q of [...diningSeats,...starSeats,...odoriSeats,...cohoSeats]){
  const {id,approach,plate}=q.table
  all.push([id,...approach,q.center,q.location])
  for(const fov of [46,60,86])for(const time of [0,1.8,3.6]){
   const service=new Service(),v=service.sit(q,fov)
   const follow=new Follow({service,p:{x:v.x,z:v.z,a:q.center},g:{floor:()=>q.base},seat:v})
   if(time){
    assert(service.order(v,1))
    service.advance(time,v,v)
   }
   Object.assign(v,{focus:null,orbiting:true,b:-.131,a:q.center})
   service.camera(v,1/60,false,fov)
   // A cold jump can arrive before the collision mesh. Retry the
   // shoulder choice, including the service angle, as soon as it's ready.
   follow.w.world={}
   Object.assign(follow.w.g,{occupied:()=>false,height:()=>q.base})
   globalThis.cameraLimit=()=>-1
   follow.solve(1/60,true)
   assert(v.orbit==null,id+' waiting for nearby walls')
   globalThis.cameraLimit=()=>1
   const eye=follow.solve(1/60,true)
   assert(Number.isFinite(v.orbit),id+' found an unobstructed shoulder')
   assert.equal(follow.visibility,1)
   check(eye,q.x,q.y+.121,q.z,id+' head')
   check(eye,plate.x,plate.y,plate.z,id+' plate')
  }
 }
}finally{delete globalThis.cameraLimit}
assert.equal(all.length,27)
if(process.argv.includes('--print'))console.log(JSON.stringify(all))
