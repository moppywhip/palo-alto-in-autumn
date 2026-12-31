import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {plant} from '../src/botany.js'
import {localSites,prepareLocalSites} from '../src/localSites.js'
import {checkMesh,checkSite,follow} from './siteSurvey.js'

const data=JSON.parse(readFileSync('geo/world.json'))
const world=new World(data,null),g=world.nav
checkSite(data,51554,[-114,-556.21,-84.17,-506.22],[41.05,42.78,42.78],48000,['101'])
checkSite(data,51553,[-157.47,-562.11,-112.79,-517.73],4.03,14500,['Mitchell paint 3 FT','Mitchell paint 8 FT'],-.71)
checkSite(data,51550,[-81.43,-576.11,-63.2,-514.63],2.825,4900,[])
const extras=[],parked=[]
localSites[51554].extra({nav:{rect(){}},lotCars:parked},(x,z,draw,rec)=>extras.push([draw,rec]))
assert.equal(extras.length,2)
checkMesh('court',...extras[0],[-163.08,-516.78,-63.41,-500.51],[.50,1.73,1.73],2470,['VISITOR','PARKING'])
checkMesh('fence',...extras[1],[-163.16,-577.66,-62.26,-498.42],[2.12,2.52,2.38],28400,[],-.24)

const here=([x,z])=>x>-163&&x<-62&&z>-576&&z<-499
const cars=world.lotCars.filter(here)
assert.equal(cars.length,37)
assert.deepEqual(cars,parked)
for(const [x,z]of cars)assert(g.inside(x,z),'walked through car '+[x,z])

// Two measured date palms by the pool, their finer feather palms and
// a single date palm beside the entrance. Preparing twice is harmless.
prepareLocalSites(data)
const trees=data.t.filter(t=>here(t)&&t[2]===7)
assert.equal(trees.length,6)
for(const [name,variant]of [['Phoenix canariensis',2],['Syagrus romanzoffiana',3]]){
 const group=trees.filter(t=>t[9]===name)
 assert.equal(group.length,3)
 for(const t of group)assert.equal(plant(t,.11)[3],variant)
}

const apron=g.aprons.find(a=>a[7]===51554)
assert(apron&&Math.abs(apron[0]+165.55)<.03&&apron[5]===1.324)
follow(g,[[-163.791,-568],[-163.791,-487]])
follow(g,[[-166,-503.038],[-65,-503.038]],.67,.027)
follow(g,[[-72,-503.038],[-72,-574]],.695,.01)
follow(g,[[-96.45,-503.038],[-96.45,-514.85]],.52,.041)
// Follow the narrow walk by the carport, around the end of the tower,
// then between the planted beds and along the east and north pool edges.
follow(g,[[-83.4,-503.038],[-83.4,-558],[-115,-557],[-123.73,-548],
 [-123.73,-534],[-120,-532],[-136,-529],[-137.113,-540.51],[-149,-544]],.35)
for(const [x,z]of [[-96.45,-515.6],[-95.024,-507.4],[-142.856,-548.618],[-82,-509.111],
 [-119.87,-509.15],[-162.409,-542.149],[-143,-534],[-101.46,-509.48]]){
 assert(g.occupied(x,z,.316)||g.inside(x,z),'no barrier at '+[x,z])
}
for(const a of [-.32,-.211,.318,.219]){
 const radial=r=>[-151.744+r*Math.sin(.469+a),-555.204+r*Math.cos(.469+a)]
 const stair=follow(g,[radial(9.747),radial(5.711)],.344,.158)
 assert.equal(new Set(stair.filter(y=>y>.199)).size,5)
 assert(Math.abs(stair.at(-1)-.983)<.001)
}
console.log({cars:cars.length,palms:trees.length,steps:5,apronWidth:apron[4]*2})
