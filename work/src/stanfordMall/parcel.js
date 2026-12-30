// The private walks, parking islands and drives have pedestrian-scale
// kerbs and changes of paving. Keep a single plan for collision, artwork,
// foot contact and the in-game map.
import {Frame,inside,bounds,segment,up} from '../mesh.js'
import {M,cos,sin,abs,pi,rng,min,max,round,floor,hypot} from '../palette.js'
import {specs,paint} from '../motors.js'
import {seatRow} from '../benches.js'
import {pos,local,grade,site,angle,toWorld,point} from './axis.js'
import {boundary} from '../stanfordCenter/avenues.js'

function half(p,i,t,m){
 const result=[]
 let a=p.at(-1)
 for(let b of p){
  const aa=(a[i]-t)*m>=0,bb=(b[i]-t)*m>=0
  if(aa!==bb){
   const k=(t-a[i])/(b[i]-a[i])
   result.push([a[0]+k*(b[0]-a[0]),a[1]+k*(b[1]-a[1])])
  }
  if(bb)result.push(b)
  a=b
 }
 return result
}
// A single uncut parking polygon would keep the entire site resident
// even in the University Avenue district. Split it at streaming cells.
function tile(ring,emit){
 const [x,z,X,Z]=bounds(ring)
 const u=floor(x/45),v=floor(z/45),U=floor(X/45),V=floor(Z/45)
 if(x>X||z>Z)return
 if(X-x<51&&Z-z<51){
  emit((x+X)/2,(z+Z)/2,ring,hypot(X-x,Z-z)*.5)
  return
 }
 const points=[]
 for(let k=0;k<ring.length;k+=2)points.push([ring[k],ring[k+1]])
 for(let i=u;i<=U;i++){
  let q=half(half(points,0,i*45,1),0,(i+1)*45,-1)
  if(q.length<3)continue
  for(let j=v;j<=V;j++){
   const s=half(half(q,1,j*45,1),1,(j+1)*45,-1)
   if(s.length>2)emit((i+.5)*45,(j+.5)*45,s.flat(),32)
  }
 }
}
function pave(b,{p,y,m,c,scale}){
 const k=b.vi
 b.poly([p],y,c,m)
 if(scale)for(let j=k;j<b.vi;j++){
  const i=j*5,[x,z]=local(b.v[i],b.v[i+2])
  b.v[i+3]=x/scale;b.v[i+4]=-z/scale
 }
}
function reveal(b,[x,z,X,Z,y,base,c,m]){
 b.quad([x,base,z],[X,base,Z],[X,y,Z],[x,y,z],c,m||M.CONCRETE,null,null,[.59,.59,.96,.96])
}
const key=(x,z)=>floor(x/14)*1024+floor(z/14)
const empty=[]
export class Parcel{
 constructor(){
  this.blocks=[]
  this.cells=new Map()
  this.plane=[]
  this.buildings=[]
  this.trees=[]
  this.nav=[]
  this.cars=[]
  this.lights=[]
  this.guests=[]
  this.walks=[]
  this.halls=[]
  this.surface(boundary,0,M.ROAD,0x535358,1)
 }
 // Builder signature is (batch, record, level). x,z are survey coordinates.
 add(x,z,r,fn,p){
  this.blocks.push([...pos(x,z),fn,p,r])
 }
 light(x,z,r=4.1,k=.78){this.lights.push([...pos(x,z),r,k])}
 stroll(x,z,X,Z,w=.81,pitch=19.67,y=null){
  this.walks.push([...pos(x,z),...pos(X,Z),w,pitch,'stanford',y])
 }
 seat(q,k,support){this.guests.push([true,q,k,support])}
 stand(q,k,shirt,station=false){this.guests.push([false,q,k,shirt,station,this.layer])}
 bench(q,count=2,spacing=.833,top=.465){
  this.nav.push(g=>seatRow(g,q,'Stanford Shopping Center',count,spacing,top))
 }
 tree(x,z,k,h,r,diameter,genus){
  const [X,Z]=pos(x,z),rand=rng(x*2.987+z*5.231)
  // Class 5 marks maintained courtyard trees beside the public walks.
  this.trees.push([X,Z,k,h,r,diameter,5,0,[k,round(rand.b(-36,52)),round(rand.b(-45,41)),round(rand.b(-44,62)),round(rand.b(-32,52)),32,-25],genus||null])
 }
 car(x,z,a,i,c,y=.004){
  const [u,v]=pos(x,z),yaw=a+angle
  const [l,w]=specs[i]
  this.cars.push([u,v,yaw,i,c,y])
  this.nav.push(g=>g.rect(new Frame(null,u,v,yaw),0,0,l-.117,w-.054,.097))
 }
 // Latitude of individual sales fronts comes from the lease lines.
 // Only the permanent envelope appears in the paper map.
 envelope(points,c='#d6b79a'){
  this.buildings.push([toWorld(points),c])
 }
 surface(points,y=grade,m=M.CONCRETE,c=0xd6c7b1,skin=2,scale=0){
  const p=toWorld(points),[x,z,X,Z]=bounds(p)
  const rec={p,y,m,c,skin,scale}
  this.plane.push(rec)
  for(let i=floor(x/14);i<=floor(X/14);i++)for(let j=floor(z/14);j<=floor(Z/14);j++){
   const k=i*1024+j
   let a=this.cells.get(k)
   if(!a)this.cells.set(k,a=[])
   a.push(rec)
  }
  tile(p,(a,b,p,r)=>this.blocks.push([a,b,pave,{p,y,c,m,scale},r]))
  return rec
 }
 rim(points,y=grade,base=0,c=0xb6aba1,m=M.CONCRETE,closed=true){
  for(let j=closed?0:1;j<points.length;j++){
   const [x,z]=points[j||0],[X,Z]=points[(j+points.length-1)%points.length]
   const n=Math.ceil(hypot(X-x,Z-z)/46)
   for(let k=0;k<n;k++){
    const a=x+(X-x)*k/n,b=z+(Z-z)*k/n
    const u=a+(X-x)/n,v=b+(Z-z)/n
    this.add((a+u)*.5,(b+v)*.5,hypot(u-a,v-b)*.5,reveal,[...pos(a,b),...pos(u,v),y,base,c,m])
   }
  }
 }
 // Short slopes between the speed tables and the driving aisle.
 // The same corner elevations feed the mesh and the walker.
 incline(q,length,width,start,end,c=0x7c7a72,m=M.ROAD,skin=1,visibleOffset=0){
  const u=length*.5,v=width*.5,pts=[[-u,v],[u,v],[u,-v],[-u,-v]].map(([x,z])=>local(...point(q,x,z)))
  const rec=this.surface(pts,max(start,end),m,c,skin)
  // Only speed-table lips shorter than a streaming cell need this.
  const draw=this.blocks.at(-1)
  draw[2]=(b,k,l)=>{
   let [a,d,e,h]=pts.map(([x,z],i)=>{const [X,Z]=pos(x,z);return [X,(i<2?end:start)+visibleOffset,Z]})
   b.quad(a,d,e,h,c,m)
  }
  rec.sample=(x,z)=>start+(end-start)*(((z-q.z)*q.u-(x-q.x)*q.v)/width+.5)
 }
 level(x,z){
  const list=this.cells.get(key(x,z))
  if(!list)return null
  let best=null
  for(let i=list.length-1;i>=0;i--){
   const q=list[i]
   if((!best||q.y>best.y)&&inside(x,z,q.p)){
    const y=q.sample?q.sample(x,z):q.y
    if(!best||y>best.y)best=q.sample?{y,skin:q.skin}:q
   }
  }
  return best
 }
 fill(ctx){
  function patch(p,c){
   ctx.beginPath();ctx.moveTo(p[0],p[1])
   for(let j=2;j<p.length;j+=2)ctx.lineTo(p[j],p[j+1])
   ctx.closePath();ctx.fillStyle=c;ctx.fill()
  }
  ctx.save()
  for(let a of this.plane){
   patch(a.p,a.skin===1?'#e3dfd1':a.skin===0||a.skin===7?'#c2cfaa':a.skin===6?'#d2cfc1':'#fff6e0')
  }
  for(let [p,c]of this.buildings)patch(p,c)
  ctx.restore()
 }
}
