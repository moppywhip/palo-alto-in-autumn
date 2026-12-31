// Usage: node test/calUnderCamera.mjs [staged.json]. The native runner in
// calUnderCamera.mm supplies the same two sweep functions as mac/City.hh.
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {setPrinter} from '../src/atlas.js'
import {treeBase} from '../src/land.js'
import {Batch} from '../src/mesh.js'
import {portals,pavementHeight} from '../src/under.js'
import {point} from '../src/calUnderCuts.js'
import {calUnderAt,overCalUnder} from '../src/calUnderPlan.js'
import {tunnelTurns} from '../src/calUnderCamera.js'

const {atan2,cos,sin,abs,hypot,max,min}=Math
const {sceneInput,add,process:cli}=globalThis
const data=JSON.parse(sceneInput??cli.getBuiltinModule('node:fs').readFileSync(cli.argv[2]||'geo/world.json'))
const survey=!!data.oldPaloAlto
data.oldPaloAlto=true
setPrinter(()=>[0,0,0,0])
const world=new World(data),w=new Walker(world),{p,follow:f}=w
function check(ok,msg){if(!ok)throw new Error(msg)}

// Test the upper and lower levels of the same covered strip.
const deck={line:[[-204,2610],[-204,2623]],ends:[0,13],goal:{}}
const cut=calUnderAt(...deck.line[0])
check(cut&&overCalUnder(...deck.line[0]),'Expected a covered ramp below the platform')
check(tunnelTurns(deck,{}).length===0,'Guide slowed on a platform over the bore')
check(tunnelTurns(deck,{cut}).length===1,'Did not recognise the approach from below')

// A loose leaf over the depressed north sidewalk at Embarcadero used
// to kick the camera inward by 71 cm while riding at speed.
const [emb]=portals
const tree=data.t.find(([x,z])=>x===-101.75&&z===944.75)
const leaves=new Batch()
treeBase(leaves,tree,2,world.nav)
let checked=0
for(let i=4;i<leaves.vi;i++){
 if(leaves.n[4*i+3]<99)continue
 const [x,y,z]=leaves.v.subarray(i*5,i*5+3)
 if(emb.inside(x,z)&&emb.local(x,z)[1]<-7.2){
  check(abs(y-pavementHeight(emb,x,z))<.15,'Leaf above the open cut')
  checked++
 }
}
check(checked>0,'Missing Embarcadero fixture')

if(add){
 const bounds=[[-245,2481,-127,2503],[-218,2556,-178,2655],[-144,915,-76,972]]
 const {batch}=world
 batch.growth=[];batch.looseLeaves=true;batch.expandGarden=true
 for(const cell of world.blocks.values()){
  const {x,z,extra}=cell
  if(!bounds.some(([l,t,r,b])=>hypot(max(l-x,0,x-r),max(t-z,0,z-b))<=45+extra))continue
  const b=world.emit(cell,2)
  if(b.ii)add(x,z,extra,b.vi,b.ii,b.v,b.n,b.i)
 }
}

const trips=[
 ['ramps',[-200.315,2564.56],[-187.635,2564.5]],
 ['stairs',[-200.31,2690],[-187.74,2690]],
 ['bifurcation',[-208.55,2624.12],[-186.55,2646.9]],
 ['cycle tunnel',point(-237),point(-134.4)],
 ['Embarcadero',emb.pos(206,-8.91),emb.pos(emb.length-4.31,-8.91)]
]
const depot=w.targets.find(t=>t.id==='walk:cal-station')
if(survey)trips.push(['depot',[-205,2505],[-134.05,2487.18]],
 ['arcade',[-134.05,2487.18],[depot.x,depot.z]])
w.targets=w.targets.slice()
const dest=w.targets.length
f.enabled=true
let frames=0,count=0,peak=0
for(const [name,a,b]of trips)for(const [from,to]of [[a,b],[b,a]])for(const bike of [false,true]){
 const [x,z]=from,[X,Z]=to,label=name+' from '+from+' bike='+bike
 w.go({x,z,a:atan2(Z-z,X-x),b:.02})
 w.steady=true;w.bike=bike;p.fov=60
 w.targets[dest]=name==='arcade'&&to===b?depot:{x:X,z:Z,a:p.a,b:.02}
 check(w.guide(dest),label+' no route')
 p.a=w.trail.gaze(1,0)[0]
 f.reset()
 let prior=null,under=0
 for(let j=0;j<60*130&&w.guiding;j++){
  w.stepFrame(1/60,0,0,bike)
  const q=f.camera
  if(p.cut&&p.cut!==emb){
   check(w.speed<=2.75,label+' did not ease into the bend at '+[p.x,p.z])
   under++
  }
  if(prior){
   const angle=q.a-prior.a
   check(abs(atan2(sin(angle),cos(angle)))<.17,label+' sharp turn at '+[p.x,p.z])
   if(add){
    const step=hypot(q.x-prior.x,q.y-prior.y,q.z-prior.z)
    check(step<=.5,label+' camera jump of '+step+' m')
    peak=max(step,peak)
   }
  }
  if(add){
   const pivot=w.height+(bike?1.453:1.372)
   check(globalThis.cameraLimit(p.x,pivot,p.z,q.x-p.x,q.y-pivot,q.z-p.z)>=.995,label+' camera clip')
   check(f.visibility>=.99,label+' fade at '+[p.x,p.z])
  }
  prior={x:q.x,y:q.y,z:q.z,a:q.a}
  frames++
 }
 check(under>60||name==='Embarcadero',label+' did not enter the tunnel')
 check(!w.guiding&&hypot(p.x-X,p.z-Z)<.18,label+' did not reach the far end')
 count++
}
const print=globalThis.log||console.log
print(count+' underpass trips, '+frames+' frames, '+checked+' graded leaf vertices'+(add?', peak camera step '+peak.toFixed(3)+' m':''))
