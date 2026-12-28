// Keep only shrubs rooted in green surfaces in the actual game. Discard
// candidates inside doors, behind more recent replacement buildings, over
// the hand-rebuilt block faces and within the stops' camera clearances.
import {readFileSync,writeFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {places} from '../src/places.js'
import {gardenwalk} from './gardenwalk.mjs'
import {historic} from '../src/bryant.js'
import {overCreek,railroad} from '../src/creekPlan.js'
import {northernWalks} from '../src/creekLife.js'
import {projectToSegment} from '../src/mesh.js'
const load=file=>JSON.parse(readFileSync(file))
const north=process.argv.includes('--north'),edge=-344
let d=load('geo/world.json'),q=load(north?'build/bushes-north.json':'build/bushes.json')
// Preserve the other district and remove the sample being refitted from
// the collision grid. The central survey may be settled independently.
function retained(d){
 const keep=[],s=d.shrub||[]
 for(let i=0;i<s.length;i+=3){
  if(north===(s[i+1]/8>=edge))keep.push(s[i],s[i+1],s[i+2])
 }
 return keep
}
if(north&&!d.channel)throw Error('Merge the creek survey before settling its gardens')
d.shrub=retained(d)
const w=new World(d,null),g=w.nav
const pathDistance=gardenwalk(d.b)
const city=new Map()
const {floor,round,max,min,cos,sin}=Math
const cell=(x,z)=>floor(x/10)*10000+floor(z/10)
const reserve=(x,z,r)=>{
 for(let i=floor((x-r)/10);i<=floor((x+r)/10);i++)for(let j=floor((z-r)/10);j<=floor((z+r)/10);j++){
  let k=i*10000+j,a=city.get(k)
  if(!a)city.set(k,a=[])
  a.push([x,z,r])
 }
}
for(let row of d.b){
 if(![0,1].includes(row[1]))continue
 if(row[0]===900001||historic[row[0]]){
  const p=row[4]
  for(let j=0;j<p.length;j+=2)reserve(p[j],p[j+1],10.72)
 }
}
for(let p of places)reserve(p.x,p.z,3.54)
for(let [x,z] of d.i)reserve(x,z,12.817)
const data=[],reason={}
const reject=k=>reason[k]=(reason[k]||0)+1
const corridors=[]
if(north)northernWalks(g,(x,z,X,Z)=>corridors.push([x,z,X,Z]))
const grass=(x,z)=>[0,7].includes(g.skin(x,z))&&(!north||g.stream.depth(x,z)<.006)
const clear=(x,z,r)=>{
 for(let [a,b,c] of city.get(cell(x,z))||[])if((x-a)**2+(z-b)**2<(c+r)**2)return false
 return true
}
for(let [x,z,r,h] of q){
 if(north){
  if(z>=edge||x< -653||x>953||z< -935){reject('bounds');continue}
  if(g.stream.distance(x,z)<r+1.932||overCreek(x,z,r+.631)||railroad.contains(x,z,r+.624)){
   reject('crossing');continue
  }
  const conflict=corridors.some(([u,v,U,V])=>{
   if(x<min(u,U)-4||x>max(u,U)+4||z<min(v,V)-4||z>max(v,V)+4)return false
   const [a,b]=projectToSegment(x,z,u,v,U,V)
   return (x-a)**2+(z-b)**2<(r+.607)**2
  })
  if(conflict){reject('pedestrian');continue}
  // The park planting and the ball fields use their own survey.
  if(x> -286&&x< -141&&z< -588&&z> -761||x> -302&&x< -185&&z> -606&&z< -331){
   reject('parks');continue
  }
 }else if(x< -584||z<edge||x>884||z>1453){reject('bounds');continue}
 if(!grass(x,z)||!clear(x,z,.36)){reject('corners');continue}
 if(g.inside(x,z)||g.occupied(x,z,.136)){reject('built');continue}
 const clearance=pathDistance(round(x*8)/8,round(z*8)/8)
 if(clearance<.363){reject('garden walk');continue}
 let rim=min(r,clearance-.067)
 for(let j=0;j<8;j++){
  const X=cos(j*Math.PI*.25),Z=sin(j*Math.PI*.25)
  for(let i=1;i<=3;i++)if(!grass(x+X*r*i/3,z+Z*r*i/3)){
   rim=min(rim,(i-.37)*r/3)
   break
  }
 }
 if(rim<.239){reject('walk');continue}
 r=max(.29,rim*.962)
 if(r<.39&&h>1.6){reject('post');continue}
 h=min(h,r*3.316)
 data.push(round(x*8),round(z*8),round(r*100)*1000+round(h*100))
}
console.log(data.length/3,'valid',reason)
let fresh=load('geo/world.json')
const keep=retained(fresh)
fresh.shrub=north?keep.concat(data):data.concat(keep)
// Preserve the numerical serialization of the other layers, including
// the survey's signed zeroes and the encoded channel data.
const original=readFileSync('geo/world.json','utf8')
const old=/"shrub":\[[\d,\s-]*\]/
const updated=old.test(original)?original.replace(old,()=>'"shrub":'+JSON.stringify(fresh.shrub)):JSON.stringify(fresh)
writeFileSync('geo/world.json',updated)
