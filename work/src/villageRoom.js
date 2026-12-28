// The raised shop floor meets the sill 12 mm above the covered walk.
// Frontage coordinates are measured from the pavement. Furniture, walls
// and lights are measured from the finished floor.
import {M,pi,round,max,tint} from './palette.js'
import {swing} from './doors.js'
import {sign} from './atlas.js'
import {glazing,glass} from './display.js'

const steel=0xaaa69d,stone=0xb3a794
export function envelope(f,s,floor,wall,back,ceiling=0xece6dd,plinth=0xac9b87){
 const w=s.hi-s.lo-.013,D=s.depth,H=2.756
 const wood=!s.tile&&!s.carpet
 f.flat(0,0,-D*.5,w,D,floor,wood?M.MAPLE:s.carpet?M.FABRIC:M.STONE,s.carpet?[512,0,512+w,D]:wood?[0,100,w,100+D]:null)
 f.box(0,H+.025,-D*.5,w,.05,D,ceiling,M.PLANK,32)
 f.front(0,H*.5,-D,w,H,back,M.MATTE)
 for(const a of [-1,1]){
  const q=f.sub(a*w*.5,-D*.5,a*pi*.5)
  q.front(0,H*.5,0,D,H,wall,M.MATTE)
  q.box(0,.062,.021,D-.006,.123,.034,plinth,M.PLANK)
 }
 f.box(0,.062,-D+.021,w-.082,.123,.034,plinth,M.PLANK)
}
// Trim the opening and both flanks to an individual width and kick height.
// No part of the sweep projects into the walking lane under the eaves.
export function shopDoor(f,v,l,s,opt={}){
 const {offset:x,opening:w,recess:d,hinge}=s,r=w*.5,c=v.trim,
  {h=2.163,b=.27,sill=c,material=M.PLANK,spacing=2.22,glassStrength=.215,hardware=steel}=opt
 for(const k of [-1,1]){
  const edge=x+k*r,a=edge+k*.149,B=k*(v.w/2-.092),W=(B-a)*k,u=(a+B)/2
  f.box(edge+k*.053,1.202,-d*.5,.114,2.413,d+.226,c,M.PLANK)
  f.box(edge+k*.061,1.209,.121,.176,2.437,.084,tint(c,1.079),M.PLANK)
  if(l)f.box(edge+k*.093,1.213,.163,.027,2.387,.028,tint(c,.947),M.PLANK)
  if(W<.183){
   if(W>0)f.box(u,1.214,0,W+.019,2.436,.224,c,M.PLANK)
   continue
  }
  f.box(u,b*.5,0,W+.076,b,.137,sill,material)
  f.box(u,b,.023,W+.054,.047,.201,c,M.METAL)
  glazing(f,u,W,b+.014,2.417,max(1,round(W/spacing)),c,l,-.008,opt.bar||0,.052,glassStrength)
 }
 const door=f.sub(x,-d)
 f.box(x,2.422,-d*.5,w+.23,.088,d+.169,c,M.METAL)
 f.flat(x,.019,-d*.5,w,d+.011,stone,M.STONE)
 swing(door,l,null,w,h,c,hardware,hinge)
 glass(door,0,w,h,2.399,0,.247)
 if(l){
  f.flat(x,.021,-d-.456,w-.062,.811,0x564a40,M.FABRIC)
  if(v.unit)sign(door,0,h+(2.386-h)*.537,.046,.265,.107,v.unit,0xf6f2e3,'Sans',570,7)
  for(const k of [-1,1])door.box(k*r,2.278,0,.087,2.435-h,.143,c,M.METAL)
 }
}
export function boarding(f,x,y,z,w,h,c,d=.066,space=.228){
 const n=max(1,round(w/space))
 f.box(x,y,z,w,h,d,c,M.PLANK)
 for(let i=1;i<n;i++)f.box(x+w*(i/n-.5),y,z+d*.5,.006,h-.018,.003,tint(c,.642),M.PLANK,1)
}
// Small caps and the top light have a different sheen to the paper cards.
export function placard(q,x,y,z,w,h,uv,lit=false,c=0xffffff){
 q.box(x,y,z-.012,w+.016,h+.016,.026,0x564b46,M.METAL)
 q.front(x,y,z+.004,w,h,c,lit?M.LIT:M.SIGN,uv)
}
export function plaque(f,v,l,y,u,w,art){
 const z=v.d+.201
 f.box(u,y,z,w+.021,.303,.071,0xe3ddd5,M.PLANK)
 f.front(u,y,z+.04,w,.293,0xffffff,M.SIGN,art)
 if(!l)return
 for(let k of [-1,1])for(let j of [-1,1])f.disk(u+k*(w/2-.027),y+j*.123,z+.044,.012,.012,steel,M.CHROME,6)
 const a=u+w*.5+.247
 f.box(a,y,z-.005,.271,.326,.067,0x655a51,M.PLANK)
 f.box(a,y,z+.029,.237,.284,.014,0x594f48,M.PLANK)
 sign(f,a,y,z+.039,.208,.231,v.unit,0xf8ecda,'Fraunces',510,3)
}
