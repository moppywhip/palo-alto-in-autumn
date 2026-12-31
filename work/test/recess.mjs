import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {house} from '../src/house.js'
import {entry,finishes} from '../src/houseform.js'
import {setPrinter} from '../src/atlas.js'
import {recess} from '../geo/recess.js'
import {surface} from './surface.js'
import {websterHomes} from '../src/websterHomes.js'
import {lincolnHomes} from '../src/lincoln.js'
import {eastHomes} from '../src/eastHomes.js'
import {ramonaCornerHomes} from '../src/ramonaCorner.js'
import {ramonaAddisonHomes} from '../src/ramonaAddison.js'
import {waverleyHouses} from '../src/waverley.js'
import {historic} from '../src/bryant.js'
import {bryantNorth} from '../src/bryantNorth.js'

setPrinter(()=>[0,0,1,1])
const d=JSON.parse(readFileSync('geo/world.json'))
const w=new World(d,null),b=w.batch
let stoops=0,porches=0,lobbies=0,rays=0


for(const row of d.b){
 const id=row[0]
 if(!recess[id]||!row[11]?.[3]||row[11][6])continue
 if(websterHomes[id]||lincolnHomes[id]||ramonaAddisonHomes[id]||ramonaCornerHomes[id]||eastHomes[id]||waverleyHouses.has(id)||historic[id]||bryantNorth[id]||id===57509)continue
 const a=entry(null,row,finishes(row))
 if(!a.stoop&&!a.recess)continue
 const {f,top,dx,width,px}=a
 assert(!a.cover&&a.door)
 if(a.stoop){
  assert(a.d<=.716&&a.d>=.269)
  stoops++
 }else{
  assert(Math.abs(px)+width*.5<=a.w*.5+.001)
  assert(a.ceiling-top>2.4)
  assert(width*.5-Math.abs(dx-px)>1.01)
  if(a.lobby)lobbies++
  else porches++
 }
 for(const level of [0,1,2]){
  b.vi=b.ii=0
  house(b,row,level)
  for(const u of [-.278,.105,.266]){
   const z=surface(b,f,dx+u,top+1.129)
   assert(Math.abs(z+(a.recess||0)-.196)<.162,JSON.stringify({id,u,level,z,target:a.recess}))
   rays++
  }
 }
}
assert(stoops>=180&&porches>=140&&lobbies>=5)
console.log({porches,lobbies,stoops,rays})
