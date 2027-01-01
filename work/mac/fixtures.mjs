import {Z} from '../src/zolaPlan.js'
import {studio} from '../src/university499Plan.js'
import {center,redwood} from '../src/avenidasPlan.js'
import {catTown} from '../src/calAshCatPlan.js'
import {teaRoom} from '../src/calOxfordCambridgePlan.js'
import {marketRoom} from '../src/calOxfordMarketPlan.js'
import {terraceRoom} from '../src/calWellesleyLibraryPlan.js'
import {odoriRoom} from '../src/calOxfordOdoriPlan.js'
import {jackRoom} from '../src/calOxfordJackPlan.js'
import {starRoom} from '../src/calWestGrantStarPlan.js'
import {pro} from '../src/proPlan.js'
import {glasses} from '../src/flagshipPlan.js'
import {garage} from '../src/garagePlan.js'
import {ramona530} from '../src/ramona530Plan.js'
import {tastingAreas} from '../src/ramona520Plan.js'
// Store the authored lamp coordinates and the lookup together in a
// binary resource. Coordinates come from the same plans as the lamp geometry.
// Each floor cell sees only lights whose radius intersects its footprint.
import {osteriaZones} from '../src/osteriaPlan.js'
import {ramonaWing} from '../src/cardinalRamonaPlan.js'
import {hamiltonWing} from '../src/cardinalHamiltonPlan.js'
import {forestRooms,courtBread} from '../src/emersonForestPlan.js'
import {meyRooms} from '../src/emersonMeyPlan.js'
import {hallZones} from '../src/cardinalPlan.js'
import {tavPlan} from '../src/tavernaPlan.js'
import {officeLamps} from '../src/emersonOffices.js'
import {shops548} from '../src/emerson548Plan.js'
import {towerZones} from '../src/towerStudyPlan.js'
import {terrace} from '../src/presidentRoofPlan.js'
import {room200} from '../src/hamilton200Plan.js'
import {eyeRoom} from '../src/hamilton220Plan.js'
import {salon,lobby} from '../src/university530Plan.js'
import {juice} from '../src/university508Plan.js'
import {barber} from '../src/presidentRetailPlan.js'
import {graduate} from '../src/graduatePlan.js'
import {finalShops} from '../src/university468Plan.js'
import {westPair} from '../src/university460Plan.js'
import {twoRestaurants} from '../src/university444Plan.js'
import {valley} from '../src/university452Plan.js'
import {sweetZones} from '../src/university436Plan.js'
import {showroom} from '../src/university432Plan.js'
import {willows} from '../src/willowsPlan.js'
import {lights271} from '../src/unionTables.js'
import {pavilionLights} from '../src/unionOutside.js'
import {bakeryZones} from '../src/bakeryPlan.js'
import {wildLights,gardenLights} from '../src/wildPlan.js'
import {grillLights} from '../src/villageRoadsidePlan.js'
import {valleyLights} from '../src/villageValleyPlan.js'
import {coastalLights} from '../src/villageCoastalPlan.js'
import {roohPlan} from '../src/university473Plan.js'
import {taste} from '../src/university423Plan.js'
import {optician} from '../src/university415Plan.js'
import {theatreZones} from '../src/uniTheatreWalkPlan.js'
import {mealZones} from '../src/university403Plan.js'
import {venetiaZones} from '../src/venetiaPlan.js'
import {patioZones} from '../src/patioPlan.js'
import {evvia,evviaLights} from '../src/evviaPlan.js'
import {steam,steamFrame} from '../src/steamPlan.js'

const steamLights=[]
function put(x,y,d,r,k,c){
 steamLights.push([...steamFrame(null).p(x,y,-d),r,k,c])
}
for(let i=-1;i<=1;i++)put(i*1.884,2.944,1.187,3.23,.386,0xffddab)
for(let j=0;j<7;j++)put(-2.211,2.828+Math.sin(j*2.89)*.207,3.551+1.726*j,2.89,.384,0xffce8a)
for(let j=0;j<6;j++)put(2.723,3.403,3.528+j*1.813,3.332,.354,0xffdfab)
for(let j=0;j<6;j++)put(-1.291+j*.739,2.093,15.524,1.938,.172,0xffdbac)
for(let j=0;j<5;j++)for(let s of [-1,1])put(s*1.002,4.551,3.292+j*1.462,4.341,.348,0xffe4c4)

export const venues=[
 {plan:evvia,lights:evviaLights,top:3.612,width:evvia.half,depth:evvia.depth},
 {plan:steam,lights:steamLights,top:4.81,width:steam.half,depth:18.006},
 ...[...patioZones,...theatreZones,...mealZones,optician,...venetiaZones,taste,roohPlan,showroom,...sweetZones,...twoRestaurants,valley,...westPair,...finalShops,barber,juice,salon,lobby,room200,eyeRoom,graduate,terrace,willows,...towerZones,grillLights,...coastalLights,...valleyLights,lights271,pavilionLights,wildLights,gardenLights,...bakeryZones,...shops548,...officeLamps,tavPlan,...forestRooms,...meyRooms,courtBread,...hallZones,...hamiltonWing,...ramonaWing,...osteriaZones,...tastingAreas,...ramona530,center,redwood,pro,glasses,garage,studio,Z,catTown,jackRoom,starRoom,terraceRoom,odoriRoom,marketRoom,teaRoom].map(plan=>({plan,lights:plan.lights,top:plan.ceiling,width:plan.half,depth:plan.depth}))
]
// Local x increases along the storefront, d toward the rear. Keep the
// bottom plane at floor level and soften the drop at the outer walls.
export function local({x,z,a=0},X,Z){
 const u=Math.cos(a),v=Math.sin(a)
 return [(X-x)*u+(Z-z)*v,(X-x)*v-(Z-z)*u]
}
export function cells({plan,width,depth,lights},pitch=1.25){
 const w=Math.ceil(2*width/pitch),h=Math.ceil(depth/pitch)
 const refs=[],rows=[],bins=Array.from({length:w*h},()=>[])
 // Large department stores have thousands of sources. Splat each
 // fixture into its bounding cells, preserving authored light order.
 for(const [k,[X,,Z,radius]] of lights.entries()){
  const [x,y]=local(plan,X,Z),r=radius+.002
  const a=Math.max(0,Math.ceil((x+width-r)/pitch)-1),b=Math.min(w-1,Math.floor((x+width+r)/pitch))
  const c=Math.max(0,Math.ceil((y-r)/pitch)-1),d=Math.min(h-1,Math.floor((y+r)/pitch))
  for(let j=c;j<=d;j++)for(let i=a;i<=b;i++){
   const x0=i*pitch-width,y0=j*pitch
   const dx=Math.max(0,x0-x,x-x0-pitch),dy=Math.max(0,y0-y,y-y0-pitch)
   if(dx*dx+dy*dy<=r*r)bins[j*w+i].push(k)
  }
 }
 for(const bin of bins){
  rows.push([refs.length,bin.length])
  for(const i of bin)refs.push(i)
 }
 return {w,h,refs,rows,pitch}
}

// Rectangular bounds alone let a concave room claim its neighbour's
// fixtures. Classify uniform cells once. Only cells touching an actual
// lease edge need the more expensive polygon lookup in the shader.
function coverage(room,w,h,pitch,masks,rings){
 const {plan,width,depth,footprint}=room
 const P=footprint?.outline
 let area=0
 if(P)for(let i=0,j=P.length-2;i<P.length;j=i,i+=2)
  area+=P[i]*P[j+1]-P[j]*P[i+1]
 if(!P||Math.abs(Math.abs(area)*.5-2*width*depth)<.002){
  for(let i=0;i<w*h;i++)masks.push(0)
  return
 }
 if(P.length<6||P.length>512||P.length%2||!P.every(Number.isFinite))
  throw Error('Invalid light footprint for '+plan.name)
 rings.push(P)
 const u=Math.cos(plan.a),v=Math.sin(plan.a)
 const margin=(Math.SQRT1_2*pitch+.166)**2
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const a=pitch*(i+.5)-width,b=pitch*(j+.5)
  const x=plan.x+a*u+b*v,z=plan.z+a*v-b*u
  let code=footprint.contains(x,z)?0:1
  for(let s=0,t=P.length-2;s<P.length;t=s,s+=2){
   const dx=P[t]-P[s],dz=P[t+1]-P[s+1],X=x-P[s],Z=z-P[s+1]
   const k=Math.max(0,Math.min(1,(X*dx+Z*dz)/Math.max(.0000001,dx*dx+dz*dz)))
   if((X-k*dx)**2+(Z-k*dz)**2<=margin){
    code=1+rings.length
    break
   }
  }
  masks.push(code)
 }
}

// Layout of fixtures.bin in little-endian 32-bit words, shared with
// FixtureGrid.hh and Fixtures.metal. Every 16 m outdoor tile references
// just the rooms it touches. Keep the authored priority at overlapping
// boundaries. Per-room 1.25 m cells still select individual lamps.
export function fixtureGrid(rooms=venues){
 const roomData=[],spans=[],keys=[],lamps=[],tiles=new Map(),masks=[],rings=[]
 let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity
 for(const [i,room] of rooms.entries()){
  const {plan,lights,top,width,depth}=room
  const {x,z,y,a=0}=plan
  const c=Math.cos(a),s=Math.sin(a)
  if(![x,z,y,c,s,width,depth,top].every(Number.isFinite)||width<=0||depth<=0||top<=y)
   throw Error('Invalid lighting volume '+plan.name)
  const {w,h,rows,refs,pitch}=cells(room)
  coverage(room,w,h,pitch,masks,rings)
  roomData.push([x,z,c,s,width,depth,y-.072,top,1/pitch,w,h,spans.length/2])
  for(const [offset,len]of rows)spans.push(keys.length+offset,len)
  for(const k of refs)keys.push(lamps.length/8+k)
  for(const [u,v,t,r,k,color,down=0]of lights){
   if(![u,v,t,r,k,color,down].every(Number.isFinite)||down<0||down>1||r<=0||k<0||!Number.isInteger(color))
    throw Error('Invalid lamp in '+plan.name)
   lamps.push(u,v,t,1/(r*r),...[16,8,0].map(j=>k*((color>>j&255)/255)**1.69),down)
  }
  const X=x+.5*s*depth,Z=z-.5*c*depth
  const dx=Math.abs(c)*width+Math.abs(s)*depth*.5+.01,dz=Math.abs(s)*width+Math.abs(c)*depth*.5+.01
  const left=Math.floor((X-dx)/16),right=Math.floor((X+dx)/16)
  const near=Math.floor((Z-dz)/16),far=Math.floor((Z+dz)/16)
  x0=Math.min(x0,left);x1=Math.max(x1,right)
  z0=Math.min(z0,near);z1=Math.max(z1,far)
  for(let u=left;u<=right;u++)for(let v=near;v<=far;v++){
   const tile=u+','+v
   if(!tiles.has(tile))tiles.set(tile,[])
   tiles.get(tile).push(i)
  }
 }
 const cols=x1-x0+1,rows=z1-z0+1
 if(!keys.length||!Number.isSafeInteger(cols*rows)||cols*rows>1048576)throw Error('Invalid lamp grid')
 const bounds=[],refs=[]
 for(let v=z0;v<=z1;v++)for(let u=x0;u<=x1;u++){
  const list=tiles.get(u+','+v)||[]
  bounds.push(refs.length,list.length)
  refs.push(...list)
 }
 const ids=16+bounds.length,volumes=ids+refs.length,cellsAt=volumes+roomData.length*12
 const indices=cellsAt+spans.length,points=indices+keys.length
 const tail=points+lamps.length
 const length=tail+(rings.length?masks.length+rings.reduce((n,v)=>n+1+v.length,0):0)
 const data=new Uint32Array(length),real=new Float32Array(data.buffer)
 data.set([0x50414c31,length,x0,z0,cols,rows,ids,volumes,cellsAt,indices,points,
           roomData.length,lamps.length/8,spans.length/2,keys.length,refs.length])
 data.set(bounds,16);data.set(refs,ids)
 for(const [i,row]of roomData.entries()){
  real.set(row.slice(0,9),volumes+i*12)
  data.set(row.slice(9),volumes+i*12+9)
 }
 data.set(spans,cellsAt);data.set(keys,indices);real.set(lamps,points)
 if(rings.length){
  const offsets=[0,1]
  let at=tail+masks.length
  for(const p of rings){
   offsets.push(at)
   data[at++]=p.length/2
   real.set(p,at)
   at+=p.length
  }
  for(let i=0;i<masks.length;i++)data[tail+i]=offsets[masks[i]]
 }
 return Buffer.from(data.buffer)
}
