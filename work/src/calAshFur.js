// Geometry in local kitten coordinates. +z is the direction of the
// nose, +y is up, and the feet rest on y = 0. Each stroke of the coat
// follows a volume, so the markings survive a walk around the animal.
import {M,TAU,sin,cos,max,min} from './palette.js'
import {unit,sub,add,mul,normal} from './mesh.js'

export const fur=M.MATTE
export const white=0xf4e8d7,black=0x242425,jet=0x12151d,peach=0xd48481
const cyan=0x399aa6,petal=0xde4265,teal=0x3b8c7d,blue=0x5d9baf,amber=0xc7953b
// back, bib, paws, ears, darker markings, iris and collar
export const coats={
 ginger:[0xe39b55,0xf5d19f,white,0xd77e42,0xa95728,amber,cyan],
 apricot:[0xeab477,white,white,0xdf9856,0xbd6d33,teal,petal],
 blue:[0x676b77,0xbebdb8,0x888b92,0x464550,0x3f4149,amber,cyan],
 pewter:[0x979899,white,white,0x646771,0x52525a,teal,petal],
 tux:[0x27272e,white,white,black,0x222431,0x88a966,petal],
 domino:[white,white,white,black,black,amber,cyan],
 snow:[0xeaddca,white,white,0x755644,0x9b7d68,blue,petal],
 tortie:[0x4c3932,0x674a31,0x9a663f,0x372827,0xc68346,amber,petal],
 calico:[white,white,white,black,0xb55c2c,teal,petal],
 sable:[0x353943,0x4a494d,0x393b42,0x252733,0x22222b,0xd3aa43,cyan]
}
export const striped=c=>['ginger','apricot','blue','pewter'].includes(c)
const up=[0,1,0],right=[1,0,0]
// Stitch closed loops. The first and last small rings are capped even
// when the paw, ear or collar normally obscures them.
function sweep(b,n,m,paint){
 const start=b.vi
 b.space(n*m,n*m*6)
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
  const a=TAU*i/n,c=cos(a),s=sin(a)
  const [p,N,hue,ao]=paint(j,c,s)
  const k=b.vert(p,N,hue,fur,i/n,j/(m-1),ao)
  if(!j)continue
  const l=i===n-1?k+1-n:k+1
  b.idx(k-n,l-n,k)
  b.idx(l-n,l,k)
 }
 const end=b.vi-n
 for(let i=1;i<n-1;i++){
  b.idx(start,start+i+1,start+i)
  b.idx(end,end+i,end+i+1)
 }
}
// [z, y, half-width, half-height, x bend]. The longitudinal derivative
// accounts for the slope of the shoulders, chin and haunches.
export function section(b,rows,n,col){
 sweep(b,n,rows.length,(i,c,s)=>{
  const [z,y,w,h,x=0]=rows[i]
  const a=rows[max(i-1,0)],d=rows[min(i+1,rows.length-1)]
  const dv=(s*(d[3]-a[3])+d[1]-a[1])/(d[0]-a[0])
  const du=(c*(d[2]-a[2])+(d[4]||0)-(a[4]||0))/(d[0]-a[0])
  const u=c/w,v=s/h
  return [[x+w*c,y+h*s,z],unit(u,v,-du*u-dv*v),col(i,c,s,z),.924+.073*s]
 })
}
// [x, y, z, radius] along each bent leg and tail. Transport the first
// transverse axis so rings do not spin when the leg crosses vertical.
export function curve(b,points,n,col){
 let T=unit(...sub(points[1],points[0])),X=Math.abs(T[0])>.86?up:right,Y
 sweep(b,n,points.length,(j,c,s)=>{
  const v=points[j],a=points[max(0,j-1)],d=points[min(points.length-1,j+1)]
  if(c===1){
   T=unit(...sub(d,a))
   Y=normal(T,X)
   X=normal(Y,T)
  }
  const r=v[3],w=add(mul(X,c),mul(Y,s)),u=(d[3]-a[3])/Math.hypot(...sub(d,a))
  return [add(v,mul(w,r)),unit(...sub(w,mul(T,u))),col(j,c,s),.934+.067*w[1]]
 })
}
export function oval(b,x,y,z,w,h,d,c,n=7,m=4,material=fur){
 b.ball([x,y,z],w,h,d,c,material,n,m)
}
// Work at the model origin to avoid losing sub-millimetre details when
// the head turns. Transform normals by the same orthogonal matrix.
export function orient(b,start,end,pivot,yaw,pitch=0,roll=0,s=1){
 const a=cos(yaw),c=sin(yaw),u=cos(pitch),v=sin(pitch),h=cos(roll),g=sin(roll)
 function vector(x,y,z){
  const X=h*x-g*y,Y=h*y+g*x,H=Y*u+z*v,Z=z*u-Y*v
  return [X*a-Z*c,H,X*c+Z*a]
 }
 const point=p=>add(pivot,mul(vector(...p),s))
 for(let k=start;k<end;k++){
  const i=k*5,j=k*4
  const pos=point([b.v[i],b.v[i+1],b.v[i+2]])
  const N=vector(b.n[j],b.n[j+1],b.n[j+2])
  for(let d=0;d<3;d++){
   b.v[i+d]=pos[d]
   b.n[j+d]=Math.round(N[d])
  }
 }
 return {point,vector}
}
