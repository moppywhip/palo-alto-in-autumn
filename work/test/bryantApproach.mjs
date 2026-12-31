import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch,Frame} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {bryantApproach} from '../src/bryantApproach.js'
import {W,E,S,N} from '../src/bryantNeighborsRoof.js'
import {checkSite,checkPaving,follow} from './siteSurvey.js'
import {surface,roofClearance} from './surface.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
setPrinter(()=>[0,0,1,1])
const world=new World(data),g=world.nav

// GID, bounds, maximum exposed height, triangle budget, lettering and
// roof controls in local metres. See references/bryantApproach.md for
// the flat roofs and construction site that postdate the laser survey.
const survey=[
 [48186,[176.5,2385,255.5,2434.5],24.44,35750,["GRACE PRESBYTERIAN CHURCH"],[[199.5,2406,9.4],[194,2416.5,7.48],[225.5,2391,7.26],[240,2409.5,6.42],[200.5,2425,8.38]]],
 [47969,[127,2394,162.5,2410.5],5.95,9500,["280"],[[146,2402,3.74],[151.5,2404,3.06],[134,2407,3.66]]],
 [47970,[143,2410,162.5,2438],5.42,7750,["2220"],[[149,2426,4.11],[152,2427,3.76],[147,2429,3.29]]],
 [47966,[126.5,2410,143.5,2440],4.49,8500,["275"],[[133,2421,3.43],[136,2424.5,3.71],[140,2428,3.72],[131,2415,2.95]]],
 [66458,[123,2353.5,162.5,2378],8.76,17250,["2180"],[[140,2360.5,7.76],[151.5,2366.5,4.5],[130,2368,3.33],[154,2366,3.65]]],
 [66459,[115.5,2354,124,2378],3.65,2000,[],[[120.5,2361,3.44],[119,2363,3.06]]],
 [63955,[178.5,2360,223,2385],8.02,16250,["2183"],[[195.5,2368,7.69],[192.5,2372,6.3],[197,2380,7.02]]],
 [67903,[215,2359.5,223,2368],3.5,1500,[],[[220,2363.5,3.28],[219,2366,2.96]]],
 [48193,[115.5,2331,162.5,2354],8.66,11250,["2160"],[[141,2336.5,7.91],[148.5,2340,8.44]]],
 [48183,[115.5,2339,135,2353.5],5.31,1750,[],[[125,2346,4.8],[131.5,2350.22,5.161],[128.1,2352.35,3.924]]],
 [48182,[120.5,2315,162.5,2331],[8.65,8.77,8.77],8250,["2150"],[[137,2322,8.56],[146,2326,7.75]]],
 [66460,[120.5,2324,128.5,2331.5],4.26,500,[],[[124,2328,4.12]]],
 [48192,[132.5,2300,162.5,2316],4.2,7250,["2140"],[[151,2304,4.018],[136,2307,3.66]]],
 [48191,[120,2300,133,2316],3.71,1000,[],[[128,2307,3.715]]],
 [47909,[100.5,2300,126.5,2316],3.56,1750,[],[[107,2307,3.374]]],
 [65781,[178.5,2256,225.5,2278.5],7.67,16250,["2121"],[[191,2266.5,7.31],[185.5,2268,3.2],[194,2265,7.2],[190.5,2275,4.8]]],
 [65782,[217.5,2258,225,2266],3.58,2250,[],[[221,2262,3.47],[220,2264,3.12]]],
 [47919,[131,2254,163,2300.5],4.45,7000,["2100"],[[136,2262.5,3.44],[142,2271.5,4.36],[148.5,2274,3.53]]],
 [66064,[176,2278,231.5,2342.5],10.81,12250,[],[[213.124,2311.2,8.01],[217.148,2325.4,7.83],[228.111,2329.88,7.78],[223.5,2334.113,3.327]]],
 [67904,[176,2342,207.5,2360],5.19,4500,["DANGER","CAUTION"],[]],
 [67905,[207,2342,222,2360],3.52,2000,[],[]]
]
function roofHeight(b,x,z){
 let top=-Infinity
 const v=b.v
 for(let i=0;i<b.ii;i+=3){
  const a=b.i[i]
  if(b.n[4*a+1]<19||![M.TILE,M.ROOF,M.SLATE].includes(b.n[4*a+3]))continue
  const A=a*5,B=b.i[i+1]*5,C=b.i[i+2]*5
  const u=v[B]-v[A],w=v[C]-v[A],s=v[B+2]-v[A+2],t=v[C+2]-v[A+2]
  const det=u*t-w*s
  if(Math.abs(det)<.0001)continue
  const X=x-v[A],Z=z-v[A+2],p=(X*t-w*Z)/det,q=(u*Z-X*s)/det
  if(p<0||q<0||p+q>1)continue
  top=Math.max(top,v[A+1]+p*(v[B+1]-v[A+1])+q*(v[C+1]-v[A+1]))
 }
 return top
}

// Sidewalk to doorstep. Cross the curved brick walk at Santa Rita,
// both gates of the Washington courtyard and the narrow side path
// through the hedge on the opposite corner.
const checks={
 lawn:[[163.064,2276.259],[161.241,2276.349],[159.964,2276.762],[158.717,2277.39],[157.588,2278.275],[156.557,2279.53],[155.884,2280.207],[154.169,2280.207]],
 attached:[[137.337,2253.114],[137.337,2260.391]],
 patio:[[177.91,2266.038],[181.361,2266.038],[183.944,2265.866],[187.212,2265.866]],
 casita:[[186.264,2258.894],[209.112,2258.894],[212.673,2261.883],[218.391,2261.883]],
 library:[[163.141,2362.335],[156.278,2362.335]],
 southentry:[[147.256,2378.339],[147.256,2372.238],[143.354,2370.929],[143.354,2365.189]],
 olive:[[120.371,2378.432],[120.371,2365.163]],
 balcony:[[177.861,2374.195],[182.59,2374.195],[186.718,2373.728],[189.175,2371.903],[192.917,2371.903]],
 drive2183:[[177.896,2360.996],[182.717,2360.616],[188.302,2360.616],[208.357,2361.715],[215.34,2363.641]],
 tile:[[130.018,2440.092],[130.018,2433.169],[133.226,2433.169],[133.226,2430.657]],
 chapel:[[178.025,2399.43],[192.081,2399.43]],
 french:[[162.995,2324.443],[160.499,2324.443],[155.536,2323.306],[150.292,2323.309]],
 cape:[[162.919,2341.308],[152.903,2341.308]],
 modern:[[162.956,2301.23],[155.225,2301.23],[155.225,2301.48]],
 modernGate:[[162.926,2311.431],[157.891,2311.431]],
 corner:[[162.995,2423.601],[154.423,2423.601]],
 garage:[[162.994,2415.667],[154.706,2415.667]],
 washington:[[136.672,2393.554],[136.672,2396.721],[139.828,2396.721],[139.828,2398.191]]
}

const entries=[
 [47919,153.712,2280.207,E,.308,M.BRICKWALK,checks.lawn],
 [65781,187.659,2265.866,W,.512,M.STONE,checks.patio],
 [48192,155.214,2301.941,N,.155,M.CONCRETE,checks.modern],
 [48182,149.824,2323.313,E,.429,M.BRICKWALK,checks.french],
 [48193,152.348,2341.308,E,.531,M.CONCRETE,checks.cape],
 [66458,155.848,2362.335,E,.425,M.BRICKWALK,checks.library],
 [66458,143.354,2364.743,S,.642,M.BRICKWALK,checks.southentry],
 [63955,193.383,2371.903,W,.349,M.STONE,checks.balcony],
 [47969,139.828,2398.688,N,.493,M.BRICKWALK,checks.washington],
 [47969,153.91,2407.573,E,.149,M.HERRINGBONE,[[162.813,2407.573],[154.492,2407.573]]],
 [47970,153.952,2423.601,E,.689,M.BRICKWALK,checks.corner],
 [47966,133.226,2430.124,S,.46,M.BRICKWALK,checks.tile]
]

const walks={
 main:[[199.378,2434.349],[199.378,2423.884]],side:[[178.025,2419.308],[190.338,2419.308]],
 tower:[[226.858,2431.972],[226.91,2402.543],[221.781,2402.543],[210.529,2419.351],[211.394,2419.761],[209.126,2419.761]],
 hall:[[226.923,2431.933],[226.923,2424.02],[238.68,2424.02],[238.68,2420.462]]
}

const bays={
 cedar:[[178.017,2302.951],[178.56,2302.951]],
 cedar2:[[178.008,2338.093],[178.543,2338.093]],
 hoist:[[178.014,2344.646],[178.824,2344.646]],
 north:[[162.932,2329.169],[131.852,2329.169]],
 south:[[162.942,2350.336],[147.872,2350.336]],
 gable:[[146.703,2350.331],[142.657,2350.331],[139.331,2348.089],[134.699,2348.089]],
 casitaEast:[[130.781,2329.162],[129.168,2327.037],[128.259,2327.037]],
 tileGarage:[[130.56,2440.182],[130.64,2416.967]],
 doorWest:[[133.829,2393.382],[133.829,2397.341]],
 doorEast:[[136.676,2393.383],[136.676,2397.352]],
 parking:[[250.746,2430.413],[250.313,2425.01],[250.313,2392.437]]
}

// The 2150 and 2160 drives meet closed wooden gates. Check
// the sections inside those gates separately.
const routes=[
 [48186,walks.main,.578,M.BRICKWALK],
 [48186,walks.side,.469,M.BRICKWALK],
 [48186,walks.tower,.445,M.BRICKWALK],
 [48186,walks.hall,.461,M.BRICKWALK],
 [48186,checks.chapel,.146,M.AGGREGATE],
 [48186,bays.parking,.14,M.ROAD],
 [47970,checks.garage,.149,M.BRICKWALK],
 [47919,checks.attached,.146,M.AGGREGATE],
 [66459,checks.olive,.146,M.AGGREGATE],
 [65781,checks.casita,.15,M.STONE],
 [63955,checks.drive2183,.151,M.ROAD],
 [48192,checks.modernGate,.146,M.AGGREGATE],
 [67904,bays.hoist,.146,M.GRAVEL],
 [48182,bays.north,.146,M.AGGREGATE],
 [48193,bays.south,.146,M.ROAD],
 [48193,bays.gable,.146,M.ROAD],
 [48182,bays.casitaEast,.15,M.AGGREGATE],
 [47966,bays.tileGarage,.15,M.HERRINGBONE],
 [47969,bays.doorWest,.149,M.HERRINGBONE],
 [47969,bays.doorEast,.149,M.HERRINGBONE]
]

const ids=new Set(bryantApproach.map(s=>s.id))
assert.deepEqual(ids,new Set(survey.map(row=>row[0])))
assert.equal(ids.size,21)
const records=new Map(data.b.filter(r=>ids.has(r[0])).map(r=>[r[0],r]))
let samples=0,controls=0,triangles=0
for(const [id,box,top,budget,words,roofs]of survey){
 const rec=records.get(id)
 assert(data.localSites.includes(id))
 assert(!rec[11],id+' retained a generic walk')
 checkSite(data,id,box,top,budget,words,-.172)
 controls+=roofs.length
 for(let l=0;l<=2;l++){
  const b=new Batch()
  b.growth=[]
  building(b,rec,l)
  if(l===2)triangles+=b.ii/3
  assert.equal(roofClearance(b,new Frame(null),id===47919?2.1:2.17),null)
  for(const [x,z,h]of roofs){
   const y=roofHeight(b,x,z)
   assert(Math.abs(y-h)<.18,'roof '+[id,l,x,z,h,y])
  }
  for(const [key,x,z,a,h]of entries)if(key===id){
   const q=new Frame(null,x,z,a)
   const panel=surface(b,q,.083,h+1.21,1.047),top=surface(b,q,.034,h+1.826,1.151)
   assert(panel>.071&&panel<.21&&top>.071&&top<.21,'door '+[key,l,panel,top])
  }
 }
}

function route(p,h){
 const y=follow(g,p)
 samples+=y.length
 assert(Math.min(...y)>=.137&&Math.abs(y.at(-1)-h)<.003,'paving '+[p.at(-1),y.at(-1),h])
}
for(const [id,,,a,h,m,p]of entries){
 checkPaving(g,[[building,records.get(id)]],[[...p.at(-1),m]])
 for(const d of [-.184,0,.184])route(p.map(([x,z])=>a===S||a===N?[x+d,z]:[x,z+d]),h)
}
for(const [id,p,h,m]of routes){
 checkPaving(g,[[building,records.get(id)]],[[...p.at(-1),m]])
 route(p,h)
}
for(const p of [bays.cedar,bays.cedar2])route(p,.139)
for(const [x,z]of [[179.07,2302.951],[179.07,2338.093],[179.386,2344.646],
 [176.274,2353.69],[131.314,2329.169],[147.317,2350.336],[158.167,2411.233]]){
 assert(g.occupied(x,z,.12),'screen or cart '+[x,z])
}

// Check each curb flare, including both cuts at the cedar gates.
const drives=g.drives.filter(r=>ids.has(r.id)),aprons=g.aprons.filter(k=>ids.has(k[7]))
assert.equal(drives.length,14)
assert.equal(aprons.length,14)
const narrow={47966:3.08,47969:4.787,48192:4.285}
for(const [x,z,u,v,w,d,,id]of aprons){
 const request=drives.find(r=>r.id===id&&Math.hypot(r.f.x-x,r.f.z-z)<.1)
 assert(request,'drive '+[id,x,z])
 const width=narrow[id]??request.drive[2]+.446
 assert(Math.abs(2*w-width)<.001,'apron width '+[id,x,z,width,2*w])
 for(const offset of [-w+.47,0,w-.47]){
  const a=x+offset*u,b=z+offset*v
  const y=follow(g,[[a,b],[a-d*v,b+d*u],[a-(d+1.03)*v,b+(d+1.03)*u]])
  assert(y[0]<=.031&&y.at(-1)>=.137,'curb '+[id,x,z,offset])
  samples+=y.length
 }
}

for(const x of [162.686,162.947,163.143,177.719,178.002,178.258]){
 const spans=x<168?[[2255.912,2377.38],[2394.815,2436.438]]:[[2253.928,2433.119]]
 for(const [z,Z]of spans){
  const y=follow(g,[[x,z],[x,Z]])
  samples+=y.length
  assert(y.every(h=>Math.abs(h-.139)<.002),'sidewalk '+[x,z,Math.min(...y),Math.max(...y)])
 }
}
console.log(ids.size+' Bryant sites, '+controls+' roof controls, '+triangles+' triangles, '+samples+' walk samples')
