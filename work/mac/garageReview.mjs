// Compare rendered garage mouths with the paving on both sides of each
// lot line. A door is evidence in the model, not a claim about the building.
// A short return, shared court or a garden office can need a different fix.
import {readFileSync,writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {parseArgs} from 'node:util'
import {edge} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {setPrinter} from '../src/atlas.js'
import {World} from '../src/world.js'
import {building} from '../src/block.js'
import {GroundSample} from '../src/groundSample.js'
import {facingRoad,streetSegments} from './frontageReview.mjs'

const {abs,hypot,cos,min,round}=Math
const two=x=>(round(x*100)+0)/100
const name=new Map(Object.entries(M).map(([label,m])=>[m,label]))
const roadbed=new Set([M.ROAD,M.CONCRETE,M.STONE,M.BRICK,M.BRICKWALK,M.GRAVEL,
 M.SLATE,M.AGGREGATE,M.HERRINGBONE,M.TRAVERTINE,M.PEBBLE,M.DIAGONAL,M.LIMESTONE])

// Find the closest facing end of a registered slab, even when that slab
// is attached to the main house, or its ramp serves a second driveway.
export function closestHead(door,heads){
 const {x,z,u,v,a}=door
 let best=null,distance=14
 for(const {id,f} of heads){
  const X=f.x-x,Z=f.z-z
  if(abs(X)>distance||abs(Z)>distance||cos(f.a-a)<.84)continue
  const offset=X*u+Z*v,gap=Z*u-X*v
  if(gap< -2.5)continue
  const d=hypot(X,Z)
  if(d>=distance)continue
  best={id,offset:two(offset),gap:two(gap)}
  distance=d
 }
 return best
}

// Ignore the grass between paired wheel strips. Probe both tyres at three
// depths so a sidewalk cutting across a bare yard cannot clear the door.
export function coverage(rows){
 let full=0,covered=0
 for(const pair of rows){
  const n=pair.filter(p=>roadbed.has(p.material)).length
  covered+=n
  if(n===2)full++
 }
 if(full===rows.length)return 'paved'
 return covered?'partial':'bare'
}

export function reviewDoors(world,{near,range=45,street,maxCurb=Infinity,level=1,ids}={}){
 if(!(range>0&&Number.isFinite(range))||!(maxCurb>0))throw Error('Invalid search distance')
 if(![1,2].includes(level))throw Error('Use level 1 or 2 to draw garage doors')
 const anchor=near==null?null:world.data.b.find(row=>row[0]===near)
 if(near!=null&&!anchor)throw Error('Missing survey record '+near)
 const center=anchor&&edge(anchor[4],anchor[5])
 const segments=streetSegments(world.data.r)
 const index=new GroundSample(),doors=[]
 const heads=world.nav.drives.map(({id,f,drive})=>({id,f:f.sub(drive[0],-drive[1])}))
 const b=world.batch
 let owner
 const collect=(q,width)=>{
  const {x,z,a}=q
  if(center&&hypot(center.cx-x,center.cz-z)>range)return
  const road=facingRoad(x,z,a,50,segments)
  if(street&&road?.street.toLowerCase()!==street.toLowerCase())return
  const curb=road?road.distance-road.half:Infinity
  if(curb>maxCurb)return
  const offset=min(.802,width*.31)
  const rows=[.42,1.18,2.05].map(depth=>[-offset,offset].map(side=>{
   const [X,,Z]=q.p(side,0,depth)
   return index.add(X,Z,.31)
  }))
  doors.push({id:owner,street:road?.street??null,curb:road?two(curb):null,
   x:two(x),z:two(z),angle:round(a*1e4)/1e4,width:two(width),head:closestHead(q,heads),rows})
 }
 const old=b.observeGarage,plants=b.growth
 try{
  b.growth=[]
  b.observeGarage=collect
  // Identify the door at the same transform as the rendered panel.
  // A small footprint in the survey alone doesn't imply a garage.
  for(const cell of world.blocks.values())for(const [draw,row] of cell.list){
   if(draw!==building||![0,1,5].includes(row[1]))continue
   owner=row[0]
   if(ids&&!ids.has(owner))continue
   if(center){
    const {cx,cz}=edge(row[4],row[5])
    if(hypot(cx-center.cx,cz-center.cz)>range+cell.extra+105)continue
   }
   b.vi=b.ii=b.growth.length=0
   draw(b,row,level)
  }
  b.observeGarage=undefined
  if(doors.length)for(const cell of world.blocks.values()){
   if(!index.near(cell.x,cell.z,cell.extra+74))continue
   index.include(world.emit(cell,level))
  }
 }finally{
  b.observeGarage=old
  b.growth=plants
 }
 return doors.map(({rows,...door})=>({...door,coverage:coverage(rows),
  tracks:rows.map(pair=>pair.map(p=>name.get(p.material)??'NONE'))}))
  .sort((a,b)=>(a.curb??Infinity)-(b.curb??Infinity)||a.id-b.id)
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const {values}=parseArgs({options:{
  near:{type:'string'},radius:{type:'string'},street:{type:'string'},
  'max-curb':{type:'string'},level:{type:'string'},out:{type:'string'}
 }})
 setPrinter(()=>[0,0,1,1])
 const data=JSON.parse(readFileSync('geo/world.json'))
 const world=new World(data)
 const list=reviewDoors(world,{street:values.street,near:values.near&&Number(values.near),
  range:Number(values.radius??45),maxCurb:Number(values['max-curb']??Infinity),
  level:Number(values.level??1)})
 if(values.out)writeFileSync(values.out,JSON.stringify(list,null,1)+'\n')
 for(const status of ['paved','partial','bare']){
  const group=list.filter(entry=>entry.coverage===status)
  console.log(status,group.length)
 }
 console.log('Closest approaches for review, in metres from the estimated curb')
 console.table(list.filter(row=>row.coverage!=='paved').slice(0,18).map(
  ({id,street,curb,width,head,coverage})=>({id,street,curb,width,coverage,drive:head?.id,gap:head?.gap})))
}
