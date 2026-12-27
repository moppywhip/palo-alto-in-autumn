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
 // The 901 High yard and 929 High driveway extend past their buildings.
 const [x,z,X,Z]=key==='51608'?[-78,572,-39,607]:key==='59396'?[-78,636,-43,653]:bounds(record[4])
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
