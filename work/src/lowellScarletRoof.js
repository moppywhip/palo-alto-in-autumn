// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi} from './palette.js'
import {facet,span} from './willowApproachCraft.js'
import {plaster,under,trim,metal,roof,front,face,center,door,browHalf,lip,join,lowRoof} from './lowellScarletPlan.js'

// The two long ridges are offset from one another by about a metre.
// The side wings flatten out between the larger cross hips and the
// low roofs which sweep forward over the entry and west windows.
const e=6.893
const a=[2.617,-6.325,e], b=[2.617,-.744,e], c=[5.713,-.744,e],
 d=[5.713,4.217,e], g=[13.659,4.217,e], h=[13.659,-.744,e],
 j=[16.722,-.744,e], k=[16.722,-5.912,e],m=[15.417,-5.912,e],
 n=[15.417,-11.136,e],p=[13.704,-11.136,e],
 r=[13.704,-12.716,e],s=[6.796,-12.716,e],t=[6.796,-6.325,e]
const peak=[center,.522,9.114],spine=[center,-1.938,9.114],
 peak2=[10.748,-5.341,9.106],rear=[10.237,-9.583,8.593]
const left=[5.393,-3.534,8.472],valley=[8.538,-3.534,8.472],
 right=[14.113,-3.328,8.411],valley2=[10.943,-3.328,8.411],
 tail=[13.472,-9.083,7.998],dip=[11.786,-9.083,7.998]

/**
 * Three measured vertices determine each plane. Use the same points
 * on both sides of a hip so its seams meet at every viewing distance.
 * @param {Frame} f @param {number[]} v @param {number[]} w @param {number[]} u
 */
function slope(f,v,w,u){
 const [x,z,y]=v,dx=w[0]-x,dz=w[1]-z,dy=w[2]-y,
  dX=u[0]-x,dZ=u[1]-z,dY=u[2]-y,k=dx*dZ-dX*dz
 const gx=(dy*dZ-dY*dz)/k,gz=(dY*dx-dy*dX)/k
 /** @param {number} X @param {number} Z */
 const height=(X,Z)=>y+gx*(X-x)+gz*(Z-z)
 facet(f,[x,z,w[0],w[1],u[0],u[1]],height,roof,M.ROOF,.094,under)
}
/** @param {Frame} f @param {Detail} l */
function crown(f,l){
 // Each face is ordered as a fan about its first vertex.
 for(const list of [
  [left,a,b],[left,b,c,valley],[valley,t,a,left],
  [valley,c,spine,peak2,t],[spine,c,d,peak],[peak,d,g],
  [spine,peak,g,h],[valley2,h,spine,peak2,m],[right,valley2,h,j],
  [right,j,k],[right,k,m,valley2],
  [peak2,t,s,rear],[peak2,rear,dip,m],[rear,s,r],[rear,r,p,dip],
  [tail,dip,p,n],[tail,n,m,dip]
 ])for(let i=2;i<list.length;i++)slope(f,list[0],list[i-1],list[i])
 for(const [P,Q] of [[a,left],[b,left],[left,valley],[spine,peak2],[peak,spine],
  [d,peak],[g,peak],[right,valley2],[right,k],[right,j],[peak2,rear],[r,rear],
  [s,rear],[tail,n],[tail,dip]]){
  f.pipe([P[0],P[2]+.014,P[1]],[Q[0],Q[2]+.014,Q[1]],.066,0x594b45,M.ROOF,.066,l?7:4,false)
 }
 const edge=[a,b,c,d,g,h,j,k,m,n,p,r,s,t,a]
 for(let i=1;i<edge.length;i++){
  const [x,z]=edge[i-1],[X,Z]=edge[i]
  const q=span(f,x,z,X,Z),w=q.len,y=e+(i%2)*.002
  q.box(0,y-.105,0,w+.029,.197,.079,trim,M.PLANK,51)
  if(l){
   q.box(0,y-.185,-.029,w,.046,.215,under,M.PLANK,61)
   q.box(0,y-.062,.044,w+.019,.098,.128,0xbba991,M.METAL,61)
  }
 }
}
/** @param {Frame} f @param {Detail} l */
function sides(f,l){
 // Both low eaves run forward beneath the central hips. At the entry
 // the shingles continue into the curved roof over the door.
 for(const [x,X,z]of [[2.667,5.941,3.693],[door-browHalf,door+browHalf,join]]){
  const A=-.901
  /** @param {number} _ @param {number} v */
  const y=(_,v)=>lowRoof(v)
  facet(f,[x,A,X,A,X,z,x,z],y,roof,M.ROOF,.121,under)
  f.box((x+X)/2,6.64,-.866,X-x-.09,.432,.127,plaster,M.STUCCO,1)
  const u=x<3?x:X,U=x<3?u+.21:u-.21
  const end=x<3?z:face+lip
  f.beam([u,y(0,A)-.082,A],[u,y(0,end)-.082,end],.156,.122,trim,M.PLANK)
  if(x<3){
   f.box((x+X)/2,y(0,z)-.128,z,X-x,.216,.081,trim,M.PLANK,31)
   if(l)f.box((x+X)/2,y(0,z)-.045,z+.039,X-x+.034,.11,.127,metal,M.METAL,61)
  }
  const W=x<3?3.423:face
  const q=f.sub(U,0,x<3?pi/2:-pi/2)
  const left=x<3?-.939:W,right=x<3?W:-.939,sign=x<3?1:-1
  q.b.quad(q.p(sign*left,.036,0),q.p(sign*right,.036,0),
   q.p(sign*right,y(0,right)-.049,0),q.p(sign*left,y(0,left)-.049,0),plaster,M.STUCCO)
 }
}
/** @param {Frame} f @param {Detail} l */
export function house(f,l){
 crown(f,l)
 sides(f,l)
 // Different end widths leave room under both side eaves.
 f.box(center,3.434,(front-6.194)*.5,7.482,6.773,front+6.194,plaster,M.STUCCO,13)
 f.box(9.67,3.43,-3.501,13.686,6.79,5.271,plaster,M.STUCCO,12)
 f.box(4.886,3.418,-6.118,4.131,6.801,.029,plaster,M.STUCCO,2)
 f.box(7.034,3.452,-9.317,.103,6.784,6.469,plaster,M.STUCCO,8)
 f.box(10.253,3.44,-12.502,6.555,6.78,.049,plaster,M.STUCCO,2)
 f.box(13.478,3.44,-11.733,.089,6.782,1.591,plaster,M.STUCCO,4)
 f.box(14.386,3.424,-10.948,1.84,6.784,.067,plaster,M.STUCCO,2)
 f.box(15.241,3.431,-8.38,.036,6.816,5.193,plaster,M.STUCCO,4)
 f.box(15.878,3.442,-5.77,1.299,6.821,.076,plaster,M.STUCCO,2)
 f.box(4.446,2.162,3.394,3.214,4.27,.058,plaster,M.STUCCO,1)
 for(const [x,z,H] of [[11.377,-1.11,9.224],[9.983,-5.018,9.317],[12.875,-7.822,8.083]]){
  f.pole(x,z,H-1.186,1.132,.103,trim,M.METAL,.094,8)
  f.pole(x,z,H-.112,.109,.123,metal,M.METAL,.122,8)
  f.pole(x,z,H-.006,.063,.149,0x544943,M.METAL,.089,8)
 }
 if(l){
  for(const [x,z]of [[5.914,4.056],[13.471,3.995],[2.764,-5.777],[7.191,-12.562],[15.326,-10.811]]){
   f.pole(x,z,.291,6.493,.053,0xb5aa93,M.METAL,.046,8,false)
   f.pipe([x,.304,z],[x,.207,z+(z>0?.239:-.246)],.055,0xb5aa93,M.METAL,.054,8)
  }
 }
}
