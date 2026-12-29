import {TAU,cos,sin,smooth,blend} from './palette.js'
import {bell} from './tailor.js'
import {skin} from './cornea.js'

// The cheek runs into the ear with a single warm wash and a rolled edge.
export function ears(s){
 const {level,tone,world,span,ear,extra}=s
 for(let d of [-1,1]){
  const at=span*71*d
  s.surface(level===2?24:s.cabin?8:level?13:8,level===2?15:s.cabin?4:7,1,(u,v)=>{
   const r=sin(Math.PI*v)*.997+.003,a=u*TAU
   const x=cos(a)*r,y=sin(a)*r
   const h=smooth(.546,.295,v),rim=bell(r-.757,.203)
   const color=blend(tone,0xb1543f,.124+.536*bell(r,.536))
   const pos=at+d*(-.92*x-10.144*(1-h)+h*(6.553+3.19*rim))
   return [world(-3.1+x*12.63-y*3,85+y*21.47*ear,pos),color,skin,.879+.123*rim]
  },true,d<0)
  if(extra==='earrings'&&level===2){
   s.ell(world(1,66,at+d*6),3.8,4.1,4.2,0xc49445,17)
   s.ell(world(1,58,at+d*6),4.3,5.2,4.28,0xeadbc6,14)
  }
 }
}
