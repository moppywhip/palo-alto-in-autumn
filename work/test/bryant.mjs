import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Frame} from '../src/mesh.js'
import {historic} from '../src/bryant.js'
import assert from 'node:assert/strict'
const data=JSON.parse(readFileSync('geo/world.json')),w=new World(data,null)
const g=w.nav
for(let id in historic){
 const b=data.b.find(b=>b[0]===+id)
 assert.equal(b[1],0)
 for(let l=0;l<3;l++){
  let m=w.batch;m.vi=m.ii=0
  historic[id](m,b,l)
  assert(m.ii>200)
  assert(m.v.subarray(0,m.vi*5).every(Number.isFinite))
 }
}
function lane(f,a,b,n=250){
 let bad=[]
 for(let i=0;i<=n;i++){
  let t=i/n
  const [x,,z]=f.p(a[0]+(b[0]-a[0])*t,0,a[1]+(b[1]-a[1])*t)
  if(g.occupied(x,z,.293))bad.push([x.toFixed(2),z.toFixed(2)])
 }
 if (bad.length)console.log('obstruction',a,b,bad[0],bad.at(-1))
 return bad.length
}
const corner=new Frame(null,191.611,722.906,Math.PI*.5+.0213)
assert.equal(lane(corner.sub(-1.406,6.83,-.316),[0,4.599],[0,-4.09]),0)
for(let x of [162.97,178.86])assert.equal(lane(new Frame(null),[x,713],[x,794],810),0)
console.log('Checked',Object.keys(historic).length,'Bryant houses, 3 levels of detail, entrance path through Addison hedge and both sidewalks.')
