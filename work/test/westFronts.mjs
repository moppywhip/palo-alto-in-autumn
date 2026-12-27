import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {westShops,westSeats} from '../src/westShops.js'
import {Batch,bounds} from '../src/mesh.js'
import {World} from '../src/world.js'
import {setPrinter} from '../src/atlas.js'
const data=JSON.parse(readFileSync('geo/world.json'))
const keys=Object.keys(westShops),world=new World(data,null),nav=world.nav
const captions=new Set()
setPrinter(name=>{captions.add(name);return [0,0,1,1]})
const triangles=[0,0,0]
for(const key of keys){
 const record=data.b.find(r=>r[0]===Number(key))
 assert(record,'Survey outline '+key)
 // Front yards, the 650 High parking lot and the 929 driveway extend past their buildings.
 const [x,z,X,Z]=key==='51475'?[-399,86,-268,227]:key==='59172'?[-415,280,-321,346]:key==='65620'?[-318,288,-258,359]:key==='58975'?[-367,325,-264,408]:key==='58976'?[-439,334,-280,496]:key==='51563'?[-448,493,-394,546]:key==='59275'?[-127,181,-90,243]:key==='51608'?[-78,572,-39,607]:key==='59396'?[-78,636,-43,653]:bounds(record[4])
 for(let level of [0,1,2]){
  const b=new Batch()
  westShops[key](b,record,level)
  assert(b.vi>10&&b.ii>6&&b.ii%3===0,key+' at '+level)
  triangles[level]+=b.ii/3
  for(let j=0;j<b.vi;j++){
   const k=j*5,a=b.v[k],y=b.v[k+1],c=b.v[k+2]
   if(!(a>x-18&&a<X+18&&c>z-18&&c<Z+18&&y> -6&&y<54&&Number.isFinite(b.v[k+3]+b.v[k+4])))
    assert.fail(key+', level '+level+' invalid vertex '+[a,y,c,b.v[k+3],b.v[k+4]])
  }
  for(let j=0;j<b.ii;j++)if(b.i[j]>=b.vi)assert.fail(key+' index '+j)
 }
}
const seats=[]
westSeats(f=>seats.push(f),f=>seats.push(f))
for(let i=0;i<seats.length;i++){
 const q=seats[i]
 assert(Number.isFinite(q.x+q.y+q.z+q.a))
 for(let k=0;k<i;k++){
  const p=seats[k]
  assert(Math.hypot(q.x-p.x,q.z-p.z)>.39,'Two seats coincide at '+[p.x,p.z])
 }
}
const walks=[
 ['Northern Alma to the Lytton Gateway',-163.248,-343.46,-163.248,-212],
 ['University Park apron',-163.248,-261.083,-152.682,-261.083],
 ['301 High to the dental office',-78.717,-212,-78.717,-343.058],
 ['Along the old Daily Post office',-91.312,-330,-91.312,-208],
 ['Everett by Station 1',-163.125,-275.409,-77.282,-275.409],
 ['Everett to Function Engineering',-163.125,-290.76,-44.281,-290.76],
 ['From corner sculptures to the hall',-78.471,-133.728,-78.471,-70.838],
 ['Lytton along 180',-89.332,-133.728,-45.476,-133.728],
 ['North side of High / Emerson lot',-78.471,-70.838,-42.338,-70.838],
 ['South edge of Lytton past 130',-163,-134.441,-91.161,-134.441],
 ['130 main lobby',-124.921,-134.441,-124.921,-128.658],
 ['130 and Abitare along Alma',-163.038,-133,-163.038,-55.08],
 ['High Street from Lytton to the alley',-91.161,-130,-91.161,-92.301,-91.036,-90.14,-91.036,-56.174],
 ['440 High',-91.04,-64.51,-92.94,-64.51],
 ['Garage Q driveway',-91.04,-88.485,-101.552,-88.485],
 ['Alma at the Lytton Gateway',-163.078,-211.02,-163.078,-149.42],
 ['The retail walk to High',-163.078,-153.492,-94.115,-153.492],
 ['Darbar recessed doorway',-118.36,-153.492,-118.36,-156.07],
 ['Palo Alto Laser',-104.088,-153.492,-104.088,-154.55],
 ['Lytton from High to Emerson',-77,-153.06,-10,-153.06],
 ['151 Lytton porch',-67.665,-153.06,-67.665,-158.841],
 ['181 Lytton atrium',-30.19,-153.06,-30.19,-157.437],
 ['Gateway rear court',-163.078,-197.63,-143.721,-197.63],
 ['Visitor center',-163.078,-185.522,-161.171,-185.522],
 ['E-Bike Annex',-163.078,-178.188,-161.171,-178.188],
 ['101 lobby',-163.078,-158.973,-161.171,-158.973],
 ['Coupa west entrance',-151.295,-153.492,-151.295,-155.93],
 ['Coupa east entrance',-142.947,-153.492,-142.947,-155.93],
 ['Rikyu entry',-134.497,-153.492,-134.497,-155.917],
 ['Alma west end of Hamilton',-163.188,117.08,-163.188,134.378],
 ['Hamilton from Alma to High under San Agus',-163.18,134.467,-91.87,134.467],
 ['535 Alma office exit',-163,124.171,-161.224,124.171],
 ['Premier front door',-163,131.978,-161.414,131.978],
 ['San Agus double doors',-125.117,134.939,-125.117,132.819],
 ['East end of the street terrace',-123.773,134.73,-123.773,135.98],
 ['Alma at the Vandervoort twins',-163.08,87.121,-163.08,118.17],
 ['Patagonia inset front door',-164,95.24,-159.476,95.24],
 ['Patagonia south door',-163,101.627,-159.567,101.627],
 ['Former restaurant on Alma',-163.018,110.494,-160.964,110.494],
 ['Cafeteria frontage',-92.18,86.21,-92.18,102.87],
 ['542 High double doors',-91.79,95.21,-93.511,95.21],
 ['550 High between planters and trees',-92.034,102,-92.034,134.077],
 ['550 High office door',-91.79,113.578,-92.839,113.578],
 ['Hamilton beneath 550',-120,134.39,-91.2,134.39],
 ['High past 575',-78.06,58,-78.06,134.217],
 ['Hamilton from High to the Creamery',-78.06,134.217,-9.23,134.217],
 ['575 arcade under four arches',-75.876,118.39,-75.876,134.169],
 ['575 lobby dogleg',-78.06,129.127,-70.754,129.127],
 ['Mendocino Farms ramp',-41.17,134.239,-41.17,131.095],
 ['Parking lot to Hamilton',-38,134.239,-38,104.82],
 ['Mural past Moon to Forest',-92.771,149,-92.771,275],
 ['Door by the parking lot',-92.579,221.459,-94.258,221.459],
 ['Glass office doors',-92.344,240.554,-94.182,240.554],
 ['Studio lobby recess',-92.546,251.885,-94.588,251.881],
 ['Philz to High',-127.19,274.236,-92.27,274.236],
 ['High past both arched passages',-78.08,149,-78.08,279],
 ['655 under the eaves',-76.218,215,-76.218,241.8],
 ['655 reception',-73.91,245.435,-72.318,239.681],
 ['698 Emerson',-7.21,248,-11.1,248],
 ['151 Forest forecourt',-73.75,274.642,-73.837,269.843],
 ['153 dentist door',-52.54,274.68,-52.54,271.846],
 ['High to Emerson beneath Forest Plaza',-72,274.738,-12,274.738],
 ['Through the Forest Plaza arches',-43.527,274.637,-43.527,240],
 ['617 steps',-78.609,184.727,-75.4,184.727],
 ['621 steps',-78.61,193.4,-74.7,192.5],
 ['635 High doorway',-78.6,203.392,-71.88,203.392],
 ['Hamilton past number 100',-163,150.127,-131,150.127],
 ['Brick loops on Alma',-163.216,149,-163.216,219],
 ['North arch canopy',-163.21,167.098,-152,167.098],
 ['South arch canopy',-163.21,208.31,-155.286,208.31],
 ['Matroid to High',-131,149.38,-93,149.38],
 ['Galerie to Nobu',-77,149.89,-55.4,149.89,-54,148.099,-22,148.099,-20,149.2,-11.4,149.2],
 ['High Street mural',-90.902,149,-90.902,184],
 ['High service yard to orthodontist',-79.86,568,-79.86,692],
 ['Channing at the state marker',-76,570.516,22,570.516],
 ['Emerson past 930',-7.4,560,-7.4,675],
 ['JFCS to the cobbler',7.436,562,7.436,674],
 ['Homer at the Cashel group',9,414,41,414],
 ['201 front garden',15.135,414.13,15.135,409.924],
 ['209 gate',35.769,414.83,35.769,412.573],
 ['Walk past 150 and 100 Forest',-163.2,291.63,-71.1,291.63],
 ['From Homer up High to Forest',-78.69,410.1,-78.69,293.3],
 ['Philz patio clearance',-162.94,275.43,-126.7,275.43],
 ['Alma between Forest and Homer',-163.85,302,-163.85,410.763],
 ['Saint Michael’s Alley',-123.88,431.1,-92.03,431.1],
 ['800 High entrances',-93.01,431.43,-93.01,557.672],
 ['Watercourse west side',-77.393,523,-77.393,558],
 ['Watercourse entry',-79.239,555.89,-55,555.89],
 ['Dairy Store to Addison',-92.728,570.03,-92.728,692],
 ['Addison past Dostart',-125.018,695.29,-45,695.29],
 ['Mid Peninsula arrivals',-79,667,-61,667],
 ['Dairy Store on Channing',-126.3,570.736,-94.11,570.736],
 ['Alma Family Apartments to Ace',-163.702,430.292,-163.702,555.631],
 ['Hassett doors',-164.226,555.221,-129.3,555.221],
 ['Public bench on Channing',-165.115,570.962,-128,570.962],
 ['901 to 955 Alma',-163.801,570,-163.801,662],
 ['Nobu to Forest',-7.335,154,-7.335,274],
 ['Across from Nobu',7.516,155,7.516,280],
 ['Delfina patio',6.37,247.244,20,247.244],
 ['Forest past Taverna to Channing',-7.457,283,-7.457,558],
 ['East side to Homer',7.455,288,7.455,422],
 ['Homer to Channing past the tailor',7.455,419,7.455,558],
 ['Homer under Whole Foods canopy',-37,417.537,-19.5,417.537,-19,417.32,-8,417.32],
 ['Taverna on Homer',-23,430.36,-8,430.36]
]
let distance=0
for(let [name,...points] of walks)for(let path of [points,Array.from({length:points.length},(_,i)=>points[points.length-2-(i&~1)+(i&1)])]){
 let [x,z]=path
 const p={x,z}
 assert(!nav.occupied(x,z),name+' starts against an obstacle')
 for(let i=2;i<path.length;i+=2){
  let a=path[i],b=path[i+1],d=Math.hypot(a-p.x,b-p.z)
  distance+=d
  nav.move(p,a-p.x,b-p.z)
  assert(Math.hypot(a-p.x,b-p.z)<.054,name+' blocked at '+[p.x,p.z])
 }
}
console.log(keys.length+' buildings, '+captions.size+' printed designs, '+seats.length+' guests, '+Math.floor(distance)+' metres checked in both directions')
console.log('Triangles at the three detail levels',triangles)
