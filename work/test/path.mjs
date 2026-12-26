import {readFileSync} from 'node:fs'
import {Grounds} from '../src/grounding.js'
import {Paths,scenicStops} from '../src/walk.js'
import {landmarks} from '../src/landmarks.js'
const data=JSON.parse(readFileSync('geo/world.json'))
const g=new Grounds(data),w={data,nav:g,light:{add(){}}}
landmarks(w,()=>{})
const planner=new Paths(g)
let start={x:33,z:-10.93,cut:null},goal={id:'paly',x:-491.5,z:954.31,a:.15,b:.19}
console.time('raster');planner.prepare();console.timeEnd('raster')
for(const [x,z] of scenicStops)if(g.occupied(x,z,.37,true))console.log('blocked',x,z)
for(let from of [start,{x:435,z:10},{x:295,z:693},{x:178.6,z:461},{x:252,z:1254},{x:679,z:-252},{x:-563,z:49},{x:-419,z:763}]){
 console.time('build')
 let trail=planner.build(from,goal,true)
 console.timeEnd('build')
 if(!trail){console.log('no path',from);continue}
 const p={...from};let i=0,lo=0,areas=new Set,grades={},hits=0
 while(!trail.finished&&i++<25000){
  let before=trail.at
  trail.advance(g,p,.187)
  const s=g.floor(p)
  lo=Math.min(lo,s)
  let k=g.skin(p.x,p.z)
  grades[k]=(grades[k]||0)+1
  if(i%11===0)areas.add(g.here(p))
  if(trail.stalled>1.44){
   console.log('Stuck',p,trail.at,trail.index,trail.line.slice(trail.index-1,trail.index+4));break
  }
 }
 console.log('walk',Object.values(from).slice(0,2),trail.line.length,Math.round(trail.total),trail.finished,Math.round(lo*10)/10)
 if(from===start){
  console.log('through',...areas,grades)
  console.log(trail.line.map(([x,z])=>[Math.round(x),Math.round(z)].join(',')).join(' ').slice(0,990))
 }
}
