// The optional argument selects the expanded southern survey.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {localSites} from '../src/localSites.js'
import {Walker} from '../src/walker.js'
import {Frame} from '../src/mesh.js'
import {specs} from '../src/motors.js'
import {seatApproach,nearBench} from '../src/benches.js'
import {collegeNorth,collegeWest} from '../src/calCollegeWest.js'
import {calOxford,calOxfordGuests} from '../src/calOxford.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {jackFront,jackArrival,jackFloor,jackRoom,jackPoint} from '../src/calOxfordJackPlan.js'
import {roomAt,rooms} from '../src/rooms.js'
import {walkInsFor} from '../src/directory.js'

import {shopRow,odoriFloor,odoriRoom,odoriArrival,odoriPoint,odoriTables} from '../src/calOxfordOdoriPlan.js'

import {groveFrame,terraceFrame} from '../src/calOxfordTerracePlan.js'
import {marketFrame,marketPoint,marketRoom,marketArrival,marketFloor} from '../src/calOxfordMarketPlan.js'

import {teaFront,teaRoom,teaArrival,teaPoint,teaFloor,teaDoor} from '../src/calOxfordCambridgePlan.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
assert(data.oldPaloAlto,'Requires the California Avenue survey')
const world=new World(data),g=world.nav,f=ash(null)
for(const s of calOxford){
 assert(data.b.some(b=>b[0]===s.id),'Missing surveyed outline for '+s.id)
 assert.equal(localSites[s.id],s)
}
const point=([x,z])=>f.sub(x,z)
const where=({x,z})=>atAsh(x,z).map(v=>+v.toFixed(3))
let steps=0
function walk(route,peak=0,jump=.16,minimum=-.002){
 for(const path of [route,route.slice().reverse()]){
  const {x,z}=point(path[0]),p={x,z}
  g.stream.spawn(p,false)
  let high=g.floor(p)
  for(let k=1;k<path.length;k++){
   const {x,z}=point(path[k-1]),{x:X,z:Z}=point(path[k])
   const n=Math.ceil(Math.hypot(X-x,Z-z)/.073),dx=(X-x)/n,dz=(Z-z)/n
   for(let i=1;i<=n;i++){
    const h=g.floor(p)
    g.move(p,dx,dz)
    const y=g.floor(p)
    assert(Math.hypot(p.x-x-dx*i,p.z-z-dz*i)<.027,'Blocked at '+where(p)+' toward '+path[k])
    assert(y>minimum&&Math.abs(h-y)<=jump,'Abrupt rise at '+[where(p),h,y])
    high=Math.max(y,high)
    steps++
   }
  }
  assert(high+.0001>=peak,'Missed elevation '+peak+' from '+path[0])
 }
}
// Both accessible corners, then through the parking aisle from
// Cambridge and along the painted route to the restaurant entrance.
for(let route of [
 [[-208.881,-105.371],[-208.21,-107.829],[-207.431,-113.162],
  [-204.495,-124.733],[-200.437,-140.281]],
 [[-208.881,-105.371],[-210.911,-106.737],[-218.047,-106.976],[-251.853,-107.057]],
 [[-246.793,-104.633],[-246.781,-110.911],[-245.334,-125.723],[-244.785,-144.661]],
 [[-246.794,-112.267],[-242.394,-116.096],[-234.684,-116.417],[-228.411,-115.709]],
 [[-246.431,-131.925],[-241.505,-132.14],[-229.502,-131.47],[-212.718,-130.491],[-200.291,-132.265]],
 [[-210.152,-114.986],[-205.014,-114.415]]
])walk(route)
const q=jackFront(f)
const local=([u,v])=>{const a=q.sub(u,-v);return atAsh(a.x,a.z)}
const forecourt=[-.839,-1.842],counter=[-.839,1.579],crossing=[-9.298,-.749]
for(let route of [
 [[8.379,-7.948],[8.419,-3.162],[7.211,-1.484],forecourt,counter],
 [[-5.882,-7.819],[-6.549,-3.18],[-5.621,-1.543],forecourt],
 [counter,[1.177,1.937],[1.197,3.659],[1.917,4.326]],
 [counter,[.617,1.277],[1.462,1.231]],
 [forecourt,[-.863,-1.349],[-5.537,-1.331],crossing,[-9.463,1.859],
  [-10.69,2.609],[-10.69,4.93],[-11.38,5.638],[-11.303,8.458],[-10.826,9.749],[-10.112,9.843],[-9.863,9.882],[-9.862,10.812],[-7.117,11.321]],
 [[-7.117,11.321],[-7.251,15.738],[-7.626,20.145],[-8.078,23.881]],
 [[7.033,-1.654],[7.013,7.093],[7.786,14.712]]
])walk(route.map(local))

const seats=g.seatRows.filter(s=>s.site===jackRoom.name),walker=new Walker(world)
assert.equal(seats.length,6)
for(const seat of seats){
 const [u,v,d]=seatApproach(seat)
 const p={x:seat.x+u*d,z:seat.z+v*d}
 const [x,z]=jackPoint(seat.x,seat.z)
 const approach=x< -10?[crossing,[-9.586,1.873],[-10.69,2.521],[-10.69,5.624],[-11.632,5.722]]:
        x< -8?[crossing,[-9.586,1.873]]:
        x< -2.5?[counter,[-1.738,1.169],[-2.463,1.181]]:
        x<0?[counter]:[counter,[1.364,1.719],[1.428,z]]
 walk([...approach.map(local),atAsh(p.x,p.z)],x<-8?.18:.162)
 assert.equal(nearBench(world,p),seat,'Wrong seat at '+where(p))
 Object.assign(walker.p,p)
 assert(walker.sit(),'No Q seat at '+where(p))
 assert.equal(walker.seat.site,seat.site)
 walker.stand()
 assert(!walker.seat&&Math.hypot(walker.p.x-p.x,walker.p.z-p.z)<.001)
}
const arrival=walkInsFor(data).find(t=>t.room===jackRoom.name)
assert.deepEqual([arrival.x,arrival.z,arrival.a],jackArrival)
assert.equal(walkInsFor({}).find(t=>t.room===jackRoom.name),undefined)
assert.equal(roomAt(arrival.x,arrival.z),-1)
for(let [x,z]of [counter,[-3.444,1.778],[1.237,3.941],[.113,1.818]]){
 const p=q.sub(x,-z)
 assert.equal(rooms[roomAt(p.x,p.z)].name,jackRoom.name)
 assert(Math.abs(g.floor(p)-jackFloor)<.001)
 const [u,v]=jackPoint(p.x,p.z)
 assert(Math.hypot(x-u,z-v)<1e-7)
}
for(let [x,y,z]of jackRoom.lights){
 assert(jackRoom.contains(x,z))
 assert(y<jackRoom.ceiling&&y>2.494)
}
// El Camino and College, the walk between the two pump islands,
// the cashier's hatch and the accessible stall outside the shop.
for(let route of [
 [[-200.437,-140.281],[-198.514,-147.726],[-193.145,-167.747],[-189.224,-185.696],[-189.212,-189.348],[-188.029,-189.362]],
 [[-188.029,-189.362],[-188.936,-190.721],[-190.43,-191.148],[-191.831,-191.774],[-212.578,-191.827],[-227.914,-191.734]],
 [[-185.472,-178.874],[-191.937,-180.565],[-202.947,-181.735],[-214.618,-182.918]],
 [[-198.125,-195.225],[-198.153,-190.073],[-199.315,-184.539],[-202.753,-179.36],
  [-204.318,-172.833],[-204.643,-164.623],[-209.915,-153.284],[-214.827,-149.651]],
 [[-198.631,-148.147],[-204.479,-148.156],[-211.303,-148.224],[-218.272,-148.993],
  [-218.074,-153.808],[-217.142,-157.049]],
 [[-197.952,-180.782],[-205.228,-179.244],[-213.764,-177.291],[-217.366,-178.645]]
])walk(route)
// Painted angled bays on the clock tower side and the two branches
// of the College drive, including the service yard behind the gables.
for(let route of [
 [[-212.578,-191.827],[-233.769,-191.635],[-253.902,-191.669],[-269.904,-191.741]],
 [[-229.042,-198.013],[-229.018,-188.095],[-230.312,-180.324],[-233.362,-170.78],
  [-233.027,-166.893],[-232.985,-159.383],[-239.53,-158.921],[-266.731,-158.854],[-268.118,-161.83],
  [-267.85,-178.02],[-267.481,-196.236]],
 [[-205.61,-208.283],[-212.789,-209.386],[-221.812,-209.429],[-223.722,-209.435]],
 [[-238.303,-191.488],[-236.758,-190.889],[-236.649,-189.898]],
 [[-255.103,-191.698],[-255.178,-190.224],[-255.203,-189.533]],
 [[-260.372,-191.737],[-260.278,-189.724]],
 [[-254.206,-107.163],[-259.625,-107.219],[-268.834,-107.319]]
])walk(route)

// El Camino to the temple, both climbs to the same landing.
walk([[-140.533,-238.954],[-138.213,-238.365],[-134.563,-237.438]], 0.669)
walk([[-134.568,-237.44],[-135.803,-232.536],[-139.565,-233.494],[-140.898,-228.244]], 0.669)
walk([[-133.653,-255.213],[-136.896,-242.896],[-138.991,-234.989],[-141.545,-224.037],[-143.719,-216.448],[-145.157,-211],[-145.921,-208.72]])
walk([[-141.776,-223.744],[-136.139,-222.313],[-138.46,-213.171],[-140.076,-213.581]])
walk([[-138.213,-254.809],[-126.259,-251.774],[-109.422,-247.499],[-108.081,-242.975],[-103.584,-241.11],[-97.369,-239.363],[-99.707,-230.153],[-101.347,-222.656]])
walk([[-126.059,-251.723],[-127.235,-247.091],[-130.144,-247.83],[-131.575,-247.199],[-132.484,-244.244],[-134.656,-245.079],[-135.988,-245.418]])

// Each College gate and the paved trail from the El Camino lot.
// The near gate opens under the power lines and the second one
// is the shorter route to the Teaching Center door.
for(let route of [
 [[-148.112,-200.661],[-132.664,-200.649],[-124.115,-200.653],[-119.803,-200.612],[-106.73,-200.646],[-92.233,-200.473],[-83.267,-200.527],[-77.069,-200.539]],
 [[-119.781,-200.622],[-119.782,-206.267],[-117.38,-211.383],[-116.396,-214.784],[-115.131,-218.588],[-108.03,-218.034],[-101.469,-217.287],[-101.347,-222.656]],
 [[-106.662,-200.647],[-106.52,-203.378],[-105.915,-207.509],[-106.061,-209.973],[-103.243,-210.007]],
 [[-101.347,-222.656],[-101.449,-217.362],[-108.207,-217.718],[-108.208,-211.844],[-108.215,-207.305],[-105.961,-207.494]],
 [[-119.781,-200.622],[-119.782,-206.267],[-117.017,-206.772],[-108.215,-207.305]],
 [[-82.902,-200.544],[-82.989,-203.786]],
 [[-101.449,-217.362],[-99.699,-218.787],[-95.745,-221.448],[-94.591,-226.963],[-93.061,-227.047]]
])walk(route)
const cedar=g.seatRows.filter(s=>s.site==='Ananda courtyard')
assert.equal(cedar.length,2)
for(const s of cedar){
 const [u,v,d]=seatApproach(s),p={x:s.x+u*d,z:s.z+v*d}
 walk([[-108.208,-211.844],atAsh(p.x,p.z)],.164)
 assert.equal(nearBench(world,p),s,'Wrong bench at '+where(p))
 const sitter=new Walker(world)
 Object.assign(sitter.p,p)
 assert(sitter.sit(),'No Q seat at '+where(p))
 sitter.stand()
 assert(!sitter.seat&&Math.hypot(sitter.p.x-p.x,sitter.p.z-p.z)<.001)
}

// Cambridge sidewalk and both ends of the covered porch. The Sedro
// service wall must leave a continuous aisle through to College.
for(let route of [
 [[-129.783,-108.563],[-117.323,-108.583],[-106.101,-108.58],[-100.482,-108.56],[-92.741,-108.561]],
 [[-96.433,-108.563],[-96.435,-110.087],[-96.46,-111.515],[-97.791,-114.68],[-98.354,-116.916]],
 [[-101.384,-108.554],[-101.413,-111.334],[-100.586,-112.662],[-99.412,-113.217],[-98.354,-116.916]],
 [[-125.589,-108.684],[-125.947,-127.713],[-126.069,-141.069],[-125.673,-152.974],[-121.915,-168.496],[-118.353,-181.815],[-118.351,-183.435]],
 [[-128.453,-183.387],[-118.313,-183.556],[-113.773,-183.584],[-102.149,-183.282],[-90.017,-183.308],[-86.016,-183.481]],
 [[-102.159,-184.892],[-102.16,-180.367],[-102.593,-172.405],[-101.773,-165.773],[-92.195,-165.587],[-90.719,-168.602],[-90.19,-181.873],[-90.193,-184.885]],
 [[-102.498,-173.657],[-105.919,-176.442],[-107.922,-176.147]],
 [[-101.773,-165.773],[-100.589,-163.273],[-94.302,-163.274],[-94.316,-157.444],[-92.42,-157.377]],
 [[-91.834,-165.547],[-89.251,-161.998],[-89.917,-151.625],[-89.876,-146.537],[-89.967,-143.069],[-90.005,-139.719],[-92.403,-139.495],[-94.152,-138.413],[-94.163,-137.324],[-94.992,-136.382],[-100.935,-132.946],[-102.137,-133.259],[-106.019,-133.154],[-114.574,-132.193],[-117.834,-132.92],[-118.849,-138.941]]
])walk(route)

const sushi=shopRow(f)
const shopPoint=([x,z])=>{const p=sushi.sub(x,z);return atAsh(p.x,p.z)}
const entrance=[8.364,1.218],inside=[8.364,-2.531]
for(let route of [
 [[-.522,.961],[31.843,.961]],
 [entrance,inside,[6.915,-2.531],[6.915,-9.683]],
 [entrance,inside,[9.865,-2.531],[9.865,-7.238],[12.821,-7.537]]
])walk(route.map(shopPoint))
for(let route of [
 [[-123.418,-297.163],[-122.243,-295.367],[-108.372,-295.36],[-98.631,-295.574]],
 [[-98.631,-295.574],[-100.693,-284.393],[-103.194,-273.763],[-105.006,-273.643],[-107.526,-273.013]],
 [[-107.417,-295.216],[-106.711,-293.661],[-109.774,-282.293]],
 [[-122.243,-295.367],shopPoint([1.321,.831]),shopPoint([5.931,.911]),shopPoint([8.364,1.218])]
])walk(route)
const sushiSeats=g.seatRows.filter(s=>s.site===odoriRoom.name)
assert.equal(sushiSeats.length,4)
for(let seat of sushiSeats){
 const [a,b,h]=seatApproach(seat)
 const p={x:seat.x+a*h,z:seat.z+b*h}
 const [x,d]=odoriPoint(p.x,p.z),aisle=x>9?9.865:6.915
 walk([entrance,inside,[aisle,-2.531],[aisle,-d],[x,-d]].map(shopPoint),odoriFloor)
 const [u,v]=odoriTables(null).find(t=>t.id===seat.odori).approach
 assert(Math.hypot(p.x-u,p.z-v)<.0001)
 assert.equal(nearBench(world,p),seat,'Unavailable seat '+seat.odori)
 Object.assign(walker.p,p)
 assert(walker.sit(),'Unable to sit at '+seat.odori)
 assert.equal(walker.seat.site,'odori')
 assert.equal(walker.seat.table.id,seat.odori)
 walker.stand()
 assert(!walker.seat&&Math.hypot(walker.p.x-p.x,walker.p.z-p.z)<.001)
}
const fishDoor=walkInsFor(data).find(t=>t.room===odoriRoom.name)
assert.deepEqual([fishDoor.x,fishDoor.z,fishDoor.a],odoriArrival)
assert.equal(walkInsFor({}).find(t=>t.room===odoriRoom.name),undefined)
assert.equal(roomAt(fishDoor.x,fishDoor.z),-1)
for(let [x,z]of [inside,[6.954,-8.987],[11.713,-7.556]]){
 const p=sushi.sub(x,z)
 assert.equal(rooms[roomAt(p.x,p.z)].name,odoriRoom.name)
 assert(Math.abs(g.floor(p)-odoriFloor)<.001)
 const [u,v]=odoriPoint(p.x,p.z)
 assert(Math.hypot(x-u,z+v)<1e-7)
}
for(let [x,y,z]of odoriRoom.lights){
 assert(odoriRoom.contains(x,z))
 assert(y<odoriRoom.ceiling&&y>2.494)
}
for(let [x,z]of [[-104.51,-296.795],[-97.245,-296.611]]){
 const p=f.sub(x,z)
 assert(g.floor(p)>.138&&g.floor(p)<.145)
}

const clock=terraceFrame(f),market=marketFrame(f),homes=groveFrame(f).sub(0,10.715,Math.PI/2)
function toFrame(q){
 return ([x,z])=>{const p=q.sub(x,z);return atAsh(p.x,p.z)}
}
const clockAt=toFrame(clock),produceAt=toFrame(market),stepsAt=toFrame(homes)
const stoop=[-223.601,-267.844],arcade=[-215.923,-209.012]
const lotExit=clockAt([45.869,-20.716])
for(let route of [
 [[-181.631,-209.111],clockAt([3.828,7.527]),clockAt([2.913,4.561]),[-190.885,-207.858],arcade],
 [arcade,[-215.924,-236.735],[-215.791,-243.806],[-214.891,-247.829],[-223.701,-248.651]],
 [[-223.691,-209.683],[-223.681,-241.081],[-223.712,-248.544],stoop,[-223.613,-294.677],[-223.601,-302.286]],
 [[-223.688,-248.361],[-207.422,-247.807],[-202.039,-248.817],lotExit],
 [[-223.524,-302.176],[-214.957,-302.42],[-187.116,-302.421],[-163.813,-302.443],[-158.426,-301.915]]
])walk(route)
walk([stoop,stepsAt([1.332,-.007]),stepsAt([0,-.095]),stepsAt([0,-6.436])],3.102)
walk([[51.948,8.024],[51.987,-21.193]].map(clockAt),.146,.042,-2.609)
const lower=clock.sub(51.987,-21.193),grille=clock.sub(51.988,-21.898)
assert(Math.abs(g.floor(lower)+2.585)<.008,'Missing basement at Terrace garage')
assert(g.occupied(grille.x,grille.z,.25),'Walk through iron gate')

for(let route of [
 [[4.291,7.221],[5.906,6.676],[11.188,8.035],[41.723,8.118],[56.929,8.156],[89.825,8.263],[95.821,7.829],[98.651,7.993]],
 [[8.412,7.941],[8.411,2.178],[8.371,-.431]],
 [[47.591,8.467],[47.673,-18.237],[45.869,-20.716]],
 [[56.317,8.376],[56.316,.023],[56.527,-4.007],[56.489,-12.182],[56.436,-27.573],[51.145,-27.287],[47.677,-26.953],[45.869,-20.716]],
 [[60.442,8.386],[60.431,-2.083]]
])walk(route.map(clockAt))
const produceFront=[0,1.236],produceIn=[0,-.731],secondDoor=[9.661,-1.894]
for(let route of [
 [[10.991,6.141],[10.935,2.617],[9.657,1.243],produceFront,produceIn],
 [[9.664,1.247],secondDoor,[0,-1.077],produceIn],
 [produceIn,[.714,-2.197],[.747,-7.479],[.627,-12.705],[.172,-16.188],[.106,-19.848]],
 [secondDoor,[10.478,-3.21],[10.388,-7.854],[9.126,-13.931],[7.371,-18.813],[5.754,-22.341]],
 [[.106,-19.848],[-10.405,-19.759],[-10.309,-12.377],[-10.277,-.694],produceIn],
 [produceIn,[-9.993,-.779],[-10.108,-6.328]],
 [produceIn,[-2.693,-.809],[-2.746,-4.687]],
 [produceIn,[.76,-8.671],[7.404,-8.334],[7.07,-15.346],[1.05,-15.788]]
])walk(route.map(produceAt))
const trays=g.seatRows.filter(s=>s.site===marketRoom.name)
assert.equal(trays.length,6)
for(let seat of trays){
 const [a,b,h]=seatApproach(seat)
 const p={x:seat.x+a*h,z:seat.z+b*h}
 const [x,d]=marketPoint(p.x,p.z)
 const side=-d>1.5?2.622:.751
 walk([produceFront,[-5.662,1.222],[-6.735,1.197],[-6.719,side],[x,side],[x,-d]].map(produceAt))
 assert.equal(nearBench(world,p),seat,'Unavailable terrace seat at '+where(p))
 Object.assign(walker.p,p)
 assert(walker.sit())
 assert.equal(walker.seat.site,marketRoom.name)
 walker.stand()
 assert(!walker.seat&&Math.hypot(walker.p.x-p.x,walker.p.z-p.z)<.001)
}
const groceries=walkInsFor(data).find(t=>t.room===marketRoom.name)
assert.deepEqual([groceries.x,groceries.z,groceries.a],marketArrival)
assert.equal(walkInsFor({}).find(t=>t.room===marketRoom.name),undefined)
assert.equal(roomAt(groceries.x,groceries.z),-1)
for(let [x,z]of [produceIn,secondDoor,[.106,-19.848],[-10.405,-19.759],[9.126,-13.931]]){
 const p=market.sub(x,z)
 assert.equal(rooms[roomAt(p.x,p.z)].name,marketRoom.name)
 assert(Math.abs(g.floor(p)-marketFloor)<.001)
 const [u,v]=marketPoint(p.x,p.z)
 assert(Math.hypot(x-u,z+v)<1e-7)
}
assert(marketRoom.lights.length>30)
for(let [x,y,z]of marketRoom.lights){
 assert(marketRoom.contains(x,z))
 assert(y<marketRoom.ceiling&&y>3)
}

// Cambridge 454 through 460. Enter 456 from the exterior covered
// terrace and return through the same door after using the kiosk.
const tea=teaFront(f),teaAt=([x,z])=>where(tea.sub(x,z))
const teaOutside=[teaDoor,1.692],foyer=[teaDoor,-1.482],order=[-.628,-3.276]
for(let route of [
 [[-97.131,-108.696],[-89.079,-108.676],[-70.518,-108.663],[-68.995,-108.611]],
 [[-89.079,-108.676],[-89.903,-110.525],[-82.847,-110.443],[-82.951,-108.721]],
 [[-70.512,-108.646],[-70.51,-128.751],[-73.233,-131.227],[-90.99,-132.037]],
 [[-70.51,-128.751],[-77.819,-129.235],[-81.096,-127.951],[-81.22,-125.261]]
])walk(route)
for(let route of [
 [[teaDoor,3.857],teaOutside,foyer,order,[.065,-4.243]],
 [foyer,[-.388,-2.073],[.859,-2.611],[.299,-2.584],[.339,-3.785],order],
 [[5.265,3.76],[5.265,1.848],[3.105,1.679],[3.132,3.701],[teaDoor,3.857]]
])walk(route.map(teaAt))
const bobaSeats=g.seatRows.filter(s=>s.site===teaRoom.name)
assert.equal(bobaSeats.length,3)
for(let seat of bobaSeats){
 const [a,b,h]=seatApproach(seat)
 const p={x:seat.x+a*h,z:seat.z+b*h}
 const [u,d]=teaPoint(p.x,p.z)
 const route=d>0?[teaOutside,foyer,[u,-d]]:[[teaDoor,3.849],[u,3.041],[u,-d]]
 walk(route.map(teaAt))
 assert.equal(nearBench(world,p),seat,'Missing Pop Tea chair at '+where(p))
 Object.assign(walker.p,p)
 assert(walker.sit())
 assert.equal(walker.seat.site,teaRoom.name)
 walker.stand()
 assert(!walker.seat&&Math.hypot(walker.p.x-p.x,walker.p.z-p.z)<.001)
}
const milkTea=walkInsFor(data).find(t=>t.room===teaRoom.name)
assert.deepEqual([milkTea.x,milkTea.z,milkTea.a],teaArrival)
assert.equal(walkInsFor({}).find(t=>t.room===teaRoom.name),undefined)
assert.equal(roomAt(milkTea.x,milkTea.z),-1)
for(let [x,z]of [foyer,order,[.065,-4.243],[.859,-2.611]]){
 const p=tea.sub(x,z),[u,d]=teaPoint(p.x,p.z)
 assert.equal(rooms[roomAt(p.x,p.z)].name,teaRoom.name)
 assert(Math.abs(g.floor(p)-teaFloor)<.001)
 assert(Math.hypot(x-u,z+d)<1e-7)
}
assert.equal(teaRoom.lights.length,5)
for(let [x,y,z]of teaRoom.lights){
 assert(teaRoom.contains(x,z))
 assert(y<teaRoom.ceiling&&y>3)
}

const customers=[]
calOxfordGuests(()=>assert.fail('Visitor outside survey'),{})
calOxfordGuests((q,x,z,a)=>customers.push(q.sub(x,z,a)),data)
assert.equal(customers.length,16)
for(let p of customers){
 const present=world.life.crowd.patrons.filter(t=>Math.hypot(t.x-p.x,t.z-p.z)<.015)
 assert.equal(present.length,1,'Missing guest at '+where(p))
}
const lotCars=[]
for(const site of calOxford)if(!collegeWest.includes(site)&&!collegeNorth.includes(site))site.extra?.({lotCars})
assert.equal(lotCars.length,109)
for(const [x,z,a,k,color,y]of lotCars){
 const same=world.life.list.filter(c=>Math.hypot(c[0]-x,c[1]-z)<.19)
 assert.equal(same.length,1,'Parking conflict at '+where({x,z}))
 assert(g.inside(x,z)||g.occupied(x,z,.29),'Unblocked car at '+where({x,z}))
 const [,w,,run]=specs[k],q=new Frame(null,x,z,a)
 for(const s of [-1,1])for(const t of [-1,1]){
  const [X,,Z]=q.p(s*run/2,0,t*(w/2-.12))
  assert(Math.abs(y-g.height(X,Z))<.008,'Tire elevation at '+[where({x:X,z:Z}),y,g.height(X,Z)])
 }
}
console.log({steps,sites:calOxford.length,cars:lotCars.length,seats:seats.length+cedar.length+sushiSeats.length+trays.length+bobaSeats.length})
