// A 92 mm table tumbler. The thick heel, cut panels and rounded moulding
// are separate optical surfaces. Millimetre coordinates are shared with
// the portable setting, metre coordinates with the dining room.
import {M,cos,sin,TAU} from './palette.js'
import {vessel} from './ceramic.js'
import {glassWall} from './stemware.js'

export const waterDepth=61
const rim=0xcddfda,cut=0x94babb
export function tumbler(f,level,wild,unit=.001,filled=true){
 const n=wild?10:level===2?28:14,wide=level===2?3:1
 const turn=(section,color,mat,segments=n*wide)=>{
  vessel(f,0,0,0,2*unit,unit,2*unit,color,mat,section,segments,1,false)
 }
 turn([[22,.23],[26,.5],[27.85,2.4],[27.7,5.4],[27.4,7.1]],glassWall(8.3),78,n)
 turn([[25,.55],[26.91,1.33],[27.6,2.4]],cut,M.CHROME,n)
 const glass=glassWall(wild?3.7:2.4)
 // UV is the normalized radius in the horizontal plane for the full part.
 // Green 77 selects curved glass. Blue 255 marks the water boundary.
 const at=f.b.vi
 const side=(r,y,angle)=>{
  const k=r*unit
  return f.p(k*cos(angle),y*unit,k*sin(angle))
 }
 for(let i=0;i<n;i++){
  const a=TAU*i/n,b=TAU*(i+1)/n
  const rows=wild?[[27.4,7.1],[27.83,10.7],[31.1,44.1],[31.93,47.9],[33.02,49.9],[32.84,52.1],[33.23,waterDepth]]:
                  [[27.4,7.1],[33.23,waterDepth]]
  // The shoulders are rounded between the flat fields. Break the normals
  // across a facet on the pressed glass only.
  for(let j=1;j<rows.length;j++){
   const low=rows[j-1],high=rows[j]
   const edge=wild&&j<=3?[[0,0],[.084,.75],[.234,1.13],[.74,1.13],[.916,.75],[1,0]]:[[0,0],[1,0]]
   for(let s=1;s<edge.length;s++){
    const corner=(row,k)=>{
     const [u,depth]=edge[k],angle=a+(b-a)*u
     // Shallow flutes catch a long reflection of the windows between
     // adjacent panels. Ease each one back into the moulded shoulder.
     const scale=row[1]<9||row[1]>47?0:row[1]<12?.592:1
     const chord=cos((b-a)*.5)/cos(angle-(b+a)*.5)
     return side(row[0]*chord-scale*depth,row[1],angle)
    }
    const base=f.b.vi
    f.b.quad(corner(low,s-1),corner(high,s-1),corner(high,s),corner(low,s),glass,78)
    if(!wild||j>3){
     const mag=Math.hypot(f.b.n[4*base],f.b.n[4*base+2])
     for(let k=0;k<4;k++){
      const index=(k+base)*4,t=f.a+(k<2?a:b)
      f.b.n[index]=Math.round(mag*cos(t))
      f.b.n[index+2]=Math.round(mag*sin(t))
     }
    }
   }
  }
 }
 if(filled){
  // The top surface bows upwards for a millimetre at the edge. Its
  // coordinates retain the radial offset after the dish turns in place.
  const b=f.b,r=30.4
  for(let i=0;i<n;i++){
   const a=TAU*i/n,t=TAU*(i+1)/n
   b.tri(f.p(0,waterDepth*unit,0),side(r,waterDepth,t),side(r,waterDepth,a),glass,78)
  }
  for(let j=at;j<b.vi;j++){
   const s=j*5
   b.v[s+3]=(b.v[s]-f.x)/(unit*34)
   b.v[s+4]=(b.v[s+2]-f.z)/(unit*34)
   b.c[4*j]=Math.round((b.v[s+1]-f.y)*4/unit)
   b.c[4*j+2]=255
  }
  turn([[30.4,waterDepth],[31.36,waterDepth+.39],[31.79,waterDepth+1.64]],glassWall(3.3),78,n)
  turn([[31.7,waterDepth+.24],[31.9,waterDepth+.74]],rim,M.CHROME,n)
 }
 // Finish the ring of facets into a continuous round wall. Match the
 // endpoints on the adjacent panel so there is no seam under magnification.
 turn(wild?[[33.23,61],[34.27,67.3],[33.31,70.1],[33.57,72],[35.31,86],[35.47,90.4]]:
            [[33.23,61],[35.1,90.3]],glass,78,n)
 if(wild){
  turn([[32.88,49.4],[33.1,49.94],[33.02,50.62]],rim,M.CHROME,n)
  turn([[34.12,66.1],[34.52,67.37],[34.18,68.3]],glassWall(6.17),78,n)
 }
 turn([[35.08,89.63],[35.62,90.48],[35.4,91.46],[34.91,91.98],
       [33.02,91.8],[32.53,90.72]],rim,M.CHROME)
 if(level===2&&unit===1){
  for(let k=0;k<22;k++){
   const y=12+(k*17)%45,r=28.51+(y-8)*.105,s=.39+.6*sin(k*5)**2
   f.sub(0,0,k*2.357).ball(r,y,0,s,glassWall(1.5),78,s*1.47,s,5)
  }
 }
}

// Local Union's outdoor water bottles have straight sides, a rolled rim
// and a heavy glass heel. Fill to one of eight levels, 105–175 mm. The
// submerged cylinder and the meniscus share their waterline with Metal.
export function waterBottle(f,l,level){
 const n=l===2?32:14,height=105+10*level
 const turn=(profile,material,kind=78)=>vessel(f,0,0,0,.002,.001,.002,material,kind,profile,n,1,false)
 turn([[32,.21],[40,.35],[43,1.52],[45.42,4.08],[46,7.2],[46,11]],glassWall(8.5))
 turn([[40.2,.42],[42.67,1.54],[43.66,3.15]],cut,M.CHROME)
 turn([[44.48,5.5],[45.81,7.74],[44.01,9.9],[42.17,10.42]],glassWall(4.75))
 // Blue 240..247 is the fill index. Use separate vertices on the flat
 // water surface to avoid smoothing its normal into the vertical walls.
 const b=f.b,at=b.vi,water=glassWall(2.84,240+level)
 turn([[46,11],[46,height]],water)
 const r=.04324
 for(let i=0;i<n;i++){
  const point=j=>f.p(r*cos(TAU*j/n),height*.001,r*sin(TAU*j/n))
  b.tri(f.p(0,height*.001,0),point(i+1),point(i),water,78)
 }
 for(let j=at;j<b.vi;j++){
  const k=j*5
  b.v[k+3]=(b.v[k]-f.x)/.046
  b.v[k+4]=(b.v[k+2]-f.z)/.046
  b.c[4*j]=Math.round(255*(b.v[k+1]-f.y)/.18)
 }
 turn([[43.22,height],[43.71,height+.215],[43.99,height+.875],[44.09,height+1.537]],glassWall(3.8))
 turn([[43.67,height+.41],[43.98,height+.864]],rim,M.CHROME)
 const shoulder=b.vi
 turn([[46,height],[46,177],[45.74,184],[44.48,190],[42.36,195.61],
       [38.73,201.68],[30.79,211.66],[26.73,216.92],[23.43,223.5],
       [22.02,228.31],[21.6,232.29],[21.6,251],[22.29,253.78]],glassWall(2.85,232+level))
 // From a seated eye the surface of the water is behind the dry wall.
 // Record each point relative to the level, in metres, for that ray.
 for(let j=shoulder;j<b.vi;j++){
  const k=j*5
  b.v[k+3]=(b.v[k]-f.x)/.046
  b.v[k+4]=(b.v[k+2]-f.z)/.046
  b.c[4*j]=Math.round(255*(b.v[k+1]-f.y-height*.001)/.16)
 }
 turn([[22.29,253.78],[24.59,254.32],[25.92,256.88],[26,261.38],[24.83,263.7],
       [23.74,264.67],[21.45,264.65],[19.7,264.02],[19.14,262.46],[19.05,254.86]],glassWall(5.91))
 turn([[24.82,254.74],[25.42,255.65]],cut,M.CHROME)
 turn([[24.17,264.18],[23.4,264.81],[21.74,264.97],[20.51,264.5]],rim,M.CHROME)
 turn([[19.1,259.21],[19.53,258.12]],cut,M.CHROME)
}
