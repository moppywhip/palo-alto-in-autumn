// Grant between the two Eichler courtyards, Jerusalem Baptist and Birch.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {bounds,inside} from '../src/mesh.js'
import {localSites} from '../src/localSites.js'
import {cal,local} from '../src/calBirchPlan.js'
import {surface,roofClearance} from './surface.js'
import {span} from '../src/willowApproachCraft.js'
import {sanctuary} from '../src/calGrantSouthPlan.js'
import {plazaFrame} from '../src/calGrantSouthPlazaOffice.js'
import {nearBench,seatApproach} from '../src/benches.js'
import {checkSiteFaces} from './planeFaces.js'
const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=cal(null)
const ids=[43210,43211,43222,43231,43235,65720],sites=ids.map(id=>localSites[id])
let steps=0
const where=({x,z})=>local(x,z).map(t=>+t.toFixed(3))
function travel(points,start){
 const q=f.sub(...points[0]),p=start||{x:q.x,z:q.z}
 if(!start)g.stream.spawn(p,false)
 for(let [u,v]of points.slice(1)){
  const {x,z}=p,end=f.sub(u,v),n=Math.ceil(Math.hypot(end.x-x,end.z-z)/.061)
  const du=(end.x-x)/n,dv=(end.z-z)/n
  for(let j=1;j<=n;j++){
   const y=g.floor(p)
   g.move(p,du,dv)
   const h=g.floor(p)
   assert(Math.hypot(p.x-x-j*du,p.z-z-j*dv)<.021,'Blocked at '+where(p)+' toward '+[u,v])
   assert(Math.abs(y-h)<.178,'Step at '+[where(p),y,h])
   steps++
  }
 }
 return p
}
function both(points){
 for(let path of [points,points.slice().reverse()])assert(!travel(path).deck)
}
const routes=[
 // Either side of the stop on Grant, the turn to Ash, and the long
 // slightly oblique sidewalk between the two private parking approaches.
 [[-98.285,208.701],[-9.265,208.908],[-7.614,209.018],[-6.347,210.119],[-6.277,219.841]],
 [[-98.229,207.954],[-11.211,208.008],[-9.296,207.815],[-6.771,207.846],[-5.686,209.463],[-5.627,218.451]],
 [[-11.163,208.172],[-8.861,208.164],[-8.733,209.034],[-7.166,209.017]],
 [[-9.654,205.882],[-9.654,208.848],[-7.618,208.964],[-6.351,210.382]],
 [[-2.937,211.057],[-6.316,211.057],[-6.317,216.872]],
 [[-26.181,207.924],[-26.147,218.321]],
 [[-93.716,207.898],[-93.695,213.871]],
 [[-79.635,204.719],[-79.558,213.709]],
 [[-78.217,204.711],[-78.238,213.716]],
 [[-81.107,204.731],[-81.136,213.655]],
 [[-53.086,209.105],[-53.086,216.142]],
 // Church-side sidewalk and crosswalk ramps, including the bend behind
 // the all-way sign and the broad paved walk towards Birch.
 [[3.918,218.367],[4.529,212.511],[4.562,209.746],[6.512,209.106],[36.337,209.146],[73.317,209.321],[97.662,209.426]],
 [[4.715,220.021],[4.788,210.282],[5.489,209.876],[37.739,209.932],[72.146,209.945],[97.353,209.989]],
 [[8.358,205.597],[8.358,209.817],[4.656,209.812],[4.62,217.969]],
 [[1.623,211.033],[4.868,211.033],[4.868,221.552]],
 [[4.836,217.331],[5.961,216.114],[6.292,213.828],[15.093,213.393],[24.147,214.666]],
 // Bench-side and bicycle-side walks of the Sheridan Apartments.
 [[37.297,208.518],[37.466,211.987],[37.568,221.017],[37.678,224.041]],
 [[74.458,208.559],[74.556,215.412],[74.014,217.868],[74.087,220.162],[74.619,222.358],[74.682,226.212]],
 // Both gable doors, between the planters, and across the shadows
 // of each of the two open ground-floor bays facing the driveway.
 [[82.319,209.358],[81.732,212.942],[81.433,214.829]],
 [[89.133,209.348],[88.756,212.655],[88.761,214.811]],
 [[79.751,214.847],[90.824,214.825]],
 [[78.377,205.247],[78.485,218.71],[82.83,218.872]],
 [[77.953,205.247],[77.913,223.232],[82.891,223.423]],
 // Around both sides of the western curb stop and on to Birch.
 [[96.879,209.132],[101.389,209.293],[103.422,210.242],[105.375,213.635],[104.882,229.949]],
 [[97.062,208.201],[99.462,208.195],[100.318,208.031],[101.711,208.176],[104.356,209.363]],
 [[103.894,213.642],[103.639,218.149],[103.816,224.933],[103.316,229.481]],
 [[100.251,209.616],[100.628,214.15],[102.726,216.884],[103.928,218.662]],
 [[100.879,219.779],[102.89,219.668],[103.977,220.449],[105.207,220.383]],
 [[99.867,219.968],[99.862,223.568],[100.164,225.943],[100.389,227.457]],
 // Descend to the closed garage door on three different tracks.
 [[95.544,204.843],[95.557,229.131]],
 [[92.891,205.332],[92.89,229.167]],
 [[98.234,205.331],[98.236,229.164]],
 // Grant and Birch, including the narrow medians and both corners of
 // the control at the western (Sheridan) side of the street.
 [[104.414,190.592],[104.409,213.65]],
 [[124.363,190.666],[124.331,215.037]],
 [[100.568,194.263],[126.336,194.317]],
 [[101.497,209.038],[126.701,209.023]],
 [[104.723,185.281],[104.815,193.116],[103.451,193.927],[99.317,194.031]],
 [[123.606,185.114],[123.844,192.127],[125.496,194.217],[137.059,194.187]],
 [[125.381,209.265],[123.994,211.682],[123.276,221.761]]
]
for(let line of routes)both(line)
const seats=g.seatRows.filter(s=>s.site==='Sheridan Apartments'||s.site==='Birch Plaza at Grant')
assert.equal(seats.length,4)
for(const s of seats){
 const [u,v,d]=seatApproach(s),p={x:s.x+u*d,z:s.z+v*d}
 assert.equal(nearBench(world,p),s,'Missing seat approach at '+where(s))
 assert(Math.abs(g.floor(p)-s.base)<.007,'Ground at '+where(p))
 assert(!g.occupied(p.x,p.z,.248)&&!g.inside(p.x,p.z))
 travel([where(p),local(p.x+u*.412,p.z+v*.412)],p)
}
let edges=0,contacts=0
function checkGrade(a,b){
 const p={x:a.x,z:a.z},P={x:b.x,z:b.z}
 if(Math.abs(g.floor(p)-g.floor(P))<.178)return
 assert(g.inside(a.x,a.z)||g.inside(b.x,b.z)||g.occupied(a.x,a.z,.245)||g.occupied(b.x,b.z,.245),'Open drop at '+where(p))
 edges++
}
const drives=[
 [43210,-79.549,210.212,0,5.446,[[0,.152],[1.458,.102],[5.238,-.284],[5.937,-.326]]],
 [43211,-7.889,233.516,Math.PI/2,5.394,[[0,.152],[1.191,.052],[6.218,-.763],[7.046,-.824]]],
 [65720,95.564,211.124,0,6.654,[[0,.152],[2.846,-.126],[13.411,-2.216],[17.311,-2.851],[18.958,-3.012]]]
]
for(let [,u,v,a,w,p] of drives){
 const q=f.sub(u,v,a)
 for(let x=-w/2-.43;x<w/2+.53;x+=.084)for(let z=-.12;z<p.at(-1)[0]+.279;z+=.097){
  const here=q.sub(x,z)
  checkGrade(here,q.sub(x+.101,z))
  checkGrade(here,q.sub(x,z+.101))
 }
}
assert(edges>900)
// Earth and street meshes also have to be open beneath each ramp.
const ground=data.s.filter(row=>row[0]===0||row[0]===1||row[0]===2).map(([kind,outer,...holes])=>({
 kind,outer,holes,box:bounds(outer)
})).filter(({box:[x,z,X,Z]})=>x< -440&&X> -659&&Z>2703&&z< 2752)
const points=new Map()
for(let [id,u,v,a,w,p]of drives){
 const q=f.sub(u,v,a),checks=[]
 for(let i=1;i<p.length;i++){
  const [z,y]=p[i-1],[Z,Y]=p[i]
  for(let t of [.071,.302,.629,.812])for(let x of [-.371*w,.412,.373*w]){
   const pt=q.sub(x,z+(Z-z)*t),h=y+(Y-y)*t
   assert(Math.abs(g.height(pt.x,pt.z)-h)<.002,'Wrong ramp grade at '+where(pt))
   for(let {kind,outer,holes,box:[a,b,A,B]} of ground){
    if(pt.x<a||pt.x>A||pt.z<b||pt.z>B||!inside(pt.x,pt.z,outer))continue
    assert(holes.some(loop=>inside(pt.x,pt.z,loop)),'City surface '+kind+' across garage at '+where(pt))
   }
   checks.push([pt,h])
  }
 }
 points.set(id,checks)
}

// Look for a matching triangle at each contact so a missing slope or
// forgotten surface across the garage opening cannot pass the nav test.
function onDrive(b,pt,h){
 let found=false
 for(let i=0;i<b.ii;i+=3){
  const a=b.i[i]*5,c=b.i[i+1]*5,e=b.i[i+2]*5,v=b.v
  const x=v[a]-pt.x,z=v[a+2]-pt.z,X=v[c]-pt.x,Z=v[c+2]-pt.z,U=v[e]-pt.x,V=v[e+2]-pt.z
  const A=X*V-Z*U,B=U*z-V*x,C=x*Z-z*X
  if(Math.min(A,B,C)<0&&Math.max(A,B,C)>0)continue
  if(Math.abs(A+B+C)<1e-9)continue
  const y=(v[a+1]*A+v[c+1]*B+v[e+1]*C)/(A+B+C)
  if(Math.abs(h-y)<.006)found=true
  assert(y<h+.011||y>h+1.752,'Obstruction at '+where(pt)+' heights '+[y,h])
 }
 return found
}
function entrances(id,b,l){
 const near=(frame,x,y,z,far=.323)=>{
  const got=surface(b,frame,x,y,far)
  assert(Math.abs(got-z)<.008,'Obstructed entrance at '+[id,l,x,y,got,z])
 }
 if(id===43222){
  const edge=sanctuary.slice(12,16).map((m,j)=>.935*m+.065*(j%2?233.537:19.282))
  const q=span(f,...edge).sub(0,0,Math.PI)
  near(q,-4.727,1.674,.094)
  near(q,0,1.893,l?.195:.179)
 }
 if(id===43231){
  // A ray from Grant through the top railing must reach the recessed
  // glass or blind beyond the square projecting bay.
  const q=span(f,71.255,215.647,66.734,215.776)
  near(q,.379,6.813,-1.239)
 }
 if(id===43235){
  const q=f.sub(85.076,215.377,.01163)
  for(let x of [-3.654,3.654])near(q.sub(0,0,Math.PI),x,1.569,.146)
  for(let x of [-2.431,2.288])near(q.sub(-.662,5.871,Math.PI/2),x,1.317,.017)
 }
 if(id===65720){
  const p=plazaFrame(f).sub(10.096,31.515,-Math.PI/2)
  for(let x of [-.543,.543])near(p,x,1.552,-3.392)
  near(p,1.92,3.574,.065)
 }
}
function inspect(id,b,l){
 entrances(id,b,l)
 // The blue tiles at 455 Grant edge an in-ground pool in the shared court.
 if(id!==43210)assert.equal(roofClearance(b,f),null,'Unexpected low roof at '+id)

 for(let [pt,y]of points.get(id)||[]){
  assert(onDrive(b,pt,y),'Missing paving at '+[id,l,...where(pt)])
  contacts++
 }
}
const triangles=checkSiteFaces(sites,data,localSites,inspect)
console.log({sites:ids.length,routes:routes.length,steps,edges,contacts,seats:seats.length,triangles})
