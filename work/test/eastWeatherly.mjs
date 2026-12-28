// Public approaches from both streets, secured building entrances,
// short slope to the porch, and long car ramp to the garage gate.
import assert from 'node:assert/strict'
import {inside} from '../src/mesh.js'
import {driveAt,gardens315,porch} from '../src/eastWeatherlyDrive.js'
import {d,g,height,buildingCheck,checkLabels,checkCuts,walk,report} from './eastWalks.js'

const stairs=gardens315.flatMap(({x,z})=>[x-.613,x+.607].map(X=>[X,z+.552,414.998]))
buildingCheck(59633,13.43,14.07,[
 ...stairs,[226.063,410.131,415.21],
 ...[252.459,254.83,257.132].map(x=>[x,397.537,416.439]),
 [180.263,379.074,414.516],[181.015,379.074,386.874]
])
checkLabels(['WEATHERLY','315'])
checkCuts(59633,1)
assert(Object.values(d.cutwalk).some(tile=>tile.some(([k,p,...holes])=>k===0&&holes.some(poly=>inside(254.83,404.949,poly)))))
for(let [x,z]of stairs)walk([[x,415.233],[x,z]])
for(let {x,z}of gardens315){
 assert(g.inside(x,z-1),'unsecured courtyard')
 assert(Math.abs(height(x+.661,z+.584)-porch)<.017)
}
walk([[179.695,375.839],[179.695,415.231],[263.626,415.231]])
walk([[180.263,379.074],[180.263,414.713],[262.431,414.713]])
walk([[179.721,398.855],[181.74,398.855]])
walk([[216.307,415.116],[216.307,412.864]])
walk([[226.063,415.233],[226.063,410.139],[232.143,410.139]])
walk([[250.424,415.233],[250.424,412.955]])
assert(g.occupied(250.318,412.355,.211))
for(let x of [252.459,254.83,257.132]){
 walk([[x,419.34],[x,397.622]])
 assert(Math.abs(height(x,404.929)-driveAt(404.929))<.003)
 assert(height(x,398.777)<-2)
 assert(g.occupied(x,396.977,.133))
}
assert(d.t.every(([x,z])=>z<394.93||z>413.646||x<251.659||x>257.934))
report()
