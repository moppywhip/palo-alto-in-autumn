// Horizontal joinery and paving. The rails of a shop window may run
// flush with the soffit, or two lots may each pave a shared driveway.
// Use separation axes in plan so skewed steps, slabs and their neighbours
// are compared in their own footprints, not as axis-aligned rectangles.
const {min,max,abs,floor,sqrt}=Math
function apart(v,j,k){
 for(let p=j+15,i=j;i<j+20;p=i,i+=5){
  const x=v[p],z=v[p+2],u=z-v[i+2],w=v[i]-x
  const l=u*u+w*w
  if(l<.000001)continue
  let a=Infinity,b=-Infinity,A=Infinity,B=-Infinity
  for(let r=0;r<20;r+=5){
   const q=(v[j+r]-x)*u+(v[j+r+2]-z)*w,s=(v[k+r]-x)*u+(v[k+r+2]-z)*w
   a=min(a,q);b=max(b,q);A=min(A,s);B=max(B,s)
  }
  if(min(b,B)-max(a,A)<.00039*sqrt(l))return true
 }
 return false
}

export function flatPanel(b,k,stacks,follow){
 const {v,n,c}=b,j=k*5,S=k*4,y=v[j+1],dir=n[S+1]
 if(abs(dir)!==126||y!==v[j+6]||y!==v[j+11]||y!==v[j+16]||y<.092)return
 const x=min(v[j],v[j+5],v[j+10],v[j+15]),X=max(v[j],v[j+5],v[j+10],v[j+15])
 const z=min(v[j+2],v[j+7],v[j+12],v[j+17]),Z=max(v[j+2],v[j+7],v[j+12],v[j+17])
 if((X-x)*(Z-z)<.009)return
 const size=abs((v[j+10]-v[j])*(v[j+17]-v[j+7])-(v[j+12]-v[j+2])*(v[j+15]-v[j+5]))*.5
 if(size<.009)return
 const color=c[S]*65536+c[S+1]*256+c[S+2]
 const lo=floor(x/8),hi=floor(X/8),L=floor(z/8),H=floor(Z/8)
 const a=floor((y-.002)*32),A=floor((y+.002)*32)
 const m=n[S+3],p={k,x,X,z,Z,y,m,color,size,a,lo,L}
 for(let y0=a;y0<=A;y0++)for(let r=lo;r<=hi;r++)for(let t=L;t<=H;t++){
  const id=((y0*2+(dir>0?1:0))*1024+r)*1024+t
  let list=stacks.get(id)
  if(!list){stacks.set(id,[p]);continue}
  for(let q of list){
   if(y0!==max(a,q.a)||r!==max(lo,q.lo)||t!==max(L,q.L))continue
   if(x>=q.X-.0004||X<=q.x+.0004||z>=q.Z-.0004||Z<=q.z+.0004)continue
   const d=y-q.y
   if(abs(d)>.002||apart(v,j,q.k*5)||apart(v,q.k*5,j))continue
   if(abs(d)>.000093){
    if(d*dir>0)follow(q.k,k,abs(d))
    else follow(k,q.k,abs(d))
   }else if(m!==q.m||color!==q.color){
    if(size<=q.size)follow(q.k,k,0)
    else follow(k,q.k,0)
   }
  }
  list.push(p)
 }
}
