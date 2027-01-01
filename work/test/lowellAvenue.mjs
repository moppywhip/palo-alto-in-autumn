// Check both ends of the new survey in a populated game. The old
// street grid ended before the survey join at z 1608. Lowell itself
// ends at the west curb of Middlefield, unlike the through Tennyson.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {southernOutings} from '../src/outings.js'
import {follow} from './siteSurvey.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const game=new World(data),g=game.nav
const sight=southernOutings.find(t=>t.id==='walk:lowell658')
assert(sight&&data.localSites.includes(49079))
assert.equal(data.b.filter(r=>r[0]===49079||r[0]===49080).length,1)
const [apron]=g.aprons.filter(p=>p[7]===49079)
assert(apron&&Math.abs(apron[0]-810.456)<.013&&Math.abs(apron[1]-1690.474)<.013)
assert.equal(apron[4],1.82)
const verge=data.t.filter(([x,z])=>x>779&&x<815&&z>1689&&z<1693.1)
for(const u of [780.55,790.61,799.75,807.07,814.69]){
 const tree=verge.find(([x,z])=>Math.abs(x-u)<.027&&z<1691.54)
 assert(tree&&tree.at(-1)==='Platanus acerifolia','London plane at '+u)
 assert.equal(g.skin(...tree.slice(0,2)),0,'Trunk on the through walk at '+u)
}

let samples=0
function travel(points,kind,side=0){
 const stride=kind===1?.167:.096
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[X,Z]=points[i],d=Math.hypot(X-x,Z-z),n=Math.ceil(d/stride)
  const p={x:x+side*(Z-z)/d,z:z-side*(X-x)/d}
  const start={...p},dx=(X-x)/n,dz=(Z-z)/n
  for(let j=0;j<=n;j++){
   if(j)g.shift(p,dx,dz)
   const a=start.x+j*dx,b=start.z+j*dz
   assert(Math.hypot(p.x-a,p.z-b)<.001,'Deflected at '+[a,b])
   assert.equal(g.skin(a,b),kind,'Lost pavement at '+[a,b])
   if(kind===1)assert.equal(g.height(a,b),0,'Step across road at '+[a,b])
   samples++
  }
 }
}
// Walk both sides across the varying street widths. Middlefield narrows
// into the T junction. Test the taper as well as both straight sections.
const paths=[
 [[504.53,1583],[504.55,1658]],[[519.62,1583],[519.66,1658]],
 [[675.45,1583],[675.229,1658]],[[690.451,1583],[690.4,1658]],
 [[843.55,1583],[843.51,1608],[845.79,1617.5],[845.78,1658]],
 [[864.71,1583],[864.75,1608],[862.47,1617.5],[862.467,1658]],
 [[425,1537.106],[486.81,1537.128]],[[425,1552.384],[486.81,1552.286]],
 [[532,1677.38],[661,1677.34]],[[532,1692.465],[661,1692.464]],
 [[704,1677.387],[834,1677.583]],[[704,1692.42],[834,1692.54]]
]
for(const line of paths)for(const offset of [-.203,0,.203])travel(line,2,offset)
for(const side of [-1.472,0,1.472]){
 for(const x of [512,683,854])travel([[x,1572],[x,1858]],1,side)
 travel([[361,1684.816],[854,1684.816]],1,side)
 travel([[361,1825.144],[873,1825.144]],1,side)
}

// Walk across the city / private paving seams at millimetre spacing.
// A narrow exposed strip of soil here gave a single frame of foot drop.
for(const [x,X] of [[799.477,800.213],[804.32,805.907],[809.21,811.678]]){
 for(let a=x;a<X;a+=.031)for(let i=0;i<72;i++){
  const z=1693.131+i*.001
  assert(g.height(a,z)>=.139,'Unpaved joint at '+[a,z])
 }
}
const entry=[[sight.x,sight.z],[805.132,1693.155],[805.655,1698.852],[805.655,1700.175]]
for(const points of [entry,entry.slice().reverse(),[[810.466,1692.426],[810.466,1698.778]]]){
 const steps=follow(g,points,.333,.159)
 if(points.length===4)assert.deepEqual([...new Set(steps)].sort(),[.139,.151,.158,.286,.417])
 samples+=steps.length
}
console.log('Lowell Avenue to Middlefield',{samples})
