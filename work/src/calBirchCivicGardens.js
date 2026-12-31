// The long dark bench along Sherman and the pale stone plinth facing
// Birch are real places to sit. Keep clear approaches on both sidewalks.
import {M,pi,rng,tint} from './palette.js'
import {ring,span} from './willowApproachCraft.js'
import {seatRow} from './benches.js'
import {inside} from './mesh.js'
import {bush,tuft} from './garden.js'
import {flax,calTreeGrate} from './calBirchGardens.js'
import {guard} from './calBirchJoinery.js'
import {low,top} from './calBirchCivicPlan.js'
const silver=0x989897,soil=0x695137,brick=0x69544a
const grasses=[0x74793a,0x967d31,0x7a8738,0x848542,0x728647,0x5b6c2e]
const beds=[
 [1.141,[130.617,65.831,132.479,65.831,132.479,75.465,130.617,75.465]],
 [1.363,[133.871,73.347,139.334,77.732,140.298,78.162,140.298,80.671,138.51,79.473,135.204,77.1,133.847,75.715]],
 [1.244,[132.05,80.903,133.496,76.107,135.216,77.204,134.687,80.637,136.302,82.208,131.824,82.187]],
 [1.317,[132.705,94.493,136.514,90.903,138.577,93.024,143.149,93.034,143.149,96.182,140.176,96.074,134.165,95.469]],
 [1.27,[147.529,95.443,159.842,95.443,159.842,96.981,147.529,96.981]],
 [1.24,[165.803,95.465,167.219,95.465,167.219,96.949,165.803,96.949]],
 [1.283,[169.375,95.484,177.856,95.484,177.856,96.891,169.375,96.891]],
 [1.182,[177.784,91.938,188.137,94.403,188.137,96.743,177.977,96.808,177.817,95.445]],
 [.994,[187.216,92.996,190.691,91.737,191.232,89.76,196.874,89.76,196.874,96.817,188.502,96.817,188.502,94.162]],
 [.548,[202.937,90.338,210.102,90.338,210.102,96.728,202.937,96.728]],
 [.213,[218.561,91.218,229.118,91.218,233.941,87.243,234.806,89.022,231.584,96.607,218.561,96.607]],
 [.224,[230.123,58.226,234.772,58.226,234.772,88.061,230.123,90.112]],
 [.269,[133.231,56.707,139.409,56.707,139.409,61.725,133.231,61.725]],
 [.318,[150.012,56.474,189.741,56.78,189.741,60.425,150.012,60.425]]
]
function garden(f,l,g,i){
 const [y,p]=beds[i],P=ring(f,p)
 if(g)return g.poly(P,.037)
 const c=i>=9?0x9d9080:i<3?0xcbbaa2:brick
 let area=0
 for(let j=0,k=p.length-2;j<p.length;k=j,j+=2)area+=p[k]*p[j+1]-p[j]*p[k+1]
 let x=999,z=999,X=0,Z=0
 for(let j=0,k=p.length-2;j<p.length;k=j,j+=2){
  const u=p[j],v=p[j+1],a=p[k],b=p[k+1]
  x=Math.min(x,u);X=Math.max(X,u);z=Math.min(z,v);Z=Math.max(Z,v)
  const q=area>0?span(f,u,v,a,b):span(f,a,b,u,v)
  q.front(0,(y+.082)/2,0,q.len,y-.082,c,i<3||i>=9?M.STONE:M.BRICK)
  if(l)q.box(0,y-.014,0,q.len-.24,.073,.109,tint(c,1.178),M.STONE,19)
 }
 f.b.poly([P],y-.063,soil,M.SOIL)
 const r=rng(i*7113+107)
 const du=i>=8?1.319:.892,dv=i>=8?1.261:.979
 for(let u=x+.365;u<X-.213;u+=du)for(let v=z+.352;v<Z-.111;v+=dv){
  const a=u+r.b(-.117,.108),raw=v+r.b(-.158,.127)
  const b=i>=4&&i<=6?Math.max(z+.519,Math.min(Z-.529,raw)):raw
  if(!inside(a,b,p))continue
  if(i>=4&&i<=6&&(a<x+.306||a>X-.306))continue
  const c=r.pick(grasses)
  if(i>=8||i===2)bush(f,a,y-.062,b,i>=8?.947:.743,r.b(.516,.946),i<10?c:r.pick([0x576c39,0x515e39,0x6a723c]),r,l,0)
  else tuft(f,a,y-.038,b,.832,r.b(.634,.933),c,r)
  if(l&&i<9&&r()>.286)tuft(f,a+.126,y-.039,b+.098,.691,r.b(.417,.713),c,r)
  if(l===2&&i<10&&r()>.761)flax(f.sub(0,0,0,y),l,r,a-.129,b,r.b(.523,.912),r()>.6)
 }
}
function seat(f,g,l,w,site,high=true,pale=false){
 const n=Math.max(2,Math.round(w/1.25)),c=pale?0xcabb9e:0x767677
 if(g){
  g.rect(f,0,-.028,w,.713,.035)
  seatRow(g,f,site,n,w/n,.464)
  return
 }
 f.box(0,.187,-.026,w-.123,.429,.557,tint(c,.824),M.STONE,15)
 const a=w/n
 for(let i=0;i<n;i++){
  const u=(i+.5)*a-w/2
  f.box(u,.367,.023,a-.008,.193,.632,tint(c,i%2?.983:1),M.AGGREGATE,63)
  if(high)f.box(u,.644,-.237,a-.011,.412,.157,tint(c,i%2?1.011:1.04),M.STONE,31)
  if(i===0||!l)continue
  const x=u-.5*a
  f.pipe([x,.461,.113],[x,.539,.039],.019,silver,M.METAL,.018,6,false)
  f.pipe([x,.539,.039],[x,.539,-.147],.018,silver,M.METAL,.018,6,false)
  if(!high)f.pipe([x,.539,-.147],[x,.462,-.188],.018,silver,M.METAL,.018,6,false)
 }
}
function seats(f,l,g){
 const q=f.sub(0,0,0,low)
 seat(q.sub(130.275,70.678,pi/2),g,l,9.581,'Birch Plaza',false,true)
 seat(q.sub(138.063,96.315,.079),g,l,9.213,'Sherman Avenue')
 seat(q.sub(131.862,95.857,-.741),g,l,2.379,'Sherman Avenue')
 seat(q.sub(162.793,96.496),g,l,5.718,'Sherman Avenue',false)
 if(g){
  g.rect(q,162.835,95.789,5.947,.758,.036)
  guard(g,f,177.762,91.628,177.762,95.469,.061)
  guard(g,f,143.297,92.892,143.297,95.414,.066)
  guard(g,f,159.788,95.455,165.984,95.455,.051)
  return
 }
 q.box(162.835,.454,95.789,5.946,.957,.749,brick,M.BRICK,15)
 q.box(162.835,.949,95.789,5.974,.193,.761,0x8d8b86,M.STONE,31)
}
const ginkgo=[[128.22,59.82],[128.23,64.15],[128.23,68.49],[128.24,72.82],[128.25,77.16]]
const streetTrees=[[123.46,63.32],[123.57,69.56],[123.69,75.88],[123.77,82.05],[123.85,88.36],
 [135.84,100.52],[142.79,100.53],[149.77,100.54],[156.81,100.55],
 [206.02,100.61],[221.54,100.66],[228.63,100.68],
 [236.98,62.41],[236.87,70.63],[236.77,78.46],[236.66,86.34],[236.57,94.25]]
function young(q,l){
 calTreeGrate(q,l,1.182,.246)
 if(!l)return
 for(let s of [-1,1]){
  q.pole(s*.212,0,.01,1.852,.033,0x705131,M.PLANK,.033,6)
  for(let y of [.982,1.624])q.box(s*.137,y,.021,.196,.031,.06,0x484735,M.MATTE,29)
 }
}
export function civicGardens(f,l,g){
 for(let i=0;i<beds.length;i++)garden(f,l,g,i)
 seats(f,l,g)
 if(g)return
 for(let [x,z]of ginkgo){
  const q=f.sub(x,z,0,low)
  q.flat(0,.006,0,1.449,1.448,0xc9bca6,M.GRAVEL)
  q.pole(0,0,.008,.005,.163,soil,M.SOIL,.163,9)
 }
 for(let [x,z]of streetTrees)young(f.sub(x,z,x<134||x>232?pi/2:0,low))
}
