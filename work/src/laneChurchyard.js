import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,hypot,min,max,round,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {paper,silver,pane,door,blade} from './millwork.js'
import {glass} from './display.js'
import {bush,tuft} from './garden.js'
import {lantern} from './laneDetails.js'

import {bench} from './props.js'

// The office cross-passage is open between Waverley and the circular
// pavement. The older Parish Hall and Education Building stand behind.
const ash=0xc5bcaa,wall=0xd8cdb8,cast=0xb7ae9d,slate=0x756856,cedar=0x794829,
 teak=0x5b3a24,smoke=0x3e4847,deep=0x574e42,red=0x993227,solar=0x465054,
 north=pi,east=-pi/2,west=pi/2,eps=.024

function panels(q,l,W,D,n,k){
 let a=W/n,b=D/k
 q.box(0,.068,0,W,.147,D,0x545956,M.METAL,13)
 for(let i=0;i<n;i++){
  let f=q.sub(-W/2+a*(i+.5),0)
  f.box(0,.166,0,a-.04,.032,D-.042,solar,M.GLASS,17)
  if(l)for(let j=1;j<k;j++)f.box(0,.194,-D/2+b*j,a,.021,.022,0xb4b4aa,M.METAL,17)
 }
}
function notice(q,l,w,h,t,seed){
 const R=rng(seed)
 q.box(0,0,0,w,h,.071,teak,M.PLANK)
 q.front(0,0,.052,w-.101,h-.106,t,M.FABRIC)
 if(!l)return
 let n=round(w/.456)
 for(let i=0;i<n;i++){
  let v=q.sub((i+.5)*w/n-w/2,.059,0,R.b(-.113,.117))
  let color=R.pick([0xe1c596,0xe5d6c4,0xcce1de,0xe7e2d0]),accent=R.pick([0x467687,0x8d623c,0x749b89,0x934940])
  v.front(0,0,.009,.314,.397,color)
  v.front(0,.085,.019,.278,.165,accent)
  if(l===2)for(let j=0;j<4;j++)v.front(-.011,-.019-.0336*j,.024,.227-j*.011,.011,teak)
 }
 glass(q,0,w-.067,-h/2+.023,h/2-.036,.099,.219)
}
function glazed(q,l,w,t,b=.773,n=3,c=teak){
 pane(q,0,w,b,t,n,c,23,l,.042,b+(t-b)*.722,.067,0x9c9683)
 q.box(0,b-.043,.066,w+.157,.087,.237,ash,M.CONCRETE)
 q.box(0,t+.048,.026,w+.175,.084,.165,cast,M.CONCRETE)
}
const porchPosts=[[367.943,87.717],[367.943,90.077],[374.472,87.717],[374.472,90.077],
 [367.945,95.669],[374.474,95.672],[382.063,87.987],[386.98,96.65]]
function processional(q,l){
 for(let [x,z] of porchPosts){
  q.box(x,1.435,z,.257,2.906,.268,ash,M.CONCRETE)
  q.box(x,.237,z,.342,.477,.352,cast,M.AGGREGATE)
  if(l)q.box(x,2.486,z,.266,.106,.279,cast,M.CONCRETE)
 }
 q.box(371.224,2.755,90.652,6.784,.572,10.925,cast,M.CONCRETE)
 q.box(371.213,2.598,90.65,6.508,.138,10.773,wall,M.CONCRETE)
 q.box(371.214,2.713,85.221,35.843,.664,2.984,ash,M.CONCRETE)
 q.box(381.642,2.74,88.177,14.198,.507,3.716,wall,M.CONCRETE)
 let doorPost=q.sub(367.823,88.984,west)
 doorPost.box(0,2.849,.062,3.461,.772,.254,ash,M.CONCRETE)
 sign(doorPost,0,2.977,.197,1.407,.168,'ALL SAINTS',0x49382c,'Sans',594,9)
 sign(doorPost,0,2.718,.201,2.261,.164,'EPISCOPAL CHURCH',0x49382c,'Sans',545,8)
 if(l){
  for(let [x,z] of [[369.372,88.827],[373.037,88.827],[371.243,93.86],[378.475,88.817],[384.582,88.787]]){
   q.pole(x,z,2.327,.102,.172,0xffeac8,M.GLOW,.151,9)
   q.pole(x,z,2.42,.213,.186,deep,M.METAL,.177,8)
  }
  // Crimson fabric and gold tails at the Waverley end of the breezeway.
  for(let s of [-1,1]){
   let v=doorPost.sub(1.923*s,.124)
   v.box(0,2.431,0,1.181,.055,.049,teak,M.PLANK)
   for(let j=0;j<3;j++){
    let c=[0xb32a42,0xe5b23c,0x932442][j],x=s*(j-1)*.304
    let a=v.p(x-.139,2.395,0),b=v.p(x+.139,2.395,0)
    for(let k=1;k<=5;k++){
     let A=v.p(x-.14+s*.027*k,2.395-.383*k,.047*sin(.92*k+j))
     let B=v.p(x+.14+s*.027*k,2.395-.383*k-.045,.061*sin(.92*k+j))
     v.b.quad(A,B,b,a,c,M.FABRIC)
     a=A;b=B
    }
   }
  }
 }
 // The tall blade over the chapel is visible above the low office roofs.
 q.box(371.204,1.693,79.085,6.676,3.377,13.377,ash,M.CONCRETE)
 q.box(371.204,4.831,79.073,1.798,3.463,13.324,wall,M.CONCRETE)
 q.box(371.209,6.58,79.112,1.964,.132,13.511,cast,M.CONCRETE)
 for(let s of [-1,1]){
  let v=q.sub(371.203,72.413)
  for(let z of [0,13.329])v.b.tri(v.p(.871*s,5.435,z),v.p(.871*s,3.301,z),v.p(3.323*s,3.301,z),ash,M.CONCRETE)
  q.b.quad(v.p(.867*s,5.459,0),v.p(3.351*s,3.321,0),v.p(3.351*s,3.321,13.346),v.p(.867*s,5.459,13.346),slate,M.METAL)
  if(l)for(let i=0;i<14;i++)v.beam([s*.887,5.477,.553+i*.945],[s*3.341,3.334,.553+i*.945],.026,.044,cast,M.METAL)
 }
 let chapel=q.sub(371.208,85.82)
 door(chapel,0,.058,1.927,2.401,cedar,l,'',true,23,true,.441)
 for(let x of [-2.027,2.074])glazed(chapel.sub(x,0),l,1.639,2.317,.453)
 if(l){
  chapel.box(0,5.093,.077,.101,1.021,.107,teak,M.PLANK)
  chapel.box(0,5.334,.091,.692,.082,.109,teak,M.PLANK)
 }
 panels(q.sub(371.187,90.938,0,3.068),l,5.873,2.486,4,3)
 // Parallel office wings behind the covered walk.
 for(let [x,X,z,Z,h,n] of [[353.774,367.918,78.401,85.886,2.96,4],[374.456,388.312,78.38,85.826,2.981,4]]){
  let w=X-x,d=Z-z,xm=(X+x)/2,zm=(Z+z)/2
  q.box(xm,h/2,zm,w,h,d,cast,M.CONCRETE)
  q.box(xm,h+.033,zm,w+.237,.177,d+.26,ash,M.CONCRETE)
  panels(q.sub(xm,zm,0,h+.146),l,w-.767,d-1.307,9,5)
  let f=q.sub(x,Z),back=q.sub(X,z,north)
  for(let j=0;j<n;j++){
   let xx=w*(j+.5)/n
   if(j===(x<360?3:0))door(f,xx,.031,1.111,2.281,cedar,l,'',false,23,true,.571)
   else glazed(f.sub(xx,0),l,w/n-.433,2.374,.681)
   glazed(back.sub(xx,0),l,w/n-.711,2.551,1.133,3,deep)
  }
  if(l)notice(f.sub(w*.486,.169,0,1.531),l,1.503,.916,0x695349,round(x))
 }
 // Timber notice rails at the curb. Small exhibit placards inset in
 // the warm boards are deliberately abstract.
 let street=q.sub(353.652,82.381,west)
 street.box(0,1.443,-.161,7.661,2.955,.3,0x835534,M.PLANK)
 for(let x of [-3.48,-1.676,.021,1.744,3.518])street.box(x,1.319,.083,.146,2.647,.172,teak,M.PLANK)
 street.box(0,2.728,.127,7.861,.643,.446,ash,M.CONCRETE)
 street.box(0,.33,.021,7.698,.408,.109,cast,M.CONCRETE)
 for(let j=0;j<4;j++){
  let v=street.sub((j-1.5)*1.729,.184,0,1.553)
  v.box(0,0,0,1.343,.992,.073,0xe2ddc6,M.PLANK)
  v.front(0,0,.052,1.26,.83,[0x6c8f96,0x7d8580,0xb79853,0x766948][j],M.FABRIC)
  if(l){
   for(let i=-3;i<4;i++){
    let k=.096+.157*cos(j+i*.64)
    v.front(i*.163,k*.5-.197,.061,.166,.362+k,0x585d49,M.STUCCO)
   }
   v.pole(0,.022,.497,.11,.024,teak,M.METAL)
  }
 }
}

function education(q,l){
 const X=397.37,Z=85.689
 q.box(X,3.169,Z,17.893,6.339,24.981,wall,M.STUCCO)
 q.box(X,6.429,Z,18.332,.224,25.314,cast,M.CONCRETE)
 q.box(X,6.531,85.677,17.921,.166,24.741,0x93918a,M.ROOF)
 panels(q.sub(X,Z,0,6.619),l,16.424,23.471,11,15)
 let f=q.sub(388.411,Z,west),a=q.sub(406.331,Z,east)
 for(let v of [f,a]){
  // The chapel approach crosses the open walkway under the gallery.
  v.box(0,3.122,.277,24.961,.212,.973,ash,M.CONCRETE)
  v.box(0,6.197,.222,25.077,.204,1.073,wall,M.CONCRETE)
  for(let j=-3;j<=3;j++){
   let x=3.468*j
   for(let k=0;k<2;k++){
    let g=v.sub(x,0,0,3.007*k)
    if(j===1||j===-1)continue
    if(j===2&&!k)door(g,0,.063,1.059,2.475,deep,l,'',false,23,true,.271)
    else glazed(g,l,2.991,2.577,.867,4,deep)
   }
   if(j!==1&&j!==-1)for(let s of [-1,1])v.box(x+s*1.69,4.641,.524,.081,3.037,.129,cast,M.CONCRETE)
  }
  v.box(0,4.357,.52,24.981,.062,.071,cast,M.METAL)
  v.box(0,3.762,.544,24.966,.83,.203,ash,M.STUCCO)
  if(l)for(let j=-7;j<=7;j++)v.box(j*1.644,4.156,.537,.051,.421,.053,cast,M.METAL)
  for(let k of [-1,1]){
   let t=v.sub(k*3.471,.701)
   if(v===f&&k<0||v===a&&k>0){
    for(let i=0;i<2;i++)glazed(v.sub(k*3.472,0,0,i*3.006),l,2.161,2.473,.941)
    continue
   }
   let d=t.sub(0,-.614,pi/4)
   d.box(0,3.434,0,3.373,6.868,3.368,wall,M.STUCCO)
   d.box(0,6.891,0,3.457,.142,3.461,cast,M.CONCRETE)
   if(l)for(let side of [1,-1]){
    let y=d.sub(0,0,side===1?0:-pi/2)
    y.box(0,4.981,1.747,.104,1.195,.176,slate,M.METAL)
    y.box(0,5.293,1.771,.693,.109,.123,slate,M.METAL)
   }
  }
 }
 for(let v of [q.sub(X,98.213),q.sub(X,73.164,pi)]){
  for(let j=-2;j<=2;j++)for(let k=0;k<=1;k++){
   let t=v.sub(j*3.411,0,0,3.01*k)
   if(!k&&!j)door(t,0,.07,1.698,2.566,deep,l,'',true,23)
   else glazed(t,l,2.438,2.473,.984,4,deep)
  }
  v.box(0,3.112,.068,17.853,.197,.261,cast,M.CONCRETE)
 }
 q.box(393.144,2.959,100.419,2.571,.284,4.674,wall,M.STUCCO)
 for(let x of [392.013,394.222])q.box(x,1.436,101.771,.216,2.907,.236,cast,M.CONCRETE)
}

function parish(q,l){
 // Tall gable on the east side and the lower flat-roofed rooms
 // around it. The blue Food Closet door faces Hamilton.
 q.box(400.591,2.145,113.683,20.266,4.29,23.171,0xd6cbb3,M.STUCCO)
 q.box(400.567,4.303,113.722,20.548,.291,23.449,ash,M.CONCRETE)
 q.box(400.602,5.018,112.747,20.215,1.405,12.093,wall,M.STUCCO)
 for(let s of [-1,1]){
  let f=q.sub(400.602,112.747,s===1?0:pi)
  let P=(x,y,z)=>f.p(x,y,z)
  q.b.quad(P(-10.528,5.725,6.256),P(10.528,5.725,6.256),P(10.528,9.355,0),P(-10.528,9.355,0),0x746859,M.TIN)
  f.box(0,5.607,6.234,21.236,.204,.274,cast,M.CONCRETE)
  if(l)for(let k=-11;k<=11;k++)f.beam([k*.919,5.758,6.221],[k*.919,9.363,0],.044,.046,rawMetal,M.METAL)
 }
 for(let f of [q.sub(390.46,112.747,west),q.sub(410.742,112.747,east)]){
  let A=f.p(-6.211,5.656,0),B=f.p(6.211,5.656,0),C=f.p(0,9.35,0)
  q.b.tri(A,B,C,wall,M.STUCCO)
  f.box(0,2.89,-.106,12.159,5.734,.263,0xe2d4b9,M.STUCCO)
  for(let s of [-1,1]){
   f.beam([0,9.377,.132],[s*6.471,5.522,.132],.206,.257,cast,M.CONCRETE)
   for(let j=0;j<2;j++)glazed(f.sub((2.481+j*2.263)*s,.073),l,1.766,3.759,.654,3,deep)
  }
  door(f,0,.083,2.067,2.928,teak,l,'',true,23,true,.306)
  f.box(0,4.251,.011,11.88,.263,.37,ash,M.CONCRETE)
  for(let x of [-1,0,1]){
   let h=x?2.342:3.099
   f.front(x*1.041,4.651+h/2,.066,.843,h,0x829193,M.GLASS)
   if(l){
    f.box(x*1.041,5.606,.094,.911,.061,.091,deep,M.METAL)
    f.box(x*1.041,6.651,.094,.911,.052,.092,deep,M.METAL)
   }
  }
 }
 // The two return rooms and the connecting covered walk.
 for(let [x,z,w,d,H] of [[391.502,128.011,9.376,10.88,4.324],[406.612,123.109,8.023,10.398,3.947]]){
  q.box(x,H/2,z,w,H,d,wall,M.STUCCO)
  q.box(x,H-.067,z,w+.217,.257,d+.184,ash,M.CONCRETE)
  panels(q.sub(x,z,0,H+.061),l,w-.532,d-.656,6,6)
  for(let s of [-1,1]){
   let v=q.sub(x+s*w/2,z,east*s)
   for(let i of [-1,0,1])glazed(v.sub(i*3.02,.01),l,1.92,3.032,1.199,3,deep)
  }
 }
 q.box(389.337,3.148,112.76,3.83,.294,3.382,ash,M.CONCRETE)
 let f=q.sub(391.493,133.467)
 let blue=0x325f79
 f.box(-2.608,1.584,.018,2.193,3.221,.192,0xd2c5a8,M.STUCCO)
 f.box(-2.608,1.454,.157,1.287,2.605,.194,deep,M.METAL)
 f.box(-2.608,1.408,.253,1.116,2.455,.058,blue,M.PLANK)
 f.front(-2.608,1.844,.314,.611,.687,0xa4aa95,M.GLASS)
 f.box(-3.021,1.132,.362,.043,.279,.113,silver,M.CHROME)
 f.box(-2.615,2.892,.316,2.392,.111,.951,ash,M.CONCRETE)
 f.box(-.289,2.102,.078,2.016,.589,.157,blue,M.METAL)
 sign(f,-.281,2.177,.165,1.829,.211,'FOOD CLOSET',paper,'Sans',632,4)
 sign(f,-.28,1.966,.167,1.314,.118,'425 HAMILTON',paper,'Sans',578,5)
 if(l){
  notice(f.sub(-.202,.112,0,1.216),l,1.376,.957,0x515958,114)
  lantern(f,-3.636,2.578,.249,l)
 }
 glazed(f.sub(2.622,.058),l,2.886,3.012,1.069,4,deep)
 glazed(q.sub(399.407,125.417),l,4.279,3.043,1.368,5,deep)
 let e=q.sub(406.712,128.352)
 for(let s of [-1,1])glazed(e.sub(2.366*s,.052),l,2.147,2.872,.946)
 door(e,0,.05,1.309,2.672,deep,l,'',false,23,true,.21)
 panels(q.sub(401.024,103.783,0,4.519),l,13.901,2.663,9,2)
 let n=q.sub(400.51,102.021,pi)
 door(n,0,.073,1.968,2.989,teak,l,'',true,23,true,.621)
 for(let x of [-7,-3.437,3.423,6.948])glazed(n.sub(x,.066),l,2.689,3.154,.781,3,teak)
}
const rawMetal=0x958474

// Original walking motif on the court. Photos from before repainting show
// the same circular field with blue lines. The later worship view is rose.
// Draw one uninterrupted line from the apron to the centre. Each rounded
// switchback joins two rings across the same narrow neck.
function labyrinth(q,l){
 const R=5.277,delta=.611,gap=.734,n=l===2?111:61,steps=7,m=0x9e5260
 q.pole(0,0,.123,.052,R+.194,0xd2c2ad,M.CONCRETE,R+.188,n)
 if(!l)return
 let points=[]
 for(let k=0;k<steps;k++){
  let r=R-k*delta,s=k%2?-1:1,a=Math.asin(gap/r)
  if(k===0){
   let z=r*cos(a)
   points.push([.259,z+.613],[.342,z+.281],[.534,z+.054])
  }
  for(let j=0;j<=n;j++){
   let t=a+(TAU-2*a)*j/n
   points.push([s*r*sin(t),r*cos(t)])
  }
  if(k===steps-1)break
  let z=r*cos(a),Z=Math.sqrt((r-delta)**2-gap**2)
  for(let j=1;j<12;j++){
   let t=j*pi/12
   points.push([s*(-gap+(z-Z)/2*sin(t)),(z+Z)/2+(z-Z)/2*cos(t)])
  }
 }
 points.push([-.495,1.361],[-.251,1.223],[-.137,.974],[0,.781])
 const trace=(pts,b,width)=>{
  let left,right
  for(let k=0;k<pts.length;k++){
   let [x,z]=pts[k],[a,c]=pts[max(k-1,0)],[A,C]=pts[min(k+1,pts.length-1)]
   let L=max(.001,hypot(A-a,C-c)),dx=(C-c)*width/L,dz=-(A-a)*width/L
   let U=q.p(x+dx,b,z+dz),V=q.p(x-dx,b,z-dz)
   if(k)q.b.quad(left,right,V,U,m,M.MATTE,[0,1,0])
   left=U;right=V
  }
 }
 trace(points,.181,.048)
 let center=[]
 for(let j=0;j<=60;j++){
  let t=TAU*j/60,r=.672+.115*cos(6*t)
  center.push([r*sin(t),r*cos(t)])
 }
 trace(center,.187,.049)
 if(l===2)for(let a of [0,pi/2])for(let i=-2;i<=2;i++){
  let x=2.142*i+.077
  q.sub(0,0,a).flat(x,.178,0,.012,2*Math.sqrt((R+.17)**2-x*x),0x8d8171,M.CONCRETE)
 }
}

const seats=[[376.811,100.425,-2.356,2.22],[379.724,103.461,-2.359,2.22],[358.881,87.061,.019,2.021],[362.037,87.066,.014,2.017]]
const marker=[353.287,98.933,pi/2-.053]
function lettering(q,l){
 let f=q.sub(...marker)
 f.box(0,.491,0,3.547,.953,.328,cast,M.AGGREGATE)
 f.box(0,1.036,.031,3.652,.441,.437,wall,M.CONCRETE)
 if(l)for(let i=-21;i<=21;i++)f.box(i*.081,.482,.175,.037,.721,.073,ash,M.SPLITFACE)
 sign(f,0,1.096,.261,2.981,.179,"All Saints' Episcopal Church",0x59493c,'Fraunces',483,1)
 sign(f,0,.911,.266,1.506,.117,'555 Waverley Street',0x574735,'Fraunces',553,1)
}
function plant(q,l,x,z,w,d,a,h,flowers=0){
 let R=rng(round(x*175+z*47)),v=q.sub(x,z,a)
 v.flat(0,.167,0,w,d,0x75634a,M.SOIL)
 if(!l)return
 let n=max(2,round(w*.845)),k=max(1,round(d*.71))
 for(let i=0;i<n;i++)for(let j=0;j<k;j++){
  let X=w*((i+.46)/n-.5)+R.b(-.11,.13),Z=d*((j+.5)/k-.5)+R.b(-.072,.087)
  let height=h*R.b(.551,1.16),width=R.b(.29,.618)
  bush(v,X,.159,Z,width,height,R.pick([0x6c7c39,0x567038,0x465d33,0x82884d]),R,l,flowers&&R()<.556?flowers:0)
  if(l===2)for(let f=0;f<3;f++)tuft(v,X+R.b(-.622,.414),.163,Z+R.b(-.41,.514),R.b(.29,.551),R.b(.314,.747),R.pick([0x82944b,0xc4af67,0xb2a561]),R)
 }
}
function path(q,P,w,y){
 let A,B
 for(let i=0;i<P.length;i++){
  let [x,z]=P[i],[f,g]=P[max(0,i-1)],[u,v]=P[min(P.length-1,i+1)]
  let t=w/(2*hypot(g-v,u-f)),dx=(g-v)*t,dz=(u-f)*t
  let a=q.p(x+dx,y,z+dz),b=q.p(x-dx,y,z-dz)
  if(i)q.b.quad(A,B,b,a,0xbfac94,M.CONCRETE,[0,1,0])
  A=a;B=b
 }
}
function grounds(q,l){
 // Waverley garden, open crossing and the memorial walk.
 path(q,[[352.329,123.726],[353.754,122.299],[355.088,121.617],[356.129,121.652],[357.239,122.323],[357.52,123.349],[357.591,125.459],[358.369,126.917],[359.319,127.829],[360.47,128.257],[362.059,128.479],[363.549,128.209],[365.745,127.184]],1.219,.174)
 path(q,[[361.225,128.352],[362.034,129.776],[362.141,131.493],[361.836,133.713]],1.121,.172)
 path(q,[[387.917,110.471],[389.454,111.291],[390.081,113.473],[389.307,115.338],[387.282,117.249],[385.672,119.022],[384.781,121.298],[384.52,124.573],[385.586,128.395],[385.616,133.861]],1.887,.157)
 q.box(359.662,.093,89.121,16.553,.117,3.612,0xc8bdab,M.CONCRETE)
 q.sub(360.157,95.114,.785).box(0,.075,0,1.934,.143,17.117,0xbcae98,M.CONCRETE)
 q.sub(358.679,93.656,.882).box(0,.071,0,1.765,.144,15.292,0xb5a795,M.CONCRETE)
 q.box(375.746,.098,89.816,20.139,.126,6.946,0xb7ac9f,M.CONCRETE)
 q.box(371.054,.082,94.039,6.51,.147,6.146,0xc4b6a3,M.CONCRETE)
 q.box(382.144,.094,95.861,12.778,.139,12.62,0xbeb2a1,M.CONCRETE)
 q.box(390.186,.088,100.597,10.901,.13,4.431,0xc4b29c,M.CONCRETE)
 q.sub(383.186,104.27,-.794).box(0,.087,0,4.144,.133,10.713,0xc7b9a8,M.CONCRETE)
 plant(q,l,355.117,125.934,3.832,3.529,.136,.462,0xcd866b)
 q.box(388.146,.097,107.397,4.735,.124,11.166,0xb9ad9a,M.CONCRETE)
 if(l){
  for(let i=0;i<12;i++)q.flat(352.031+i*1.587,.153,89.126,.014,3.616,0x7b746b,M.CONCRETE)
  for(let z of [88.361,89.957])q.flat(359.611,.155,z,16.342,.018,0x897669,M.CONCRETE)
 }
 labyrinth(q.sub(382.263,95.711,-2.284),l)
 // Low seats under the open sky. The two against the office building
 // face the memorial footpath. The other two face the labyrinth.
 for(let [x,z,a,w] of seats)bench(q.sub(x,z,a,.156),w,l,0x904039,teak)
 lettering(q,l)
 // Planting islands beside the stained glass strips.
 plant(q,l,357.731,95.039,9.175,3.101,-.868,1.13,0xd29f80)
 plant(q,l,361.427,98.041,11.039,2.839,-.863,.81,0xeaca9e)
 plant(q,l,354.096,92.269,2.234,2.283,0,.664)
 plant(q,l,363.773,91.253,2.948,1.585,-.157,.556,0xeea745)
 plant(q,l,354.414,100.624,3.65,1.841,.144,.578,0xe7ddc7)
 plant(q,l,354.962,106.875,8.369,2.872,pi/2,1.242)
 plant(q,l,356.119,104.467,6.681,3.277,-.882,.681,0xd09772)
 plant(q,l,359.527,120.139,10.136,1.463,.764,.857,0xdda486)
 plant(q,l,364.109,124.881,6.844,1.474,.71,.537)
 plant(q,l,379.389,123.673,15.011,2.939,-.824,.619,0xf2bd65)
 plant(q,l,380.447,130.536,7.234,2.149,0,.681)
 plant(q,l,376.388,95.539,5.238,1.119,1.412,.512)
 plant(q,l,385.623,101.778,3.781,2.564,0,.71,0xf5d479)
 // Trees in the scanned garden have broad low crowns. The narrow timber
 // stake and grasses occupy the space below the campus name.
 if(l){
  let R=rng(557)
  for(let i=0;i<21;i++){
   let x=R.b(353.547,354.371),z=R.b(97.279,100.972)
   let u=q.sub(x,z,i*2.37)
   for(let k=0;k<5;k++)u.beam([0,.179,0],[R.b(-.222,.261),R.b(.736,1.383),R.b(-.412,.41)],.054,.038,R.pick([0x85933f,0x909550,0x7b8546]),M.SHRUB)
  }
 }
}
export function yard(q,l){
 grounds(q,l)
 processional(q,l)
 education(q,l)
 parish(q,l)
}
export function yardWalls(g){
 const q=new Frame(null,0,0)
 const B=(x,z,X,Z)=>g.rect(q,(x+X)*.5,(z+Z)*.5,X-x,Z-z)
 B(353.341,78.326,388.516,86.027)
 B(367.772,72.316,374.691,85.91)
 B(388.037,73.16,406.591,98.223)
 for(let x of [388.283,406.39])g.rect(q.sub(x,89.176,pi/4),0,0,3.377,3.381)
 B(390.183,102.014,410.979,125.338)
 B(386.814,122.572,396.746,133.832)
 B(402.561,117.843,410.979,128.563)
 for(let x of [392.013,394.222])g.disc(x,101.771,.143)
 for(let [x,z] of porchPosts)g.disc(x,z,.151)
 for(let [x,z,a,w] of seats)g.rect(q.sub(x,z,a),0,0,w,.522)
 g.rect(q.sub(...marker),0,0,3.622,.441)
}
export function parishWalks(add){
 add(352.692,88.968,383.231,88.97,.796,15.211,'square')
 add(392.035,134.919,410.288,134.819,.642,18.522,'square')
}

