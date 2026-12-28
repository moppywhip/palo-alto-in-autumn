// Project axis-aligned triangles on the same plane onto their other two
// coordinates. Separating axes distinguish a shared edge from a patch where
// two different finishes would be competing for the same depth sample.
const {abs,min,max,hypot}=Math
function separate(p,q,eps){
 for(let i=0,j=2;i<3;j=i++){
  const u=p[j][1]-p[i][1],v=p[i][0]-p[j][0]
  const along=([x,z])=>x*u+z*v
  const a=p.map(along),b=q.map(along)
  if(min(max(...a),max(...b))-max(min(...a),min(...b))<=eps*hypot(u,v))return true
 }
 return false
}
export function sharedFaces(b,{same=false,eps=.00085}={}){
 const groups=new Map(),hits=[]
 for(let j=0;j<b.ii;j+=3){
  const a=b.i[j],l=b.i[j+1],r=b.i[j+2]
  for(let k=0;k<3;k++){
   const d=b.v[5*a+k],sign=b.n[4*a+k]
   if(abs(sign)!==126||b.v[5*l+k]!==d||b.v[5*r+k]!==d)continue
   const key=k+':'+d+':'+sign
   const finish=b.n[4*a+3]+':'+(b.c[4*a]<<16|b.c[4*a+1]<<8|b.c[4*a+2]).toString(16)
   const u=(k+1)%3,v=(k+2)%3
   const p=[a,l,r].map(n=>[b.v[5*n+u],b.v[5*n+v]])
   const [x,z]=p[0],[y,t]=p[1],[w,s]=p[2]
   if(abs((y-x)*(s-z)-(t-z)*(w-x))<eps*eps)continue
   const face={p,finish,j,X:max(x,y,w),x:min(x,y,w),z:min(z,t,s),Z:max(z,t,s)}
   let group=groups.get(key)
   if(!group)groups.set(key,group=[])
   for(const m of group){
    if(!same&&m.finish===finish)continue
    if(min(m.X,face.X)-max(m.x,face.x)<=eps||min(m.Z,face.Z)-max(m.z,face.z)<=eps)continue
    if(separate(p,m.p,eps)||separate(m.p,p,eps))continue
    hits.push({axis:k,d,indices:[m.j,j],finishes:[m.finish,finish],sample:[max(m.x,face.x),max(m.z,face.z)]})
   }
   group.push(face)
  }
 }
 return hits
}
