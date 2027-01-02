// A street elevation, plan and repeatable eye points from the same survey
// record as the game. Local x runs along the wall. +z points to the street.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {Batch,edge,Frame} from '../src/mesh.js'
import {building} from '../src/block.js'
import {setPrinter} from '../src/atlas.js'
import {connection} from '../src/aprons.js'
import {driveProfile,driveSlab} from '../src/driveways.js'
import {World} from '../src/world.js'
import {surveyHomes} from '../src/homeSurvey.js'
import {localSites} from '../src/localSites.js'
import {surveyGrid,drawHeights} from './frontageHeights.mjs'
import {alongStreet,modeledStreetCheck} from './frontageReview.mjs'
import {drawSheet} from './frontageSheet.mjs'

const {hypot,min,max,abs,atan2}=Math
const round=x=>Math.round(x*1000)/1000

export function axes(row){
 const {cx,cz,a,w}=edge(row[4],row[5])
 if(!Number.isFinite(w)||w<.01)throw Error('Invalid frontage for building '+row[0])
 const f=new Frame(null,cx,cz,a)
 const world=(x,z)=>[cx+f.u*x-f.v*z,cz+f.v*x+f.u*z]
 const local=(x,z)=>[(x-cx)*f.u+(z-cz)*f.v,(z-cz)*f.u-(x-cx)*f.v]
 function outline(p){
  const out=[]
  for(let i=0;i<p.length;i+=2)out.push(local(p[i],p[i+1]))
  return out
 }
 return {world,local,outline,width:w,origin:[cx,cz],angle:a}
}

// Pitches are stored in the fitted roof's own horizontal basis, which
// can be almost perpendicular to the parcel or the selected street.
export function roofHeights(row,f){
 if(!row[10])return []
 const [x,z,vertices,faces]=row[10],q=new Frame(null,x,z,row[9][0])
 const points=[]
 for(let i=0;i<vertices.length;i+=3){
  const [u,h,v]=q.p(vertices[i]/1000,vertices[i+2]/1000,vertices[i+1]/1000)
  points.push([...f.local(u,v),h])
 }
 return faces.map(([,,...loops])=>loops.map(loop=>loop.map(i=>points[i])))
}

function section(nav,f,x){
 const runs=[]
 for(let i=0;i<=500;i++){
  const z=i*.1,[u,v]=f.world(x,z),kind=nav.skin(u,v)
  let last=runs.at(-1)
  if(!last||last.kind!==kind){
   if(last&&last.kind===1&&z-last.start>=2)break
   last={kind,start:z,end:z}
   runs.push(last)
  }
  last.end=z+.1
 }
 return runs
}

function viewpoints(nav,f,aim,trees,road,walk,side){
 const [a,b,high]=aim
 // Search on the street and public walk. Avoid putting the eye in a
 // parked car or directly behind a trunk. Keep the view nearly frontal.
 function choose(x,z,type,depth){
  let pose,score=Infinity
  for(let d=0;d<=depth;d+=.34)for(const dir of [1,-1])for(let i=0;i<23;i++){
   const u=x+(i%2?-1:1)*Math.ceil(i/2)*.39,v=z+d*dir
   const dx=a-u,dz=b-v,L=hypot(dx,dz)
   let cost=abs(x-u)+d*.6
   if(cost>=score||L<.7)continue
   const [X,Z]=f.world(u,v)
   if(nav.skin(X,Z)!==type||nav.occupied(X,Z,.31)||nav.inside(X,Z))continue
   for(const [p,q,,,radius] of trees){
    const t=((p-u)*dx+(q-v)*dz)/(L*L)
    if(t<0||t>1)continue
    const offset=hypot(p-u-t*dx,q-v-t*dz)
    cost+=max(0,1.36+radius-offset)*5
   }
   if(cost<score){
    const y=nav.height(X,Z)+1.63,[A,B]=f.world(a,b)
    score=cost
    pose=[X,Z,atan2(B-Z,A-X),atan2(high-y,L),y]
   }
  }
  return pose
 }
 const views={}
 if(road){
  const z=(road.start+road.end)*.5
  views.street=choose(a,z,1,(road.end-road.start)*.48)
 }
 if(walk){
  const z=(walk.start+walk.end)*.5
  views.walk=choose(a,z,2,.68)
  views.return=choose(a+side*max(5.2,f.width*.73),z,2,1.38)
 }
 return Object.fromEntries(Object.entries(views).filter(([,p])=>p))
}

export function inspect(world,row){
 const {nav:g,data}=world,f=axes(row),id=row[0]
 const outline=f.outline(row[4]),xs=outline.map(p=>p[0]),zs=outline.map(p=>p[1])
 const lo=min(...xs),hi=max(...xs),back=min(...zs),center=(lo+hi)/2
 const cross=section(g,f,0),road=cross.find(s=>s.kind===1&&s.end-s.start>2)
 const walk=cross.filter(s=>s.kind===2&&s.start<(road?.start??50)).at(-1)
 const front=(road?.end??walk?.end??14)+4
 const span=max(34,hi-lo+17,front-back+4)
 const extent=[center-span/2,front-span,center+span/2,front]
 const [x,z]=f.world(center,front-span/2)
 const close=(a,b,r=0)=>abs(a-x)<span*.72+r&&abs(b-z)<span*.72+r
 const nearby=data.b.filter(r=>r[0]!==id&&close(r[4][0],r[4][1],30))
 const neighbors=nearby.map(r=>[r[0],f.outline(r[4])])
 const trees=data.t.filter(t=>close(t[0],t[1],t[4])).map(t=>
  [...f.local(t[0],t[1]),t[3],t[4],t[5]*.5,t[6]])
 const aprons=g.aprons.filter(([a,b])=>close(a,b)).map(([a,b,u,v,w,len,taper,k])=>{
  const p=(t,d)=>f.local(a+t*u-d*v,b+t*v+d*u)
  return [k,[p(-w,0),p(w,0),p(w-taper,len),p(taper-w,len)]]
 })
 const driveways=[]
 for(const r of [row,...nearby]){
  const plot=r[11]?.[2],drive=plot?.[3]
  if(!drive)continue
  const [u,d]=drive,slab=driveSlab(driveProfile(drive,r[6],plot[0]),d,connection(drive))
  if(!slab)continue
  const {world:point}=axes(r)
  driveways.push([r[0],[-d,slab.length-d].map(v=>f.local(...point(u,v)))])
 }
 const drive=row[11]?.[2]?.[3]
 const roof=roofHeights(row,f)
 const apex=roof.length?max(...roof.flat(2).map(p=>p[2])):row[2]+row[3]
 const target=[center,max(...zs)*.68,min(4.2,max(1.8,apex*.397))]
 const views=viewpoints(g,f,target,trees,road,walk,drive?.[0]<0?-1:1)
 const path=[]
 // Sample the real nav floor and the collision envelope. The section
 // passes through the wall midpoint, which need not be the front door.
 for(let i=0;i<=Math.ceil((road?.start??front)*10);i++){
  const z=i*.1,[a,b]=f.world(0,z)
  path.push([z,g.floor({x:a,z:b}),g.occupied(a,b,.286)||g.inside(a,b)])
 }
 const counts=[]
 let mesh
 for(const level of [0,1,2]){
  mesh=new Batch()
  mesh.growth=[]
  mesh.unsurveyed=[]
  mesh.surveyed=true
  building(mesh,row,level)
  if(!mesh.v.subarray(0,5*mesh.vi).every(Number.isFinite))throw Error('Invalid geometry at '+id)
  counts.push(mesh.ii/3)
 }
 const source=surveyHomes.has(id)||localSites[id]?'Site drawing':roof.length?'Fitted roof':'Outline'
 const report={id,source,streetCheck:modeledStreetCheck(row),origin:f.origin,angle:f.angle,front:row[5],width:f.width,outline,extent,
  neighbors,trees,aprons,drive,driveways,roof,apex,counts,cross,path,views}
 return {report,f,mesh}
}

export function describe(world,ids,folder,grid=null){
 const rows=ids.map(id=>{
  const r=world.data.b.find(a=>a[0]===id)
  if(!r)throw Error('Building '+id+' is missing from the city survey')
  return r
 })
 mkdirSync(folder,{recursive:true})
 const views={}
 for(const row of rows){
  const item=inspect(world,row),{report:r}=item,base='b'+r.id
  const plan=drawSheet(world,item)
  writeFileSync(join(folder,base+'-plan.png'),plan)
  if(grid){
   const {summary,image}=drawHeights(grid,item)
   r.heightCheck=summary
   writeFileSync(join(folder,base+'-heights.png'),image)
  }
  const json=JSON.stringify(r,(_,v)=>typeof v==='number'?round(v):v,1)
  writeFileSync(join(folder,base+'.json'),json+'\n')
  for(const [label,pose] of Object.entries(r.views))views[base+'-'+label]=pose
 }
 return views
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const [folder,...ids]=process.argv.slice(2)
 let grid=null
 if(ids[0]==='--heights'){
  const [,path]=ids.splice(0,2)
  grid=surveyGrid(JSON.parse(readFileSync(path,'utf8')))
 }
 const range=ids[0]==='--neighbors'?Number(ids.splice(0,2)[1]):null
 if(!folder||!ids.length||ids.some(id=>!/^\d{1,10}$/.test(id)))
  throw Error('Expected a destination and numeric building IDs')
 setPrinter(()=>[0,0,1,1])
 const data=JSON.parse(readFileSync('geo/world.json','utf8'))
 const selected=range===null?ids.map(Number):alongStreet(data,ids.map(Number),range)
 const views=describe(new World(data),selected,folder,grid)
 process.stdout.write(JSON.stringify(views))
}
