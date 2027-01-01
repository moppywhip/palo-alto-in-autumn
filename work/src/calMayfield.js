// 2700 El Camino Real. The locker, warm-up space, terraces and both
// fields share one approach, with meshes grouped by where they stand.
import {ash,site,atAsh} from './calAshPlan.js'
import {pavement} from './willowApproachCraft.js'
import {bounds} from './mesh.js'
import {addTurf,fieldFootprint,fieldLevel} from './calMayfieldPlan.js'
import {addStop,stopWalls,stopPaving} from './calMayfieldStop.js'
import {addCourt,courtPaving,courtWalls} from './calMayfieldCourt.js'
import {courtHouse} from './calMayfieldHouse.js'
import {lotPaving,lotWalls,addLot} from './calMayfieldLot.js'
import {addRig} from './calMayfieldRig.js'
import {addEntry,gateWalls} from './calMayfieldEntry.js'
import {addCorner,cornerWalls} from './calMayfieldCorner.js'
import {addWest,westWalls} from './calMayfieldWest.js'
import {addGoals} from './calMayfieldGoals.js'

const p=pavement()
lotPaving(p)
courtPaving(p,ash(null))
stopPaving(p,ash(null))
export const mayfieldSite=site(65328,courtHouse,(f,g)=>{
 courtHouse(f,0,g)
 courtWalls(g,f)
 stopWalls(g,f)
 lotWalls(g,f)
 gateWalls(g,f)
 cornerWalls(g,f)
 westWalls(g,f)
})
mayfieldSite.radius=28.614
mayfieldSite.grade=(x,z)=>fieldLevel(...atAsh(x,z))??p.grade(x,z)
mayfieldSite.extent=bounds([...fieldFootprint,...p.slabs.flatMap(s=>s.points)])
mayfieldSite.extra=(w,insert)=>{
 const a=ash(null).sub(-285.904,300.821)
 insert(a.x,a.z,p.draw,null,114.332)
 addTurf(insert)
 addGoals(w.nav,insert)
 addRig(w,insert)
 addLot(w,insert)
 addEntry(insert)
 addCourt(insert)
 addStop(insert)
 addCorner(insert)
 addWest(insert)
}
