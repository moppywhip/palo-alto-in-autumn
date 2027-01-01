// Reconstruct both directions from the same native actor stream at
// nine vantage points, through El Camino, under the rails and past Bryant.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {setPrinter} from '../src/atlas.js'
import {oregonTraffic,oregonDividers,oregonEdges} from '../src/caltrainThrough.js'
import {atAsh} from '../src/calAshPlan.js'
import {millBars} from '../src/pageMillPlan.js'
import {surfaces} from '../src/southHorizonPlan.js'
import {bounds,inside} from '../src/mesh.js'
import {oregonProfile,bryantBars} from '../src/caltrainOregonPlan.js'
import {signalPhase} from '../src/traffic.js'
import {specs} from '../src/motors.js'
import {box,overlaps} from './parkedCars.mjs'

const {min,max,cos,sin,abs,hypot}=Math
setPrinter(()=>[0,0,1,1])
const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav
const native=specs.map((_,id)=>{
 const raw=readFileSync('assets/cars/'+String(id).padStart(2,'0')+'.car')
 assert.equal(raw.toString('ascii',0,4),'PA01')
 return [raw.readFloatLE(8),raw.readFloatLE(16)]
})
let left,fleet=[],serial=0
function key(){return serial++%specs.length}
function tint(){return serial}
const camera={world,push(...p){
 assert(p.every(Number.isFinite))
 if(p[1]>=left&&p[1]<left+200)fleet.push(p)
}}
oregonTraffic(camera,0,0,9,key,tint)
oregonTraffic({world:{data:{}},push(){assert.fail('old city')}},164,2689,9,key,tint)
assert.equal(serial,0)
if(!data.oregon){
 console.log('Oregon requires the California Avenue extension')
 process.exit(0)
}
const {main}=oregonProfile
const paving=surfaces.filter(([k,p])=>k===1&&bounds(p)[0]< -352).map(([,p,...h])=>[...bounds(p),p,h])
function inspect(x,z,direction){
 if((x<-953||z>2929)&&x< -353&&!(x>=-953&&x<-753&&z<2941)){
  assert(paving.some(([a,b,A,B,p,h])=>x>=a&&x<=A&&z>=b&&z<=B&&inside(x,z,p)&&!h.some(q=>inside(x,z,q))),
   'off Page Mill at '+[x,z])
  return 0
 }
 if(x<main[0][0]||x>main.at(-1)[0]){
  assert.equal(g.skin(x,z),1,'car off road '+[x,z])
  return 0
 }
 let i=1
 while(x>main[i][0])i++
 const a=main[i-1],b=main[i],t=(x-a[0])/(b[0]-a[0])
 const mix=j=>a[j]+(b[j]-a[j])*t
 const k=direction>0?3:1
 assert(z>mix(k)&&z<mix(k+1),'leaves correct carriageway '+[x,z,direction,mix(k),mix(k+1)])
 return mix(5)
}
let count=0,slope=0,wheels=0,err=0,green=0,held=0,under=0,peak=0
for(const [x,z,X,Z] of oregonDividers())for(const t of [0,.5,1]){
 const u=x+(X-x)*t,v=z+(Z-z)*t
 assert(u<158||u>185,'lane marking reaches crossing')
 inspect(u,v,1)
}
for(const [x,z,X,Z] of oregonEdges())for(let i=0;i<=32;i++){
 const u=x+(X-x)*i/32,v=z+(Z-z)*i/32
 assert(u<158||u>185,'median stripe reaches crossing')
 if(u!==-422&&u!==-30)for(const k of [-.051,.051])inspect(u,v+k,1)
}
let last=[],atPage=0,onPage=0
for(let k=0;k<=72*20;k++){
 const time=k*.05
 fleet=[]
 for(let i=-4;i<5;i++){
  left=-538+i*200
  oregonTraffic(camera,left+100,i<0?2935:[2881,2760,2687,2680,2680][i],time,key,tint)
 }
 const boxes=[],seen=[]
 peak=max(peak,fleet.length)
 for(const p of fleet){
  const [id,x,y,z,a,color,scale,kind,pitch,brake,speed,odometer,steer,h,camber]=p
  assert(kind===2&&scale===1&&camber>1.5&&h>.72&&h<.89)
  const u=cos(a),v=sin(a),d=u>0?1:-1,[l,w,height]=specs[id]
  const body=box([x,z,a,id,color,0])
  for(const other of boxes)assert(!overlaps(body,other,.12),'traffic overlap '+[time,x,z,other.x,other.z])
  boxes.push(body)
  const old=last.find(q=>q[5]===color)
  if(old){
   assert(abs(hypot(old[1]-x,old[3]-z)-.025*(speed+old[10]))<.002,'velocity jump '+[x,z,time])
   assert(abs(odometer-old[11]-.025*(speed+old[10]))<.002,'wheel jump '+[x,z,time])
  }else if(k)assert(x< -1188||x>459,'popped into view '+[time,x,z])
  assert(!seen.includes(color))
  seen.push(color)
  for(const t of [-l/2,l/2])for(const f of [-w/2-.094,w/2+.094]){
   inspect(x+t*u-f*v,z+t*v+f*u,d)
  }
  for(const t of native[id])for(const f of [-h,h]){
   const q=x+t*u-f*v,r=z+t*v+f*u
   const diff=y+pitch*t+(camber-2)*f-inspect(q,r,d)
   err=max(err,abs(diff))
   assert(abs(diff)<.022,'wheel clearance '+[x,z,id,diff])
   wheels++
  }
  if(x> -201&&x< -188||x> -164&&x< -146||x> -324&&x< -302){
   assert(y+height< -1.46,'wrong level at bridge '+[x,y,z])
   under++
  }
  const [A,B]=bryantBars
  if(x+l*.5>A&&x-l*.5<B){
   assert(signalPhase(time,true)!==0,'red-light crossing at '+[time,x,z])
   if(signalPhase(time,true)===2)green++
   assert.equal(y,0)
  }
  if(x< -695&&x> -790){
   const [u]=atAsh(x,z)
   if(u+l*.5>millBars[0]&&u-l*.5<millBars[1]){
    assert(signalPhase(time,true)!==0,'red light at Page Mill '+[time,x,z])
    onPage++
   }
   if(speed===0){
    const gap=d*(millBars[d>0?0:1]-u)-l*.5
    assert(gap>.9&&gap<9.61&&brake===1,'Page Mill bar '+[x,z,gap,time])
    atPage++
   }
  }else if(speed===0){
   const gap=d*((d>0?A:B)-x)-l*.5
   assert(gap>.91&&gap<9.55&&brake===1,'stop bar '+[x,z,gap,brake,time])
   held++
  }
  slope=max(slope,abs(pitch))
  count++
 }
 last=fleet
}
assert(atPage>700&&onPage>600)
assert(held>700&&wheels>90000&&under>600&&green>200&&slope>.04)
console.log('Oregon traffic',{count,peak,wheels,err,slope,under,green,held,atPage,onPage})
