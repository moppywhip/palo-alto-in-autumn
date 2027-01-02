import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {roadStrip} from '../src/traffic.js'
import {roadProjection} from '../src/roadProjection.js'

// Compare every offset, including the selected side of a bend, to the
// original full search. Adjacent groups can have the same nearest point.
let samples=0
function check(spans){
 const find=roadProjection(spans)
 for(let a of spans){
  for(let f of [0,.047,.5,.999,1])for(let d of [-125,-20,-19.0001,-19,0,18.9999,20,75]){
   const X=a.x+a.length*f*a.u-a.v*d,Z=a.z+a.length*f*a.v+a.u*d
   let best=1e12,t=0,s=0
   for(const b of spans){
    const x=X-b.x,z=Z-b.z,axis=x*b.u+z*b.v,side=z*b.u-x*b.v
    const p=Math.min(b.length,Math.max(0,axis)),err=side*side+(axis-p)**2
    if(err<best){best=err;t=b.lo+p;s=side}
   }
   const h=Math.sqrt(best),expected=[t,s,h]
   assert.deepEqual(find(X,Z),expected)
   const near=find(X,Z,20)
   if(h<20)assert.deepEqual(near,expected)
   else assert.equal(near[2],20)
   samples++
  }
 }
}
const data=JSON.parse(readFileSync('geo/world.json'))
for(const [name,along] of [['University Avenue',true],['Emerson Street',false],['Alma Street',false],['El Camino Real',false]]){
 const street=roadStrip(data,name,along,-500,2900)
 assert(street.spans.length>0)
 check(street.spans)
}
// A closed loop with the same centre-line point in several groups.
check(Array.from({length:80},(_,i)=>({x:i%2?12:0,z:0,u:i%2?-1:1,v:0,lo:i*12,length:12})))
console.log(samples,'full and pedestrian-range projections agree')
