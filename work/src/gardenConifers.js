// Low side branches of trees left unlimbed along a property line.
// Length and azimuth are in world space, so a curtain reaching toward
// the sidewalk can stop short of a wall or the entrance to a building.
import {M,rng,tint} from './palette.js'
import {add} from './mesh.js'
import {circle,limb} from './botany.js'
import {needleSpray} from './sequoia.js'

export function skirt(b,l,x,z,branches,seed){
 for(const [j,[angle,y,len,dip]]of branches.entries()){
  const r=rng(seed*71+j)
  const bend=r.b(-.18,.252),bark=r.pick([0x64503c,0x673f31,0x654432])
  const tone=r.pick([0x4d6943,0x365634,0x48694e,0x486334])
  const f=t=>add([x,y,z],circle(angle+bend*t,len*t,-dip*t-.371*t*(1-t)))
  const k=.03+len*.0127
  limb(b,[f(0),f(.26),f(.568),f(.787),f(1)],[k,k*.78,k*.527,k*.279,.012],bark,M.BARK,l===2?6:3,r)
  const n=Math.ceil(len*3.37)
  for(let i=0;i<n;i++){
   const b0=rng(i*7361+j*2+seed)
   const s=i%2?1:-1,t=.16+(i+b0.b(.12,.832))*.823/n
   const v=f(t),a=angle+bend*t+s*b0.b(.553,1.412)*(1-t*.371)
   const d=b0.b(.803,1.257)*(1.127-.487*t),sag=b0.b(.273,1.049)
   const tip=add(v,circle(a,d,-sag)),chin=add(v,circle(a+.116*s,d*.43,-sag*.226))
   if(l===2)limb(b,[v,chin,tip],[.021,.013,.003],bark,M.BARK,3,b0)
   const ao=b0.b(.73,1.017)
   for(let m=0;m<(l===2?4:2);m++){
    const dir=a+(m===0?0:m===1?.239:m===2?-.864:.716)*s
    const top=m<2?v:chin
    const end=add(tip,circle(dir,.189+m*.112,b0.b(-.696,.137)))
    const w=m===0?1.303:m===1?1.082:.783
    needleSpray(b,top,end,w*(l===2?.977:1.19),m*1.36+b0.b(-.622,.338),
     tint(tone,b0.b(.83,1.143)),ao,m%2===0?22:21,l===2)
   }
  }
 }
}
