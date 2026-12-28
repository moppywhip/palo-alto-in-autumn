// Local weave coordinates keep the checks the same size across all faces,
// from the long drop on a sofa to the little square cushions at the ends.
import {sin,cos,min,max,pi,sqrt,clamp,rng,M} from './palette.js'
import {pic} from './atlas.js'

export function cloth(j){
 const linen=['#972940','#ae4971','#40523d','#ca9647','#b4baa0'][j]
 return pic('upholstery-'+j,384,384,(c,w,h)=>{
  const r=rng(42+j),p=w/8
  c.fillStyle=linen;c.fillRect(0,0,w,h)
  if(j===2||j===3){
   for(let y=0;y<=8;y++)for(let x=0;x<=8;x++){
    c.save();c.translate(x*p+p*(y%2)*.5,y*p);c.rotate(r.b(-.631,.441))
    c.lineWidth=1;c.strokeStyle='#938653';c.beginPath()
    c.moveTo(0,-13);c.bezierCurveTo(6,0,-8,8,0,24);c.stroke()
    for(let k=0;k<6;k++){
     c.fillStyle=k%3===1?'#89934c':'#afac7b';c.beginPath()
     const d=(k%2?1:-1)
     c.ellipse(d*8-2,k*4-6,6.3,2.2,.68*d,0,2*pi);c.fill()
    }
    for(let i=0;i<8;i++){
     c.rotate(.785398);c.fillStyle=i%2?'#f1d5b4':j===3?'#bc5140':'#dc7b67'
     c.beginPath();c.ellipse(6,0,6,4,0,0,2*pi);c.fill()
    }
    c.fillStyle='#94452d';c.beginPath();c.arc(0,0,3.5,0,2*pi);c.fill();c.restore()
   }
  }else{
   for(let i=0;i<2;i++){
    for(let k=0;k<8;k++){
     const x=p*(k+.5)
     for(let [d,a,t] of [[0,15,'#370e322e'],[-7,1,'#321228a1'],[7,1,'#4213326f'],[0,1.3,'#f6cba99f'],[15,1.6,'#fff2ccb2'],[19,1,'#f6efbea0']]){
      c.fillStyle=t;c.fillRect(x+d-a/2,0,a,h)
     }
    }
    c.translate(w,0);c.rotate(pi/2)
   }
  }
  for(let i=0;i<w;i+=2){
   c.fillStyle=i%4?'#21092312':'#f4ecd41a'
   c.fillRect(0,i,w,.75);c.fillRect(i,0,.96,h)
  }
 })
}
const intervals=(d,r,l)=>l===2?[-d,-d+r*.485,-d+r,0,d-r,d-r*.485,d]:[-d,-d+r,d-r,d]
const spans=[1.531,1.353,1.13,1.385,1.47]
// Map a rounded cuboid onto six patches. Coincident edge samples have
// identical positions and normals, even with the slight crown on a seat.
export function cushion(f,l,x,y,z,w,h,d,c,fabric=-1,pitch=0,roll=0,r=.061,puff=.008,material=M.FABRIC){
 if(!l){
  f.box(x,y,z,w,h,d,c,material)
  return
 }
 r=min(r,min(w,h,d)*.462)
 const half=[w/2,h/2,d/2],axes=half.map(e=>intervals(e,r,l)),b=f.b
 const ca=cos(pitch),sa=sin(pitch),cb=cos(roll),sb=sin(roll)
 function spin(u,v,t){
  const X=u*cb-v*sb,Y=(v*cb+u*sb)*ca-t*sa,Z=(v*cb+u*sb)*sa+t*ca
  return [f.u*X-f.v*Z,Y,f.u*Z+f.v*X]
 }
 const [X,Y,Z]=f.p(x,y,z)
 const tex=fabric>=0,uv=tex?cloth(fabric):[0,0,1,1],span=tex?max(spans[fabric],w+.041,d+.041):1
 for(let k=0;k<3;k++)for(let side of [-1,1]){
  const i=(k+1)%3,j=(k+2)%3,A=axes[i],B=axes[j],a=[0,0,0]
  if(k===1&&side<0&&l===1)continue
  const n=A.length
  b.space(n*B.length,(n-1)*(B.length-1)*6)
  for(let v=0;v<B.length;v++)for(let u=0;u<n;u++){
   a[k]=side*half[k];a[i]=side*A[u];a[j]=B[v]
   const norm=a.map((p,h)=>p-clamp(p,r-half[h],half[h]-r))
   const scale=sqrt(norm[0]*norm[0]+norm[1]*norm[1]+norm[2]*norm[2])
   const p=a.map((t,h)=>t+norm[h]*(r/scale-1))
   if(l===2&&puff){
    const bulge=puff*(1-(A[u]/half[i])**2)*(1-(B[v]/half[j])**2)
    p[k]+=side*bulge;norm[i]+=scale*bulge*2*a[i]/(half[i]**2);norm[j]+=scale*bulge*2*a[j]/(half[j]**2)
   }
   const [dx,dy,dz]=spin(...p),normal=spin(...norm.map(q=>q/scale))
   const s=k===0?a[2]:a[0],t=k===1?a[2]:a[1]
   const ix=b.vert([X+dx,Y+dy,Z+dz],normal,c,tex?M.SIGN:material,
    uv[0]+(.5+s/span)*(uv[2]-uv[0]),uv[1]+(.5+t/span)*(uv[3]-uv[1]),.936+.087*p[1]/half[1])
   if(u&&v){b.idx(ix-n-1,ix-n,ix);b.idx(ix-n-1,ix,ix-1)}
  }
 }
}
