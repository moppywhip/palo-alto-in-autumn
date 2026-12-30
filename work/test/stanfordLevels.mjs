// Run actual third-person input through the double-height portal,
// across the mezzanine and on to the third-floor cafe. The upper
// walk must clear the foot of the other escalator without teleporting.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Walker} from '../src/walker.js'
import {World} from '../src/world.js'
import {point} from '../src/stanfordMall/axis.js'
import {mallLanding} from '../src/stanfordMall/index.js'
import {neiman,nmRoom,well,flights,heights} from '../src/stanfordCenter/nmPlan.js'
import {north,northRoom,flights as orchardFlights} from '../src/stanfordCenter/northPlan.js'
import {roomAt,rooms} from '../src/rooms.js'
const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const nav=world.nav,q=neiman(null),player=new Walker(world)
const {abs,hypot,round,atan2}=Math,{dx,run}=well
const local=(x,z)=>[(x-q.x)*q.u+(z-q.z)*q.v,(z-q.z)*q.u-(x-q.x)*q.v].map(u=>round(u*100)/100)
for(let {q,from,to}of flights)for(let offset of [-.157,0,.157]){
 for(let asc of [true,false]){
  const k=asc?from:to
  const [x,z]=point(q,offset,(asc?1:-1)*(run*.5+2.279))
  const p={x,z,deck:k?{layer:k,y:heights[k]}:null}
  const dist=run+4.558
  for(let i=0;i<=335;i++){
   const [X,Z]=point(q,offset,(asc?1:-1)*(dist*.5-dist*i/335))
   const t=Math.max(0,Math.min(1,.5-((Z-q.z)*q.u-(X-q.x)*q.v)/run))
   const target=heights[from]*(1-t)+heights[to]*t
   nav.move(p,X-p.x,Z-p.z)
   assert(hypot(X-p.x,Z-p.z)<.002,'narrow flight blocked '+[from,asc,i,...local(p.x,p.z)])
   assert(abs(nav.floor(p)-target)<.002,'flight elevation '+[i,target,nav.floor(p)])
  }
 }
}
assert.equal(mallLanding(...point(q,7.92,0),{layer:1,y:heights[1]-1.29}),false,'no jump off a rail')
assert.equal(mallLanding(...point(q,37.071,.514),{layer:2,y:heights[2]}),false,'no jump through an upstairs window')
const p=player.p,F=player.follow
F.enabled=true
let frames=0,visible=0,maxStep=0
function walk(line,hz=60,frame=q,room=nmRoom){
 const path=line.map(([x,z,n=0])=>[...point(frame,x,z),n])
 const [x,z,n]=path[0]
 player.go({x,z,a:atan2(path[1][1]-z,path[1][0]-x),b:-.137,deck:n?{layer:n,y:heights[n]}:null})
 for(const [X,Z,N]of path.slice(1)){
  p.a=atan2(Z-p.z,X-p.x)
  const steps=round(hypot(X-p.x,Z-p.z)*hz/2.156)
  for(let i=0;i<steps+Math.ceil(.428*hz);i++){
   const last=nav.floor(p)
   player.stepFrame(1/hz,0,i<steps?1:0,false,1,false)
   const foot=nav.floor(p)
   maxStep=Math.max(maxStep,abs(foot-last))
   assert(abs(foot-last)<.071,'floor jump '+[last,foot,local(p.x,p.z)])
   const cam=F.camera
   assert(F.active&&Number.isFinite(cam.y)&&cam.y>foot+.29,'camera below floor '+[cam.y,foot,local(p.x,p.z)])
   frames++
   if(F.visibility>.95)visible++
  }
  assert(hypot(X-p.x,Z-p.z)<.163,'stuck '+[room.name,...local(p.x,p.z),'approaching',...local(X,Z),N])
  assert(abs(nav.floor(p)-heights[N])<.041,'wrong storey '+[...local(p.x,p.z),N,nav.floor(p)])
  if(N)assert.equal(rooms[roomAt(p.x,p.z)]?.name,room.name)
 }
}
for(let s of [-1,1]){
 const a=-s*dx,b=s*dx,t=7.77*s
 const loop=[[0,39.336],[0,26.03],[0,12],[0,8.119]]
 const start=s===1?loop:[[-38.756,0],[-24.863,0],[-7,0],[-7,t]]
 const line=[...start,[a,t],[a,-t,1],[b,-t,1],[b,t,2],[0,t,2],[0,t*1.433,2]]
 if(s===-1)line.push([0,-16.774,2],[-1.47,-17.078,2])
 for(let hz of [30,60]){
  walk(line,hz)
  if(s===-1){
   assert.equal(player.bench?.site,'NM Café')
   assert(player.sit())
   player.stepFrame(1/hz,0,0)
   assert.equal(player.seat?.base,heights[2])
   player.stand()
   assert.equal(nav.floor(p),heights[2])
  }
  walk([...line].reverse(),hz)
 }
}
walk([[37.235,0],[27.73,0],[7.4,0],[7.4,7.82],[0,7.82],[0,26.91],[0,39.012]])
assert.equal(p.deck,null,'return to street')
assert(visible>frames*.76,'visibility '+visible+'/'+frames)
console.log('Neiman Marcus portals and three floors',{frames,visible,maxStep})

// Leaving by the directory should work from a chair approach and even
// when the walking direction is changed part way along a moving trip.
const guided=[[-1.47,-17.078,2],[2.67,-18.44,2],[1.981,7.922,2],[-13.227,1.011,1],[17.616,-1.394,1]].map(([x,z,k])=>[...point(q,x,z),{layer:k,y:heights[k]}])
for(let {q,from,to,run}of flights)for(let t of [.323,.7])
 guided.push([...point(q,.108,(.5-t)*run),{layer:t<.5?from:to,y:heights[from]*(1-t)+heights[to]*t}])
const [X,Z,a]=nmRoom.arrival
let steps=0
const n=nav.above(1).footprints.length
for(let [x,z,deck]of guided){
 player.go({x,z,a:0,b:0,deck})
 const path=player.planner.build(p,{x:X,z:Z,a,b:.027})
 assert(path,'no route back to the Plaza from '+local(x,z))
 for(let j=0;j<1300&&!path.finished;j++){
  const y=nav.floor(p)
  path.advance(nav,p,.134)
  assert(abs(y-nav.floor(p))<.078,'abrupt descent at '+local(p.x,p.z))
  assert(path.stalled<.346,'blocked return from '+local(x,z)+' at '+local(p.x,p.z)+' on '+nav.floor(p))
  steps++
 }
 assert(!p.deck&&hypot(X-p.x,Z-p.z)<.051,'exit via Plaza')
}
assert.equal(n,nav.above(1).footprints.length,'route occupancy leaked into the stair')
console.log('Downstairs routes',guided.length,steps,'advances')

// Come all the way through each of the five arches at Nordstrom. Cross
// the landing on the middle level to the second flight and find a free
// table at Bazille. Reverse the same walk after standing up.
frames=visible=maxStep=0
const northDoors=[
 [[14.941,40.44],[14.941,32.2],[17.476,29.37],[17.472,6.093],[17.456,1.447]],
 [[56.08,24.077],[39.24,7.237],[37.623,5.86],[17.373,5.86],[17.373,1.447]],
 [[55.34,-41.388],[46.334,-32.382],[45.78,-29.972],[45.78,-26.34],[33.135,-26.335],[16.718,-26.624],[16.728,-2.517]],
 [[9.253,-42.514],[16.813,-34.954],[16.726,-0.12]],
 [[-48.113,40.201],[-32.382,24.47],[-30.642,23.215],[-17.673,23.215],[-17.684,6.125],[1.306,6.125],[1.306,-2.517]]
]
const nq=north()
for(let [i,door]of northDoors.entries()){
 const other=i===4
 const low=1.447,high=-2.517,left=1.306,right=17.456
 const trip=other?[[right,high,1],[right,low,1],[left,low,2],[left,5.89,2],[right,5.89,2],[right,high,2]]:
  [[right,low],[left,low,1],[left,high,1],[right,high,2]]
 const path=[...door,...trip,[21.529,high,2],[21.529,-10.716,2],[20.541,-10.833,2]]
 for(let hz of [30,60]){
  walk(path,hz,nq,northRoom)
  assert.equal(player.bench?.site,'Bazille')
  assert(player.sit())
  player.stepFrame(1/hz,0,0)
  assert.equal(player.seat?.base,heights[2])
  player.stand()
  assert.equal(nav.floor(p),heights[2])
  walk([...path].reverse(),hz,nq,northRoom)
  assert.equal(p.deck,null)
 }
}
assert(visible>frames*.76,'visibility '+visible+'/'+frames)
console.log('Nordstrom portals and Bazille',{frames,visible,maxStep})

let returns=0
const [nx,nz,na]=northRoom.arrival
for(let s of new Set([...world.benches.values()].flat())){
 if(s.site!=='Nordstrom'&&s.site!=='Bazille'||!s.layer)continue
 const x=s.x+(s.aisle?-s.v*s.side*.631:s.u*.781)
 const z=s.z+(s.aisle?s.u*s.side*.631:s.v*.781)
 player.go({x,z,a:0,b:0,deck:{layer:s.layer,y:s.base}})
 const path=player.planner.build(p,{x:nx,z:nz,a:na,b:0})
 assert(path,'missing exit from '+[s.site,x,z])
 for(let j=0;j<1800&&!path.finished;j++){
  const y=nav.floor(p)
  path.advance(nav,p,.134)
  assert(abs(y-nav.floor(p))<.078,'step too high '+[x,z])
  assert(path.stalled<.346,'blocked return from '+[s.site,x,z,p.x,p.z])
 }
 assert(!p.deck&&hypot(nx-p.x,nz-p.z)<.051,'exit via Orchard')
 returns++
}
assert(returns>=60&&orchardFlights.length===4)
console.log('Nordstrom assisted returns',returns)
