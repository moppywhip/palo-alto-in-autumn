// The open vestibule at 436 belongs to the sidewalk. The adjacent
// doorway is a single right-hand leaf behind a freestanding sign.
import assert from 'node:assert/strict'
import {walk,report,g} from './eastWalks.js'
import {checkShop,checkGuests,checkExits} from './eastInteriors.js'
import {sun,somi,sweetGuests,sunAt,somiAt,teaTables,iceSeats,
 entryTea,entrySomi,sunDoorW,somiDoorW,somiX} from '../src/university436Plan.js'
const hinges=[entryTea(sunAt()).sub(-sunDoorW/2,0),entrySomi(somiAt()).sub(somiDoorW/2,0)]
const labels=['436','Mr. Sun','436 handmade','436 tea','436 glaze','440 corn','440 taiyaki','440 flavors']
const triangles=checkShop(1015,[405.333,9.677,416.839,35.937],hinges,labels)
const people=checkGuests(sweetGuests,seat=>{teaTables(null,null,seat);iceSeats(null,null,seat)})
assert.deepEqual(people,[24,19,13])
const paths=(p,trips)=>trips.map(v=>v.map(([x,d])=>[p.x-x,p.z+d]))
const start=[[0,-1.491],[0,3.328]]
const tea=checkExits(sun,paths(sun,[
 [...start,[-.589,4.51],[-.795,6.157],[-.781,8.85],[-1.034,10.106],[-1.114,11.748],[-.567,12.865],[-.479,15.452]],
 [...start,[.079,5.206]]
]),1100)
const ice=checkExits(somi,paths(somi,[
 [[somiX,-1.923],[somiX,1.686],[.182,3.136],[-1.245,4.341]],
 [[somiX,-1.923],[somiX,1.686],[.583,3.737],[.881,5.161],[1.766,5.841],[1.814,7.631],[1.231,8.796],[1.203,10.534],[1.828,11.323]]
]),1300)
walk([[399.228,9.77],[422.973,9.792]])
assert(!g.inside(sun.x,sun.z+.584))
// The former solid next-door bay is now the 444 entry aisle.
assert(g.inside(416.834,14.178))
assert(!g.inside(417.65,14.178))
assert(g.inside(sun.x+.276,28.569))
console.log({triangles,people,tea,ice})
report()
