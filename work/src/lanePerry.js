import {Frame} from './mesh.js'
import {pi,cos,sin,min,tint,M} from './palette.js'
import {sign} from './atlas.js'
import {pane,door} from './millwork.js'
import {aged,gild,sash,lantern} from './laneDetails.js'

// 418–420 Florence. The 1983 reconstruction has two dissimilar towers,
// one above the entrance and a much larger and taller one by the garage.
const milk=0xefe9da,fog=0x89928c,evergreen=0x41575a,board=0x6d817d,
 plum=0x584852,ironGray=0x504f54,cap=0x635962,paint=0xd7d5cf,denim=0x475464

export function gable(f,l,w,d,y,h,roof,body,edge,finish=M.SHAKE){
 const v=w/2
 const [left,top,right]=[[-v,y,0],[0,y+h,0],[v,y,0]]
 let [a,b,c]=[-1,0,1].map(s=>f.p(s*v,y+(s?0:h),0))
 let [A,B,C]=[-1,0,1].map(s=>f.p(s*v,y+(s?0:h),-d))
 f.b.quad(a,b,B,A,roof,M.ROOF)
 f.b.quad(b,c,C,B,roof,M.ROOF)
 f.b.tri(a,c,b,body,finish)
 f.b.tri(C,A,B,body,finish)
 f.beam(left,top,.206,.219,edge,M.PLANK)
 f.beam(right,top,.206,.219,edge,M.PLANK)
 for(let t of [-1,1])f.box(v*t,y-.021,-d*.5,.082,.188,d,edge,M.PLANK)
 f.box(0,y-.018,-.087,w-.094,.164,.218,edge,M.PLANK)
 if(!l)return
 for(let t of [-1,1]){
  f.beam([t*v,y+.05,.111],[0,y+h+.05,.111],.068,.059,tint(edge,.802),M.PLANK)
  f.beam([t*v,y-.013,-d],[0,y+h,-d],.145,.114,edge,M.PLANK)
 }
 f.box(.024,y+h+.008,-d*.5,.173,.081,d+.067,tint(roof,.913),M.ROOF)
}
function inset(q,l,w,b,t,tintGlass=0xb9b4a8){
 q.box(0,(b+t)/2,.044,w+.166,t-b+.196,.091,paint,M.PLANK)
 let n=w>1.593?2:1
 pane(q,0,w,b,t,n,evergreen,23,l,.101,(b+t)/2,.038,tintGlass)
 q.box(0,b-.074,.128,w+.247,.102,.184,milk,M.PLANK)
 if(l)for(let t of [-1,1])q.box(t*(w*.5+.067),b-.199,.081,.101,.22,.136,board,M.PLANK)
 q.box(0,t+.096,.107,w+.229,.09,.133,milk,M.PLANK)
}
function shield(f,l,w,y,h,c){
 f.box(0,y,.031,w,h,.057,paint,M.PLANK)
 f.box(0,y,.058,w-.114,h-.113,.041,c,M.PLANK)
 if(l===2)f.front(0,y,.083,w-.196,h-.22,tint(c,.821),M.PLANK)
}
function tower(f,l,r,y,p,base){
 // Paneled octagon under a flared conical shingled roof.
 const R=r*cos(pi/8),w=2*r*sin(pi/8),n=l?24:12
 const win=min(1.346,w-.421),Y=y-(base?3.281:3.196)
 for(let j=0;j<8;j++){
  let a=j*pi/4,v=f.sub(0,0,a),q=v.sub(0,R)
  if(!base||j!==0){
   q.front(0,1.984,.001,w+.003,3.906,board,M.CLAP)
   inset(q,l,win,.919,3.154)
   shield(q,l,w-.218,.52,.491,evergreen)
  }
  q.front(0,(y+3.746)/2,0,w+.009,y-3.746,fog,M.CLAP)
  q.box(-w/2,(y+.135)/2,.031,.138,y-.145,.126,paint,M.PLANK)
  q.box(0,4.044,.043,w+.082,.764,.107,denim,M.SHAKE)
  q.box(0,4.451,.079,w+.091,.086,.183,milk,M.PLANK)
  if(!base){
   inset(q,l,1.34,5.079,7.157)
   q.box(0,7.678,.065,w+.084,.222,.124,evergreen,M.PLANK)
   shield(q,l,w-.462,8.096,.492,evergreen)
  }else shield(q,l,w-.196,4.946,.439,denim)
  inset(q,l,win,Y,y-.722)
  q.box(0,y-.428,.012,w+.144,.198,.328,milk,M.PLANK)
  q.box(0,y-.239,.078,w+.251,.224,.524,board,M.PLANK)
  q.box(0,y-.092,.192,w+.337,.09,.58,milk,M.PLANK)
  if(l){
   for(let s of [-1,1])q.box(s*(w*.5-.194),y-.642,.165,.087,.212,.241,milk,M.PLANK)
   for(let j=0;j<4;j++)q.box(0,3.783+j*.158,.104,w-.045,.031,.023,evergreen,M.PLANK)
  }
 }
 for(let [y0,R1,y1,R2,c] of [[y-.016,r+.512,y+.291,r+.142,cap],[y+.291,r+.142,p-.116,.152,ironGray],[p-.116,.152,p+.018,.084,cap]])
  f.pole(0,0,y0,y1-y0,R1,c,M.ROOF,R2,n,true)
 if(l){
  f.ball(0,p+.087,0,.115,aged,M.METAL,.179,.115,9)
  f.pole(0,0,p+.214,.58,.042,gild,M.METAL,.014,6)
  for(let i=0;i<8;i++){
   let A=pi*(i+.5)/4
   f.pipe([(r+.119)*cos(A),y+.335,(r+.119)*sin(A)],[.086*cos(A),p,.086*sin(A)],.014,cap,M.METAL,.02,4)
  }
 }
 if(base){
  let q=f.sub(0,R)
  q.box(0,.227,-.335,w,.208,.894,0x87857d,M.CONCRETE)
  q.box(0,.178,.231,w+.188,.139,.361,0x958e7c,M.CONCRETE)
  q.front(0,3.254,-.021,w,.845,evergreen,M.PLANK)
  for(let i of [-1,1])q.box(i*w*.441,1.654,-.039,.246,2.927,.157,milk,M.PLANK)
  door(q.sub(0,.023,0,.17),0,0,1.188,2.865,plum,l,'',false,23,true,.49)
  sign(q,0,3.351,.087,.672,.231,'420',milk,'Fraunces',540,9)
 }
}
function porch(q,l){
 const white=milk,shadow=0x4a5b54
 q.box(0,.235,.255,4.523,.338,1.912,evergreen,M.PLANK)
 q.box(0,1.744,-.039,4.643,3.226,.142,board,M.CLAP)
 let s=q.sub(0,.122,0,.245)
 door(s,0,0,1.982,2.86,shadow,l,'',true,23,true,.374)
 for(let v of [-1,1]){
  inset(q.sub(v*1.472,.036),l,.507,.844,2.934)
  q.box(v*1.772,1.781,.879,.238,2.919,.249,milk,M.PLANK)
  for(let y of [.601,2.927])q.box(v*1.777,y,.868,.328,.226,.309,board,M.PLANK)
  q.beam([v*1.855,2.416,.879],[v*1.154,3.079,.879],.139,.166,shadow,M.PLANK)
  if(l)lantern(q,v*1.173,2.218,.453,l,true,shadow)
 }
 for(let j=0;j<2;j++)q.box(0,.174+j*.06,1.619-j*.298,3.341,.128+j*.13,.334,0x9f9990,M.CONCRETE)
 q.box(0,3.811,.509,4.643,1.361,1.109,denim,M.SHAKE)
 q.box(0,3.284,1.035,3.51,.307,.141,milk,M.PLANK)
 sign(q,0,3.278,1.112,.596,.216,'418',ironGray,'Fraunces',652,7)
 q.box(0,3.617,1.059,4.683,.091,.172,milk,M.PLANK)
 q.box(0,4.39,1.052,4.774,.112,.241,paint,M.PLANK)
 q.box(0,4.567,.509,4.836,.278,1.514,ironGray,M.ROOF)
 // Half-octagonal upper-storey bay with paired sash and boxed apron.
 for(let a of [-1,0,1]){
  let v=q.sub(1.788*a,a?.697:1.239,-a*pi/4)
  let w=a?1.581:2.528
  v.box(0,6.595,-.116,w,3.854,.257,board,M.CLAP)
  v.box(0,7.024,0,w-.13,2.269,.043,board,M.CLAP)
  for(let x of a?[0]:[-.568,.568]){
   let p=v.sub(x,.018)
   inset(p,l,a?.922:.914,5.687,7.789)
   shield(p,l,1.056,5.147,.49,evergreen)
  }
  v.box(0,8.135,.041,w+.128,.115,.178,evergreen,M.PLANK)
  v.box(0,8.293,.113,w+.238,.226,.322,milk,M.PLANK)
  v.box(-w/2,6.493,.082,.141,3.677,.149,milk,M.PLANK)
 }
 gable(q.sub(0,1.597),l,4.667,5.879,8.403,1.752,ironGray,denim,milk)
 for(let s of [-1,1]){
  q.box(1.786*s,8.425,.519,.841,.142,1.509,cap,M.ROOF)
  if(l)for(let j=0;j<5;j++)q.box((.409+.232*j)*s,8.859+(4-j)*.11,1.658,.056,.291,.065,milk,M.PLANK)
 }
}
function back(f,l,w,n,y,t=2){
 f.box(0,y-.374,.027,w,.257,.198,paint,M.PLANK)
 f.box(0,4.312,.025,w,.416,.159,denim,M.SHAKE)
 f.box(0,4.073,.026,w,.067,.249,milk,M.PLANK)
 for(let i=0;i<n;i++){
  let q=f.sub(((i+.5)/n-.5)*w,0)
  for(let j=0;j<t;j++)inset(q,l,min(w/n-.553,j?1.123:1.249),1.137+j*3.51,3.477+j*3.52,j===1?0xafa290:0xb9b6a8)
 }
}
export function perry(b,r,l){
 const q=new Frame(b)
 q.box(231.458,4.199,-98.773,29.672,8.308,10.503,board,M.CLAP)
 q.box(221.171,5.435,-96.908,9.465,10.807,13.851,fog,M.CLAP)
 let south=q.sub(235.306,-93.514)
 back(south,l,18.694,7,8.342)
 for(let [x,n] of [[220.684,4],[231.124,2]])back(q.sub(x,-104.043,pi),l,n*2.04,n,8.342)
 back(q.sub(221.153,-89.937),l,9.494,4,10.787,3)
 back(q.sub(216.418,-96.925,pi/2),l,13.936,6,10.788,3)
 q.box(216.335,6.004,-97.94,.418,10.842,5.089,fog,M.CLAP)
 gable(q.sub(221.161,-89.683),l,10.328,14.351,10.773,3.536,ironGray,fog,paint)
 gable(q.sub(215.846,-97.974,pi/2),l,5.85,5.371,11.283,2.776,cap,fog,paint)
 gable(q.sub(246.513,-98.744,-pi/2),l,11.171,22.059,8.364,2.246,ironGray,board,paint)
 tower(q.sub(225.278,-93.939),l,3.516,11.699,17.512,false)
 tower(q.sub(246.023,-95.147,-pi/2),l,1.899,8.743,13.211,true)
 let face=q.sub(246.296,-101.122,-pi/2)
 porch(face,l)
 for(let i of [1,2]){
  let x=-2.732-.687*i
  inset(face.sub(x,.06),l,.52,5.244,7.816)
  inset(face.sub(x,.06),l,.52,.971,3.179)
 }
 for(let y of [4.027,4.298])face.box(0,y,.094,5.843,.136,.186,milk,M.PLANK)
 if(l)for(let x of [-2.134,2.124])face.box(x,5.727,.139,.193,4.487,.252,paint,M.PLANK)
 let v=q.sub(235.517,-93.571)
 v.box(0,4.079,.159,4.411,8.251,.531,board,M.CLAP)
 back(v.sub(0,.444),l,4.28,2,8.174)
 gable(v.sub(0,.618),l,5.018,2.813,8.142,1.954,ironGray,board,paint)
 for(let i=0;i<3;i++){
  q.box(230.96+4.404*i,10.326,-102.265,2.418,1.223,1.212,0x898782,M.METAL)
  q.box(230.96+4.404*i,10.885,-102.265,2.593,.182,1.407,0x757270,M.METAL)
 }
}
export function perryWall(g){
 g.rect(new Frame(null,231.423,-98.776),0,0,29.739,10.523)
 g.rect(new Frame(null,221.142,-96.88),0,0,9.494,13.981)
 g.rect(new Frame(null,216.298,-97.967),0,0,.596,5.14)
 g.rect(new Frame(null,235.483,-93.462),0,0,4.519,.996)
 g.rect(new Frame(null,247.164,-101.163),0,0,1.819,4.628)
 g.disc(225.278,-93.939,3.61)
 g.disc(246.023,-95.147,1.987)
 return true
}

