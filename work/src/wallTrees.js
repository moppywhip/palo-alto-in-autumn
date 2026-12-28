// Clearance for the lower limbs at real building footprints. Each tree
// carries at most two independent supporting planes. No new tree locations
// are inferred and the stem diameter and crown survey remain unchanged.
// The local plane normal points *toward* the obstruction. Its last
// component is the height where overhanging growth can resume.
import {bounds,inside} from './mesh.js'

const {abs,floor,hypot,min,max}=Math,cell=16
const key=(i,j)=>i*65536+j

export function perimeter(data){
 const index=new Map()
 for(const [id,kind,h,rise,p] of data.b){
  if(!p||p.length<6||h<1.99)continue
  const [x,z,X,Z]=bounds(p)
  if((X-x)*(Z-z)<5.8)continue
  const eave=h+.36+min(1.43,max(0,rise||0)*.52)
  const entry={x,z,X,Z,eave,p,id,kind,last:-1}
  for(let i=floor(x/cell);i<=floor(X/cell);i++)for(let j=floor(z/cell);j<=floor(Z/cell);j++){
   const k=key(i,j)
   if(!index.has(k))index.set(k,[])
   index.get(k).push(entry)
  }
 }
 let serial=0
 return function clearances(t){
  const [x,z,,h,r,diameter]=t
  const reach=1.343*r+hypot(t[8]?.[1]||0,t[8]?.[2]||0)*.01+.426
  const options=[]
  serial++
  for(let i=floor((x-reach)/cell);i<=floor((x+reach)/cell);i++)
   for(let j=floor((z-reach)/cell);j<=floor((z+reach)/cell);j++){
    const list=index.get(key(i,j))
    if(!list)continue
    for(const building of list){
     if(building.last===serial)continue
     building.last=serial
     const {p,id,eave}=building
     const ex=max(0,building.x-x,x-building.X),ez=max(0,building.z-z,z-building.Z)
     if(ex*ex+ez*ez>=reach*reach||(!ex&&!ez&&inside(x,z,p)))continue
     let dx=0,dz=0,d2=reach*reach
     for(let k=0,a=p.length-2;k<p.length;a=k,k+=2){
      const u=p[a]-x,v=p[a+1]-z,U=p[k]-p[a],V=p[k+1]-p[a+1]
      const t=min(1,max(0,-(u*U+v*V)/(U*U+V*V||1)))
      const X=u+U*t,Z=v+V*t,D=X*X+Z*Z
      if(D<d2){dx=X;dz=Z;d2=D}
     }
     const d=hypot(dx,dz)
     if(d<.26)continue
     // Space for wind, small window projections and the timber fascia.
     const gap=min(.471,max(.133,d*.142))
     const cap=max(.183,(diameter||.28)*.57,d-gap)
     const cost=d/max(.64,min(1,eave/(h*.531)))
     options.push({dir:[dx/d,dz/d,cap,eave],cost,d,id})
    }
   }
  options.sort((a,b)=>a.cost-b.cost)
  const out=[]
  for(const o of options){
   if(out.length&&o.dir[0]*out[0].dir[0]+o.dir[1]*out[0].dir[1]>.789)continue
   out.push(o)
   if(out.length===2)break
  }
  return out
 }
}
export function clearancePlanes(data){
 const inspect=perimeter(data)
 return data.t.map(t=>{
  const spans=inspect(t)
  return spans.length?spans.flatMap(p=>p.dir.map(n=>Math.round(n*1e5)/1e5)):null
 })
}
