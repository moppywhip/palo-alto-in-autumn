// Separate survey polygons for the concrete, raised entries and fences.
// All metres are in the same street grid as the city's roof outlines.
import {Frame,bounds,inside} from './mesh.js'
import {M,hypot,atan2,rng,tint,min,max,ceil,round} from './palette.js'
import {clearUnderstory} from './sitePlants.js'
import {bush} from './garden.js'
import {bunch,sedge} from './bryantNeighborsGrass.js'
import {verge} from './bryantNeighborsVerge.js'
import {rect,walls,W,E} from './bryantNeighborsRoof.js'

export const brick=0xac694e,stone=0xc3b7a4,loam=0x745337
export const cedar=0x986947,grass=0x7c944a
const leaf=0x4c692e
export function walkEdge(east,z){
 return east?178.859-.00074*(z-2480):162.224-.00025*(z-2480)
}
function poly(f,p){
 const r=[]
 for(let i=0;i<p.length;i+=2){
  const [x,,z]=f.p(p[i],0,p[i+1])
  r.push(x,z)
 }
 return r
}

export function slab(p,c=stone,m=M.AGGREGATE,y=.146){
 return {p,c,m,y}
}
export function strip(x,z,X,Z,c=stone,m=M.AGGREGATE,y=.146){
 return slab(rect(x,z,X,Z),c,m,y)
}
export function ribbon(w,track,c=stone,m=M.AGGREGATE,y=.153){
 const a=[],b=[]
 for(let i=0;i<track.length;i+=2){
  const x=track[i],z=track[i+1]
  const u=max(0,i-2),v=min(track.length-2,i+2)
  const dx=track[v]-track[u],dz=track[v+1]-track[u+1],s=w*.5/hypot(dx,dz)
  a.push(x-s*dz,z+s*dx);b.unshift(x+s*dz,z-s*dx)
 }
 return slab(a.concat(b),c,m,y)
}

// A landing listed at the wall and the flight projecting from it.
// The top faces are the same polygons sampled by the foot solver.
export function stoop(x,z,angle,w,d,y,tread=w,step=.321,c=stone,m=M.CONCRETE,start=.143){
 const q=new Frame(null,x,z,angle)
 const n=max(1,ceil((y-start)/.11)),parts=[]
 for(let j=0;j<n;j++){
  const t=j?tread:w,a=j?d+(j-1)*step:0,b=j?d+j*step:d
  const h=y-(y-start)*j/n
  parts.push({...slab(poly(q,rect(-t*.5,a,t*.5,b)),c,m,h),rise:[x,z,angle,t,a,b]})
 }
 return parts
}

export function drive(east,x,z,w,c=stone,m=M.AGGREGATE){
 const X=walkEdge(east,z)+(east?-.046:.046)
 return {...strip(min(x,X),z-w/2,max(x,X),z+w/2,c,m),crossing:[east?176.14:164.94,z,east?W:E,w]}
}

function paving(f,l,parts){
 for(const {p,c,m,y,rise,crossing}of parts){
  f.b.poly([p],y,c,m)
  if(rise){
   const [x,z,angle,t,a,b]=rise,q=f.sub(x,z,angle)
   const side=m===M.BRICKWALK?M.BRICK:m
   const tone=tint(c,.789)
   q.box(0,(y+.08)*.5,(a+b)*.5,t,y-.08,b-a,tone,side,13)
   if(l)q.box(0,y-.022,b+.012,t+.038,.043,.029,tint(c,1.063),side)
  }
  if(!l||!crossing||m!==M.AGGREGATE)continue
  const [x,z,X,Z]=bounds(p)
  const n=round((X-x)/2.267),cut=tint(c,.683)
  for(let k=1;k<n;k++)f.flat(x+k*(X-x)/n,y+.002,(z+Z)/2,.012,Z-z,cut,M.CONCRETE)
  if(Z-z>3.83)f.flat((x+X)/2,y+.0026,(z+Z)/2,X-x,.014,cut,M.CONCRETE)
 }
}

function timber(q,l,length,h,c){
 q.box(0,.115+h/2,0,length,h,.076,c,M.PLANK,31)
 if(!l)return
 const n=max(1,round(length/1.909)),w=.098
 for(let j=0;j<=n;j++)q.box((length-w)*(j/n-.5),.139+h/2,-.028,w,h+.049,.152,tint(c,.878),M.PLANK,31)
 for(let v of [.284,h-.058])q.box(0,v,-.059,length,.097,.061,tint(c,.948),M.PLANK,31)
 q.box(0,h+.132,0,length,.045,.113,tint(c,1.118),M.PLANK)
 if(l===2){
  const n=ceil(length/.162)
  for(let j=1;j<n;j++)q.front(length*(j/n-.5),.115+h/2,.041,.009,h,tint(c,.583),M.PLANK)
 }
}
function rail(q,l,length,h,c,iron){
 const a=iron?.024:.052,b=iron?.048:.09,t=iron?M.IRON:M.PLANK
 if(!l)q.front(0,.116+h/2,0,length,h,c,M.FENCE)
 for(let y of [.247,h+.063])q.box(0,y,0,length,a*1.42,b,c,t)
 const posts=max(1,round(length/1.72))
 for(let j=0;j<=posts;j++){
  const x=(length-b)*(j/posts-.5)
  q.box(x,.164+h/2,0,b,h+.082,b,c,t)
  if(l===2)q.box(x,.212+h,0,b+.031,.027,b+.031,tint(c,1.181),t)
 }
 if(!l)return
 const n=max(1,round(length/(iron?.128:.142)))
 for(let i=0;i<n;i++){
  const x=length*((i+.5)/n-.5)
  q.box(x,.126+h/2,b*.514,a*(iron?1:1.74),h-.021,a,c,t,31)
 }
}
// Keep the top and flanks of a sheared privet hedge flat. Its outer
// twigs break up the silhouette without reaching into the gate opening.
function clipped(q,l,length,h,c,t,R){
 q.box(0,.113+h*.49,0,length,h*.979,t*.914,tint(c,.814),M.MOSS,31,[.61,.65,1,1])
 if(!l)return
 const n=ceil(length/(l===2?.38:.61)),m=ceil(h/(l===2?.43:.719))
 for(let i=0;i<n;i++){
  const x=length*((i+.5)/n-.5)
  for(const s of [-1,1]){
   const normal=[-q.v*s,0,q.u*s]
   for(let j=0;j<m;j++)q.b.spray(q.p(x+R.b(-.053,.053),.145+h*(j+.656)/(m+.208),s*t*R.b(.486,.529)),q.a,
    R.b(-.269,.231),length/n*1.591,h/m*1.259,R.b(-1.201,1.417),tint(c,R.b(.792,1.194)),
    M.SHRUB,normal,.753+.219*(j+.5)/m,(i+j)%2)
  }
  q.b.spray(q.p(x,.116+h,R.b(-.076,.076)),q.a,-1.441,length/n*1.583,t*1.179,R.b(-.227,.293),
   tint(c,R.b(1.04,1.294)),M.SHRUB,[0,1,0],1,i%2)
 }
}

function screens(f,l,g,fences,seed){
 const R=rng(seed)
 for(const [x,z,X,Z,h,kind='cedar',c=cedar,t=.17]of fences){
  const q=f.sub((x+X)/2,(z+Z)/2,atan2(Z-z,X-x)),d=hypot(X-x,Z-z)
  if(g){g.wall(x,z,X,Z,t/2);continue}
  if(kind==='clipped')clipped(q,l,d,h,c,t,R)
  else if(kind==='cedar')timber(q,l,d,h,c)
  else if(kind==='rail'||kind==='iron')rail(q,l,d,h,c,kind==='iron')
  else if(kind==='hedge'){
   q.box(0,.12+h*.469,0,d,h*.918,t*.932,tint(c,.752),M.MOSS,31)
   const n=max(1,ceil(d/t))
   for(let i=0;i<n;i++)bush(q,d*((i+.5)/n-.5),.136,0,t*.72,h*R.b(.943,1.074),tint(c,R.b(.89,1.092)),R,l)
  }else{
   q.box(0,.066+h/2,0,d,h+.072,t,c,kind,31)
   if(l)q.box(0,h+.148,0,d+.022,.046,t+.048,tint(c,1.082),kind)
  }
 }
}

export function plant(f,l,id,groups){
 const R=rng(id*17)
 for(const [x,z,w,h,c=leaf,bloom=0]of groups){
  if(w<0){
   if(id===48022||id===48175)bunch(f,l,x,z,-w,h,c)
   else if(l)sedge(f,x,z,-w,h,c,R)
   continue
  }
  bush(f,x,.116,z,w,h,c,R,l,bloom)
 }
}
export function row(x,z,X,Z,count,w,h,c=leaf,bloom=0){
 const R=rng(h*1134+w*371+x-z)
 return Array.from({length:count},(_,j)=>{
  const t=(j+.5)/count
  return [x+t*(X-x)+R.b(-.094,.094),z+t*(Z-z)+R.b(-.094,.094),w*R.b(.87,1.104),
   h*R.b(.774,1.179),tint(c,R.b(.878,1.099)),bloom]
 })
}
// Do a single pass through the neighbourhood ground returns even when
// all 21 houses are present. Smaller validation scenes keep their other
// ground cover intact if they include only part of the surveyed block.
const planted=new WeakSet(),properties=new Map()
function replant(data){
 if(planted.has(data))return
 planted.add(data)
 const areas=[]
 for(const r of data.b)if(properties.has(r[0]))areas.push(properties.get(r[0]))
 clearUnderstory(data,(x,z)=>{
  if(z<2453||z>2659||x<127||x>212)return false
  return areas.some(([u,v,U,V])=>x>u&&x<U&&z>v&&z<V)
 })
}

export function lot({id,east=false,north,south,plan,top,siding,grounds=[],fences=[],beds=[],posts=[],build,
  extent=[east?178.67:127.16,north,east?211.744:162.385,south],access=[]}){
 properties.set(id,extent)
 const steps=grounds.filter(s=>s.y>=.137).sort((a,b)=>b.y-a.y)
 const drives=[...access,...grounds.filter(s=>s.crossing).map(s=>s.crossing)]
 return {
  id,extent,
  prepare(data,rec){
   if(rec[11])rec[11]=null
   replant(data)
  },
  grade(x,z){
   for(const {p,y}of steps)if(inside(x,z,p))return y
   return null
  },
  draw(b,rec,l){
   const f=new Frame(b)
   walls(f,plan,top,siding)
   paving(f,l,grounds)
   screens(f,l,null,fences,id)
   plant(f,l,id,beds)
   verge(f,l,id)
   build(f,l)
  },
  walls(g){
   const f=new Frame(null)
   g.poly(plan)
   for(const [x,z,r]of posts)g.disc(x,z,r)
   screens(f,0,g,fences,id)
   for(const [x,z,a,w]of drives)g.drives.push({id,f:f.sub(x,z,a),drive:[0,0,w],ds:0})
  }
 }
}
