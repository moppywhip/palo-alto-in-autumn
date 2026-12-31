import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {Batch} from '../src/mesh.js'
import {postLines} from '../src/lines.js'
import {lincolnHomes} from '../src/lincoln.js'
import {lincolnRoofs} from '../geo/lincoln.js'
import {places,closest} from '../src/places.js'
import {setPrinter} from '../src/atlas.js'
import {gardenModels} from '../src/understory.js'

setPrinter(()=>[0,0,1,1])
const d=JSON.parse(readFileSync('geo/world.json')),w=new World(d,null),g=w.nav,walk=new Walker(w)
const {hypot,abs}=Math
let samples=0,notable=0,houses=0
function open(x,z,X,Z){
 const n=Math.ceil(hypot(X-x,Z-z)/.032)
 for(let j=0;j<=n;j++){
  const u=x+(X-x)*j/n,v=z+(Z-z)*j/n
  assert(!g.inside(u,v)&&!g.occupied(u,v,.286),'Blocked footpath at '+[u,v])
  samples++
 }
}
for(let z of [835.36,835.64,836.023,851.029,851.352,851.635])open(7.952,z,77.79,z)
for(let z of [851.093,851.325,851.641])open(-44.937,z,-7.923,z)
for(let x of [-7.592,-7.815,-8.112])open(x,843.7,x,868.55)
for(let z of [863.378,863.716,863.989])open(-7.923,z,-13.413,z)
for(let x of [-39.033,-36.782,-34.62])open(x,848.16,x,856.431)
assert(g.inside(-35.552,861.913))
assert(g.inside(-16.931,865.987))
assert(g.occupied(-25.531,853.22,.118))
for(let z of [835.203,835.561,835.94])open(-45.456,z,-7.815,z)
for(let x of [-8.139,-7.875,-7.46])open(x,802.45,x,843.713)
for(let z of [811.927,812.237,812.552])open(-7.953,z,-12.229,z)
assert(g.inside(-16.97,813.35))
assert(g.inside(-36.32,806.45))
assert(g.occupied(-37.713,813.913,.13))
for(let x of [-43.551,-43.238,-42.769])open(x,816.511,x,801.865)
for(let x of [-14.093,-13.544,-13.224])open(x,835.403,x,832.413)
for(let x of [-30.765,-30.608,-30.314])open(x,835.614,x,822.883)
for(let x of [-43.656,-43.239,-42.769])open(x,841.204,x,816.453)
assert(g.inside(-29.026,820.842))
assert(g.inside(-12.631,821.891))
assert(g.inside(-35.384,833.158))
assert(g.occupied(-6.36,830.238,.149))
// The Emerson walk must remain clear across the lot lines and
// each new entrance must be reachable up to the foot of its stairs.
for(let x of [7.817,7.997,8.195])open(x,765.621,x,867.77)
for(let z of [770.705,770.996,771.287])open(7.957,z,17.947,z)
for(let z of [787.179,787.52,787.841])open(7.949,z,17.553,z)
for(let p of [[11.494,775.548],[19.986,769.198],[19.918,784.016],[20.359,787.734],[16.347,792.087],[31.952,771.092]])assert(g.inside(...p)||g.occupied(...p,.112),'Missing Emerson obstacle at '+p)
for(let x of [-7.493,-7.787,-8.134])open(x,773.21,x,802.481)
for(let [id,z]of [[50511,785.397],[50543,800.746]]){
 const cut=g.aprons.find(p=>p[7]===id)
 assert(cut&&abs(cut[1]-z)<.02&&cut[4]>2)
 assert(g.height(cut[0]-.021,z)<.051)
 open(-5.289,z,-10.513,z)
}
for(let z of [778.593,778.912,779.217])open(-7.893,z,-11.994,z)
for(let z of [792.119,792.427,792.74])open(-7.897,z,-11.792,z)
for(let z of [800.377,800.712,801.025])open(-7.926,z,-29.998,z)
for(let x of [-42.857,-43.221,-43.6])open(x,773.537,x,802.261)
for(let p of [[-12.919,778.922],[-14.851,780.197],[-14.972,792.821],[-13.184,792.795],[-35.779,800.26],[-39.117,785.5]])assert(g.inside(...p),'Missing porch or garage at '+p)
// Both faces of Emerson south of the Laumeister house. One approach
// passes under a side roof, the other continues past the side entrance.
for(let x of [-7.59,-7.87,-8.17,7.61,7.91,8.2])open(x,868.01,x,904.013)
for(let z of [885.922,886.217,886.551])open(-7.935,z,-13.487,z)
for(let z of [875.877,876.532,877.25])open(-7.852,z,-28.106,z)
for(let z of [893.269,893.624,893.889])open(7.942,z,15.285,z)
for(let z of [900.838,901.207,901.605])open(7.874,z,31.348,z)
for(let [x,z]of [[-14.603,886.246],[-17.719,894.077],[-29.181,876.676],
 [-35.197,881.508],[16.298,893.683],[18.109,891.102],[34.703,891.661],[32.388,901.213]])
 assert(g.inside(x,z),'Missing steps, wing or outbuilding at '+[x,z])
for(let x of [20.676,25.346,29.58])assert(g.occupied(x,902.307,.126))
let upperSashes=0

for(let x of [7.783,7.993,8.217])open(x,867.74,x,888.838)
for(let z of [870.142,870.462,870.798])open(7.858,z,32.816,z)
for(let z of [874.527,874.774,875.032])open(7.833,z,14.918,z)
for(let z of [850.692,850.972,851.225])open(117.876,z,162.599,z)
for(let x of [162.147,162.473,162.816])open(x,849.11,x,869.932)
for(let z of [857.174,857.373,857.549])open(162.482,z,156.965,z)
for(let x of [133.784,134.052,134.279])open(x,851.444,x,860.799)
for(let [x,z]of [[17.265,875.41],[27.66,880.42],[30.077,875.438],[36.77,870.361],
 [134.036,864.327],[146.155,859.654],[154.721,861.21],[155.868,857.416],[160.663,859.216]])
 assert(g.inside(x,z),'Missing exterior collision at '+[x,z])
for(let x of [78.3,78.6,78.914])open(x,790,x,868.89)
for(let z of [801.608,801.892,802.246])open(7.915,z,15.274,z)
for(let z of [799.334,800.846,803.284,807.174])assert(g.occupied(9.662,z,.127))
for(let x of [22.474,22.637,22.785])open(x,835.59,x,830.69)
for(let x of [65.733,66,66.312])open(x,835.61,x,830.22)
for(let z of [862.354,862.667,863.312])open(8.131,z,12.219,z)
for(let x of [45.59,46.093,47.605,48.916,49.584])open(x,846.63,x,855.465)
for(let x of [42.05,42.773,43.28,43.928,44.56])open(x,835.435,x,812.03)
assert(g.inside(18,833.713))
assert(g.inside(26.31,833.713))
assert(g.inside(9.57,830))
assert(g.inside(30.51,833.17))
assert(g.inside(22.632,829.62))
// Follow the walk to Lincoln, where the utility pole marks
// the edge of the grass. Cross on its west side.
for(let x of [91.736,92.051,92.413])open(x,811.621,x,836.409)
for(let x of [91.239,91.426,91.671])open(x,835.679,x,847.098)
assert(g.occupied(92.342,837.661,.148))
for(let z of [822.498,822.774,823.061])open(92.042,z,98.731,z)
for(let z of [835.285,835.627,836.093])open(91.917,z,129.984,z)
for(let x of [126.781,127.689,128.589])open(x,843.492,x,806.661)
assert(g.inside(102.974,822.573))
assert(g.inside(113.731,825.292))
assert(g.inside(123.258,818.385))
assert(g.occupied(94.297,823.759,.125))
assert(g.occupied(115.097,830.533,.12))
for(let x of [91.736,92.051,92.413])open(x,847.098,x,869.01)
for(let z of [851.072,851.386,851.714])open(92.01,z,126.75,z)
for(let x of [126.781,127.689,128.589])open(x,843.492,x,867.41)
assert(g.inside(100.29,862.513))
assert(g.occupied(93.93,861.023,.11))
// The shared mast at Lincoln is inside the planting strip. Ramona has
// uninterrupted walks on both sides and room to reach the three stoops.
for(let x of [78.3,78.6,78.914]){
 open(x,773.11,x,790)
 open(x,868.89,x,907.51)
}
for(let x of [91.736,92.051,92.413]){
 open(x,773.11,x,811.621)
 open(x,869.01,x,907.51)
}
for(let z of [800.62,800.84,801.06])open(78.33,z,76.615,z)
for(let z of [797.34,797.582,797.814])open(92.183,z,99.1,z)
for(let z of [879.64,880.044,880.449])open(92.183,z,96.43,z)
for(let z of [869.51,870.318,871.11])open(92.051,z,115.21,z)
for(let x of [126.781,127.689,128.589])open(x,867.41,x,895.52)
assert(g.inside(98.54,880.046))
assert(g.occupied(93.173,890.123,.124))
// Check the paths from the west sidewalk and alongside the two
// service buildings. Lincoln sits between these groups of houses.
for(let z of [875.186,875.503,875.823])open(78.584,z,70.023,z)
for(let z of [888.821,889.139,889.448])open(78.584,z,72.959,z)
for(let z of [895.966,896.55,897.193])open(78.58,z,54.881,z)
for(let z of [881.665,881.819,882.041])open(77.881,z,50.998,z)
for(let x of [51.174,51.815,52.371])open(x,881.923,x,877.683)
for(let [x,z] of [[68.886,875.544],[71.86,889.149],[46.741,880.011],[46.363,896.726]]){
 assert(g.inside(x,z),'Missing Ramona collision at '+[x,z])
}
assert(g.inside(116.523,859.439))
assert(g.inside(100.63,857.163))
for(let [run] of postLines)for(let [x,z] of run){
 assert(g.skin(x,z)===0,'Pole on the sidewalk or in traffic at '+[x,z])
 assert(g.occupied(x,z,.1))
}
for(let [id,fn] of Object.entries(lincolnHomes)){
 const r=d.b.find(t=>t[0]===Number(id))
 assert(r,'Missing city outline for '+id)
 if(lincolnRoofs[id])assert.equal(r[4],lincolnRoofs[id][0])
 houses++
 for(let level=0;level<3;level++)for(let mac of [false,true]){
  let b=new Batch()
  if(mac){b.growth=[];b.expandGarden=true}
  fn(b,r,level)
  assert(b.vi>0&&b.ii>0&&b.ii%3===0)
  assert(b.v.subarray(0,b.vi*5).every(Number.isFinite),'Non-finite component at '+id)
  assert(b.i.subarray(0,b.ii).every(i=>i<b.vi))
  if(!mac)continue
  if(id==='50531'&&level===2){
   // Upper lights must project far enough through the tilted front
   // of the cross gable. Its plane runs at 19 metres rise per metre.
   for(let i=0;i<b.vi;i++){
    let x=b.v[i*5],y=b.v[i*5+1],z=b.v[i*5+2]
    if(y<4.2||z<769.9||z>772.4||x>22||b.n[i*4+3]!==23)continue
    assert(x<21.102+(y-5.873)/19-.018,'Buried sash at '+[x,y,z])
    upperSashes++
   }
  }
  assert(b.growth.length%9===0&&b.growth.every(Number.isFinite))
  for(let j=0;j<b.growth.length;j+=9){
   let [x,y,z,r,h,c,m]=b.growth.slice(j,j+7)
   assert(Number.isInteger(m)&&m>=0&&m<gardenModels)
   if(m>=12&&level===2)notable++
  }
 }
}
assert(upperSashes>=4)
assert(notable>=35)
assert.equal(places[10].id,'lincoln')
walk.go(10)
assert.equal(closest(walk.p,true),places[10])
assert.equal(walk.place,'Lincoln Avenue')
const trips=[]
for(let [i,j]of [[0,10],[10,8],[10,9],[10,0],[6,10],[10,6],[9,10],[8,10]]){
 walk.go(i)
 assert(walk.guide(j),'Missing route from '+i+' to '+j)
 const t=walk.trail
 let n=0
 while(!t.finished&&n++<23000){
  t.advance(g,walk.p,.143)
  assert(t.stalled<.62,'Route stalled at '+[walk.p.x,walk.p.z])
 }
 assert(t.finished)
 assert(hypot(walk.p.x-places[j].x,walk.p.z-places[j].z)<.096)
 trips.push([i,j,Math.round(t.total)])
}
console.log({houses,samples,notable,trips})
