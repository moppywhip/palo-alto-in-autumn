// Flood from each doorway during compilation while the print pass
// prepares geometry. No walker's position or current route is saved.
import './useCampus.mjs'
import {bookExits} from '../src/whitePlaza/bookPlan.js'
import {readFileSync,writeFileSync,renameSync} from 'node:fs'
import {World} from '../src/world.js'
import {rooms,roomStep} from '../src/rooms.js'
import {terraceGrid} from '../src/presidentRoofPlan.js'
import {galleryGrid} from '../src/ramonaSteps.js'
import {Paths} from '../src/walk.js'
import {plan} from '../src/stanfordMall/index.js'
import {landingPlanner} from '../src/stanfordMall/descent.js'
import {gridKey} from '../src/exitMap.js'
import {streets} from './streets.mjs'
import {writeExit} from './encodeDoor.mjs'

const out=(process.env.AUTUMN_READY||'build/ready')+'/doors.json'
const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const fields={}
let cells=0,bytes=0
function save(paths,grid,step=roomStep){
 const [x,z,w,h,exit]=grid
 const key=gridKey(grid,step,paths.g.layer)
 paths.fromStore([x+exit%w*step,z+Math.floor(exit/w)*step],0,grid,step)
 const text=writeExit(paths.exits[0],grid)
 if(fields[key]&&fields[key]!==text)throw Error('conflicting floor key '+key)
 fields[key]=text
 cells+=w*h;bytes+=text.length
}
console.time('Indoor paths')
for(let room of rooms)save(new Paths(world.nav),room.grid)
for(let {grid}of bookExits)save(new Paths(world.nav),grid)
save(new Paths(world.nav),galleryGrid)
save(new Paths(world.nav.terrace),terraceGrid)
for(let hall of plan.halls)for(let flight of hall.flights){
 const {plan:paths,grid,step}=landingPlanner(new Paths(world.nav),hall,flight.to,flight)
 save(paths,grid,step)
}
const tmp=out+'.'+process.pid
writeFileSync(tmp,JSON.stringify(fields))
renameSync(tmp,out)
console.log(Object.keys(fields).length,'indoor grids checked,',cells,'cells,',bytes,'packed bytes')
console.timeEnd('Indoor paths')

// Street obstacle weights and pedestrian underpasses share the same
// geometry, including changes to the connected campus boundary.
const street=out.replace(/doors\.json$/,'walks.bin')
writeFileSync(tmp,streets(new Paths(world.nav)))
renameSync(tmp,street)
