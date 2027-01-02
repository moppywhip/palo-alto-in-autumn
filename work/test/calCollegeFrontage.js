// Follow the paths beyond the first gables on College. Check actual
// treads, porch landings, and the openings beneath the upstairs units.
import assert from 'node:assert/strict'
import {surface} from './surface.js'

export function collegeFrontage(f,world,{both,foot}){
 const around=[[227.89,-182.106],[227.638,-178.806],[226.676,-177.57]]
 for(const path of [
  [[231.341,-187.56],[231.361,-177.028],[231.357,-171.367]],
  [...around,[226.792,-174.469],[226.773,-152.916],[226.752,-148.019],[227.36,-147.628],
   [236.925,-147.647],[237.305,-149.792],[236.741,-150.991],[235.812,-153.167],
   [235.805,-163.519],[235.819,-169.65]],
  [...around,[226.528,-174.19],[226.658,-158.077],[225.998,-157.074],[220.777,-156.372],
   [219.293,-158.918],[218.779,-159.933],[216.224,-158.686]],
  [[219.012,-182.06],[219.129,-179.454],[219.912,-176.323],[219.82,-174.359]],
  [[214.819,-186.951],[214.903,-181.448],[215.402,-179.858],[216.255,-178.55],[215.58,-173.169]]
 ])both(path)
 const stairs=f.sub(231.321,-175.718,Math.PI+.0037).sub(-4.01,0,Math.PI/2)
 const treads=[]
 for(let i=0;i<=14;i++){
  const p=stairs.sub(-11.855+(i+.5)*.272,.488)
  const h=world.nav.floor(p)
  assert(Math.abs(h-(.159+.175*Math.min(14,i+1)))<.004,'Steel stair '+[i,h])
  const dx=p.x-f.x,dz=p.z-f.z
  treads.push([dx*f.u+dz*f.v,dz*f.u-dx*f.v])
 }
 return function inspect(id,b,l){
  const check=(p,x,y,z,t=.049)=>{
   const d=surface(b,p,x,y,z+.116)
   assert(Math.abs(d-z)<t,'College elevation at '+[id,l,x,y,d,z])
  }
  if(id===44729){
   const q=f.sub(231.321,-175.718,Math.PI+.0037)
   for(const x of [-2.657,0,2.63]){
    check(q,x,1.168,-5.864)
    assert(!world.nav.occupied(q.sub(x,-2).x,q.sub(x,-2).z,.28))
    foot(b,231.321-x,-173.82)
   }
   check(q,-2.012,3.889,.08)
   check(stairs,-5.283,3.721,.117)
   for(const [x,z]of treads)foot(b,x,z)
  }
  if(id===44714){
   const q=f.sub(221.261,-173.477,Math.PI+.0064)
   check(q,1.612,1.812,.149)
   check(q,-3.093,2.056,2.009,.083)
   for(const z of [-178.96,-175.613,-175.269,-174.916])foot(b,219.692,z)
   for(const z of [-181.74,-178.075,-175.039])foot(b,215.433,z)
  }
  if(id===44728)check(f.sub(216.497,-157.763,Math.PI+.033),.317,1.326,.138)
 }
}
