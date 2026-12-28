import assert from 'node:assert/strict'
import {everettParking} from '../src/eastEverettYard.js'
import {shuttle} from '../src/eastEverettShuttle.js'
import {g,height,buildingCheck,checkLabels,checkParking,checkCuts,walk,report} from './eastWalks.js'

buildingCheck(59147,11.774,12.36,[
 [235.689,-274.83,-268.061],
 [214.932,-275.8,-252.353],
 [225.601,-266.372,-243.574],
 [225.001,-241.891,-233.123]
])
checkLabels(['Lytton','Gardens','330'])
checkCuts(59147,1)
checkParking(everettParking)
assert(g.inside(...shuttle.slice(0,2)))
for(let [X,V]of [[210.415,-266.151],[213.26,-261.914]]){
 assert(!g.inside(X,V),'shuttle clearance to loading bay '+[X,V])
}
assert(height(235.689,-268.194)>.22)
walk([[204.416,-274.927],[257.313,-274.927]])
walk([[235.689,-275.827],[235.689,-268.061]])
walk([[214.932,-277.263],[214.932,-252.253]])
walk([[214.932,-266.17],[225.601,-266.17],[225.601,-244.203]])
walk([[225.003,-244.201],[225.003,-233.138]])
walk([[220.133,-244.203],[225.601,-244.203]])
walk([[217.561,-240.127],[232.934,-240.127]])
report()
