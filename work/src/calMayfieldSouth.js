// The south drive follows the curve of Page Mill. Keep the concrete
// footpath from the bus stop continuous across the eastern car aisle.
import {pi,cos,sin,M,rng} from './palette.js'
import {ash} from './calAshPlan.js'
import {lot,row,arrow} from './calYaleLots.js'
import {tuft,bush} from './garden.js'
import {walk} from './calMayfieldPlan.js'

// From the last accessible aisle, around the turn and out at the west end.
// The shorter rows of stalls begin at different offsets along the curve.
export const southDrive=[
 -240.904,366.55,-240.904,371.445,-241.206,373.241,-241.925,374.195,-243.298,374.538,
 -246.79,374.285,-251.957,373.091,-254.858,372.997,-257.286,371.092,-258.868,370.642,
 -272.794,368.609,-282.642,367.796,-296.741,367.269,-337.819,367.201,
 -341.064,367.62,-344.015,368.872,-346.796,371.111,-348.665,373.784,-349.677,376.752,
 -350.039,379.371,-350.019,387.376,-342.841,387.415,-342.843,379.712,
 -342.611,378.275,-341.881,377.014,-340.617,375.959,-339.408,375.633,-338.402,375.735,
 -337.86,376.219,-337.623,376.888,-337.623,381.117,-296.779,381.208,-287.701,381.372,
 -280.29,381.721,-271.198,382.616,-260.187,384.38,-247.159,386.953,-246.031,381.925,
 -245.483,381.319,-244.518,381.232,-239.762,381.364,-236.541,381.059,-233.423,380.188,
 -230.043,378.612,-227.499,376.444,-224.997,373.525,-223.291,370.266,-222.635,366.55
]
const courses=[
 row(-336.087,378.225,2.619,.004,pi/2+.002,[0,[8,5]],5.425,false),
 row(-328.761,378.243,2.613,.006,pi/2+.002,[[6,16,1],0,0,[1,3],0],5.425,false),
 row(-313.733,378.284,2.616,.006,pi/2+.002,[0,0,[10,9],[11,0,1]],5.425,false),
 row(-296.204,378.381,2.617,.037,pi/2+.014,[[2,4],0,0,[6,17]],5.362,false),
 row(-285.728,378.583,2.582,.187,pi/2+.072,[0,[0,2,1],0,0,0,[8,9]],5.219,false),
 row(-268.691,380.209,2.593,.427,pi/2+.163,[0,0,[1,11],0,0],5.404,false),
 row(-253.332,382.894,2.595,.512,pi/2+.195,[0,[2,8],0],5.406,false)
]
// The two runs either side of this shallow bend share a divider.
courses[3].sharedEnd=true
const parked=lot(...courses)
const islands=[
 [-331.145,378.322,.002,1.934],[-316.071,378.368,.003,1.843],
 [-301.036,378.398,.002,6.974],[-270.917,379.831,.115,1.693],[-255.82,382.46,.179,1.943]
]
const concrete=0xcac2b1,curb=0xb7b1a3,loam=0x796348
// The radius cut in the leading end of each island leaves room to
// turn out of the row. Model the nose as part of the soil polygon.
function bed(width,inset=0){
 const w=width-2*inset,r=Math.min(width/2-.029,1.417)-inset,z=-2.781+r+inset
 const p=[-w/2,2.854-inset,w/2,2.854-inset,w/2,z]
 for(let k=1;k<=6;k++){
  const a=-k*pi/12
  p.push(w/2-r+r*cos(a),z+r*sin(a))
 }
 for(let k=6;k<=12;k++){
  const a=-k*pi/12
  p.push(-w/2+r+r*cos(a),z+r*sin(a))
 }
 return p
}
const outerWalk=[
 -342.866,381.826,-297.814,381.973,-284.008,382.167,-273.017,383.357,
 -263.833,384.727,-257.071,386.011,-246.307,388.836,-240.276,389.016,
 -238.686,389.37,-238.691,390.498,-246.668,390.171,-257.465,387.447,-272.921,384.976,
 -283.989,383.892,-298.028,383.564,-342.866,383.445
]
const crossPath=[
 -242.13,365.147,-240.842,365.147,-240.701,372.34,-240.51,375.125,-239.171,380.54,
 -238.483,382.091,-238.368,390.432,-239.891,390.431,-239.975,382.485,-240.639,380.912,
 -241.998,375.261,-242.212,372.191
]
export function southPaving(p,f){
 // Small tree island on the inside of the right turn. The return
 // finishes against the path beside the southern corner flag.
 p.put(f,[-240.803,366.534,-236.385,366.534,-235.682,366.901,-235.357,367.779,
  -235.501,369.685,-235.936,371.015,-236.649,372.238,-237.97,373.421,
  -239.094,374.022,-240.421,374.417],.209,0x74834b,M.GRASS)
 p.put(f,outerWalk,walk,concrete)
 p.put(f,crossPath,walk+.006,concrete)
 p.put(f,[-350.014,383.372,-357.238,383.415,-357.264,381.845,-350.014,381.825],walk,concrete)
 p.put(f,[-228.325,367.604,-216.502,369.43,-216.544,371.068,-228.607,369.173],walk,concrete)
 p.put(f,[-342.762,379.712,-342.548,378.374,-341.751,377.087,-340.579,376.061,-339.428,375.734,
  -338.474,375.844,-337.737,376.926,-337.707,381.699,-342.768,381.553],.193,loam,M.SOIL)
 for(const [u,v,a,w]of islands)p.put(f.sub(u,v,a),bed(w),.215,loam,M.SOIL)
}
function garden(b,[u,v,a,w],l){
 const f=ash(b).sub(u,v,a),p=bed(w,-.068),inner=bed(w,.068),r=rng(Math.round(1751*u))
 const at=(p,i,y)=>f.p(p[i],y,p[i+1])
 for(let j=p.length-2,i=0;i<p.length;j=i,i+=2){
  const A=at(p,j,.278),B=at(p,i,.278),C=at(inner,i,.278),D=at(inner,j,.278)
  b.quad(A,B,C,D,curb,M.CONCRETE)
  b.quad(at(p,j,.139),at(p,i,.139),B,A,curb,M.CONCRETE)
  b.quad(at(inner,i,.211),at(inner,j,.211),D,C,curb,M.CONCRETE)
 }
 if(!l)return
 for(let i=0;i<Math.ceil(w*3);i++){
  const x=r.b(-w*.356,w*.356),z=r.b(-2.048,2.281)
  if(w>3)bush(f,x,.201,z,r.b(.413,.657),r.b(.342,.85),0x657241,r,1)
  else tuft(f,x,.207,z,.379,r.b(.158,.486),r.pick([0x889554,0x889147,0xb29d63]),r)
 }
}
function mark(b,i,l){
 const f=ash(b)
 lot(courses[i]).mark(f,l)
 if(l&&i%2===1){
  const {x,z,dx,dz,a}=courses[i]
  arrow(f.sub(x+dx,z+dz-6.56,a+pi/2))
 }
}
export function southWalls(g){
 parked.block(g)
}
export function addSouth(w,insert){
 parked.add(w)
 const f=ash(null)
 for(const [i,r]of courses.entries()){
  const n=(r.park.length-1)/2,q=f.sub(r.x+n*r.dx,r.z+n*r.dz)
  insert(q.x,q.z,mark,i,12.238)
 }
 for(const row of islands){
  const q=f.sub(row[0],row[1])
  insert(q.x,q.z,garden,row,4.796)
 }
}
