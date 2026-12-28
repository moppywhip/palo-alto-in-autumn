// Checks from Waverley through the open ironwork to the entry, the
// two parking rows and the narrow lane alongside the glass facade.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {Batch,Frame,inside} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {specs} from '../src/motors.js'
import {carsForest411} from '../src/eastForestGardens.js'
import {courtGuestCars} from '../src/eastWaverleyGarden.js'
import {forest400Cars,soffit,parkingGrade} from '../src/eastForest400Drive.js'
import {cars635} from '../src/eastWaverley635.js'

const d=JSON.parse(readFileSync('geo/world.json'))
const {abs,hypot,atan2,round,ceil}=Math
const w=new World(d,null),g=w.nav,labels=new Set(),height=(x,z)=>g.floor({x,z})
setPrinter(id=>{labels.add(String(id));return [0,0,1,1]})
function buildingCheck(id,low,high){
 const r=d.b.find(a=>a[0]===id)
 assert(r,'missing Waverley record '+id)
 assert.equal(d.b.filter(a=>a[0]===id).length,1)
 for(let l=0;l<3;l++){
  const b=new Batch()
  building(b,r,l)
  if(id===51748){
   for(const x of [359.9,360.77,361.622])headroom(b,x,293.15,298.753)
   headroom(b,362.103,301.044,326.754)
   headroom(b,378.423,296.016,326.754)
  }
  if(id===51734)for(let x of [432.977,437.92])headroom(b,x,271.942,274.726)
  let h=-99
  for(let n=0;n<b.vi;n++){
   const x=b.v[5*n],y=b.v[5*n+1],z=b.v[5*n+2]
   assert(Number.isFinite(x+y+z))
   if(id!==51727||x>369.01)h=Math.max(h,y)
  }
  assert(h>=low&&h<=high,'roof '+[id,l,h])
 }
}
// Sweep a vertical slice through the actual triangles as well as the
// nav mesh. A wall through a flight of stairs can otherwise go unnoticed.
function headroom(b,x,low,high){
 const V=b.v,I=b.i
 for(let i=0;i<b.ii;i+=3){
  const line=[]
  for(let j=0;j<3;j++){
   const a=I[i+j]*5,c=I[i+(j+1)%3]*5
   if((V[a]>x)===(V[c]>x))continue
   const t=(x-V[a])/(V[c]-V[a])
   line.push([V[a+2]+t*(V[c+2]-V[a+2]),V[a+1]+t*(V[c+1]-V[a+1])])
  }
  if(line.length<2)continue
  const [[u,y],[v,Y]]=line
  const n=Math.ceil(Math.hypot(u-v,y-Y)/.081)||1
  for(let j=0;j<=n;j++){
   let z=u+(v-u)*j/n
   if(z<low||z>high)continue
   let gap=y+(Y-y)*j/n-height(x,z)
   assert(gap<.192||gap>1.914,'mesh obstructs route '+[x,z,gap])
  }
 }
}
function checkLabels(list){
 for(let name of list)assert([...labels].some(a=>a.includes(name)),'unlettered '+name)
}
function checkParking(cars){
 for(let car of cars){
  const [x,z,a,k]=car
  assert(w.lotCars.some(([X,Z])=>abs(X-x)<.002&&abs(Z-z)<.002),'missing car at '+[x,z])
  assert(g.inside(x,z),'car collision at '+[x,z])
  const q=new Frame(null,x,z,a)
  const [L,W]=specs[k]
  for(let t of [-1,1])for(let s of [-1,1]){
   let [u,,v]=q.p(t*L*.49,0,s*W*.48)
   assert(!d.b.some(r=>inside(u,v,r[4])),'car into wall '+[x,z])
  }
 }
}
function checkCuts(id,n){
 const cuts=g.aprons.filter(a=>a[7]===id)
 assert.equal(cuts.length,n,'drive cuts '+id)
 for(let [x,z,u,v,W,D] of cuts){
  const low=g.height(x-.168*v,z+.168*u),high=g.height(x-(D-.03)*v,z+(D-.03)*u)
  assert(low<.091&&high>.117,'drive slope '+[id,x,z,low,high])
  for(let [X,Z,,k]of w.life.list){
   const dx=X-x,dz=Z-z
   if(abs(dz*u-dx*v)<2.7)assert(abs(dx*u+dz*v)>W+specs[k][0]/2,'car over driveway at '+[x,z,X,Z])
  }
 }
}
const player=new Walker(w),p=player.p,follow=player.follow,dt=1/60
follow.enabled=true
let samples=0,frames=0,visible=0
function walk(path,step=.066,film=true){
 let last=height(...path[0])
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[X,Z]=path[i]
  const n=ceil(hypot(X-x,Z-z)/.051)
  for(let j=0;j<=n;j++){
   let u=x+(X-x)*j/n,v=z+(Z-z)*j/n,y=height(u,v)
   assert(!g.occupied(u,v,.316)&&!g.inside(u,v),'blocked route at '+[u,v])
   assert(abs(y-last)<step,'high step at '+[u,v,last,y])
   samples++
   last=y
  }
 }
 if(!film)return
 for(let route of [path,path.slice().reverse()]){
  const [x,z]=route[0]
  player.go({x,z,a:0,b:-.023})
  for(let [X,Z] of route.slice(1)){
   p.a=atan2(Z-p.z,X-p.x)
   let n=round(hypot(X-p.x,Z-p.z)/(2.156*dt))
   for(let j=0;j<n+16;j++){
    player.stepFrame(dt,0,j<n?1:0,false,1,false)
    const q=follow.camera
    assert(follow.active&&q.y-height(q.x,q.z)>.617,'low camera '+[q.x,q.z,q.y])
    for(let k=1;k<=13;k++){
     const a=p.x+(q.x-p.x)*k/13,b=p.z+(q.z-p.z)*k/13
     assert(!g.occupied(a,b,.106),'camera crosses wall '+[a,b])
    }
    frames++
    if(follow.visibility>.95)visible++
   }
   assert(hypot(X-p.x,Z-p.z)<.229,'stuck '+[p.x,p.z,X,Z])
  }
 }
}
buildingCheck(51727,7.89,8.134)
checkLabels(['635','2P'])
checkCuts(51727,2)
checkParking(cars635)
walk([[350.18,187.846],[350.18,239.748]])
walk([[347.846,203.015],[358.361,203.015],[371.89,203.95]])
walk([[347.891,222.318],[366.738,222.318]])
walk([[350.23,222.162],[360.295,222.552],[360.295,231.896],[401.712,231.896],[401.712,214.126]])
walk([[401.712,221.357],[393.383,221.357],[393.383,222.318],[392.817,222.318]])
assert(height(366.725,222.318)>.25)
// Gate to gate, including both directions on the slope. The camera
// must remain above the deck where the retaining edges meet the grass.
buildingCheck(51728,16.46,16.577)
buildingCheck(51729,9.741,9.958)
checkLabels(['653','683','685','GUEST'])
checkCuts(51728,3)
checkParking(courtGuestCars)
walk([[350.22,238.472],[350.22,274.442],[397.713,274.442]])
walk([[347.84,239.781],[390.646,239.781],[390.646,274.445]])
walk([[350.22,258.394],[353.769,258.394]])
walk([[373.519,277.45],[373.519,271.943]])
walk([[366.101,277.445],[366.101,269.305]])
walk([[384.74,277.45],[384.74,266.38]])
for(let x of [381.851,384.74,387.701]){
 let prev=-1.99
 for(let z=266.28;z<=272.671;z+=.06){
  const y=height(x,z)
  assert(y>prev&&y-prev<(z<266.29?.251:.028),'discontinuous drive '+[x,z,prev,y])
  prev=y
 }
 assert(height(x,266.38)<-1.7&&height(x,272.91)>.129)
}
const cut=d.s.findIndex(([k,p])=>!k&&p[0]===380&&p[1]===228&&p[2]===380)
assert(d.cutwalk[cut].some(a=>a.slice(2).some(p=>inside(384.71,269,p))))
assert(g.occupied(354.432,258.335,.111))
assert(g.occupied(373.591,271.188,.111))
// 400 Forest is open underneath. Parked cars are permitted inside
// the upper storey's footprint, provided they fit below the deck.
buildingCheck(51748,6.66,7.861)
checkLabels(['WAVERLEY SURGERY CENTER','400','VALET'])
checkCuts(51748,1)
for(let [x,z,a,k,c,y] of forest400Cars){
 assert(w.lotCars.some(([X,Z])=>abs(X-x)<.001&&abs(Z-z)<.001))
 assert(g.inside(x,z),'missing car collision '+[x,z])
 assert(y+specs[k][2]<soffit-.11,'too tall '+[x,z])
 const car=new Frame(null,x,z,a)
 for(let u of [-1,1])for(let v of [-1,1]){
  let [X,,Z]=car.p(u*specs[k][0]/2,0,v*specs[k][1]/2)
  assert(abs(height(X,Z)-parkingGrade)<.004,'unlevel bay '+[x,z,X,Z])
 }
}
// Both ground cutouts cross the same tile edge at z=304.
for(let [x,z]of [[371,303.94],[371,304.06],[383,303.94],[383,304.06],[421,303.96],[421,304.06]]){
 const [i]=d.s.map(([k,p],i)=>!k&&inside(x,z,p)?i:-1).filter(i=>i>=0)
 assert(d.cutwalk[i]&&!d.cutwalk[i].some(([,p])=>inside(x,z,p)),'uncut paving '+[x,z])
}
walk([[349.14,335],[349.14,292.78],[350.68,291.213],[394.512,291.213]])
walk([[360.77,289.48],[360.77,298.652]])
walk([[346.91,326.734],[387.441,326.734]])
walk([[362.103,326.754],[362.103,301.044]])
walk([[378.423,326.754],[378.423,296.016]])
walk([[362.116,314.53],[361.43,314.53]])
walk([[362.116,321.164],[378.423,321.164]])
assert(height(360.77,297.829)>2&&height(361.43,314.53)<-.4)
// Stoop, service aisle and rear cottage of the Victorian.
for(let [i,a,b] of [[51753,8.59,8.83],[59646,4.07,4.31],[63906,2.79,3.084],[51732,6.784,7.033],[51733,5.82,6.29]])buildingCheck(i,a,b)
checkParking(carsForest411)
checkLabels(['411','419','421','423','425A','425B'])
checkCuts(51753,1)
checkCuts(51732,1)
walk([[397.987,277.315],[397.987,240.332]])
walk([[397.987,248.829],[403.079,248.829],[403.079,246.573]])
walk([[397.987,248.829],[406.732,248.829]])
walk([[405.689,274.918],[405.689,265.149]])
assert(height(405.689,265.108)>.65)
walk([[413.69,274.425],[413.69,245.544],[424.823,245.544]])
walk([[420.957,245.544],[420.957,241.943]])
walk([[424.823,277.361],[424.823,227.23],[414.25,227.23]])
walk([[397.713,274.442],[432.478,274.442]])
buildingCheck(51734,7.97,8.242)
checkCuts(51734,2)
checkCuts(51725,1)
for(let x of [432.977,437.92]){
 walk([[x,277.319],[x,271.934]])
 assert(height(x,272)<-.19&&height(x,274.661)>.121)
 for(let [i,[k,p]] of d.s.entries())if((!k||k===2)&&inside(x,273.18,p)){
  assert(d.cutwalk[i]&&!d.cutwalk[i].some(([,ring,...holes])=>inside(x,273.18,ring)&&!holes.some(a=>inside(x,273.18,a))))
 }
}
walk([[428.167,277.256],[428.167,219.392]])
walk([[469.395,277.161],[469.395,231.558]])
walk([[432.478,274.442],[481.334,274.442]])
assert(visible>frames*.904)
console.log({samples,frames,visible})
