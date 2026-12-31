// Walk from both pairs of lobby doors to the front of the Stanford.
// The sloping floor, Q seats, camera and stage are checked against the
// meshes of the same two buildings as the native scene.
import assert from 'node:assert/strict'
import {d,g,w,walk,report,height} from './eastWalks.js'
import {Batch} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {Walker} from '../src/walker.js'
import {building} from '../src/block.js'
import {setPrinter} from '../src/atlas.js'
import {checkCell} from '../src/verify.js'
import {roomAt,rooms} from '../src/rooms.js'
import {house,entry,banks,rake,theatreHeight,houseZone} from '../src/uniTheatreWalkHousePlan.js'
import {theatreLobby,theatrePlace} from '../src/uniTheatreWalkPlan.js'

const {abs,cos,sin,hypot,min,max,PI}=Math
const id=64447,rec=d.b.find(r=>r[0]===id)
const printers=new Set(),counts=[],b=new Batch(132000)
setPrinter((k,w,h)=>{printers.add(k.split('/')[0]);return [0,0,1,1]})
for(let l=0;l<3;l++){
 b.vi=b.ii=0
 building(b,rec,l)
 counts.push(b.ii/3)
 checkCell({k:id,x:house.x,z:house.z-18,extra:0},b)
 assert(b.i.subarray(0,b.ii).every(v=>v<b.vi))
 assert.equal(b.ii%3,0)
 for(let i=0;i<b.vi;i++){
  const k=i*4
  assert(abs(hypot(b.n[k],b.n[k+1],b.n[k+2])-126)<4,'invalid surface normal')
 }
 for(let i=0;i<b.ii;i+=3){
  const [a,c,d]=b.i.subarray(i,i+3)
  assert(a!==c&&a!==d&&c!==d)
  const m=b.n[a*4+3]
  assert(m===b.n[c*4+3]&&m===b.n[d*4+3],'mixed material in triangle')
 }
}
assert(counts[0]<450&&counts[1]<4200&&counts[2]>58000&&counts[2]<108000)
for(let k of ['221 orchestra runner','221 proscenium palms','221 pierced organ screen','221 ceiling palms',
 '221 amber mica','221 carved palm','221 cove leaf','221 balcony palmettes','221 evening arches',
 '221 evening palms','WURLITZER','ORCHESTRA','EXIT'])assert(printers.has(k),k)
const lobby=new Batch(93215)
building(lobby,d.b.find(r=>r[0]===1003),2)
const local=(x,z)=>[house.x+x,house.z-z]
const center=[house.x,house.z-29.202]
const r=roomAt(...center)
assert.equal(rooms[r].name,theatreLobby.name)
assert.equal(theatrePlace(...center),houseZone.name)
assert.equal(theatrePlace(entry.x,entry.z+3.002),null)
const left=entry.x-entry.axis,right=entry.x+entry.axis
assert.equal(theatreHeight(entry.x+6.098,entry.z-1.143),null)
assert.equal(height(house.x,house.z-1.086),house.y+house.rise)
assert.equal(height(house.x,house.z-29.936),house.y)

// Intersect a finite segment with the two-sided triangles of a building.
// Ignore the movable door leaves, whose actual angles are sampled in
// uniTheatreWalkMesh. Parameters increase from the eye to the target.
function first(mesh,[x,y,z],[X,Y,Z]){
 let t=1,k=-1
 const v=mesh.v,m=mesh.i,U=X-x,V=Y-y,W=Z-z
 const L=min(x,X),R=max(x,X),B=min(y,Y),T=max(y,Y),F=min(z,Z),K=max(z,Z)
 for(let j=0;j<mesh.ii;j+=3){
  const a=5*m[j],b=m[j+1]*5,c=m[j+2]*5
  if(abs(v[a+3])>2048||max(v[a],v[b],v[c])<L||min(v[a],v[b],v[c])>R||
   max(v[a+2],v[b+2],v[c+2])<F||min(v[a+2],v[b+2],v[c+2])>K||
   max(v[a+1],v[b+1],v[c+1])<B||min(v[a+1],v[b+1],v[c+1])>T)continue
  const u=v[b]-v[a],n=v[b+1]-v[a+1],w=v[b+2]-v[a+2]
  const A=v[c]-v[a],C=v[c+1]-v[a+1],D=v[c+2]-v[a+2]
  const r=V*D-W*C,s=W*A-U*D,o=U*C-V*A,det=u*r+n*s+w*o
  if(abs(det)<1e-8)continue
  const i=x-v[a],p=y-v[a+1],q=z-v[a+2]
  const l=(i*r+p*s+q*o)/det
  if(l<0||l>1)continue
  const e=p*w-q*n,f=q*u-i*w,h=i*n-p*u
  const u2=(U*e+V*f+W*h)/det
  if(u2<0||u2+l>1)continue
  const d=(A*e+C*f+D*h)/det
  if(d>0&&d<t){t=d;k=m[j]}
 }
 return k<0?null:{x:x+t*U,y:y+t*V,z:z+t*W,m:mesh.n[4*k+3],t}
}

let passes=0
for(let s of [-1,1]){
 const a=s*house.axis,x=s<0?left:right
 const path=[[x,entry.z+1.709],[x,entry.z-.689],[x,house.z+.366],[x,house.z-1.273],
  local(a,1.273),local(a,3.952),local(a,14.906),local(a,29.214),center]
 const outside=[local(a,4.219),local(s*10.906,4.219),local(s*10.906,26.436),
  local(s*10.201,27.83),local(s*9.547,28.932),local(s*9.266,29.232),local(a,29.232)]
 for(let route of [path,outside]){
  walk(route,.019)
  for(let j=1;j<route.length;j++){
   const [x,z]=route[j-1],[X,Z]=route[j]
   const length=hypot(X-x,Z-z)
   for(let a of [-.143,.143])for(let y of [.259,1.831]){
    const A=[x+a*(Z-z)/length,height(x,z)+y,z-a*(X-x)/length]
    const B=[X+a*(Z-z)/length,height(X,Z)+y,Z-a*(X-x)/length]
    const hit=first(b,A,B)||first(lobby,A,B)
    assert.equal(hit,null,'static obstruction on '+[...A,...B]+' at '+JSON.stringify(hit))
    passes++
   }
  }
 }
}
report()

const v=new Walker(w),all=new Set([...w.benches.values()].flat())
const available=g.seatRows.filter(s=>s.site==='Stanford Theatre')
const seats=banks.flatMap(b=>b.seats)
assert.equal(seats.length,1175)
assert.equal(seats.filter(p=>p.side).length,156)
assert.equal(available.length,156)
let sightlines=0
for(let s of available){
 assert(all.has(s),'closed aisle at '+[s.x,s.z])
 const x=s.x-s.v*s.side*.631,z=s.z+s.u*s.side*.631
 v.go({x,z,a:s.center+PI,b:-.081})
 assert.equal(v.place,houseZone.name)
 assert.equal(v.bench,s)
 assert.equal(roomAt(x,z),r)
 assert(abs(height(s.x,s.z)-s.base)<.001)
 assert(!v.auditorium)
 assert(v.sit())
 v.stepFrame(1/60,0,0)
 const h=v.seat
 assert.equal(h.site,s.site)
 assert(abs(h.y-s.base-1.236)<.001)
 assert(abs(cos(h.a)-s.u)+abs(sin(h.a)-s.v)<.001)
 assert.equal(rake(house.z-z)+house.y,height(x,z))
 const X=s.x+.091*s.u-.467*s.v*s.side,Z=s.z+.091*s.v+.467*s.u*s.side
 assert(!g.occupied(X,Z,.142))
 {
  const target=[house.x,house.y+4.354,house.z-house.face-.12]
  const firstSurface=first(b,[h.x,h.y,h.z],target)
  assert(firstSurface&&firstSurface.m===M.FABRIC&&firstSurface.z<house.z-house.face+.63,
   'seat view '+[h.x,h.y,h.z]+' obstructed by '+JSON.stringify(firstSurface))
  sightlines++
 }
 v.stepFrame(.015,0,1)
 assert(!v.seat&&hypot(v.p.x-x,v.p.z-z)<.025)
}
console.log({counts,passes,seats:seats.length,open:available.length,sightlines})
