// Piecewise planar roofs, clipped offline to the building outline in
// geo/roofmodel.py. Each knot stores a measured or interpolated eave height.
// All LODs share the same roof contours, even in the far field.
import {upperRoom} from './dormers.js'
import {T,Frame,unit,scales} from './mesh.js'
import {M,abs,hypot,min,max,mix,tint,clamp,rng} from './palette.js'

export function roofProfile(row,i,w){
 const walls=row[10][4],v=walls[i],out=[[-w*.5,v[0]*.001]]
 for(let j=1;j<v.length;j+=2)out.push([(v[j]*.00001-.5)*w,v[j+1]*.001])
 out.push([w*.5,walls[(i+1)%walls.length][0]*.001])
 return out
}
export function clearance(knots,x,span=0){
 let a=x-span*.5,b=x+span*.5,h=100
 for(let i=1;i<knots.length;i++){
  let [x0,y0]=knots[i-1],[x1,y1]=knots[i]
  if(x1<a||x0>b)continue
  let t=y0<y1?a:b
  h=min(h,mix(y0,y1,clamp((t-x0)/(x1-x0||1))))
 }
 if(h===100)return (x<0?knots[0]:knots[knots.length-1])[1]
 return h
}
export function wall(f,knots,base,color,side,foundation,semilow=1){
 const b=f.b,s=scales[side],n=[-f.v,0,f.u]
 for(let i=1;i<knots.length;i++){
  let [x,h]=knots[i-1],[X,H]=knots[i]
  if(X-x<.00015)continue
  let count=b.vi
  b.space(4,6)
  b.vert(f.p(x,base,0),n,color,side,x/s,base/s,.842)
  b.vert(f.p(X,base,0),n,color,side,X/s,base/s,.842)
  b.vert(f.p(X,H-.058,0),n,color,side,X/s,(H-.058)/s,.777*semilow)
  b.vert(f.p(x,h-.058,0),n,color,side,x/s,(h-.058)/s,.777*semilow)
  b.idx(count,count+1,count+2);b.idx(count,count+2,count+3)
 }
 // A dormer meets a roof, so the room below stays clear of the wall.
 if(foundation!==null)f.front(0,base*.5,0,knots[knots.length-1][0]*2,base,foundation,M.STONE,null,[.64,.64,.96,.96])
}

export function roof(b,row,l,palette){
 const [cx,cz,V,faces,walls,drip]=row[10],q=new Frame(b,cx,cz,row[9][0])
 const {color,side,trim,shingles,finish}=palette
 const isTile=finish===M.TILE
 let points=[],local=[],edges=new Map()
 for(let i=0;i<V.length;i+=3){
  let x=V[i]*.001,z=V[i+1]*.001,y=V[i+2]*.001
  points.push(q.p(x,y,z));local.push([x,y,z])
 }
 const eaveColor=tint(trim,.947),soffit=tint(trim,.595)
 let best=null,weight=0
 for(let [D,E,...loops] of faces){
  let u=D*.001,v=E*.001,k=hypot(u,v),height=k>3
  let n=unit(-q.u*u+q.v*v,1,-q.v*u-q.u*v)
  let rings=loops.map(c=>c.map(i=>new T.Vector2(local[i][0],local[i][2])))
  let tris=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1)),count=b.vi
  if(!tris.length)continue
  if(height&&palette.type&&row[1]!==5)upperRoom(q,local,[D,E,...loops],palette,l)
  const f=height?side:k<.027?M.GRAVEL:finish
  const shade=height?color:k<.027?(palette.flatColor??tint(shingles,1.092)):shingles
  const sz=height?scales[f]:isTile?2.124:2.737,rise=hypot(1,k)
  let ids=loops.flat()
  b.space(ids.length*(l?2:1),tris.length*(l?6:3))
  for(let id of ids){
   let [x,y,z]=local[id],du=abs(u)>abs(v)?z:x,along=abs(u)>abs(v)?x:z
   b.vert(points[id],n,shade,f,du/sz,height?y/sz:along*rise*(u+v>0?1:-1)/sz,height?.831:1)
  }
  for(let [i,j,a] of tris)b.idx(count+a,count+j,count+i)
  if(!l)continue
  let start=b.vi
  for(let id of ids){
   let [x,y,z]=points[id]
   b.vert([x,y-.139,z],[-n[0],-n[1],-n[2]],soffit,M.PLANK,x/1.8,z/1.8,.731)
  }
  for(let [i,j,a] of tris)b.idx(start+i,start+j,start+a)
  if(height)continue
  for(let ring of loops){
   for(let j=0;j<ring.length;j++){
    let a=ring[j],e=ring[(j+1)%ring.length],key=min(a,e)*10000+max(a,e)
    const prior=edges.get(key)
    if(!prior){edges.set(key,[u,v]);continue}
    let [x,y,z]=local[a],[X,Y,Z]=local[e]
    let d=hypot(x-X,z-Z)
    if(d<.48||hypot(prior[0]-u,prior[1]-v)<.119)continue
    // A ridge or hip cap. Both gables are solid right out to the bargeboards.
    let cap=tint(shingles,isTile?1.132:1.052)
    if(isTile)q.pipe([x,y+.032,z],[X,Y+.032,Z],.089,cap,finish,.088,6,false)
    else q.beam([x,y+.006,z],[X,Y+.006,Z],.061,.164,cap,finish)
    if(abs(Y-y)<.033&&d>weight&&d>3.815&&abs(u+prior[0])+abs(v+prior[1])<.346){
     weight=d;best=[x,y,z,X,Z]
    }
   }
  }
 }
 if(!l)return
 for(let i=0;i<drip.length;i++){
  const [x,y,z]=local[drip[i]],[X,Y,Z]=local[drip[(i+1)%drip.length]]
  const d=hypot(x-X,z-Z)
  if(d<.009||abs(Y-y)>3*d)continue
  q.beam([x,y-.103,z],[X,Y-.103,Z],.191,.114,eaveColor,M.PLANK)
  if(d>1.031){
   q.beam([x,y-.022,z],[X,Y-.022,Z],.049,.173,tint(shingles,.866),M.METAL)
   if(l===2&&abs(y-Y)/d<.061)
    q.beam([x,y-.084,z],[X,Y-.084,Z],.09,.204,tint(trim,.943),M.METAL)
  }
 }
 // A short masonry chimney on larger ridges. This detail is inferred.
 if(palette.chimney!==false&&best&&row[1]===0&&weight>5.09&&row[0]%5!==0){
  let [x,y,z,X,Z]=best,r=rng(36*row[0]+347)
  let t=r.pick([.22,.697,.747])
  const u=mix(x,X,t),v=mix(z,Z,t)
  let c=isTile?color:r.pick([0x89503c,0x934e37,0x996451,0x855744,0x8d6753])
  let h=r.b(.701,1.277),w=r.b(.574,.914)
  q.box(u,y+(h-.921)*.5,v,w,h+.921,.566,c,isTile?side:M.BRICK)
  q.box(u,y+h-.165,v,w+.094,.081,.637,tint(c,1.091),M.BRICK)
  q.box(u,y+h,v,w+.158,.098,.701,0xb19d88,M.CONCRETE)
  if(l===2){
   q.box(u,y+h+.163,v,w*.705,.256,.334,0x725242,M.BRICK)
   q.box(u,y+h+.298,v,w*.769,.058,.42,0x4c4942,M.METAL)
  }
 }
}
