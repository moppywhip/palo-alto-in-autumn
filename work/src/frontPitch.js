// A scan can bridge adjacent dormers and produce a continuous second
// storey. Reconstruct the unbroken roof beneath them from sections taken
// through the gaps. Keep the ridge, footprint and all planes behind it.
import {Frame} from './mesh.js'
import {abs,atan2,cos,hypot,mix,round,sin} from './palette.js'

// The two indices are the surveyed ridge ends, left to right from the
// street. Each section is [distance out from ridge, height] in metres.
export function frontPitch(row,left,right,sections){
 const [X,Z,xyz,planes,walls,drip]=row[10],v=xyz.slice()
 const roof=new Frame(null,X,Z,row[9][0])
 const point=i=>roof.p(xyz[i*3]*.001,0,xyz[i*3+1]*.001)
 const [x,,z]=point(left),[u,,w]=point(right)
 const f=new Frame(null,x,z,atan2(w-z,u-x))
 const d=(a,b)=>(b-z)*f.u-(a-x)*f.v
 const offset=i=>{const [a,,b]=point(i);return d(a,b)}
 const delta=f.a-roof.a
 const knots=[[0,xyz[left*3+2]*.001],...sections]
 const slope=i=>(knots[i][1]-knots[i-1][1])/(knots[i][0]-knots[i-1][0])
 const height=s=>{
  let i=1
  while(i<knots.length-1&&s>knots[i][0])i++
  return round(1000*(knots[i][1]+slope(i)*(s-knots[i][0])))
 }
 if(!drip.includes(left)||!drip.includes(right)||left===right)
  throw Error('Missing ridge ends on '+row[0])
 const edges=drip.slice(drip.indexOf(left)).concat(drip.slice(0,drip.indexOf(left)))
 const end=edges.indexOf(right)
 if(edges.slice(0,end+1).some(k=>offset(k)<-.003)||edges.slice(end+1).some(k=>offset(k)>.003))
  throw Error('A second roof crosses the ridge on '+row[0])
 const retained=planes.filter(([,,loop])=>loop.every(k=>offset(k)<.001))
 // Remove the breakpoints on the old slopes, keeping the corners of
 // the actual eave. New slope changes are inserted on both side edges.
 const outline=edges.slice(0,end+1).filter((id,j)=>{
  if(!j||j===end)return true
  const [a,,b]=point(edges[j-1]),[c,,e]=point(id),[h,,i]=point(edges[j+1])
  return abs((h-a)*(e-b)-(c-a)*(i-b))>.009*hypot(h-a,i-b)
 })
 const front=[left]
 for(let j=1;j<outline.length;j++){
  const a=outline[j-1],b=outline[j],lo=offset(a),hi=offset(b)
  const interior=knots.slice(1,-1).filter(([s])=>(lo-s)*(hi-s)<0)
  if(lo>hi)interior.reverse()
  for(const [s] of interior){
   const t=(s-lo)/(hi-lo)
   front.push(v.length/3)
   for(let k of [0,1])v.push(round(mix(v[3*a+k],v[3*b+k],t)))
   v.push(height(s))
  }
  if(b!==right)v[3*b+2]=height(hi)
  front.push(b)
 }
 // This profile is single-valued across the width of each band.
 for(let j=1;j<knots.length;j++){
  const ring=front.filter(id=>{
   const [a,,b]=roof.p(v[id*3]*.001,0,v[id*3+1]*.001)
   const s=d(a,b)
   return s>knots[j-1][0]-.001&&s<knots[j][0]+.001
  })
  const k=1000*slope(j)
  retained.push([round(-k*sin(delta)),round(k*cos(delta)),ring])
 }
 // Intersect the same plane changes with the wall, inside the overhang.
 const P=row[4],n=P.length
 const h=walls.map((old,j)=>{
  const i=2*j,a=d(P[i],P[i+1]),b=d(P[(i+2)%n],P[(i+3)%n])
  if(a<0&&b<0)return old
  const list=[]
  for(let k=1;k<old.length;k+=2)
   if(mix(a,b,old[k]*.00001)<-.005)list.push([old[k],old[k+1]])
  for(const [s] of knots.slice(0,-1)){
   if((a-s)*(b-s)>=0)continue
   list.push([round(100000*(s-a)/(b-a)),height(s)])
  }
  return [a>0?height(a):old[0],...list.sort((a,b)=>a[0]-b[0]).flat()]
 })
 return [X,Z,v,retained,h,front.concat(edges.slice(end+1))]
}
