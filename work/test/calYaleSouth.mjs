import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {localSites} from '../src/localSites.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {southStops} from '../src/calYaleSouthCross.js'
import {onRamp} from '../src/crosswalk.js'
import {checkSiteFaces} from './planeFaces.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=ash(null)
const properties=[44343,44344,44345,44645,67574,67575]
for(const id of properties)assert.equal(localSites[id].id,id)
let steps=0
const where=({x,z})=>atAsh(x,z).map(v=>+v.toFixed(3))
function travel(route){
 const start=f.sub(...route[0])
 const p={x:start.x,z:start.z}
 g.stream.spawn(p,false)
 for(let j=1;j<route.length;j++){
  const {x,z}=p,{x:X,z:Z}=f.sub(...route[j])
  const n=Math.ceil(Math.hypot(X-x,Z-z)/.072),dx=(X-x)/n,dz=(Z-z)/n
  for(let i=1;i<=n;i++){
   const y=g.floor(p)
   g.move(p,dx,dz)
   const Y=g.floor(p)
   assert(Math.hypot(p.x-x-i*dx,p.z-z-i*dz)<.023,'Blocked at '+where(p)+' toward '+route[j])
   assert(Math.abs(y-Y)<.166,'Abrupt rise at '+[where(p),y,Y])
   steps++
  }
 }
 return p
}
function both(points){
 for(let route of [points,points.slice().reverse()])assert(!travel(route).deck)
}

// Check all seven recent entrances and the original Mayfield lip.
const cuts=g.aprons.filter(a=>properties.includes(a[7]))
assert.equal(cuts.length,8)
for(let k of cuts){
 const [x,z,u,v,w,d]=k
 for(let a=-w+.013;a<w;a+=.129){
  for(let t of [.23,d*.5,d-.039,d-.001]){
   const X=x+u*a-v*t,Z=z+v*a+u*t
   assert(Math.abs(g.height(X,Z)-onRamp(k,X,Z))<1e-5,'Apron covered at '+where({x:X,z:Z}))
  }
 }
}

const fans=data.diagonal.filter(([x,z])=>{
 const [u,v]=atAsh(x,z)
 return u>-327&&u<-309&&v>-11&&v<-6
})
assert.equal(fans.length,2)
assert(fans.every(r=>r[6]==='yellow'))
for(const [[u,v]]of southStops){
 const q=f.sub(u,v)
 assert(g.occupied(q.x,q.z,.04))
}
// The northbound rider stays clear of the five occupied bays between
// 550 and 2345. Ride both turns and opposite lanes at California.
const cars=world.lotCars.filter(([x,z])=>{
 const [u,v]=atAsh(x,z)
 return u>-314.4&&u<-313.6&&v>-63&&v<-15
})
assert.equal(cars.length,5)
for(let [x,z]of cars)assert(g.inside(x,z)||g.occupied(x,z,.1))
both([[-316.661,-83.022],[-316.73,-6.711],[-314.719,-2.078],[-310.417,2.389],[-305.661,4.721],[-220.042,5.141]])
both([[-223.58,-5.241],[-303.11,-5.734],[-312.526,-4.617],[-316.402,-7.931],[-316.46,-86.165]])
both([[-348.578,2.109],[-324.82,2.163],[-311.322,2.263],[-223.637,3.337]])
both([[-345.149,-4.909],[-325.183,-4.798],[-318.119,-3.632],[-311.014,-3.863]])
// Continue on foot around both corners and through the parking lots.
both([[-311.533,-89.212],[-311.628,-57.152],[-311.747,-10.278],[-311.671,-9.095],[-310.751,-8.205],[-270.616,-7.674],[-218.94,-7.616]])
both([[-326.113,-37.773],[-325.782,-12.236],[-326.057,-8.68],[-330.014,-8.544]])
both([[-322.915,7.236],[-303.339,7.493],[-297.062,7.549],[-253.132,7.816],[-243.211,7.854]])
both([[-308.052,-92.402],[-274.441,-92.26],[-244.153,-92.022],[-229.263,-91.964],[-225.593,-90.968],[-221.63,-90.835]])
both([[-289.914,-95.673],[-289.914,-72.195]])
both([[-281.532,-95.24],[-281.532,-87.467],[-279.788,-82.224],[-279.784,-48.722]])
both([[-264.218,-95.308],[-264.239,-84.083],[-265.291,-79.982]])
both([[-245.203,-96.264],[-245.081,-85.29],[-244.291,-67.236],[-242.091,-58.443],[-241.221,-8.753]])
both([[-315.876,-38.263],[-300.631,-38.467],[-261.562,-38.645],[-261.521,-14.355],[-264.238,-7.768],[-264.238,-4.771]])
both([[-248.104,4.491],[-248.104,18.257]])
const triangles=checkSiteFaces(properties.slice(0,4).map(id=>localSites[id]),data,localSites)
console.log({steps,aprons:cuts.length,ramps:fans.length,cars:cars.length,triangles})
