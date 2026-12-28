// University and Cowper. Walk between the bar and each end window, then
// step through the colonnade to the pedestrian path behind 500.
import assert from 'node:assert/strict'
import {checkShop,checkGuests,checkExits} from './eastInteriors.js'
import {w,d,g,buildingCheck,walk,report} from './eastWalks.js'
import {juice,juiceDoor,width508,juiceTables,guests508} from '../src/university508Plan.js'

const guests=checkGuests(guests508,seat=>juiceTables(null,null,seat))
assert.deepEqual(guests,[20,43,13])
const entry=[[juice.x,9.998],[juice.x,15.732]]
const routes=checkExits(juice,[
 [...entry,[juice.x,16.918]],
 [...entry,[551.181,15.624],[553.454,15.651],[557.316,15.741],[557.687,18.817]],
 [...entry,[538.23,15.604],[536.94,15.168],[533.891,15.154],[534.573,18.777]]
],6500)
const hinge=[-1,1].map(s=>juiceDoor().sub(s*width508/2,0))
const triangles=checkShop(57592,[528.432,11.056,562.64,21.803],hinge,
 ['508','500','JOE & THE JUICE','508 rose glass','508 board 0','508 board 1','508 board 2','508 Copenhagen street','508 newsprint'])
for(let x of [529.888,553.713])assert(g.occupied(x,juice.z,.31))
walk([[524.475,10.488],[524.515,16.781],[524.127,20.861]])
// Two entrances to the informal court, a level way to each bench and
// the narrow walk beside the garage throat and along the east colonnade.
walk([[519.224,40.214],[519.864,41.741],[522.738,41.892],[525.689,41.458],[526.39,40.268],[540.767,40.271]])
walk([[522.833,48.058],[529.287,48.098],[529.383,43.679],[540.353,43.688]])
walk([[564.631,10.38],[564.622,40.243],[564.319,47.571],[548.772,47.578],[547.959,38.292]])
walk([[542.181,49.225],[538.97,48.495],[539.156,43.63]])
buildingCheck(57592,18,18.5,[[564.581,12,45.777],[529.278,39.487,47.551],[524.873,12.116,20.858]])
const rows=[...new Set([...w.benches.values()].flat())].filter(q=>q.site==='500 University')
assert.equal(rows.length,6)
for(let {x,z,u,v}of rows)assert(!g.occupied(x+u*.93,z+v*.93,.316))
assert(g.occupied(554.934,6.712,.25))
assert(w.light.lamps.some(([x,z])=>x===549.366&&z===8.337))
assert(!w.light.lamps.some(([x,z])=>x>543&&x<547&&z>7&&z<9))
assert(d.t.filter(([x,z])=>x>530&&x<538&&z>42&&z<46).length===6)
for(let [x,z]of [[530.2,35.121],[550,36.915],[533.986,42.331],[561.983,42.9],[552.283,41.04],[530.684,45.582]])assert(g.inside(x,z))
console.log({guests,routes,triangles,benchSeats:rows.length})
report()
