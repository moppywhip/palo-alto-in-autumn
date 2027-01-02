// Bake the long view once from the same lowest-detail geometry that the
// walker streams. Preserve large wall and roof faces, taller roof trim,
// road surfaces and window courses. Sub-pixel details need no texture atlas.
// This mesh only draws behind the ordinary fully lit street for each preset.
import './useCampus.mjs'
import {connected,campusOutline} from '../src/campusBoundary.js'
import {atAvenue} from '../src/stanfordCenter/avenues.js'
import {writeFileSync,readFileSync} from 'node:fs'
import {setPrinter} from '../src/atlas.js'
import {hoover,stanfordStadium} from './campusView.mjs'
import {Batch,inside} from '../src/mesh.js'
import {World} from '../src/world.js'
import {rng,M} from '../src/palette.js'
import {firstMeasured} from '../src/avenueSurvey.js'
import {plantedModel} from '../src/forest.js'
import {replacedRoof} from './horizon.mjs'
import {southernMargin,senecaMargin} from '../src/oldPaloAltoBounds.js'
setPrinter(()=>[0,0,1,1])
const world=new World(JSON.parse(readFileSync('geo/world.json')))
const blocks=new Map()
function section(x,z){
 const k=Math.floor(x/128)*128,v=Math.floor(z/128)*128,id=k+v*1e4
 if(!blocks.has(id))blocks.set(id,{x:k+64,z:v+64,vertices:[],indices:[],max:0})
 return blocks.get(id)
}
// Four words per vertex. Local x/z at 4 cm scale, y at 5mm. Each block has
// its own centre to avoid visibly quantizing the survey near the map edges.
function point(c,x,y,z,nx,ny,nz,r,g,b,tag,ao){
 let u=x-c.x,v=z-c.z
 let radius=u*u+y*y+v*v
 if(radius>c.max)c.max=radius
 if(Math.abs(u)>1310.67||Math.abs(v)>1310.67||Math.abs(y)>163.83)throw new Error('Extent '+[x,y,z,c.x,c.z])
 let a=c.vertices,k=a.length>>2
 a.push((Math.round(u*25)&65535)|(Math.round(y*200)<<16),
        (Math.round(v*25)&65535)|(tag<<16)|(ao<<24),
        (nx&255)|((ny&255)<<8)|((nz&255)<<16),
        r|(g<<8)|(b<<16)|(outside?1<<24:0))
 return k
}
let outside=false
let facets=0
const transparent=new Set([M.SHADOW,M.FENCE,M.FLOWER,M.WEED,M.LITTER,M.SIGN,M.GLINT,M.POSTER])
function mesh(b,x,z){
 const v=b.v,group=section(x,z)
 const ids=new Int32Array(b.vi).fill(-1)
 function vert(k){
  if(ids[k]!==-1)return ids[k]
  let h=k*4,l=k*5
  return ids[k]=point(group,v[l],v[l+1],v[l+2],b.n[h],b.n[h+1],b.n[h+2],b.c[h],b.c[h+1],b.c[h+2],b.n[h+3],b.c[h+3])
 }
 for(let i=0;i<b.ii;i+=3){
  let s=b.i[i],t=b.i[i+1],u=b.i[i+2],kind=b.n[s*4+3]
  if(transparent.has(kind)||kind>=M.LEAF&&kind<=M.RED)continue
  let p=s*5,q=t*5,r=u*5
  let a=v[q]-v[p],h=v[q+1]-v[p+1],d=v[q+2]-v[p+2]
  let x=v[r]-v[p],y=v[r+1]-v[p+1],z=v[r+2]-v[p+2]
  let area4=(h*z-d*y)**2+(d*x-a*z)**2+(a*y-h*x)**2
  let high=Math.max(v[p+1],v[q+1],v[r+1])
  if(!outside&&area4<(high>14?.22:high>2.4?1.6:12.25))continue
  group.indices.push(vert(s),vert(t),vert(u))
  facets++
 }
}

for(let cell of world.blocks.values())mesh(world.emit(cell,0),cell.x,cell.z)

// Render the corresponding native tree silhouette at long distances.
// Six rows preserve the measured crown displacement and asymmetric outline.
// The mesh stores the kind/variant, transverse radii and UV along with
// each root-relative height. The app photographs these same model variants
// into a texture array at launch, before the first game frame.
let crowns=0
function tree(x,z,y,h,w,color,model,flip,u=0,v=0,knots=[0,0,0,0],measured=false,pruned=false){
 let g=section(x,z),n=outside?3:5
 const first=g.indices.length
 for(let i=0;i<=n;i++)for(let s of [-1,1]){
  let t=i/n,rise=16.5*t-.5
  let q=Math.max(0,Math.min(1,(rise-1.8)/6.6))
  let yy=y+rise*h
  if(pruned){
   // Match pathCrownLift in Uniform.inc along the distant silhouette.
   const f=Math.max(0,Math.min(1,(rise-.075)/2.41))
   yy+=(2.58+.82*(h-.3)-2.485*h)*(14-rise)/11.515*f*f*(3-2*f)
  }else if(!measured)yy+=Math.min(4.04*Math.max(-.644,1-h),3.48*h-.239)*Math.min(1,t*4,(1-t)*2.21)
  let X=x+u*q,Z=z+v*q
  // Ordinary silhouettes use signed x to mirror a shared texture. For
  // registered trees use the whole byte and store high bits in |side|.
  const code=measured?model&255:flip?-1-model:model
  const side=measured?s*(1+(model>>8)):s
  let k=point(g,X,yy,Z,code,side,Math.round(t*126),color>>16,(color>>8)&255,color&255,127,Math.max(1,Math.min(255,Math.round(w*82))))
  // Encode the low-frequency lobe harmonics in horizontal silhouette.
  if(measured)g.vertices[k*4+2]|=128<<24
  else g.vertices[k*4+2]|=(Math.round(Math.max(-.48,Math.min(.48,knots[0]+s*knots[2]))*127)&255)<<24
  if(i&&s===1)g.indices.push(k-3,k-2,k,k-3,k,k-1)
 }
 if(g.indices.length-first!==6*n)throw new Error('Tree indices')
 g.max=Math.max(g.max,(Math.hypot(x-g.x,z-g.z)+w*12+Math.hypot(u,v))**2+(y+h*16)**2)
 crowns++
}
for(const t of world.data.t){
 const [x,z,k,j,angle,h,w,color,,,u,v,stem,root,...knots]=plantedModel(t,world.nav.height(t[0],t[1]))
 if(h*14<4.75)continue
 if(j>=firstMeasured)tree(x,z,root,h,w,color,j-firstMeasured,false,u,v,knots,true)
 else tree(x,z,root,h,w,color,k*6+j,Math.cos(angle)<0,u,v,knots,false,stem<0)
}
outside=true
// The old county horizon includes roofs and trees west of the original
// playable rectangle. These fade in at only 28 m and would occlude the
// glass pavilion, flowering courts and garage with a second silhouette.
const surveyed=(x,z)=>atAvenue(x,z)||(connected&&x< -368&&inside(x,z,campusOutline))
const southern=world.data.oldPaloAlto
const replaced=replacedRoof(world.data)
if(!connected){
 mesh(hoover(),-1716,886)
 mesh(stanfordStadium(),-790,823)
}
const {roofs,trees,ground}=JSON.parse(readFileSync('assets/outlook.json'))
// Keep only surveyed footprints with laser returns inside them. The
// precise exterior finish is unknown beyond the walking area.
const batch=new Batch(192)
for(const [id,y,H,p] of roofs){
 const x=p[0],z=p[1],r=rng(id)
 if(surveyed(x,z)||replaced(id,p))continue
 const tile=x< -1030&&z>120&&z<1560
 const color=r.pick(tile?[0xbf775b,0xc36d51,0xa86549]:[0x716960,0xa69887,0x918781,0x857265])
 batch.vi=batch.ii=0
 batch.poly([p],y+H,color,M.ROOF)
 const plaster=r.pick([0xb9ae98,0xd2bca0,0xc9bcaf,0xb3a189])
 for(let j=0;j<p.length;j+=2){
  let k=(j+2)%p.length,u=p[j],w=p[j+1],U=p[k],W=p[k+1]
  if(Math.hypot(u-U,w-W)<.15)continue
  batch.quad([u,y-4,w],[U,y-4,W],[U,y+H,W],[u,y+H,w],plaster)
 }
 mesh(batch,x,z)
}
// A low undulating skirt prevents daylight leaking through gaps under
// the distant building outlines. Keep the existing street surfaces free.
const [x0,z0,step,Y]=ground,margin=(x,z)=>Math.hypot(Math.max(0,x-884,-584-x),Math.max(0,z-1453,-863-z))
for(let j=0;j+1<Y.length;j++)for(let i=0;i+1<Y[j].length;i++){
 const x=x0+i*step,z=z0+j*step
 const cx=x+step/2,cz=z+step/2
 if(margin(cx,cz)<72||surveyed(cx,cz)||southern&&southernMargin(cx,cz)<72||world.data.seneca&&senecaMargin(cx,cz)<72)continue
 const p=(a,b)=>[x+a*step,Y[j+b][i+a]-2.5,z+b*step]
 batch.vi=batch.ii=0
 batch.quad(p(0,0),p(0,1),p(1,1),p(1,0),0x837d5e,0,[0,1,0])
 mesh(batch,x,z)
}
for(let j=0;j<trees.length;j+=4){
 let x=trees[j]/10,z=trees[j+1]/10,y=trees[j+2]/10,H=trees[j+3]/10
 if(surveyed(x,z)||southern&&southernMargin(x,z)<12||world.data.seneca&&senecaMargin(x,z)<75)continue
 let r=rng(x-z*18.732),hue=r.pick([0x3b5839,0x5f713e,0x868243,0x48553c,0x445e3d,0x6d7735,0x9f7135,0x5e6d38])
 const R=Math.min(H*.435,9.33)*r.b(.72,1.21)
 const kind=(H>25&&r()>.37)?4:r.pick([3,5,8,11,12,16,17])
 tree(x,z,y,H/14,R/6,hue,kind*6+(r()*3|0),r()<.5)
}
const tiles=[...blocks.values()].filter(b=>b.indices.length)
const table=Buffer.alloc(16+32*tiles.length)
const records=[],indices=[]
let count=0,start=0
for(let i=0;i<tiles.length;i++){
 let g=tiles[i],o=16+32*i
 table.writeFloatLE(g.x,o);table.writeFloatLE(g.z,o+4);table.writeFloatLE(Math.sqrt(g.max)+.1,o+8)
 table.writeUInt32LE(start,o+12);table.writeUInt32LE(g.indices.length,o+16)
 records.push(Buffer.from(new Int32Array(g.vertices).buffer))
 indices.push(Buffer.from(Uint32Array.from(g.indices,t=>t+count).buffer))
 count+=g.vertices.length/4;start+=g.indices.length
}
table.write('VIEW')
table.writeUInt32LE(tiles.length,4);table.writeUInt32LE(count,8);table.writeUInt32LE(start,12)
const scene=Buffer.concat([table,...records,...indices])
writeFileSync((process.env.AUTUMN_READY||'build/ready')+'/vista.mesh',scene)
console.log('Long view',{cells:tiles.length,buildingsAndGround:facets,crowns,triangles:start/3,vertices:count,bytes:scene.length})
