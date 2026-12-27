import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {checkCell} from '../src/verify.js'
import {Walker} from '../src/walker.js'
import {places} from '../src/places.js'
import {building} from '../src/block.js'
import {byronSite} from '../src/byron555.js'
import {byronGrade} from '../src/byronGarage.js'
import {tour} from './sidewalkTour.mjs'
const d=JSON.parse(readFileSync('geo/world.json')),w=new World(d,null),g=w.nav
const state=[d.s.length,d.t.length,d.shrub.length]
byronSite(d)
assert.deepEqual([d.s.length,d.t.length,d.shrub.length],state)
const b=d.b.find(v=>v[0]===62553)
setPrinter(()=>[0,0,1,1])
for(let l=0;l<=2;l++){
 const a=new Batch
 building(a,b,l)
 checkCell({x:805,z:92,extra:21,k:62553},a)
 let base=99,peak=0
 for(let i=0;i<a.vi;i++){
  base=Math.min(base,a.v[5*i+1])
  peak=Math.max(peak,a.v[5*i+1])
 }
 assert(base< -3.08&&peak>=16.5&&peak<18.2)
}
assert.equal(d.surveyedAprons.filter(k=>k[7]===62553).length,3)
assert.equal(d.t.filter(([x,z,k])=>k===7&&x>=780&&x<799&&z>126&&z<134).length,2)
for(let [x,z]of [[785.31,90.35],[782.916,87.38],[786.062,120],[822.48,93]])assert(g.inside(x,z),'missing wall '+[x,z])
assert.equal(g.here({x:781,z:90.7}),'The Hamilton')
assert.equal(byronGrade(776.97,64),null)
assert.equal(byronGrade(790,67),null)
assert(g.height(795.82,64)<-3)
assert(g.height(777.1,64)>.126)
assert(g.height(792.601,59.365)>.091)
const walker=new Walker(w)
for(let i=0;i<places.length;i++){
 walker.go(i)
 const {x,z,cut}=walker.p
 assert(!g.inside(x,z)&&!g.occupied(x,z,.248,!!cut),places[i].name)
}
console.log(tour(w,{
 byron:[[776.155,51.702],[776.155,131.029]],
 drive:[[772.713,76.132],[778.95,76.132],[779.179,114.911],[772.91,115.232]],
 center:[[776.145,90.362],[780.663,90.357],[784.525,90.311]],
 right:[[778.02,92.277],[780.716,92.182],[783.728,91.981],[783.825,90.297]],
 left:[[778.02,88.427],[780.631,88.427],[783.728,88.583],[783.787,90.217]],
 garage:[[772.321,63.704],[776.202,63.794],[788.102,63.686],[793.621,62.381],[796.081,62.598]],
 gutter:[[777.368,61.486],[795.31,61.486],[795.428,66.064],[777.376,66.064]],
 hedgeDoor:[[811.549,134.729],[811.552,130.701]],
 hamilton:[[779.231,134.626],[842.183,134.626]],
 middlefield:[[844.107,133.769],[844.107,78.15]]
}))
