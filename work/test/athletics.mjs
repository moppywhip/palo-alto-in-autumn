import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Paths} from '../src/walk.js'
import {paly} from '../src/places.js'
import {campus,onCampus} from '../src/schoolFrame.js'
import {field,soccer,xz} from '../src/sport.js'
const d=JSON.parse(readFileSync('geo/world.json'))
const w=new World(d,null),g=w.nav,guide=new Paths(g)
let n=0,issues=[]
function floor(q,u,v,clear=true,surface){
 const [x,z]=xz(q,u,v)
 const isFree=!g.occupied(x,z,.286)&&!g.inside(x,z)
 if(isFree!==clear||(surface!==undefined&&g.skin(x,z)!==surface))
  issues.push([clear?'blocked':'open',onCampus(x,z).map(v=>v.toFixed(2)),x.toFixed(2),z.toFixed(2),g.skin(x,z),surface])
 ++n
 return g.floor({x,z})
}
let track=field(null),s=soccer(null),f=campus(null)
for(let i=0;i<8;i++){
 let r=36.481+1.22*(i+.5)
 for(let side of [-1,1]){
  for(let j=0;j<=480;j++){
   let a=Math.PI*(j/480-.5)
   floor(track,side*(42.191+Math.cos(a)*r),r*Math.sin(a),true,14)
   floor(track,42.191*(j/240-1),side*r,true,14)
  }
 }
}
for(let [x,z,a,m,wid] of [[1.784,47.743,Math.PI,12,69.443],[-1.429,-47.562,0,11,57.35]]){
 const q=track.sub(x,z,a)
 for(let i=0;i<6;i++)for(let side of [-1,1]){
  let u=wid*((i+.5)/6-.5)+side*.546
  let h=.105
  for(let v=.457;v>-.67*m+.387;v-=.063){
   let y=floor(q,u,v)
   assert(y>=h-.014&&y<h+.206,'step at '+[u,v,y,h])
   h=y
  }
  assert(h>m*.341)
 }
}
for(let t=0;t<=481;t++)for(let side of [-1,1]){
 floor(s,(t/481-.5)*101.51,side*28.712,true,13)
 floor(s,side*51.219,(t/481-.5)*57.423,true,13)
}
for(let t=0;t<=400;t++){
 let u=t/400
 floor(f,159.21,-136.794+126.431*u)
 floor(f,223.331,-63.329-21.692*u)
 floor(f,175.441,-84.63+31.195*u)
 floor(f,176.719+45.146*u,-54.774)
 floor(f,154.995+7.649*u,-88.256)
 let y=floor(f,160.615+32.623*u,-6.252)
 assert(y>=.116&&y<=.63)
 if(u>.22)assert(Math.abs(y-.619)<.016)
}
for(let [x,z] of [[171,-10.24],[168,-71],[200,-68],[194,-58],[185,-115],[216,-21]])floor(f,x,z,false)
if(issues.length)console.log('examples',...issues.filter((_,i)=>i%Math.ceil(issues.length/10)===0))
assert(!issues.length,issues.length+' errors')
let routes=[]
for(let [q,a,b] of [[track,0,0],[f,159.533,-87.632],[f,179.21,-6.212],[s,-3.7,6.113],[f,222,-68.21]]){
 let [x,z]=xz(q,a,b)
 let trip=guide.build(paly,{x,z})
 assert(trip&&trip.total>50&&trip.total<1263,'path to '+[x,z])
 routes.push(Math.round(trip.total))
 for(let j=0;j<trip.total;j+=.156){
  let [u,v]=trip.point(j)
  assert(!g.occupied(u,v,.253)&&!g.inside(u,v),'route blocked at '+[u,v])
 }
}
console.log(n,'samples at the track, both sets of stairs, field, pool and gym. Walks from Tower Drive (m):',routes)

