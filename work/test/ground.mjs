import {readFileSync} from 'node:fs'
import {Grounds} from '../src/grounding.js'
import {portals} from '../src/under.js'
const data=JSON.parse(readFileSync('geo/world.json'))
console.time('make nav')
const g=new Grounds(data)
console.timeEnd('make nav')
console.log('obstacles',g.barriers.length,'areas',g.caps.size)
const r=v=>Math.round(v*100)/100
for(let cut of portals)for(let side of [-1,1]){
 let [x,z]=cut.pos(cut.length+2,side*8.471),p={x,z},lo=2,max=0,y=g.floor(p)
 for(let i=0;i<cut.length+10;i+=.149){
  g.move(p,-.149*cut.U,-.149*cut.V)
  const h=g.floor(p)
  max=Math.max(max,Math.abs(y-h));lo=Math.min(lo,h);y=h
 }
 console.log(cut.street,side,cut.local(p.x,p.z).map(r),r(lo),r(max),!!p.cut)
}
for(let x of [-164.21,-181.89])for(let cut of portals){
 let z=cut.pos(cut.at(x),0)[1],p={x,z:z-21},min=g.floor(p)
 for(let i=0;i<44;i+=.17){
  g.move(p,0,.17)
  min=Math.min(min,g.floor(p))
 }
 console.log('Alma',x,r(z),r(p.z-z),r(min),p.cut)
}
