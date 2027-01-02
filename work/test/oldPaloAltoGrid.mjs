// Exercise all changes in row width without requiring a city build.
// Optionally pass the path to a compiled test/streetSearch.cpp for parity.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {Grounds,withinMap} from '../src/grounding.js'
import {streetGrid,townGrid,ix,iz,reverse} from '../src/streetGrid.js'
import {Paths} from '../src/walk.js'
import {baseMap,mapGuide,mapSheet} from '../src/mapping.js'
import {calUnderPaths} from '../src/calUnderPlan.js'
import {targets,targetsFor} from '../src/directory.js'
import {southernOutings} from '../src/outings.js'
import {southernMargin} from '../src/oldPaloAltoBounds.js'
import {streets} from '../mac/streets.mjs'

const data={oldPaloAlto:true,r:[
 ['Bryant Street',5,0,0,0,0,[170,1460,170,2460]],
 ['California Avenue',8,0,0,0,0,[-762,2467,-282,2480]]
]}
const layout=streetGrid(data)
assert.equal(targetsFor({}),targets)
const arrivals=targetsFor(data)
const southernDoors=['entry:Mini Cat Town','entry:Jack in the Box','entry:Starbird',
 'entry:College Terrace Library','entry:Odori Sushi','entry:Real Produce International Market','entry:Pop Tea Bar']
assert.deepEqual(arrivals.filter(t=>!southernDoors.includes(t.id)),targets.concat(southernOutings))
for(const id of southernDoors)assert(arrivals.some(t=>t.id===id&&withinMap(t.x,t.z,data)),id)
assert.equal(new Set(targetsFor(data).map(t=>t.id)).size,targetsFor(data).length)
assert(!targets.some(t=>['walk:green-east','walk:coupa','walk:old-union','walk:tresidder'].includes(t.id)))
for(const t of southernOutings){
 assert(!targets.includes(t))
 assert(withinMap(t.x,t.z,data),t.name)
 // The southbound train departs from the original Palo Alto station.
 assert.equal(withinMap(t.x,t.z,{}),t.id==='walk:rail-palo',t.name)
}
assert.equal(streetGrid({}),townGrid)
assert.equal(layout.bands.length,6)
// Include the two bands with a negative origin past Cornell.
// The final band reaches the two pitches and the station.
assert.equal(layout.count-townGrid.count,554*2259+361*1609+224*3212+449*3212+382*1523)
for(const p of [[-310.01,1453.01],[-311,2155.99],[-976.01,2307.99],[-1147.01,2308],[-720,1832],[-808.89,2139.99],[-662,1596],[-1153,2140],[-1153.01,2307.99],[-1153.01,2308],[-1935,2624],[-1659,2498],[-705,2068],[805.13,1692.426],[884,1868],[397.01,1453.01],[180,2478],[-224.77,2696.11],[-231.2,2697],[-277.4,2677.35],[-303.99,2706],[-303.99,2706.01],[-274,2712],[-239,2732],[-357.99,2768],[-256,2768],[-976,2156],[-946,2156],[-933.65,2228.21],[-926.54,2304.88],[-978,2308],[-1147,2308],[-997,2547],[-948,2308],[-723.117,2167.897],[-719.919,2164.958],[-878,2276],[-775,2218],[-934,2308],[-925,2338],[-934,2644],[-916,2644],[-916,2690],[-730,2690],[-700,2732],[-358,2830],[-916,2830],[-731,2830.01],[-916,2858],[-795,2858],[-570,2858],[-916,2930],[-759,2930],[-863,2895],[-688,2851],[116,2660.05],[225,2660.05],[397,2644],[-310,1453.01],[-310,2308],[-211,2706],[-179,2706],[-675,2732],[-304,2732],[-515,2709]]){
 assert(withinMap(...p,data),String(p))
 assert(!withinMap(...p,{}),String(p))
 assert.equal(southernMargin(...p),0)
}
for(const p of [[-662.01,1596],[884.01,1453.01],[397.01,1868.01],[-729,1832],[-1153.01,2140],[-1810,2160],[-2007,2450],[-2011.01,2308],[-916.01,2644.01],[100,2644.01],[-357.99,2768.01],[-916.01,2830.01],[-758.99,2858.01],[-859,2930.01],[-569.99,2830.01],[-688,2858.01],[200,2660.06],[115.99,2658],
                [-211.01,2706.01],[-178.99,2644.01],[-196,2706.01],[-238.99,2706.01],[-255.99,2732.01],[-315,2768.01],[-416,2830.01]]){
 assert(!withinMap(...p,data),String(p))
 assert(southernMargin(...p)>0)
}
assert.equal(southernMargin(-1010,2420,-600,2440),0)

const nav=Object.assign(Object.create(Grounds.prototype),{city:data,caps:new Map(),occupied:()=>false})
const p={x:180,z:1452}
nav.move(p,0,2)
assert(Math.abs(p.z-1454)<1e-8)
nav.move(p,0,-2)
assert(Math.abs(p.z-1452)<1e-8)
Object.assign(p,{x:854,z:1452})
nav.move(p,0,3)
assert(Math.abs(p.z-1455)<1e-8)
Object.assign(p,{x:854,z:1867})
nav.move(p,1,2)
assert.equal(p.z,1868)
assert(Math.abs(p.x-855)<1e-8)
Object.assign(p,{x:397,z:1870})
nav.move(p,1,0)
assert.equal(p.x,397)
Object.assign(p,{x:-311,z:1453})
nav.move(p,-1,1)
assert.equal(p.z,1454)
assert(Math.abs(p.x+312)<1e-8)
Object.assign(p,{x:-309,z:2440})
nav.move(p,-2,0)
assert(Math.abs(p.x+311)<1e-8)
Object.assign(p,{x:-765,z:2308})
nav.move(p,-1,-1)
assert.equal(p.z,2307)
nav.move(p,0,-172)
assert(Math.abs(p.z-2135)<1e-8)
Object.assign(p,{x:-840,z:2141})
nav.move(p,2,-3)
assert(Math.hypot(p.x+838,p.z-2140)<1e-8)
Object.assign(p,{x:-905,z:2308})
nav.move(p,-1,-1)
assert.deepEqual([p.x,p.z],[-906,2307])
Object.assign(p,{x:-976,z:2308})
nav.move(p,-1,-1)
assert(Math.hypot(p.x+977,p.z-2307)<1e-8)
Object.assign(p,{x:-926,z:2644})
nav.move(p,-1,1)
assert.deepEqual([p.x,p.z],[-927,2644])
nav.move(p,12,0)
nav.move(p,0,1)
assert(Math.hypot(p.x+915,p.z-2645)<1e-8)
Object.assign(p,{x:397,z:2644})
nav.move(p,1,1)
assert.deepEqual([p.x,p.z],[397,2644])
Object.assign(p,{x:-220,z:2644})
nav.move(p,-1,1)
assert.equal(p.z,2645)
assert(Math.abs(p.x+221)<1e-8)
Object.assign(p,{x:-202,z:2643})
nav.move(p,0,66)
assert.equal(p.z,2706)
nav.move(p,0,-64)
assert(Math.abs(p.z-2642)<1e-8)

Object.assign(p,{x:-406,z:2642})
nav.move(p,0,48)
assert(Math.abs(p.z-2690)<1e-8)
nav.move(p,243,2)
assert(p.x===-179&&Math.abs(p.z-2692)<1e-8)
nav.move(p,-170,0)
assert(Math.abs(p.x+349)<1e-8)
nav.move(p,0,24)
nav.move(p,115,0)
assert(p.x===-239&&Math.abs(p.z-2716)<1e-8)
nav.move(p,1,-74)
assert(Math.abs(p.z-2642)<1e-8)

Object.assign(p,{x:-832,z:2632})
nav.move(p,0,77)
assert(Math.abs(p.z-2709)<1e-8)
nav.move(p,224,1)
assert(Math.abs(p.x+608)<1e-8)
nav.move(p,0,162)
assert.equal(p.z,2858)
nav.move(p,-332,-2)
assert.equal(p.x,-916)
nav.move(p,0,80)
assert.equal(p.z,2930)
nav.move(p,199,0)
assert.equal(p.x,-759)
nav.move(p,0,-74)
nav.move(p,190,0)
assert.equal(p.x,-570)
nav.move(p,0,-26)
assert(Math.abs(p.z-2830)<1e-8)
nav.move(p,270,-5)
assert.equal(p.x,-358)
nav.move(p,26,-102)
assert(Math.abs(p.z-2723)<1e-8&&p.x>-358&&p.x< -327)
nav.move(p,24,0)
nav.move(p,0,54)
assert.equal(p.z,2768)
nav.move(p,88,-8)
assert.equal(p.x,-256)
nav.move(p,-156,0)
assert(Math.abs(p.x+412)<1e-8)
nav.move(p,194,-37)
assert.equal(p.x,-239)
nav.move(p,0,18)
assert.equal(p.z,2732)
Object.assign(p,{x:169,z:2642})
nav.move(p,0,31)
assert.equal(p.z,2660.05)
nav.move(p,65,13)
assert.equal(p.x,225)

const plan=new Paths(nav)
const grid=plan.map=new Uint8Array(layout.count).fill(10)
layout.border(grid)
plan.cells=[]
plan.links=new Map()
plan.alt=new Map()
// A clear diagonal cannot cut across an inset corner, even with no
// buildings or people in the way.
assert(plan.clear([180,1452],[180,1454]))
assert(plan.clear([-320,2313],[-305,2278]))
assert(plan.clear([-876,2322],[-875,2290]))
assert(plan.clear([-906,2322],[-905,2290]))
assert(plan.clear([-924,2337],[-934,2228]))
assert(plan.clear([-947,2322],[-947,2290]))
assert(plan.clear([-977,2322],[-977,2290]))
assert(!plan.clear([-910,2148],[-910,2130]))
assert(plan.clear([-826,2322],[-825,2290]))
assert(plan.clear([-840,2285],[-840,2222]))
assert(plan.clear([-320,2193],[-305,2167]))
assert(plan.clear([-320,2169],[-305,2143]))
assert(plan.clear([-500,1422],[-500,2170]))
assert(!plan.clear([-652,1594],[-681,1654]))
assert(plan.clear([-209,2658],[-222,2640]))
assert(plan.clear([-201,2642],[-201,2655]))
assert(plan.clear([-318,2642],[-318,2655]))
assert(plan.clear([-318,2655],[-190,2655]))
assert(plan.clear([-318,2719],[-190,2669]))
assert(!plan.clear([-254,2722],[-190,2669]))
assert(plan.clear([-735,2655],[-382,2655]))
assert(plan.clear([-716,2717],[-710,2824]))
assert(plan.clear([-688,2821],[-685,2855]))
assert(!plan.clear([-685,2852],[-557,2852]))
assert(plan.clear([-801,2825],[-793,2856]))
assert(plan.clear([-810,2846],[-875,2911]))
assert(!plan.clear([-815,2893],[-745,2893]))
assert(plan.clear([-350,2730],[-350,2740]))
assert(!plan.clear([-350,2760],[-350,2770]))
assert(plan.clear([-817,2642],[-817,2687]))
assert(plan.clear([170,2642],[170,2658]))
assert(plan.clear([854,1415],[854,1859]))
assert(plan.clear([170,1685],[854,1685]))
assert(!plan.clear([854,1863],[854,1871]))
const id=(x,z)=>layout.index(Math.round(ix(x)),Math.round(iz(z)))
assert(ix(-1652)<0)
assert(layout.minX<=-2011)
for(const [x,z] of [[-1652,2506],[-1730,2307],[-1725,2309],[-1966,2232]]){
 const k=id(x,z)
 assert(k>=0)
 assert.equal(grid[k],10)
 const [u,v]=layout.point(k)
 assert(Math.hypot(u-x,v-z)<=.54)
}
assert.equal(grid[id(-1919,2167)],0)
assert.equal(grid[id(-2005,2573)],0)
assert.equal(grid[id(-500,1453)],10)
assert.equal(grid[id(-695,1596)],0)
assert.equal(grid[id(-690,1832)],10)
for(const p of [[-745,2888],[164,2661],[-350,2770],[-88,2651]])assert.equal(grid[id(...p)],0)
assert.equal(grid[id(-850,2308)],10)
assert.equal(grid[id(-880,2308)],10)
assert.equal(grid[id(-906,2308)],10)
assert.equal(grid[id(-977,2308)],10)
assert.equal(grid[id(-947,2308)],10)
assert(id(-850,2307)>=0)
assert(id(-880,2307)>=0)
assert(id(-906,2307)>=0)
assert.equal(grid[id(-947,2307)],10)
assert.equal(grid[id(-977,2307)],10)
assert.equal(grid[id(-500,2156)],10)
assert.equal(grid[id(-500,2155)],10)
assert.equal(id(-977,2139),-1)
assert.equal(grid[id(-977,2142)],10)
for(const band of layout.bands.slice(1)){
 for(const j of [band.top-1,band.top]){
  const row=layout.row(j)
  for(let i=row.left;i<row.right;i++){
   const n=layout.index(i,j)
   if(!grid[n])continue
   for(const [d,offset] of layout.directions(n).entries()){
    const next=n+offset
    assert.equal(next+layout.directions(next)[reverse[d]],n)
    const [x,z]=layout.point(next)
    assert(Math.abs(ix(x)-i)<=1&&Math.abs(iz(z)-j)<=1)
   }
  }
 }
}
const pairs=[]
for(const [from,to] of [[[-295,1402],[-341,1907]],[[-584,1510],[-562,2174]],[[-745,2040],[-961,2148]],[[854,1447],[805,1692]],[[805,1692],[341,1912]],[[180,1447],[180,2478]],[[-750,2203],[-817,2318]],[[-889,2252],[-908,2322]],[[-924,2337],[-934,2228]],[[-798,2190],[-300,2144]],[[-720,2167],[-728,2218]],[[-300,2341],[-279,2362]],[[-750,2460],[-260,2460]],[[-1144,2449],[-1063,2478]],
                       [[-1664,2494],[-1687,2241]],[[-1950,2609],[-1090,2496]],
                       [[-211,2634],[-202,2705]],[[-185,2702],[-172,2630]],[[-380,2698],[-184,2665]],[[-817,2684],[-354,2666]],[[-612,2713],[-715,2821]],[[-824,2818],[-686,2853]],[[-572,2853],[-417,2751]],[[170,2658],[55,2641]]]){
 const a=id(...from),b=id(...to)
 for(const [start,end] of [[a,b],[b,a]]){
  const nodes=plan.streetNodes(start,end)
  pairs.push(nodes)
  assert.equal(nodes[0],start)
  assert.equal(nodes.at(-1),end)
  for(let i=1;i<nodes.length;i++){
   const [x,z]=plan.point(nodes[i-1]),[X,Z]=plan.point(nodes[i])
   assert.equal(Math.max(Math.abs(x-X),Math.abs(z-Z)),.75)
   assert(withinMap(X,Z,data))
  }
 }
}
const graph=streets(plan)
assert.equal(graph.toString('ascii',0,4),'PAW2')
assert.equal(graph.readInt32LE(24),5)
assert.equal(graph.length,22*4+layout.count)
assert(!new Paths({city:{}}).useStreets(graph.readInt32LE(4),graph.readInt32LE(8),grid,[],null))
const town=new Paths({city:{}})
town.map=grid.slice(0,townGrid.count)
townGrid.border(town.map)
town.cells=[];town.links=new Map();town.alt=new Map()
const old=streets(town)
assert.equal(old.toString('ascii',0,4),'PAW1')
assert.equal(old.length,6*4+townGrid.count)
const a=id(49,420),b=id(150,742)
const legacy=town.streetNodes(a,b)
assert.deepEqual(plan.streetNodes(a,b),legacy)
if(process.argv[2]){
 const words=values=>Buffer.from(Int32Array.from(values).buffer)
 const compare=(bin,routes)=>execFileSync(process.argv[2],[],{
  input:Buffer.concat([words([bin.length]),bin,...routes.map(q=>words([q.length,...q]))])
 })
 compare(old,[legacy]);compare(graph,[legacy,...pairs])
}

const guide=mapGuide(data)
assert.equal(mapGuide({}).mapSheet,mapSheet)
assert(guide.mapSheet[0]<-1147&&guide.mapSheet[1]+guide.mapSheet[3]>2930)
assert.deepEqual(guide.bryant,[-310,1453,397,2644])
assert.deepEqual(guide.lowell,[397,1453,884,1868])
assert.deepEqual(guide.evergreen,[-808.903,1453,-310,2140])
assert.deepEqual(guide.oxford,[-2011,2140,-310,2308])
assert.deepEqual(guide.california,[-2011,2308,-310,2644])
assert.deepEqual(guide.grant,[-916,2644,-239,2732])
assert.deepEqual(guide.platforms,[-239,2644,-179,2706])
assert.deepEqual(guide.southernEnds,[guide.grant,[-916,2732,-358,2830],[-916,2830,-570,2858],[-916,2858,-759,2930],[-358,2732,-256,2768],guide.platforms,[116,2644,225,2660.05]])
for(const name of ['OLD PALO ALTO','SOUTHGATE','EVERGREEN PARK','Peers Park','Bryant St','California Ave','California Ave Station','MAYFIELD']){
 const label=guide.lines.find(([title,,z])=>title===name&&z>1453)
 assert(label&&withinMap(label[1],label[2],data),name)
}

// Record the covered sections on the printed map without rendering the
// full-size sheet. Ramps on open ground should have a solid line.
function dashed(oldPaloAlto){
 const paths=[]
 let points,dash
 const ctx={
  canvas:{width:2000},save(){},restore(){},setTransform(){},rect(){},fillRect(){},fill(){},arc(){},
  beginPath(){points=[]},closePath(){},moveTo(x,z){points.push([x,z])},lineTo(x,z){points.push([x,z])},
  setLineDash(pattern){dash=pattern.length},
  stroke(){if(dash&&points[0]?.[1]>1453)paths.push(points)}
 }
 baseMap(ctx,{...data,oldPaloAlto,s:[],t:[],b:[]})
 return paths
}
assert.deepEqual(dashed(false),[])
const covered=calUnderPaths.filter(p=>p.tunnel)
assert.equal(new Set(covered.map(p=>p.name)).size,2)
assert.deepEqual(dashed(true),covered.map(p=>p.points))
