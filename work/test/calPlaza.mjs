import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {M} from '../src/palette.js'
import {ash} from '../src/calAshPlan.js'
import {parkY} from '../src/calUnderPlan.js'
import {plazaEntries} from '../src/calUnderCuts.js'
import {stationPlaza,plazaCenter} from '../src/calPlaza.js'
import {seatApproach} from '../src/benches.js'
import {Walker} from '../src/walker.js'
import {World} from '../src/world.js'
import {checkSiteFaces} from './planeFaces.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
data.oldPaloAlto=true
const world=new World(data),g=world.nav,player=new Walker(world)
const q=ash(null).sub(...plazaCenter)
assert(g.occupied(q.x,q.z,.26))
const site='California Avenue Plaza'
const seats=g.seatRows.filter(s=>s.site===site)
assert.equal(seats.length,18)
for(const s of seats){
 const [u,v,d]=seatApproach(s),x=s.x+u*d,z=s.z+v*d
 assert(!g.occupied(x,z,.278))
 player.go({x,z,a:s.center,b:0})
 assert.equal(player.bench,s,'blocked chair '+[x,z])
 assert(player.sit()&&player.seat.site===site)
 assert(Math.abs(s.base-parkY)<.001)
 player.stand()
 assert(Math.hypot(player.p.x-x,player.p.z-z)<.005)
}
// Cross the full width of each flush approach. The foot of the ramp is
// a short way out in the street to cover the ends of curved curb ribbons.
let samples=0,maxRise=0
assert.equal(plazaEntries.length,3)
const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
for(const strip of plazaEntries){
 const lows=strip.filter(k=>k.low)
 for(let k=1;k<lows.length;k++)for(let i=0;i<=18;i++){
  const mix=key=>lerp(lows[k-1][key],lows[k][key],(i+.5)/19)
  const lip=mix('lip'),top=mix('top'),start=lerp(mix('toe'),top,-.36)
  let last
  const grade=(p,expected)=>{
   const y=g.height(...p)
   if(expected!==undefined)assert(Math.abs(y-expected)<.002,'slope at '+[...p,y,expected])
   if(last!==undefined)maxRise=Math.max(maxRise,Math.abs(last-y))
   last=y
   samples++
  }
  // Ground polygons are rounded to a millimetre when compiled. Sample
  // across the actual join to detect even a submillimetre strip of grass.
  for(let j=-30;j<=30;j++)grade(lerp(mix('toe'),lip,j/5000))
  for(let j=0;j<50;j++)grade(lerp(start,lip,j/50))
  for(let j=0;j<=90;j++)grade(lerp(lip,top,j/90),.026+(parkY-.026)*j/90)
  grade(lerp(lip,top,1.13),parkY)
 }
}
assert(maxRise<.027,'curb jump '+maxRise)

// Audit the fully transformed vertices at each streaming distance. The
// warning studs only appear close up, so they share the basin's batch.
const jobs=[],empty=()=>{},studs=[]
stationPlaza({nav:{disc:empty,rect:empty},light:{add:empty}},(x,z,paint,arg)=>{
 if(Array.isArray(arg)&&arg[0]?.lip)studs.push([paint,arg])
 else jobs.push({id:jobs.length,draw:(b,r,l)=>paint(b,arg,l)})
})
jobs[0].extra=(w,insert)=>{for(const [draw,arg] of studs)insert(0,0,draw,arg)}
const triangles=checkSiteFaces(jobs,{b:[],localSites:jobs.map(j=>j.id)},jobs,(id,b,l)=>{
 for(let i=0;i<b.vi;i++){
  const [x,y,z]=b.v.subarray(5*i,5*i+3)
  assert(y>=-.05&&y<5&&Math.hypot(x-q.x,z-q.z)<47,'off site '+[id,x,y,z])
 }
 if(id)return
 const materials=new Set()
 for(let i=0;i<b.vi;i++)materials.add(b.n[4*i+3])
 assert(materials.has(M.MILLPOND)&&materials.has(M.PATINA))
 assert.equal(materials.has(M.SPILLWAY),l!==0)
})
console.log('Station plaza',{samples,maxRise,seats:seats.length,triangles})
