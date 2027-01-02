// Planting and boundary lines are clipped against setbacks, paths, drives,
// trees and adjacent buildings in geo/yards.py.
import {gardenEdges} from '../geo/gardenEdges.js'
import {connection} from './aprons.js'
import {driveProfile,driveSlab,forecourt,slabHeight} from './driveways.js'
import {unit,up} from './mesh.js'
import {M,atan2,cos,sin,min,max,round,ceil,hypot,rng,tint} from './palette.js'
import {bush,tuft,greens,blooms,fence,gardenTree} from './garden.js'
const redwood=[0x75523c,0x87694b,0x845339,0x775b46,0x926e53,0x66503b,0x907259]
const foliage=[0x425036,0x365537,0x425532,0x53733e,0x527141,0x3a5638,0x61703f,0x61773c,0x50693c]
// Height and the presence of a continuous barrier come from the scan.
// Thin rails and pickets are modeled on both faces so the garden also
// reads correctly looking out from the steps.
function rail(f,w,h,l,o,id){
 const n=ceil(w/1.97),dx=w/n,slats=o.low||o.type==='new'||o.craft&&id%2
 const wood=redwood[id%redwood.length],iron=id%3?0x363b39:0x34433d
 let body=slats?wood:iron,pillar=slats?tint(wood,.84):iron
 let a=slats?.115:.063,b=slats?.135:.086
 for(let i=0;i<=n;i++){
  const x=dx*i-w*.5
  f.box(x,.149+h*.5,0,a,h+.051,a,pillar,slats?M.PLANK:M.METAL)
  if(l===2)f.box(x,.201+h,0,b,.054,b,tint(pillar,1.168),slats?M.PLANK:M.METAL)
 }
 if(slats){
  let boards=max(4,round(h/.149))
  for(let i=0;i<boards;i++){
   let y=.169+(h-.052)*(i+.5)/boards
   f.box(0,y,.029,w,(h-.052)/boards-.025,.052,tint(body,i%2?.917:1.069),M.PLANK)
  }
  f.box(0,h+.152,0,w+.03,.051,.135,tint(body,1.16),M.PLANK)
 }else{
  for(let y of [.253,h+.084])f.box(0,y,.002,w,.049,.053,body,M.METAL)
  let pickets=round(dx/(l===2?.133:.202))
  for(let j=0;j<n;j++)for(let k=1;k<pickets;k++){
   let x=(j+k/pickets)*dx-w*.5
   f.box(x,.18+h*.5,0,.023,h-.107,.023,body,M.METAL)
   if(l===2&&k%2===0)f.pole(x,0,h+.131,.076,.034,body,M.METAL,.006,4,false)
  }
 }
}

export function frontEdge(id,index,edge){
 if(!edge[0])return [0,0]
 const record=gardenEdges[id]?.[index]
 if(record===0)return [0,0]
 if(record>0)return [Math.floor(record/1000),record%1000*.01]
 return [edge[0],null]
}
function lowCoping(f,w,h,o,l){
 const brick=o.classical||o.craft,c=brick?0x965949:o.mission?o.color:0x998d7c
 f.box(0,.085+h*.5,0,w,h,.206,c,brick?M.BRICK:M.STONE)
 f.box(0,.112+h,0,w+.066,.077,.279,brick?tint(c,1.291):0xc2b699,brick?M.BRICK:M.STONE)
 if(l===2)for(let j=1,n=ceil(w/1.152);j<n;j++)
  f.box((j/n-.5)*w,.148+h,0,.011,.009,.28,tint(c,.679),M.STONE)
}
function masonry(f,w,h,o,l,r){
 let c=o.mission?o.color:r.pick([0x985542,0x96604b,0x817363,0xa39984,0x997965])
 let m=o.mission?M.STUCCO:c===0x985542||c===0x96604b?M.BRICK:M.STONE
 let cap=tint(o.foundation,1.3),n=max(1,round(w/2.861))
 let height=h*.574
 f.box(0,.093+height*.5,0,w,height,.294,c,m,31)
 f.box(0,.111+height,0,w+.068,.105,.382,cap,M.STONE,31)
 for(let j=0;j<=n;j++){
  let x=w*(j/n-.5)
  f.box(x,h*.5+.147,0,.397,h,.39,c,m,31)
  f.box(x,h+.151,0,.45,.094,.45,cap,M.STONE,31)
  if(l===2)f.box(x,h+.223,0,.493,.062,.492,cap,M.STONE,31)
 }
 if(l===2){
  for(let i=0;i<w;i+=.141)f.box(i-w*.5,h*.78+.191,0,.024,h*.463,.025,0x353d34,M.METAL,31)
  f.box(0,h+.124,0,w,.043,.051,0x34372e,M.METAL)
 }
}
function greenWall(f,w,h,c,l,r,flower){
 let n=max(1,round(w/1.061)),dx=w/n
 if(l<2&&!f.b.growth){
  f.box(0,h*.454+.119,0,w,h*.871,.592,tint(c,.871),M.MOSS,31)
  for(let i=0;i<n;i+=2)f.b.spray(f.p((i+.79)*dx-w*.5,h*.643,0),f.a,.18,dx*2.456,h*1.134,.12,c,M.SHRUB,unit(-f.v,.6,f.u),.956)
  return
 }
 if(!f.b.growth)f.box(0,h*.416+.119,0,w-.19,h*.774,.565,tint(c,.845),M.MOSS,31)
 for(let i=0;i<n;i++){
  let x=(i+.5)*dx-w*.5
  bush(f,x,.121,r.b(-.13,.13),.737,h*r.b(.89,1.079),tint(c,r.b(.877,1.095)),r,l,flower)
 }
}
// Surveyed fences can meet at a lot corner in two different render
// cells. Resolve their common upright here, before streaming either
// mesh. Keep the entire run of boards and the collision line.
export function sharedFences(nav){
 const covered=new Map(),posts=new Map(),skips=new Map()
 const key=(u,v)=>round(u/4)*2048+round(v/4)
 const rows=nav.cedarRuns||[]
 rows.sort((a,b)=>b.w-a.w)
 outer:for(let row of rows){
  const {edge,x,z,X,Z,w}=row
  // The two lots may describe the same property line in opposite
  // directions. Drop a segment only when both ends rest on a longer
  // existing one. Partial runs must still enclose their own yards.
  const k=key(x,z)
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const group=covered.get(k+i*2048+j)
   if(!group)continue
   for(let p of group){
    const u=(p.X-p.x)/p.w,v=(p.Z-p.z)/p.w
    const a=(x-p.x)*u+(z-p.z)*v,b=(X-p.x)*u+(Z-p.z)*v
    if(min(a,b)<-.104||max(a,b)>p.w+.104)continue
    if(Math.abs((x-p.x)*v-(z-p.z)*u)>.067||Math.abs((X-p.x)*v-(Z-p.z)*u)>.067)continue
    skips.set(edge,null)
    continue outer
   }
  }
  for(let i=0,n=max(1,ceil(w/3)),last;i<=n;i++){
   const h=key(x+(X-x)*i/n,z+(Z-z)*i/n)
   if(h===last)continue
   if(!covered.has(h))covered.set(h,[])
   covered.get(h).push(row)
   last=h
  }
  joints(skips,posts,edge,x,z,X,Z)
 }
 nav.cedarRuns=null
 return skips
}
function joints(skip,posts,edge,x,z,X,Z){
 const count=max(1,round(hypot(X-x,Z-z)/2.04))
 for(let i=0;i<=count;i++){
  const u=x+(X-x)*i/count,v=z+(Z-z)*i/count
  const k=round(u*4)*16384+round(v*4)
  let dup=false
  for(let dx=-1;dx<=1&&!dup;dx++)for(let dz=-1;dz<=1;dz++){
   const list=posts.get(k+dx*16384+dz)
   if(list&&list.some(([a,b])=>(u-a)**2+(v-b)**2<.132**2)){dup=true;break}
  }
  if(dup){
   if(!skip.has(edge))skip.set(edge,new Set())
   skip.get(edge).add(i)
  }else{
   if(!posts.has(k))posts.set(k,[])
   posts.get(k).push([u,v])
  }
 }
}
function cedar(f,w,h,c,l,r,edge){
 f.box(0,.124+h*.5,0,max(.024,w-.044),h,.098,c,M.PLANK,31)
 f.box(0,h+.118,0,w+.046,.089,.145,tint(c,1.17),M.PLANK)
 if(!l)return
 const count=max(1,round(w/2.04))
 const skip=f.b.fenceParts?.get(edge)
 for(let j=0;j<=count;j++)if(!skip?.has(j))f.box((j/count-.5)*w,h*.5+.149,0,.132,h+.115,.174,tint(c,.866),M.PLANK,31)
 if(l===2){
  for(let u of [-1,1]){
   for(let y of [.318,h-.086])f.box(0,y,u*.065,w,.083,.06,tint(c,.856),M.PLANK,31)
   for(let j=-w*.5+.143;j<w*.5-.031;j+=.164)f.front(j,h*.5+.112,u*.055,.012,h-.08,tint(c,r.b(.53,.78)),M.PLANK)
  }
 }
}
// Plant clusters of different widths under windows and near the sidewalk.
// Keep soil strips mottled and the front edges irregular.
function border(f,w,byHouse,l,r,flower){
 let n=max(1,round(w/(byHouse?1.155:1.271))),dx=w/n
 let h=byHouse?r.b(.754,1.359):r.b(.456,1.013)
 let c=r.pick(foliage)
 if(l===2)f.flat(0,.125,0,w,.891,0x6c4c33,M.SOIL)
 for(let j=0;j<n;j++){
  let u=(j+.5)*dx-w*.5
  let size=r.b(.551,.85)*min(1,dx)
  let height=h*r.b(.728,1.103)
  bush(f,u,.13,r.b(-.107,.079),size,height,tint(c,r.b(.857,1.23)),r,l,j%3?flower:0)
  if(l===2){
   let x=u+r.b(-.39,.34),v=r.b(.296,.511)
   if(r()<.33){
    f.ball(x,.176,v,.216,tint(0xa6987c,r.b(.822,1.124)),M.STONE,.106,.147,6)
    f.ball(x-.119,.149,v+.125,.125,0x7e7760,M.STONE,.074,.091,6)
   }else tuft(f,x,.124,v,.758,r.b(.233,.572),r.pick(greens),r)
  }
 }
}
function path(f,spec,o,r,l){
 let [w,pts]=spec,brick=r()<.244||o.mission,c=brick?r.pick([0xaa694f,0x905646,0xa55d47]):r.pick([0xbcb3a4,0xc5bdab,0xbda98e,0xb7b6ad])
 let m=brick?M.BRICKWALK:M.CONCRETE
 let prev=null,len=0
 let edging=r()<.445
 for(let i=0;i<pts.length;i+=2){
  let x=pts[i],z=pts[i+1],a=max(0,i-2),b=min(pts.length-2,i+2)
  let dir=atan2(pts[b]-pts[a],pts[b+1]-pts[a+1])
  let point=s=>f.p(x+cos(dir)*w*.5*s,brick?.143:.142,z-sin(dir)*w*.5*s)
  let row=[point(-1),point(1)]
  if(prev){
   let d=hypot(pts[i]-pts[i-2],pts[i+1]-pts[i-1])
   f.b.quad(prev[1],prev[0],row[0],row[1],c,m,up,[0,len/2.2,w/2.2,(len+d)/2.2])
   if(l===2&&edging)for(let j=0;j<2;j++)f.b.tube(prev[j],row[j],.054,.054,brick?0xc59770:0xa36e4f,M.BRICK,4,false)
   if(l===2&&!brick&&floorCount(len)!==floorCount(len+d))f.b.tube(row[0],row[1],.009,.009,0x968675,M.CONCRETE,4,false)
   len+=d
  }
  prev=row
 }
}
const floorCount=x=>Math.floor(x/1.47)
function driveway(a,l,r){
 const {f,drive}=a,[x,d]=drive
 const profile=driveProfile(drive,a.ds,a.depth)
 const slab=driveSlab(profile,d,connection(drive))
 if(!slab)return
 const {length:D,apron}=slab,ds=profile.curb
 let c=r.pick([0xbba98e,0xb7aa9a,0xb7aea2,0xb0a392,0xb4b1a8])
 let type=a.driveMaterial??(r()<.26?M.GRAVEL:M.CONCRETE)
 // End the tire marks and transverse joints at the apron. Continuing
 // them beneath its whole length put the two surfaces 0.15 mm apart.
 let w=drive[2]??r.b(2.613,2.845),q=f.sub(x,D*.5-d)
 let split=a.twinStrips??(a.site[1]<=3&&r()<.318)
 // A left and right drive can share a cut and overlap at the far
 // end where the property lines converge. Keep one joint visible.
 const base=slabHeight(x)
 if(a.driveHead){
  // A tapered forecourt joins the garage mouth to the actual ramp.
  // Keep the near edge under the flush sill and end beneath the walk.
  const {left,right,knee,color:paint,a:start,b:finish,end}=forecourt(a.driveHead,x,d,D,w)
  if(knee> -d)f.flat((left+right)/2,base,(knee-d)/2,right-left,knee+d,paint,type)
  f.b.quad(f.p(start,base,end),f.p(finish,base,end),f.p(right,base,knee),
   f.p(left,base,knee),paint,type,up)
  return
 }
 if(!split)q.flat(0,base,0,w,D,c,type)
 for(let s of [-1,1]){
  if(split)q.flat(s*.842,base,0,.621,D,c,M.CONCRETE)
  if(l===2&&type!==M.GRAVEL){
   const lanes=w>4.1?[-w*.25,w*.25]:[0]
   for(let x of lanes)q.flat(x+s*.805,.136,0,.371,D,tint(c,.955),type)
  }
 }
 // A short apron from the walking strip out across the planted verge.
 if(apron){
  f.flat(x,.138,ds-.949,w+.213,1.735,c,M.CONCRETE)
  f.flat(x,.15,ds-.161,w+.537,.257,tint(c,.953),M.CONCRETE)
 }
 if(l!==2||type===M.GRAVEL)return
 if(w>4.1)q.flat(0,.137,0,.018,D,tint(c,.717),M.CONCRETE)
 for(let i=-D*.5+2;i<D*.5;i+=2.414){
  if(split)for(let s of [-1,1])q.flat(.842*s,.138,i,.621,.014,tint(c,.63))
  else q.flat(0,.138,i,w,.014,tint(c,.763))
 }
}
export function frontGarden(a,o,l,nav){
 let {site,f,door,dx,depth:d,id,drive}=a
 if(!door||d<.428||a.ds>27)return
 let [,,plot,foot,edges,ornaments]=site||[]
 let r=rng(311.784*id+73)
 if(nav){
  if(drive){
   const {curb,rampDepth}=driveProfile(drive,a.ds,d)
   if(curb+drive[1]>2.46)nav.drives?.push({...a,ds:curb,apronDepth:rampDepth})
  }
  if(edges)for(let [i,edge] of edges.entries()){
   const [,x,z,X,Z]=edge,[kind]=frontEdge(id,i,edge)
   if(!kind||kind>=7)continue
   let [u,,v]=f.p(x,0,z),[h,,k]=f.p(X,0,Z)
   if(kind===5)(nav.cedarRuns??=[]).push({edge,x:u,z:v,X:h,Z:k,w:hypot(x-X,z-Z)})
   nav.wall(u,v,h,k,kind===2||kind===6?.263:kind===3?.194:.066)
  }
  if(ornaments)for(let [x,z,tree] of ornaments)if(tree)nav.post(f,x,z,.126)
  return
 }
 if(l&&!a.customWalk)path(f,foot||[1.347,[dx,0,dx,d+.283]],o,r,l)
 // A broad forecourt changes the outline of the lawn even far away.
 if(drive&&(l||a.driveHead))driveway(a,l,r)
 if(!edges)return
 const boards=r.pick(redwood),wood=r.pick([boards,0xdac9aa,0xe5dfd0,0xece5d3]),green=r.pick(foliage),flowers=r.pick([0,0,0,...blooms])
 let tall=r.b(1.62,1.939),short=r.b(.747,1.087)
 for(let [i,edge] of edges.entries()){
  const [,x,z,X,Z]=edge,[kind,height]=frontEdge(id,i,edge)
  if(!kind)continue
  if(f.b.surveyed&&kind>=7)continue
  if(kind===5&&f.b.fenceParts?.get(edge)===null)continue
  let q=f.sub((x+X)*.5,(z+Z)*.5,atan2(Z-z,X-x)),w=hypot(X-x,Z-z)
  let random=rng(id+26*x+77*z)
  if(!l){
   if(kind===5&&w>3)q.box(0,.119+tall*.5,0,w-.044,tall,.109,boards,M.PLANK,19)
   continue
  }
  if(kind===1){
   let h=height??short
   if(l===2)fence(q,w,0,wood,random,l,h)
   else q.front(0,.167+h*.5,0,w,h,wood,M.FENCE,[0,0,w/2,1])
  }else if(kind===2)greenWall(q,w,height??short*1.27,green,l,random,0)
  else if(kind===3){
   if(height)lowCoping(q,w,height,o,l)
   else masonry(q,w,short*1.07,o,l,random)
  }else if(kind===4)rail(q,w,height??short,l,o,id)
  else if(kind===5)cedar(q,w,tall,boards,l,random,edge)
  else if(kind===6)greenWall(q,w,tall*1.05,green,l,random,0)
  else if(kind===7)greenWall(q,w,short*1.33,random.pick(foliage),l,random,0)
  else border(q,w,kind===8,l,random,flowers)
 }
 if(!l||!ornaments)return
 for(let [x,z,tree] of ornaments){
  if(!tree&&f.b.surveyed)continue
  let g=rng(id+x*83+z*56)
  if(tree){
   let color=g.pick([0x9d3828,0xb4472d,0xc25122,0x879039,0x505d3e,0x638142,0xb99027])
   gardenTree(f,x,z,g.b(2.847,5.311),g.b(1.665,2.476),color,id+round(z*17),l)
  }else{
   let size=g.b(.564,1.039)
   bush(f,x,.125,z,size,g.b(.712,1.613),g.pick(foliage),g,l,flowers)
   if(l===2)for(let i=-1;i<=1;i++)tuft(f,x+size*i*.491,.124,z+size*.657,.622,g.b(.194,.419),g.pick(greens),g)
  }
 }
}
