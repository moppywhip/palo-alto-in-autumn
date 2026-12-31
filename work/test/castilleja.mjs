import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {localSites} from '../src/localSites.js'
import {inside} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {specs} from '../src/motors.js'
import {checkSite,checkMesh,follow,checkPaving} from './siteSurvey.js'

const school='Castilleja School'
const data=JSON.parse(readFileSync('geo/world.json'))
const w=new World(data),g=w.nav
const extras=[],cars=[]
localSites[50899].extra({lotCars:cars},(x,z,draw,rec)=>extras.push([draw,rec]))
assert.equal(extras.length,8)
assert.equal(g.here({x:99,z:1195}),school)
assert.equal(g.here({x:80,z:1098}),school)
assert.notEqual(g.here({x:19,z:1054}),school)

checkSite(data,50895,[111.6,1162.75,156.4,1248.15],[9.249,9.607,9.607],17000,
 ['CASTILLEJA','SCHOOL','1310'])
checkSite(data,59367,[116.64,1133.16,145.65,1164.5],10.271,9200,
 ['GUNN FAMILY ADMINISTRATION CENTER','CASTILLEJA SCHOOL'])
checkSite(data,59341,[97.43,1135.23,118.47,1162.43],11.163,4350,
 ['ELIZABETH HUGHES CHAPEL THEATER'])
checkSite(data,50896,[47,1225.99,111.15,1247.06],[12.233,12.315,12.315],13800,
 ['ARRILLAGA FAMILY CAMPUS CENTER','LIBRARY','DINING ROOM'])
checkSite(data,50899,[14.59,1136.42,92.51,1190.36],9.488,8500,
 ['JOAN Z. LONERGAN','FITNESS AND ATHLETIC CENTER','ANITA SEIPP GALLERY','LEONARD ELY FINE ARTS CENTER'])
checkSite(data,50490,[9.21,1069.255,41.45,1096.95],7.049,5500,['1235'])
checkSite(data,50500,[9.21,1087.48,41.39,1124.82],7.765,8500,['1263'],-.22)
checkMesh('Circle',...extras[0],[15.25,1136.37,143.96,1240.18],2.058,6600,[])
checkMesh('two sunken courts',...extras[1],[53.325,1170.28,132.12,1224.52],4.112,7300,[],-.48)
checkMesh('Okawa Pool',...extras[2],[36.25,1197.3,65.751,1238.416],3.323,11900,
 ['1','2','3','4','5','6','7','8'])
checkMesh('Bryant',...extras[3],[50.55,1100.111,161.91,1255.82],2.603,3200,
 ['PARKING ONLY','VAN ACCESSIBLE','VISITOR','PARKING'],-.21)
checkMesh('Spieker Field',...extras[4],[39.985,1045.89,145.99,1140.62],7.591,17300,[])
checkMesh('Emerson',...extras[5],[9.2,1124.66,50.27,1255.28],5.889,4700,[],-.195)
checkMesh('gym racks',...extras[6],[92.2,1143.34,94.2,1152.6],[.936,1.339,1.34],16000,[])
checkMesh('Kellogg racks',...extras[7],[108.09,1236.639,110.19,1242.89],[.936,1.339,1.34],11000,[])

// Keep the eight pool lanes, equipment room and individual school
// buildings solid. The covered walks and porticos remain accessible.
for(const [x,z]of [[50.6,1210],[40,1229],[106,1151],[85,1231],[143,1205],
 [56,1153],[136,1154],[21,1079],[31,1101],[18,1213]])assert(g.inside(x,z),'no wall at '+[x,z])

// The asphalt curves tightly around the visitor stalls. Check all
// four corners as well as separation along each vehicle's two axes.
for(const [id,n]of [[50895,3],[50896,2],[50899,4],[50490,1],[50500,1]])
 assert.equal(g.aprons.filter(a=>a[7]===id).length,n,'curb cuts for '+id)
assert.equal(cars.length,52)
const {sin,cos,abs}=Math
for(const [i,car]of cars.entries()){
 const [x,z,a,k]=car,[L,W]=specs[k]
 assert(w.lotCars.includes(car)&&g.inside(x,z),'unregistered car '+i)
 for(const u of [-L/2,L/2])for(const v of [-W/2,W/2])
  assert.equal(g.skin(x+cos(a)*u-sin(a)*v,z+sin(a)*u+cos(a)*v),6,'off asphalt '+i)
 for(let j=0;j<i;j++){
  const [X,Z,b,m]=cars[j],[l,d]=specs[m]
  assert([a,b,a+Math.PI/2,b+Math.PI/2].some(t=>{
   const width=L*abs(cos(t-a))+W*abs(sin(t-a))+l*abs(cos(t-b))+d*abs(sin(t-b))
   return abs((X-x)*cos(t)+(Z-z)*sin(t))>width/2+.12
  }),'overlapping cars '+[i,j])
 }
}

// At z=1216 the lawn tiles meet halfway across the Sunken Patio.
// Sample both sides of the seam and the full bowl at Good Court.
const lawns=data.s.flatMap(([k,p],i)=>{
 if(k!==0||![[62,1179],[127,1214],[127,1220]].some(([x,z])=>inside(x,z,p)))return []
 return g.groundCuts[i]||[data.s[i]]
})
for(const [x,z,X,Z]of [[52.91,1169.4,71,1188],[118.032,1205.43,132.35,1224.87]]){
 for(let u=x;u<X;u+=.223)for(let v=z;v<Z;v+=.189){
  const lawn=lawns.some(([,p,...holes])=>inside(u,v,p)&&!holes.some(h=>inside(u,v,h)))
  assert.equal(lawn,g.height(u,v)>.1,'lawn crossing the steps '+[u,v])
 }
}

const tours={
 'Embarcadero gate':[[123.373,1094.98],[123.373,1110.748],[124.178,1111.81],[124.178,1112.871],[123.373,1113.745],[123.373,1128.207],[122.787,1129.1]],
 'Bryant exit':[[156.632,1196.672],[156.632,1210.27],[165.651,1210.27]],
 'Gunn':[[122.787,1129.1],[122.787,1136.195]],
 'south porch':[[120.938,1175.251],[121.235,1168.034],[119.644,1161.784],[119.644,1158.843]],
 'Carved Doors':[[163.3,1196.6],[145.923,1196.6]],
 'theatre':[[94.495,1136.22],[94.495,1145.162],[97.283,1145.162]],
 'gallery':[[49.932,1192.919],[49.932,1176.242],[44.596,1176.242]],
 'Good Court W':[[49.932,1179],[57.432,1179]],
 'Good Court E':[[81.236,1179.667],[72.286,1179.323],[66.555,1179.323]],
 'Sunken':[[117.224,1202.998],[122.574,1207.026],[124.16,1211.416],[124.517,1215.86]],
 'Sunken east':[[123.311,1206.171],[127.214,1209.587],[129.311,1215.937]],
 'library':[[79.036,1204.613],[79.036,1226.893]],
 'dining':[[69.011,1210.436],[69.011,1223.831],[66.848,1223.831],[66.848,1227.088]],
 'Palm Patio':[[78.327,1202.498],[61.831,1202.498]],
 'pool deck':[[61.89,1202.38],[61.89,1199.073],[39.169,1199.073],[39.169,1200.47]],
 'fitness':[[86.083,1179.651],[86.083,1161.433]],
 'east hall':[[98.076,1196.631],[143.133,1196.631]],
 'Good Court south':[[12.842,1194.174],[62.073,1194.174],[85.407,1193.909],[98,1193.909]],
 'upper east gallery':[[135.781,1171.046],[135.781,1226.625],[111.905,1226.625]],
 'south walk':[[111.58,1255.715],[111.573,1235.508],[111.573,1225.482],[110.07,1223.668],[108.91,1214.441]],
 'Lockey':[[32.489,1126.781],[32.347,1117.088],[31.352,1115.57],[27.297,1113.263],[26.926,1110.343],[26.926,1106.682]],
 '1235 street':[[8.95,1076.511],[14.492,1076.511]],
 '1235 porch':[[9.491,1080.684],[20.293,1080.684],[24.697,1080.884]],
 '1263 garage':[[8.95,1102.581],[14.765,1102.581]],
 'Ball field':[[94.5,1152.36],[94.5,1139.22],[94.5,1100],[68.5,1080],[49.5,1075]],
 'Emerson north':[[8.913,1127.413],[37.061,1127.413],[39.325,1131.048],[93.881,1131.048],[94.493,1144.528]],
 'Pool staff entrance':[[9.551,1194.46],[29.29,1194.46],[29.29,1239.389],[31.548,1245.71],[43.63,1245.71],[43.63,1256.08]],
 'Kellogg':[[79.058,1255.78],[79.058,1244.991]]
}
// The stone nose is visible from close range before the vertical riser.
assert(Math.abs(g.height(122.787,1133.205)-.32025)<.001)
let metres=0
for(const [name,points]of Object.entries(tours)){
 const steps=/^(Gunn|Good Court [WE]$|Sunken|Lockey)/.test(name)
 const heights=follow(g,points,.349,steps?.158:.088)
 if(name==='Gunn')assert.equal(heights.at(-1),.792)
 if(name==='Lockey')assert.equal(heights.at(-1),.774)
 if(name.startsWith('Sunken'))assert(Math.abs(heights.at(-1)+.233)<.001)
 if(/^Good Court [WE]$/.test(name))assert(Math.abs(heights.at(-1)+.407)<.001)
 for(let i=1;i<points.length;i++)metres+=Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1])
}
checkPaving(g,[...extras,...[59367,50490,50500].map(id=>[localSites[id].draw,null])],[
 [98.88,1193.8,M.GRASS],[98.3,1165.03,M.ROAD],[87.015,1160.09,M.AGGREGATE],
 [56.728,1179.12,M.AGGREGATE],[129.31,1215.927,M.BRICKWALK],[129.31,1216.18,M.BRICKWALK],
 [155.313,1196.656,M.CONCRETE],[61.981,1202.854,M.CONCRETE],
 [122.785,1130.62,M.BRICKWALK],[122.785,1133.45,M.AGGREGATE],[122.785,1135.854,M.CONCRETE],
 [78.777,1081.777,M.GRASS],[63.281,1112.764,M.SOIL],[90,1131.331,M.CONCRETE],
 [12,1077,M.CONCRETE],[26.913,1109.82,M.BRICKWALK],[26.913,1107,M.CONCRETE]
])

const seats=new Set([...w.benches.values()].flat().filter(s=>s.site===school))
assert.equal(seats.size,52)
const walker=new Walker(w)
for(const s of seats){
 const x=s.x+s.u*.781,z=s.z+s.v*.781
 assert(abs(g.height(x,z)-s.base)<.024)
 Object.assign(walker.p,{x,z,y:s.base+1.68,a:s.center,b:0})
 assert.equal(walker.bench,s)
 assert(walker.sit())
 walker.sit()
 assert(!walker.seat)
 assert.equal(walker.p.x,x)
 assert.equal(walker.p.z,z)
}
console.log({walks:Object.keys(tours).length,metres:Math.round(metres),seats:seats.size,cars:cars.length})
