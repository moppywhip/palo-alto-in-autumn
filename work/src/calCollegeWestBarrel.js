// 580 College. A shallow barrel vault runs along the length of the
// original office, above the garage. Three strips of skylights follow it.
import {pi,M} from './palette.js'
import {facet} from './willowApproachCraft.js'

const fleece=0xb7afa2,rim=0x9f9e96,silver=0xc2bfb7
const arch=x=>6.846-1.019*(x/7.639)**2
export function barrel(f,l,color){
 const q=f.sub(-286.474,-211.097,-.0022)
 const half=7.625,d=34.472
 const count=l?12:6
 for(let i=0;i<count;i++){
  const a=(i/count*2-1)*half,b=((i+1)/count*2-1)*half
  const A=arch(a),B=arch(b),top=x=>A+(B-A)*(x-a)/(b-a)
  facet(q,[a,-d,b,-d,b,.035,a,.035],top,fleece,M.ROOF,.12,color)
  for(let [z,g]of [[0,1],[-d,-1]]){
   let p=q.sub(0,z,g>0?0:pi),u=g>0?a:-b,v=g>0?b:-a
   const low=x=>g<0?5.531:arch(x)-.437
   p.b.quad(p.p(u,low(u),0),p.p(v,low(v),0),p.p(v,arch(v)-.102,0),p.p(u,arch(u)-.102,0),color,M.STUCCO)
   p.beam([u,arch(u)-.05,.042],[v,arch(v)-.05,.042],.094,.12,rim,M.METAL)
  }
 }
 for(let s of [-1,1]){
  q.box(s*7.609,5.737,-d/2,.145,.191,d+.082,rim,M.METAL)
  if(!l)continue
  for(let z of [-3.723,-22.151,-32.601])q.pole(s*7.608,z,.093,5.689,.049,rim,M.METAL,.049,7)
 }
 if(!l)return
 for(let x of [-4.856,0,4.856])for(let z of [-3.668,-10.637,-17.825,-24.107,-31.188]){
  const h=arch(x)
  q.box(x,h+.066,z,1.087,.379,3.451,silver,M.METAL,15)
  q.box(x,h+.265,z,1.16,.039,3.513,0x475359,M.SLATE,31)
  if(l===2)for(let i=-1;i<2;i++)q.flat(x,h+.294,z+i*.981,1.145,.052,silver,M.METAL)
 }
}
