import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch,inside} from '../src/mesh.js'
import {building} from '../src/block.js'
import {setPrinter} from '../src/atlas.js'
import {hamiltonParking} from '../src/hamiltonSite.js'
import {checkCell} from '../src/verify.js'
import {tour} from './sidewalkTour.mjs'

const d=JSON.parse(readFileSync('geo/world.json')),w=new World(d,null),g=w.nav
const titles=new Set
setPrinter(id=>{titles.add(id.split('/')[0]);return [0,0,1,1]})
let triangles=0
for(let [id,roof] of [[55793,7.604],[55792,6.599],[55877,5.634],[55791,4.72],
 [63918,3.048],[55795,3.358],[55794,4.239],[55790,3.674]]){
 const rec=d.b.find(r=>r[0]===id)
 assert(!rec[11])
 for(let l=0;l<3;l++){
  const b=new Batch
  b.growth=[]
  building(b,rec,l)
  checkCell({x:756,z:174,k:id,extra:12},b)
  let high=-1,low=10
  for(let j=0;j<b.vi;j++){
   high=Math.max(high,b.v[j*5+1])
   low=Math.min(low,b.v[j*5+1])
  }
  assert(Math.abs(roof-high)<.129,id+' ridge '+high)
  if(id===55877)assert(low< -1)
  triangles+=b.ii/3
 }
}
for(let n of ['620','626','628','636','638','640','642','644'])assert(titles.has(n),n)
for(let [x,id]of [[726.239,55793],[740.412,55792],[755.594,55877],[763.711,55877],[784.287,55791]]){
 const a=g.aprons.find(p=>p[7]===id&&Math.abs(p[0]-x)<.013)
 assert(a&&Math.abs(a[1]-148.075)<.008)
}
for(let c of hamiltonParking){
 const [x,z,,, ,y]=c
 assert(w.life.list.includes(c)&&g.inside(x,z)&&Math.abs(y-g.height(x,z))<.019,'parking at '+c)
}
for(let [x,z,y]of [[755,152,.136],[754,155,-.262],[761,161,-.896],[755,165,-.94],[756,172,-1.036],[767.33,164.08,1.676]]){
 assert(Math.abs(y-g.height(x,z))<.012,'terrain at '+[x,z])
 if(y>=0)continue
 for(let rows of g.groundCuts)for(let [k,p]of rows)assert(!inside(x,z,p),k+' surface still covers '+[x,z])
}
console.log({triangles,labels:[...titles]})
console.log(tour(w,{
 along:[[715.095,150.151],[785.78,150.235]],
 along2:[[718.254,151.086],[786.764,151.13]],
 courtyard:[[728.021,149.977],[727.999,154.545],[731.973,154.596],[731.973,157.351]],
 house:[[749.238,149.971],[749.238,158.456]],
 duplex:[[775.713,150.121],[775.696,158.836]],
 top:[[767.268,150.161],[767.291,164.441]],
 carport:[[754.821,149.993],[754.819,178.534],[758.983,178.55],[758.985,171.557]],
 ramp:[[761.369,150.165],[761.386,171.972],[757.428,171.989],[754.987,169.783],[754.991,149.997]],
 east:[[763.883,149.942],[763.737,159.282],[761.537,159.909],[761.461,163.511]],
 garages:[[784.045,150.171],[784.038,166.792]]
}))
