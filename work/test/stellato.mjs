import assert from 'node:assert/strict'
import {w,d,g,walk,report} from './eastWalks.js'
import {Walker} from '../src/walker.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {rooms,roomAt,roomStep} from '../src/rooms.js'
import {cafeGrid,stellatoGuests,inStellato,floor} from '../src/stellatoPlan.js'

const {abs,hypot,ceil}=Math
const plans=new Walker(w).planner
const [X,Z,W,H]=cafeGrid,room=rooms.findIndex(s=>s.name==='Caffè Stellato')
assert(room>0)
let count=0,paths=0
const guests=[]
stellatoGuests((f,x,z,a)=>{
 const p=f.sub(x,z,a)
 guests.push(p)
 const patron=w.life.crowd.patrons.find(v=>hypot(v.x-p.x,v.z-p.z)<.001&&abs(v.a-p.a)<.001)
 assert(patron&&roomAt(p.x,p.z)===room)
 assert.equal(patron.y,floor)
 assert(g.occupied(p.x,p.z,.09)||g.inside(p.x,p.z),'patron in clear aisle '+[p.x,p.z])
})
assert.equal(guests.length,4)
assert(plans.fromStore([18.88,-67.923],room))
for(let i=0;i<W;i++)for(let j=0;j<H;j++){
 let x=X+roomStep*i,z=Z+roomStep*j
 if(!inStellato(x,z)||g.inside(x,z)||g.occupied(x,z,.317))continue
 count++
 assert.equal(roomAt(x,z),room)
 assert.equal(g.floor({x,z}),floor)
 assert(plans.exits[room][i+j*W],'trapped '+[x,z])
 if((i*7+j)%5!==1)continue
 let path=plans.fromStore([x,z],room)
 assert(path&&roomAt(...path.at(-1))===-1,'no public exit '+[x,z])
 let v={x,z}
 for(let [u,t]of path.slice(1)){
  const n=ceil(hypot(u-v.x,t-v.z)/.073),dx=(u-v.x)/n,dz=(t-v.z)/n
  for(let k=0;k<n;k++){
   const y=g.floor(v)
   g.move(v,dx,dz)
   assert(abs(y-g.floor(v))<.038)
  }
  assert(hypot(v.x-u,v.z-t)<.012,'blocked exit '+[x,z,u,t])
 }
 paths++
}
assert(count>521&&paths>104)
walk([[8.261,-72.107],[8.261,-68.72],[11.714,-68.72],[12.566,-67.927],[19.096,-67.927]])
walk([[8.181,-69.631],[9.318,-69.631],[9.854,-68.72],[11.989,-68.72]])
walk([[8.215,-72.385],[8.215,-57.516]])
const b=new Batch(),names=new Set(),tr=[]
setPrinter(k=>{names.add(k.split('/')[0]);return [0,0,1,1]})
for(let l=0;l<3;l++){
 b.vi=b.ii=0
 building(b,d.b.find(r=>r[0]===1006),l)
 tr.push(b.ii/3)
 let clear=0
 for(let j=0;j<b.vi;j++){
  const [x,y,z,s,t]=b.v.subarray(j*5,j*5+5),m=b.n[j*4+3]
  assert(Number.isFinite(x+y+z+s+t))
  assert(m<50||m>57,'canned shop image')
  if(m===78)clear++
 }
 assert(clear>=40)
 // Cut through the customer passage and the former restaurant's door.
 // An unrelated tiled water table once crossed both leaves of 441.
 for(let [z,start,end]of [[-69.155,8.863,10.213],[-67.962,10.294,19.223],[-61.214,8.966,9.321]]){
  const v=b.v,id=b.i
  for(let j=0;j<b.ii;j+=3){
   const line=[]
   for(let k=0;k<3;k++){
    const a=id[j+k]*5,c=id[j+(k+1)%3]*5
    if((v[a+2]>z)===(v[c+2]>z))continue
    const t=(z-v[a+2])/(v[c+2]-v[a+2])
    line.push([v[a]+t*(v[c]-v[a]),v[a+1]+t*(v[c+1]-v[a+1])])
   }
   if(line.length<2)continue
   let [[x,y],[X,Y]]=line,n=ceil(hypot(x-X,y-Y)/.067)||1
   for(let k=0;k<=n;k++){
    let u=x+(X-x)*k/n,h=y+(Y-y)*k/n
    if(u>start&&u<end)assert(h<=.213||h>=2.081,'solid across doorway '+[u,h,z,l])
   }
  }
 }
}
for(let label of ['BARKER','439','441','435','Caffè Stellato','OPEN','Pistachio','AFFOGATO'])assert(names.has(label),label)
assert(!names.has('FOR LEASE')&&!names.has('BAKER'))
console.log('435–441 Emerson passed',{count,paths,tr})
report()
