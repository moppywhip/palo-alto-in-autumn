// Both sides of Cambridge from Birch to Park, including the two porches,
// forecourts and the pedestrian approaches to the market and post office.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {M} from '../src/palette.js'
import {World} from '../src/world.js'
import {localSites} from '../src/localSites.js'
import {cambridgeEast} from '../src/calCambridge.js'
import {nearBench,seatApproach} from '../src/benches.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {pavingTwo,rowsTwo} from '../src/calCambridgeTwo.js'
import {Batch,inside} from '../src/mesh.js'
import {ground} from '../src/land.js'
import {surface} from './surface.js'
import {collegeFrontage} from './calCollegeFrontage.js'
import {collegeApproaches} from './calCollegeEast.js'
import {survey} from './calWestGrantSurvey.js'
import {setPrinter} from '../src/atlas.js'
import {checkSiteFaces,checkBatchFaces} from './planeFaces.js'
import {collegeAtBirch,birchControls} from '../src/calCollegeBirch.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),f=ash(null),measurements=survey(data,world)
const {both,parked,foot}=measurements
const all=cambridgeEast.filter(s=>s.id!==59593)
parked(all,65)
assert.equal(rowsTwo.reduce((n,r)=>n+r.park.length,0),27)
for(const row of [rowsTwo[0],rowsTwo[3]])assert.equal(row.park[0],0)
// Keep even the empty stalls usable. A body should not straddle an
// island or run into the trunk at the north end of the west row.
const grove=data.t.filter(([x,z])=>{
 const [u,v]=atAsh(x,z)
 return u>181&&u<215&&v< -106&&v> -144
})
for(const {x,z,a,dx,dz,park}of rowsTwo)for(let i=0;i<park.length;i++){
 const q=f.sub(x+dx*i,z+dz*i,a)
 for(const u of [-2.26,0,2.26])for(const v of [-.905,.905]){
  const [X,,Z]=q.p(u,0,v)
  assert.equal(pavingTwo.grade(X,Z),.148,'Stall crosses kerb at '+[x,z,i])
 }
 for(const [X,Z,,,,d]of grove){
  const U=X-q.x,V=Z-q.z
  const u=Math.max(0,Math.abs(U*q.u+V*q.v)-2.26),v=Math.max(0,Math.abs(V*q.u-U*q.v)-.905)
  assert(Math.hypot(u,v)>d/2+.1,'Tree in stall '+[x,z,i])
 }
}
// These are three different palms, including a short one at the Park drive.
for(const [x,z,h]of [[305.14,-113.32,12.4],[314.28,-120.96,7.1],[314.62,-137.79,13.8]]){
 const p=f.sub(x,z)
 const trunks=data.t.filter(t=>Math.hypot(t[0]-p.x,t[1]-p.z)<.15)
 assert.equal(trunks.length,1,'Palm well at '+[x,z])
 assert.equal(trunks[0][2],7)
 assert(Math.abs(trunks[0][3]-h)<.25)
}
for(const path of [
 // Turn the corner, read the directory and approach both Birch doors.
 [[90.136,-108.582],[97.603,-108.622],[104.836,-108.635],[105.946,-109.932],[105.913,-117.313],[105.867,-141.293]],
 [[105.631,-111.832],[105.711,-117.354],[104.418,-117.401],[102.165,-117.421]],
 [[106.047,-128.613],[105.814,-138.992],[104.719,-139.005],[102.139,-139.02]],
 [[108.202,-127.536],[106.074,-127.473],[104.581,-128.651],[103.957,-128.822]],
 // Walk both aisles all the way round, the curb cuts, the two open
 // access aisles and the recessed door beside the roller shutter.
 [[206.567,-101.28],[206.778,-106.987],[206.188,-113.785],[205.988,-128.037],[205.902,-131.958],[191.384,-132.105],[191.249,-117.569],[191.435,-107.288],[191.653,-101.293]],
 [[173.176,-101.441],[173.184,-108.939],[177.239,-108.899],[177.239,-110.094]],
 [[183.509,-108.341],[183.544,-112.413],[188.93,-116.428],[191.327,-116.462]],
 [[210.975,-108.408],[208.648,-109.295],[208.631,-112.112],[210.635,-114.396],[205.896,-114.928]],
 [[185.741,-108.382],[190.892,-108.388],[192.504,-108.396],[194.47,-108.411],[199.041,-108.447],[206.362,-108.39],[214.016,-108.386]],
 [[121.76,-92.875],[212.82,-92.875],[231.787,-92.875],[240.861,-92.875],[273.868,-92.875]],
 [[228.19,-95.313],[228.135,-93.692],[228.135,-91.858]],
 [[241.547,-94.252],[241.547,-57.254],[239.966,-55.882],[219.55,-55.882]],
 [[244.086,-92.877],[254.157,-92.877],[254.193,-88.961],[254.193,-60.841],[254.431,-55.585],[260.552,-54.403]],
 [[215.557,-92.892],[215.557,-93.53],[215.557,-96.478],[215.557,-104.722]],
 [[235.494,-108.208],[235.494,-98.184],[236.886,-96.4],[237.672,-93.303],[241.72,-92.879]],
 // From Cambridge past the 350 doors, round to Birch and below the
 // offices. Check both directions on the sloping concrete.
 [[153.226,-108.472],[145.03,-108.741],[137.817,-108.779],[137.795,-110.633]],
 [[137.747,-108.968],[132.217,-109.011],[123.538,-109.03],[121.444,-110.101],[121.387,-112.449],[121.373,-121.373],[121.452,-133.203],[121.547,-137.141]],
 [[149.112,-105.377],[149.12,-108.365],[149.187,-111.522],[148.756,-119.067]],
 [[149.211,-118.558],[150.471,-111.207],[150.474,-107.693],[150.447,-100.364]],
 // Check both of the recessed entrances, between the black planters.
 [[170.413,-108.416],[164.109,-108.719],[158.358,-108.751],[158.358,-110.08]],
 [[164.275,-108.533],[167.61,-108.421],[167.619,-110.032]],
 [[152.586,-108.38],[253.423,-108.38]],
 // Stay on Park past the palm, then take the shallow ramp to the
 // lower office. The higher front porch has its own five risers.
 [[317.212,-128.701],[318.22,-134.243],[318.793,-142.014],[319.13,-145.068],[319.51,-150.347]],
 [[319.02,-141.982],[316.859,-141.976],[312.512,-141.984],[310.812,-141.869]],
 [[312.51,-141.945],[312.531,-143.412],[312.564,-146.231],[309.272,-146.284]],
 // The short drive beneath the flat timber roof on Park must stay open.
 [[324.579,-154.92],[320.261,-154.99],[311.097,-154.964],[311.108,-156.892]],
 [[319.517,-150.35],[319.418,-154.771],[319.044,-157.312],[318.904,-159.703]],
 // Round the curb at College and follow the stone edging up the
 // three painted risers into the open corner porch.
 [[321.115,-174.901],[321.328,-180.226],[320.916,-182.27],[319.838,-183.126],[315.515,-183.072],[302.55,-183.088]],
 [[315.577,-182.816],[315.562,-176.726],[315.59,-174.574],[315.646,-173.562]],
 // Work around the trunk by the gridded door and the parked sedan.
 [[299.794,-183.009],[299.768,-180.446],[299.376,-178.172],[299.316,-175.073],[299.301,-174.021]],
 [[283.693,-182.921],[283.789,-178.513],[283.948,-175.755],[283.881,-173.835]],
 [[293.517,-183.023],[293.501,-179.515],[293.31,-174.704],[293.208,-173.864],[292.333,-173.742],[291.696,-173.514],[291.592,-161.683],[291.776,-157.97]],
 [[278.495,-182.962],[278.229,-177.153],[277.57,-170.266],[277.584,-162.963],[278.941,-159.227]],
 [[313.882,-183.182],[302.55,-183.088],[292.13,-183.048],[283.124,-183.082],[270.024,-183.102]],
 // A person can enter the porch under the address beam, pass behind
 // the isolated steel pier and get back out to the street from both seats.
 [[223.42,-108.38],[223.42,-114.96]],
 [[216.63,-108.38],[216.63,-110.921],[223.31,-110.925],[223.366,-114.402]],
 // Step under the awning and reach each side of the old grille.
 [[253.423,-108.38],[264.36,-108.38],[264.413,-110.758]],
 [[264.442,-110.673],[269.597,-110.674],[269.615,-108.644],[284.327,-108.622],[311.716,-108.587]],
 [[274.822,-92.864],[274.822,-108.72],[274.822,-110.777]],
 // Either entrance leads to the centre of the lot. A separate path
 // reaches the back of 240 without passing through a car or wheel stop.
 [[284.523,-101.259],[284.524,-116.598],[284.549,-126.656],[305.17,-126.641],[315.559,-126.641],
  [318.784,-128.231],[322.637,-128.23]],
 [[284.449,-108.392],[284.458,-129.567],[268.159,-129.565],[261.361,-129.58]],
 [[276.71,-108.422],[273.136,-110.074],[273.006,-124.897]],
 [[254.245,-108.38],[254.247,-110.816]],
 [[249.961,-108.38],[249.961,-110.518]],
 // Cambridge to New Mayfield Lane, the corner under the two eaves,
 // both ends of the covered patio, the doors and the service court.
 [[121.251,-94.012],[121.251,-86],[121.22,-79],[121.171,-75.53],[121.011,-72.084],[121.228,-67.41],[121.212,-59.341],[121.213,-55.329],[145.227,-55.283],[156.444,-55.266]],
 [[121.222,-89.637],[122.963,-89.632],[123.737,-88.378],[123.581,-90.944],[124.304,-91.462],[128.755,-91.414],[128.904,-92.895]],
 [[121.222,-80.524],[119.138,-80.532],[119.138,-70.21],[121.182,-70.21]],
 [[121.26,-74.36],[123.201,-74.351]],
 [[121.218,-63.424],[122.26,-63.423]],
 [[144.021,-55.267],[144.019,-59.921],[144.082,-70.452],[144.082,-72.703]]
])both(path)
const visits=new Map([['Naschmarkt',7],['Julian Chase',2],['250 Cambridge',2],['Cambridge at Park',2]])
for(const [name,count]of visits){
 const seats=world.nav.seatRows.filter(s=>s.site===name)
 assert.equal(seats.length,count)
 for(const s of seats){
  const [u,v,d]=seatApproach(s),p={x:s.x+u*d,z:s.z+v*d},[x,z]=atAsh(p.x,p.z)
  assert.equal(nearBench(world,p),s,'Inaccessible seat '+[name,x,z])
  both([x>212?[x,-108.38]:[x<120?119.138:121.19,z],[x,z]])
 }
}
const diners=world.life.crowd.patrons.filter(p=>{
 const [x,z]=atAsh(p.x,p.z)
 return x>117.43&&x<123.01&&z> -81.815&&z< -69.192
})
assert.equal(diners.length,7)
const college=collegeApproaches(f,world,measurements)
const frontage=collegeFrontage(f,world,measurements)
function inspect(id,b,l){
 college(id,b,l)
 frontage(id,b,l)
 if(id===44720){
  const q=f.sub(104.52,-109.92,-Math.PI/2)
  // Read the sill height on each wing, the air behind the overhang
  // and the location of the two sets of handles from the sidewalk.
  for(const [x,y,z]of [[.114,1.48,0],[2.71,1.112,-.271],[2.71,1.841,-.168],[7.329,1.558,-2.901],
    [7.742,2.929,0],[14.16,1.155,-1.923],[25.21,1.052,-2.568],[29.138,1.626,-2.847]]){
   const t=surface(b,q,x,y,.168)
   assert(Math.abs(t-z)<.023,'Birch dental facade at '+[l,x,y,t,z])
  }
  for(const [x,z] of [[104.718,-113.741],[103.116,-117.338],[102.186,-117.412],[104.112,-128.658],[102.253,-139.014]])foot(b,x,z)
  return
 }
 if(id===44719){
  const p=f.sub(137.852,-111.127)
  assert(Math.abs(surface(b,p,.432,1.64)+.104)<.014)
  for(const t of [[137.844,-110.427],[129.392,-109.615],[121.423,-122.859]])foot(b,...t)
  const gate=f.sub(149.31,-119.763)
  assert(world.nav.inside(gate.x,gate.z-.34))
  // Add the actual underlying triangles too, so a flat polygon left
  // over the garage can't pass a navigation-only slope test.
  const a=new Batch(),probe=f.sub(149.265,-115.243)
  for(const shape of world.nav.groundCuts.flat()){
   if(shape[0]===0&&inside(probe.x,probe.z,shape[1]))ground(a,shape)
  }
  assert(a.ii>0)
  const model=all.find(s=>s.id===id)
  model.draw(a,data.b.find(r=>r[0]===id),l)
  for(const x of [147.227,148.636,150.21,151.396]){
   for(let z=-109.815;z>-119.231;z-=.434){
    const t=f.sub(x,z),expected=.173+.17*Math.min(0,z+110.183)
    assert(Math.abs(world.nav.floor(t)-expected)<.006,'Ramp floor '+[x,z])
    foot(a,x,z)
   }
  }
  return
 }
 if(id===44732){
  const q=f.sub(153.33,-109.869)
  for(const [x,y,z] of [[1.599,1.229,-.741],[4.935,1.122,-.783],[5.871,1.815,0],
     [7.36,1.796,-.741],[11.058,1.206,-.741],[14.478,1.289,-.573]]){
   const t=surface(b,q,x,y,.517)
   assert(Math.abs(t-z)<.018,'318 Cambridge at '+[l,x,y,t])
  }
  for(const x of [2.216,3.84,7.163,8.685,10.167]){
   const t=q.sub(x,-.282)
   assert(world.nav.inside(t.x,t.z))
   assert(Math.abs(surface(b,q,x,.488,.25)-.017)<.012)
  }
  for(const [x,z]of [[158.349,-110.08],[167.655,-110.05]])foot(b,x,z)
  return
 }
 if(id===59744){
  const q=f.sub(169.588,-109.36)
  for(const [x,y,z] of [[3.28,1.057,-.24],[7.982,1.639,-1.289],[9.657,1.271,-.043],[11.523,4.074,-.05]]){
   const t=surface(b,q,x,y)
   assert(Math.abs(t-z)<.028,'306 Cambridge at '+[l,x,y,t])
  }
  for(const [x,z] of [[177.282,-109.885],[173.451,-109.034],[183.502,-112.854],[191.52,-118.503],
    [191.491,-131.97],[200.003,-132.111],[206.011,-129.468],[206.116,-111.445]])
   foot(b,x,z)
  return
 }
 if(id===44777){
  const q=f.sub(284.089,-173.183,Math.PI-.0217)
  assert(Math.abs(surface(b,q,-.48,1.97)-.158)<.065)
  assert(surface(b,q,-3.2,1.684,.77)>.432,'Missing window unit')
  for(const z of [-180.817,-176.612,-175.892,-175.59,-175.291,-174.67,-173.91])foot(b,283.887,z)
  return
 }
 if(id===44770){
  const q=f.sub(298.116,-173.383,Math.PI+.003)
  assert(Math.abs(surface(b,q,-1.262,2.041)-.152)<.046)
  for(const z of [-181.252,-179.326,-175.631,-175.272,-174.78,-173.941])foot(b,299.497,z)
  return
 }
 if(id===44775||id===44776){
  const q=id===44775?f.sub(293.745,-157.229,Math.PI-.029):f.sub(279.331,-158.479,Math.PI+.012)
  if(id===44775){
   assert(surface(b,q,-1.44,1.11,1.52)>1.195,'East bay missing')
   assert(Math.abs(surface(b,q,1.82,.72)-.115)<.061)
   for(const z of [-172.144,-167.922,-162.148,-157.917])foot(b,291.771,z)
  }else{
   assert(Math.abs(surface(b,q,.76,1.43)-.113)<.049)
   for(const z of [-180.521,-173.157,-167.344,-159.735])foot(b,277.978,z)
  }
  return
 }
 if(id===44772){
  const q=f.sub(317.398,-174.341,Math.PI-.012)
  assert(Math.abs(surface(b,q,1.7,1.634)+1.2)<.066,'Screen door depth')
  for(const x of [.39,3.024])assert(Math.abs(surface(b,q,x,2.341))<.01,'Missing porch pier at '+[x,l,surface(b,q,x,2.341)])
  // A narrow opening faces Park, a full-height one faces College.
  const side=q.sub(0,0,Math.PI/2)
  assert(surface(b,side,-.81,1.871)<-1.95,'Side opening closed')
  assert(Math.abs(surface(b,side,-.742,.887))<.01)
  for(const z of [-181.809,-177.418,-174.885,-174.587,-174.263,-173.767])foot(b,315.597,z)
  return
 }
 if(id===44773){
  // Keep the lines going across College at all three distances. There
  // are seven spans of twelve sections and two pairs of down guys.
  let wires=0
  for(let i=0;i<b.vi;i++)if(b.n[4*i+3]===M.CABLE)wires++
  assert.equal(wires,(7*12+4)*4)
  for(const x of [311.168,313.684,315.957,318.128])foot(b,x,-155.127)
  return
 }
 if(id===44774){
  const p=f.sub(310.122,-137.827,-Math.PI/2)
  for(const [u,y,z]of [[4.037,2.215,.031],[8.126,1.851,-1.618],[2.773,1.862,.102]]){
   const d=surface(b,p,u,y,.4)
   assert(Math.abs(z-d)<.056,'Clinic door or plaque at '+[u,y,l,d])
  }
  // Keep a solid gable and a complete, uninterrupted party wall.
  const side=p.sub(0,0,Math.PI/2)
  for(let i=0;i<16;i++)assert(Math.abs(surface(b,side,-1.453-i,1.799,.542))<.018)
  for(const [x,z]of [[310.797,-141.863],[313.655,-141.807],[317.317,-141.931],
   [312.515,-144.329],[312.487,-146.303],[309.284,-146.317],
   ...Array.from({length:5},(_,i)=>[310.122+1.808-.35*(i+.5),-146.19])])foot(b,x,z)
  return
 }
 if(id===67749){
  // The rolled roof rises behind the parapet. A pole takes a base
  // and length and can easily overshoot if passed the top elevation.
  let height=0
  for(let i=0;i<b.vi;i++)height=Math.max(height,b.v[5*i+1])
  assert(height>5.01&&height<5.22,'240 roof or flue height '+height)
  const p=f.sub(260.092,-109.89)
  for(const [x,y,z]of [[2.403,1.65,0],[4.511,1.512,-1.357],[8.397,.781,-1.209],[3.175,2.819,.887],[11.658,1.529,0]]){
   const hit=surface(b,p,x,y,1.115)
   assert(Math.abs(hit-z)<.066,'240 Cambridge at '+[l,x,y,z,hit])
  }
  for(let [x,z]of [[264.373,-110.641],[269.164,-110.043],[283.425,-117.894],
    [304.05,-110.112],[290.442,-126.934],[313.578,-127.796],[272.821,-123.267]])
   foot(b,x,z)
  return
 }
 if(id===67747){
  const p=f.sub(214.299,-109.752)
  for(const [x,y,z]of [[9.622,1.764,-5.827],[3.657,1.644,-3.617],
    [17.376,2.435,-1.307],[39.99,1.812,-1.515],[4.14,8.266,-.129]]){
   const d=surface(b,p,x,y,.229)
   assert(Math.abs(d-z)<(x===39.99?.095:.041),'Cambridge elevation at '+[l,x,y,d,z])
  }
  for(const [x,z]of [[223.421,-114.359],[216.512,-110.78],[249.831,-110.247],[253.604,-109.162]])
   foot(b,x,z)
  return
 }
 if(id===44687){
  for(const [x,z]of [[118.944,-79.469],[119.148,-70.189],[123.169,-88.573],
   [122.27,-74.655],[121.899,-61.394],[144.725,-59.064]])foot(b,x,z)
  return
 }
 if(id!==44758)return
 const face=f.sub(234.237,-91.934,Math.PI)
 for(const [x,y,z]of [[5.88,1.573,-.427],[7.72,1.629,-.017],[2.81,1.944,-.017]]){
  const d=surface(b,face,x,y,.123)
  assert(Math.abs(d-z)<.044,'Postal glazing at '+[l,x,y,d,z])
 }
 for(const [x,z]of [[241.289,-70.429],[242.179,-81.296],[254.491,-69.174],[254.519,-61.414]])foot(b,x,z)
 for(const x of [233.653,234.323,235.018,235.691]){
  const p=f.sub(x,-94.014,Math.PI)
  assert(world.nav.inside(p.x,p.z))
  assert(surface(b,p,0,.852,.56)>.245,'Missing collection box at '+x)
 }
}
// The two ends of Birch are offset by a block. The yellow markers
// flank the bicycle link, and the stop belongs to the leg beside 335.
setPrinter(()=>[0,0,1,1])
const arms=data.i.map(row=>collegeAtBirch(row[2])).filter(Boolean)
assert.deepEqual(arms.sort(),[-1,1])
for(const leg of arms)for(const l of [0,1,2]){
 const b=new Batch()
 birchControls(b,leg,l)
 checkBatchFaces(b,l,'birch-'+leg)
}
for(const [x,z]of [[191.13,-208.568],[193.442,-208.551],[195.824,-208.615],[119.811,-180.862]]){
 const p=f.sub(x,z)
 assert(world.nav.occupied(p.x,p.z,.032),'Missing post at '+[x,z])
}
for(const x of [192.477,194.392]){
 const p=f.sub(x,-208.551)
 assert(!world.nav.occupied(p.x,p.z,.668),'Narrow gap on Birch at '+x)
}
for(const path of [
 [[194.376,-189.258],[194.401,-200.521],[194.371,-205.298],[194.374,-211.166],[194.549,-222.671]],
 [[192.499,-224.738],[192.432,-216.415],[192.48,-211.698],[192.455,-205.573],[192.509,-196.826],[192.324,-189.635]],
 [[185.09,-199.453],[185.792,-200.787],[186.911,-202.167],[187.218,-205.839],[187.161,-211.387],[186.92,-214.12]]
])both(path)
const triangles=checkSiteFaces(all,data,localSites,inspect)
console.log({steps:measurements.steps,foot:measurements.contacts,triangles})
