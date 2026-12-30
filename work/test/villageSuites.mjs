// Exercise the walkable shops from behind the glass as well as outside.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {Walker} from '../src/walker.js'
import {roomAt,rooms} from '../src/rooms.js'
import {villageWindows} from '../src/villageWindows.js'
import {units} from '../src/villageDirectory.js'
import {suites,showFloor,suiteFront,withinSuite} from '../src/villageSuitePlan.js'
import {townspeople} from '../src/villageGuests.js'
import {tour} from './sidewalkTour.mjs'

const w=new World(JSON.parse(readFileSync('geo/world.json')),null),g=w.nav
const walker=new Walker(w),labels=new Set(),doors=new Map()
setPrinter(id=>{labels.add(id);return [0,0,1,1]})
villageWindows({light:{add(){}}},(x,z,draw,v)=>doors.set(v.text,{v,draw}))
const clear=(x,z,r)=>!g.inside(x,z)&&!g.occupied(x,z,r)
const walks={
 'LuLu’s':[
  [[-.781,1.633],[-.781,-1.624],[-1.436,-1.682]],
  [[-.805,-1.617],[-.738,-.694],[3.105,-.741],[3.167,-1.353]],
  [[2.737,-1.287],[3.137,-1.222],[3.141,1.713]]
 ],
 'Kara’s Cupcakes':[
  [[2.109,1.68],[2.109,-1.791],[2.289,-3.711],[2.279,-5.719]],
  [[2.371,-5.706],[2.913,-5.801],[4.209,-5.821]],
  [[2.321,-3.328],[3.167,-3.321],[3.141,-.874],[1.821,-.581]]
 ],
 'Howie’s Artisan Pizza':[
  [[-.272,1.733],[-.272,-1.67],[-1.427,-1.987],[-1.447,-8.806],[-1.39,-11.31]],
  [[-1.387,-11.291],[2.414,-11.31],[2.443,-10.855]],
  [[-1.402,-9.261],[-.165,-9.347],[.068,-9.386]],
  [[-1.389,-9.175],[-2.569,-9.151],[-2.541,-11.415],[-1.057,-11.412]],
  [[.313,-2.094],[.341,-4.752],[.327,-7.598],[.301,-8.731]],
  [[-.479,-11.217],[.654,-11.222],[.651,-12.928]]
 ],
 MAMAHUHU:[
  [[-3.542,1.652],[-3.542,-1.604],[-3.153,-2.368],[-3.177,-5.528],[-2.131,-5.596]],
  [[-3.149,-2.177],[2.719,-2.167],[2.704,-4.761]]
 ],
 'Peet’s':[
  [[-5.176,1.62],[-5.176,-2.047],[-4.934,-4.481],[-2.362,-4.677]],
  [[-5.176,-3.723],[4.168,-3.828],[6.184,-3.512],[6.349,-1.802]],
  [[-2.47,-3.727],[-1.326,-2.567],[.348,-2.107],[.826,-1.687],[2.299,-1.687],[2.379,-3.263]]
 ],
 'FOR EYES':[
  [[-5.143,1.685],[-5.143,-4.877],[-2.321,-4.853]],
  [[-5.112,-1.934],[6.101,-2.002],[6.173,-9.891],[2.247,-9.925],[2.238,-4.547]]
 ],
 'ASIAN BOX':[
  [[1.674,1.413],[1.674,-1.87],[1.58,-3.636],[1.008,-4.631]],
  [[-1.681,1.418],[-1.681,-1.297],[-1.22,-3.357],[-1.717,-4.149]],
  [[1.685,1.712],[1.685,-3.948],[.34,-4.505],[-.618,-4.364],[-1.63,-3.773],[-1.68,-1.011],[-1.68,1.441]]
 ],
 jamba:[
  [[-1.266,1.587],[-1.266,-1.246],[-.596,-2.34]],
  [[-1.266,1.587],[-1.266,-2.913],[-1.771,-5.749],[-1.179,-8.961]]
 ],
 'The Stanford Shop':[
  [[-1.091,1.657],[-1.094,-4.501],[-1.047,-6.316],[-.967,-10.88],[1.233,-10.984],[2.583,-11.36]],
  [[-1.063,-2.141],[1.661,-1.976],[1.681,-5.211]],
  [[-1.173,-10.57],[-1.207,-13.094],[-.674,-13.627],[-.766,-14.441]]
 ],
 BOICHIK:[
  [[1.061,2.249],[1.061,-1.715],[.725,-3.231]],
  [[1.061,-1.162],[.614,-1.087],[-2.722,-.894]],
  [[1.061,-1.865],[.267,-2.365],[-1.075,-2.51],[-1.171,-3.225]]
 ],
 'MANRESA BREAD':[
  [[2.873,2.249],[2.873,-1.879],[2.143,-2.676],[1.736,-3.557]],
  [[2.873,-1.514],[1.774,-1.692],[.148,-1.73],[.023,-3.48]],
  [[1.819,-2.034],[.641,-3.157],[.421,-4.412]]
 ],
 WILDSEED:[
  [[168.528,78.128],[172.101,78.128],[173.123,78.082],[186.582,77.926],[188.952,77.827],[188.988,73.527]],
  [[188.988,73.527],[188.629,73.175],[188.597,71.913],[173.487,71.969],[173.503,67.758]],
  [[173.487,71.969],[172.296,73.286],[172.327,76.561],[172.402,78.053],[180.165,77.853]]
 ].map(line=>line.map(([x,z])=>[z-72.42,171.56-x])),
 'GOTT’S':[
  [[65.749,83.3],[65.749,78.24],[63.714,77.961],[63.71,73.759],[63.823,72.548]],
  [[65.749,78.695],[66.948,78.662],[67.222,75.073],[68.346,74.706],[75.585,74.483],[87.78,74.374],[87.78,78.847]],
  [[71.957,74.392],[71.957,78.446],[71.917,79.526],[84.218,79.563],[84.214,74.509]],
  [[67.687,74.47],[69.98,74.24],[72.472,74.285],[76.724,73.835],[84.812,73.505]]
 ].map(line=>line.map(([x,z])=>[x-76.275,z-81.465])),
 'PAPER SOURCE':[
  [[0,1.91],[0,-1.972],[-1.784,-2.912],[-1.828,-8.326],[-1.921,-15.928],[1.007,-15.914],[1.029,-18.907]],
  [[0,-2.179],[1.927,-2.124],[1.972,-6.56],[-4.91,-6.32],[-4.895,-10.321],[-3.58,-10.796]],
  [[1.921,-7.762],[1.747,-10.791],[4.787,-10.846],[4.806,-16.293]],
  [[-1.714,-15.958],[-3.912,-15.678],[-5.32,-15.704],[-5.496,-16.498],[-5.492,-19.234],[-4.424,-20.01]],
  [[-1.741,-10.864],[-.097,-10.835],[1.672,-10.982],[1.176,-15.458]]],
 'Sur La Table':[
  [[0,1.815],[0,-2.717],[0,-8.656],[-.072,-11.043],[-2.196,-11.062],[-2.196,-13.201],[-3.286,-14.113],[-3.287,-18.61],[1.496,-18.984]],
  [[-.032,-2.681],[-8.277,-2.683],[-8.196,-7.64],[-4.113,-8.022],[-4.139,-3.087]],
  [[0,-2.625],[7.919,-2.639],[7.674,-11.569],[7.657,-18.898],[4.473,-18.842],[4.462,-11.083]],
  [[-2.25,-13.665],[-7.777,-13.786],[-7.938,-18.883],[-3.28,-18.874]]],
 KOHLER:[
  [[-1.45,1.77],[-1.45,-3.007],[-1.916,-7.64],[-1.34,-8.645],[-.351,-9.263],[-.465,-12.692],[-3.615,-13.355],[-7.584,-13.365]],
  [[-1.45,-2.795],[-8.177,-2.795],[-8.666,-4.102],[-8.542,-7.783],[-5.623,-8.232],[-5.643,-4.25]],
  [[-1.573,-2.847],[8.289,-2.857],[8.339,-9.457],[6.652,-9.695],[3.392,-9.554],[3.441,-4.302]],
  [[-.476,-13.018],[8.812,-13.067],[8.811,-9.114]]],
 CHASE:[
  [[0,1.862],[0,-2.186],[-.776,-3.562],[-.859,-4.846],[-1.633,-5.234],[-1.214,-8.893],[-.321,-9.818]],
  [[0,-1.187],[1.836,-1.287],[2.105,-2.634],[1.238,-3.968],[.158,-5.182]],
  [[-1.147,-8.622],[-2.094,-6.264],[-2.271,-4.814],[-3.546,-4.775]],
  [[.022,-5.353],[-.433,-6.698],[-.559,-8.996],[.915,-9.088]]],
 LAGREE:[
  [[-.652,2.348],[-.652,-3.413],[.012,-4.279],[0,-13.014],[-2.629,-13.046]],
  [[-.611,-1.487],[-2.526,-1.9],[-2.635,-4.27],[2.997,-4.282]],
  [[.312,-13.005],[2.768,-13.03]]],
 COREPOWER:[
  [[0,1.66],[0,-1.846],[-.99,-2.285],[-1.014,-4.557],[-.599,-5.244],[-.489,-10.516],[.338,-11.278],[.366,-14.644],[.524,-25.896],[-5.377,-25.931]],
  [[.119,-13.286],[-4.974,-13.346],[-5.687,-16.424],[-5.387,-19.067],[-3.481,-19.014],[-3.369,-21.489],[-.97,-21.572],[-.99,-24.02]]],
 'BOOKS INC.':[
  [[.576,1.918],[.577,-6.334],[.272,-9.675],[.427,-15.048],[.456,-16.729],[.415,-19.84],[-.851,-20.703],[-1.225,-22.754],[-5.479,-22.854]],
  [[.46,-1.796],[2.235,-1.663],[4.986,-1.646],[5.023,-6.218],[3.71,-6.293],[3.349,-9.607],[3.24,-10.736],[3.29,-14.311]],
  [[.285,-2.206],[-2.481,-2.009],[-2.461,-5.886],[-5.037,-5.625],[-5.18,-9.701],[-3.291,-9.714],[-3.289,-14.453],[-1.634,-14.465],[-1.632,-9.693]],
  [[.702,-16.35],[3.696,-16.476],[3.753,-20.903],[3.753,-22.894],[1.519,-22.917]],
  [[.4,-16.478],[-1.46,-16.453],[-1.479,-18.845],[-5.382,-18.786],[-5.367,-20.632],[-1.536,-20.643]]],
 Rowan:[
  [[-1.137,1.84],[-1.176,-2.895],[-1.538,-3.425],[-1.526,-4.935],[-1.426,-5.678],[.417,-5.951],[.32,-9.426]],
  [[-1.137,-1.251],[1.553,-1.214],[1.545,-6.031],[1.224,-7.07]],
  [[-.138,-5.526],[-2.096,-5.567],[-2.132,-7.526]]],
 'BRIGGS & RILEY':[
  [[1.034,1.927],[1.034,-6.331],[.184,-7.319],[-.168,-10.631],[.108,-11.872],[.418,-12.271],[.421,-14.746],[-.621,-15.45]],
  [[.978,-2.276],[-1.109,-2.336],[-1.21,-6.324],[.144,-6.83]],
  [[-.85,-8.668],[-1.194,-9.225],[-1.263,-14.981],[1.078,-14.99],[1.132,-12.568]]],
 'The UPS Store':[
  [[-1.003,1.915],[-1.003,-3.93],[.677,-3.952]],
  [[-1.141,-1.423],[1.262,-1.413],[.876,-2.052],[.911,-3.261]]],
 CARDVAULT:[
  [[0,2.445],[0,-7.077],[0,-9.239],[-.346,-10.054],[-.426,-13.684],[2.255,-13.881],[2.274,-15.913]],
  [[0,-6.604],[1.439,-6.5],[3.382,-6.376],[3.489,-1.115]],
  [[-1.113,-2.651],[-3.317,-2.434],[-3.327,-7.436],[-.775,-7.639]],
  [[-.316,-9.486],[-.445,-13.671],[-2.637,-13.805],[-2.911,-9.549]],
  [[.134,-9.416],[2.715,-9.47],[2.774,-13.595]]],
 'Antoine’s':[[[1.24,1.882],[1.24,-2.211],[-.973,-2.268],[-.812,-2.639]],[[1.24,-1.612],[.106,-1.629],[-.194,-.736]]],
 'POKÉ HOUSE':[[[-1.452,1.924],[-1.452,-3.638],[1.981,-3.569]],[[1.912,-3.592],[.562,-2.375],[.655,-1.697]]],
 FRAMEBRIDGE:[[[1.056,1.776],[1.056,-2.014],[1.131,-7.82],[-1.118,-7.778],[-1.119,-10.637]],[[1.058,-1.737],[-1.416,-1.76],[-1.421,-7.938]]],
 GreenRow:[[[0,2.346],[0,-5.364],[.863,-6.528],[.896,-9.704],[.731,-12.306]],[[0,-5.354],[-2.438,-5.339],[-4.791,-5.312]],[[-1.87,-6.312],[-1.87,-9.33],[-4.828,-9.236]],[[1.051,-8.342],[4.799,-8.482],[4.966,-6.234],[4.996,-2.555]]]
}
let roomsChecked=0,exits=0,minimum=1,frames=0
for(const s of suites){
 const {v,draw}=doors.get(s.name),id=rooms.findIndex(r=>r.name===s.name)
 assert(units.includes(v)&&id>=0)
 assert(Math.abs(v.w-(s.hi-s.lo))<.001)
 assert(Math.abs(v.entry*v.w-s.offset)<.001)
 const f=suiteFront(null,s)
 assert(Math.hypot(v.q.x-f.x,v.q.z-f.z)<.001)
 const point=([u,t])=>{let [x,,z]=f.p(u,0,t);return [x,z]}
 for(const [x,z,,,role,,color,staff,lift=0]of townspeople[s.name]||[]){
  const [X,Z]=point([x,z])
  assert(w.life.crowd.patrons.some(a=>a.k===role&&a.x===X&&a.z===Z&&a.y===showFloor&&Math.abs((a.support?.raise||0)*a.s-lift)<.0001&&(!color||color===a.c)))
  assert(!clear(X,Z,.185),'Missing shopper collision')
  if(staff)continue
  for(const [name,u,v,width,depth] of s.pieces)
   assert(Math.hypot(Math.max(0,Math.abs(x-u)-width/2),Math.max(0,Math.abs(z-v)-depth/2))>.346,'Shopper inside '+s.name+' '+name)
 }
 const hinges=[]
 for(let l=0;l<=2;l++){
  const b=new Batch()
  draw(b,v,l)
  for(let i=0;i<b.vi;i++){
   const [x,y,z,u,h]=b.v.subarray(5*i,5*i+5)
   const m=b.n[i*4+3]
   assert(Number.isFinite(x+y+z+u+h))
   assert(m<87||m>91,'Gallery material in '+s.name)
   if(y<.418||y>2.338||l!==2)continue
   if(Math.abs(u)>2048&&h>2048){
    const X=Math.abs(u)-4096,Z=h-4096
    hinges.push([X,Z,x-X,z-Z,Math.sign(u)])
   }else if(withinSuite(s,x,z))assert(!clear(x,z,.148),'Unprotected fixture '+[s.name,x,y,z])
  }
 }
 assert(hinges.length>0)
 for(const door of [s,...(s.extraDoors||[])])
 for(let a=door.offset-door.opening;a<door.offset+door.opening;a+=.057)for(let t=-2.1;t<.751;t+=.042){
  const [x,z]=point([a,t])
  if(!clear(x,z,.287))continue
  for(const [X,Z,u,h,sign]of hinges){
   const m=Math.max(0,Math.min(1,(Math.hypot(x-X,z-Z)-2.775)/2.249))
   const q=sign*(1-m*m*(3-2*m))*1.559
   const distance=Math.hypot(x-X-u*Math.cos(q)-h*Math.sin(q),z-Z-h*Math.cos(q)+u*Math.sin(q))
   minimum=Math.min(minimum,distance)
  }
 }
 assert(minimum>.247,'Door clearance '+minimum)
 const paths=walks[s.name].map(line=>line.map(point))
 const check=tour(w,paths,{threshold:.496})
 frames+=check.frames
 const [X,Z,W,H]=rooms[id].grid
 let clearArea=0
 for(let i=0;i<W;i++)for(let j=0;j<H;j++){
  const x=X+i*.125,z=Z+j*.125
  if(!withinSuite(s,x,z)||!clear(x,z,.285))continue
  assert.equal(roomAt(x,z),id)
  assert.equal(g.floor({x,z}),showFloor)
  const route=walker.planner.fromStore([x,z],id)
  assert(route&&roomAt(...route.at(-1))<0,'No exit '+[x,z])
  const p={x,z}
  for(let [u,v] of route.slice(1)){
   g.move(p,u-p.x,v-p.z)
   assert(Math.hypot(p.x-u,p.z-v)<.028,'Route cuts through a fixture '+[x,z])
  }
  clearArea++
 }
 assert(clearArea>100)
 for(const [i,line] of paths.entries()){
  let [x,z]=line.at(-1)
  if(s.extraDoors&&i===2){
   assert.equal(roomAt(x,z),-1,'Second entrance should reach the patio')
   ;[x,z]=line.at(-2)
  }
  walker.go({x,z,a:f.a+Math.PI/2,b:0})
  assert.equal(walker.place,s.name)
  const goal=[8,0,9,10][i%4]
  assert.equal(walker.guide(goal),1)
  let n=0
  while(!walker.trail.finished&&n++<21500){
   walker.trail.advance(g,walker.p,.148)
   assert(walker.trail.stalled<1.1,'Blocked route from '+s.name)
  }
  assert(walker.trail.finished)
 }
 roomsChecked++
 exits+=clearArea
}
for(const design of ['109 • cup 0','109 • jersey 1','109 • sequoia','85 • poster 0','85 • frost','85 • squeeze','85 • wall 1',
 '49 • order board','49 • front','49 • papel 2',
 '50 • cakes','50 • beam','50 • glass','50 • buttercream',
 '60 • board 0','60 • marquee','60 • splash','60 • print 0',
 '75 • blade','75 • mountains','75 • dining print 1','75 • menu 2',
 '77 • stamp','77 • plank','77 • roast 3','77 • boards 1',
 '82 • beam','83 • beam','83 • frames 1 true','83 • frames 3 false',
 'ps-teal','ps-local-0','ps-local-5','ps-occasion-8','ps-wrap-3','ps-autumn',
 'sur-pasta','sur-coffee','sur-braise','sur-blade',
 'kohler-design','kohler-finish','kohler-bath',
 '21 • circle 1','21 • signatures 0','21 • signatures 1','21 • glass','21 • steps','21 • cart 2',
 'chase-banner','chase-contact','chase-foothills',
 'l-f-c-serif','megapro-side','lagree-schedule',
 'corepower-yoga-sign','cp-keyed','corepower-hours',
 'inc-village-planets','inc-children','inc-magazine-4','inc-reading-clock',
 'upholstery-0','woven-fret','poke-house-red','poke-menu-1','cookie-house-front','fresh-cookie-sheet','gallery-no30','frame-contact',
 'card-vault-monogram','held-game-shirt-2','peninsula-sport-3','sport-trading-card-5',
 'rowan-illustration-9','rowan-candy','the-ups-store-13','parcel-coded-label'])
 assert(labels.has(design),'Missing shop detail '+design)
console.log({roomsChecked,exits,frames,minimum})
