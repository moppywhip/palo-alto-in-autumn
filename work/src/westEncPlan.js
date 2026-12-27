// These sites share the Village survey datum. Draw and query the same
// paving footprint and use the exact wheel height for parked vehicles.
import {Frame,inside,bounds,edge} from './mesh.js'
import {M,pi,cos,sin,hypot,atan2,min,max,round,rng} from './palette.js'
import {village,villagePolygon} from './villagePlan.js'
import {paint,specs} from './motors.js'
export function surface(loop,y,c,m=M.CONCRETE){
 const path=villagePolygon(loop),[a,b,A,B]=bounds(path)
 return {
  path,y,
  at(x,z){return x>=a&&x<=A&&z>=b&&z<=B&&inside(x,z,path)?y:null},
  draw(batch){batch.poly([path],y,c,m)}
 }
}
export function drive(rows,y){
 return rows.map(([x,z,a,i,c,h])=>{
  let p=village(null).sub(x,z,a)
  return [p.x,p.z,p.a,i,c,(h??y)+.004]
 })
}
export function driverFoot(g,cars){
 for(let [x,z,a,i]of cars){
  const [w,d]=specs[i]
  g.rect(new Frame(null,x,z,a),0,0,w-.088,d-.039,.084)
 }
}
// Loop edges are authored locally, with orientation preserved.
export function visit(f,loop,run,open=false){
 for(let i=0;i<loop.length/2-(open?1:0);i++){
  let e=edge(loop,i)
  run(f.sub(e.cx,e.cz,e.a),e.w,i,e)
 }
}
export function curb(f,points,y,c=0xc9c0b3,mat=M.CONCRETE,w=.154,open=false){
 visit(f,points,(p,d)=>p.box(0,y-.105,0,d+.035,.21,w,c,mat),open)
}
export function trace(f,pts,r,c,m=M.METAL,n=6){
 for(let j=1;j<pts.length;j++)f.pipe(pts[j-1],pts[j],r,c,m,r,n)
}
const faded=0xe1dcd2
// x and z are the midpoint of the first parking space. The row runs
// perpendicular to the long edge of each bay.
export function streetBay(f,x,z,a,n,l,d=2.645,y=.165,w=4.828,c=faded,stops=false){
 if(!l)return
 const p=f.sub(x,z,a,y)
 for(let j=0;j<=n;j++)p.flat(0,.008,(j-.5)*d,w,.089,c,M.WHITELINE)
 if(stops)for(let j=0;j<n;j++)p.box(w*.355,.056,j*d,.172,.118,d*.663,0xb0a899,M.CONCRETE)
}
export function pointSign(f,x,z,a,y,c,w=1){
 const q=f.sub(x,z,a,y)
 q.flat(-.367,.009,0,1.294*w,.215*w,c,M.WHITELINE)
 for(let k of [-1,1])q.sub(.237*w,k*.193*w,-k*.64).flat(0,.009,0,.757*w,.189*w,c,M.WHITELINE)
}

// Low returns near these painted curbs are in the travel lane. Exclude
// only the solid apron and pavement from the automatic hedge pass.
const paving=[
 // 33 Encina, loading zone and portico
 [14.03,-88.471,18.107,-88.471,18.112,-83.211,34.607,-83.713,34.707,-80.191,14.034,-79.923],
 // 805 walk from the accessible stall
 [-21.519,-106.783,-18.533,-106.663,-15.808,-100.873,-19.374,-100.935],
 // 841 hand wash exit, tunnel controls and covered seats
 [-27.85,-46.666,-26.883,-46.911,-26.179,-45.132,-27.03,-44.845],
 [-21.122,-54.338,-11.657,-54.599,-11.462,-49.849,-20.745,-50.006],
 [10.877,-49.939,15.452,-49.943,15.441,-45.321,11.176,-45.232]
].map(p=>surface(p,0,0))
export function encinaPaved(x,z){
 for(let i=0;i<paving.length;i++)if(paving[i].at(x,z)!==null)return true
 return false
}

