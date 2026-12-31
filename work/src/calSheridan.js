import {cal} from './calBirchPlan.js'
import {site} from './calBirchJoinery.js'
import {yard} from './calGrantSouthPaving.js'
import {ivyHouse,ivyWalls} from './calSheridanIvy.js'
import {coveredPorch} from './calSheridanPorch.js'
import {paving,ivyGrounds} from './calSheridanGarden.js'

const court=yard(paving,(f,l,g)=>{
 if(g)ivyWalls(g,f)
 else ivyHouse(f,l)
 coveredPorch(f,l,g)
 ivyGrounds(f,l,g)
})
export const ivyPark=site(66078,(b,r,l)=>court.draw(cal(b),l),court.block,court.grade,court.extent)
export const sheridan=[ivyPark]
