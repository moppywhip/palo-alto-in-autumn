import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {localSites} from '../src/localSites.js'
import {oliveCourt} from '../src/calYaleOliveCourt.js'
import {yaleSheds} from '../src/calYaleSheds.js'
import {yaleVictorian} from '../src/calYaleVictorian.js'
import {yaleDormer} from '../src/calYaleDormer.js'
import {yaleGrey} from '../src/calYaleGrey.js'
import {oliveFlats} from '../src/calYaleOlive.js'
import {yaleCorner} from '../src/calYaleCottage.js'
import {yaleFlats} from '../src/calYaleFlats.js'
import {onRamp} from '../src/crosswalk.js'
import {checkSiteFaces} from './planeFaces.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const w=new World(data),g=w.nav,f=ash(null)
const ids=[...yaleFlats,...yaleCorner,oliveFlats,yaleGrey,oliveCourt,yaleDormer,yaleVictorian,...yaleSheds]
const where=({x,z})=>atAsh(x,z).map(n=>+n.toFixed(3))
let steps=0,highest=0
function follow(path,increment,limit){
 const {x,z}=f.sub(...path[0]),p={x,z}
 g.stream.spawn(p,false)
 for(let i=1;i<path.length;i++){
  const orig=f.sub(...path[i-1]),end=f.sub(...path[i])
  const n=Math.ceil(Math.hypot(end.x-orig.x,end.z-orig.z)/increment)
  const dx=(end.x-orig.x)/n,dz=(end.z-orig.z)/n
  for(let j=1;j<=n;j++){
   const y=g.floor(p)
   g.move(p,dx,dz)
   const delta=Math.abs(g.floor(p)-y)
   assert(Math.hypot(p.x-orig.x-j*dx,p.z-orig.z-j*dz)<.012,
    'Blocked going to '+path[i]+' at '+where(p))
   assert(delta<=limit,'Rise of '+delta+' at '+where(p))
   highest=Math.max(highest,delta)
   steps++
  }
 }
}
function both(path,limit=.034,speed=3.64){
 for(let rate of [60,120]){
  follow(path,speed/rate,limit)
  follow(path.slice().reverse(),speed/rate,limit)
 }
}
function blocked(u,v){
 const p=f.sub(u,v)
 assert(g.inside(p.x,p.z)||g.occupied(p.x,p.z,.21),'Missing collision at '+[u,v])
}
for(let off of [-.209,0,.209]){
 both([[-324.586+off,-211.376],[-324.429+off,-247.203]])
 both([[-310.247+off,-211.163],[-310.091+off,-245.245]])
 both([[-325.641,-229.143+off],[-328.475,-229.143+off]])
}
blocked(-328.996,-229.155)
blocked(-327.948,-237.961)
blocked(-331.777,-217.93)
for(let u of [-330.644,-333.389,-335.911])blocked(u,-222.344)
both([[-324.716,-243.71],[-341.223,-243.71]],.039)
both([[-328.284,-208.957],[-342.502,-209.169],[-342.502,-219.983]],.039)
both([[-339.36,-241.469],[-339.18,-229.056],[-338.366,-227.699],[-338.371,-224.86],[-339.31,-218.566]],.034)
for(let off of [-.222,0,.222]){
 both([[-325.032+off,-188.84],[-325.02+off,-155.93],[-325.202+off,-136.909]])
 both([[-331.78,-192.204+off],[-347.46,-192.323+off]])
}
both([[-336.28,-191.86],[-336.28,-185.397]],.119)
both([[-324.32,-158.595],[-330.21,-158.595]],.032)
both([[-324.18,-150.517],[-345.237,-150.705]],.031)
for(let pos of [[-330.734,-159.81],[-330.803,-157.056],[-326.65,-177.3],[-334.529,-152.694],[-338.48,-149.06],
 [-326.639,-166.746],[-333.263,-190.798],[-332.643,-184.528]])blocked(...pos)
both([[-325.12,-141.742],[-331.802,-141.742]],.141)
both([[-325.28,-133.501],[-348.912,-133.521]],.037)
for(let offset of [-.081,0,.081]){
 both([[-331.611,-135.121+offset],[-337.809,-135.121+offset]],.165)
}
for(let point of [[-332.121,-141.742],[-334.859,-134.503],[-338.591,-135.132]])blocked(...point)
both([[-325.278,-129.046],[-329.312,-129.046]],.153)
both([[-325.236,-138.874],[-325.537,-117.787]],.042)
for(let point of [[-329.7,-129.046],[-328.05,-132.21],[-328.03,-124.969]])blocked(...point)
both([[-345.51,-133.614],[-350.65,-133.566],[-351.019,-137.361],[-354.07,-137.361],[-354.07,-145.487]],.052)
for(let point of [[-362.31,-144.16],[-356.75,-144.23],[-358.19,-141.493]])blocked(...point)
for(let offset of [-.142,0,.142]){
 both([[-325.511+offset,-122.61],[-325.614+offset,-100.47]],.048)
 both([[-325.035,-107.201+offset],[-329.972,-107.317+offset],[-329.972,-111.408]],.152)
}
for(let point of [[-332.583,-107.455],[-328.043,-105.8],[-335.117,-119.055],
 [-347.946,-118.446],[-329.947,-112.037]])blocked(...point)
for(let offset of [-.189,0,.189]){
 both([[-325.441+offset,-104.92],[-325.416+offset,-76.479]],.048)
 both([[-325.385,-102.613+offset],[-339.73,-102.615+offset],[-352.335,-102.814+offset]],.038)
 both([[-325.372,-81.821+offset],[-332.519,-81.821+offset]],.138)
}
for(let point of [[-344.714,-100.31],[-327.043,-84.11],[-333.187,-81.811],[-331.808,-84.684],
 [-329.219,-76.135],[-324.46,-83.397],[-344.663,-81.176]])blocked(...point)
for(let d of [-.119,0,.119]){
 both([[-352.185,-102.532+d],[-360.526,-102.83+d],[-360.519,-88.201]],.051)
 both([[-361.999+d,-100.006],[-362.117+d,-107.806]],.044)
 both([[-356.156+d,-109.056],[-356.196+d,-116.759]],.047)
}
for(let point of [[-353.807,-96.323],[-354.561,-117.931],[-361.324,-108.442],
 [-356.132,-91.184],[-364.459,-90.589],[-359.12,-92.753]])blocked(...point)
const ramps=g.aprons.filter(k=>ids.some(t=>t.id===k[7]))
assert.equal(ramps.length,7)
for(const r of ramps){
 const [x,z,u,v,W,h,flare,id]=r
 for(let s=-W+.011;s<W;s+=.112){
  for(let k of [.091,.417,.724,.999]){
   const X=x+u*s-v*k*h,Z=z+v*s+u*k*h
   assert(Math.abs(g.height(X,Z)-onRamp(r,X,Z))<.00001,'Grade at '+where({x:X,z:Z}))
  }
 }
 for(let q of [-.697,0,.697]){
  const s=q*(W-flare)
  const path=[-.64,h+.428].map(d=>atAsh(x+u*s-v*d,z+v*s+u*d))
  both(path,.051,8.4)
 }
}
const triangles=checkSiteFaces(ids,data,localSites)
console.log({steps,highest,ramps:ramps.length,triangles})
