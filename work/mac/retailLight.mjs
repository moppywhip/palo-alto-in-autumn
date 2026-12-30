// Recessed spots, hanging shades and lit counters. Measure the downward
// emitting patches in the display model once. Stable point samples stay
// at those locations across mesh, shadow and reflection detail changes.
import './useCampus.mjs'
import {campusRooms} from '../src/whitePlaza/bookPlan.js'
import {Batch,bounds} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {setPrinter} from '../src/atlas.js'
import {plan as site} from '../src/stanfordMall/index.js'
import {mallRooms} from '../src/stanfordMall/rooms.js'
import {anthropologieRoom,L1} from '../src/stanfordMall/ddPlan.js'
import {anchors,macysRoom} from '../src/stanfordCenter/anchors.js'
import {atrium} from '../src/stanfordCenter/atrium.js'
import {fixtureGrid,venues} from './fixtures.mjs'
import {writeFileSync,existsSync} from 'node:fs'
import {pathToFileURL} from 'node:url'

function bin(rooms){
 // Min-area rectangle in the orientation of a lease line. A street
 // aligned AABB here would light the shop on the other side of a wall.
 const out=[]
 for(let shop of rooms){
  let p=shop.outline,area=Infinity,box
  for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
   let a=Math.atan2(p[i+1]-p[j+1],p[i]-p[j]),c=Math.cos(a),s=Math.sin(a)
   const ps=[]
   for(let k=0;k<p.length;k+=2)ps.push(p[k]*c+p[k+1]*s,p[k]*s-p[k+1]*c)
   const [l,t,r,b]=bounds(ps)
   if((b-t)*(r-l)>=area-.00001)continue
   area=(b-t)*(r-l)
   const center=.5*(l+r)
   box={name:shop.name,x:center*c+t*s,z:center*s-t*c,a}
   box.half=.5*(r-l)
   box.depth=b-t
  }
  const floors=[shop.grid[6]]
  if(shop===anthropologieRoom)floors.push(L1)
  if(shop===macysRoom)floors.push(shop.grid[6]+atrium.rise)
  const hall=site.halls.find(h=>h.room===shop)
  if(hall&&hall.upper!==shop){
   // A cantilevered sales floor extends over the outdoor arcade.
   // Fit its own footprint before finding lamps and clipping the spill.
   out.push(...bin([hall.upper]))
  }else if(hall)floors.push(...hall.heights.slice(1))
  for(let [j,y]of floors.entries()){
   const top=(floors[j+1]??hall?.heights[j+1]??y+7.6)-.081
   out.push({plan:{...box,y},top,width:box.half,depth:box.depth,shop,lights:[],sources:[],fallback:[]})
  }
 }
 return out
}
function add(r,x,y,z,w,t){
 // A shade can have many faces, a downlight two different glowing
 // rings. Merge them before sampling the light field.
 let p=r.sources.find(a=>Math.abs(a.x-x)<.24&&Math.abs(a.z-z)<.24&&Math.abs(a.y-y)<.27)
 if(!p)r.sources.push(p={x,y,z,w:0,t})
 const k=w/(p.w+w)
 p.x+=k*(x-p.x);p.y+=k*(y-p.y);p.z+=k*(z-p.z);p.t+=k*(t-p.t);p.w+=w
}
export function gather(rooms,{ii,v,c,n,i}){
 for(let j=0;j<ii;j+=3){
  const k=i[j]*4
  if(n[k+3]!==M.GLOW||c[k+1]<123||c[k]<142)continue
  const a=i[j]*5,b=i[j+1]*5,d=i[j+2]*5
  const y=(v[a+1]+v[b+1]+v[d+1])/3
  if(y<1.712||y>17.856)continue
  // Horizontal projected area. Only keep the bottom of a luminaire.
  const area=.5*((v[b]-v[a])*(v[d+2]-v[a+2])-(v[b+2]-v[a+2])*(v[d]-v[a]))
  if(area<.000004||area>1.41)continue
  const x=(v[a]+v[b]+v[d])/3,z=(v[a+2]+v[b+2]+v[d+2])/3
  const room=rooms.find(r=>y>r.plan.y+1.55&&y<r.top&&r.shop.contains(x,z))
  if(room)add(room,x,y,z,area,c[k+2]/c[k])
 }
}
function fit(r){
 const {plan,lights,sources,fallback}=r
 // Distribute existing authored pools over areas lit by concealed
 // coves and uplights. A row of spots takes priority over a broad pool.
 const lamps=sources.filter(p=>p.w>.0018).sort((a,b)=>b.w-a.w)
 const points=[]
 function include(x,y,z,w,t,spacing){
  if(points.some(p=>(x-p.x)**2+(z-p.z)**2<spacing**2))return
  points.push({x,y,z,w,t})
 }
 for(let {x,y,z,w,t}of lamps)include(x,y-.221,z,w,t,2.19)
 for(let [x,z,k]of fallback)include(x,plan.y+3.342,z,.039*k,.824,3.219)
 for(let {x,y,z,w,t}of points){
  let d=Infinity
  for(let q of points)if(q.x!==x||q.z!==z)d=Math.min(d,(x-q.x)**2+(z-q.z)**2)
  const height=y-plan.y
  // Size the beam to reach the work plane in the taller dining rooms.
  // A fixed six metre cut-off left only the fringe at seated height.
  // Keep the same on-axis illuminance by scaling the output with h².
  const extra=Math.min(2.19,Math.max(0,height-3.8))
  const radius=Math.min(6.28,Math.max(3.552,height+1.823+Math.min(.944,d*.038)))+.635*extra
  const k=Math.min(1.483,.245+height*.097+Math.min(.414,w*5.31)+Math.min(.589,d*.0185))
  const blue=Math.round(255*Math.max(.641,Math.min(.974,t+.059)))
  const color=0xff0000+(Math.floor(181+blue*.292)<<8)+blue
  lights.push([x,y,z,radius,k*(1+extra/3.8)**2,color,height>2.74?.83:.349])
 }
 return {plan,top:r.top,width:r.width,depth:r.depth,lights,footprint:r.shop}
}
export function shoppingFixtures(){
 const rooms=bin([...mallRooms,...anchors,...campusRooms])
 const b=new Batch()
 b.growth=[]
 setPrinter(()=>[0,0,1,1])
 for(let [,,draw,value]of site.blocks){
  b.ii=b.vi=b.growth.length=0
  draw(b,value,2)
  gather(rooms,b)
 }
 for(let [x,z,,k]of site.lights){
  const room=rooms.find(r=>r.shop.contains(x,z))
  if(room)room.fallback.push([x,z,k])
 }
 return rooms.map(fit).filter(r=>r.lights.length)
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const path=process.env.AUTUMN_READY||'build/ready'
 const district=existsSync(path+'/campus.bin')?shoppingFixtures():[]
 const grid=fixtureGrid([...venues,...district])
 writeFileSync(path+'/fixtures.bin',grid)
 console.log('Retail lighting',district.length,'floors,',district.reduce((n,r)=>n+r.lights.length,0),'lamps')
}
