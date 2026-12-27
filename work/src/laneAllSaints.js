import {Frame} from './mesh.js'
import {pi,min,ceil,tint,rng,M} from './palette.js'
import {door} from './millwork.js'

import {yard,yardWalls} from './laneChurchyard.js'

// 555 Waverley. The sanctuary is rotated 45 degrees to the sidewalks.
// Use a frame at the lantern for all four walls, roof folds and cross
// panels. No independent tiling of a suburban roof would meet this plan.
export const nave=[371.234,112.713,.0044]
const shellColor=0xd3c6b0,form=0xbbb09c,raw=0xb3a793,gray=0x746d5f,
 beam=0xc9bda8,line=0x706450,board=0x473931,deep=0x52493f,metal=0x47413a

function face(q,A,B,C,D,t,m=M.CONCRETE){
 q.b.quad(q.p(...A),q.p(...B),q.p(...C),q.p(...D),t,m)
}
function triangle(q,A,B,C,t,m=M.CONCRETE){
 q.b.tri(q.p(...A),q.p(...B),q.p(...C),t,m)
}
const lerp=(a,b,k)=>a.map((u,i)=>u+(b[i]-u)*k)
const lit=p=>[p[0],p[1]+.019,p[2]]
// Paired right-angle piers. At the crown, an actual opening cuts through
// both slabs of each arm, giving a silhouette on the sky and a deep reveal.
function campanile(q,l){
 for(let j=0;j<4;j++){
  const v=q.sub(0,0,j*pi/2),z=1.855,top=19.997
  for(let s of [-1,1]){
   v.box(s*1.207,13.513,1.667,.182,8.043,.974,form,M.CONCRETE)
   v.box(s*1.253,13.511,1.293,.311,8.044,.193,beam,M.CONCRETE)
   if(l){
    for(let h of [11.183,14.093,16.984])v.box(s*1.206,h,1.673,.19,.019,.961,raw,M.CONCRETE)
    for(let h of [12.113,13.444,15.475,16.675])v.pole(s*1.206,2.152,h,.046,.021,gray,M.CONCRETE,.021,5)
   }
  }
  v.box(0,17.644,z-.271,2.622,.175,1.094,beam,M.CONCRETE)
  v.box(0,19.878,z-.284,2.647,.238,1.127,form,M.CONCRETE)
  const Y=18.849
  for(let s of [-1,1]){
   let t=v.sub(0,0,0,Y)
   t.box(s*.788,0,2.003,1.046,2.182,.19,shellColor,M.CONCRETE)
   for(let p of [-1,1])t.box(s*.164,p*.499-.075,2.006,.203,.82,.191,shellColor,M.CONCRETE)
   t.box(s*.775,-.014,1.139,1.102,2.028,.139,beam,M.CONCRETE)
  }
  v.box(0,19.511,2.004,.562,.534,.192,shellColor,M.CONCRETE)
  v.box(0,18.018,2.005,.552,.547,.193,shellColor,M.CONCRETE)
  for(let s of [-1,1])v.box(s*.061,19.207,2.012,.128,.141,.182,shellColor,M.CONCRETE)
  // Inner shadow face behind the small cast cross. Open square corners
  // above the elbow of each pair of piers remain transparent.
  v.front(0,Y,1.183,.571,1.77,0x51483c,M.CONCRETE)
  if(l){
   v.box(0,top+.021,z-.298,2.692,.061,1.182,raw,M.CONCRETE)
   v.box(0,19.76,2.108,2.588,.021,.026,form,M.CONCRETE)
   for(let x of [-.828,.828])for(let y of [17.997,19.565])v.disk(x,y,2.102,.027,.027,gray,M.CONCRETE,6)
  }
 }
}
// Each half-facet slopes out to a sharper lower bend. The long strips from
// the lantern to the four corners have stained glass set into the concrete.
// Translucent chips and roof ribs stay on separate faces.
function roofFold(v,s,l,R){
 const p=(x,y,z)=>[x*s,y,z]
 const A=p(1.054,10.555,2.037),B=p(1.719,10.55,1.72),
 C=p(1.053,6.939,10.413),D=p(7.609,6.84,7.607),
 E=p(1.067,4.384,11.71),F=p(8.278,4.385,8.28)
 face(v,A,B,D,C,shellColor)
 face(v,C,D,F,E,tint(shellColor,.971))
 const G=p(1.067,4.393,17.906),T=p(0,10.571,2.031),U=p(0,4.422,17.907)
 face(v,T,A,G,U,form)
 triangle(v,C,E,G,beam)
 triangle(v,A,C,G,form)
 if(l){
  v.beam(C,D,.074,.118,form,M.STONE)
  // Standing seams follow two different falls, terminating at the bend.
  for(let j=1;j<=14;j++){
   let a=lerp(A,B,j/14),c=lerp(C,D,j/14),e=lerp(E,F,j/14)
   v.beam(lit(c),lit(e),.046,.042,raw,M.CONCRETE)
   if(j%2===0)v.beam(lit(a),lit(c),.029,.038,form,M.CONCRETE)
  }
  v.beam(A,G,.191,.183,beam,M.CONCRETE)
  let hue=[0x75362c,0x3f4e65,0x6e4036,0x8d5e3e,0x8d963f]
  for(let k=0;k<16;k++){
   let n=k>9?2:k>4?3:4
   let z=2.144+k*.948,Z=z+.813
   const point=(x,a)=>p(x,11.381-.3871*a+.052,a)
   for(let j=0;j<n;j++){
    let x=.021+j*.229,X=x+R.b(.138,.207),y=z+R.b(0,.129),Y=Z-R.b(.018,.132)
    let col=R.pick(k<4?[0xc1a786,0x917778,0xb39e68,0x716367]:hue)
    face(v,point(x,y),point(X,y+.063),point(X-.031,Y),point(x+.006,Y-.094),col,M.GLASS)
   }
  }
 }
}
// A nonrepeating stained panel with a concrete lattice between individual
// colored slits. The pattern is an interpretation, never a traced artwork.
function dalle(q,l,w,y,h,seed,pale){
 let R=rng(seed),c=pale?0x726e5b:0x403831
 q.front(0,y+h/2,.003,w,h,c,M.METAL)
 if(!l)return
 let n=ceil(w/.198)
 for(let k=0;k<=n;k++)q.box((k/n-.5)*w,y+h*.5,.029,.031,h,.051,beam,M.CONCRETE)
 for(let k=0;k<n;k++){
  let x=(k/n+.5/n-.5)*w,py=y+.033
  while(py<y+h-.106){
   let H=min(y+h-py-.028,R.b(.138,.48)),p=R()
   let color=pale?R.pick([0x5e5c4b,0xaca88c,0x848777,0x535343]):R.pick([0x73341e,0xa36736,0x434c52,0x38505b,0x793127,0x46372e,0xd09564])
   q.front(x,py+H/2,.044,w/n-.04,H,color,p<.415&&l===2?M.GLASS:M.MATTE)
   q.box(x,py+H+.012,.057,w/n,.034,.059,beam,M.CONCRETE)
   py+=H+.032
  }
 }
}
function concretePanel(f,l,w,b,t){
 f.box(0,(b+t)/2,.021,w,t-b,.212,shellColor,M.AGGREGATE)
 for(let y of [b,t])f.box(0,y,.083,w+.073,.154,.234,beam,M.CONCRETE)
 if(l)for(let x=-w/2+.061;x<w*.5;x+=.137)f.box(x,(t+b)/2,.13,.051,t-b-.122,.041,form,M.SPLITFACE)
}
function side(q,l,j){
 const L=24.517,f=q.sub(0,12.23,0)
 // Perimeter air duct. The bottom and return planes catch the afternoon
 // shadows. Wall glass is set deep behind the edges.
 f.box(0,3.781,-.796,L,1.237,1.694,shellColor,M.CONCRETE)
 f.box(0,4.396,-.78,L+.063,.102,1.744,form,M.CONCRETE)
 f.box(0,3.141,-.779,L+.012,.053,1.684,tint(form,.936),M.CONCRETE)
 if(l){
  for(let i=1;i<16;i++){
   let x=L*(i/16-.5)
   f.front(x,3.775,.054,.021,1.141,form,M.CONCRETE)
   if(l===2)for(let y of [3.336,4.135])f.disk(x+.082,y,.057,.022,.022,raw,M.CONCRETE,6)
  }
 }
 for(let s of [-1,1]){
  let v=f.sub(s*5.694,-1.078)
  v.box(0,1.597,-.216,9.534,3.191,.413,raw,M.CONCRETE)
  v.front(0,2.708,.007,9.535,.975,0x4e504a,M.GLASS)
  if(l)for(let i=-4;i<=4;i++)v.box(i*1.081,2.677,.045,.024,1.012,.049,metal,M.METAL)
  concretePanel(v,l,9.539,.377,2.14)
  // Tapered sill and a dark slot to the recessed plinth.
  v.box(0,.224,-.013,9.486,.232,.163,gray,M.CONCRETE)
  f.box(s*1.071,1.589,-.678,.219,3.203,1.541,shellColor,M.CONCRETE)
  if(l){
   f.box(s*1.071,.113,-.681,.253,.23,1.571,form,M.CONCRETE)
   for(let h of [.571,1.472,2.621])f.disk(s*1.071,h,.095,.023,.023,gray,M.CONCRETE,6)
  }
 }
 let v=f.sub(0,-.224)
 dalle(v,l,1.948,.304,2.811,1224+j,j===2)
 v.box(0,.146,.026,1.969,.303,.245,form,M.CONCRETE)
}
function corner(q,l,j){
 // Deep cardinal end shafts containing supply ducts, and glazed access
 // at the north narthex. The south projection picks up the sign grille.
 let v=q.sub(0,17.879)
 v.box(0,3.803,-.882,2.083,1.341,2.094,shellColor,M.CONCRETE)
 if(j===2){
  v.box(0,1.614,-2.178,2.042,3.214,.167,deep,M.METAL)
  door(v,0,-1.913,1.862,2.628,board,l,'',true,23,true,.468)
  v.front(0,2.926,-1.933,1.896,.506,0x473936,M.GLASS)
 }else{
  v.box(0,1.552,-.687,2.076,3.163,1.108,beam,M.CONCRETE)
  dalle(v.sub(0,-.087),l,1.821,.283,2.769,316+j,true)
 }
 for(let s of [-1,1]){
  v.box(s*1.046,1.721,-1.485,.179,3.414,3.236,shellColor,M.CONCRETE)
  if(l){
   v.box(s*1.052,3.073,-.51,.244,.121,1.347,form,M.CONCRETE)
   v.box(s*1.048,1.169,-2.364,.192,2.064,.124,raw,M.CONCRETE)
  }
 }
}
function sanctuary(q,l){
 q.sub(0,0,-pi/4).flat(0,4.321,0,24.347,24.347,form,M.CONCRETE)
 let R=rng(1731)
 for(let i=0;i<4;i++){
  let f=q.sub(0,0,i*pi/2)
  side(f.sub(0,0,-pi/4),l,i)
  corner(f,l,i)
  for(let s of [-1,1])roofFold(f,s,l,R)
 }
 q.pole(0,0,10.301,.319,2.318,shellColor,M.CONCRETE,2.319,8)
 q.pole(0,0,10.61,.094,1.774,raw,M.STONE,1.721,8)
 campanile(q,l)
}

export const allSaints={51736:(b,r,l)=>{
 sanctuary(new Frame(b,...nave),l)
 yard(new Frame(b,0,0),l)
}}

export function saintsWalls(g,r){
 if(r[0]!==51736)return false
 const q=new Frame(null,...nave)
 g.rect(q.sub(0,0,-pi/4),0,0,22.541,22.541,.052)
 for(let i=0;i<4;i++){
  let f=q.sub(0,0,i*pi/2)
  g.rect(f,0,16.523,2.269,3.068)
  let v=f.sub(0,0,-pi/4)
  g.rect(v,0,11.503,2.342,1.63,.061)
 }
 yardWalls(g)
 return true
}

