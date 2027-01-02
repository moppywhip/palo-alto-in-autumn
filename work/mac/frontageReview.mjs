// A street-level reference is separate from a laser-fitted roof, a custom
// mesh, or a successful trip to the door. This index is for local review.
import {readFileSync,writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {edge} from '../src/mesh.js'
import {records} from '../references/frontages.mjs'

export const labels={
 front:'Front photo compared',
 partial:'Partial view',
 historical:'Older photo only',
 screened:'Front obscured',
 unlogged:'No street check logged',
 changed:'Front changed since review'
}

const elevation=face=>Array.isArray(face)&&face.length===3&&face.every(Number.isFinite)
export function indexOfChecks(rows){
 const checks=new Map()
 for(const r of rows){
  if(checks.has(r.id))throw Error('Duplicate elevation '+r.id)
  if(!['front','partial','historical','screened'].includes(r.status)||
    !Number.isSafeInteger(r.id)||!elevation(r.face)||
    (r.modeledFace!==undefined&&!elevation(r.modeledFace))||
    !r.observed||!r.unknown||!r.notes||(r.url!==null&&new URL(r.url).protocol!=='https:'))
   throw Error('Incomplete evidence for '+r.id)
  checks.set(r.id,r)
 }
 return checks
}
const checks=indexOfChecks(records)

// Review the raw street edge and a deliberately redrawn wall separately.
// Accepting either at runtime could silently restore a demolished house.
export function streetCheck(row,index=checks){return compare(row,index,false)}
export function modeledStreetCheck(row,index=checks){return compare(row,index,true)}
function compare(row,index,modeled){
 const item=index.get(row[0])
 if(!item)return {status:'unlogged',label:labels.unlogged}
 const f=edge(row[4],row[5]),[x,z,angle]=modeled&&item.modeledFace||item.face
 const same=Math.hypot(f.cx-x,f.cz-z)<.25&&Math.cos(f.a-angle)>.999
 const status=same?item.status:'changed'
 return {...item,status,label:labels[status]}
}

// Group likely frontages for review. A road name here is a camera hint,
// never an assigned address. Project the outward normal to the street
// instead of collecting the nearest rear alley around a corner.
export function streetSegments(roads){
 const segments=[]
 for(const [street,half,,,kind,,points] of roads){
  if(!street||kind===4)continue
  for(let i=2;i<points.length;i+=2){
   const x=points[i-2],z=points[i-1],dx=points[i]-x,dz=points[i+1]-z
   const length=Math.hypot(dx,dz)
   if(length>.1)segments.push({street,x,z,dx,dz,half,length})
  }
 }
 return segments
}

export function facingStreet(row,segments){
 const {cx,cz,a}=edge(row[4],row[5])
 return facingRoad(cx,cz,a,row[6],segments)?.street??null
}

export function facingRoad(cx,cz,a,setback,segments){
 const u=-Math.sin(a),v=Math.cos(a)
 let nearest=null
 for(const {street,x,z,dx,dz,half,length} of segments){
  const det=u*dz-v*dx
  if(Math.abs(det)<.52*length)continue
  const t=((x-cx)*v-(z-cz)*u)/det
  if(t<0||t>1)continue
  const distance=((x-cx)*dz-(z-cz)*dx)/det
  if(distance<0||distance>Math.min(65,Math.max(23,setback+half+10)))continue
  if(nearest&&distance>=nearest.distance)continue
  nearest={street,distance,half}
 }
 return nearest
}

export function survey(data,{near=null,range=45,street=null}={}){
 const roads=streetSegments(data.r)
 const anchor=near===null?null:data.b.find(b=>b[0]===near)
 if(near!==null&&!anchor)throw Error('No survey record '+near)
 if(!Number.isFinite(range)||range<=0)throw Error('Expected a positive radius in metres')
 const center=anchor&&edge(anchor[4],anchor[5])
 const results=[]
 for(const row of data.b){
  const {cx,cz}=edge(row[4],row[5])
  const distance=center?Math.hypot(cx-center.cx,cz-center.cz):null
  if(distance!==null&&distance>range)continue
  const likelyStreet=facingStreet(row,roads)
  if(street&&likelyStreet?.toLowerCase()!==street.toLowerCase())continue
  results.push({id:row[0],kind:row[1],fittedRoof:!!row[10],likelyStreet,
   position:[cx,cz],distance,check:streetCheck(row)})
 }
 return results.sort((a,b)=>center?a.distance-b.distance:
  (a.likelyStreet||'').localeCompare(b.likelyStreet||'')||
  a.position[1]-b.position[1]||a.position[0]-b.position[0])
}

export function alongStreet(data,ids,radius){
 const result=new Set(ids)
 for(const id of ids){
  const near=survey(data,{near:id,range:radius})
  const name=near[0].likelyStreet
  if(!name)throw Error('No street facing building '+id)
  for(const b of near)if(b.likelyStreet===name)result.add(b.id)
 }
 return [...result]
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const args=process.argv.slice(2),options={}
 let output
 while(args.length){
  const arg=args.shift(),value=args.shift()
  if(!value)throw Error('Missing value after '+arg)
  if(arg==='--street')options.street=value
  else if(arg==='--near')options.near=Number(value)
  else if(arg==='--radius')options.range=Number(value)
  else if(arg==='--out')output=value
  else throw Error('Expected --street, --near, --radius or --out')
 }
 const data=JSON.parse(readFileSync('geo/world.json','utf8'))
 const list=survey(data,options)
 if(!list.length)throw Error('No matching frontages')
 if(output)writeFileSync(output,JSON.stringify(list,null,1)+'\n')
 if(options.street||options.near!==undefined)for(const b of list){
  console.log(b.id,b.likelyStreet||'Unassigned','·',b.fittedRoof?'roof fit':'outline',
   '·',b.check.label,b.check.unknown?'· '+b.check.unknown:'')
 }
 const total=status=>list.filter(b=>b.check.status===status).length
 console.log(list.length,'city survey records,',list.filter(b=>b.fittedRoof).length,'with a fitted roof')
 for(const [status,label] of Object.entries(labels))console.log(total(status),label)
}
