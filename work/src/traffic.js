import {driveProfile} from './driveways.js'
import {reserveFloats} from './actorBuffers.js'
import {roadProjection} from './roadProjection.js'
import {mealKeys,serve} from './dining.js'
import {mealMesh} from './meals.js'
import {liftActors,liftKeys} from './graduateLift.js'
import {liftMesh} from './graduateCab.js'
import {towerActors,towerKeys} from './hooverLift.js'
import {towerMesh} from './hooverCab.js'
import {blockLength,drawRadius,beyondView,laneSamples} from './trafficView.js'
import {atCrossing} from './guideCars.js'
import {railLane,circleCar} from './circleTraffic.js'
import {shuttleFleet,shuttleKeys,coachKey,shuttleMesh,driveShuttles,drawShuttles} from './marguerite.js'
import {limitBar} from './senecaStops.js'
import {inOldPaloAlto,inSeneca} from './oldPaloAltoBounds.js'
import {caminoLane} from './caminoMedian.js'
import {campusLanes} from './galvezTraffic.js'
import {southTraffic} from './southTraffic.js'
import {beaconSites,beaconFrame,holdAtBeacon} from './calBeaconCycle.js'
import {oregonTraffic} from './caltrainThrough.js'
import {connected} from './campusBoundary.js'
import {circleY} from './stationCircle.js'
import {embarcaderoLights} from './losTrancosPlan.js'
import {shopCircuit,loopStops} from './stanfordCenter/drive.js'
import {pos as districtPoint} from './stanfordMall/axis.js'
import {trafficStops,lightAxis} from './stanfordCenter/avenues.js'
import {palmLateral,driveAxis} from './palmDrive.js'
import {medianDrift} from './almaBridge.js'
import {player,playerModels} from './player.js'
import {companionMesh} from './companions.js'
import {companions,handlers} from './canineRig.js'
import {person,people} from './person.js'
import {passPeople,walkClear} from './passing.js'
import {Crowd} from './crowd.js'
import {churchillX,churchillZ,churchillLane,churchillClosed,churchillSpace,churchillBlocked,churchillHeight,churchillStop} from './caltrainChurchill.js'
import {crossHeight,crossX,crossZ,gateClosed,crossingPhase} from './track.js'
import {fleet,trainModel,railTraffic} from './train.js'
import {Breeze,leafCatalog,curl} from './breeze.js'
import {stalls} from './avenue.js'
import {Frame,segment,edge} from './mesh.js'
import {terraceParking} from './terraceParking.js'
import {carTrim,specs,paint} from './motors.js'
import {pi,hypot,sin,cos,atan2,smooth,clamp,round,abs,floor,min,max,mix,rng} from './palette.js'
import {pavementHeight,passageAt} from './under.js'
import {places,scenicStops} from './places.js'
export const vehicleKinds=specs.map((_,i)=>i)
const mod=(x,v)=>x-v*floor(x/v)
const pickCar=r=>r.pick([0,0,1,1,2,2,2,3,2,4,5,6,6,7,8,8,0,9,10,11])
const choice=(r,typ)=>typ===5?r.pick([0x912a1c,0xf2eee7,0x991e26,0x1e2738,0x98a3a9]):typ===8||typ===0?r.pick([0xf1f1f0,0xebece9,0x343841,0x1f2533,0xa52728,0x294774]):r.pick(paint)
function nearIntersection(data,x,z,pad){
 for(let [u,v,arms] of data.i){
  if(abs(x-u)>24||abs(z-v)>24)continue
  let w=arms.reduce((t,i)=>max(t,i[2]),0)
  if(hypot(x-u,z-v)<w+pad)return true
 }
 return false
}
const safe=[...places.map(p=>[p.x,p.z]),...scenicStops]
// Curb parking in the 2026 county imagery. Match the gaps on Manzanita,
// the staggered group on Madrono and the pair outside the Mariposa bend.
// A parked car is set in 1.1 m from the measured curb. On these narrow
// streets the general scatter below would put cars opposite each driveway.
const southgateParking=/** @type {const} */ ([
 [-430.56,1487.79,-.018,2,0x2e343b],[-408.21,1487.64,.005,10,0xf5f6f0],
 [-388.39,1487.73,.005,3,0x242836],
 [-449.71,1515.91,-1.399,9,0x31313c],[-454.93,1546.75,-1.41,6,0x36363b],
 [-455.93,1552.88,-1.41,10,0x393d43],[-461.38,1554.96,1.737,2,0x272c32],
 [-321.02,1454.4,-1.581,1,0xc1c0b9],
 [-244.73,1472.8,-1.57,3,0xb2b4b6],[-250,1524.7,1.569,8,0x353842],
 [-244.76,1525.46,-1.57,1,0xd6d7d4],[-244.76,1531.16,-1.57,0,0x942a31],
 [-244.77,1567.4,-1.57,3,0x3f4145]
])
function arrangeParked(world){
 const {data,nav}=world,all=[]
 const spots=new Map(),entries=new Map()
 const zone=(x,z)=>floor(x/9)*1000+floor(z/9)
 // Leave the curb clear in front of each driveway. Some vehicles are
 // tucked back on the driveway, leaving the walking strip unobstructed.
 for(let rec of data.b){
  let site=rec[11]?.[2],drive=site?.[3]
  if(!drive||rec[6]>27)continue
  const [x,end]=drive,{curb,parkingEnd:depth}=driveProfile(drive,rec[6],site[0])
  const e=edge(rec[4],rec[5]),f=new Frame(null,e.cx,e.cz,e.a)
  const [a,,b]=f.p(x,0,curb)
  let key=zone(a,b)
  if(!entries.has(key))entries.set(key,[])
  entries.get(key).push([a,b])
  // On Lytton near the bend the same narrow drive serves the home
  // behind it (56830). Leave the curb cut and the full approach open.
  // At the brick house on Escobita this apron doubles as the approach
  // to the narrow gate beside the single garage. Preserve that path.
  if(rec[0]===56856||rec[0]===67008)continue
  const r=rng(rec[0]*11.836)
  if(r()>.407)continue
  let model=pickCar(r),[L,W]=specs[model]
  if(depth+end<L+1.169)continue
  let q=f.sub(x+r.b(-.133,.133),r.b(max(-end+L*.5+.47, -3.88),depth-L*.5-.741),pi*(r()<.72?.5:-.5)+r.b(-.024,.024)),ok=true
  for(let u of [-.501,-.245,0,.245,.501])for(let v of [-.51,0,.51]){
   let [X,,Z]=q.p(L*u,0,W*v)
   if(nav.occupied(X,Z,.163)||nav.skin(X,Z)!==0||nav.inside(X,Z)){ok=false;break}
  }
  if(!ok)continue
  nav.rect(q,0,0,L-.125,W-.047,.095)
  all.push([q.x,q.z,q.a,model,choice(r,model),.136])
 }
 // Two-bay drives need clearance at both edges of the low curb.
 for(let [x,z,u,v,w]of nav.aprons)if(w>2)for(let s of [-1,1]){
  let a=x+s*u*(w-1.46),b=z+s*v*(w-1.46),key=zone(a,b)
  if(!entries.has(key))entries.set(key,[])
  entries.get(key).push([a,b])
 }
 // A measured curb cut can be offset from the centre of a driveway,
 // or serve several homes without a driveway on either house record.
 // Keep its whole mouth clear, including the flares. Check the footprint
 // after choosing the vehicle so rejecting it doesn't reroll the block.
 const cuts=new Map()
 for(const cut of nav.aprons){
  const [x,z,u,v,w]=cut
  for(let i=floor((x-w-4)/9);i<=floor((x+w+4)/9);i++)for(let j=floor((z-w-4)/9);j<=floor((z+w+4)/9);j++){
   const key=i*1000+j
   if(!cuts.has(key))cuts.set(key,[])
   cuts.get(key).push(cut)
  }
 }
 world.garaged=all.length
 // Three bays on the former service station forecourt at 799 Alma.
 for(let [x,z,a,model,paint] of [[-140,398,.016,1,0x913022],[-140,402,-.031,2,0xe6e1da],[-153,393,-pi*.5+.014,6,0x3c4a56]]){
  const [length,width]=specs[model]
  nav.rect(new Frame(null,x,z,a),0,0,length-.121,width-.054,.093)
  all.push([x,z,a,model,paint,.111])
 }
 // Perpendicular to the service garage at 940 High. The cars in
 // the facing lot are generated from the parking survey in parking.js.
 for(let [x,z,a,k,c] of [[-101.5,659.875,pi-.012,5,0x913627],[-101.5,648.714,-.007,2,0xe7e7e2]]){
  const [L,W]=specs[k],q=new Frame(null,x,z,a)
  if(nav.inside(x,z)||nav.occupied(x,z,.985))continue
  nav.rect(q,0,0,L-.126,W-.042,.092)
  all.push([x,z,a,k,c,nav.height(x,z)+.003])
 }
 function atEntry(x,z){
  let key=zone(x,z)
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   let near=entries.get(key+1000*i+j)
   if(near)for(let [u,v] of near)if(hypot(u-x,v-z)<4.181)return true
  }
  return false
 }
 function place(x,z,a,model,color,delta=0){
  let [L,W]=specs[model],f=new Frame(null,x,z,a)
  const near=cuts.get(zone(x,z))
  if(near)for(let [X,Z,u,v,w] of near){
   const dx=x-X,dz=z-Z
   if(abs(dz*u-dx*v)>2.56)continue
   const reach=(abs(f.u*u+f.v*v)*L+abs(f.v*u-f.u*v)*W)*.5
   if(abs(dx*u+dz*v)<w+reach+.24)return false
  }
  // Florence entrance and exit lanes, 445 Bryant garage.
  if(x>251&&x<259&&z> -85.45&&z< -70.14)return false
  // Public garage through-drive. Test the ends of the car against
  // the width of the curb cut, including the wings of the two ramps.
  if(x>512&&x<520&&z>47.31-L*.5&&z<55.934+L*.5)return false
  if(x>632&&x<640&&z>50.25-L*.5&&z<61.45+L*.5)return false
  // Keep the El Prado cellar garage on Cowper clear, including the flares.
  if(x>506&&x<511.6&&z>32.6&&z<42.1)return false
  // Homer grocery crossing and the parking entrances on all three streets.
  if(z>417&&z<429&&x> -31.95&&x< -22.36||z>426&&z<429&&x> -59&&x< -31.9||
     x> -82&&x< -77&&z>461&&z<472||x> -9&&x< -2&&z>504&&z<521)return false
  if(z>1501){
   const southgate=data.southgate&&x> -470&&x< -240&&z<1573
   if(!southgate&&(!data.oldPaloAlto||!inOldPaloAlto(x,z)))return false
  }else if(x< -612||z< -904||x>923&&!(data.seneca&&inSeneca(x,z)))return false
  if(z< -456&&(nav.stream?.depth(x,z)>.01||nav.stream?.distance(x,z)<2.285))return false
  if(safe.some(([u,v])=>abs(u-x)<3.12&&abs(v-z)<3.25))return false
  if(nav.occupied(x,z,.84)||nav.inside(x,z)||passageAt(x,z))return false
  for(let h of [-L*.418,0,L*.418])for(let q of [-W*.405,W*.405]){
   let [u,,v]=f.p(h,0,q)
   if(nav.occupied(u,v,.177)||nav.inside(u,v)||nav.skin(u,v)!==1)return false
  }
  let packed=floor(x/4)*1000+floor(z/4)
  for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
   let existing=spots.get(packed+dx*1000+dz)
   if(existing)for(let ob of existing)if(hypot(ob[0]-x,ob[1]-z)<3.39)return false
  }
  if(!spots.has(packed))spots.set(packed,[])
  spots.get(packed).push([x,z])
  nav.rect(f,0,0,L-.166,W-.049,.094)
  all.push([x,z,a,model,color,delta])
  return true
 }
 if(data.collegeTerrace)for(const [x,z,a,model,color] of terraceParking(data.k)){
  if(!atEntry(x,z)&&!nearIntersection(data,x,z,7.63))place(x,z,a,model,color)
 }
 if(data.southgate)for(const [x,z,a,model,color] of southgateParking){
  if(!atEntry(x,z)&&!nearIntersection(data,x,z,7.63))place(x,z,a,model,color)
 }
 for(let r of data.r){
  const [name,hw,,sw,k,,p]=r
  if(k===4||k===3||hw<4.47)continue
  if(name==='Palo Alto Avenue'&&p[1]< -457)continue
  // Both gutters are cycle lanes from the Bowden entrance to High.
  if(data.oldPaloAlto&&name==='North California Avenue'&&p[0]< -150)continue
  let a=rng(p[0]*1.124+p[1]*.882+p[2]*.119)
  if(name==='University Avenue'&&p[0]<683&&p[0]>=-87){
   for(let v of stalls(r,data.edgeGuides)){
    let {x,z,rot,angled}=v
    if(a()>.816||nearIntersection(data,x,z,5.18))continue
    // The red curb, theatre doors and cycle bays interrupt regular parking.
    if(x>=41&&x<=58&&z<0||x>16&&x<29&&z>0||x>=97&&x<119&&z<0||x>=428&&x<=443&&z>0)continue
    if(data.features.bicycle_parking.some(([u,v])=>abs(z-v)<1.91&&abs(x-u)<1.89))continue
    let model=pickCar(a)
    if(angled&&specs[model][0]>4.797)model=a.pick([0,1,2,5,6,8,10,11])
    place(x+a.b(-.074,.071),z+a.b(-.045,.039),rot+a.b(-.025,.022),model,choice(a,model))
   }
   continue
  }
  if(name==='Ramona Street'&&p[1]>=-8&&p[1]<146||name==='University Avenue'&&p[0]< -86)continue
  for(let j=0;j<p.length-2;j+=2){
   let f=segment(null,...p.slice(j,j+4))
   if(f.len<24||f.x< -160&&name!=='Mariposa Avenue')continue
   for(let side of [-1,1]){
    let rate=k===2?.484:name==='Bryant Street'?.125:.221
    for(let t=-f.len*.5+9.5+a.b(0,7.5);t<f.len*.5-8.1;t+=a.b(6.271,8.481)){
     if(a()>rate)continue
     const [x,,z]=f.p(t,0,side*(hw-a.b(1.186,1.432)))
     if(nearIntersection(data,x,z,7.63)||atEntry(x,z))continue
     let i=pickCar(a)
     place(x,z,f.a+(side<0?pi:0)+a.b(-.033,.033),i,choice(a,i))
    }
   }
  }
 }
 return all
}
// A common signal clock drives the lanterns and the traffic. The two opposing
// directions have a short all-red gap, including after amber.
export function signalPhase(time,along){
 let u=mod(time+(along?0:18),36)
 return u<13?2:u<16?1:0
}
// Collect each road as one measured polyline, including the two portions that
// were cut from the ground layer for the underpasses. Offsets are measured on
// the local normal, so the lanes follow even the skew crossings at Paly.
export function roadStrip(data,name,along,minAt,maxAt){
 const order=along?0:1
 let points=[]
 for(let [street,,,,,,list] of data.r)if(name===street){
  for(let i=0;i<list.length;i+=2){
   let v=list[i+order]
   if(v>=minAt&&v<=maxAt)points.push([list[i],list[i+1]])
  }
 }
 points.sort((a,b)=>a[order]-b[order])
 return roadCurve(name,points)
}
function roadCurve(name,points){
 let spans=[],len=0,[lastX,lastZ]=points[0]
 for(let [x,z] of points.slice(1)){
  const d=hypot(x-lastX,z-lastZ)
  if(d<.8)continue
  spans.push({x:lastX,z:lastZ,u:(x-lastX)/d,v:(z-lastZ)/d,length:d,lo:len,hi:len+d})
  len+=d;lastX=x;lastZ=z
 }
 const from=t=>{
  let lo=0,hi=spans.length-1
  while(lo<hi){
   let mid=(lo+hi)>>1
   if(t>spans[mid].hi)lo=mid+1;else hi=mid
  }
  return spans[lo]
 }
 const pos=(t,offset)=>{
  const a=from(t),b=t-a.lo
  let x=a.x+b*a.u-a.v*offset,z=a.z+b*a.v+a.u*offset
  let q=b<=4?from(t-4):a.hi-t<4?from(t+4):a
  if(q!==a){
   const k=(4-min(b,a.hi-t))*.125
   x-=k*(q.v-a.v)*offset;z+=k*(q.u-a.u)*offset
  }
  return [x,z]
 }
 return {name,len,spans,project:roadProjection(spans),pos,from}
}
// Join two streets around the bend at the creek so traffic can turn
// through Downtown North. Sorting the river road by a single coordinate
// cuts across several blocks and misses the curve above Willow Place.
function bankRoad(data,name,other,end){
 const down=n=>roadStrip(data,n,false,-692,end).spans
 const a=down(name),b=down(other)
 const from=k=>[k.x,k.z],to=k=>[k.x+k.u*k.length,k.z+k.v*k.length]
 let points=[to(a.at(-1)),...a.map(from).reverse()]
 let start=points.at(-1),dest=from(b[0]),last=start
 const segments=data.r.filter(r=>r[0]==='Palo Alto Avenue').map(r=>r[6])
 const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
 for(let j=0;j<8&&dist(last,dest)>.25;j++){
  let parts=[]
  for(let p of segments)for(let dir of [-1,1]){
   if(dist(last,dir===1?p:p.slice(-2))>.21)continue
   const next=dir===1?p.slice(-2):p
   if(next[0]<last[0]+.35||next[0]>dest[0]+.13)continue
   parts=Array.from({length:p.length/2},(_,k)=>p.slice(k*2,k*2+2))
   if(dir===-1)parts.reverse()
  }
  if(!parts.length)throw Error('Lost street connection on '+name)
  points.push(...parts.slice(1));last=points.at(-1)
 }
 points.push(...b.map(to))
 return roadCurve(name,roundBends(points))
}
function roundBends(points){
 let out=[points[0]]
 for(let j=1;j<points.length-1;j++){
  let [x,z]=points[j],[a,b]=points[j-1],[c,d]=points[j+1]
  let lo=min(.422,6.945/hypot(a-x,b-z)),hi=min(.422,6.945/hypot(c-x,d-z))
  for(let k=0;k<=5;k++){
   let u=(1-k/5)**2*lo,v=(k/5)**2*hi
   out.push([x+(a-x)*u+(c-x)*v,z+(b-z)*u+(d-z)*v])
  }
 }
 out.push(points.at(-1))
 return out
}
function hillRoad(data,end){
 const path=roadStrip(data,'Alma Street',false,-610,end)
 const drive=data.r.find(r=>r[0]==='Palo Alto Avenue'&&r[6][0]< -295&&r[6].at(-2)> -182)[6]
 const across=data.r.find(r=>r[0]==='Sand Hill Road'&&r[6][0]> -324)[6]
 const pts=p=>Array.from({length:p.length/2},(_,i)=>p.slice(i*2,i*2+2))
 return roadCurve('Alma Street',roundBends([
  ...pts(across).reverse().slice(0,-1),districtPoint(137.2,-210.07),
  districtPoint(155.18,-228.659),districtPoint(162.3,-228.09),...pts(drive).slice(2,-1),...path.spans.map(k=>[k.x,k.z]),path.pos(path.len,0)
 ]))
}
// Stop lines are fixed for the life of the survey. Index their approach
// intervals along the lane once, keeping references to the shared gates.
// Blocks overlap by the braking distance. Run the exact signal and sign
// tests in their original order inside each block, even on a hairpin.
function stopIndex({stops,len,side}){
 return Array.from({length:floor(len/blockLength)+1},(_,i)=>{
  const a=i*blockLength,b=a+blockLength
  return stops.filter(({t,d})=>{
   const line=t-side*d
   return side>0?line>=a-.321&&line<=b+47.001:line>=a-47.001&&line<=b+.321
  })
 })
}
function trafficLanes(world,beacons){
 const {data,nav}=world
 let lines=[],r=rng(87318)
 const state=new Map()
 function avenue(name,start,end,hw,traffic,pace,along=false,other=null){
  const rail=!!nav.stream&&name==='Alma Street'
  const loop=name==='Stanford Shopping Center'
  let street=loop?roadCurve(name,shopCircuit()):rail?hillRoad(data,end):other?bankRoad(data,name,other,end):roadStrip(data,name,along,start,end)
  // Seed traffic on the original single axis. South of the cut the
  // survey contains both carriageways plus the separate frontage lane,
  // which cannot be ordered by southing as one continuous street.
  if(data.oldPaloAlto&&name==='El Camino Real'){
   street=roadCurve(name,[...street.spans.filter(p=>p.z<1520).map(p=>[p.x,p.z]),[-663,1790]])
  }
  const uni=name==='University Avenue'
  const narrow=data.seneca&&(name==='Forest Avenue'||name==='Hamilton Avenue')
  if(uni&&data.bikeway)street=roadCurve(name,[...driveAxis.filter(p=>p[0]< -413),...street.spans.map(p=>[p.x,p.z]),street.pos(street.len,0)])
  const len=street.len
  const stops=loop?loopStops(street):[]
  if(!loop)for(let jun of data.i){
   const [ax,az,arms,signal,signs]=jun
   let [t,,dist]=street.project(ax,az)
   if(dist>3.6||t<6||t>len-6)continue
   let through=name
   if(other&&arms.some(a=>a[0]===other))through=other
   if((other||rail)&&az< -548&&!arms.some(a=>a[0]===through))through=arms.some(a=>a[0]==='Palo Alto Avenue')?'Palo Alto Avenue':'Sand Hill Road'
   let cross=arms.find(a=>a[0]!==through);if(!cross)continue
   if(!state.has(jun))state.set(jun,{clear:-1e5,heading:-1})
   const a=street.from(t)
   let b=signs.filter(i=>arms[i][0]===through).map(i=>Math.sign(-a.u*cos(arms[i][1])-a.v*sin(arms[i][1])))
   // Reference each lane to its own limit line. The first part of
   // the bumper stays entirely behind the marked crossing on red.
   const margins={}
   for(let [road,theta,half,,mark] of arms){
    if(road!==through)continue
    const d=Math.sign(-a.u*cos(theta)-a.v*sin(theta))
    if(mark)margins[d]=(mark[3]||mark[2])+3.202
    else if(b.includes(d)){
     const bar=limitBar(ax,az,road,theta,half)
     if(bar)margins[d]=Math.abs(street.project(bar.pose.x,bar.pose.z)[0]-t)+3.202
    }
   }
   stops.push({t,d:cross[2]+6.4,signal,signs:b,margins,gates:state.get(jun)})
  }
  for(const gate of trafficStops){
   const [first,second,x,z,rx,rz]=gate
   if(first!==name&&second!==name&&!(rail&&first==='Sand Hill Road'))continue
   const [t,,dist]=street.project(x,z)
   if(dist>(rail?11.8:5))continue
   if(!state.has(gate))state.set(gate,{clear:-1e5,heading:-1})
   stops.push({t,axis:rail||lightAxis(name),d:(first===name||rail?rx:rz)+3.56,signal:true,signs:[],margins:{},gates:state.get(gate)})
  }
  if(name==='Embarcadero Road')for(let [x,z,L,R]of embarcaderoLights){
   stops.push({t:street.project(x,z)[0],d:9,signal:true,signs:[],margins:{1:L+3.202,[-1]:R+3.202},gates:{clear:0}})
  }
  if(name==='El Camino Real'&&connected){
   const t=street.project(-493,698)[0]
   stops.push({t,d:9,signal:true,signs:[],margins:{1:29.143,[-1]:26.844},gates:{clear:0}})
  }
  if(uni&&data.bikeway)for(let [x,z,L,R]of [[-413,23.96,9.328,9.765],[-328,2.67,19.582,14.518]]){
   stops.push({t:street.project(x,z)[0],d:11,signal:true,signs:[],margins:{1:L,[-1]:R},gates:{clear:0}})
  }
  for(let d of loop?[1]:[-1,1]){
   let vehicles=[]
   for(let j=0;j<traffic;j++){
    let i=pickCar(r)
    vehicles.push({at:(j+r.b(.16,.87))*len/traffic,model:i,color:choice(r,i),v:pace*.64,pace:r.b(.788,1.036)*pace})
   }
   const lane={street,len,side:d,tracks:vehicles,along,rail:rail?street.project(crossX,crossZ)[0]:null,turning:!!other||rail||loop,loop,stops:stops.map(s=>({...s,d:s.margins[d]||s.d})),hw,name}
   if(uni&&data.bikeway)lane.circle=railLane(street)
   if(name==='Churchill Avenue'){
    lane.churchill=street.project(churchillX,churchillZ)[0]
    // The Alma stop line is on the short one-car storage pocket. Use
    // the full approach signal to keep any queue outside the gates.
    for(const stop of lane.stops)if(stop.signal&&abs(stop.t-lane.churchill-21)<1.5){
     stop.d=churchillStop(d)+(stop.t-lane.churchill)*d
     // The pre-signal has to close early on the rail side. A driver
     // released from that queue still has 40 m to clear beyond Alma.
     stop.release=d>0?9.177:12.832
    }
   }
   lane.center=t=>{
    let off=d*hw
    if(name==='El Camino Real'&&connected){
     const a=street.from(t)
     off=caminoLane(a.z+(t-a.lo)*a.v,d)
    }
    if(lane.churchill!==undefined)return churchillLane(street.pos(t,0)[0],d,off)
    if(name==='Alma Street'){
     const a=street.from(t)
     if(rail&&a.z< -485)off+=d*1.233*smooth(-313,-375,a.x+(t-a.lo)*a.u)
     if(abs(a.z)<102)off+=d*medianDrift(a.z+(t-a.lo)*a.v,d)
    }
    if(narrow){
     // Leave room for the mirrors of the cars at the curb east of
     // Middlefield. Keep the same smooth approach on both carriageways.
     off-=d*(hw-1.507)*smooth(838,878,street.pos(t,0)[0])
    }
    if(uni){
     const u=street.pos(t,0)[0]
     if(u< -303&&data.bikeway)off=d*palmLateral(u,d)
     off+=d*.985*smooth(-325,-294,u)*smooth(-106,-139,u)
     off+=1.361*Math.tanh(sin((u-.032)*pi/85.43)*2.55)*smooth(-104,-69,u)*smooth(699,668,u)
    }
    return off
   }
   lane.point=t=>street.pos(t,lane.center(t))
   // Keep moving cars on the asphalt, including at the map's outer edges.
   lane.valid=new Uint8Array(Math.ceil(len)+1)
   for(let i=0;i<lane.valid.length;i++){
    let [X,Z]=lane.point(min(len,i)),s=passageAt(X,Z)
    lane.valid[i]=s&&s.street===name||nav.skin(X,Z)===1||name==='Alma Street'&&s?1:0
   }
   lines.push(lane)
  }
 }
 // Continue through Seneca. The next control point is outside the
 // walkable map, so the cars clear the intersection before recycling.
 avenue('University Avenue',-500,data.seneca?1370:1199,1.842,14,8.748,true)
 avenue('Hamilton Avenue',-180,data.seneca?1370:1201,1.769,8,10.2,true)
 avenue('Lytton Avenue',-180,1028,1.783,7,10.21,true)
 avenue('Forest Avenue',-180,data.seneca?1370:1200,1.721,5,8.46,true)
 avenue('Channing Avenue',-180,1028,1.73,6,9.73,true)
 const embarcaderoStart=lines.length
 avenue('Embarcadero Road',-557,1026,1.717,16,13.71,true)
 if(connected){
  const pair=lines.splice(embarcaderoStart)
  lines.push(campusLanes(...pair,roadCurve,roundBends,nav))
 }
 if(nav.stream){
  avenue('Emerson Street',-692,1770,1.703,16,9.23,false,'Waverley Street')
  avenue('Cowper Street',-692,1770,1.699,18,9.53,false,'Webster Street')
  avenue('Hawthorne Avenue',-180,1027,1.688,5,8.83,true)
 }else for(let [name,n] of [['Emerson Street',7],['Waverley Street',6],['Cowper Street',7],['Webster Street',9]]){
  avenue(name,-425+(name==='Cowper Street'?4:0),1700,1.71,n,9.23)
 }
 avenue('Middlefield Road',-1050,1830,1.817,18,12.23)
 avenue('Alma Street',-610,1860,1.836,24,14.67)
 avenue('El Camino Real',-1070,1810,5.348,28,15.029)
 if(nav.stream)avenue('Stanford Shopping Center',0,0,0,26,10.971)
 // Append this route last so it never advances the fleet seed elsewhere.
 if(data.oldPaloAlto)avenue('Churchill Avenue',-610,1112,1.724,10,9.144,true)
 if(data.oldPaloAlto)southTraffic(world,lines,roadCurve,roundBends,pickCar,choice,beacons)
 for(const lane of lines){
  lane.approach=stopIndex(lane)
  lane.samples=laneSamples(lane)
 }
 return lines
}
export class StreetLife{
 constructor(world){
  this.world=world;this.list=arrangeParked(world).concat(world.lotCars||[])
  this.shuttles=world.data.bikeway?shuttleFleet():[]
  this.catalog=[...vehicleKinds,...(this.shuttles.length?shuttleKeys:[]),...leafCatalog,...fleet,...people,...playerModels,...companions,...handlers,...liftKeys,...mealKeys,...(connected?towerKeys:[])]
  this.crowd=new Crowd(world)
  this.leaves=new Breeze(world)
  this.beacons=world.data.oldPaloAlto?beaconSites():[]
  this.traffic=trafficLanes(world,this.beacons)
  this.time=0;this.stream=new Float32Array(2048*16)
  this.count=0
  this.nearby=[]
  this.passers=[]
  // Let vehicles settle into their first queues before the player arrives.
  for(let j=0;j<100;j++)this.move(.088,-8.8+j*.088,1e6,1e6)
 }
 model(key,lv){
  if(towerKeys.includes(key))return towerMesh(key,lv)
  return mealKeys.includes(key)?mealMesh(key,lv):liftKeys.includes(key)?liftMesh(key,lv):companions.includes(key)?companionMesh(key,lv):coachKey(key)?shuttleMesh(key,lv):key===64||key===65?player(key,lv):key>=70&&key<86?curl(key,lv):key>=20?person(key,lv):key>=14?trainModel(key,lv,this.world.data):key>=12?curl(key,lv):carTrim(key,lv)}
 waitForCoach(platform,passenger=null){
  // Explicitly waiting at a stop (or skipping the rest of a ride) runs
  // the fleet up to open doors. No changes to the sun or the train clock.
  const buses=this.shuttles
  for(let j=0;j<4800;j++){
   for(let b of buses)if((!passenger||passenger===b)&&b.stop?.platform===platform&&b.door>.856)return b
   driveShuttles(buses,signalPhase,.18,this.time+j*.18,1e6,1e6,0,0)
  }
  return null
 }
 move(dt,time,px,pz,below=false,crossing=0,path=null){
  // A person on the curb can enter a lane well before a driver can stop.
  // Estimate the next part of the crossing. Ignore fast-travel discontinuities.
  const vx=(px-this.px)/dt,vz=(pz-this.pz)/dt,approaching=vx*vx+vz*vz<225
  this.px=px;this.pz=pz
  this.crossingLamps=beaconFrame(this.beacons,time,px,pz)
  driveShuttles(this.shuttles,signalPhase,dt,time,below?1e6:px,pz,approaching?vx:0,approaching?vz:0,crossing)
  const rock=1-Math.exp(-dt*6.12)
  const railClock=time+(this.railOffset||0),gate=crossingPhase(railClock)
  let lastStreet,projected
  for(let lane of this.traffic){
   let {street,len,side,tracks,along}=lane
   const green=signalPhase(time,along)
   // Two lanes on the same centre line share the nearest span. Each
   // still has its own lateral offset and direction of movement.
   // Cars react to pedestrians within 19 m. Keep the full projection
   // at Churchill, where the tracks also need an exit-space check.
   let approaches
   if(lane.projectBoth)approaches=lane.projectBoth(px,pz)
   else{
    if(street!==lastStreet||lane.churchill!==undefined){
     projected=street.project(px,pz,lane.churchill===undefined?20:undefined)
     lastStreet=street
    }
    approaches=[projected.slice()]
   }
   for(const a of approaches){
    // A rider in the station underpass never occupies the roadway above.
    if(below&&pz>2400&&lane.name==='Alma Street')a[2]=Infinity
    const axis=street.from(a[0])
    a[1]-=lane.center(a[0])
    a.push(approaching?vz*axis.u-vx*axis.v:0,approaching?(vx*axis.u+vz*axis.v)*side:0)
   }
   for(let i=0;i<tracks.length;i++){
    let car=tracks[i],pos=car.at,space=1000
    const approach=approaches[lane.projectBoth&&pos>=lane.split?1:0]
    let next=tracks[(i+side+tracks.length)%tracks.length]
    let gap=mod((next.at-pos)*side,len)
    space=min(space,gap-5.948)
    if(lane.churchill!==undefined){
     const remaining=(lane.churchill-pos)*side
     const blocked=churchillBlocked(side,approach[0]-lane.churchill,approach[1],approach[3])
     space=min(space,churchillSpace(railClock,remaining,gap,car.v,next.v,side,blocked))
    }
    if(lane.rail!==null){
     let t=gate,ahead=(lane.rail-pos)*side
     // The gate crosses diagonally. Leave a clear box beyond both
     // tracks in a queue so a car never stops between the two arms.
     if(ahead>14.01&&ahead<96&&((t>=-23.8&&t<10.793)||gap<ahead+21.7&&next.v<2.14)){
      if(t> -20.41||ahead-14.39>car.v*1.076||car.v<.16)space=min(space,ahead-14.39)
     }
    }
    const ahead=lane.approach[floor(pos/blockLength)]
    for(let j=0;j<ahead.length;j++){
     const stop=ahead[j],{t,d,gates,signal,signs}=stop,delta=(t-pos)*side-d
     // Once past the limit line on amber, clear the intersection.
     // The tolerance for a four-way stop otherwise catches a car
     // just inside the box as the signal turns red.
     if(delta<(signal?-.00001:-.32)||delta>47)continue
     if(signal){
      if(stop.beacon?.alternating){
       if(holdAtBeacon(car,stop.beacon,time,delta))space=min(space,delta)
       continue
      }
      const light=stop.beacon?stop.beacon.phase:stop.axis===undefined?green:signalPhase(time,stop.axis)
      // At El Camino speeds a one-second approach is shorter than the
      // stopping distance. Clear on amber if braking would exceed 3.75 m/s².
      if(stop.arterial||stop.beacon){
       if(light!==1)car.amber=null
       else if(car.amber===stop||delta>=car.v*(.138+car.v/7.5))car.amber=stop
       if(!light||car.amber===stop)space=min(space,delta)
      }else if(light===0||light===1&&delta>car.v*1.058||stop.release&&mod(time,36)>=stop.release)space=min(space,delta)
     }else if(signs.includes(side)){
      if(delta<.12&&car.v<.23){
       if(car.junction!==stop){car.junction=stop;car.pause=time+.564}
       if(time>=car.pause&&(gates.clear<=time||gates.heading===along)){
        car.pass=stop;gates.clear=time+5.68;gates.heading=along
       }
      }
      if(car.pass!==stop)space=min(space,delta)
     }else if(delta<37){
      gates.clear=time+max(1,(delta+2*d)/max(2.7,car.v));gates.heading=along
     }
    }
    if(car.pass&&(car.pass.t-pos)*side<0){car.pass=null;car.junction=null}
    let diff=(approach[0]-pos)*side
    const circle=lane.circle===undefined?Infinity:circleCar((lane.circle-pos)*side,space,crossing)
    if(circle>=0)space=min(space,circle)
    const claim=atCrossing(path,car,lane)
    if(claim&&!claim.through)space=min(space,max(0,claim.zone.lo-pos*side-5.383))
    if(circle>=0&&diff>0&&diff<61&&approach[2]<19&&!claim?.through){
     const lateral=approach[1],walkAcross=approach[3],walkAlong=approach[4]
     // Only stop for an approaching pedestrian or an occupied lane.
     // A driver already alongside clears the crossing rather than
     // stopping directly on it. The player retains free movement.
     // Compare the whole time spent across the lane with the approach
     // of the bumper. A single predicted position can miss a fast bike.
     const near=abs(lateral)<1.81
     const t=clamp((diff-3.12)/max(1.8,car.v-walkAlong),.27,1.91)
     const entering=lateral*walkAcross<-.24&&abs(lateral)/max(.01,abs(walkAcross))<2.52&&
      abs(lateral+walkAcross*t)<2.23+.18*abs(walkAcross)
     // A yielding driver releases the brake after the pedestrian has
     // passed, leaving room for a bike and a trailing camera.
     if(near||entering)car.hold=time+1.017
     if((near||entering||time<car.hold)&&diff>specs[car.model][0]*.5+.6){
      // A driver already on the crossing can fit into its single-car
      // pocket if someone steps onto the far zebra. Leave a normal
      // bumper gap there instead of five metres from the centre.
      const inside=lane.churchill!==undefined&&abs(pos-lane.churchill)<10.491
      const buffer=inside?specs[car.model][0]*.5+.663:5.398
      space=min(space,diff-buffer+min(0,walkAlong*.74))
     }
    }
    let v0=car.v,target=min(car.pace,Math.sqrt(2*2.22*max(0,space))*.96)
    if(lane.turning&&(lane.loop||street.from(pos).z< -507||pos>=lane.first&&pos<=lane.last)){
     if(lane.projectBoth)target=min(target,9.322)
     const a=street.from(pos),b=street.from(pos+side*9.5)
     const curvature=abs(a.u*b.v-b.u*a.v)/9.5
     target=min(target,Math.sqrt(2.36/max(.002,curvature)))
    }
    car.v=clamp(target,v0-4.78*dt,v0+1.677*dt)
    if(dt>0&&space<car.v*dt)car.v=max(0,space/dt)
    if(dt>0){
     const acceleration=(car.v-v0)/dt
     car.braking=acceleration<-.39||car.v<.42
     car.tilt=mix(car.tilt||0,acceleration*.00254,rock)
    }
    let travel=min(max(0,space),car.v*dt)
    car.odometer=(car.odometer||0)+travel
    car.at=mod(pos+side*travel,len)
   }
  }
 }
 push(key,x,y,z,a,color,scale,kind,step=0,k=0,rate=0,ox=0,oz=0,phase=0,w=0,pad=0){
  const i=this.count++*16
  if(i+16>this.stream.length)this.stream=reserveFloats(this.stream,i+16)
  const r=this.stream
  r[i]=key;r[i+1]=x;r[i+2]=y;r[i+3]=z;r[i+4]=a;r[i+5]=color;r[i+6]=scale;r[i+7]=kind
  r[i+8]=step;r[i+9]=k;r[i+10]=rate;r[i+11]=ox;r[i+12]=oz;r[i+13]=phase;r[i+14]=w;r[i+15]=pad
 }
 // Resolve a manual walking step against the oriented bodies of queued
 // or passing cars. Sliding along a door is allowed. A receding car must
 // never push the player, or block a step away from the roadway.
 pedestrianStep(nav,p,dx,dz,ride=false){
  const length=hypot(dx,dz),count=max(1,Math.ceil(length/.15))
  // A bicycle can nose into a waiting car while its rider is still
  // clear. Include both tyres along the actual direction of motion.
  const wheel=ride&&p.z>1710&&this.world.data.oldPaloAlto?.644/(length||1):0
  for(let i=0;i<count;i++){
   let a=dx/count,b=dz/count
   for(let c of this.nearby){
    if(c.lower!==!!p.cut&&abs(c.y-nav.floor(p))>.9)continue
    let u=(p.x-c.x)*c.U+(p.z-c.z)*c.V,v=(p.z-c.z)*c.U-(p.x-c.x)*c.V
    let du=a*c.U+b*c.V,dv=b*c.U-a*c.V
    const L=c.L+wheel*abs(dx*c.U+dz*c.V),W=c.W+wheel*abs(dz*c.U-dx*c.V)
    if(abs(u+du)>L||abs(v+dv)>W)continue
    if(abs(u)>=L-.0002)du=Math.sign(u)*L-u
    else if(abs(v)>=W-.0002)dv=Math.sign(v)*W-v
    else{
     if(L-abs(u)<W-abs(v)){if(u*du<0)du=0}
     else if(v*dv<0)dv=0
    }
    a=du*c.U-dv*c.V;b=dv*c.U+du*c.V
   }
   if(this.passers.length){
    const [u,v]=passPeople(nav,p,a,b,this.passers,ride)
    walkClear(nav,p,u,v,this.passers)
   }else nav.move(p,a,b)
  }
 }
 frame(px,pz,time,follow=null){
  this.count=0
  this.nearby.length=0
  this.passers.length=0
  let dt=clamp(time-this.time,0,.18);this.time=time
  this.world.nav.gatesDown=gateClosed(time+(this.railOffset||0))
  if(this.world.data.oldPaloAlto)this.world.nav.churchillDown=churchillClosed(time+(this.railOffset||0))
  const below=!!follow?.w?.p?.cut&&follow.w.height< -1
  const path=follow?.w?.guiding?follow.w.trail:null
  this.move(dt,time,px,pz,below,path?.crossing||0,path)
  for(let lane of this.traffic){
   let {len,side,tracks,street}=lane
   for(let car of tracks){
    let t=car.at
    if(!lane.valid[round(t)]||beyondView(lane.samples,t,px,pz))continue
    let [X,Z]=lane.point(t)
    if(abs(px-X)>drawRadius||abs(pz-Z)>drawRadius)continue
    const [,width,,base]=specs[car.model]
    const span=base*side
    let [l,k]=lane.point(t-span),[h,j]=lane.point(t+span)
    let a=atan2(j-k,h-l)
    const curve=(X-l)*(j-Z)-(Z-k)*(h-X)
    const steer=clamp(atan2(curve,(X-l)*(h-X)+(Z-k)*(j-Z)),-.256,.256)
    const bank=clamp(steer*car.v*car.v*.00146,-.019,.019)
    // Jumping to a map location can place the eye right inside a passing
    // car. Suppress its draw and contacts until the eye clears the body.
    const dx=px-X,dz=pz-Z
    if(abs(dx)<4&&abs(dz)<4&&!(below&&pz>2400&&lane.name==='Alma Street')){
     const [L,W]=specs[car.model],pad=car.overlap?.401:.162
     car.overlap=abs(dx*cos(a)+dz*sin(a))<L*.5+pad&&abs(dz*cos(a)-dx*sin(a))<W*.5+pad
     if(car.overlap)continue
    }else car.overlap=false
    let slope=passageAt(X,Z)
    let on=slope&&slope.street===lane.name
    let y=on?pavementHeight(slope,X,Z):X< -303&&lane.name==='University Avenue'?circleY(X):0
    let pitch=on?(pavementHeight(slope,X+cos(a),Z+sin(a))-pavementHeight(slope,X-cos(a),Z-sin(a)))*.5:0
    if(lane.name==='University Avenue'&&X< -303&&X>-310.7)pitch=cos(a)*(circleY(X+.5)-circleY(X-.5))
    if(lane.projectBoth&&X<-514){
     const nav=this.world.nav
     y=nav.height(X,Z)
     pitch=clamp((nav.height(X+cos(a),Z+sin(a))-nav.height(X-cos(a),Z-sin(a)))*.5,-.082,.082)
    }
    const churchill=lane.churchill!==undefined&&abs(t-lane.churchill)<16
    if(churchill||lane.rail!==null&&abs(t-lane.rail)<21){
     const height=churchill?churchillHeight:crossHeight
     const at=u=>height(X+u*cos(a),Z+u*sin(a))??0
     const f=base*.5
     y=(at(f)+at(-f))*.5;pitch=(at(f)-at(-f))/base
    }
    if(abs(dx)<7.5&&abs(dz)<7.5){
     const [L,W]=specs[car.model]
     this.nearby.push({x:X,z:Z,y,U:cos(a),V:sin(a),L:L*.5+.324,W:W*.5+.333,lower:!!on,speed:car.v})
    }
    this.push(car.model,X,y,Z,a,car.color,1,2,pitch,car.braking?1:0,car.v,car.odometer,steer,width*.422,car.tilt||0,bank)
   }
  }
  if(pz>2468&&this.world.data.oldPaloAlto)oregonTraffic(this,px,pz,time,pickCar,choice)
  drawShuttles(this,px,pz,below)
  railTraffic(this,px,pz,time)
  this.leaves.update(this,px,pz,time)
  this.crowd.update(this,px,pz,time,dt,follow)
  liftActors(this,follow?.w,px,pz,time)
  if(connected)towerActors(this,follow?.w,px,pz,time)
  serve(this,px,pz,follow?.w?.service)
  if(follow)follow.emit(this,time)
  return [this.count,this.stream,this.crowd.joints,this.crowd.used]
 }
}
