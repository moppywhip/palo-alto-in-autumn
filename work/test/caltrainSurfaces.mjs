// A passenger looking down at the stairs could see the ivory backing and
// dark equipment box fight over a large rectangle below the monitor.
// Check the final indexed geometry, including the joints between builders.
import assert from 'node:assert/strict'
import {trainModel,fleet} from '../src/train.js'
import {setPrinter} from '../src/atlas.js'
import {M} from '../src/palette.js'
import {carBay,stairSide,lowerSteps,upperSteps,coachFloor,landing,upperFloor} from '../src/caltrainLayout.js'

setPrinter(()=>[0,0,1,1])
const {abs,min,max}=Math
// About two float position increments along the southern end of the line.
const clearance=.00049
function panels({v,c,n,i,ii}){
 const faces=[]
 for(let p=0;p+5<ii;p+=3){
  const k=i[p]
  if(i[p+1]!==k+1||i[p+2]!==k+2||i[p+3]!==k||i[p+4]!==k+2||i[p+5]!==k+3)continue
  p+=3
  const j=4*k
  const d=abs(n[j])===126?0:abs(n[j+1])===126?1:abs(n[j+2])===126?2:-1
  if(d<0)continue
  const at=5*k
  const low=h=>min(v[at+h],v[at+h+5],v[at+h+10],v[at+h+15])
  const high=h=>max(v[at+h],v[at+h+5],v[at+h+10],v[at+h+15])
  if(high(d)-low(d)>.00001)continue
  const u=(d+1)%3,w=(d+2)%3
  const a=low(u),A=high(u),b=low(w),B=high(w)
  // Sloping cheeks or mitres can have intersecting bounding boxes.
  // Only compare rectangles for which the overlap is exact.
  if(A-a<.0006||B-b<.0006)continue
  let corners=0
  for(let t=at;t<at+20;t+=5){
   const x=v[t+u],y=v[t+w]
   if(min(x-a,A-x)<.00001&&min(y-b,B-y)<.00001)
    corners|=1<<((x-a>A-x?1:0)+(y-b>B-y?2:0))
  }
  if(corners!==15)continue
  const rgb=(c[j]<<16)|(c[j+1]<<8)|c[j+2]
  faces.push({k,axis:n[j+d],d,z:low(d),a,A,b,B,rgb,m:n[j+3]})
 }
 return faces.sort((x,y)=>x.d-y.d||x.axis-y.axis||x.z-y.z)
}
function clashes(faces){
 const hits=[]
 for(let j=0;j<faces.length;j++){
  const x=faces[j]
  for(let h=j+1;h<faces.length;h++){
   const y=faces[h]
   if(x.d!==y.d||x.axis!==y.axis||y.z-x.z>clearance)break
   if(x.rgb===y.rgb&&x.m===y.m)continue
   const width=min(y.A,x.A)-max(y.a,x.a),height=min(y.B,x.B)-max(y.b,x.b)
   if(width>.0006&&height>.0006)hits.push({x,y,area:width*height})
  }
 }
 return hits
}

let count=0,steps=0,doors=0
for(const key of fleet)for(const level of [0,1,2]){
 const faces=panels(trainModel(key,level,{oldPaloAlto:true}))
 count+=faces.length
 const hits=clashes(faces)
 assert(!hits.length,JSON.stringify({key,level,conflicts:hits.length,first:hits[0]}))
 if(!level)continue
 const {stairStart,lowerEnd,upperEnd}=carBay(key)
 for(const s of [-1,1]){
  // Make sure we kept a solid cabinet face and the full exposed height
  // of each metal riser on both flights, at both ends of every car.
  const facesX=faces.filter(f=>f.d===0)
  const covers=(f,y,z)=>f.a<y&&f.A>y&&f.b<z&&f.B>z
  const near=(f,x)=>abs(s*f.z-x)<.021
  assert(facesX.some(f=>near(f,stairStart)&&f.m===M.CABIN&&
   f.axis*s<0&&covers(f,.59,s*.68)&&covers(f,2.34,s*.68)))
  doors++
  for(const upper of [false,true]){
   const side=s*(upper?1:-1),z=side*stairSide
   const n=upper?upperSteps:lowerSteps,end=upper?upperEnd:lowerEnd
   const floor=upper?upperFloor:coachFloor,dy=(landing-floor)/n
   for(let j=0;j<n;j++){
    const y=floor+dy*(j+.5),x=stairStart+(end-stairStart)*j/n
    const riser=facesX.filter(f=>near(f,x)&&f.m===M.METAL&&f.axis*side>0&&
     covers(f,y-.051,z-.49)&&covers(f,y+.051,z+.49))
    assert.equal(riser.length,1,JSON.stringify({key,level,x,y,z}))
    steps++
   }
  }
 }
}
console.log('Caltrain panel joints',{count,steps,doors})
