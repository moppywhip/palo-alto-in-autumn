// Cowper and the streets east of downtown. Run from work/.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {woodRoutes,woodPaths,woodArc} from '../src/eastHomeWoodGrounds.js'
import {eastCars} from '../src/eastHomeParking.js'
import {specs} from '../src/motors.js'
import {courtCars} from '../src/eastHome457.js'
import {Batch,Frame,inside} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {eastHomes,eastGardens} from '../src/eastHomes.js'
import {World} from '../src/world.js'

const data=JSON.parse(readFileSync('geo/world.json'))
const before=new Map(data.b.map(r=>[r[0],r[1]]))
const inserted=[900550,900569,900846,900533,900947]
for(let id of inserted)assert(!before.has(id),'new survey id overlaps city record '+id)
const world=new World(data,null),g=world.nav
const count=data.t.length
eastGardens(data)
assert.equal(data.t.length,count)
for(let id of inserted)assert.equal(data.b.filter(r=>r[0]===id).length,1)
const glyphs=new Set()
setPrinter((id,w,h)=>{
 assert(w>0&&h>0)
 glyphs.add(id)
 return [0,0,1,1]
})
const cuts=g.aprons.filter(r=>eastHomes[r[7]])
assert(cuts.length>=26,'missing residential curb cuts')
const magnolia=cuts.find(k=>k[7]===55907)
assert(magnolia&&magnolia[1]-magnolia[4]>380.09&&magnolia[1]+magnolia[4]<383.17,'750 Webster driveway between tree and corner of lawn')
assert(cuts.some(k=>k[7]===55913&&k[9]===55913),'wide 837 Cowper garage')
for(let id of [55808,55890,55830,55835,51746])assert(cuts.some(k=>k[7]===id),'no curb '+id)
let faces=0
for(let [id,fn] of Object.entries(eastHomes)){
 const row=data.b.find(r=>r[0]===+id)
 assert(row,'missing building '+id)
 assert.equal(row[1],inserted.includes(+id)?0:before.get(+id))
 assert(!row[11]||row[11].length<=3,'unused garden plan '+id)
 const xs=row[4].filter((_,i)=>!(i%2)),zs=row[4].filter((_,i)=>i%2)
 const x=Math.min(...xs),z=Math.min(...zs),X=Math.max(...xs),Z=Math.max(...zs)
 // Towers, 457 Forest, 720 Cowper and Webster Wood include shared
 // drives. 56179 includes the timber play area in the central court.
 // 55906 covers the pool and path from Channing to the back of 837.
 // The Inn's shared lane and the Forest lot each span two parcels.
 // 635 Waverley includes the gate, both curbs and parking at the rear.
 // 411–425 Forest includes the fences behind both apartment buildings.
 const margin=+id===57594?39.096:[55840,55864].includes(+id)?30.88:[56074,56078,56166,56104,56059,56179,55906,51753,51732,51733].includes(+id)?19.591:[56103,56176].includes(+id)?48.68:[51759,55910,51746,51727].includes(+id)?22.6:+id===55865?23.414:+id===51725?16.1:15
 let close=0,far=0
 for(let l=0;l<3;l++){
  const b=new Batch()
  fn(b,row,l)
  assert(b.vi>10&&b.ii%3===0,'empty mesh '+id)
  assert(b.i.subarray(0,b.ii).every(i=>i<b.vi),'bad index '+id)
  assert(b.v.subarray(0,b.vi*5).every(Number.isFinite),'bad vertex '+id)
  for(let j=0;j<b.vi*5;j+=5){
   const u=b.v[j],y=b.v[j+1],v=b.v[j+2]
   if(u<x-margin||u>X+margin||v<z-margin||v>Z+margin||y< -3||y>65)assert.fail([id,'outside bounds',u,y,v])
   if(Math.abs(b.v[j+3])>2048||Math.abs(b.v[j+4])>2048)assert.fail([id,'extreme UV',u,y,v])
   if(!l)far=Math.max(far,y)
   if(l===2)close=Math.max(close,y)
  }
  if(l===2){
   faces+=b.ii/3
   // Keep the last concrete pour on the walking strip, above the
   // bottom of the matching sloped curb, even at skewed frontages.
   for(let [x,z,u,v,w,d,,,] of cuts.filter(k=>k[7]===+id)){
    for(let j=0;j<b.vi*5;j+=5){
     let U=b.v[j]-x,V=b.v[j+2]-z,Y=b.v[j+1]
     if(Y<.129||Y>.16||Math.abs(U*u+V*v)>w-.126)continue
     const s=V*u-U*v
     assert(s<-.117||s>d-.034,'flat drive over curb '+[id,U,V,Y])
    }
   }
  }
 }
 assert(Math.abs(close-far)<1.8,'far roof '+id+' '+far+' vs '+close)
}
assert(Object.keys(eastHomes).length>=3)
console.log(Object.keys(eastHomes).length,'buildings at three detail levels,',faces,'near triangles,',glyphs.size,'prints')
for(let [x,z] of [[493,304],[535,315],[530,297],[485,516],[491,519]])assert(g.inside(x,z))
for(let [x,z] of [[497.13,302.1],[524.21,313.21],[524.12,319.43],[525.03,315.88],[523.36,301.24]])assert(g.inside(x,z)||g.occupied(x,z,.31),'missing entrance or tree '+[x,z])

// Four posts support the open hood. The step to the doors remains solid.
assert(!g.inside(493.07,413.11)&&!g.occupied(493.07,413.11,.317))
assert(g.inside(493.07,410.7)&&g.inside(491.087,413.551))
// A clear walk up to the glass doors and around the curbside address.
for(let x=659.849;x<=674.142;x+=.123)assert(!g.inside(x,490.469)&&!g.occupied(x,490.469,.316),'Webster front door '+x)
for(let x=517.814;x<=538.022;x+=.101)assert(!g.inside(x,262.326)&&!g.occupied(x,262.326,.316),'Cowper vestibule '+x)
for(let z=274.182;z>=261.074;z-=.103)assert(!g.inside(584.649,z)&&!g.occupied(584.649,z,.316),'Forest drive '+z)
assert(g.inside(566.424,265.794)&&g.inside(535.088,257.681))
// At 430 Forest the floor of the bridge hangs over the motor court.
// Leave it and the entry under separate ground-floor access checks.
for(let z=289.731;z<335.664;z+=.091){
 for(let x of [415.449,416.684,417.399])assert(!g.inside(x,z)&&!g.occupied(x,z,.316),'motor court '+[x,z])
}
for(let z=291.172;z<296.217;z+=.117)assert(!g.occupied(402.587,z,.316)&&!g.inside(402.587,z),'vestibule '+z)
const soil=g.groundCuts.flat().filter(v=>v[0]===0)
for(let z of [297.925,303.8,304.017,310.382]){
 assert(g.inside(421.432,z),'private garage '+z)
 assert(!soil.some(([,p])=>inside(421.432,z,p)),'grass over ramp '+z)
 for(let x of [418.111,425.083])assert(soil.some(([,p])=>inside(x,z,p)),'grass outside ramp '+[x,z])
}
for(let [x,z,,k] of world.life.list)if(z>285&&z<289)assert(x+specs[k][0]/2<414.694||x-specs[k][0]/2>423.273,'blocked garage '+x)
const pads=[51727,51747,55840,55855,55863,55864,55865,55844,55852,55867,55854,55853,55831,55832,55833,55842,55822,900569,55824,55825,55827,55823,55826,55849,55828,55905,55906,55982,55911,55912,50769,56022,50758,50757,50754,50753,56023,50756,50755,50749,50747,64563,50715,50750,50748,64564,50717,50716,50720,50719,50751,50721,50752,55909,50675,50691,50690,50692,50676,67241,55843,55816,55848,50576,55870,55910,900533,51759,51750,51745,51746,51752,57630,55890,55868,55907,56102,56103,56176,56040,56059,56060,56074,56078,56079,56082,56166,900947,56093,56104,56178,56170,56171,56080].map(id=>data.b.find(r=>r[0]===id)[4]),lot=eastCars()
assert(lot.length>=156)
for(let x=675.72;x>=671.913;x-=.117)assert(!g.occupied(x,305.142,.316)&&!g.inside(x,305.142),'706 entry '+x)
for(let z=290.823;z<=294.102;z+=.101)assert(!g.occupied(660.184,z,.316)&&!g.inside(660.184,z),'590 entry '+z)
for(let z of [262.352,266.779,270.808,273.25]){
 assert(g.inside(652.903,z),'Webster garage '+z)
 assert(!soil.some(([,p])=>inside(652.903,z,p)),'grass over Webster ramp '+z)
 for(let x of [650.804,655.423])assert(soil.some(([,p])=>inside(x,z,p)),'grass outside Webster ramp '+[x,z])
}
for(let z of [234.281,239.305,259.028,263.981])assert(!g.inside(639.048,z)&&!g.occupied(639.048,z,.316),'567 gallery '+z)
for(let z=265.966;z<=274.331;z+=.08)assert(!g.inside(606.42,z)&&!g.occupied(606.42,z,.316),'545 walk '+z)
// Klay's carport is open between its rounded window bays.
for(let z=214.066;z<=273.743;z+=.107)assert(!g.inside(633.31,z)&&!g.occupied(633.31,z,.316),'555 Forest '+z)
for(let [x,z] of [[627.093,259.536],[629.826,259.603],[627.176,268.944]])assert(g.inside(x,z)||g.occupied(x,z,.305),'Klay wall '+[x,z])
for(let x=625.411;x<=632.884;x+=.131)assert(!g.inside(x,256.831)&&!g.occupied(x,256.831,.316),'Klay empty bay '+x)
for(let z=291.119;z<=335.441;z+=.127){
 for(let x of [458.821,460.182])assert(!g.inside(x,z)&&!g.occupied(x,z,.316),'Downing Lane at Forest '+[x,z])
}
// The rear parking stays accessible below the third-story overhang.
function clearApproach(name,[x,z],[X,Z]){
 const n=Math.ceil(Math.hypot(X-x,Z-z)/.107)
 for(let i=0;i<=n;i++){
  let a=x+(X-x)*i/n,b=z+(Z-z)*i/n
  assert(!g.inside(a,b)&&!g.occupied(a,b,.316),name+' '+[a,b])
 }
}
// The placemaking details in the shared green must leave real passages.
// Every spur, stair approach and signed cut-through has to remain usable.
const cutThrough=['north','hall','fork','parkway','addison'].map(k=>woodRoutes[k])
for(let i=1;i<cutThrough.length;i++){
 assert.deepEqual(cutThrough[i-1].slice(-2),cutThrough[i].slice(0,2),'disconnected courtyard path')
}
const sharedWalks=Array.from(new Set([...Object.values(woodRoutes),...woodPaths.map(r=>r[1])]))
let metres=0
for(let line of sharedWalks){
 const points=woodArc(line,.111)
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i],[X,Z]=points[i-1]
  assert(!g.inside(x,z)&&!g.occupied(x,z,.316),'Webster Wood path '+[x,z])
  metres+=Math.hypot(x-X,z-Z)
 }
}
assert(metres>900)
console.log(Math.round(metres),'m of passable paths and passages inside Webster Wood')
for(let [id,x,z,X,Z] of [[56040,688.431,610.812,726.436,610.812],[56074,688.451,629.93,706.233,629.93],[56104,744.719,697.928,744.719,671.55],[56078,774.52,568.725,774.52,600.68],[900947,845.18,600.574,802.352,600.574]]){
 assert(cuts.some(k=>k[7]===id&&k[9]===id),'courtyard crossing '+id)
 clearApproach('shared drive '+id,[x,z],[X,Z])
}
// The narrow trellis and open gate are just wide enough. The garage
// noses are under the floor above and the outermost garage stays usable.
for(let id of [50692,50690,50675,55909])assert(cuts.some(k=>k[7]===id),'Channing curb '+id)
clearApproach('Cowper garden passage',[520.415,594.34],[534.239,594.457])
clearApproach('Cowper garden passage',[534.239,594.457],[536.147,596.342])
clearApproach('Cowper garden passage',[536.147,596.342],[538.749,597.737])
clearApproach('Cowper garden passage',[538.749,597.737],[540.446,598.082])
clearApproach('Cowper garden passage',[540.446,598.082],[546.723,598.184])
clearApproach('Cowper garden passage',[546.723,598.184],[550.209,598.475])
clearApproach('Cowper garden passage',[550.209,598.475],[550.468,596.263])
clearApproach('Cowper garden passage',[550.468,596.263],[551.812,596.007])
clearApproach('Cowper garden passage',[551.812,596.007],[561.249,595.284])
clearApproach('Channing drive',[561.25,611.385],[561.249,595.284])
clearApproach('Channing drive',[561.249,595.284],[561.249,568.778])
assert(cuts.some(k=>k[7]===55824&&k[9]===55823),'539 and 559 paired driveway')
clearApproach('539 west drive',[611.733,416.42],[611.851,376.828])
clearApproach('559 east drive',[614.457,416.42],[614.426,386.315])
clearApproach('539 porch',[608.142,414.991],[608.072,410.074])
clearApproach('559 back court',[622.814,384.941],[622.921,378.972])
clearApproach('559 porch',[620.296,410.442],[621.961,407.187])
assert(data.t.some(t=>t[0]===624.081&&t[9]==='Phoenix canariensis'))
for(let id of [55833,55842,55822])assert(cuts.some(k=>k[7]===id),'duplex driveway '+id)
clearApproach('567 to 569',[629.813,415.233],[629.814,386.838])
const pavers=[[440.056,414.308],[440.056,410.629],[440.105,403.103],[439.931,359.904],[441.411,351.377],[443.007,351.307],[443.007,344.346],[444.912,343.831],[456.431,343.719]]
for(let j=1;j<pavers.length;j++)clearApproach('459 garden gate',pavers[j-1],pavers[j])
for(let z of [353.151,356.145,369.099,372.063,385.266,388.191,401.852,403.683])clearApproach('459 stoop',[439.642,z],[441.211,z])
for(let id of [55840,55864])assert(cuts.some(k=>k[7]===id),'missing parking turn '+id)
clearApproach('Inn approach',[561.663,289.731],[563.532,294.406])
clearApproach('Inn entrance lane',[563.532,294.406],[563.397,306.473])
clearApproach('Inn cross walk',[563.397,306.473],[522.211,306.463])
clearApproach('725 Cowper parking',[573.837,290.71],[573.837,325.91])
clearApproach('734 rear parking',[637.158,366.027],[637.158,358.271])
clearApproach('734 carport',[637.122,360.123],[630.617,360.123])
// The lower garage court is continuous through its return stair.
// Check the two cut soil tiles separately from the navigation floor.
for(let [x,z] of [[616.511,293.6],[616.508,303.99],[617.116,304.11],[628.11,307.95],[626.873,316.37]])assert(!soil.some(([,p])=>inside(x,z,p)),'soil across lower garage '+[x,z])
for(let [x,z] of [[614.01,296.11],[629.764,304.53],[627.884,319.513]])assert(soil.some(([,p])=>inside(x,z,p)),'soil beside garage '+[x,z])
for(let [x,z,X,Z] of [[616.51,290.441,616.51,307.662],[616.51,307.662,626.81,307.662],[626.81,307.662,626.81,338.794],[629.471,290.653,629.471,304.371]]){
 clearApproach('Forest Homes walk',[x,z],[X,Z])
 let n=Math.ceil(Math.hypot(X-x,Z-z)/.09),prev=g.floor({x,z})
 for(let i=1;i<=n;i++){
  let pos={x:x+(X-x)*i/n,z:z+(Z-z)*i/n},next=g.floor(pos)
  assert(Math.abs(prev-next)<.064,'height discontinuity '+[pos.x,pos.z])
  prev=next
 }
}
assert(g.floor({x:616.7,z:307.662})< -2.107)
assert(g.floor({x:629.471,z:303.417})>.363)
assert(cuts.some(k=>k[7]===55865)&&cuts.some(k=>k[7]===55844&&k[9]===55844))
clearApproach('534 entry',[592.799,289.933],[592.794,296.762])
clearApproach('532 side lane',[584.531,289.916],[584.531,347.381])
clearApproach('542 carports',[598.154,289.916],[598.154,350.218])
clearApproach('532 west stall',[598.152,339.401],[590.795,339.401])
clearApproach('542 east stall',[598.152,336.787],[608.447,336.787])
for(let [x,z,,k] of world.life.list)if(z>285&&z<289)for(let curb of [584.527,598.153])assert(Math.abs(x-curb)>specs[k][0]/2+1.552,'blocked 532–544 drive '+x)
assert(cuts.some(k=>k[7]===55828&&k[9]===55828),'covered parking at 525')
assert(cuts.some(k=>k[7]===55849),'duplex 515')
clearApproach('515 doors',[558.551,414.885],[558.551,410.006])
clearApproach('525 mailboxes',[582.464,415.972],[582.464,401.525])
clearApproach('525 side drive',[594.453,415.549],[594.453,355.401])
for(let [x,z] of [[584.275,382.338],[582.373,400.379],[573.642,384.127],[557.775,408.786]])assert(g.inside(x,z))
assert(cuts.some(k=>k[7]===55906&&k[9]===55906),'Cowper garage lane')
clearApproach('Channing garage crossing',[520.312,538.849],[599.613,538.849])
clearApproach('Channing garden to pool',[558.216,554.934],[558.216,536.54])
clearApproach('Channing rear entry',[577.881,522.362],[577.881,499.233])
clearApproach('Channing 518',[539.573,570.671],[539.38,578.563])
clearApproach('Channing 520',[548.688,570.632],[548.646,575.021])
assert(cuts.some(k=>k[7]===56022&&k[9]===56022),'909 / 911 garage curb')
assert.equal(cuts.filter(k=>k[7]===50769&&k[9]===50769).length,2,'Channing drive and 903 / 905 garage curb')
clearApproach('451 front walk',[442.686,554.318],[442.686,551.241])
clearApproach('459 brick path',[457.359,554.311],[457.356,552.435])
clearApproach('471 front walk',[474.36,554.311],[474.354,551.046])
clearApproach('483 broad staircase',[491.488,554.306],[491.489,551.552])
clearApproach('904 steps',[503.878,583.356],[501.412,583.35])
clearApproach('904 garage',[477.31,569.411],[477.31,579.14])
clearApproach('912 flagstones',[504.094,591.598],[501.844,591.593])
clearApproach('918 steps',[504.151,610.049],[502.344,610.047])
clearApproach('918 driveway',[503.964,616.55],[488.828,616.542])
clearApproach('926 porch',[504.419,623.939],[499.683,623.936])
clearApproach('936 door',[504.231,640.7],[497.583,640.7])
clearApproach('tandem carport',[501.93,634.916],[478.46,634.808])
for(let id of [50752,50720,50719,50717,50716])assert(cuts.some(k=>k[7]===id))
clearApproach('944 tiled steps',[503.964,654.532],[497.836,654.532])
clearApproach('948 steps',[503.951,662.142],[496.845,662.136])
clearApproach('952 entry',[504.055,678.762],[498.037,678.762])
clearApproach('483 Addison entry',[480.64,695.46],[480.692,690.981])
clearApproach('shared paved court',[504.374,672.917],[477.829,672.786])
clearApproach('471 stair landing',[465.814,690.664],[465.801,688.561])
clearApproach('471 driveway',[458.567,696.192],[458.504,680.437])
for(let id of [50715,50749])assert(cuts.some(k=>k[7]===id))
clearApproach('923 entrance',[519.61,628.74],[525.819,628.74])
clearApproach('925 gate',[525.405,628.923],[525.405,631.368])
clearApproach('925 side walk',[525.405,631.268],[543.093,631.386])
clearApproach('935 front steps',[520.328,636.181],[525.214,636.219])
clearApproach('935 drive',[520.323,646.169],[535.225,646.266])
clearApproach('939 front steps',[520.678,654.013],[526.156,654.016])
clearApproach('939 drive',[520.192,660.866],[556.976,661.001])
for(let id of [50756,50754,56023])assert(cuts.some(k=>k[7]===id))
assert(cuts.filter(k=>k[7]===56023).length===2)
clearApproach('971 porch',[519.962,675.812],[521.432,675.82])
clearApproach('505 porch',[531.813,695.433],[531.933,690.647])
clearApproach('507 garden deck',[534.451,695.336],[534.799,681.932])
clearApproach('521 entry',[559.358,695.571],[559.353,692.253])
clearApproach('521 drive',[564.286,697.231],[564.275,689.041])
for(let id of [50757,50758])assert(cuts.some(k=>k[7]===id))
clearApproach('815 brick inlay',[433.499,458.69],[436.877,458.69])
clearApproach('817 entry',[433.411,466.039],[436.856,466.039])
clearApproach('825 trellis',[433.25,477.293],[435.675,477.293])
clearApproach('831 garage',[431.082,488.508],[439.389,488.508])
clearApproach('835 steps',[434.591,498.297],[449.064,498.297])
clearApproach('839 gate',[432.57,507.58],[436.23,507.58])
clearApproach('843 driveway',[431.531,513.798],[455.724,513.798])
assert(cuts.filter(k=>k[7]===50576).length===2&&cuts.some(k=>k[9]===50576))
assert(cuts.some(k=>k[7]===55843)&&cuts.some(k=>k[7]===55870))
clearApproach('940 driveway',[833.018,644.695],[844.551,644.677])
clearApproach('980 Middlefield arrival',[827.942,680.577],[842.914,680.577])
clearApproach('980 Middlefield exit',[797.242,651.15],[844.176,651.15])
clearApproach('980 lot',[788.351,650.476],[788.351,697.551])
clearApproach('637 access',[766.865,653.751],[766.866,697.671])
for(let id of [56102,56103,56176])assert(cuts.some(k=>k[7]===id&&k[9]===id),'two-lane crossing '+id)
clearApproach('734 garage',[651.881,366.92],[675.944,366.43])
clearApproach('719 rear dwelling',[704.489,323.079],[717.019,323.089])
clearApproach('750 court',[661.164,382.341],[675.864,381.819])
clearApproach('595 garage',[655.864,411.317],[655.936,416.059])
assert(cuts.some(k=>k[7]===55908&&k[9]===55908),'two Homer garage doors')
for(let car of courtCars)assert(lot.includes(car),'missing Forest car')
const covers=[51724,51722].map(id=>data.b.find(r=>r[0]===id)[4])
for(let z=275.671;z>=230.008;z-=.134)assert(!g.inside(469.355,z)&&!g.occupied(469.355,z,.316),'Forest court '+z)
for(let x=503.624;x>=497.989;x-=.123)assert(!g.inside(x,258.122)&&!g.occupied(x,258.122,.316),'483 awning '+x)
for(let i=0;i<lot.length;i++){
 const [x,z,a,k]=lot[i],[L,W]=specs[k],f=new Frame(null,x,z,a)
 assert(lot[i].every(Number.isFinite)&&g.inside(x,z),'missing car '+i)
 assert.equal(world.life.list.filter(c=>c[0]===x&&c[1]===z).length,1,'car visible once '+i)
 for(let lane of world.life.traffic){
  const [X,Z]=lane.point(lane.street.project(x,z)[0])
  assert(Math.hypot(X-x,Z-z)>6.14,'blocks moving traffic '+[i,lane.name])
 }
 for(let s of [-1,1])for(let t of [-1,1]){
  let [X,,Z]=f.p((L*.5+.123)*s,0,(W*.5+.137)*t)
  for(let pad of pads)assert(!inside(X,Z,pad),'car inside building '+i)
  if(courtCars.includes(lot[i]))assert(covers.some(p=>inside(X,Z,p)),'car partially outside cover '+i)
  for(let j=0;j<lot.length;j++)if(i!==j){
   const [u,v,r,h]=lot[j],[D,B]=specs[h]
   const c=Math.cos(r),d=Math.sin(r)
   assert(Math.abs((X-u)*c+(Z-v)*d)>D/2||Math.abs((Z-v)*c-(X-u)*d)>B/2,'overlap '+[i,j])
  }
 }
}
// A walkable route along each block in both directions. At 11 cm
// intervals, allow moving to the adjacent strip but never past a break.
let steps=0,routes=0
const streets=['Kipling Street','Cowper Street','Webster Street','Middlefield Road','Forest Avenue','Homer Avenue','Channing Avenue']
for(let [name,hw,q,width,,,p] of data.r){
 if(!streets.includes(name)||p[0]<423||p[1]<264||p.at(-2)>889||p.at(-1)>706)continue
 const dx=p.at(-2)-p[0],dz=p.at(-1)-p[1],len=Math.hypot(dx,dz)
 if(len<22)continue
 const f=new Frame(null,p[0],p[1],Math.atan2(dz,dx))
 for(let side of [-1,1])for(let end of [-1,1]){
  if(name==='Kipling Street'&&side===1||name==='Channing Avenue'&&side===1)continue
  let a=12,b=len-12
  if(end<0)[a,b]=[b,a]
  let n=Math.round(Math.abs(b-a)/.11)
  const m=Math.round(width/.098)
  let prev=new Set()
  for(let j=0;j<=n;j++){
   let u=a+(b-a)*j/n,next=new Set()
   for(let i=0;i<=m;i++){
    const [x,,z]=f.p(u,0,side*(hw+q+.164+(width-.328)*i/m))
    if(g.skin(x,z)!==2||g.occupied(x,z,.316)||g.inside(x,z))continue
    if(!j||prev.has(i-1)||prev.has(i)||prev.has(i+1))next.add(i)
   }
   assert(next.size,'interrupted sidewalk '+[name,...f.p(u,0,side*(hw+q+width*.5)),side])
   prev=next
   steps++
  }
  routes++
 }
}
console.log(routes,'sidewalk traversals,',steps,'steps')
assert(steps>40000)
