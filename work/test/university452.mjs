// O2 Valley. In addition to the menu, hinge and lighting checks, walk
// from the sidewalk to the order screens, condiments, service counter
// and dining tables, including the return trip from each location.
import assert from 'node:assert/strict'
import {g,walk,report} from './eastWalks.js'
import {checkShop,checkGuests,checkExits} from './eastInteriors.js'
import {valley,valleyAt,door452,doorW,valleyGuests,valleyTables} from '../src/university452Plan.js'

const hinge=door452(valleyAt()).sub(doorW*.5,0)
const people=checkGuests(valleyGuests,seat=>valleyTables(null,null,seat))
const triangles=checkShop(1015,[425.329,10.113,431.064,29.346],[hinge],['VALLEY','OPEN','452'])
const front= [[1.453,-1.516],[1.453,1.181]]
const paths=[
 [...front,[.817,1.219],[-.949,1.274],[-.962,2.319]],
 [...front,[1.382,3.088],[1.139,3.778],[.043,4.389],[.011,10.676],[.042,13.464]],
 [...front,[1.414,2.959]],
 [...front,[1.179,3.622],[.241,4.677],[.027,9.809],[-.148,11.973],[-1.324,12.306]]
].map(path=>path.map(([x,d])=>[valley.x-x,valley.z+d]))
const exits=checkExits(valley,paths,840)
walk([[422.877,9.977],[431.408,9.977]])
assert(g.inside(valley.x,29.215))
console.log({people,triangles,...exits})
report()
