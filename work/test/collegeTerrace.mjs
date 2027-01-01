// The former scenery edge passed through College and California. Walk
// both sidewalks across it and check the road surface out to Wellesley.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {Grounds} from '../src/grounding.js'
import {ash} from '../src/calAshPlan.js'
import {bounds} from '../src/mesh.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const g=new Grounds(data),f=ash(null)
const names=new Set(['Wellesley Street','Williams Street','College Avenue','California Avenue'])
const lengths=new Map()
let points=0
function probe(x,z,k){
 assert.equal(g.skin(x,z),k,'Wrong surface at '+[x,z])
 if(k===1)assert.equal(g.height(x,z),0,'Step in road at '+[x,z])
 points++
}
for(const [name,,,,,,line] of data.r){
 if(!names.has(name)||bounds(line)[0]>-953)continue
 for(let i=2;i<line.length;i+=2){
  const [x,z,X,Z]=line.slice(i-2,i+2),d=Math.hypot(X-x,Z-z)
  // The Wellesley dead ends have a slightly skewed cap. Use the
  // midpoint of each interval, including the last before the kerb.
  const n=Math.ceil(d/.116)
  for(const side of [-1.31,0,1.31])for(let j=0;j<n;j++){
   const a=x+(X-x)*(j+.5)/n-side*(Z-z)/d
   const b=z+(Z-z)*(j+.5)/n+side*(X-x)/d
   if(a< -1152||b<2141||b>2804||a> -912)continue
   probe(a,b,1)
  }
  lengths.set(name,(lengths.get(name)||0)+d)
 }
}
for(const [name,min] of [['Williams Street',390],['Wellesley Street',420],
 ['College Avenue',218],['California Avenue',244]])assert(lengths.get(name)>min,name)

// Local lines through the east and west ends of each block.
for(const [u,U,v,V] of [
 [-345,-399,-209.77,-210.06],[-345,-399,-191.83,-192.14],
 [-333,-399,-8.56,-9.05],[-332,-399,6.952,7.08],
 [-425,-490,-210.22,-210.713],[-425,-490,-192.27,-192.68],
 [-425,-490,-9.24,-9.55],[-425,-490,6.968,6.701],
 [-522,-547,-210.92,-211.06],[-522,-547,-192.71,-192.84],
 [-521,-559,-9.93,-10.18],[-521,-559,6.64,6.329]
]){
 for(const offset of [-.248,0,.248]){
  for(let i=0;i<=600;i++){
   const [x,,z]=f.p(u+(U-u)*i/600,0,v+offset+(V-v)*i/600)
   probe(x,z,2)
  }
 }
}
const inTerrace=(x,z)=>x>=-1153&&x< -953&&z>=2140&&z<=2805
const trees=data.t.filter(([x,z])=>inTerrace(x,z)).length
const roofs=data.b.filter(b=>{
 const [x,z,X,Z]=bounds(b[4])
 return inTerrace((x+X)/2,(z+Z)/2)
}).length
assert(roofs>=150&&trees>=560,'Terrace roof or canopy gap')
console.log({points,trees,roofs})
