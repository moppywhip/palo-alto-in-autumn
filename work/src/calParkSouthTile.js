// The outer red strips hide a lower, flat gravel roof. Keep the return
// into that well even at distance so the end units read from the train.
import {M,pi,tint} from './palette.js'
import {tile,terra,eaves,shaded} from './calParkSpans.js'

export function roof(f,x,z,X,Z,y,Y,t,drop=.107){
 const ring=(d,h)=>[[x+d,Z-d],[X-d,Z-d],[X-d,z+d],[x+d,z+d]].map(([u,v])=>f.p(u,h,v))
 const rim=ring(0,y),high=ring(t,Y),well=ring(t,y+drop)
 for(let i=0;i<4;i++){
  const j=(i+1)%4
  f.b.quad(rim[i],rim[j],high[j],high[i],i%2?tile:terra,M.TILE)
  f.b.quad(high[i],high[j],well[j],well[i],shaded,M.STUCCO)
  f.b.tube(rim[i],rim[j],.099,.099,eaves,M.PLANK,5,false)
  f.b.tube(rim[i],high[i],.085,.085,terra,M.TILE,6,false)
  f.b.tube(high[i],high[j],.095,.095,terra,M.TILE,7,false)
 }
 f.b.quad(...well,0xb8b1a2,M.GRAVEL)
}

// A single pitched section above a patio or service door. The two
// triangular end pieces close the space between the tiles and the fascia.
export function apron(q,w,y,d,h,l,wood=eaves){
 const a=w*.5,z=.017
 const p=(s,k,t=0)=>q.p(a*s,y+h*k+t,d*(1-k)+z)
 q.b.quad(p(-1,0),p(1,0),p(1,1),p(-1,1),tile,M.TILE)
 for(let s of [-1,1]){
  const b=q.p(a*s,y,z)
  if(s===1)q.b.tri(p(s,0),b,p(s,1),wood,M.PLANK)
  else q.b.tri(b,p(s,0),p(s,1),wood,M.PLANK)
  q.b.tube(p(s,0),p(s,1),.05,.05,terra,M.TILE,l?7:4,false)
 }
 q.box(0,y-.063,d*.5,w+.048,.129,d+.117,wood,M.PLANK)
 if(l){
  q.box(0,y+.016,d+.026,w+.104,.078,.101,tint(wood,1.234),M.PLANK)
  const n=Math.ceil(w/1.938)
  for(let j=0;j<n;j++)q.box(w*((j+.5)/n-.5),y-.16,d*.46,.096,.081,d*.931,wood,M.PLANK)
  // Barrel courses sit above the sloping pan. The half-round mouths
  // are visible from the parking lane, with a dark reveal at the eave.
  if(l===2){
   const m=Math.floor(w/.214),u=w/m
   for(let i=0;i<m;i++){
    const cx=u*(i+.5)-a,r=.068
    const rim=(s,v)=>q.p(cx-r*Math.cos(s*pi/3),y+h*v+r*Math.sin(s*pi/3)+.012,z+d*(1-v)+.034)
    const c=tint(terra,1.065-((i*23)%9)*.017)
    for(let k=0;k<3;k++)q.b.quad(rim(k,0),rim(k+1,0),rim(k+1,.956),rim(k,.956),c,M.TILE)
    q.b.quad(rim(0,0),rim(3,0),rim(2,0),rim(1,0),tint(tile,.624),M.TILE)
   }
  }
 }
}

export function finial(q,x,h,d,top){
 const c=q.sub(x,d,pi/2)
 c.box(0,(h+top)*.5,0,.834,top-h,.601,0xe5d8bc,M.STUCCO,31)
 c.box(0,top,.008,.912,.119,.687,0xeee3d1,M.CONCRETE)
 c.pole(0,0,top+.05,.223,.156,0x514135,M.METAL,.143,7)
 c.pole(0,0,top+.241,.067,.181,0x856450,M.METAL,.176,7)
}
