import {Batch,Frame,sub,normal,mul} from './mesh.js'
import {M,TAU,pi,min,max,clamp} from './palette.js'
import {driver} from './drivers.js'
import {textFit,pic} from './atlas.js'
// Length, width, height and wheelbase in metres for assets/cars.
// Front is local +X. Plate mounts and drivers are attached in Vehicles.hh.
export const specs=/** @type {const} */ ([
 [4.698,1.85,1.44,2.866],
 [4.176,1.779,1.484,2.568],
 [4.695,1.936,1.677,2.852],
 [4.828,1.831,1.463,2.783],
 [4.844,1.891,1.822,2.818],
 [4.472,1.842,1.311,2.611],
 [4.652,1.822,1.567,2.75],
 [5.404,2.01,1.856,3.215],
 [4.788,1.915,1.646,2.883],
 [5.081,1.965,1.808,3.048],
 [4.668,1.83,1.427,2.866],
 [4.023,1.75,1.504,2.51]
])
export const paint=/** @type {const} */ ([0xf4f0e7,0xecebe4,0xf5f7fa,0xe6e4db,0x23252b,0x272c34,0x2e333a,0x444348,0x63666b,0x71797c,0xaeb5b8,0xb2b4b6,0xc6c6c3,0x9ca9ae,0x37516c,0x1d3656,0x263f70,0x8b2326,0xb33128,0x466059,0x707951,0x907057,0xc2b3a3])
const white=0xffffff,body=58,steel=M.METAL
export function plate(id){
 return pic('state'+id,137,66,(g,w,h)=>{
  g.fillStyle='#eeeae5';g.fillRect(0,0,w,h)
  g.lineWidth=2;g.strokeStyle='#969b97';g.strokeRect(1,1,w-2,h-2)
  textFit(g,'California',w/2,12,70,18,'Script',400,'#c53b35')
  // Fictional registration with nonstandard length.
  textFit(g,['BAY · 24','TW 183','EV 914','CY 331','PA 940','CAL 68','CA 317','PEN 14','AL 634','SF 147','NC 812','SJ 824'][id],w/2,39,w-29,33,'Narrow',600,'#273b50',4)
  g.fillStyle='#813f49';g.fillRect(6,5,16,9)
  g.fillStyle=id%2?'#9ba44a':'#d38154';g.fillRect(w-23,5,16,9)
  g.fillStyle='#373431'
  for(let x of [25,w-25])for(let y of [8,h-8]){g.beginPath();g.arc(x,y,2,0,TAU);g.fill()}
 })
}
// A smoothed skin through a set of open section curves. Compressing the corners
// along each section gives the glazing a separate normal from the metal lip.
export function skin(b,lattice,side,mat,tint,orientation=1){
 let n=lattice.length,m=lattice[0].length
 b.space(n*m,(n-1)*(m-1)*6)
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  let p=lattice[i][j]
  let t=sub(lattice[min(n-1,i+1)][j],lattice[max(0,i-1)][j])
  let q=sub(lattice[i][min(m-1,j+1)],lattice[i][max(0,j-1)])
  let N=mul(normal(t,q),side*orientation)
  let h=b.vert(p,N,tint,mat,i/(n-1),j/(m-1),mat===body?clamp(.62+p[1]*.611,.62,1):1)
  if(i&&j){b.idx(h-m-1,h-1,h);b.idx(h-m-1,h,h-m)}
 }
}
// Attachment points on the individual bumper and trunk surfaces.
const mounts=[
 [2.322,.734,2.352,.421],[1.984,.775,2.09,.468],[2.318,.786,2.344,.494],
 [2.337,.783,2.411,.474],[2.164,.709,2.371,.551],[2.224,.463,2.211,.397],
 [2.202,.767,2.331,.464],[2.628,.791,2.624,.545],[2.387,.798,2.398,.445],
 [2.543,.595,2.532,.582],[2.22,.747,2.31,.491],[1.934,.512,1.934,.443]
]
export function carTrim(type,lv){
 const b=new Batch(160),f=new Frame(b)
 const [rear,rh,nose,nh]=mounts[type]
 if(lv)for(let side of [-1,1]){
  const q=f.sub(side*(side<0?rear:nose),0,-side*pi/2),y=side<0?rh:nh
  const offset=type===4&&side<0?.534:0
  q.box(offset,y,-.012,.325,.169,.035,0x25282a,steel)
  q.front(offset,y,.007,.305,.152,white,M.SIGN,plate(type))
 }
 driver(b,type,lv)
 return b
}
