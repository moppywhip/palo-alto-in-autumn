// Look outwards from INSIDE a solid portion of the building. Any ray
// escaping above the horizon has passed through a break in the shell.
// This tests joins between independent meshes, including gaps hidden by
// one particular street camera. Use an interior point, never a portico.
//
// For each azimuth, intersect triangle edges with the vertical half
// plane through the eye. Each crossing gives an interval of elevations.
// Merging these intervals checks even very narrow openings without a GPU.
import assert from 'node:assert/strict'

export function openings(b,eye,spokes=240){
 const [x,y,z]=eye
 const dx=new Float64Array(b.vi),dy=new Float64Array(b.vi),dz=new Float64Array(b.vi)
 for(let i=0;i<b.vi;i++){
  dx[i]=b.v[i*5]-x
  dy[i]=b.v[i*5+1]-y
  dz[i]=b.v[i*5+2]-z
 }
 const faces=[]
 for(let j=0;j<b.ii;j+=3){
  const a=b.i[j],c=b.i[j+1],d=b.i[j+2]
  if(dy[a]>=0||dy[c]>=0||dy[d]>=0)faces.push(a,c,d)
 }
 const offset=new Float64Array(b.vi),range=new Float64Array(b.vi),gaps=[]
 function crossing(i,j){
  const t=offset[i]/(offset[i]-offset[j])
  return [range[i]+(range[j]-range[i])*t,dy[i]+(dy[j]-dy[i])*t]
 }
 const top=Math.PI/2
 for(let i=0;i<spokes;i++){
  // Offset the rays so axes through vertices do not dominate the result.
  const yaw=(i+.382)*2*Math.PI/spokes,u=Math.cos(yaw),v=Math.sin(yaw)
  for(let k=0;k<b.vi;k++){
   offset[k]=dx[k]*v-dz[k]*u
   range[k]=dx[k]*u+dz[k]*v
  }
  const ranges=[]
  for(let j=0;j<faces.length;j+=3){
   let a=faces[j],c=faces[j+1],d=faces[j+2]
   // Put the single vertex across the section at a.
   if((offset[a]<0)===(offset[c]<0)){
    if((offset[a]<0)===(offset[d]<0))continue
    const k=a;a=d;d=k
   }else if((offset[a]<0)===(offset[d]<0)){
    const k=a;a=c;c=k
   }
   const [r,h]=crossing(a,c),[R,H]=crossing(a,d)
   if((r<=0&&R<=0)||(h<0&&H<0))continue
   // Clip the segment at the eye's vertical axis before measuring
   // elevation. Behind the eye, atan2 itself would wrap through pi.
   const A=r<=0?(h*R-H*r>0?top:0):Math.atan2(h,r)
   const B=R<=0?(H*r-h*R>0?top:0):Math.atan2(H,R)
   ranges.push([Math.min(A,B),Math.max(A,B)])
  }
  ranges.sort((a,b)=>a[0]-b[0])
  let h=0
  for(const [lo,hi]of ranges){
   // Allow for independent vertices rounded to float world coordinates.
   if(lo>h+.0005)gaps.push({yaw,bottom:h,top:lo})
   h=Math.max(h,hi)
   if(h>=top)break
  }
  if(h<top-.0005)gaps.push({yaw,bottom:h,top})
 }
 return gaps.sort((a,b)=>b.top-b.bottom-(a.top-a.bottom))
}

export function enclosed(mesh,eye,label){
 const [gap]=openings(mesh,eye)
 if(gap){
  const degrees=angle=>Math.round(angle*1800/Math.PI)/10
  assert.fail(label+' open from '+eye.map(v=>v.toFixed(2))+
   ' at yaw '+degrees(gap.yaw)+' and elevations '+degrees(gap.bottom)+' to '+degrees(gap.top))
 }
}
