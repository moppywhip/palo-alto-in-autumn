// A closed lip with a thinner, darker return on the inside. The profile
// walks from the foot of the vessel, over its edge, to the well. A
// superellipse lets a sink share the same sections with a circular bowl.
import {M,TAU,abs,pow,cos,sin,hypot,sqrt} from './palette.js'
export function vessel(f,x,y,z,w,h,d,c,m=M.GLAZE,profile=basin,segments=24,shape=1,caps=true){
 const a=w*.5,b=d*.5,B=f.b,start=B.vi,L=profile.length,R=sqrt(a*b)
 const tangents=profile.slice(1).map(([x,y],i)=>{
  const dx=(x-profile[i][0])*R,dy=(y-profile[i][1])*h,n=hypot(dx,dy)
  return [dx/n,dy/n]
 })
 B.space(segments*L+(caps?2:0),segments*(L-(caps?0:1))*6)
 const exp=(u,e)=>Math.sign(u)*pow(abs(u),e)
 for(let j=0;j<segments;j++){
  const s=j*TAU/segments,U=cos(s),V=sin(s)
  const X=a*exp(U,shape),Z=b*exp(V,shape)
  const nx=exp(U,2-shape)*R/a,nz=exp(V,2-shape)*R/b
  const xx=nx*f.u-nz*f.v,zz=nx*f.v+nz*f.u
  for(let i=0;i<L;i++){
   const [r,k,ao=1,color=c,material=m]=profile[i]
   const A=tangents[i-1]||tangents[0],D=tangents[i]||tangents[L-2]
   const v=A[1]+D[1],t=-A[0]-D[0],n=1/hypot(v*xx,t,v*zz)
   B.vert(f.p(x+X*r,y+h*k,z+Z*r),[xx*v*n,t*n,zz*v*n],color,material,r,k,ao)
  }
 }
 const base=caps?B.vert(f.p(x,y+h*profile[0][1],z),[0,-1,0],c,m,0,0,.61):-1
 const [_,Y,oc,fill=c,skin=m]=profile.at(-1)
 const well=caps?B.vert(f.p(x,y+h*Y,z),[0,1,0],fill,skin,0,Y,oc):-1
 for(let j=0;j<segments;j++){
  const p=start+L*j,q=start+L*((j+1)%segments)
  if(caps){
   B.idx(base,p,q)
   B.idx(well,q+L-1,p+L-1)
  }
  for(let i=0;i<L-1;i++){
   B.idx(p+i,p+i+1,q+i)
   B.idx(q+i,p+i+1,q+i+1)
  }
 }
}
const basin=[
 [.501,0,.664],[.563,.014,.705],[.616,.062,.792],[.743,.249,.903],
 [.911,.599],[.983,.871],[1,.969],[.993,.992],[.973,1],
 [.94,.989],[.926,.957],[.888,.797,.941],[.79,.532,.869],
 [.641,.269,.812],[.453,.157,.729],[.215,.116,.75],[.136,.115,.789]
]
export const bath=[
 [.635,0,.657],[.664,.003,.692],[.712,.045,.804],[.786,.195,.905],
 [.905,.556],[.983,.871],[1,.96],[.998,.985],[.982,.998],
 [.952,1],[.936,.999],[.925,.987],[.92,.967],[.902,.852,.958],
 [.795,.512,.851],[.696,.294,.796],[.624,.21,.754],[.573,.176,.765],
 [.51,.169,.777],[.206,.164,.791],[.052,.164,.811]
]
