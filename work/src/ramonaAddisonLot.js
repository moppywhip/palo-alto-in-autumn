// Ramona, between Addison and Lincoln. The same plan fixes the collision
// lines, the height under each foot and the boards or brickwork above it.
import {M,max,abs,tint,round} from './palette.js'
import {Frame,edge,inside} from './mesh.js'
import {roof,roofProfile,wall,clearance} from './roof.js'
import {Garden} from './palySouthGarden.js'

const paving=0xbfb4a0
function flatten(f,x,z){
 const [a,,b]=f.p(x,0,z)
 return [a,b]
}

class Yard extends Garden{
 constructor(id){
  super({site:{id}})
  this.floors=[]
 }
 post(f,x,z,r=.094){this.barrier(...flatten(f,x,z),r)}
 stop(f,x,z,w,d){this.solid(...flatten(f,x,z),w,d,f.a)}
 slab(f,w,d,h,c,m,top=m){
  this.floors.push((x,z)=>{
   const u=x-f.x,v=z-f.z
   return abs(u*f.u+v*f.v)<=w/2+.0005&&abs(v*f.u-u*f.v)<=d/2+.0005?h:null
  })
  this.at(f.x,f.z,f.a,(q,l)=>{
   const t=m===M.PLANK?.053:.049
   q.box(0,(h+.08-t)/2,0,w,h-.08-t,d,c,m,31)
   q.box(0,h-t/2,0,w+.008,t,d+.003,tint(c,1.068),top,31)
   if(!l)return
   q.front(0,h-t-.014,d/2+.002,w,.019,tint(c,.651))
   if(top===M.PLANK&&l===2){
    const n=max(1,round(d/.121))
    for(let j=1;j<n;j++)q.flat(0,h+.0012,d*(j/n-.5),w,.008,tint(c,.704))
   }
  })
 }
 // f is the outward normal of the door. A wide porch may be offset
 // either side of the actual stair. n counts the rise onto the porch.
 steps(f,h,d,w,n,c=paving,m=M.CONCRETE,landing=w,offset=0,run=.306){
  const top=m===M.BRICK?M.BRICKWALK:m
  this.slab(f.sub(offset,d/2),landing,d,h,c,m,top)
  for(let i=1;i<n;i++){
   const y=h-(h-.139)*i/n
   this.slab(f.sub(0,d+(i-.5)*run),w,run,y,c,m,top)
  }
  return f.sub(0,d+(n-1)*run)
 }
 // The outside joint of the entrance walk follows Ramona's inner
 // sidewalk edge, even when the house is skewed on its lot.
 walk(f,w,c=paving,m=M.CONCRETE,zAtStreet=null,v=w){
  const left=flatten(f,-w/2,-.001),right=flatten(f,w/2,-.001)
  const X=77.756,Z=zAtStreet??f.z-(X-f.x)*f.u/f.v
  const ring=[...left,...right,X,Z-v/2,X,Z+v/2]
  this.patch(ring,.142,c,m)
  if(m===M.CONCRETE)this.plan.push((b,l)=>{
   if(!l)return
   const n=max(1,round((X-f.x)/1.143))
   for(let i=1;i<n;i++){
    const t=i/n,x=f.x+(X-f.x)*t,z=f.z+(Z-f.z)*t
    new Frame(b,x,z).flat(0,.144,0,.017,w+(v-w)*t,tint(c,.701))
   }
  })
 }
 patch(ring,h,c,m){
  this.floors.push((x,z)=>inside(x,z,ring)?h:null)
  this.plan.push(b=>b.poly([ring],h,c,m))
 }
 grade(x,z){
  let y=null
  for(const at of this.floors){
   const h=at(x,z)
   if(h!=null&&(y==null||y<h))y=h
  }
  return y
 }
}

export function lot(id,[angle,outline,mesh,porch],palette,grounds,details){
 const survey={0:id,1:0,9:[angle],10:mesh}
 const {base,color,side,foundation=0x948673}=palette
 const sections=mesh[4].map((_,i)=>{
  const {cx,cz,a,w}=edge(outline,i)
  return [cx,cz,a,w,roofProfile(survey,i,w)]
 })
 // A recessed entrance takes five measured edges at ground level.
 // The gable and upstairs windows still run across the full frontage.
 const upper=porch&&edge([...outline.slice(0,2),...outline.slice(10,12)],0)
 const frames=(b,draw=false)=>{
  const full=sections.map(([x,z,a,w,knots],i)=>{
   const f=new Frame(b,x,z,a)
   f.w=w;f.knots=knots
   if(draw){
    const h=porch&&i>0&&i<4?porch[3]+.074:0
    wall(f,h?[[-w/2,h],[w/2,h]]:knots,base,color,side,foundation)
   }
   return f
  })
  if(!porch)return full
  const [u,w,d,h,profile]=porch
  const f=new Frame(b,upper.cx,upper.cz,upper.a)
  f.w=upper.w
  f.knots=roofProfile({10:{4:[profile,mesh[4][5]]}},0,f.w)
  f.porch={x:u,w,d,h,door:full[2]}
  if(draw){
   const a=u-w/2,c=u+w/2
   const crown=[[-w/2,clearance(f.knots,a)],
    ...f.knots.filter(([x])=>x>a&&x<c).map(([x,y])=>[x-u,y]),
    [w/2,clearance(f.knots,c)]]
   wall(f.sub(u,0),crown,h,color,side,null)
   f.box(u,h-.043,-d/2,w+.013,.091,d+.003,palette.trim,M.PLANK,33)
  }
  return [f,...full.slice(5)]
 }
 const yard=new Yard(id)
 grounds(yard,frames(null))
 const height=max(...mesh[2].filter((_,i)=>i%3===2))*.001
 return {
  id,yard,frames,
  prepare(row){
   row[2]=height
   row[4]=outline
   row[9]=[angle]
   row[10]=mesh
   row[11]=null
  },
  house(b,rec,l,nav){
   if(nav){
    for(const insert of yard.barriers)insert(nav)
    return
   }
   const F=frames(b,true)
   roof(b,survey,l,{finish:M.ROOF,...palette,chimney:false})
   details(F,l,b)
   for(const paint of yard.plan)paint(b,l)
  }
 }
}
