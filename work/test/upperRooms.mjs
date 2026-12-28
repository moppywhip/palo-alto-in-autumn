import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {upperPlan} from '../src/dormers.js'
import {World} from '../src/world.js'
import {inside} from '../src/mesh.js'
import {finishes} from '../src/houseform.js'

const city=JSON.parse(readFileSync('geo/world.json'))
new World(city,null)
let homes=0,windows=0,panes=0,profiles=0,samples=0
for(const b of city.b){
 if(b[1]>1||!b[10])continue
 const a=b[10],o=finishes(b),local=[]
 for(let j=0;j<a[2].length;j+=3)local.push([a[2][j],a[2][j+2],a[2][j+1]].map(s=>s*.001))
 let h=0
 for(const face of a[3]){
  const run=upperPlan(local,face,o)
  if(!run)continue
  profiles++
  const polygon=run.ring.flatMap(([x,y])=>[x,y])
  let last=run.lo
  for(let {x,w,sill,head,count} of run.openings){
   assert(x-w*.5-.103>last)
   assert(x+w*.5+.103<run.hi)
   assert(sill>2&&head>sill+.71&&head<21)
   for(let y of [sill-.116,sill,(sill+head)/2,head,head+.122])for(let i=0;i<=8;i++){
    let u=x+(w+.214)*(i/8-.5)
    assert(inside(u,y,polygon),JSON.stringify([b[0],u,y,polygon]))
    samples++
   }
   last=x+w*.5+.103
   panes+=count
   h++
  }
 }
 if([57458,51498,51544,51532].includes(b[0]))assert(h>0,'missing return on '+b[0])
 homes+=h>0;windows+=h
}
assert(homes>=460&&windows>2800)
console.log({homes,windows,panes,profiles,samples})
