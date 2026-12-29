import {pi,TAU,sin,cos,min,max,sqrt,mix,smooth,tint,M} from './palette.js'
import {unit,sub,normal} from './mesh.js'
import {patch,bell} from './tailor.js'

const charcoal=0x22252b,foam=0x2c2e31,webbing=0x393130,brass=0xc4995a
// Taper the hair under the liner. Keep the same curls over the temples
// and the gradual transition to the nape of the uncovered head.
export function underHelmet(world){
 return (x,y,z)=>{
  const fit=smooth(97,189,y)
  return world(x*(1-.14*fit),y-23*fit,z*(1-.154*fit))
 }
}

// A rolled shell, dark inner liner, rear adjuster, short visor and
// paired slots over each ear. Each slot is an opening in the shell.
// Angles and cutouts are shared by the near and middle meshes.
export function helmet(b,world,level,paint,accent,span=1){
 const near=level===2
 const ring=near?96:level?44:21
 const at=(a,v,h=0)=>{
  const t=1.57*v,C=cos(a),S=sin(a),r=cos(t)
  const edge=119+20*C+6*bell(C-.088,.32)
  const vent=3.591*cos(6*a)*sin(pi*v)**2
  const d=h+vent
  return world(-6+(129+d-3*C)*C*r,edge+(245-edge+d)*sin(t),S*span*(103+d)*r)
 }
 const rim=(v,w,c,m,n=ring)=>patch(b,n,2,(u,k)=>[at(u*TAU,mix(v,w,k),1.89*sin(pi*k)+.82),c,m])
 const ell=(x,y,z,r,l,d,c,m=M.MATTE)=>b.ball(world(x,y,z),r*.001,l*.001,d*.001,c,m,near?20:11,near?11:6)
 // Liner visible from below and at the bottoms of the rolled vents.
 if(level)patch(b,ring,near?19:11,(u,v)=>{
  const rise=v*.961
  return [at(u*TAU,rise,-8.39),v<.147?foam:0x14171b,M.MATTE,.629+.216*smooth(.264,0,v)]
 })
 patch(b,ring,5,(u,v)=>{
  const t=TAU*u
  return [at(t,.041-.061*sin(v*pi),-7.388+8.38*cos(pi*v)),v<.3?charcoal:foam,M.MATTE,.817]
 },true,true)
 if(!level)patch(b,ring,8,(u,v)=>[at(u*TAU,v),paint,M.IRON])
 if(level){
  // Split the side panels along the long axis of each opening. The
  // corner and side vertices are shared by the adjacent curved surfaces.
  for(const [v,lo,hi,holes] of [[.283,.032,.415,[[.818,1.502],[1.71,2.362],[2.607,2.914]]],
                                  [.561,.415,1,[[.388,1.356],[1.728,2.735]]]]){
   let previous=0
   const panel=(a0,a1,hole)=>{
    const cols=near?max(14,Math.ceil((a1-a0)*32)):max(4,Math.ceil((a1-a0)*9))
    for(let d of [-1,1]){
     const side=(u,top)=>{
      const t=mix(a0,a1,mix(u,.5-.5*cos(u*pi),near?.731:.394))
      const rounding=v>.5?.098:.057
      const k=min(1,min(t-a0,a1-t)/rounding)
      return [t*d,v+top*(hole?.046:0)*sqrt(max(0,1-(1-k)**2))]
     }
     for(let top of [-1,1]){
      const end=top<0?lo:hi
      patch(b,cols,near?9:5,(u,k)=>{
       const [a,q]=side(u,top)
       return [at(a,mix(q,end,k)),paint,M.IRON]
      },false,d!==top)
      if(!hole)continue
      patch(b,cols,4,(u,k)=>{
       const [a,q]=side(u,top)
       const roll=.00852*sin(pi*k)
       return [at(a,q-top*roll,-k*9.218),k<.26?tint(paint,.873):charcoal,M.MATTE,1-.473*k]
      },false,d===top)
     }
    }
   }
   for(let [a,z] of holes){panel(previous,a,false);panel(a,z,true);previous=z}
   panel(previous,pi,false)
  }
 }
 rim(.006,.057,charcoal,M.MATTE)
 if(level)rim(.052,.067,accent,M.IRON)
 // A small front lip casts a real shadow across the forehead.
 for(let down of [false,true]){
  patch(b,near?34:14,4,(u,v)=>{
   const a=(u-.5)*1.756,w=sin(pi*u)**.749
   return [world(-6+(119+v*22*w)*cos(a),119+20*cos(a)-3.05*v*w-(down?3.06:0),span*(99+8*v*w)*sin(a)),down?charcoal:accent,M.MATTE]
  },false,down)
 }
 if(level){
  for(let d of [-1,1]){
   // Two lines of colour climb over the crown.
   for(let rear of [false,true])patch(b,near?4:2,near?35:15,(u,v)=>{
    const rise=mix(.087,.997,v),angle=d*(.031+.059*u)
    return [at(rear?pi+angle:angle,rise,.937),accent,M.IRON]
   },false,d<0)
   if(near)for(const a of [1.142,2.166]){
    const p=at(d*a,.138,.811)
    b.ball(p,.0041,.0041,.0041,brass,M.METAL,13,7)
   }
  }
  // Rear lamp with a dark bezel and a short amber reflector each side.
  ell(-134,119,0,5,9,21,charcoal)
  ell(-136.73,119,0,4,6.73,18.304,0xbf382e,M.IRON)
  for(let j=-2;j<=2;j++)ell(-140.023+.711*j*j,119,j*5.276,1.194,1.391,1.413,0xff4723,M.GLOW)
  for(let d of [-1,1])patch(b,11,3,(u,v)=>{
   const a=pi+d*(.241+.294*u)
   return [at(a,.097+.052*v,.916),0xffc278,M.IRON]
  },false,d<0)
 }
 // Two flat woven bands join below the ear. Use a curved chin loop,
 // avoiding a straight section that would cut through the cheek.
 for(let d of [-1,1]){
  const belt=(pts,w)=>{
   const round=t=>Math.sign(t)*Math.abs(t)**.53
   patch(b,near?12:6,pts.length-1,(u,v,i,j)=>{
    const [x,y,z]=pts[j]
    const along=unit(...sub(pts[min(j+1,pts.length-1)],pts[max(0,j-1)]))
    const out=normal(along,[1,0,0]),across=normal(out,along)
    const t=TAU*u,a=round(cos(t))*w,c=round(sin(t))*1.121
    const delta=k=>across[k]*a+out[k]*c
    return [world(x+delta(0),y+delta(1),d*span*(z+delta(2))),Math.abs(a)>.879*w?0x513f31:webbing,77]
   },true,d>0)
  }
  belt([[44,141,87],[34,110,75],[25,77,72.83],[19,52,66],[17,34,54.83]],5.61)
  belt([[-78,119,83],[-61,97,78],[-42,78,72],[-21,57,64],[17,34,54.83]],5.31)
  belt([[17,34,54.83],[21,23,46],[31,14,38],[45,7,27],[56,3,14],[58,2,0]],6.364)
  if(level){
   ell(17,34,55.18*d*span,8.44,7.68,3.46,charcoal)
   if(near)ell(17,34,57.921*d*span,3.07,3.18,1.88,brass,M.METAL)
  }
 }
}
