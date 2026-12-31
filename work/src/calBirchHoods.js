// Segmented canvas, curved over an exposed frame. Turning a corner is
// separate from rounding off one end. The torn or absent cloth on Ash
// leaves the original ironwork visible against the stucco.
import {M,pi,sin,cos,tint} from './palette.js'
const forest=0x174d39
export function hood(q,l,x,y,w,d,h,n,style=0){
 const metal=0x494032,steps=l===2?8:l?6:4
 const point=(x,j,s,a)=>{
  const t=j*.5*pi/steps
  return [x+s*d*sin(a)*cos(t),y+h*sin(t),d*cos(t)]
 }
 const arm=(p,r,a=metal)=>q.pipe(p,r,.014,a,M.METAL,.014,5,false)
 const layer=(p,b,r,u,c,reverse=false)=>{
  if(style===1)return
  const P=q.p(...p),B=q.p(...b),R=q.p(...r)
  if(!u)q.b.tri(...(reverse?[P,R,B]:[P,B,R]),c,M.FABRIC)
  else{
   const U=q.p(...u)
   q.b.quad(...(reverse?[P,U,R,B]:[P,B,R,U]),c,M.FABRIC)
  }
 }
 const a=x-w*.5,b=x+w*.5,pitch=w/n
 const drop=y-.128
 for(let i=0;i<=n;i++){
  const u=a+i*pitch,color=tint(forest,1+(i%2?-.033:.025))
  for(let j=0;j<steps;j++){
   const p=point(u,j,0,0),r=point(u,j+1,0,0)
   if(i<n)layer(p,point(u+pitch,j,0,0),point(u+pitch,j+1,0,0),r,color)
   if(style===1||l===2&&(i===0||i===n))arm(p,r)
  }
  if(style===1)arm([u,y,d],[u,drop,d])
  else if(l===2&&i!==n)q.front(u+pitch*.5,drop+.023,d+.002,pitch-.009,.024,tint(color,.79),M.FABRIC)
 }
 if(style===1){
  for(let Y of [drop,y])arm([a,Y,d],[b,Y,d])
  arm([a,y+h-.011,0],[b,y+h-.011,0])
 }else{
  q.front(x,y-.064,d,w,.128,tint(forest,.932),M.FABRIC)
  q.sub(x,d-.014,pi).front(0,y-.064,0,w,.128,tint(forest,.751),M.FABRIC)
  q.box(x,y-.014,d*.5,w,.024,d,tint(forest,.737),M.FABRIC,32)
 }
 const slices=l===2?5:3
 for(let s of [-1,1]){
  const t=s<0?a:b,rev=s<0
  if(style===2&&rev||style===3&&!rev)continue
  // Spherical end sectors converge to a triangle at the upper seam.
  function p(i,j,skirt=0){
   const theta=i*pi*.5/slices
   const A=point(t,j,s,theta)
   A[2]*=cos(theta)
   A[1]-=skirt
   return A
  }
  for(let i=0;i<slices;i++){
   for(let j=0;j<steps;j++){
    layer(p(i,j),p(i+1,j),p(i+1,j+1),j===steps-1?null:p(i,j+1),tint(forest,1-.021*(i%2)),rev)
    if(style===1&&i%2===0)arm(p(i+1,j),p(i+1,j+1))
   }
   if(style===1){
    for(let v of [0,.128])arm(p(i,0,v),p(i+1,0,v))
   }else{
    layer(p(i,0,.128),p(i+1,0,.128),p(i+1,0),p(i,0),tint(forest,.936),rev)
    const P=q.p(t,y,0),B=q.p(...p(i,0)),C=q.p(...p(i+1,0))
    q.b.tri(...(rev?[P,B,C]:[P,C,B]),tint(forest,.73),M.FABRIC)
   }
  }
 }
}
