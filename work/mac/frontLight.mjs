// Outdoor light through real openings. Collect at print time, before the
// cell storage is reused. A clear pane needs a source behind it. Skylights,
// bus shelters and display cases are not light sources in their own right.
import {M} from '../src/palette.js'
import {lights271} from '../src/unionTables.js'
import {venues} from './fixtures.mjs'
const step=4
const key=(x,z)=>x+z*65536
const bin=x=>Math.floor(x/step)
const clip=x=>Math.max(0,Math.min(1,x))

export function lampLevel(u,v){
 if(u>-.5||v>-.5)return 0
 const k=t=>(Math.floor(-.5*t+.75)-1)>>7
 const f=clip(((k(u)+8*k(v)+.5)/64-.541)/.102)
 return f*f*(3-2*f)
}
export class FrontLight {
 panes=[]
 clear=[]
 lamps=new Map()
 constructor(rooms=venues){
  for(const r of rooms)for(const [x,y,z,radius,power] of r.lights)
   this.add(x,y,z,Math.min(1.7,power*radius*.51))
 }
 add(x,y,z,value){
  if(y<1.447||y>5.2||value<.00001)return
  // Consolidate triangulated bulbs into 20 cm bins. This is used only
  // to decide how bright the room appears from each opening.
  const k=key(bin(x),bin(z))
  if(!this.lamps.has(k))this.lamps.set(k,new Map())
  const tiles=this.lamps.get(k)
  const id=key(Math.floor(5*x),Math.floor(5*z))*32+Math.floor(5*y)
  const lamp=tiles.get(id)
  if(lamp)lamp.value=Math.min(2.2,lamp.value+value)
  else tiles.set(id,{x,y,z,value})
 }
 gather({i,ii,v,c,n}){
  for(let j=0;j<ii;j+=3){
   const p=i[j],a=p*5,k=p*4,m=n[k+3]
   if(m===M.GLOW){
    if(v[a+1]<1.3||v[a+1]>5.4||c[k]<160||c[k+1]<90)continue
    const b=i[j+1]*5,t=i[j+2]*5
    const dx=v[b]-v[a],dy=v[b+1]-v[a+1],dz=v[b+2]-v[a+2]
    const tx=v[t]-v[a],ty=v[t+1]-v[a+1],tz=v[t+2]-v[a+2]
    const twice=Math.hypot(dy*tz-dz*ty,dz*tx-dx*tz,dx*ty-dy*tx)
    this.add(v[a]+(dx+tx)/3,v[a+1]+(dy+ty)/3,v[a+2]+(dz+tz)/3,twice*4.25*c[k+1]/255)
    continue
   }
   if(m!==M.WINDOW&&m!==M.BLINDS&&m!==M.COATED_GLASS)continue
   if(n[k+1]||i[j+1]!==p+1||i[j+2]!==p+2||i[j+3]!==p||i[j+4]!==p+2||i[j+5]!==p+3)continue
   j+=3
   const foot=v[a+1],h=v[a+11]-foot
   if(h<.37||foot>7.45||foot<-.24||h>5.5)continue
   const x=.5*(v[a]+v[a+10]),z=.5*(v[a+2]+v[a+12])
   const dx=v[a+5]-v[a],dz=v[a+7]-v[a+2]
   const w=Math.hypot(dx,dz)
   if(w<.295||w>20)continue
   const nx=-dz/w,nz=dx/w
   if(m===M.COATED_GLASS){
    if(foot>1.33||h<1.246||w<.386||c[k+2]===255)continue
    // A folded door occupies less than the clear width behind it.
    if(Math.abs(x-lights271.x)<3.43&&Math.abs(z-lights271.z)<1.18)continue
    this.clear.push([x,foot+h*.5,z,nx,nz,w*.5,h*.5])
   }else{
    const level=lampLevel(v[a+3],v[a+4])
    if(level<.049)continue
    this.panes.push([x,foot+h*.5,z,nx,nz,w*.5,h*.5,level*(m===M.BLINDS?.321:.73)])
   }
  }
 }
 brightness([x,y,z,nx,nz,w,h]){
  const r=w+4.8
  let amount=0
  for(let a=bin(x-r);a<=bin(x+r);a++)for(let b=bin(z-r);b<=bin(z+r);b++){
   const nearby=this.lamps.get(key(a,b))
   if(!nearby)continue
   for(const lamp of nearby.values()){
    const dx=x-lamp.x,dz=z-lamp.z
    const d=nx*dx+nz*dz
    if(d<.268||d>=5.4)continue
    const u=Math.max(0,Math.abs(nz*dx-nx*dz)-w*.74)
    const v=Math.max(0,Math.abs(lamp.y-y)-h*.71)
    let q=.048*d*d+.178*u*u+.124*v*v
    if(q<1)amount+=lamp.value*(1-q)**2
   }
  }
  return amount<.081?0:.13+1.68*amount/(1.14+amount)
 }
 sources(){
  const list=this.panes.slice()
  // Local Union has three openings to the air at lunch. Exclude the
  // stacked leaves and use the actual widths between the two teal posts.
  for(const u of [-1.93,0,1.93]){
   list.push([lights271.x+u,lights271.y+1.454,lights271.z-.616,0,1,u?1.166:.556,1.403,1.594])
  }
  for(const a of this.clear){
   const brightness=this.brightness(a)
   if(brightness)list.push([...a,brightness])
  }
  return list
 }
}

// One cell references all the rectangles that can illuminate any of its
// points. A continuous falloff goes to zero just inside this footprint.
export function frontGrid(list){
 let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity
 const tiles=new Map()
 const k=.5*step
 for(let j=0;j<list.length;j++){
  const a=list[j], [x,y,z,nx,nz,w,h,energy]=a
  if(a.length!==8||!a.every(Number.isFinite)||w<=0||h<=0||energy<=0||
      Math.abs(nx*nx+nz*nz-1)>.001||w>12||h>3.5||Math.abs(x)>4200||Math.abs(z)>4200)
   throw Error('Invalid window light '+a)
  const reach=2.625+Math.min(1,energy)*1.933
  const span=w+reach*.57
  const centerX=x+nx*reach*.5,centerZ=z+nz*reach*.5
  const ex=Math.abs(nz)*span+Math.abs(nx)*reach*.5+.045
  const ez=Math.abs(nx)*span+Math.abs(nz)*reach*.5+.045
  for(let u=bin(centerX-ex);u<=bin(centerX+ex);u++)for(let v=bin(centerZ-ez);v<=bin(centerZ+ez);v++){
   const dx=u*step+k-x,dz=v*step+k-z
   const half=k*(Math.abs(nx)+Math.abs(nz))+.045
   if(Math.abs(dx*nz-dz*nx)>span+half||Math.abs(dx*nx+dz*nz-reach*.5)>reach*.5+half)continue
   const tile=key(u,v)
   if(!tiles.has(tile))tiles.set(tile,[])
   tiles.get(tile).push(j)
   x0=Math.min(x0,u);x1=Math.max(x1,u)
   z0=Math.min(z0,v);z1=Math.max(z1,v)
  }
 }
 const cols=x1-x0+1,rows=z1-z0+1
 if(!tiles.size||cols*rows>1048576)throw Error('Window light grid outside city limits')
 let refs=0,peak=0
 for(const t of tiles.values()){refs+=t.length;peak=Math.max(peak,t.length)}
 const spans=12,start=spans+2*cols*rows,data=start+refs
 const u=new Uint32Array(data+list.length*8),f=new Float32Array(u.buffer)
 u.set([0x57494e31,u.length,x0,z0,cols,rows,start,data,refs,list.length,peak,step])
 let pos=start
 for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){
  const t=tiles.get(key(x,z))
  if(!t)continue
  const i=spans+2*(x-x0+(z-z0)*cols)
  u[i]=pos-start;u[i+1]=t.length
  u.set(t,pos);pos+=t.length
 }
 for(let j=0;j<list.length;j++)f.set(list[j],data+8*j)
 return Buffer.from(u.buffer)
}
