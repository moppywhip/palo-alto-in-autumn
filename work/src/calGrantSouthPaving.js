// Thin hardscape over the city grade. A driveway supplies its own
// continuous section in the three areas cut from the ground survey.
import {M,pi} from './palette.js'
import {bounds,inside} from './mesh.js'
import {ring} from './willowApproachCraft.js'
import {cal,local} from './calBirchPlan.js'
import {stop} from './calBirchAshCorners.js'
import {sign} from './atlas.js'

export function yard(entries,features,drive){
 const f=cal(null)
 const polys=entries.map(([p,y,c,m])=>{
  const points=ring(f,p)
  return {points,y,c,m,box:bounds(points)}
 })
 const extent=bounds(polys.flatMap(v=>v.points))
 function grade(x,z){
  if(drive){
   const [u,v]=local(x,z),y=drive.grade(u,v)
   if(y!==null)return y
  }
  let h=null
  for(const {points,y,box:[a,b,A,B]} of polys){
   if(x>=a&&x<=A&&z>=b&&z<=B&&(h===null||h<y)&&inside(x,z,points))h=y
  }
  return h
 }
 function draw(q,l){
  for(let {points,y,c,m}of polys)q.b.poly([points],y,c,m)
  drive?.draw(q,l)
  features(q,l)
 }
 function block(g,q){
  drive?.block(g,q)
  features(q,0,g)
 }
 return {extent,grade,draw,block}
}

export function control(f,l,g,church){
 const [x,z,a]=church?[3.716,212.786,.027]:[-8.244,208.383,pi/2+.033]
 if(g)return g.post(f,x,z,.066)
 const q=f.sub(x,z,a)
 stop(q,l)
 if(!church)return
 q.pole(0,0,2.756,.884,.032,0x847d70,M.METAL,.028,7)
 for(let i=0;i<2;i++){
  const p=q.sub(0,0,i*pi/2),y=3.227+.233*i
  p.box(0,y,0,.871,.19,.031,0xe8e3d5,M.METAL)
  for(let h of [0,pi]){
   const r=p.sub(0,0,h)
   r.front(0,y,.018,.839,.165,0xfffbef,M.METAL)
   sign(r,0,y,.024,.695,.119,i?'ASH ST':'GRANT AV',0x383830,'Sans',690,2)
  }
 }
}
