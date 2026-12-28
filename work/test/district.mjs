// A change of neighborhood should follow recognizable streets and lots.
import assert from 'node:assert/strict'
import {places} from '../src/places.js'
import {district} from '../src/grounding.js'
import {villagePos,villageWalls} from '../src/villagePlan.js'
import {baskets} from '../src/groceryPlan.js'
import {readFileSync} from 'node:fs'

let n=0
function stop(x,z,name){
 assert.equal(district(x,z),name,'Wrong neighborhood at '+[x,z]+' · expected '+name)
 n++
}
for(let [i,{x,z}]of places.entries())stop(x,z,[
 'Downtown Palo Alto','Downtown Palo Alto','Downtown Palo Alto',
 'Downtown Palo Alto','Downtown Palo Alto','University South',
 'Professorville','University South','Paly','Town & Country','Professorville','Paly','South of Forest',
 'El Palo Alto Park','San Francisquito Creek','San Francisquito Creek','South of Forest',
 'Caltrain','Caltrain','Caltrain','Stanford','Downtown Palo Alto','University Circle',
 'Downtown Palo Alto','Downtown Palo Alto','University South'
][i])
for(let x=-96;x<854;x+=.874)for(let z of [-4.61,5.34,-135.25,140.82])
 stop(x,z,'Downtown Palo Alto')
for(let p of villageWalls.slice(1)){
 for(let j=0;j<p.length;j+=2)stop(...villagePos(p[j],p[j+1]),'Town & Country')
}
for(let [x,z] of baskets)stop(...villagePos(x,z),'Town & Country')
for(let r of JSON.parse(readFileSync('geo/world.json')).b)if(r[1]===4&&r[4][0]<-189){
 let p=r[4]
 for(let j=0;j<p.length;j+=2)stop(p[j],p[j+1],'Paly')
}
for(let t of [
 [528.245,-111.83,'Downtown Palo Alto'],[691.064,-34.36,'Downtown Palo Alto'],
 [650,435,'University South'],[628,740,'University South'],
 [78.48,822.26,'Professorville'],[58,925,'Professorville'],
 [87.44,1079.023,'Old Palo Alto'],[857.2,156.74,'Crescent Park'],
 [31.134,427.3,'South of Forest'],[333.717,-221.33,'Downtown North'],
 [-228,38.12,'Caltrain'],[-459.86,817.328,'Paly']
])stop(...t)
console.log(n,'district checks including the entire avenue, Paly and all six Village buildings')
