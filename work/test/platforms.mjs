import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Paths} from '../src/walk.js'
import {passageAt,isOver} from '../src/under.js'
import {trailX} from '../src/trackWalk.js'
const data=JSON.parse(readFileSync('geo/world.json'))
const w=new World(data,null),g=w.nav

// Each row is a possible origin or destination, including pairs at
// different levels in one map square. Check every directed path.
const testPoints=[
 [36.22,-10.21],[-379,5.37],[-378,16.32,true],[-234,4.21],[-233.1,16.1,true],[-203.57,-32.1,true],[-236.621,9.135,true],
 [-198.454,2.351],[-203.57,6],[-227,58],[-198.225,418.9,true],[trailX(412),412],[trailX(891),891],[-188,901,true],
 [-476,37.08],[-281.23,45.382],[-271.441,-154.382],[-473,953],[-316.777,842],[-472.984,698.819],[-237.01,-170.062],[-228.22,-50.523],[-203.13,51.12],[-219.602,-111.463,true],[-234.196,-97.365],[-199.646,-119,true],[-201.924,-100.459],[-195.562,-112.89],[-196.7,-53.435],[-228.13,-123,true]
]
const pos=([x,z,k])=>{
 const cut=k||!isOver(x,z)?passageAt(x,z):null
 return {x,z,a:0,b:0,cut,under:!!cut}
}
const pp=new Paths(g)
pp.prepare()

let lines=0,ticks=0,largest=0
for(const [i,a]of testPoints.entries()){
 for(const [j,b]of testPoints.entries()){
  if(i===j)continue
  const p=pos(a),to=pos(b),guide=pp.build(p,to)
  const detail=()=>i+' to '+j+' at '+p.x+', '+p.z
  if(!guide)assert.fail('No route '+detail())
  let dy=0
  for(let k=0;k<38000&&!guide.finished&&guide.stalled<.516;k++){
   const y=g.floor(p)
   guide.advance(g,p,.167)
   const change=Math.abs(g.floor(p)-y)
   if(change>.209)assert.fail('Jump '+change+' on '+detail())
   dy=Math.max(dy,change)
   ticks++
  }
  if(!guide.finished||Math.hypot(p.x-to.x,p.z-to.z)>.081||!!p.cut!==!!to.cut)
   assert.fail('Wrong arrival '+detail())
  largest=Math.max(largest,dy)
  lines++
 }
}
console.log({layers:pp.cells.length,lines,ticks,largest})
