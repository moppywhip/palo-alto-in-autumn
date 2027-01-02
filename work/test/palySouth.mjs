// Run with node test/palySouth.mjs from work. Exercise the shared block
// renderer, tree list, curb catalogue and navigation from a fresh city.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {building} from '../src/block.js'
import {withinMap} from '../src/grounding.js'
import {localSites} from '../src/localSites.js'
import {Batch,Frame,bounds,inside} from '../src/mesh.js'
import {specs} from '../src/motors.js'
import {M} from '../src/palette.js'
import {apron} from '../src/aprons.js'
import {churchillRoofs} from '../geo/palySouth.js'
import {churchillSouth} from '../src/palySouth.js'
import {follow,checkSite,checkPaving} from './siteSurvey.js'
import {surface} from './surface.js'

const data=JSON.parse(readFileSync('geo/world.json'))
const ids=new Set(churchillSouth.map(s=>s.id))
const row=id=>data.b.find(rec=>rec[0]===id)
const onMap=outline=>outline.some((x,i)=>!(i%2)&&withinMap(x,outline[i+1]))
assert.equal(ids.size,41)
assert.equal(Object.keys(churchillRoofs).length,ids.size)
const active=[...ids].filter(id=>onMap(row(id)[4]))
assert.equal(active.length,35)
const world=new World(data),g=world.nav
assert.deepEqual([...ids].filter(id=>onMap(row(id)[4])),active)
assert.equal(data.localSites.filter(id=>ids.has(id)).length,ids.size)

// Every pitch adheres to its plane to the precision of the integer
// vertex table. Include the outside loop once to close all edge counts.
let pitches=0
for(const site of churchillSouth){
 const {id}=site,[angle,outline,[,,v,facets,profiles,perimeter]]=churchillRoofs[id]
 assert.equal(localSites[id],site)
 assert.deepEqual(row(id)[4],outline)
 assert(Number.isFinite(angle)&&outline.length===2*profiles.length)
 assert(v.length%3===0&&v.every(Number.isInteger))
 const edges=new Map()
 function trace(loop){
  assert(loop.length>=3&&new Set(loop).size===loop.length,'fold in roof '+id)
  for(const [j,a]of loop.entries()){
   const b=loop[(j+1)%loop.length]
   assert(0<=a&&a<v.length/3)
   const key=Math.min(a,b)*10000+Math.max(a,b)
   edges.set(key,1+(edges.get(key)||0))
  }
 }
 trace(perimeter)
 for(const [sx,sz,...loops] of facets){
  const y=loops.flat().map(i=>v[3*i+2]-(sx*v[3*i]+sz*v[3*i+1])/1000)
  assert((Math.max(...y)-Math.min(...y))/Math.hypot(1,sx/1000,sz/1000)<2.51,'nonplanar roof '+id)
  loops.forEach(trace)
  pitches++
 }
 for(const [key,n] of edges)assert.equal(n,2,'open seam at '+[id,key])
}

// Exercise all three levels, including the rear sheds. The survey mesh
// is checked before the runtime expands renderer instances for leaves.
let total=0
for(const id of ids){
 const rec=row(id)
 let previous=0
 for(const level of [0,1,2]){
  const b=new Batch()
  b.growth=[];b.surveyed=true;b.unsurveyed=[]
  building(b,rec,level)
  assert.equal(b.unsurveyed.length,0)
  assert(b.v.subarray(0,5*b.vi).every(Number.isFinite),'vertex '+id)
  assert(b.i.subarray(0,b.ii).every(i=>i<b.vi),'index '+id)
  assert(b.ii>previous&&b.ii<75000,'unexpected mesh size '+[id,level,b.ii])
  assert(b.growth.length%9===0&&b.growth.every(Number.isFinite),'plants '+id)
  previous=b.ii
  for(let i=0;i<b.vi;i++){
   const [x,y,z]=b.v.subarray(5*i,5*i+3)
   assert(x> -591&&x< -204&&z>1409.5&&z<1475&&y>-.15&&y<10.51,'outside district '+[id,x,y,z])
   assert(Math.hypot(b.n[4*i],b.n[4*i+1],b.n[4*i+2])>119,'invalid normal '+id)
  }
  if(level===2)total+=b.vi
 }
}
assert(total<550000)
for(const [id,extent,high,budget] of [
 [49847,[-590,1411,-543,1459],6.46,15000],
 [49834,[-467,1416,-444,1449],8.976,15500],
 [49917,[-408,1412,-387,1439],8.033,9200],
 [49933,[-388,1412,-358,1444],9.479,11500],
 [49865,[-358,1412,-333,1446],7.479,13400],
 [49899,[-317,1412,-293,1446],[7.184,7.411,7.523],13700],
 [49935,[-294,1412,-277,1447],7.497,9000],
 [49857,[-277,1412,-254,1446],[6.535,6.745,6.857],19000]
])checkSite(data,id,extent,high,budget,[])

// Test the continuous walking strip, including each driveway, on both
// sides of the side streets and all four blocks facing the school.
let samples=0
const routes=[
 [[-581,1412.071],[-446,1412.071]],
 [[-425,1412.071],[-334,1412.071]],
 [[-314,1412.071],[-258,1412.071]],
 [[-237,1412.071],[-207,1412.071]],
 // Madrono, Castilleja and Mariposa round off from the broad landing
 // on Churchill into the residential sidewalk on each side.
 [[-443.49,1415.4],[-443.55,1418],[-443.31,1422],[-443.46,1425],[-448,1452]],
 [[-427.65,1415.4],[-428.38,1418],[-430,1422],[-430.9,1425],[-435.42,1452]],
 [[-331.89,1415.4],[-331.58,1418],[-330.66,1422],[-330.28,1425],[-330.04,1452]],
 [[-316.26,1415.4],[-316.52,1418],[-317.33,1422],[-317.64,1425],[-317.35,1452]],
 [[-255.31,1415.4],[-255.04,1418],[-254.23,1422],[-253.91,1425],[-253.85,1452]],
 [[-239.68,1415.4],[-239.93,1418],[-240.7,1422],[-241.01,1425],[-241.03,1452]]
]
for(const path of routes){
 const east=path[0][1]===path[1][1]
 for(const off of [-.174,.174]){
  const shifted=path.map(([x,z])=>east?[x,z+off]:[x+off,z])
  const heights=follow(g,shifted,.339,.02)
  assert(heights.every(h=>h===.139),'sidewalk cut at '+path[0])
  samples+=heights.length
 }
}
const cuts=g.aprons.filter(r=>ids.has(r[7]))
assert.equal(cuts.length,17)
for(const k of cuts){
 const [x,z,u,v,w,d]=k
 assert(w>1.55&&Math.abs(d-(z>1415?1.798:1.455))<(z>1415?.023:.055),'planting strip '+k)
 const p=t=>[x-v*t+.153*u,z+u*t+.153*v]
 const h=follow(g,[p(-.353),p(d+.829)],.31,.029)
 assert(h[0]===0&&h.at(-1)===.139)
 checkPaving(g,[[apron,k]],[[...p(.055),M.CONCRETE],[...p(.661),M.AGGREGATE]])
 samples+=h.length
}

// Follow the open walks up to each principal door. In particular the
// 30 stoop has four rises and 92 turns to face the side street.
for(const [id,i,u,y,x,z] of [
 [49847,0,1.074,.202,-570.07,1412.05],
 [49846,4,1.37,.291,-532.37,1412.05],
 [49845,0,1.458,.274,-514.15,1412.05],
 [49843,0,1.472,.316,-495.76,1412.05],
 [49836,0,-.164,.326,-478.17,1412.05],
 [49834,9,3.448,.316,-443.59,1425.94],
 [49840,0,-1.291,.746,-418.708,1412.05],
 [49917,0,-1.671,.418,-395.589,1412.05],
 [49933,0,-3.573,.438,-369.321,1412.05],
 [49865,0,-.022,.438,-342.783,1412.05],
 [49899,0,2.55,.349,-303.804,1412.05],
 [49935,0,1.917,.383,-284.454,1412.05],
 [49857,7,-2.561,.298,-253.89,1430.89],
 [49856,3,.048,.15,-241.01,1435.78],
 [49856,2,1.739,.207,-228.934,1412.05]
]){
 const f=localSites[id].frames(null)[i].sub(u,0)
 const [X,,Z]=f.p(0,0,.606)
 const path=follow(g,[[x,z],[X,Z]],.329,.18)
 assert(Math.abs(path.at(-1)-y)<.002,'sill '+id)
 assert(Math.min(...path)>.125,'uncovered walk '+id)
 samples+=path.length
 for(const l of [0,1,2]){
  const b=new Batch()
  b.growth=[]
  building(b,row(id),l)
  const front=surface(b,f,.161,y+1.297,.535)
  assert(front>.014&&front<.512,'door '+[id,l,front])
 }
}
const churchill=id=>[[building,row(id)]]
checkPaving(g,churchill(49840),[
 [-418.714,1413.367,M.BRICKWALK],[-418.723,1418.686,M.CONCRETE],
 [-418.733,1419.032,M.CONCRETE],[-418.731,1419.355,M.CONCRETE],[-418.722,1419.917,M.CONCRETE]
])
checkPaving(g,churchill(49856),[[-236.091,1435.812,M.HERRINGBONE],[-228.901,1418.494,M.HERRINGBONE]])
checkPaving(g,churchill(49857),[[-266.454,1415.309,M.BRICKWALK],[-258.968,1425.478,M.BRICKWALK]])
checkPaving(g,churchill(49933),[[-369.242,1416.541,M.CONCRETE],[-381.022,1417.34,M.CONCRETE]])

// Follow the cross section on both sides of each turn in the lane.
// Perpendicular cuts at the bend would leave a wedge of exposed lawn.
for(const [id,x,z] of [[49840,-409.13,1426.018],[49917,-405.638,1424.671],[49935,-291.855,1432.687]]){
 const checks=[]
 for(const dx of [-1.153,.183,1.174])for(const dz of [-.037,0,.037]){
  assert.equal(g.height(x+dx,z+dz),.135,'open seam in driveway '+id)
  checks.push([x+dx,z+dz,M.CONCRETE])
 }
 checkPaving(g,churchill(id),checks)
}

// Side doors have small concrete landings. Check the mesh, catch a
// hedge crossing a doorway and trace the second tread at higher sills.
let returns=0
for(const {id,base,frames,serviceEntries} of churchillSouth){
 const checks=[]
 for(const [i,x] of serviceEntries){
  const f=frames(null)[i].sub(x,0)
  const pt=d=>{const [u,,v]=f.p(.047,0,d);return [u,v]}
  if(!withinMap(...pt(.573)))continue
  const h=follow(g,[pt(base>.289?1.175:.904),pt(.573)],.315,.196)
  assert.equal(h.at(-1),base,'secondary landing '+id)
  checks.push([...pt(.573),M.CONCRETE])
  if(base>.289)checks.push([...pt(.943),M.CONCRETE])
  returns++
  samples+=h.length
 }
 if(checks.length)checkPaving(g,churchill(id),checks)
}
assert.equal(returns,19)

// The glazing in the converted garage must sit proud of the stucco
// casing and behind the steel stiles, including at the two returns.
for(const level of [0,1,2]){
 const b=new Batch(),F=churchillSouth.find(s=>s.id===49856).frames(null)
 b.growth=[]
 building(b,row(49856),level)
 for(const [i,x]of [[3,-4.286],[3,4.276],[0,-1.764],[1,.281],[2,-.531],[4,4.761],[5,2.042]]){
  const z=surface(b,F[i],x+.132,2.019)
  assert(Math.abs(z-.15)<.001,'steel casement concealed at '+[i,x,z])
 }
}

// Each corner lantern has its own matching light and a clear strip to
// pass it. The tall roadway lights here would be duplicates.
const lamps=world.light.lamps.filter(([x,z])=>x> -505&&x< -410&&z>1405&&z<1411)
assert.equal(lamps.length,2)
for(const [x,z] of [[-501.438,1410.329],[-426.63,1410.329]]){
 assert(lamps.some(([u,v,r,k])=>x===u&&z===v&&r>5&&k>.8))
 assert(g.occupied(x,z,.013)&&!g.occupied(x,z+.936,.332))
}

// Parking dimensions are shared with the native vehicles. Wheels should
// be on the material drawn for that bay, clear of the timber and trunks.
const cars=world.lotCars.filter(([x,z])=>x> -584&&x< -204&&z>1413&&z<1453)
assert.equal(cars.length,15)
const trees=data.t.filter(([x,z])=>x> -590&&x< -204&&z>1409&&z<1453)
for(const [x,z] of trees)for(const id of ids)
 assert(!inside(x,z,row(id)[4]),'tree through roof '+[x,z,id])
assert(trees.some(([x,z,k])=>k===7&&x< -305&&x> -307&&z>1415&&z<1418))
for(const [x,z,a,k,,h] of cars){
 const [length,width]=specs[k],f=new Frame(null,x,z,a)
 const near=g.footprints.filter(poly=>{
  const [lo,top,hi,bottom]=bounds(poly)
  return lo<x+4&&hi>x-4&&top<z+4&&bottom>z-4
 })
 assert.equal(near.filter(poly=>inside(x,z,poly)).length,1,'parking collision '+[x,z])
 for(const i of [-.497,0,.497])for(const j of [-.497,0,.497]){
  const [X,,Z]=f.p(i*length,0,j*width)
  assert(Math.abs(g.height(X,Z)-h)<.006,'paving beneath car '+[X,Z])
  for(const [tx,tz,,,r,d] of trees)assert(Math.hypot(X-tx,Z-tz)>Math.max(.119,r*.049,d*.53),'car hits trunk')
  for(const poly of near)if(!inside(x,z,poly))assert(!inside(X,Z,poly),'car obstruction '+[X,Z])
 }
}
console.log('Churchill Avenue',active.length,'structures inside the walkable area,',ids.size,'total,',pitches,'sealed pitches,',total,'near vertices,',samples,'walking samples,',cuts.length,'curb cuts,',cars.length,'cars')
