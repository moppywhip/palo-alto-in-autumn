import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {setPrinter} from '../src/atlas.js'
import {checkCell} from '../src/verify.js'
import assert from 'node:assert/strict'
import {waverleyHouses} from '../src/waverley.js'
import {plant} from '../src/botany.js'
import {palm} from '../src/palms.js'
setPrinter(()=>[0,0,1,1])
const d=JSON.parse(readFileSync('geo/world.json')),w=new World(d,null)
const g=w.nav
let n=0
function walk(x,z,X,Z,step=.031){
 const count=Math.ceil(Math.hypot(X-x,Z-z)/step)
 for(let j=0;j<=count;j++){
  let u=x+(X-x)*j/count,v=z+(Z-z)*j/count
  assert(!g.occupied(u,v,.286)&&!g.inside(u,v),[u,v].join(','))
  n++
 }
}
for(let shift of [-.283,0,.283]){
 // The path through the gate and the path to the balcony steps.
 walk(349.17,684.539+shift,358.991,684.485+shift)
 walk(349.17,669.445+shift,358.19,669.445+shift)
 walk(349.244+shift,661.07,349.244+shift,694.736)
 walk(349.244+shift,694.736,350.784+shift,696.015-shift*.675)
 walk(350.784+shift,696.015-shift*.675,381.73,696.015-shift*.675)
}
for(let [x,z] of [[350.96,681.22],[350.86,690.184],[358,678.5],[350.89,685.611],[360.01,684.412],[360.124,669.394]])assert(g.occupied(x,z,.286)||g.inside(x,z),[x,z].join(','))
let t=d.t.find(a=>a[0]===358&&a[1]===678.5)
assert(t)
assert.deepEqual(plant(t,0).slice(2,4),[7,2])
let faces=0
for(let [id,draw] of waverleyHouses)for(let level of [0,1,2]){
 let b=w.batch
 b.vi=b.ii=0;b.growth=[]
 draw(b,d.b.find(a=>a[0]===id),level)
 assert(b.vi>100)
 assert(b.i.subarray(0,b.ii).every(i=>i<b.vi))
 assert(b.growth.every(Number.isFinite))
 checkCell({x:362,z:680,extra:0,k:id},b)
 faces+=b.ii/3
}
const b=palm(2,50641,2)
let near=0,tall=0
for(let i=0;i<b.vi;i++){
 if(b.n[4*i+3]!==126)continue
 let y=b.v[5*i+1]
 if(y<5.9)near++
 if(y>12.3)tall++
}
assert(near>500&&tall>300)
console.log({n,faces,near,tall})

