// Stone seating at the White Memorial Fountain. The four backrests
// have 29 chord segments each. Register the sitter on the cut stone
// between the inner lip (r 2.611) and the backrest (r 3.096).
import {connected} from '../campusBoundary.js'
import {pi,cos,sin} from '../palette.js'
import {seated} from '../pose.js'
export const pool={x:-2079.081,z:901.078,a:-.408504,level:10.26}
export const atClaw=(x,z)=>(x-pool.x)**2+(z-pool.z)**2<16.25**2
const groups=[[25,32,0,0,0,21,0,0,0],[0,0,0,0,0,0,0,0,0],[0,27,29,0,0,0,0,35,0],[0,0,0,0,0,0,22,30,0]]
export function fountainSeats(crowd){
 if(!connected)return
 const rows=crowd.nav.seatRows??=[]
 const base=10.11,raise=.025
 for(let j=0;j<4;j++){
  const a=pool.a+j*pi/2
  const cx=pool.x+cos(a)*6.496-sin(a)*6.407
  const cz=pool.z+sin(a)*6.496+cos(a)*6.407
  for(let k=-4;k<=4;k++){
   const center=a+.77854+.369*k+pi
   const u=cos(center),v=sin(center)
   const x=cx-2.82*u,z=cz-2.82*v
   const style=groups[j][k+4]
   if(style){
    const person=crowd.design(seated,style)
    crowd.static.push({...person,x,y:base,z,a:center,support:{foot:0,raise,bench:true}})
   }else rows.push({site:'White Plaza',x,z,base,raise,layer:0,center,u,v,side:k<0?-1:1,survey:true})
  }
 }
}
