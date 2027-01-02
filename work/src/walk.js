import {crossings,viaRamps} from './guideRamps.js'
import {churchillX,churchillWalk,northLimit,southLimit} from './caltrainChurchill.js'
import {crossX,crossSide,crossAxis} from './track.js'
import {followPass} from './guidePassing.js'
import {tunnelBend,arrivalLook} from './calUnderCamera.js'
import {liftX,liftZ} from './graduateLift.js'
import {nearTower,observation} from './hooverLift.js'
import {fromTower} from './hooverRoute.js'
import {terraceGrid} from './presidentRoofPlan.js'
import {layerRoutes,below} from './layerRoutes.js'
import {trailX} from './trackWalk.js'
import {railEntry,inVillage} from './villagePlan.js'
import {paving} from './pathPaving.js'
import {Frame,projectToSegment,inside,bounds} from './mesh.js'
import {passageAt,pavementHeight,isOver} from './under.js'
import {bridges} from './creekPlan.js'
import {town,inSeneca,southLimit as lastStreet,inOldPaloAlto} from './oldPaloAltoBounds.js'
import {step as h,streetSize,streetGrid,townGrid,ix,iz,reverse} from './streetGrid.js'
export {streetSize}
import {descend} from './stanfordMall/descent.js'
import {plan as center} from './stanfordMall/index.js'
import {mallRooms} from './stanfordMall/rooms.js'
import {anchors} from './stanfordCenter/anchors.js'
import {connected,campusOutline} from './campusBoundary.js'
import {onBookSite,bookSide} from './whitePlaza/bookPlan.js'
import {crossings as galvezWalks} from './galvezPlan.js'
import {crossCampus} from './stanfordWalk.js'
import {rooms,roomStep,roomAt,approachAt} from './rooms.js'
import {gridKey,readExit} from './exitMap.js'
import {deckExit} from './parkletPlan.js'
import {galleryGrid,plazaHeight} from './ramonaSteps.js'
import {clamp,cos,sin,max,min,abs,hypot,floor,ceil,round,atan2,pi,TAU,mix,smooth} from './palette.js'
import {scenicStops} from './places.js'
export {scenicStops}
export const delta=a=>atan2(sin(a),cos(a))
export const approach=(x,y,rate,dt)=>mix(x,y,1-Math.exp(-dt*rate))
export const distance=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
const [x0,z0,x1,z1]=town
const [W,H]=streetSize
const weights=[31,27,10,13,10,25,28,20,20]
const path=(f,a,b,w)=>[f.p(a,0,-w),f.p(b,0,-w),f.p(b,0,w),f.p(a,0,w)].flatMap(p=>[p[0],p[2]])
const bare=[]
function scan(grid,rings,k,layout=townGrid){
 let [x,z,X,Z]=bounds(rings[0])
 if(x>layout.maxX||X<layout.minX||z>(layout.extended?lastStreet:z1)||Z<z0)return
 const row=[]
 for(let j=max(0,ceil(iz(z)));j<=min(layout.height-1,floor(iz(Z)));j++){
  row.length=0
  const v=z0+h*j,band=layout.row(j),start=band.start+(j-band.top)*band.width-band.left
  for(let p of rings){
   for(let i=0,l=p.length-2;i<p.length;l=i,i+=2){
    const a=p[i+1],b=p[l+1]
    if((a>v)!==(b>v))row.push(clamp(ceil(ix(p[i]+(p[l]-p[i])*(v-a)/(b-a))),band.left,band.right))
   }
  }
  row.sort((a,b)=>a-b)
  for(let i=1;i<row.length;i+=2)grid.fill(k,start+row[i-1],start+row[i])
 }
}
function obstruct(map,c,pad,layout=townGrid){
 const {x,z,X,Z,dx,dz,inv}=c
 const R=c.r+pad
 const xL=ceil(ix(min(x,X)-R)),xR=floor(ix(max(x,X)+R))
 const zL=max(0,ceil(iz(min(z,Z)-R))),zR=min(layout.height-1,floor(iz(max(z,Z)+R)))
 for(let j=zL;j<=zR;j++){
  const band=layout.row(j),start=band.start+(j-band.top)*band.width-band.left
  for(let i=max(xL,band.left);i<=min(xR,band.right-1);i++){
   const rx=x0+i*h-x,rz=z0+j*h-z
   const u=clamp((rx*dx+rz*dz)*inv),a=rx-u*dx,b=rz-u*dz
   if(a*a+b*b<R*R)map[start+i]=0
  }
 }
}
// Binary heap of frontier keys. A route request reuses the same grid and search storage.
class Queue{
 constructor(){
  this.nodes=new Int32Array(16384);this.cost=new Float32Array(16384);this.n=0
 }
 push(id,value){
  let i=this.n++
  if(i>=this.nodes.length){
   let l=new Int32Array(2*i),f=new Float32Array(2*i)
   l.set(this.nodes);f.set(this.cost);this.nodes=l;this.cost=f
  }
  const q=this.nodes,c=this.cost
  while(i>0){
   const j=(i-1)>>1
   if(c[j]<=value)break
   q[i]=q[j];c[i]=c[j];i=j
  }
  q[i]=id;c[i]=value
 }
 pop(){
  const q=this.nodes,c=this.cost,n=--this.n
  const v=q[0],key=q[n],cost=c[n]
  let i=0
  while(true){
   let j=2*i+1
   if(j>=n)break
   if(j+1<n&&c[j]>c[j+1])j++
   if(c[j]>=cost)break
   q[i]=q[j];c[i]=c[j];i=j
  }
  q[i]=key;c[i]=cost
  return v
 }
}
export class Paths{
 constructor(g,doors=null){
  this.g=g;this.q=new Queue();this.doors=doors
  this.layout=streetGrid(g.city)
 }
 prepare(){
  if(this.map)return
  const g=this.g,layout=this.layout,map=new Uint8Array(layout.count)
  const paint=(rings,k)=>scan(map,rings,k,layout)
  map.fill(33)
  for(let layer=0;layer<9;layer++)for(let s of g.city.s)if(s[0]===layer)paint(s.slice(1),weights[layer])
  this.creekGrid(map)
  // Prefer the striped crossings over the traffic lanes. Entrances remain open to free walking.
  for(let [x,z,arms]of g.city.i){
   for(let [name,a,hw,,mark]of arms){
    let cross=arms.find(r=>r[0]!==name)
    if(!cross)continue
    const f=new Frame(null,x,z,a)
    if(mark)paint([path(f,mark[1]+.19,mark[2]-.19,hw+1.036)],11)
    else paint([path(f,cross[2]+.5,cross[2]+3.55,hw+.694)],11)
   }
  }
  // The public crossings and raised walks now supersede the former
  // parking survey. Keep the urban planner out of the separate terrain grid.
  for(let q of center.plane)paint([q.p],q.weight||weights[q.skin]||10)
  for(let p of center.crossings||[])paint([p],10)
  // Four-door department stores have useful through aisles for shoppers.
  // Keep the public guide on the outdoor walks. Store visits still start
  // on the apron and use the finer room grid to get back out.
  for(const shop of mallRooms)paint([shop.outline],0)
  for(const shop of anchors)paint([shop.outline],0)
  if(connected)paint([campusOutline],0)
  // Real storefront paving covers some older grass verges. Apply its
  // weight before blocking building outlines and street furniture.
  for(const walk of g.frontWalks||[])paint([walk.loop],weights[2])
  for(let foot of g.footprints)paint([foot],0)
  for(const p of paving)if(p.weight>0&&!p.lower)paint([p.loop],p.weight)
  if(connected)for(let [[x,z],[X,Z]] of galvezWalks){
   const f=new Frame(null,x,z,atan2(Z-z,X-x))
   paint([path(f,-.23,hypot(X-x,Z-z)+.23,1.39)],10)
  }
  for(let e of g.barriers)if(e.level!==-1)obstruct(map,e,e.creek?.501:e.track?.69:.562,layout)
  this.neighbours(map)
  layout.border(map)
  const {grid,alt,cells,links}=layerRoutes(g,map,layout)
  this.map=grid;this.alt=alt;this.cells=cells;this.links=links
 }
 neighbours(map){
  // Foot traffic can change. Bias the route away from people who
  // linger, keeping narrow approaches open. Save the actual centres
  // for the line-of-sight test between coarse path samples.
  this.groups=new Map()
  for(const q of this.g.standing||[]){
   if(abs(q.y-this.g.height(q.x,q.z))>.744)continue
   const i=round(ix(q.x)),j=round(iz(q.z))
   for(let row=j-1;row<=j+1;row++)for(let col=i-1;col<=i+1;col++){
    const k=this.layout.index(col,row)
    if(k<0)continue
    if(!this.groups.has(k))this.groups.set(k,[])
    this.groups.get(k).push(q)
    if(!map||!map[k])continue
    const d=hypot(q.x-x0-col*h,q.z-z0-row*h)
    map[k]=max(map[k],d<.677?86:d<.942?24:0)
   }
  }
 }
 // The packaged app reuses the plate prepared by the scene compiler.
 // Keep obstruction and visibility checks in the live world. In
 // particular a cell may refer to a path below the street at that cell.
 useStreets(width,height,grid,lower,find){
  const N=this.layout.count
  const base=this.layout.bands[0]
  if(base.width!==width||base.rows!==height||grid.length!==N+lower.length)return false
  this.map=grid;this.cells=lower
  this.alt=new Map()
  for(let i=0;i<lower.length;i++)this.alt.set(lower[i],N+i)
  this.neighbours(null)
  this.nativeStreet=find
  return true
 }
 creekGrid(map){
  const s=this.g.stream
  if(!s)return
  // Retain the same 75 cm centre convention on each layer. The top
  // grid cannot see the shortcuts underneath a road or rail bridge.
  for(let {x,z}of s.tiles.values()){
   for(let j=max(1,ceil(iz(z)));j<min(H-1,ceil(iz(z+16)));j++)
    for(let i=max(1,ceil(ix(x)));i<min(W-1,ceil(ix(x+16)));i++){
     const X=x0+i*h,Z=z0+j*h
     if(s.depth(X,Z)>.21)map[j*W+i]=0
    }
  }
  // The two walks at Palo Alto Avenue follow the skew of the tracks.
  // Stay alongside the traffic past the approach queues. Cutting across
  // either arm puts the rider through the stopped cars and the train box.
  for(let i=ceil(ix(crossX-22));i<=floor(ix(crossX+22));i++){
   const x=x0+i*h,u=crossAxis(x)
   for(let j=ceil(iz(u-19));j<=floor(iz(u+19));j++){
    const k=j*W+i
    if(!map[k])continue
    const d=abs(crossSide(x,z0+j*h))
    if(d<5.525||abs(x-crossX)<8.5&&d>7.565)map[k]=135
    else if(d<=7.565)map[k]=10
   }
  }
  if(this.g.city.oldPaloAlto){
   // At Churchill follow the two pedestrian gates into the flangeway
   // panels. Keep guided routes out of the right turn and bicycle lanes.
   for(let i=ceil(ix(churchillX-17));i<=floor(ix(churchillX+11));i++){
    const x=x0+i*h,n=churchillWalk(x,-1),s=churchillWalk(x,1)
    for(let j=ceil(iz(northLimit));j<=floor(iz(southLimit));j++){
     const k=this.layout.index(i,j),z=z0+j*h
     if(map[k])map[k]=min(abs(n-z),abs(s-z))<.89?10:135
    }
   }
  }
  for(let a of bridges){
   const f=a.frame()
   if(!a.road)scan(map,[path(f,-1.377,a.length+1.377,a.half-.393)],10)
   else{
    scan(map,[path(f,-.295,a.length+.295,a.half-.511)],31)
    for(let k of [-1,1])scan(map,[path(f.sub(0,k*(a.half-1.613)),0,a.length,.918)],10)
   }
  }
  for(let q of s.paths){
   const [x,z]=q
   for(let j=round(iz(z))-2;j<=round(iz(z))+2;j++)for(let i=round(ix(x))-2;i<=round(ix(x))+2;i++){
    let u=x0+i*h,v=z0+j*h
    if(s.depth(u,v)<.112)map[j*W+i]=13
   }
  }
 }
 // A second, smaller grid is allocated only when issuing directions
 // on the banks. Terrain crossfall penalizes shortcuts over loose slopes.
 bedGrid(){
  if(this.channelMap)return this.channelMap
  const s=this.g.stream,G=this.channelMap=new Uint8Array(W*ceil(iz(-447)))
  for(let {x,z}of s.tiles.values()){
   for(let j=max(1,ceil(iz(z)));j<min(ceil(iz(-455)),ceil(iz(z+16)));j++)
    for(let i=max(1,ceil(ix(x)));i<min(W-1,ceil(ix(x+16)));i++){
     const X=x0+i*h,Z=z0+j*h,d=s.depth(X,Z)
     if(!d)continue
     if(s.lowClearance(X,Z))continue
     const slope=s.normal(X,Z)[1],foot=s.distance(X,Z)
     if(slope<.846&&foot>.78||d<.297&&foot>1.76)continue
     G[j*W+i]=foot<.661?11:d>6.3&&slope>.973?12:foot<1.012?14:27+round((1-slope)*379)
    }
  }
  for(let q of s.paths){
   for(let i=0;i<q.length-2;i+=2){
    const [x,z,X,Z]=q.slice(i,i+4),len=hypot(X-x,Z-z)
    if(len>.012)scan(G,[path(new Frame(null,x,z,atan2(Z-z,X-x)),-.31,len+.31,.67)],10)
   }
  }
  for(let e of this.g.barriers)if(e.z< -446&&e.level!==1)obstruct(G,e,.496)
  return G
 }
 bedSearch(a,b){
  this.prepare()
  const map=this.map
  this.map=this.bedGrid();this.low=true
  try{return this.search(a,b)}finally{this.map=map;this.low=false}
 }
 toBank(start,end){
  const s=this.g.stream
  const choices=s.paths.map(q=>[q[0],q[1]])
  const cost=q=>distance(start,q)+distance(end,q)*.32
  choices.sort((a,b)=>cost(a)-cost(b))
  for(let point of choices){
   const path=this.bedSearch(start,point)
   if(path)return path
  }
  return null
 }
 point(n){
  const layout=this.layout
  if(n<layout.count)return layout.point(n)
  const p=layout.point(this.cells[n-layout.count])
  p.under=true
  return p
 }
 cell(a){
  const k=this.layout.index(round(ix(a[0])),round(iz(a[1])))
  return !this.low&&a.under?this.alt.get(k)||k:k
 }
 clear(a,b,pad=.364){
  const len=distance(a,b),n=max(1,ceil(len/.218))
  let under=!this.low&&!!(a.under??below(...a))
  let X=a[0],Z=a[1]
  for(let i=1;i<=n;i++){
   let x=mix(a[0],b[0],i/n),z=mix(a[1],b[1],i/n)
   if(this.low){
    if(this.g.stream.lowClearance(x,z)||this.g.occupied(x,z,pad,true))return false
    const k=this.g.stream.normal(x,z)[1]
    if(k<.835&&this.g.stream.distance(x,z)>.775)return false
   }else{
    if(this.layout.extended&&z>z1&&!inOldPaloAlto(x,z))return false
    if(x>x1&&!(this.layout.east&&inSeneca(x,z)))return false
    const cut=passageAt(x,z)
    const low=!!cut&&(under||!isOver(x,z))
    if(this.g.occupied(x,z,pad,low))return false
    if(!low&&pad>.32&&this.groups){
     const bodies=this.groups.get(this.layout.index(round(ix(x)),round(iz(z))))
     if(bodies)for(const q of bodies)if((x-q.x)**2+(z-q.z)**2<.69*.69)return false
    }
    if(under!==low){
     const p=under?passageAt(X,Z):null
     const last=p?pavementHeight(p,X,Z):this.g.floor({x:X,z:Z})
     const next=low?pavementHeight(cut,x,z):this.g.floor({x,z})
     if(abs(last-next)>.269)return false
    }
    X=x;Z=z;under=low
   }
  }
  return this.low||under===!!(b.under??below(...b))
 }
 anchor(a){
  const X=round(ix(a[0])),Z=round(iz(a[1]))
  let best=null,d=1e8
  for(let l=0;l<=9;l++){
   for(let i=-l;i<=l;i++)for(let j=-l;j<=l;j++){
    if(abs(i)!==l&&abs(j)!==l)continue
    const cell=this.layout.index(X+i,Z+j)
    if(cell<0)continue
    const alt=this.low?0:this.alt.get(cell)
    for(let k=cell;k;k=k===cell?alt:0){
     if(!this.map[k])continue
     const p=this.point(k),dist=distance(a,p)+this.map[k]*.019
     if(dist<d&&this.clear(a,p,.278)){best=k;d=dist}
    }
   }
   if(best!==null&&l>1)break
  }
  return best
 }
 streetNodes(A,B){
  if(!this.prev||this.prev.length<this.map.length){
   this.prev=new Int8Array(this.map.length)
   this.scores=new Int32Array(this.map.length)
   this.seen=[]
  }
  const {q,map,scores,prev,seen,layout}=this,N=layout.count
  const dest=B<N?B:this.cells[B-N],target=layout.region(dest),offset=dest-target.start
  const x=target.left+offset%target.width,z=target.top+floor(offset/target.width)
  const layers=!this.low
  for(let n of seen){scores[n]=0;prev[n]=0}
  seen.length=0;q.n=0
  seen.push(A);scores[A]=1
  q.push(A,0)
  while(q.n){
   const n=q.pop()
   if(n===B)break
   if(scores[n]<0)continue
   const f=scores[n]
   scores[n]=-1
   const paths=layers&&this.links.get(n)
   const dirs=paths?null:layout.directions(n)
   for(let i=0;i<8;i++){
    let j=paths?paths[i]:n+dirs[i]
    if(!map[j]||scores[j]<0)continue
    if(i>3){
     const u=i%2,v=i<6?2:3
     if(!map[paths?paths[u]:n+dirs[u]]||!map[paths?paths[v]:n+dirs[v]])continue
    }
    const score=f+map[j]*(i>3?14:10)+(prev[n]&&(prev[n]&15)!==i+1?21:0)
    if(scores[j]&&score>=scores[j])continue
    if(!scores[j])seen.push(j)
    // The same approach direction can come from the bridge or
    // the path below it. Retain the actual predecessor's level.
    scores[j]=score;prev[j]=(i+1)|(n>=N?16:0)
    const id=j<N?j:this.cells[j-N],r=layout.region(id),k=id-r.start
    const X=abs(r.left+k%r.width-x),Z=abs(r.top+floor(k/r.width)-z)
    q.push(j,score+max(X,Z)*114+min(X,Z)*47)
   }
  }
  if(!prev[B])return null
  const ids=[]
  let n=B
  while(n!==A){
   const link=prev[n]
   if(!link||ids.length>seen.length)return null
   ids.push(n)
   const here=n<N?n:this.cells[n-N]
   const at=here+layout.directions(here)[reverse[(link&15)-1]]
   n=(link&16)?this.alt.get(at):at
  }
  ids.push(A)
  return ids.reverse()
 }
 search(a,b){
  this.prepare()
  const A=this.anchor(a),B=this.anchor(b)
  if(A===null||B===null)return null
  if(A===B)return [a,b]
  const {map}=this,layers=!this.low
  const ids=this.nativeStreet&&layers?this.nativeStreet(A,B):this.streetNodes(A,B)
  if(!ids?.length)return null
  const raw=[a]
  for(let node of ids)raw.push(this.point(node))
  raw.push(b)
  // String pulling with visibility and cost checks to preserve the contours of a sidewalk.
  const output=[a],pending=[]
  // A miss can't stop the scan until 18 cells past the last good
  // shortcut. Check that limiting candidate first. Earlier candidates
  // need visibility tests only if it fails, and the latest clear one
  // supersedes all of the others. Keep the original cost decisions.
  const resolve=(from,best)=>{
   for(let j=pending.length-1;j>=0;j--){
    const id=pending[j]
    if(this.clear(from,raw[id])){best=id;break}
   }
   pending.length=0
   return best
  }
  let i=0
  while(i<raw.length-1){
   const from=raw[i]
   let best=i+1,prevCost=0
   for(let j=i+1;j<min(raw.length,i+110);j++){
    const to=raw[j],p=raw[j-1]
    let len=distance(to,p)
    prevCost+=len*(map[this.cell(to)]||11)
    if(j<i+2)continue
    if(j>i+9&&j!==raw.length-1&&j%4!==0)continue
    let length=distance(from,to)
    if(length<.047)continue
    let cost=0,R=ceil(length/.376),bad=false
    for(let k=1;k<R;k++){
     let x=mix(from[0],to[0],k/R),z=mix(from[1],to[1],k/R)
     let cell=this.layout.index(round(ix(x)),round(iz(z))),t=map[cell]
     if(layers&&(!t||from.under||to.under)){
      const row=this.alt.get(cell)
      if(row)t=map[row]
     }
     if(!t&&k>2&&k<R-2){bad=true;break}
     cost+=t||12
    }
    const pass=!bad&&cost*length/R<prevCost*1.106+1
    if(j<=best+17){
     if(pass)pending.push(j)
    }else if(pass&&this.clear(from,to)){
     best=j;pending.length=0
    }else{
     best=resolve(from,best)
     if(j>best+17)break
    }
   }
   best=resolve(from,best)
   i=best
   if(distance(output[output.length-1],raw[best])>.018)output.push(raw[best])
  }
  if(this.low||output.length<2)return output
  this.ramps??=crossings(this.g)
  return viaRamps(this,new Trail(output,{}),this.ramps)
 }
 // City cells are 75 cm across. A narrow indoor aisle may have ample
 // clearance for the walker yet be wiped out by that raster. Flood from
 // the exit at 12.5 cm spacing, preferring open space around the tables.
 fromStore(start,room=0,grid=rooms[room].grid,step=roomStep){
  const [X,Z,W,H,exit]=grid
  const size=W*H
  const point=n=>[X+n%W*step,Z+floor(n/W)*step]
  this.exits??=[]
  if(this.doors&&!this.exits[room]){
   const key=gridKey(grid,step,this.g.layer)
   this.exits[room]=readExit(this.doors[key],grid)
  }
  if(!this.exits[room]){
   let link=this.exits[room]=new Int32Array(size),price=new Int32Array(size)
   let weight=new Uint8Array(size),heap=new Queue()
   for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){
    let x=X+i*step,z=Z+j*step
    if(this.g.occupied(x,z,.317)||this.g.inside(x,z))continue
    weight[j*W+i]=this.g.occupied(x,z,.389)?17:this.g.occupied(x,z,.49)?12:10
   }
   const dirs=[1,-1,W,-W,W+1,W-1,1-W,-W-1]
   link[exit]=exit;price[exit]=1;heap.push(exit,1)
   while(heap.n){
    let i=heap.pop(),val=price[i]
    if(val<0)continue
    price[i]=-1
    for(let k=0;k<8;k++){
     let n=i+dirs[k]
     if(!weight[n]||price[n]<0)continue
     if(k>3&&(!weight[i+dirs[k%2]]||!weight[i+dirs[k<6?2:3]]))continue
     let p=val+weight[n]*(k<4?10:14)
     if(price[n]&&price[n]<=p)continue
     price[n]=p;link[n]=i;heap.push(n,p)
    }
   }
  }
  const link=this.exits[room]
  const origin=round((start[0]-X)/step)+round((start[1]-Z)/step)*W
  let n=-1,best=Infinity
  for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){
   const m=origin+j*W+i
   if(!link[m])continue
   let d=distance(start,point(m))
   if(d<best&&this.clear(start,point(m),.286)){best=d;n=m}
  }
  if(n<0)return null
  const raw=[start]
  while(n!==exit){raw.push(point(n));n=link[n]}
  raw.push(point(exit))
  const result=[start]
  for(let i=0;i<raw.length-1;){
   let j=i+1
   // As above, the first candidate which can end this scan is nine
   // cells beyond j. Save the repeated walks over a long clear aisle.
   while(j+1<raw.length){
    const end=min(j+9,raw.length-1)
    let k=end
    while(k>j&&!this.clear(raw[i],raw[k],.366))k--
    if(k===j)break
    j=k
    if(end===raw.length-1)break
   }
   if(distance(result[result.length-1],raw[j])>.014)result.push(raw[j])
   i=j
  }
  return result
 }
 build(position,to,scenic=false){
  if(position.deck){
   const line=descend(this,center,position)
   if(!line)return null
   const [x,z]=line.at(-1),ground=this.build({x,z},to,scenic)
   if(!ground)return null
   return new Trail([...line,...ground.line.slice(1)],to)
  }
  if(position.terrace){
   // Each end of the lift has its own occupancy. Keep a single line
   // and destination for the map and walk both legs without skipping
   // any of the path from the lobby to the street.
   this.roof??=new Paths(this.g.terrace,this.doors)
   const top=this.roof.fromStore([position.x,position.z],0,terraceGrid)
   const ground=top&&this.build({x:liftX,z:liftZ},to,scenic)
   if(!ground)return null
   const trip=new Trail([...top,...ground.line.slice(1)],to)
   trip.transfer=top.length-1
   return trip
  }
  if(connected){
   if(nearTower(position)){
    const route=fromTower(this,position,to,scenic,Paths,Trail)
    if(route!==undefined)return route
   }
   if(onBookSite(position.x,position.z)){
    const {grid,id,join}=bookSide(position.x,position.z)
    const aisle=this.fromStore([position.x,position.z],id,grid)
    const [x,z]=join
    const outside=crossCampus(this,{x,z},to,scenic,Trail)
    if(!aisle||!outside)return null
    return new Trail([...aisle,join,...outside.line.slice(1)],to)
   }
   const route=crossCampus(this,position,to,scenic,Trail)
   if(route!==undefined)return route
  }
  let start=[position.x,position.z],end=[to.x,to.z],nodes=[]
  let before=null,after=null
  if(this.g.stream){
   if(position.below&&to.lower){
    const path=this.bedSearch(start,end)
    if(path)return new Trail(path,to)
   }
   if(position.below){
    before=this.toBank(start,end)
    if(!before)return null
    start=before[before.length-1]
   }
   if(to.lower){
    after=this.toBank(end,start)
    if(!after)return null
    after.reverse()
    end=after[0]
   }
  }
  // Narrow exterior arcades share a fine grid with the rooms they
  // serve. Reverse the measured way out for the last leg of a visit.
  const entrance=approachAt(...end)
  if(entrance>=0&&!after){
   const way=this.fromStore(end,entrance)
   if(!way)return null
   after=way.reverse()
   end=after[0]
  }
  if(position.cut)start.under=true
  if(to.under)end.under=true
  const a=start
  if(scenic&&a[0]>-108&&a[1]<998){
   let j=0
   if(a[1]<80)j=a[0]<75?0:a[0]<140?1:2
   else if(a[1]<329)j=2
   else if(a[1]<530)j=a[0]>280?4:3
   else if(a[1]<634&&a[0]>160)j=5
   else if(a[1]<709&&a[0]>269)j=6
   else if(a[1]<797&&a[0]>84)j=8
   else if(a[0]>106)j=9
   else j=10
   if(a[0]<104&&a[1]>470)j=10
   for(let k=j;k<scenicStops.length;k++){
    let q=scenicStops[k]
    if(distance(q,a)<6)continue
    if(k===6&&a[0]<330&&a[1]>677)continue
    nodes.push(q)
   }
  }
  // From University use the platform ramp. From Homer use the bike
  // tunnel. Both approaches follow the path to the Encina turnoff.
  const railRoute=([x,z])=>x> -251&&z>=-230&&z<572&&(x< -192||z<491)
  const connection=p=>{
   let points=[]
   for(let z of [82,304,386,457,542,619.51]){
    if(z>p[1]+4&&(z>=542||p[1]<=187||p[0]< -191))points.push([trailX(z)-.419,z])
   }
   return points.concat(railEntry)
  }
  if((to.id==='village'||to.village)&&railRoute(a))nodes.push(...connection(a))
  const byLantern=a[0]< -438&&a[0]> -499&&a[1]>658&&a[1]<720
  if((byLantern||a[0]< -268&&inVillage(...a))&&railRoute(end)&&(to.room||['theatre','station','path','tunnel','plaza','whole','homer','bells'].includes(to.id))){
   nodes.push(...connection(end).reverse())
  }
  if(to.id==='stadium'&&a[1]<1148){
   // Approach the track through the tile-roofed entrance, pass between
   // the stucco piers and come around to the west gate on the walk.
   nodes.push([-319.125,1167.664],[-313.568,1177.157],[-319.015,1180.348],
      [-319.582,1192.856],[-320.199,1218.835])
  }
  nodes.push(end)
  const interior=roomAt(...start)
  const room=interior<0?approachAt(...start):interior
  const gallery=room<0&&plazaHeight(...start)!==null
  const deck=deckExit(...start)
  let line=deck?this.fromStore(start,deck.name,deck.grid):
   gallery?this.fromStore(start,'gallery',galleryGrid):room<0?[start]:this.fromStore(start,room)
  if(!line)return null
  // Passage through a narrow pair of doors may not survive the 75 cm
  // street grid. Follow the measured doorway to the sidewalk before
  // asking for a route across the city.
  const apron=rooms[room]?.apron
  if(apron&&!deck&&!gallery&&this.clear(line.at(-1),apron,.309))line.push(apron)
  for(let j=0;j<nodes.length;j++){
   const last=line[line.length-1],next=nodes[j]
   if(distance(last,next)<.025)continue
   const leg=this.search(last,next)
   if(!leg){
    if(j===nodes.length-1)return null
    continue
   }
   line.push(...leg.slice(1))
  }
  if(before)line=before.slice(0,-1).concat(line)
  if(after)line.push(...after.slice(1))
  if(line.length===1)line.push(end)
  return new Trail(line,to)
 }
}
export class Trail{
 constructor(line,goal){
  this.line=line;this.goal=goal;this.at=0
  this.ends=[0];this.index=0;this.total=0
  for(let i=1;i<line.length;i++)this.ends.push(this.total+=distance(line[i-1],line[i]))
  this.active=true;this.stalled=0;this.lock=0;this.finished=false
 }
 get left(){return max(0,this.total-this.at)}
 point(where){
  let L=this.line,i=min(this.index,L.length-2)
  where=clamp(where,0,this.total)
  while(i>0&&this.ends[i]>where)i--
  while(i<L.length-2&&where>this.ends[i+1])i++
  let v=clamp((where-this.ends[i])/(this.ends[i+1]-this.ends[i]||1))
  return [mix(L[i][0],L[i+1][0],v),mix(L[i][1],L[i+1][1],v)]
 }
 gaze(speed,at=this.at){
  // Sight across a tight turn as it happens. Looking past a flight
  // too early moves the trailing camera into the side of the ramp.
  const turn=this.tunnels?tunnelBend(this,at):0
  const p=this.point(at-.61-.611*turn),q=this.point(at+mix(max(5.61,speed*1.45),1.365,turn))
  const a=atan2(q[1]-p[1],q[0]-p[0])
  let heading=a,tilt=.086
  let x=p[0],z=p[1]
  if(z< -556)tilt=this.goal.lower?-.058:.009
  if(abs(z-695.5)<3.16&&x>288&&x<311&&cos(a)<-.47){
   const f=smooth(311,302,x)*smooth(289,296,x)
   heading+=.866*f;tilt=.086+.075*f
  }
  if(abs(z+10.6)<2.5&&x>=23&&x<52&&abs(sin(a))<.45&&cos(a)>0){
   const f=smooth(23,33,x)*smooth(50,43,x)
   tilt+=.194*f;heading-=.108*f
  }
  if(x< -74&&x> -303&&passageAt(x,z)){
   tilt=.052+(x<-200?.059:x>-150?-.086:0)
  }
  // Only turn toward the Tower Building on the final school block.
  // The stadium and the Arboretum span the same range of northings.
  if(this.goal.id==='paly'&&x>-549&&x<-437&&z>895&&z<970){
   const f=smooth(895,939,z)*smooth(-549,-509,x)*smooth(970,957,z)*smooth(-437,-462,x)
   heading+=delta(atan2(954-z,-446-x)-a)*f*.937;tilt=.093+.174*f
  }
  if(this.goal.id==='stadium'&&z>1142&&z<1183&&x< -299&&x> -332){
   const r=hypot(x+313.568,z-1177.157)
   const t=smooth(31,15,r)*smooth(3.2,7.6,r)*smooth(1179,1170,z)
   heading+=delta(atan2(1177.157-z,-313.568-x)-a)*t*.9
   tilt+=.202*t
  }
  let f=smooth(arrivalLook(this,speed,turn),.31,this.total-at)
  return [heading+delta(this.goal.a-heading)*f,mix(tilt,this.goal.b,f)]
 }
 advance(nav,p,meters){
  let tick=max(0,meters)
  if(this.pass&&tick>0){
   tick=followPass(this,nav,p,tick)
   if(this.pass)return
  }
  while(tick>1e-7&&this.index<this.line.length-1){
   if(this.index===this.transfer&&(p.terrace||observation(p)))break
   let t=this.line[this.index+1]
   const dx=t[0]-p.x,dz=t[1]-p.z,d=hypot(dx,dz)
   if(d<.026){
    this.at=this.ends[++this.index]
    continue
   }
   const l=min(d,tick)
   let leftX=p.x,leftZ=p.z
   nav.move(p,dx*l/d,dz*l/d)
   const moved=hypot(leftX-p.x,leftZ-p.z)
   if(moved<l*.23){
    const creek=nav.gatesDown&&p.z>=-623&&p.z<=-578&&abs(p.x+194.236)<=7.63
    const churchill=nav.churchillDown&&p.z>=northLimit-.4&&p.z<=southLimit+.4&&abs(p.x-churchillX)<8.62
    if(!creek&&!churchill)this.stalled+=l
    break
   }
   this.stalled=0;tick-=l
   this.at=min(this.ends[this.index+1],this.at+moved)
   if(hypot(t[0]-p.x,t[1]-p.z)<.025)this.at=this.ends[++this.index]
  }
  if(this.index===this.line.length-1)this.finished=true
 }
}
