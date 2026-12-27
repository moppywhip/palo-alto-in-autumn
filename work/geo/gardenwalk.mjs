// Index the strips of actual path, driveway and step geometry in front
// of homes. A diagonal trail can cross the middle of a long hedge and
// miss all of the building vertices, even with a large safety margin.
import {inside,projectToSegment,Batch} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {house} from '../src/house.js'
import {setPrinter} from '../src/atlas.js'
const {min,max,floor,hypot}=Math
export function gardenwalk(rows){
 const b=new Batch(2000)
 b.growth=[];b.surveyed=true
 const byCell=new Map(),cell=(x,z)=>floor(x*.2)*10000+floor(z*.2)
 const surface=new Set([M.BRICKWALK,M.CONCRETE,M.BRICK,M.STONE,M.GRAVEL,M.AGGREGATE,M.SLATE,M.HERRINGBONE,M.LIMESTONE])
 setPrinter(()=>[0,0,1,1])
 for(let row of rows){
  if(row[1]!==0&&row[1]!==1)continue
  b.vi=b.ii=b.growth.length=0
  house(b,row,2)
  for(let i=0;i<b.ii;i+=3){
   const a=b.i[i],u=b.i[i+1],v=b.i[i+2]
   if(b.n[4*a+1]<122||!surface.has(b.n[4*a+3]))continue
   const y=b.v[a*5+1]
   if(y<.11||y>.37)continue
   const ax=b.v[5*a],az=b.v[5*a+2],ux=b.v[5*u],uz=b.v[5*u+2],vx=b.v[5*v],vz=b.v[5*v+2]
   if(Math.abs((ux-ax)*(vz-az)-(uz-az)*(vx-ax))<.077)continue
   const p=[ax,az,ux,uz,vx,vz]
   let left=floor((min(ax,ux,vx)-2.334)*.2),right=floor((max(ax,ux,vx)+2.334)*.2)
   let front=floor((min(az,uz,vz)-2.334)*.2),back=floor((max(az,uz,vz)+2.334)*.2)
   for(let x=left;x<=right;x++)for(let z=front;z<=back;z++){
    let id=x*10000+z
    if(!byCell.has(id))byCell.set(id,[])
    byCell.get(id).push(p)
   }
  }
 }
 return function pathDistance(x,z){
  let r=Infinity
  for(let p of byCell.get(cell(x,z))||[]){
   if(inside(x,z,p))return 0
   for(let j=0;j<6;j+=2){
    let [a,b]=projectToSegment(x,z,p[j],p[j+1],p[(j+2)%6],p[(j+3)%6])
    r=min(r,hypot(x-a,z-b))
   }
  }
  return r
 }
}

