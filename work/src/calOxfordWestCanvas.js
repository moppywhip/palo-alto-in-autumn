// Bent steel bows under one continuous fabric skin. At the old
// corner shop the same skin turns twice before it reaches Oxford.
import {pi,cos,sin,M,tint,hypot} from './palette.js'
import {span} from './willowApproachCraft.js'
import {nickel,bronze,chalk,ink} from './calOxfordWestPlan.js'

function joint(a,b,c){
 const unit=([x,z],[u,v])=>{
  const r=hypot(v-z,u-x)
  return [(z-v)/r,(u-x)/r]
 }
 const [x,z]=a?unit(a,b):unit(b,c),[u,v]=c?unit(b,c):unit(a,b)
 const m=1+x*u+z*v
 return [(x+u)/m,(z+v)/m]
}
export function canopy(f,l,path,base,y,rise,d,c,bevel=false){
 const n=bevel?1:l?9:4,steps=[[base,d],[y,d]]
 for(let i=1;i<=n;i++){
  const a=i*pi/2/n
  steps.push([y+sin(a)*rise,d*cos(a)])
 }
 const nodes=path.map(([u,v],j)=>{
  const [x,z]=joint(path[j-1],path[j],path[j+1])
  return (i,b=0)=>{
   const [h,r]=steps[i]
   return [u+(r+b)*x,h+(i>1?b*sin((i-1)*pi/2/n):0),v+(r+b)*z]
  }
 })
 const skin=(p,q,i,col)=>{
  f.b.quad(f.p(...p(i)),f.p(...q(i)),f.p(...q(i+1)),f.p(...p(i+1)),col,M.FABRIC)
 }
 for(let j=1;j<path.length;j++){
  const a=nodes[j-1],b=nodes[j]
  const q=span(f,...path[j-1],...path[j])
  for(let i=0;i<=n;i++)skin(a,b,i,tint(c,i?.99+.043*i/n:.96))
  const p=a(0),v=b(0)
  f.b.quad(f.p(...a(0,-d)),f.p(...b(0,-d)),f.p(...v),f.p(...p),tint(c,.685),M.FABRIC)
  const tie=span(f,p[0],p[2],v[0],v[2])
  tie.box(0,base+.039,-.006,tie.len,.083,.031,tint(c,1.248),M.FABRIC,3)
  tie.box(0,base+.007,-.049,tie.len-.111,.036,.065,0xb3a290,M.METAL,35)
  if(!l)continue
  // Laps and ties share the miter of the fabric at both corners.
  const bays=Math.ceil(q.len/1.428)
  for(let k=0;k<bays;k++){
   const t=k/bays
   const bow=(i,w=0)=>{
    const u=a(i,w),v=b(i,w)
    return u.map((x,j)=>x+(v[j]-x)*t)
   }
   f.pipe(bow(0,-.07),bow(n+1,-.068),.017,nickel,M.METAL,.017,5,false)
   if(k&&l===2){
    const p=i=>bow(i,.004),r=i=>{
     const [x,h,z]=p(i)
     return [x+.013*(path[j][0]-path[j-1][0])/q.len,h,z+.013*(path[j][1]-path[j-1][1])/q.len]
    }
    for(let i=0;i<=n;i++)skin(p,r,i,tint(c,1.076))
   }
  }
 }
 for(let j of [0,nodes.length-1]){
  const r=nodes[j],p=f.p(...r(0,-d))
  for(let i=0;i<=n;i++){
   const a=f.p(...r(i)),b=f.p(...r(i+1))
   f.b.tri(p,j?b:a,j?a:b,tint(c,.899),M.FABRIC)
  }
  const A=r(0),B=r(0,-d)
  if(l)f.pipe(A,B,.02,bronze,M.METAL,.019,6)
 }
}

// The metal-faced door head and soffit lights sit inside a real
// alcove. The window wall either side stays on the sidewalk line.
export function entryCheeks(f,l,x,w,d,h,c=bronze,m=M.METAL){
 const q=f.sub(x,0)
 for(const s of [-1,1]){
  const a=q.sub(s*w/2,-d/2,s*pi/2)
  a.front(0,h/2,0,d,h,c,m)
  a.box(0,.206,.007,d,.106,.021,ink,M.METAL,1)
  if(l===2)for(let j=0;j<2;j++)
   a.front((j-.5)*d*.5,h/2,.0027,.009,h-.137,tint(c,.733),M.MATTE)
 }
 q.box(0,h+.048,-d/2,w,.096,d,chalk,M.STUCCO,32)
 if(l)for(const s of [-1,1]){
  q.pole(s*w*.27,-d*.49,h-.035,.036,.118,bronze,M.METAL,.12,10)
  q.pole(s*w*.27,-d*.49,h-.039,.01,.096,0xffe4b6,M.GLOW,.099,9)
 }
}
