// Characteristic precast panels. A dark movement joint runs through
// each shallow apex. The corners are rounded on both faces and are
// open all the way through to the parked cars and lower aisle.
import {M,pi,tint,rng} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {bollard} from './calAshPlan.js'
import {hedge} from './calYaleLots.js'
import {grid} from './calYaleGarageDeck.js'
import {west,east,north,south,upper} from './calYaleGaragePlan.js'

const slate=0x4d493e,weather=0x847763,pebble=0xb6a180,putty=0xc2b59c,inside=0xa48e73
const green=0x225442,white=0xf4f3e7,dark=0x41413d
const cap=upper+1.208
function arch(q,l,width,c,tall=false,side=false){
 const e=width/2,w=e-(tall?.498:Math.min(.478,e*.194)),spring=tall?2.443:2.264
 const h=cap-(side?.008:0)
 const face=side?.094:.109,bk=side?-.249:-.293
 const r=Math.min(.451,w*.306),Y=tall?3.298:3.208
 const corner=[[w,spring]]
 for(let j=1;j<=(l?5:2);j++){
  const a=j*(pi*.442)/(l?5:2)
  corner.push([w-r+r*Math.cos(a),spring+r*Math.sin(a)])
 }
 const outline=[...corner.map(([x,y])=>[-x,y]),[0,Y],...corner.reverse()]
 const p=(x,y)=>q.p(x,y,face),b=(x,y)=>q.p(x,y,bk)
 const fill=(x,y,X,h2)=>{
  q.b.quad(p(x,y),p(X,h2),p(X,h),p(x,h),c,M.AGGREGATE)
  q.b.quad(b(X,h2),b(x,y),b(x,h),b(X,h),inside,M.AGGREGATE)
 }
 const reveal=(x,y,X,h2)=>q.b.quad(p(x,y),b(x,y),b(X,h2),p(X,h2),weather,M.AGGREGATE)
 fill(-e,.06,-w,.06)
 reveal(-w,.06,-w,spring)
 for(let j=1;j<outline.length;j++){
  fill(...outline[j-1],...outline[j])
  reveal(...outline[j-1],...outline[j])
 }
 reveal(w,spring,w,.06)
 fill(w,.06,e,.06)
 q.flat(0,h,(face+bk)/2,width,face-bk,weather,M.AGGREGATE)
 q.front(0,(Y+h)/2,face+.013,.111,h-Y,slate,M.MATTE)
 if(l)q.front(0,h-.021,face+.018,.121,.042,dark,M.METAL)
}
const endBays=[north+.249,-86.251,-80.064,-75.593,-71.195,-65.139,south-.241]
function panels(f,l){
 const r=rng(5643)
 for(const s of [-1,1]){
  for(let j=1;j<grid.length;j++){
   const a=j===1?west-.039:grid[j-1],b=j===grid.length-1?east+.039:grid[j]
   arch(f.sub((a+b)/2,s<0?north:south,s<0?pi:0),l,b-a,tint(pebble,r.b(.923,1.079)))
  }
  for(let j=1;j<endBays.length;j++){
   const a=endBays[j-1],b=endBays[j]
   arch(f.sub(s<0?west:east,(a+b)/2,-s*pi/2),l,b-a,tint(pebble,r.b(.962,1.048)),j===2||j===5,true)
  }
 }
}
function planter(q,g,l,width,depth,seed){
 const H=.751,z=depth/2
 if(g)return g.rect(q,0,z,width,depth,.008)
 q.box(0,H*.5,z,width,H,depth,weather,M.AGGREGATE,29)
 q.flat(0,H+.009,z,width-.173,depth-.173,0x795d40,M.SOIL)
 if(!l)return q.box(0,H+.336,z,width-.171,.688,depth-.115,0x44602d,M.SHRUB,31)
 const r=rng(seed)
 // Ivy mounds, small nandina clumps and the occasional taller
 // evergreen against the warm aggregate.
 const n=Math.round(width/3.293)
 for(let j=0;j<n;j++){
  const a=(j/n-.5)*width,b=((j+1)/n-.5)*width
  hedge(q,null,1,a+.393,z,b-.443,z,depth*.963,r.b(.376,.927),H-.047,j%4===1?0xb35f34:0)
  if(l===2&&j%3===0){
   const x=(a+b)/2
   q.ball(x,H+.516,z-.102,.367,0x384f29,M.SHRUB,r.b(.708,1.021),.363,6)
  }
 }
}
function borders(f,l,g){
 for(const [a,b,z,s,d]of [
  [grid[1]-.31,-103.542,north,-1,.723],
  [-101.538,east+.042,north,-1,.724],
  [west-.089,-103.681,south,1,1.121],
  [-101.349,grid.at(-2)+.208,south,1,1.13]
 ])planter(f.sub((a+b)/2,z,s<0?pi:0),g,l,b-a,d,a*104)
 for(let s of [-1,1])for(const [z,Z]of [[-92.034,-85.831],[-80.459,-70.841],[-65.621,-58.221]]){
  const q=f.sub(s<0?west:east,(z+Z)/2,-s*pi/2)
  planter(q,g,l,Z-z,.633,Z*447+s*101)
 }
}
function symbol(){
 return pic('475 Cambridge public parking',141,159,(c,w,h)=>{
  c.fillStyle='#e6ece3';c.fillRect(0,0,w,h)
  c.fillStyle='#245844';c.fillRect(4,4,w-8,h-8)
  textFit(c,'P',45,64,72,107,'Sans',730,'#f7f6e8')
  c.fillStyle='#f4f4e7';c.beginPath();c.moveTo(84,53);c.lineTo(106,53)
  c.lineTo(106,44);c.lineTo(126,61);c.lineTo(106,80);c.lineTo(106,70)
  c.lineTo(84,70);c.closePath();c.fill()
  textFit(c,'PUBLIC',w/2,118,110,20,'Sans',690,'#f6f4df',2)
  textFit(c,'PARKING',w/2,139,116,18,'Sans',690,'#f6f4df',2)
 })
}
function notices(f,l,g){
 const x=-141.839,z=-93.801
 if(g)return bollard(g,f,x,z,.067)
 const q=f.sub(x,z,-pi*.706)
 q.pole(0,0,.119,2.648,.045,slate,M.METAL,.046,7)
 q.box(0,2.632,0,.594,.663,.064,green,M.METAL)
 q.front(0,2.632,.037,.587,.658,white,M.SIGN,symbol())
 const entry=f.sub(west+1.669,north,pi)
 // Three lines of raised lettering above the open stair bay.
 for(let [word,y,w] of [['PUBLIC',4.529,1.811],['PARKING',4.094,2.215],['475',3.656,.883]]){
  sign(entry,.031,y-.025,.14,w,.296,word,slate,'Sans',710,3)
  sign(entry,0,y,.181,w,.296,word,white,'Sans',710,3)
 }
 for(let s of [-1,1]){
  const a=f.sub(s<0?west:east,-83.157,-s*pi*.5)
  const b=f.sub(s<0?west:east,-68.164,-s*pi*.5)
  for(let [p,t,c]of [[a,s>0?'ENTRY':'EXIT',s>0?green:0x8d3930],[b,s<0?'ENTRY':'EXIT',s<0?green:0x8d3930]]){
   p.box(0,3.723,.182,1.709,.393,.127,c,M.METAL)
   sign(p,0,3.724,.252,1.115,.264,t,white,'Sans',750,3)
  }
 }
}
export function exterior(f,l,g){
 if(!g)panels(f,l)
 borders(f,l,g)
 notices(f,l,g)
}
