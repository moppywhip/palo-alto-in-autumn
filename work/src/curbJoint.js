import {hypot,max} from './palette.js'

// Share a miter at each point on the survey line. Separate boxes leave
// square ends sticking into the gutter at every corner planting bed.
export function curbJoint(p,j){
 const x=p[j],z=p[j+1]
 function axis(i){
  const w=x-p[i],h=z-p[i+1],d=hypot(w,h)
  return d>1e-5?[-h/d,w/d]:null
 }
 let A=j>0?axis(j-2):null,B=j+2<p.length?axis(j+2):null
 if(!A&&!B)return ()=>[x,0,z]
 if(!B)B=[-A[0],-A[1]]
 if(!A)A=[-B[0],-B[1]]
 const inv=1/max(.62,1-A[0]*B[0]-A[1]*B[1])
 const u=(A[0]-B[0])*inv,v=(A[1]-B[1])*inv
 return (d,y)=>[x+d*u,y,z+d*v]
}
