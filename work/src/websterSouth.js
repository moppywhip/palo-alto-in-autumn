// The stepped porch behind the hedge, the sunroom under the fanlight,
// and the small shingled gable by the alley.
import {Frame,normal,sub} from './mesh.js'
import {M,pi,cos,sin,tint,rng} from './palette.js'
import {sash,pediment} from './carpentry.js'
import {hipped,course,downspout,transomDoor} from './woodwork.js'
import {white,half,pair,pale,iron,porch} from './websterPorches.js'
import {plant627,plant637,plant643} from './websterYards.js'

const cedar=0x9b5236, milk=0xebe8dc, wine=0x80402a, tile=0xa84632
const chalk=0xf0f1e9, mist=0x98a39d, blue=0x87979e, ash=0xaaa59c, slate=0x483f3b

function diamond(f,x,y,z,w,h,n,l,single=false){
 const q=f.sub(x,z,0,y)
 sash(q,0,0,0,w,h,1,milk,l,single?0:1,single?0x727b76:mist,!single)
 if(l!==2)return
 const W=w-.104,H=single?h-.098:h*.5-.069,r=W/n
 const k=single?1:1.76
 for(let s of pair)for(let i=-2;i<n+3;i++){
  const start=(i-.5)*r
  const x0=Math.max(0,start),x1=Math.min(W,start+H/k)
  if(x1<=x0)continue
  const p=u=>[u-W*.5,s*((u-start)*k-H*.5)+(single?0:h*.25),.105]
  q.beam(p(x0),p(x1),.026,.028,white,M.PLANK)
 }
}
function cedarWall(q,x,z,w,lo,top,l){
 if(l!==2)return
 const H=top-lo,n=Math.ceil(H/.173)
 const r=rng(Math.round(w*1117))
 for(let j=0;j<n;j++){
  const y=lo+(j+.5)*H/n,dy=H/n
  q.box(x,y-dy*.414,z+.017,w,.018,.026,tint(cedar,r.b(.775,.945)),M.PLANK,33)
  for(let v=-w*.5+r.b(.05,.31);v<w*.5;v+=r.b(.169,.36)){
   if(r()>.67)q.front(x+v,y,z+.016,.013,dy-.019,tint(wine,r.b(.838,1.11)),M.SHAKE)
  }
 }
}
function shingles(f,l){
 f.box(-.297,1.895,-7.729,11.114,3.032,10.194,cedar,M.SHAKE)
 f.box(-.278,.274,-7.732,11.15,.399,10.213,0x9b7b63,M.STONE)
 f.box(-1.728,1.932,-1.327,3.614,3.124,2.654,cedar,M.SHAKE,13)
 f.box(-1.738,.284,-1.335,3.635,.393,2.689,0xa48569,M.STONE,13)
 const rear=f.sub(-2.365,-13.709)
 rear.box(0,1.773,0,6.73,2.803,2.696,cedar,M.SHAKE,14)
 rear.box(0,.279,0,6.731,.391,2.693,0x9d7d65,M.STONE,14)
 const bay=f.sub(-5.799,-7.692,half)
 for(let x of [-4.791,-2.392,2.447,4.842])sash(bay,x,2.213,.081,1.145,1.486,1,pale,l)
 const side=f.sub(5.26,-7.386,-half)
 for(let i=-1;i<=1;i++)sash(side,i*2.786,2.176,.013,1.579,1.501,2,white,l,1)
 sash(f.sub(-4.717,-2.633),0,2.298,.015,1.171,1.488,1,pale,l,1)
 sash(f.sub(-1.739,-1.398,half),0,2.452,1.804,.79,1.232,1,white,l,1)
 cedarWall(f,-1.729,0,3.559,.519,3.304,l)
 cedarWall(side,0,0,9.347,.493,3.364,l)
 diamond(f,-1.52,2.19,.024,1.566,1.728,4,l)
 // A low shingled parapet turns along the narrow porch.
 const post=f.sub(3.967,-.137)
 post.box(0,1.978,0,.222,3.119,.251,white,M.PLANK)
 post.box(0,1.029,-1.288,.241,1.227,2.815,cedar,M.SHAKE)
 f.box(3.098,.933,-.124,2.058,1.45,.244,cedar,M.SHAKE)
 f.box(3.109,1.676,-.118,2.176,.096,.358,0xe2d2ae,M.PLANK)
 f.box(3.958,1.673,-1.408,.329,.094,2.886,0xe3d6ba,M.PLANK)
 for(let x of [.206,3.954]){
  f.box(x,2.027,-.192,.17,2.918,.227,white,M.PLANK)
  f.box(x,3.248,-.193,.256,.093,.328,pale,M.PLANK)
 }
 f.box(1.976,3.366,-.178,4.252,.167,.262,wine,M.PLANK)
 porch(f.b,l,'shingle',0x83817c,white,iron,0x583524,'627')
 diamond(f,3.191,2.227,-2.602,1.206,1.791,3,l)
 if(l){
  const x=2.532
  f.box(x,1.382,.094,.557,.288,.244,creamMetal,M.METAL)
  f.box(x,1.532,.11,.586,.062,.301,pale,M.PLANK)
  f.front(x,1.443,.223,.36,.033,iron,M.METAL)
  f.front(x,1.349,.228,.135,.053,white,M.PLANK)
  f.box(-1.956,.508,.028,1.101,.335,.11,0xba9574,M.STONE)
  f.front(-1.956,.511,.089,.868,.227,iron)
  for(let j=-3;j<=3;j++)f.box(-1.956+j*.112,.515,.103,.022,.23,.044,0x946a55,M.METAL)
  for(let x of [-3.484,4.022])downspout(f,x,.009,3.354,0xa57562,l,.331)
 }
}
const creamMetal=0xdbd3bd
// The break north of the ridge runs almost level. A second rectangular
// hip here projected above the surveyed west slope, visible from the walk.
// Coordinates are world X, height above local grade and world Z.
function roof627(b,l,roof){
 const A=[700.132,3.437,199.829],B=[700.132,3.437,209.293]
 const C=[713.581,3.437,209.293],D=[713.581,3.437,205.011]
 const E=[715.827,3.227,205.011],F=[715.827,3.321,197.493]
 const G=[702.781,3.321,197.493],H=[702.781,3.437,199.829]
 const P=[704.747,5.922,204.397],Q=[709.061,5.922,204.397]
 const R=[705.132,4.567,199.572],S=[711.548,4.537,199.572]
 const T=[705.132,4.798,202.471],U=[711.046,4.767,202.471]
 const V=[713.581,3.437,201.658],Y=[715.827,3.227,201.658]
 const W=[713.719,4.402,199.572],J=[703.557,4.493,202.014]
 const face=(a,...rest)=>{
  for(let i=1;i<rest.length;i++){
   const u=rest[i-1],v=rest[i],n=normal(sub(u,a),sub(v,a))
   if(n[1]<0)for(let j=0;j<3;j++)n[j]*=-1
   let side=Math.abs(n[0])>Math.abs(n[2])
   const uv=[a,u,v].flatMap(([x,y,z])=>[(side?z-204:x-707)/2.66,(y-3.421)/1.248])
   b.tri(a,u,v,roof,M.ROOF,n,uv)
  }
 }
 face(A,B,P,J,H)
 face(B,C,Q,P)
 face(Q,C,D,V,U)
 face(T,U,Q,P,J)
 face(J,T,R,H)
 face(H,G,R)
 face(G,F,W,S,R)
 face(F,Y,W)
 face(S,W,Y,V)
 face(S,V,U)
 face(V,D,E,Y)
 // Pale strip on the shallow pitch. Every seam follows that surface.
 const point=(u,v,k=0)=>{
  const X=705.132+(6.416-.502*v)*u
  const H=4.567+.231*v-.03*u
  return [X,H+k,199.572+2.899*v]
 }
 b.quad(R,T,U,S,0x918577,M.METAL)
 if(l){
  const n=[.0046,.997,-.079]
  for(let j=0;j<6;j++){
   let u=j/6+.007,v=(j+1)/6-.007
   b.quad(point(u,.025,.032),point(u,.975,.032),point(v,.975,.032),point(v,.025,.032),
    0xbdbcb2,M.METAL,n)
  }
 }
 const f=new Frame(b)
 for(const [a,v]of [[A,B],[B,C],[C,D],[D,E],[E,Y],[Y,F],[F,G],[G,H],[H,A]]){
  f.beam(a.map((x,i)=>i===1?x-.053:x),v.map((x,i)=>i===1?x-.053:x),.115,.168,slate,M.PLANK)
  if(l)f.beam(a,v,.136,.049,0x826854,M.METAL)
 }
 f.box(706.879,3.417,204.603,13.331,.121,9.332,slate,M.PLANK,47)
 f.box(709.243,3.316,199.684,12.789,.106,4.208,wine,M.PLANK,47)
 f.box(714.614,3.228,199.657,2.267,.167,3.995,wine,M.PLANK,47)
 f.box(714.672,3.172,203.276,2.233,.11,3.322,slate,M.PLANK,47)
 if(l)for(const [a,v]of [[A,J],[J,P],[B,P],[P,Q],[Q,C],[Q,U],[U,S],[W,F],[G,R],[R,S],[S,W]]){
  const p=x=>[x[0],x[1]+.024,x[2]]
  b.tube(p(a),p(v),.056,.053,tint(roof,1.077),M.ROOF,6,false)
 }
}
export function bungalow627(b,l){
 const f=new Frame(b,700.462,203.734,half)
 shingles(f,l)
 const roof=0xa28e78
 roof627(b,l,roof)
 const vent=f.sub(.471,-1.163)
 vent.box(0,4.428,-1.042,2.485,.924,2.234,0x80543b,M.SHAKE)
 for(let s of pair)diamond(vent,s*.59,4.513,.091,.998,.642,2,l,true)
 hipped(vent.sub(0,-1.024),3.406,3.381,5.012,5.716,roof,slate,l,.23)
 if(l){
  f.box(-4.447,4.904,-8.779,.361,1.411,.362,0x995d4c,M.BRICK)
  f.pole(-4.441,-8.765,5.607,.128,.161,slate,M.METAL)
  sash(f.sub(-3.128,-15.057,pi),0,2.211,.054,1.89,1.453,2,pale,l)
 }
 plant627(f,l)
}

function fanlight(f,l){
 const w=.596,h=.541
 const p=(r,a,z)=>f.p(r*w*cos(a),h*r*sin(a),z)
 const n=[-f.v,0,f.u]
 for(let j=0;j<18;j++){
  const a=pi*j/18,t=a+pi/18
  f.b.tri(p(0,0,.009),p(1,a,.009),p(1,t,.009),0x647375,M.GLASS,n)
  f.b.quad(p(1,a,.054),p(1.123,a,.054),p(1.123,t,.054),p(1,t,.054),white,M.PLANK,n)
  if(l){
   f.b.quad(p(1,a,.062),p(.953,a,.062),p(.953,t,.062),p(1,t,.062),pale,M.PLANK,n)
   f.b.quad(p(1.14,a,.038),p(1.215,a,.038),p(1.215,t,.038),p(1.14,t,.038),milk,M.PLANK,n)
  }
 }
 for(let a of [1.032,2.113])f.beam([0,.004,.072],[w*cos(a),h*sin(a),.072],.039,.049,white,M.PLANK)
 f.box(0,-.032,.044,1.514,.092,.126,white,M.PLANK)
}
function porchWindows(f,l){
 const q=f.sub(.002,.006)
 for(let s of pair){
  sash(q,s*1.009,2.388,.012,.679,2.157,1,chalk,l,-2,blue,false)
  q.box(s*.645,2.278,.129,.125,2.525,.18,chalk,M.PLANK)
 }
 sash(q,3.158,2.455,.036,3.09,2.028,4,chalk,l,-2,mist)
 q.box(3.404,1.263,.089,3.71,.114,.204,white,M.PLANK)
 q.box(.011,3.471,.095,2.985,.137,.199,white,M.PLANK)
 q.box(0,3.196,.201,.917,.158,.052,chalk,M.PLANK)
 q.front(0,2.235,.208,.784,1.734,0x5b6a6b,M.GLASS)
 for(let s of pair)q.box(.404*s,2.242,.229,.038,1.781,.043,iron,M.METAL)
 if(l){
  q.box(0,3.157,.222,.847,.042,.055,slate,M.METAL)
  q.box(0,1.331,.222,.844,.044,.055,slate,M.METAL)
  q.box(.347,2.201,.256,.051,.225,.075,pale,M.METAL)
  for(let x of [-1.58,4.83]){
   q.box(x,2.437,.105,.198,2.771,.247,chalk,M.PLANK)
   q.box(x,3.671,.129,.279,.178,.315,white,M.PLANK)
   q.box(x,3.771,.129,.328,.089,.399,white,M.PLANK)
   q.box(x,1.359,.126,.259,.127,.283,pale,M.PLANK)
  }
  q.box(-1.31,1.849,.211,.34,.326,.209,slate,M.METAL)
  q.box(-1.31,2.031,.221,.369,.061,.237,iron,M.METAL)
  q.front(-1.31,1.906,.321,.283,.074,creamMetal,M.PLANK)
  q.box(1.518,1.438,.186,.347,.627,.26,wine,M.PLANK)
 }
}
export function fan637(b,l){
 const f=new Frame(b,698.165,219.651,half)
 const cloud=0xe7e8e3,shadow=0xb1b4ae
 f.box(-.251,2.536,-8.246,11.249,3.058,16.492,cloud,M.CLAP)
 f.box(-.249,.557,-8.248,11.317,1.034,16.523,shadow,M.CLAP)
 f.box(2.079,2.498,-17.054,4.829,3.045,2.407,cloud,M.CLAP,14)
 f.box(2.079,.559,-17.066,4.86,1.032,2.427,shadow,M.CLAP,14)
 hipped(f.sub(-.129,-8.063),11.863,17.174,4.05,7.328,tile,white,l,.268)
 hipped(f.sub(2.084,-16.666),5.435,4.059,3.971,4.955,tile,white,l,.236)
 // Front room has its own roof, projecting well past the drip edge.
 pediment(f,1.449,4.081,1.157,7.23,2.203,5.441,white,cloud,tile,l)
 if(l){
  const left=f.sub(-2.137,1.098,half),right=f.sub(5.035,1.098,-half)
  for(let side of [left,right])side.box(0,3.963,0,.162,.215,1.918,white,M.PLANK)
  f.box(1.443,3.96,.638,7.094,.119,1.316,0xd9d8cc,M.PLANK)
  f.box(1.446,3.817,.138,7.22,.191,.263,white,M.PLANK)
  f.box(-3.974,3.832,.066,3.693,.184,.216,white,M.PLANK)
  fanlight(f.sub(1.474,1.163,0,4.425),l)
 }
 porch(b,l,'white',ash,white,iron,0xb1ae9d)
 porchWindows(f,l)
 sash(f,-4.118,2.41,.014,2.142,1.802,2,chalk,l,1,mist)
 const rail=f.sub(-2.664,.08)
 rail.box(0,2.364,.028,.262,2.386,.091,pale,M.PLANK)
 rail.box(-.781,2.272,.048,1.126,1.673,.05,0xced4c8,M.FABRIC)
 for(let s of pair){
  const side=f.sub(s<0?-5.876:5.374,-8.283,-half*s)
  for(let [u,w,n]of [[-6.17,2.237,2],[-2.31,1.984,2],[1.171,.783,1],[4.269,1.399,2],[6.653,1.371,2]]){
   sash(side,u,2.462,.025,w,n===1?.741:1.577,n,white,l,n===1?0:2)
  }
  downspout(f,s<0?-5.789:5.202,.051,3.927,milk,l,.493)
  if(l){
   side.box(0,1.067,.072,16.487,.132,.174,white,M.PLANK)
   f.box(s<0?-3.891:3.317,1.093,.064,s<0?4.179:4.158,.142,.158,pale,M.PLANK)
   course(side,.009,.001,16.229,1.18,3.756,cloud,l,.141)
   const rear=f.sub(s<0?-2.664:2.021,s<0?-16.492:-18.257,pi)
   if(s<0)sash(rear,0,2.379,.032,2.436,1.718,3,pale,l)
   else{
    transomDoor(rear,.011,.175,0x765443,pale,l)
    for(let t of pair)sash(rear,1.579*t,2.381,.024,1.168,1.374,2,pale,l)
   }
  }
 }
 plant637(f,l)
}

export function cottage643(b,l){
 const f=new Frame(b,699.03,234.18,half),cream=0xece3c2
 f.box(.426,2.511,-6.441,10.126,2.933,12.882,cream,M.SHAKE)
 f.box(.425,.601,-6.441,10.159,1.015,12.89,0xc2b393,M.STUCCO)
 hipped(f.sub(.342,-6.109),10.852,14.329,3.864,6.782,0x766f61,milk,l,.303)
 pediment(f,1.844,3.847,1.525,7.661,2.113,5.106,milk,cream,0x756859,l,M.SHAKE)
 f.box(1.862,3.705,.772,7.547,.159,1.571,milk,M.PLANK)
 f.box(1.804,4.519,1.55,1.351,.524,.108,pale,M.PLANK)
 f.front(1.804,4.521,1.619,1.212,.364,slate)
 if(l){
  for(let j=0;j<5;j++)f.box(1.807,4.397+j*.063,1.64,1.172,.034,.078,cream,M.PLANK)
  for(let k of pair)f.box(1.809+.217*k,4.518,1.651,.045,.426,.083,white,M.PLANK)
  for(let j=0;j<=11;j++)f.beam([-1.668+.647*j,3.769,1.56],[-1.668+.647*j,3.492,.088],.108,.106,pale,M.PLANK)
 }
 porch(b,l,'cottage',0xbcbaaf,milk,iron,0xece8d9,'643')
 for(let s of pair){
  f.box(s*1.377,2.464,.977,.234,2.466,.258,white,M.PLANK)
  f.box(s*1.377,.787,.938,.482,1.332,.437,cream,M.STUCCO)
  f.box(s*1.377,1.457,.93,.553,.108,.559,pale,M.PLANK)
  f.box(s*1.377,3.614,.946,.403,.128,.46,white,M.PLANK)
  let u=s>0?3.384:-2.977
  sash(f,u,2.414,.021,2.354,1.738,1,milk,l,0,blue)
  const side=f.sub(s*5.063+.426,-6.455,-s*half)
  for(let v of [-4.377,-1.548,1.473,4.369])sash(side,v,2.421,.014,1.671,1.495,2,pale,l,1)
  if(l){
   for(let j=0;j<11;j++){
    const k=(j-5),x=k*.194,d=.049+.026*cos(j*2.145)
    f.front(u+x,2.521,d,.205,1.374,tint(0xb9b49f,.763+.17*cos(j*3.221)),M.FABRIC)
   }
   downspout(f,u*1.53,.011,3.758,milk,l,.507)
   sash(f.sub(u,-12.882,pi),0,2.472,.021,1.676,1.515,2,milk,l)
  }
 }
 plant643(f,l)
}
