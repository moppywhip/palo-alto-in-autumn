// Both public entrances, the long connections to check-in and the café,
// and the paths back through the open center of the lobby.
import assert from 'node:assert/strict'
import {g,report} from './eastWalks.js'
import {checkShop,checkGuests,checkExits} from './eastInteriors.js'
import {at490,width490} from '../src/presidentRetailPlan.js'
import {graduate,graduateGuests,seatGraduate,arrival,valetEntry,doorWidth,sideW} from '../src/graduatePlan.js'

const guests=checkGuests(graduateGuests,q=>seatGraduate(null,q))
const hinge=arrival(null),hinges=[...[-1,1].map(s=>hinge.sub(s*doorWidth*.5,0)),
 valetEntry(null).sub(-sideW*.5,0),at490(null).sub(width490*.5,0)]
const first=[[482.14,9.891],[482.14,14.571],[481.535,16.264],[481.367,19.685]]
const corridor=[[482.257,21.749],[482.793,22.581]]
const lobby=checkExits(graduate,[
 [...first,[480.377,20.223],[478.745,20.658],[476.25,20.554],[476.541,22.513]],
 [...first,[478.554,20.397],[476.126,20.247],[475.879,19.179],[472.138,19.189]],
 [...first,[479.867,20.108],[476.573,20.171],[476.043,19.046],[475.95,18.71],[475.93,15.474]],
 [...first,...corridor,[482.79,24.065],[482.097,25.333],[482.142,26.61],[481.268,27.629],[477.267,27.713]],
 [[503.796,22.618],[500.192,22.618],[498.849,22.308],[488.124,22.296],[482.712,22.507],[481.529,20.562]]
],4570)
for(let i=0;i<50;i++){
 const f=i*.144
 assert(!g.occupied(482.139,9.89+f,.318),'University entry')
 assert(!g.occupied(503.293-f,22.618,.318),'side corridor')
}
assert.deepEqual(guests,[22,40,14])
const triangles=checkShop(1018,[462.911,8.033,501.615,31.711],hinges,
 ['488','488 window script','488 tapestry','488 quatrefoil floor','CHECK IN','488 specimen 0','488 cabinet relief','488 Jacquard 1','488 menu','488 terracotta',
  'HOTEL PRESIDENT','VALET ONLY','LOBBY','Lou & Herbert’s','7  ·  PRESIDENT’S TERRACE'])
console.log({guests,lobby,triangles})
report()
