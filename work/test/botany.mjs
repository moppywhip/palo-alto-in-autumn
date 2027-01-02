import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {forms,plant} from '../src/botany.js'
import {sprout} from '../src/forest.js'
const {t,oldPaloAlto,seneca}=JSON.parse(readFileSync('geo/world.json'))
const represented=new Set()
let fixed=0,shaped=0
for(let tree of t){
 let spec=plant(tree,.11)
 assert(spec.length===18&&spec.every(Number.isFinite))
 const [x,z,k,v,a,h,r,c,d,sw,u,w,stem,y,A,B,C,D]=spec
 represented.add(k)
 assert(k>=0&&k<forms.length&&v>=0&&v<(k===0?6:k===4?5:k===7?4:3))
 assert(h>0&&d>0&&r>0&&c>0&&stem>0)
 if(sw===2)fixed++
 if(!tree[8])continue
 shaped++
 assert(Math.hypot(u,w)<4.16)
 for(let i=0;i<48;i++){
  let f=i*Math.PI/24
  const radius=1+A*Math.cos(2*f)+B*Math.sin(2*f)+C*Math.cos(3*f)+D*Math.sin(3*f)
  assert(radius>.17&&radius<1.84)
 }
}
assert(fixed>=80&&shaped>14000&&represented.size===forms.length)
let models=0
for(let k of represented)for(let v=0;v<(k===0?6:k===4?5:k===7?4:3);v++)for(let l=0;l<3;l++){
 const b=sprout(k,v,l)
 assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
 assert(b.ii>250&&b.ii%3===0)
 assert(b.i.subarray(0,b.ii).every(i=>i>=0&&i<b.vi))
 if(k===7&&v===3){
  let radius=0,top=0
  for(let i=0;i<b.vi;i++){
   radius=Math.max(radius,Math.hypot(b.v[i*5],b.v[i*5+2]))
   top=Math.max(top,b.v[i*5+1])
  }
  assert(radius>6.45&&radius<6.9&&Math.abs(top-14.31)<.04,'queen palm extent '+[l,radius,top])
  assert(b.ii/3<57000)
 }
 models++
}
console.log('Verified',models,'models across',forms.length,'habits;',shaped,'fitted crowns and',fixed,'avenue plantings.')

// Public labels should survive the compact map bake. The windmill palms
// are closer than the old spacing gate on the north side of Melville.
assert(t.filter(r=>r[9]).length>=5600)
const palmCount=[0,0,0],southernPalms=[0,0,0,0]
for(const p of t.filter(t=>t[2]===7)){
 let v=plant(p,.11)[3],s=p[9]||''
 assert.equal(v,s.startsWith('Trachycarpus')?1:s.startsWith('Phoenix')?2:s.startsWith('Syagrus')?3:0)
 if(oldPaloAlto&&p[1]>1520)southernPalms[v]++
 else palmCount[v]++
}
// The two rows of Canary Island date palms at the campus gates have
// their own stem locations. Preserve the original six around downtown.
const avenue=t.filter(a=>a[2]===7&&a[0]< -470&&a[1]<=1520&&a[9]==='Phoenix canariensis')
assert.equal(avenue.length,41)
const eastern=t.filter(a=>a[2]===7&&a[0]>1102&&a[1]<474)
assert.equal(eastern.length,seneca?4:0)
for(const palm of eastern)assert.equal(palm[9],'Washingtonia filifera')
assert.deepEqual(palmCount,[6+eastern.length,12,6+avenue.length])
if(oldPaloAlto){
 // Three additional palm crowns on Ash and Birch are measured on
 // private lots and lack a city street-tree species label.
 const privatePalms=t.filter(p=>p[2]===7&&p[1]>1520&&!p[9])
 // Keep the original palms separate from the individual palms added
 // at measured doorways. The last group also has a per-trunk survey test.
 const mapped=t.filter(p=>p[2]===7&&p[1]>1520&&p[9])
 const expected=[[-6.22,1869.52,'Washingtonia robusta'],[-620.35,2331.14,'Washingtonia filifera'],
  [-699.083,2320.246,'Trachycarpus fortunei'],[-684.134,2318.999,'Trachycarpus fortunei'],
  [-649.248,2812.743,'Phoenix canariensis'],
  [-1025.285,2486.470,'Syagrus'],[-1031.986,2482.347,'Syagrus']]
 for(const [x,z,name]of expected){
  assert.equal(mapped.filter(p=>p[9]===name&&Math.hypot(p[0]-x,p[1]-z)<.21).length,1,name)
 }
 assert.deepEqual(southernPalms,[privatePalms.length+mapped.filter(p=>p[9].startsWith('Washingtonia')).length,
  mapped.filter(p=>p[9].startsWith('Trachycarpus')).length,mapped.filter(p=>p[9].startsWith('Phoenix')).length,
  mapped.filter(p=>p[9].startsWith('Syagrus')).length])
 for(const [x,z] of [[-559.705,2658.682],[-428.748,2711.754],[-578.092,2675.761]])
  assert(privatePalms.some(p=>Math.hypot(p[0]-x,p[1]-z)<.21))
}
assert.equal(t.filter(a=>a[2]===7&&a[1]< -456).length,9)
assert.equal(t.filter(t=>t[9]==='Trachycarpus fortunei'&&Math.abs(t[1]-1117.9)<.12).length,4)
