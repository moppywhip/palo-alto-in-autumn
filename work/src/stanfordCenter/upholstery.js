// Small local subdivision patches for the raised seams, sag and folds
// of angled pillows, seat modules and deep round foam chairs. Material
// coordinates follow the fabric while the normals follow the stuffing.
import {pi,TAU,abs,sin,cos,max,tint,M} from '../palette.js'
import {normal,sub} from '../mesh.js'

function surface(q,n,r,c,m,shape,slant=0){
 const up=[-q.v*sin(slant),cos(slant),q.u*sin(slant)]
 const b=q.b,rows=[]
 // Two extra columns keep the normal continuous around the closing
 // seam. Share exactly one point at each end of a radial fan.
 for(let j=0;j<=r;j++){
  let a=[]
  if(j===0||j===r){
   const p=q.p(...shape(0,j/r))
   for(let i=-1;i<=n+1;i++)a.push(p)
  }else for(let i=-1;i<=n+1;i++)a.push(q.p(...shape(TAU*i/n,j/r)))
  rows.push(a)
 }
 b.space((n+1)*(r+1),6*n*(r-1))
 for(let j=0;j<=r;j++){
  const a=rows[j],lo=rows[j-1],hi=rows[j+1]
  for(let i=0;i<=n;i++){
   const v=i+1
   const N=!lo?up.map(x=>-x):!hi?up:normal(sub(hi[v],lo[v]),sub(a[v+1],a[v-1]))
   const k=b.vert(a[v],N,c,m,i/n,j/r,.756+.244*Math.min(1,2.46*j/r))
   if(i&&j){
    if(j<r)b.idx(k-n-2,k-1,k)
    if(j>1)b.idx(k-n-2,k,k-n-1)
   }
  }
 }
}
function curve(angle,order){
 const x=cos(angle),z=sin(angle)
 const scale=(abs(x)**order+abs(z)**order)**(-1/order)
 return [x*scale,z*scale]
}
export function cushion(q,l,w,h,d,c,slant=0,dip=.12,edge=null){
 const [n,m]=l===2?[28,10]:l?[14,6]:[8,4]
 const a=slant?cos(slant):1,b=slant?sin(slant):0
 const shape=(t,j)=>{
  const [u,v]=curve(t,5)
  const [r,y]=curve((j-.5)*pi,3.75)
  const p=.012*sin(t*11+j*7.6)+.008*cos(t*5.0-j*6.5)
  const x=u*r*w*.5*(1+p),z=v*r*d*.5
  const e=Math.exp(-5.11*r*r)
  const Y=(y*.5-(j>.5?dip*e:0)+p*r)*h
  return [x,Y*a-z*b,z*a+Y*b]
 }
 surface(q,n,m,c,M.FABRIC,shape,slant)
 if(edge&&l===2){
  let start=shape(0,.682)
  for(let i=1;i<=n;i++){
   let end=shape(TAU*i/n,.682)
   q.pipe(start,end,.006,edge,M.FABRIC,.006,4,false)
   start=end
  }
 }
}
export function sac(q,l,w,d,c){
 const h=Math.min(.984,w*.665)
 const [n,m]=l===2?[36,16]:l?[24,10]:[12,7]
 surface(q,n,m,c,M.FUR,(t,u)=>{
  let v=(u-.5)*pi,r=cos(v),y=sin(v)
  // Wrinkles gather around the sunken centre and relax at the hem.
  const a=r*(1+.052*sin(t*3-.538)+.04*sin(8*t+v*2.191)+.033*cos(t*12-v*2))
  const s=.567+.373*Math.tanh(y*1.353)+.046*a*sin(t*4+v)
  const well=Math.exp(-a*a*4.332)
  return [a*w*.492*cos(t)+.048*y,h*max(.002,s-.279*(1+y)*well-.067-.051*r*sin(t)-.215*max(0,-y)),a*d*.5*sin(t)-.043*y]
 })
}
export function throwPillow(q,l,w,c,tilt=1.07){
 cushion(q,l,w,.209,w*.92,c,tilt,.134,l===2?tint(c,1.19):null)
}

// Curved upholstery. Map both the front seam and the back to arcs
// about the same centre so adjacent modules meet across their depth.
export function arcPillow(q,l,angle,h,r,d,c,material=M.FABRIC){
 const n=l===2?32:l?18:10,m=l===2?12:l?8:5
 const bias=t=>t+.0042*sin(12*t)
 function shape(t,j){
  const [u,v]=curve(t,7.8),[p,y]=curve((j-.5)*pi,3.799)
  const a=bias(u)*angle*p*.5,b=r-v*p*d*.5
  return [b*sin(a),h*(y*.5-(j>.5?.068*Math.exp(-6.62*p*p):0)),-b*cos(a)]
 }
 surface(q,n,m,c,material,shape)
 if(l===2){
  let a=shape(0,.68)
  for(let i=1;i<=n;i++){
   const b=shape(TAU*i/n,.68)
   q.pipe(a,b,.005,tint(c,.864),material,.005,4,false)
   a=b
  }
 }
}
