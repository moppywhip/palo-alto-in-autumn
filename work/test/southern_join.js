// Called by southern_join.py after checking the campus.bin collision mesh.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

globalThis.stanfordDistrict=true
const {World}=await import('../src/world.js')
const {atStanford}=await import('../src/grounding.js')
const world=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const g=new World(world,null).nav
const {paths,edges}=JSON.parse(readFileSync(0))
let worst=0
for(const [x,z,y] of edges){
 const jump=Math.abs(y-g.height(x,z))
 worst=Math.max(worst,jump)
 assert(jump<=.304,`step ${jump} at ${x},${z}`)
}
console.log('Maximum step across the two meshes',worst.toFixed(3),'m')

// The native probe already checked each of these positions with the
// real capsule. Use its height readings to exercise both hand-offs.
globalThis.stanfordBlocked=()=>false
for(const [name,path] of Object.entries(paths))for(const route of [path,[...path].reverse()]){
 const [x,z,y]=route[0]
 const p={x,z,campusGround:y,cut:null}
 assert.equal(atStanford(x,z),y!==null,name+' entry')
 for(const [X,Z,h] of route.slice(1)){
  globalThis.stanfordGrade=()=>h
  assert.equal(atStanford(X,Z),h!==null,name)
  g.shift(p,X-p.x,Z-p.z,.286)
  assert(Math.hypot(X-p.x,Z-p.z)<1e-5,`${name} stopped at ${p.x},${p.z} before ${X},${Z}`)
  assert.equal(p.campusGround??null,h,name)
 }
}
console.log(Object.keys(paths).join(', '),'passed in both directions')
