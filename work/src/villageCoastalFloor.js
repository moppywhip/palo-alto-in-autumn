// Fired clay on Los Trancos, pinwheel paving around the corner. Construct
// the joint and face together. Each tile owns half the grout on each side.
// There is no second set of paving or surface markings under these tiles.
import {M,tint,rng} from './palette.js'
import {up} from './mesh.js'

function tiles(f,l,w,d,cols,rows,seed){
 const dx=w/cols,dz=d/rows,random=rng(seed),b=f.b
 return (corners,hue,finish,joint)=>{
  const shade=random.b(.955,1.043),c=tint(hue,shade)
  const points=corners.map(([i,j])=>[i*dx-w*.5,-j*dz])
  const n=points.length
  if(n<3)return
  let x=0,z=0
  for(const p of points){x+=p[0]/n;z+=p[1]/n}
  // Wall cuts are smaller than a whole tile. Inset each line by the
  // same physical distance, even on the triangular cuts.
  const inward=points.map(([u,v],j)=>{
   const [a,b]=points[(j+1)%n],r=1/Math.hypot(a-u,b-v)
   return [(b-v)*r,(u-a)*r]
  })
  // Spread the grout and the worn clay edge over a wider footprint.
  // At the far end of an aisle a 6 mm hard bevel falls between pixels.
  const wear=random.b(.0093,.0116)
  const inner=points.map(([u,v],j)=>{
   const [a,b]=inward[j],[p,q]=inward[(j+n-1)%n],r=wear/(1+a*p+b*q)
   return f.p(u+r*(a+p),0,v+r*(b+q))
  })
  // The tile face and its border share vertices and one continuous
  // normal. Interpolate the dark joint into the glaze at each edge.
  const edge=points.map(([u,v])=>f.p(u,-.0007,v))
  const v=b.vi
  b.space(l?2*n:n,3*(n-2)+(l?6*n:0))
  for(let j=0;j<n;j++)b.vert(l?inner[j]:edge[j],up,c,finish,points[j][0]-x+1,points[j][1]-z+1,random.b(.982,1.017))
  for(let j=2;j<n;j++)b.idx(v,v+j-1,v+j)
  if(!l)return
  const e=b.vi
  for(let j=0;j<n;j++){
   b.vert(edge[j],up,joint,finish,points[j][0]-x+1,points[j][1]-z+1,.89)
   const k=(j+1)%n
   b.idx(e+j,e+k,v+k)
   b.idx(e+j,v+k,v+j)
  }
 }
}

// The dark green and cream strips occur in pairs, often perpendicular
// to one another. Half a clay tile fills the remainder of each square.
const slivers=new Map([
 [3+30*5,-1],[4+30*5,2],[17+30*7,2],[6+30*13,-2],[5+30*13,1],
 [4+30*18,-1],[4+30*19,2],[18+30*11,1],[22+30*17,-2],[22+30*6,2],
 [13+30*19,2],[9+30*4,-1],[12+30*7,2],[29+30*12,-2],[3+30*15,2],
 [2+30*15,-1],[8+30*8,-2],[7+30*8,1],[25+30*9,-1],[14+30*11,-2]
])
export function claySquares(f,l,w,d){
 const put=tiles(f,l,w,d,30,28,7541),clay=0xd78f6f
 const lay=(x,z,a,b,c=clay)=>put([[x,z],[x+a,z],[x+a,z+b],[x,z+b]],c,c===clay?M.MATTE:M.GLAZE,0xbd7e62)
 for(let i=0;i<30;i++)for(let j=0;j<28;j++){
  if(i>=20&&j>=20)continue
  const p=slivers.get(i+30*j)
  if(!p)lay(i,j,1,1)
  else{
   const accent=Math.abs(p)===1?0x686441:0xfff3db
   if(p>0){lay(i,j,1,.5,accent);lay(i,j+.5,1,.5)}
   else{lay(i,j,.5,1);lay(i+.5,j,.5,1,accent)}
  }
 }
 f.flat(w/3,0,-d*24/28,w/3,d*8/28,0x64483b,M.HERRINGBONE)
}

// Each large square has a smaller one tucked at its corner. Translate
// the pair one unit across and three down. A perpendicular step starts
// the next row. Cutting on integer grid lines avoids thin sliver faces.
function crop(v,k,limit,s){
 const out=[]
 for(let i=0;i<v.length;i++){
  const a=v[i],b=v[(i+1)%v.length],p=a[k]-limit,q=b[k]-limit
  if(s*p>=0)out.push(a)
  if(p*q<0){
   const t=p/(p-q)
   out.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])])
  }
 }
 return out
}
export function pinwheel(f,l,w,d){
 const n=106,m=60,put=tiles(f,l,w,d,n,m,7734)
 const square=(x,z,r)=>{
  if(x+r<=0||x-r>=n||z+r<=0||z-r>=m)return
  let points=[[x,z-r],[x+r,z],[x,z+r],[x-r,z]]
  if(x<r)points=crop(points,0,0,1)
  if(z<r)points=crop(points,1,0,1)
  if(x>n-r)points=crop(points,0,n,-1)
  if(z>m-r)points=crop(points,1,m,-1)
  put(points,r===1?0xc5a785:0xd3b894,M.LIMESTONE,0xad9071)
 }
 for(let i=-2;i<32;i++)for(let j=-33;j<=8;j++){
  const x=i-3*j,z=i*3+j
  square(x,z,2)
  square(x+2,z+1,1)
 }
}
