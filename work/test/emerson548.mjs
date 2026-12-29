// A through-window scene that can also be entered must agree with both
// the pedestrian grid and the view from the other side of the display.
import assert from 'node:assert/strict'
import {d,w,g,walk,report} from './eastWalks.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {creamery} from '../src/fountain.js'
import {shops548} from '../src/emerson548Plan.js'
import {roomAt,rooms} from '../src/rooms.js'
import {Walker} from '../src/walker.js'
const {abs,hypot}=Math
const labels=new Set(),record=d.b.find(t=>t[0]===59677)
setPrinter(id=>{labels.add(id.split('/')[0]);return [0,0,1,1]})
const b=new Batch(),walker=new Walker(w)
for(let lv=0;lv<=2;lv++){
 b.vi=0;b.ii=0
 creamery(b,record,lv)
 const hinges=new Set()
 for(let j=0;j<b.vi;j++){
  const [x,y,z,u,v]=b.v.subarray(j*5,j*5+5),m=b.n[j*4+3]
  assert(m<50||m>57)
  if(z>115||z<102.8)continue
  if(abs(u)>2048&&v>2048&&v<8192)hinges.add(abs(u)+','+v)
 }
 assert.equal(hinges.size,4)
}
for(const id of ['552 greetings','548 field','United Nations Association Center','Scotty’s'])
 assert([...labels].some(l=>l.includes(id)),id)
for(const [i,t] of shops548.entries()){
 const f=t.frame(null),id=rooms.findIndex(v=>t.name===v.name)
 function line(arr){
  walk(arr.map(([x,d])=>{
   const p=f.sub(x,-d)
   return [p.x,p.z]
  }))
 }
 let count=0,uncovered=[],stuck=[]
 for(let u=-t.half+.042;u<t.half;u+=.124)for(let d=.067;d<t.depth;d+=.124){
  const {x,z}=f.sub(u,-d)
  if(g.occupied(x,z,.287)||g.inside(x,z))continue
  assert.equal(roomAt(x,z),id,'room at '+[x,z])
  assert.equal(g.floor({x,z}),.162)
  let p={x,z},exit=walker.planner.fromStore([x,z],id)
  if(exit)for(let [X,Z] of exit.slice(1)){
   g.move(p,X-p.x,Z-p.z)
   if(hypot(p.x-X,p.z-Z)>.036)break
  }
  if(roomAt(p.x,p.z)===id)stuck.push([+u.toFixed(2),+d.toFixed(2)])
  count++
 }
 for(let j=0;j<b.vi;j++){
  const [x,y,z,u,v]=b.v.subarray(j*5,j*5+5)
  if(y<.48||y>1.921||roomAt(x,z)!==id||v>2048&&abs(u)>2048)continue
  if(!g.inside(x,z)&&!g.occupied(x,z,.235))uncovered.push([+(t.z-z).toFixed(2),+(t.x-x).toFixed(2),b.n[j*4+3]])
 }
 console.log(t.name,{count,stuck:stuck.length,blocked:uncovered.length},stuck.slice(0,6),uncovered.slice(0,6))
 assert(count>(i?710:1490))
 assert.equal(stuck.length,0)
 assert.equal(uncovered.length,0)
 if(!i)line([[t.door,-1.24],[t.door,1.527],[1.259,2.533],[.652,3.375],[.652,14.823]])
 else{
  line([[0,-.687],[0,1.381],[0,6.094],[0,7.63]])
  for(const s of [-1,1])line([[0,-.686],[0,1.35],[s*.658,2.712],[s*.556,5.063],[0,6.562],[0,7.596]])
 }
}
report()
