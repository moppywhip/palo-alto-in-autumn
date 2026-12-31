import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {localSites} from '../src/localSites.js'
import {checkSite,checkMesh,follow,checkPaving} from './siteSurvey.js'
import {M} from '../src/palette.js'

const data=JSON.parse(readFileSync('geo/world.json'))
const w=new World(data),g=w.nav
checkSite(data,56094,[723.441,716.712,805.873,769.786],7.276,20900,['Addison ceramic garden'])
checkSite(data,67072,[709.443,756.672,742.213,782.47],12.274,10600,['addison-clock'])
checkSite(data,67073,[709.802,777.901,738.377,811.383],12.738,7300,[])
checkSite(data,59073,[810.874,732.706,840.302,754.688],6.333,4920,[])
const extras=[],cars=[]
localSites[56094].extra({lotCars:cars},(x,z,draw,rec)=>extras.push([draw,rec]))
assert.equal(cars.length,5)
assert.equal(extras.length,6)
checkMesh('Webster lane',...extras[0],[691.489,713.291,753.32,812.736],2.611,1941,['ADDISON','ELEMENTARY SCHOOL','Mitchell wheel'])
checkMesh('school routes',...extras[1],[692.535,712.158,843.17,834.955],2.938,14170,[])
checkMesh('cloister',...extras[2],[724.412,723.751,811.891,770.179],3.825,19440,[])
checkMesh('play equipment',...extras[3],[691.805,716.047,745.668,831.755],4.507,13600,[])
checkMesh('courts',...extras[4],[705.22,753.171,837.095,831.349],3.908,12390,[])
checkMesh('Magical Bridge',...extras[5],[819.912,778.067,838.447,825.38],5.05,25120,[])
assert.equal(g.aprons.filter(a=>a[7]===67072).length,2)
assert.equal(g.here({x:788,z:814}),'Addison Elementary School')
assert.notEqual(g.here({x:819,z:839}),'Addison Elementary School')
for(const [x,z]of [[724,791],[727,764],[821,747],[779,729],[761,762]])assert(g.inside(x,z))
for(const t of data.t){
 const [x,z]=t
 assert(!(x>748&&x<822&&z>778&&z<819),'tree in the goal area '+[x,z])
 assert(!(x>812&&x<837&&z>755&&z<776),'tree under a hoop '+[x,z])
}

const tours={
 'Webster entrance':[[688.3,756.03],[709.266,756.03],[709.266,784.139],[711.615,784.139],[711.615,797.1]],
 'school lane':[[688.3,809.9],[704.24,809.9],[704.24,756.07],[688.35,756.07]],
 'north to field':[[745.204,711],[745.204,738.59],[745.204,754.657],[745.204,767.26],[745.204,775.994],[768.968,775.994],[781.21,775.94],[781.21,812.211]],
 'front to ramp':[[771.838,773.94],[770.855,773.94],[770.855,767.229],[790,767.229],[813.23,767.26]],
 'middle steps':[[784,767.112],[783.002,768.129],[783,773.339],[783,797.852],[783,830.689]],
 'east steps':[[799.711,767.112],[799.711,774.139]],
 'across field':[[843.6,793.747],[833.68,793.747],[814,793.726],[800,793.726],[745,793.726]],
 'Lincoln side':[[754.332,835.1],[754.332,797.115],[754.332,771.961],[780.881,771.961]],
 'to stage':[[741.075,785.87],[741.075,790.881],[736.651,790.881],[736.651,801.318],[735.734,801.318],[735.734,812.478],[723.162,812.478],[723.162,808.641]],
 'clock':[[779.153,776.086],[749.407,776.086],[743.913,777.114],[741.543,761.777]],
 'lunch tables':[[735.007,811.823],[733.194,818.412],[733.194,830.313]],
 'north court':[[739.337,755.97],[745.705,755.97],[745.705,735.069],[778.911,735.069],[778.911,739.943],[781.36,739.943],[781.36,742.11],[787.953,742.11],[787.953,748.387],[789.589,748.387],[789.589,751.027],[770.625,751.027]],
 'hill':[[704.611,752.2],[704.863,748.3],[712.178,746.104],[719.703,745.273],[719.83,742.381]],
 'playground':[[843.646,793.8],[836.233,793.8],[826.99,793.8],[826.5,804.5],[826.32,811.78],[826.5,816.5],[824.233,819.16]],
 'slide summit':[[829.245,777.61],[829.245,785.213]],
 'basketball':[[826.387,753.761],[826.387,773.67],[812.001,773.691],[812.001,768.272],[808.874,767.098]]
}

let walked=0
for(const [name,points]of Object.entries(tours)){
 const stair=name.includes('steps')||name==='front to ramp'||name==='to stage'
 const h=follow(g,points,.349,stair?.146:.075)
 if(name==='to stage')assert.equal(h.at(-1),.864)
 if(name==='front to ramp'){
  assert(Math.max(...h)>.568)
  assert(h.at(-1)<.157)
 }
 if(name==='slide summit')assert(Math.max(...h)>2)
 if(name==='hill')assert(Math.max(...h)>1.13)
 for(let i=1;i<points.length;i++)walked+=Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1])
}
checkPaving(g,extras,[
 [704.147,774.087,M.ROAD],[709.4,778.8,M.CONCRETE],
 [779.182,739.112,M.AGGREGATE],[807.498,767.452,M.AGGREGATE],
 [799.013,767.701,M.CONCRETE],[784.138,796.786,M.GRASS],
 [827.055,795.02,M.PLAY_MAT],[826.442,816.513,M.PLAY_MAT],
 [829.245,790.72,M.PLAY_MAT,.011],
 [823.951,762.138,M.ROAD],[738.018,822.217,M.ROAD]
])
const seats=new Set([...w.benches.values()].flat().filter(s=>s.site==='Addison Elementary School'))
assert.equal(seats.size,18)
const walker=new Walker(w)
for(const s of seats){
 const x=s.x+s.u*.781,z=s.z+s.v*.781
 assert(Math.abs(g.height(x,z)-s.base)<.024)
 Object.assign(walker.p,{x,z,y:s.base+1.68,a:s.center,b:0})
 assert.equal(walker.bench,s)
 assert(walker.sit())
 walker.sit()
 assert(!walker.seat)
 assert.equal(walker.p.x,x)
 assert.equal(walker.p.z,z)
}
console.log({walks:Object.keys(tours).length,metres:Math.round(walked),seats:seats.size})
