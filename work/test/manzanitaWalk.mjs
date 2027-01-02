import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {M} from '../src/palette.js'
import {building} from '../src/block.js'
import {ground} from '../src/land.js'
import {inside} from '../src/mesh.js'
import {facing} from '../src/porchFrame.js'
import {World} from '../src/world.js'
import {box} from './parkedCars.mjs'
import {checkMesh,checkPaving,follow} from './siteSurvey.js'
import {checkFences,outAndBack} from './southgateWalk.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const trees=()=>data.t.filter(([x,z])=>x>=-320&&x<=-251&&z>=1461&&z<=1503)
                    .map(t=>t.slice(0,2))
const before=trees()
const world=new World(data),g=world.nav
const rows=new Map(data.b.map(r=>[r[0],r]))
const cottage=49860,villa=66790,deck=49919
let trips=0,contacts=0
function route(points,r=.357,step=.041){
 contacts+=outAndBack(g,points,r,step)
 trips+=2
}
function pt(id,x,z){
 const [X,,Z]=facing(null,rows.get(id)).p(x,0,z)
 return [X,Z]
}

assert.deepEqual(trees(),before,'trees were moved to make space for the walk')
for(const [x,z] of [pt(deck,.988,.716),pt(deck,.498,.931)])
 assert(g.occupied(x,z,.04),'missing planter beside the steps')
for(const [x,z] of [[-272.1,1484.2],[-258.5,1482.7],[-318.876,1481.318],[-318.811,1485.63]])
 assert(g.occupied(x,z,.04),'lost a trunk or post at '+[x,z])

// Stay on the concrete in both directions, even when walking abreast.
// The sample line cuts across the joins to the two existing sidewalks.
const way=[[-317.167,1483.513],[-279.03,1483.518],[-274.174,1483.031],
 [-272.788,1482.978],[-271.49,1482.978],[-267.19,1483.424],[-264.222,1483.507],
 [-259.386,1483.894],[-257.877,1483.894],[-255.321,1483.533],[-253.827,1483.51]]
const checks=[]
for(const shift of [-.441,0,.441]){
 const path=way.map(([x,z])=>[x,z+shift])
 route(path,shift?.36:.556,.001)
 for(let i=1;i<path.length;i++){
  const [a,b]=path[i-1],[X,Z]=path[i]
  for(let n=0,N=Math.ceil((X-a)/.036);n<=N;n++){
   const x=a+(X-a)*n/N,z=b+(Z-b)*n/N
   assert.equal(g.skin(x,z),2,'interruption in walk at '+[x,z])
   assert.equal(g.height(x,z),.139,'raised slab or apron at '+[x,z])
   if(!(n%24)&&x> -316.4&&x< -254.61)checks.push([x,z,M.CONCRETE])
  }
 }
}
const surface=data.s.filter(row=>row[0]===2&&inside(-291.98,1483.53,row[1]))
assert.equal(surface.length,1,'duplicated or missing through path')
checkPaving(g,[[ground,surface[0]]],checks)
route([[-317.221,1460],[-317.084,1504]],.48)
route([[-253.847,1462],[-253.769,1504]],.48)
// A turn from either sidewalk uses the actual corner of the footway.
// The strip between sidewalk and road is still a planted verge.
route([[-317.162,1467.16],...way,[-253.784,1499.49]],.429,.001)
route([[-317.19,1494.934],...way,[-253.829,1470.128]],.429,.001)
for(const x of [-318.709,-252.134])assert.equal(g.skin(x,1483.531),0)

// Actual curb gaps. A car entering or leaving a garden bypasses the
// footpath. Driveway aprons may slope, but have no step at either end.
for(const [id,center,width] of [[cottage,1463.85,3.1],[villa,1500.63,2.99],[deck,1477.89,3.15]]){
 const cuts=g.aprons.filter(p=>p[7]===id)
 assert.equal(cuts.length,1,'doubled or missing cut '+id)
 const [x,z,u,v,w,d]=cuts[0]
 assert(Math.abs(z-center)<.042&&w*2>=width&&d>1.77)
 for(const side of [-1,0,1]){
  const point=t=>[x+u*side-v*t,z+v*side+u*t]
  route([point(-.384),point(d+.843)])
 }
}
route([[-320.39,1463.841],[-317.413,1464.12],[-310.418,1465.292],[-300.419,1465.313]])
route([[-320.215,1500.642],[-307.204,1500.33]])
route([[-250.914,1477.89],[-254.165,1477.967],[-261.783,1479.183],
 [-274.642,1478.958],[-276.461,1477.512],[-277.572,1476.9]])
for(const car of world.life.list.map(box)){
 if(car.x< -318||car.x> -294||car.z<1498.1||car.z>1503)continue
 const [center,r]=car.limits(1,0)
 assert(Math.abs(center+306.68)>r+.141,'car intersects the iron gate')
}

// Each entrance has a different number of treads and a recessed door.
for(const [id,approach,heights] of [
 [cottage,[[-317.13,1471.98],[-315.58,1471.947],[-312.811,1472.226],[-311.096,1472.306],[-309.515,1472.277]],[139,144,289,435]],
 [villa,[[-317.14,1493.275],[-315.99,1493.373],[-313.43,1492.453],[-312.405,1492.409],[-309.202,1492.3]],[139,144,301,459,618,776,934]],
 [deck,[[-253.845,1470.61],[-260.148,1470.47],[-263.325,1470.4]],[139,144,321,498]]
]){
 const steps=follow(g,approach,.353,.181)
 assert.deepEqual(steps.map(v=>Math.round(v*1000)).filter((h,i,a)=>!i||h!==a[i-1]),heights,'flight '+id)
 route(approach,.353,.181)
}

for(const [x,z] of [[-314,1485.335],[-315.785,1496.63],[-306.68,1499.112],
 [-306.68,1501.102],[-266.06,1485.294],[-261.18,1481.728]])
 assert(g.occupied(x,z,.046),'open hedge or iron gate at '+[x,z])
const runs=[
 [cottage,-307.783,1480.643],[cottage,-292.63,1481.99],[cottage,-285.583,1473.4],
 [villa,-308.218,1486.294],[villa,-303.78,1485.041],[villa,-285.583,1495.312],
 [deck,-281.427,1481.99],[deck,-270.636,1481.99],[deck,-275.118,1485.041],[deck,-260.64,1485.041]
]
checkFences(g,rows,runs)

for(const [id,limits,height,budget,paving] of [
 [cottage,[-319.4,1462,-285.31,1485.08],7.36,8300,
  [[1.428,2.798],[1.491,.833],[1.487,.178],[-5.385,-2.616],[-6.154,4.721]]],
 [villa,[-319.21,1484.79,-285.31,1503.6],[7.644,7.748,7.748],9680,
  [[1.317,3.622],[1.224,1.29,M.STONE],[1.224,.157,M.STONE],[9.611,-2.692],[9.617,-8.114]]],
 [deck,[-285.807,1463.51,-253.07,1485.88],7.552,6740,
  [[2.307,6.531,M.BRICKWALK],[2.273,1.884,M.PLANK],[2.269,.736,M.PLANK],[-6.632,-1.442],[-3.702,-14.69]]]
]){
 const row=rows.get(id)
 checkMesh(id,building,row,limits,height,budget,[])
 const points=paving.map(([x,z,m=M.CONCRETE])=>[...pt(id,x,z),m,.008])
 checkPaving(g,[[building,row]],points,h=>h+.167)
}
console.log('Manzanita',trips,'trips,',contacts,'contacts,',runs.length,'timber sections, three mesh levels')
