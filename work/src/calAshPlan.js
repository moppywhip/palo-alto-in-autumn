// California Avenue between the mouth of Ash and El Camino. The frame
// runs from the centre of Ash along the surveyed avenue towards Caltrain.
// North-side displays face +z. South-side displays face -z.
import {Frame,bounds} from './mesh.js'
import {pi,min,max,M} from './palette.js'
import {pavement,ring,square} from './willowApproachCraft.js'

export const ash=b=>new Frame(b,-582.92351731,2510.2928951,-.0885746164359)
export const sidewalk=.139,threshold=.157,deck=.151
export function frontage(f,a,b,z){
 const q=f.sub((a+b)/2,z,z>0?pi:0)
 q.len=b-a
 return q
}
export function atAsh(x,z){
 const f=ash(null),dx=x-f.x,dz=z-f.z
 return [dx*f.u+dz*f.v,dz*f.u-dx*f.v]
}
export function wall(g,f,x,z,X,Z,pad=.041){
 const [a,,b]=f.p(x,0,z),[u,,v]=f.p(X,0,Z)
 g.wall(a,b,u,v,pad)
}
export function bollard(g,f,x,z,r){
 const [u,,v]=f.p(x,0,z)
 g.disc(u,v,r)
}
export function apron(){
 const p=pavement(),f=ash(null)
 const slab=(a,b,z,Z,c,m=M.CONCRETE,h=threshold)=>p.put(f,square((a+b)/2,(z+Z)/2,b-a,Math.abs(Z-z)),h,c,m)
 return {...p,slab}
}
// Civic roof polygons include arcades and porticos. Supply a separate
// outline for each walkable recess and a common platform for its steps.
export function site(id,draw,walls,pave){
 const s={id,
  // Some of the commercial parcels are classified as houses in the
  // roof survey. Keep their measured walks, stairs and forecourts as
  // the only approaches, including when reserving parking spaces.
  prepare(data,rec){if(rec[11])rec[11]=null},
  draw(b,rec,l){
   if(pave)pave.draw(b)
   draw(ash(b),l)
  },
  walls(g){walls(ash(null),g)}
 }
 if(pave?.slabs.length){
  s.grade=pave.grade
  s.extent=bounds(pave.slabs.flatMap(p=>p.points))
 }
 return s
}
export function solids(g,f,areas){
 for(const [a,b,z,Z]of areas)g.rect(f,(a+b)/2,(z+Z)/2,max(a,b)-min(a,b),max(z,Z)-min(z,Z),.04)
}
export function outline(g,f,vertices){g.poly(ring(f,vertices),.043)}
