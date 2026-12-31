// Real approach on either side of El Camino, the closed pool and office,
// the open stair to the gallery and the ground-level return beneath it.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {localSites} from '../src/localSites.js'
import {cal} from '../src/calBirchPlan.js'
import {stair,landing,entrance} from '../src/calWestGrantNorthPlan.js'
import {surface} from './surface.js'
import {survey} from './calWestGrantSurvey.js'
import {checkSiteFaces} from './planeFaces.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=cal(null)
const sites=[44717].map(id=>localSites[id])
const measurements=survey(data,world),{where,travel,both,parked,foot}=measurements
const cars=parked(sites,6)
const stop=(x,z,nav=g)=>{
 const p=f.sub(x,z)
 assert(nav.occupied(p.x,p.z,.209)||nav.inside(p.x,p.z),'Missing obstruction at '+where(p))
}
both([[-180.197,49.312],[-180.443,67.173],[-179.992,86.74],[-179.796,96.607],[-179.47,98.864],[-178.684,99.728],[-177.463,99.762],[-150.093,99.784]])
both([[-175.597,62.321],[-175.661,67.958],[-169.486,72.003],[-169.108,100.787]])
both([[-169.047,99.79],[-169.012,81.36],[-159.288,81.331],[-159.394,90.681]])
both([[-146.701,99.437],[-146.718,53.226]])
both([[-156.646,99.771],[-157.423,97.124],[-157.434,88.207],[-157.416,61.139]])
for(let x of [-159.706,-159.402,-159.071]){
 const climb=[[x,89.624],[x,91.053],[x,96.501],[-157.288,96.491],[-157.256,81.447],[-157.013,75.871],[-157.133,70.198],[-157.292,61.274]]
 const top=travel(climb)
 assert.equal(top.deck?.layer,1,'Step off onto the gallery at '+where(top))
 assert(Math.abs(g.floor(top)-landing)<.001)
 const ground=f.sub(-157.292,61.274)
 assert(Math.abs(g.floor(ground)-entrance)<.001)
 const back=travel(climb.slice().reverse(),top)
 assert(!back.deck&&Math.abs(g.floor(back)-entrance)<.002)
}
stop(-157.803,75.688,g.above(1))
stop(-158.294,74.87,g.above(1))
stop(-159.399,94.975)
stop(-158.896,63.527)
stop(-174.095,61.578)
stop(-156.383,73.045)
stop(-177.482,61.896)
function inspect(id,b,l){
 if(id!==44717)return
 for(let v of [61.274,63.772,70.148,74.512,76.673,83.91,91.387,96.352]){
  foot(b,-157.156,v)
  foot(b,-157.111,v,landing)
 }
 for(let j=0;j<stair.count;j++){
  const v=stair.base+(stair.top-stair.base)*(j+.5)/stair.count
  foot(b,stair.x,v,entrance+(landing-entrance)*(j+1)/stair.count)
 }
 for(let v=71.432;v<99.213;v+=.779)foot(b,-169.045,v)
 const q=f.sub(-175.039,61.618),d=surface(b,q,-.391,1.662)
 assert(Math.abs(d)<.008,'Office door pane at '+[l,d])
}
const triangles=checkSiteFaces(sites,data,localSites,inspect)
console.log(sites.length+' north Sherman sites, '+measurements.steps+' walking steps, '+cars.length+' parked cars, '+measurements.contacts+' ground contacts and '+triangles+' triangles')
