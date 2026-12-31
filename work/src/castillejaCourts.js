// The two depressed gardens either side of the Circle. Use the actual
// elevation difference to the adjoining walk, as the local ground model
// classifies the floors of these gardens as grade.
import {M,pi,TAU,cos,sin,atan2,hypot,rng} from './palette.js'
import {Frame,inside,segment} from './mesh.js'
import {arc} from './macArthurPaving.js'
import {seatRow} from './benches.js'
import {bush,tuft} from './garden.js'
import {both,stone,bronze} from './castillejaTrim.js'

export const cx=98.15,cz=1193.13,paving=.169
const gx=62.043,gz=1178.998,sides=96,tier=.144,first=6.116,step=.833
const datum=paving-4*tier,wall=0xab8165,cream=0xd9ceb8,steel=0x656c63
const N=36,low=.393,high=.889,bow=33.264,tread=.534,drop=.134
const patio=paving-3*drop,red=0x9c6148,brown=0x745140
const ring=r=>arc(gx,gz,r,r,0,TAU,sides).slice(0,-1)
const sweep=r=>arc(cx,cz,r,r,low,high,N)
const outline=p=>[
 ...p,[120.546,1224.364],[129.052,1224.364],[131.961,1221.543],
 [131.961,1207.538],[130.773,1206.539]
]
const side=outline(sweep(bow))
const well=ring(first+3*step)
export const cutouts=[well.flat(),side.flat()]

// The Sunken Patio crosses the 1216 m stream boundary. Cut a notch
// into each lawn cell there, keeping the cell indices used by aprons.
export function courtCuts(d){
 const clips=d.cutwalk??={}
 const seam=1216,left=[],right=[]
 for(let i=0;i<side.length;i++){
  const a=side[i],b=side[(i+1)%side.length]
  if((a[1]<seam)!==(b[1]<seam)){
   const t=(seam-a[1])/(b[1]-a[1])
   const point=[a[0]+(b[0]-a[0])*t,seam]
   left.push(point)
   right.push(point)
  }
  ;(b[1]<seam?left:right).push(b)
 }
 // The upper arc is stored clockwise from the top. Start at the
 // western seam, then trace it north and back to the eastern seam.
 const pivot=left.findIndex(p=>p[1]===seam)
 const top=[...left.slice(0,pivot+1).reverse(),...left.slice(pivot+1).reverse()].flat()
 const bottom=right.reverse().flat()
 d.s.forEach(([kind,p],i)=>{
  if(kind!==0)return
  if(inside(gx,gz,p)){
   clips[i]=(clips[i]||[d.s[i]]).map(row=>[...row,cutouts[0]])
  }else if(inside(127,1214,p)||inside(127,1220,p)){
   const north=inside(127,1214,p)
   const rows=clips[i]||[d.s[i]]
   clips[i]=rows.map(([k,points,...holes])=>{
    const shape=points.slice()
    for(let j=0;j<points.length;j+=2){
     if(points[j+1]!==seam||points[(j+3)%points.length]!==seam)continue
     shape.splice(j+2,0,...(north?top:bottom))
     break
    }
    return [k,shape,...holes]
   })
  }
 })
}

// Each radius is tested against the same straight chords as the mesh.
function along(x,z,angle,da){
 const u=(atan2(z,x)-angle)/da
 return hypot(x,z)*cos((u-Math.floor(u)-.5)*da)/cos(.5*da)
}
export function courtFloor(x,z){
 if(x>gx-9&&x<gx+9&&z>gz-9&&z<gz+9){
  const d=along(x-gx,z-gz,0,TAU/sides)
  for(let i=0;i<4;i++)if(d<first+i*step)return datum+i*tier
 }
 if(x>118&&x<132&&z>1204&&z<1225&&inside(x,z,cutouts[1])){
  const a=atan2(z-cz,x-cx)
  if(a>=low&&a<=high){
   const d=along(x-cx,z-cz,low,(high-low)/N)
   for(let j=1;j<=3;j++)if(d<bow+j*tread)return paving-j*drop
  }
  return patio
 }
 return null
}

function face(b,a,c,y,t,col){
 const v=([x,z],h)=>[x,h,z]
 b.quad(v(a,y),v(c,y),v(c,t),v(a,t),col,M.CONCRETE)
}
function band(b,A,B,h,c,material,closed=false){
 const n=closed?A.length:A.length-1
 for(let i=0;i<n;i++){
  const j=(i+1)%A.length
  const p=([x,z])=>[x,h,z]
  b.quad(p(A[i]),p(A[j]),p(B[j]),p(B[i]),c,material,[0,1,0])
 }
}
function basin(b,l){
 b.poly([ring(first).flat()],datum,0xc2b39c,M.AGGREGATE)
 for(let j=0;j<4;j++){
  const r=first+j*step,a=ring(r),h=datum+(j+1)*tier
  for(let i=0;i<a.length;i++)face(b,a[i],a[(i+1)%sides],h-tier,h,wall)
  if(j<3)band(b,a,ring(r+step),h,j%2?0xbba48d:0xc0a993,M.CONCRETE,true)
  if(l)band(b,a,ring(r+.084),h+.004,0xe0ceae,M.CONCRETE,true)
 }
 if(l===2){
  const q=new Frame(b,gx,gz,0,datum)
  for(let i=0;i<16;i++){
   const v=q.sub(0,0,TAU*i/16)
   v.flat(0,.004,3.744,.016,4.599,0x8c7a69,M.MATTE)
  }
 }
}
function lowerTerrace(b,l,g){
 const rim=sweep(bow),foot=sweep(bow+3*tread)
 const edge=[rim.at(-1),...side.slice(N+1),rim[0]]
 if(g){
  for(let i=1;i<edge.length;i++)g.wall(...edge[i-1],...edge[i],.133)
  for(const j of [0,N])g.wall(...rim[j],...foot[j],.123)
  return
 }
 b.poly([outline([rim[0],...foot,rim.at(-1)]).flat()],patio,0xb27d60,M.BRICKWALK)
 for(let j=0;j<3;j++){
  const r=bow+j*tread,t=sweep(r),u=sweep(r+tread),h=paving-j*drop
  for(let i=0;i<N;i++)face(b,t[i+1],t[i],h-drop,h,stone)
  band(b,t,u,h-drop,0xc7b99f,M.CONCRETE)
  if(l)band(b,t,sweep(r+.073),h-drop+.004,cream,M.CONCRETE)
 }
 // Return the retaining wall to the top tread at either end.
 for(const k of [0,N])face(b,rim[k],foot[k],patio,paving,stone)
 for(let j=1;j<edge.length;j++){
  const a=segment(b,...edge[j-1],...edge[j]),h=paving+.386
  a.box(0,(h+patio)/2,0,a.len+.057,h-patio,.187,red,M.BRICK,15)
  a.box(0,h,0,a.len+.053,.081,.264,stone,M.CONCRETE)
 }
}

// A square shade with a high, short peak, tensioning ribs and a
// separate underside. Its feet sit on the paving inside each depression.
function canopy(f,l,g,w,lean){
 const c=0xe6e3d8,v=0xbdb49f,half=w/2,H=2.962,peak=4.29
 const corner=[[-half,-half],[half,-half],[half,half],[-half,half]]
 for(let i=0;i<4;i++){
  const [x,z]=corner[i],[X,Z]=corner[(i+1)%4]
  const u=x*lean,t=z*lean
  if(g){g.post(f,u,t,.066);continue}
  f.pole(u,t,.008,H,.057,steel,M.METAL,.05,l?9:5)
  f.pole(u,t,.001,.046,.116,bronze,M.METAL,.098,7)
  f.beam([x,H,z],[X,H,Z],.123,.071,c,M.FABRIC)
  f.b.tri(f.p(X,H,Z),f.p(x,H,z),f.p(0,peak,0),i%2?c:0xf2eee4,M.FABRIC)
  f.b.tri(f.p(x,H-.029,z),f.p(X,H-.029,Z),f.p(0,peak-.044,0),v,M.FABRIC)
  if(l){
   f.pipe([u,H-.478,t],[x,H-.012,z],.022,steel,M.METAL,.019,5)
   f.pipe([x,H-.027,z],[0,peak-.044,0],.026,steel,M.METAL,.021,5)
   f.pipe([u,H-.49,t],[0,H-.061,0],.017,steel,M.METAL,.019,5)
   f.pipe([u,H-.043,t],[0,H-.556,0],.017,steel,M.METAL,.017,5)
  }
 }
 if(!g)f.pole(0,0,H-.562,peak-H+.617,.046,steel,M.METAL,.039,7)
}
export function campusBench(q,l,g,n=2,aluminum=false){
 const width=.854*n+(aluminum?.072:.393),seat=.469
 if(g){
  g.rect(q,0,0,width,.487,.03)
  seatRow(g,q,'Castilleja School',n,.854,seat)
  return
 }
 for(const s of both){
  q.box(s*(width*.5-.252),.211,0,.126,.421,.375,steel,M.METAL,15)
  if(l){
   q.box(s*(width*.5-.252),.064,0,.274,.129,.429,stone,M.CONCRETE,31)
   q.box(s*(width*.5-.252),.397,0,.175,.087,.511,steel,M.METAL,61)
  }
 }
 if(aluminum)q.box(0,seat-.034,0,width,.068,.489,0xe0e0d9,M.METAL,31)
 else for(let i=-2;i<=2;i++)q.box(0,seat-.029,i*.101,width,.058,.091,i%2?0xa66e3e:0x935e39,M.PLANK,31)
 if(l===2)for(const s of both)for(const j of [-2,0,2])
  q.pole(s*(width*.5-.252),j*.101,seat,.006,.013,bronze,M.METAL,.013,6,'end')
}

function table(q,l,g,links){
 if(g)g.post(q,0,0,1.177)
 else{
  q.pole(0,0,0,.711,.292,steel,M.METAL,.194,9)
  q.pole(0,0,.698,.101,1.172,brown,M.PLANK,1.181,24)
  q.pole(0,0,.803,.018,1.107,0xc69863,M.PLANK,1.107,24,'end')
  if(l)for(let i=-5;i<=5;i++)
   q.flat(0,.824,i*.191,2*Math.sqrt(1.204-(i*.191)**2),.008,brown,M.MATTE)
 }
 for(const a of links)campusBench(q.sub(0,0,a).sub(0,-2.485),l,g)
}
const pots=[[57.738,1185.617,1.949],[69.719,1175.22,2.657]]
function courtTrees(f,l,g){
 const R=rng(8827)
 for(const [x,z,r]of pots){
  const q=f.sub(x,z)
  if(g){g.disc(x,z,r);continue}
  q.pole(0,0,datum-.056,.924,r,wall,M.BRICK,r,28)
  q.pole(0,0,.457,.085,r+.04,stone,M.CONCRETE,r+.032,28)
  q.pole(0,0,.543,.025,r-.171,0x674e37,M.SOIL,r-.171,28,'end')
  for(let j=0;j<19;j++){
   const a=j*TAU/19
   const u=cos(a)*(r-.448),v=sin(a)*(r-.448)
   if(j%2)tuft(q,u,.545,v,.841,.502,0x7b8c44,R)
   else bush(q,u,.538,v,.434,.469,0x666f39,R,l,j%3?0:0xb26e48)
  }
 }
}

function bothCourts(b,l,g){
 const f=new Frame(b)
 const west=f.sub(gx,gz,pi/4,datum)
 const east=f.sub(125.51,1219.639,.034,patio)
 if(!g)basin(b,l)
 lowerTerrace(b,l,g)
 canopy(west,l,g,6.243,.847)
 table(west,l,g,[0,pi*.5,pi,pi*1.5])
 canopy(east,l,g,6.239,.633)
 table(east,l,g,[pi*.5,pi,pi*1.5])
 courtTrees(f,l,g)
}
export function courts(b,_,l){bothCourts(b,l,null)}
export function courtWalls(g){bothCourts(null,0,g)}
