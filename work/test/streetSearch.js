// c++ -O3 -std=c++20 test/streetSearch.cpp -o build/checkStreet
// node test/streetSearch.js build/checkStreet
import '../mac/useCampus.mjs'
import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {targets} from '../src/directory.js'
import {World} from '../src/world.js'
import {Paths,streetSize} from '../src/walk.js'
import {streets} from '../mac/streets.mjs'

const cpu=process.argv[2]||'build/checkStreet'
const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const plan=new Paths(world.nav)
const graph=streets(plan),base=streetSize[0]*streetSize[1]
const words=a=>Buffer.from(Int32Array.from(a).buffer)
const b=[words([graph.length]),graph]
let cells=0,trips=0,lower=0
function check(id,goal){
 const ids=plan.streetNodes(id,goal)
 assert(ids?.length,'missing path '+[id,goal])
 b.push(words([ids.length,...ids]))
 cells+=ids.length
 trips++
 for(let i of ids)if(i>=base)lower++
}
const starts=['theatre','village','gates','paly','whole','lincoln','station','tunnel','alma'].map(name=>{
 const t=targets.find(v=>v.id===name)
 return [t.x,t.z]
})
if(globalThis.stanfordDistrict)starts.push([-475.908,-491.947],[-1059.86,-324.282])
const at=starts.map(t=>plan.anchor(t))
for(let i=0;i<at.length;i++)assert(at[i]!==null,'missing anchor '+starts[i])
for(let i=0;i<at.length;i++){
 for(let j=0;j<at.length;j++)if(i!==j)check(at[i],at[j])
}
assert(lower>500,'missing underpass cases')
execFileSync(cpu,[],{input:Buffer.concat(b)})
console.log('Matching native and JavaScript routes',{trips,cells,lower})
