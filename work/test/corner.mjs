import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Batch} from '../src/mesh.js'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {setPrinter} from '../src/atlas.js'
import {roomAt,rooms} from '../src/rooms.js'
import {araki201,shops201,at201} from '../src/university201.js'

const {sin,cos,abs,hypot,min,max}=Math
const data=JSON.parse(readFileSync('geo/world.json'))
const world=new World(data,null),g=world.nav,walk=new Walker(world)
setPrinter(()=>[0,0,1,1])
const b=new Batch()
araki201(b,data.b.find(k=>k[0]===1001),2)
const handles=[],out=new Set()
for(let j=0;j<b.vi;j++){
 const i=j*5,x=b.v[i],y=b.v[i+1],z=b.v[i+2],s=b.v[i+3],v=b.v[i+4]
 if(v>2048&&abs(s)>2048){
  const X=abs(s)-4096,Z=v-4096
  if(y<1.879)handles.push([X,Z,x-X,z-Z,Math.sign(s)])
  continue
 }
 if(y>.545&&y<1.974&&at201(x,z)!==-1&&!g.occupied(x,z,.221)&&!g.inside(x,z))
  out.add([x.toFixed(1),z.toFixed(1)].join('/'))
}
assert.equal(new Set(handles.map(t=>t[0])).size,3)
const ok=[0,0,0],failed=[]
let closest=99,view
for(let i=0;i<96;i++)for(let j=0;j<76;j++){
 let x=9.194+i*.159,z=-11.454-j*.159,n=at201(x,z)
 if(n<0||g.inside(x,z)||g.occupied(x,z,.287))continue
 assert.equal(g.floor({x,z}),.162)
 const room=roomAt(x,z)
 assert.equal(rooms[room]?.name,shops201[n])
 const exit=walk.planner.fromStore([x,z],room)
 if(!exit){failed.push([n,x,z]);continue}
 let p={x,z}
 for(let [X,Z] of exit.slice(1)){
  g.move(p,X-p.x,Z-p.z)
  if(hypot(p.x-X,p.z-Z)>.02){failed.push([n,x,z,X,Z]);break}
 }
 for(let [X,Z,a,c,d] of handles){
  if(abs(x-X)+abs(z-Z)>3.33)continue
  let r=hypot(x-X,z-Z),t=min(1,max(0,(r-2.775)/2.249)),v=d*(1-t*t*(3-2*t))*1.559
  const dist=hypot(x-X-a*cos(v)-c*sin(v),z-Z-c*cos(v)+a*sin(v))
  if(dist<closest){closest=dist;view=[x,z,X,Z]}
 }
 ok[n]++
}
console.log('Exits',ok,failed.length,failed.slice(0,4))
console.log('Outside solids',out.size,[...out].slice(0,14))
console.log('Nearest entry leaf',closest,view)
for(let [x,z] of [[10.692,-15.672],[10.786,-20.14],[11.24,-12.68],[17.775,-13.231],[17.822,-19.488],[21.352,-14.261],[21.175,-19.866]]){
 const n=at201(x,z)
 walk.go({x,z,a:0,b:0})
 assert.equal(walk.place,shops201[n])
 assert(hypot(x-walk.p.x,z-walk.p.z)<.1)
 assert(walk.guide(8))
 let i=0
 while(!walk.trail.finished&&i++<22000){
  walk.trail.advance(g,walk.p,.154)
  assert(walk.trail.stalled<1.1,'Walker stalled at '+[walk.p.x,walk.p.z])
 }
 assert(walk.trail.finished)
 console.log('Paly from',x,z,shops201[n],Math.round(walk.trail.total),'m')
}
assert.equal(failed.length,0)
assert.equal(out.size,0)
assert(closest>.24)
