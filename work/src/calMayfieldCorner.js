// Page Mill at El Camino. Fletcher Benton's Tilted Donut #5, the
// grasses either side of the path and the two traffic cabinets.
// The steelwork is drawn in the inclined frame of the ring. Its axis
// points up and out of the corner, towards the crossing.
import {M,pi,cos,sin,tint} from './palette.js'
import {ash} from './calAshPlan.js'
import {addGrasses} from './calMayfieldGrass.js'
import {sign} from './atlas.js'

const pivot=[-227.55,381.93,.792]
const face=0x834b37,side=0x783e2d,edge=0x613827,steel=M.WEATHERING_STEEL
function artwork(b,_,l){
 const f=ash(b).sub(...pivot)
 const c=cos(.709),s=sin(.709)
 const at=(x,y,z)=>[x*c-y*s,2.46+x*s+y*c,z]
 const p=(x,r,t)=>f.p(...at(x,.208+r*cos(t),.128+r*sin(t)))
 const back=-.459,front=.793,out=1.853,inner=1.019,n=l===2?60:l?40:28
 // Rolled weathering steel. Model the reveals and wall around the
 // circular opening so light passes all the way through.
 for(let j=0;j<n;j++){
  const a=j*2*pi/n,d=(j+1)*2*pi/n
  const A=p(back,out,a),B=p(back,out,d),C=p(front,out,d),D=p(front,out,a)
  const E=p(back,inner,a),F=p(back,inner,d),G=p(front,inner,d),H=p(front,inner,a)
  b.quad(A,B,C,D,tint(side,.991+.009*sin(j*12.41)),steel)
  b.quad(D,C,G,H,face,steel)
  b.quad(E,H,G,F,edge,steel)
  b.quad(B,A,E,F,side,steel)
 }
 // In the end view the two folded plates form an open trough. Only
 // a sector of the inner drum projects beyond the face of the ring.
 // A full cylinder here would hide the pair of spheres from Page Mill.
 const plate=(x,X,y,z,Y,Z,c)=>{
  const h=Math.hypot(Y-y,Z-z),dy=(Z-z)*.026/h,dz=(y-Y)*.026/h
  const corner=(u,v,w,s)=>f.p(...at(u,v+s*dy,w+s*dz))
  const A=corner(x,y,z,1),B=corner(x,Y,Z,1),C=corner(X,Y,Z,1),D=corner(X,y,z,1)
  const E=corner(x,y,z,-1),F=corner(x,Y,Z,-1),G=corner(X,Y,Z,-1),H=corner(X,y,z,-1)
  b.quad(A,B,C,D,c,steel)
  b.quad(E,H,G,F,side,steel)
  b.quad(A,D,H,E,edge,steel)
  b.quad(B,F,G,C,edge,steel)
  b.quad(A,E,F,B,edge,steel)
  b.quad(C,G,H,D,face,steel)
 }
 plate(-.233,3.813,-.651,-.129,.121,-.843,side)
 plate(-.25,2.685,-.651,-.129,.479,1.047,edge)
 const start=1.287,stop=3.422,m=Math.floor(n*.406)
 for(let j=0;j<m;j++){
  const a=start+(stop-start)*j/m,d=start+(stop-start)*(j+1)/m
  const A=p(-.393,1.033,a),B=p(-.393,1.033,d),C=p(2.681,1.033,d),D=p(2.681,1.033,a)
  const E=p(-.393,.971,a),F=p(-.393,.971,d),G=p(2.681,.971,d),H=p(2.681,.971,a)
  b.quad(A,B,C,D,face,steel)
  b.quad(E,H,G,F,edge,steel)
  b.quad(H,D,C,G,side,steel)
  b.quad(B,A,E,F,side,steel)
  if(j===0)b.quad(A,D,H,E,edge,steel)
  if(j===m-1)b.quad(B,F,G,C,edge,steel)
 }
 f.pipe(at(.071,1.971,.036),at(.071,5.429,.036),.045,edge,steel,.035,l?11:7)
 f.pipe(at(.294,-.248,-.107),at(2.645,-.248,-.107),.095,side,steel,.098,10)
 for(const x of [2.977,3.548])f.ball(...at(x,-.224,-.155),.28,face,steel,.28,.28,l?20:11)
 // Align the square plinth to the avenue. Two welded feet carry
 // the inclined edge. The small bronze tablet faces the grass.
 const q=ash(b).sub(-227.251,381.789,.017)
 q.box(0,.462,0,3.429,.774,3.478,0x918773,M.CONCRETE,31)
 q.box(0,.861,0,3.441,.049,3.49,0x9b9285,M.AGGREGATE,31)
 for(let z of [-.94,.824])f.box(.664,1.047,z,.376,.417,.384,side,steel)
 if(!l)return
 q.box(.081,.596,1.76,.662,.25,.036,0x433931,M.METAL)
 sign(q,.081,.637,1.781,.565,.065,'TILTED DONUT #5',0xe5cd9d,'Serif',620)
 sign(q,.081,.554,1.781,.461,.047,'FLETCHER BENTON',0xbba787,'Serif',550)
}
const cases=[[-217.946,378.214,-pi/2,.956,1.63,.694],[-218.266,379.733,-pi/2,.716,1.571,.656]]
function cabinet(b,[u,v,a,w,h,d],l){
 const q=ash(b).sub(u,v,a)
 q.box(0,.173,0,w+.119,.198,d+.086,0xb9b7ad,M.CONCRETE,31)
 q.box(0,.24+h/2,0,w,h,d,0xc4c6bd,M.METAL,15)
 q.box(0,.253+h,0,w+.048,.069,d+.056,0xd3d3ca,M.METAL,31)
 if(!l)return
 q.box(0,.251+h/2,d/2,w-.061,h-.126,.033,0xc0c3bc,M.METAL,29)
 q.box(w*.35,1.061,d/2+.033,.047,.291,.041,0x737978,M.METAL)
 for(let i=0;i<7;i++)q.front(0,.427+.039*i,d/2+.022,w*.538,.011,0x575c55,M.MATTE)
}
export function cornerWalls(g,f){
 g.rect(f.sub(-227.251,381.789,.017),0,0,3.429,3.478,.034)
 for(const [u,v,a,w,,d]of cases)g.rect(f.sub(u,v,a),0,0,w,d,.062)
}
export function addCorner(insert){
 const f=ash(null),c=f.sub(...pivot)
 insert(c.x,c.z,artwork,null,4.478)
 addGrasses(insert)
 for(const p of cases){
  const q=f.sub(...p.slice(0,2))
  insert(q.x,q.z,cabinet,p,.761)
 }
}
