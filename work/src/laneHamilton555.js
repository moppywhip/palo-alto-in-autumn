import {Frame} from './mesh.js'
import {pi,max,round,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {paper,pane} from './millwork.js'
import {entry} from './display.js'
import {pots,bush,tuft} from './garden.js'
import {panel,walls} from './laneDetails.js'

import {display} from './laneGlass.js'

// 555 Hamilton. Three unequal volumes are visible from the avenue.
// A deep arched recess in ochre stucco spans two floors of square lights.
// The narrower white step is set over the entry return, beside the vault.
const X=612.391,Z=131.442,W=14.634,D=29.956,west=pi/2,east=-pi/2,north=pi,
 sand=0xd5bc9f,silt=0xb39978,tan=0xdec5a5,white=0xf2ebe1,fog=0xddd3c5,
 oakC=0xad8771,wood=0xbc977f,mahogany=0x7e5646,trim=0x4e3f38,
 brushed=0x82817b,metal=0x535657,glassC=0x7b908e,roof=0x806b5c,light=0xffedc9,
 concrete=0xaea194,tile=0xc8bbac,black=0x332e2c
function frontParapet(f,l){
 const L=2.386,R=7.626,C=(L+R)/2,
 b=3.379,y=8.88,t=10.212,spring=8.551,r=1.633,d=.923,N=l?32:16
 // The rectangular lower windows and the arched top lights share a grid.
 let h=f.sub(C,-d)
 let stop=x=>spring+r*Math.sqrt(max(0,1-(x/(R-L))**2*3.501))
 let cols=5
 let sy=6.428
 h.box(0,6.884,-.185,R-L+.198,6.997,.253,trim,M.STONE)
 for(let a of [b+.056,sy+.084])pane(h,0,R-L-.211,a,a+1.841,5,tan,23,l,.017,a+.924,.082,glassC)
 h.box(0,5.916,.036,R-L+.091,1.149,.097,tan,M.STUCCO)
 for(let j=0;j<cols;j++){
  let w=(R-L)/cols,x=(j-(cols-1)/2)*w,a=stop(x),base=8.327
  h.front(x,(base+a)/2,.037,w-.07,a-base,0x768587,M.WINDOW,[0,0,1,1])
  let x0=x-w/2,y=stop(x0)
  h.box(x0,(8.305+y)/2,.078,.076,y-8.307,.127,trim,M.METAL)
 }
 h.box(0,8.353,.114,R-L,.107,.139,tan,M.STUCCO)
 // Continuous ceiling through the extrados.
 for(let j=0;j<N;j++){
  let p=j/N,q=(j+1)/N,x=L+(R-L)*p,u=L+(R-L)*q
  let a=stop(x-C),z=stop(u-C)
  let A=f.p(x,a,0),B=f.p(u,z,0)
  f.b.quad(A,B,f.p(u,t,-.001),f.p(x,t,-.001),tan,M.STUCCO)
  f.b.quad(A,f.p(x,a,-d),f.p(u,z,-d),B,silt,M.STUCCO)
  f.b.quad(f.p(x,a-.068,-d+.161),f.p(u,z-.068,-d+.161),f.p(u,z,-d+.161),f.p(x,a,-d+.161),trim,M.METAL)
 }
 for(let s of [-1,1]){
  let x=s===-1?L:R
  let v=f.sub(x,-d/2,-s*pi/2)
  v.front(0,(3.414+stop(x-C))/2,0,d,stop(x-C)-3.402,silt,M.STUCCO)
 }
 panel(f,0,L,b,y,tan,M.STUCCO)
 panel(f,R,9.66,b,y,tan,M.STUCCO)
 panel(f,L-.126,L,y,t,tan,M.STUCCO)
 panel(f,R,R+.131,y,t,tan,M.STUCCO)
 f.b.quad(f.p(0,y-.018,0),f.p(L-.126,y-.018,0),f.p(L-.126,t,0),f.p(0,9.156,0),tan,M.STUCCO)
 f.b.quad(f.p(R+.13,y-.018,0),f.p(9.66,y-.018,0),f.p(9.66,9.602,0),f.p(R+.13,t,0),tan,M.STUCCO)
 f.b.quad(f.p(L-.126,t-.014,0),f.p(R+.131,t-.014,0),f.p(5.832,11.695,0),f.p(5.732,11.695,0),tan,M.STUCCO)
 f.box(4.952,11.124,-.055,2.511,2.212,.177,tan,M.STUCCO)
 for(let [x,u]of [[0,L],[R,9.66]])for(let y of [6.362,8.94])f.box((x+u)/2,y,.014,u-x,.023,.041,silt,M.STONE)
 f.box(4.847,3.063,-.035,9.705,.646,.187,tan,M.STUCCO)
 f.box(4.926,12.224,-.051,2.588,.089,.246,silt,M.STONE)
 for(let [p,q]of [[[0,9.141,-.016],[2.281,10.196,-.016]],[[2.273,10.209,-.016],[4.025,10.917,-.016]],[[6.212,11.423,-.016],[9.561,9.619,-.016]]])
  f.beam(p,q,.066,.129,silt,M.METAL)
}
function whiteStair(f,l){
 let v=f.sub(11.265,-.232)
 v.box(0,6.869,-1.423,3.228,5.788,2.833,white,M.STUCCO)
 v.box(0,10.062,-.54,1.441,1.294,1.091,white,M.STUCCO)
 for(let s of [-1,1])v.b.tri(v.p(s*1.616,9.742,0),v.p(0,9.734,0),v.p(s*.622,10.278,0),white,M.STUCCO)
 for(let b of [4.484,7.756]){
  let a=v.sub(0,.016),y=b
  pane(a,0,.718,b,b+1.473,1,black,23,l,.048,b+.895,.062,0x879799)
  for(let x of [-.976,.971])pane(a,x,.693,b+.375,b+1.064,1,black,23,l,.035,0,.041,0x789493)
  a.box(0,b- .023,.101,.845,.068,.166,white,M.STONE)
 }
 v.box(0,7.199,.034,.812,.819,.059,white,M.STONE)
 v.box(0,7.214,.112,.747,.674,.096,black,M.GLASS)
 v.box(0,6.759,.021,3.224,.031,.047,concrete,M.STONE)
}
function lobby(f,l){
 let q=f.sub(11.201,0)
 // Horizontal courses across the cedar entry hood.
 q.box(.92,3.314,-.441,4.974,1.771,.932,wood,M.CLAP)
 q.box(2.24,1.331,-.469,2.148,2.639,.97,wood,M.CLAP)
 if(l){
  for(let j=0;j<=17;j++){
   let w=j<11?2.077:4.932
   q.box(j<11?2.25:.897,.223+j*.221,.036,w,.016,.031,mahogany,M.PLANK)
  }
 }
 q.box(.341,3.226,.103,3.013,.07,.158,trim,M.METAL)
 sign(q,-.512,3.539,.089,1.356,.582,'555',0xfafafa,'Sans',708,6)
 q.box(0,2.478,-1.137,2.903,.161,2.309,fog,M.STUCCO)
 q.box(-.112,.081,.033,2.947,.144,5.028,tile,M.LIMESTONE)
 let a=q.sub(0,-2.194)
 let v=display(a,l,0,2.762,2.379,-.483,1.227,'',{depth:.128,beam:.055,trim:trim,sill:.226,step:.166,cross:2.173,d:5.291,frame:oakC,coating:.519,wall:0xf0e6db})
 v.box(-.137,1.217,-5.094,1.863,2.141,.146,0xaa7856,M.PLANK)
 v.box(-.121,1.324,-4.949,1.357,.623,.065,0x706046,M.STONE)
 if(l){
  sign(v,-.136,1.342,-4.883,.948,.271,'555',paper,'Sans',645,6)
  pots(v,.789,-3.36,rng(555),l,.962)
  q.pole(-.297,-1.223,2.363,.053,.113,light,M.GLOW,.112,9)
 }
 q.box(1.13,1.235,-1.432,.437,2.462,1.538,tan,M.STUCCO)
 q.box(.874,1.325,-1.098,.123,.467,.274,metal,M.METAL)
 q.box(1.136,1.349,-.613,.501,.358,.107,trim,M.METAL)
 for(let i=0;i<3;i++)q.box(1.136,1.269+i*.114,-.538,.396,.041,.043,brushed,M.METAL)
}
function apron(f,l){
 // The two spans read as one passage. A narrow pier and an inset corner
 // window separate the garage entrance from the office approach.
 let q=f.sub(3.872,0)
 q.box(0,.062,-1.917,5.062,.184,9.191,concrete,M.CONCRETE)
 q.box(0,.073,-8.344,5.071,.163,4.727,0xa39282,M.CONCRETE)
 q.box(0,2.671,-4.503,4.997,.147,9.092,white,M.STUCCO)
 q.box(-3.06,1.4,-3.361,1.307,2.766,6.689,tan,M.STUCCO)
 q.box(2.66,1.42,-4.61,.471,2.848,9.191,tan,M.STUCCO)
 let t=q.sub(-2.374,-4.75,east)
 t.box(0,1.353,-.056,9.506,2.672,.117,tan,M.STUCCO)
 for(let x of [-2.262,.144,2.091])pane(t,x,1.743,1.143,2.216,2,trim,23,l,.069,0,.05,glassC)
 let a=t.sub(3.628,.027)
 a.box(0,1.21,.107,1.101,2.208,.161,0xe7dbcb,M.METAL)
 a.box(.116,1.05,.244,.089,.238,.133,brushed,M.CHROME)
 a.box(0,1.628,.216,.242,.291,.089,0xac342d,M.METAL)
 let g=q.sub(0,-8.921)
 g.box(0,1.379,-.104,4.972,2.762,.131,0x2d2b29,M.METAL)
 for(let j=-2;j<=2;j++)g.box(j*.925,1.369,.057,.093,2.578,.163,metal,M.METAL)
 if(l){
  for(let i=0;i<14;i++)g.box(0,.262+i*.167,.046,4.819,.038,.079,brushed,M.METAL)
  for(let x of [-1.437,1.331])for(let z of [-1.889,-4.716,-7.772])q.pole(x,z,2.539,.071,.084,light,M.GLOW,.079,9)
  q.box(-1.949,2.453,-1.213,.448,.222,.091,0xb13931,M.METAL)
  sign(q,-1.954,2.463,-1.161,.311,.091,'EXIT',paper,'Sans',652,2)
 }
 let w=f.sub(8.182,-1.73)
 w.box(0,.457,-.117,2.928,.743,.376,sand,M.STUCCO)
 w.box(0,1.709,-2.381,2.825,1.921,4.796,trim,M.METAL)
 pane(w,0,2.863,.742,2.599,2,trim,23,l,.068,0,.072,glassC)
 pane(w.sub(1.466,-1.387,east),0,2.836,.663,2.474,2,trim,23,l,.016,0,.069,glassC)
 f.box(9.406,1.419,-.546,.409,2.882,1.055,tan,M.STUCCO)
 f.box(8.062,2.77,-1.157,2.931,.334,2.367,sand,M.STUCCO)
 f.box(7.997,.551,-.364,2.617,.732,.768,tan,M.STUCCO)
}

function vault(f,l){
 let z=-D+.063
 // The west ridge is highest. A gabled break over the stair and the
 // mechanical screen run parallel to the main roof along the east.
 for(let [x,y,u,v]of [[0,8.881,5.797,11.579],[5.797,11.579,10.18,9.327],[10.18,9.327,12.066,10.153],[12.066,10.153,W,8.521]]){
  let A=f.p(x,y,-.166),B=f.p(u,v,-.166),C=f.p(u,v,z),H=f.p(x,y,z)
  f.b.quad(A,B,C,H,roof,M.ROOF)
  f.b.quad(f.p(u,8.038,z),f.p(x,8.038,z),H,C,sand,M.STUCCO)
  f.beam([x,y-.061,-.122],[u,v-.061,-.122],.162,.11,silt,M.STONE)
 }
 f.box(13.791,6.263,-.471,1.719,4.302,.311,sand,M.STUCCO)
 f.box(13.841,8.473,-.521,1.722,.184,.444,tan,M.STONE)
 f.box(13.681,8.688,-1.674,1.911,.775,2.276,sand,M.STUCCO)
 f.box(6.368,7.11,-15.508,12.729,2.649,D-1.18,sand,M.STUCCO)
 f.box(11.917,10.428,-15.957,5.156,2.137,18.022,0xbda999,M.STUCCO)
 f.box(11.907,11.558,-15.98,5.238,.151,18.106,0xbfb8ad,M.ROOF)
 f.box(11.211,11.672,-15.891,2.358,.178,15.272,brushed,M.METAL)
 if(l){
  for(let i=0;i<8;i++)f.pole(11.374,-9.437-i*1.801,11.772,.301,.577,metal,M.METAL,.587,10)
  for(let z of [-4.121,-13.959,-23.811]){
   let a=f.sub(.817,z,west)
   a.box(0,9.344,-.397,2.092,.807,1.427,sand,M.STUCCO)
   a.box(0,9.798,-.353,2.126,.135,1.491,metal,M.METAL)
   a.box(0,9.881,-.357,1.937,.075,1.363,0x8d9997,M.GLASS)
  }
 }
}
function rear(f,l){
 let v=f.sub(W/2,-D,north)
 v.box(0,4.169,-.217,W,8.39,.466,sand,M.STUCCO)
 for(let x of [-5.946,-2.189,.317,2.875,5.471]){
  for(let y of [3.806,6.718])pane(v,x,1.753,y,y+1.629,2,trim,23,l,.059,0,.056,0x878983)
 }
 for(let x of [-4.071,4.627])v.box(x,1.217,.074,1.657,2.343,.126,trim,M.METAL)
 if(l)for(let s of [-1,1])for(let i=0;i<12;i++)v.box(s*2.37,1.124+i*.081,.07,1.096,.043,.089,metal,M.METAL)
 for(let [x,dir]of [[.009,west],[W,east]]){
  // Continuous tall walls except for the inset near the entrance.
  let h=f.sub(x,-D*.5,dir)
  h.box(0,4.407,-.176,D,8.804,.282,sand,M.STUCCO)
  h.box(0,8.742,.02,D,.198,.257,silt,M.STONE)
  for(let i=0;i<8;i++){
   let u=(i-3.5)*3.46
   for(let b of [3.768,6.612])pane(h,u,2.321,b,b+1.625,2,trim,23,l,.078,0,.056,glassC)
   if(l){
    h.box(u,3.684,.065,2.465,.083,.143,tan,M.STONE)
    h.box(u,6.517,.065,2.481,.081,.159,tan,M.STONE)
   }
  }
  if(l)for(let z of [-12.746,12.888])h.pole(z,.134,.218,8.543,.061,brushed,M.METAL)
 }
}
const beds=[[.504,.282,1.162,1.736],[8.187,.759,3.017,1.503],[13.821,.963,1.692,1.471]]
function entryGarden(f,l){
 let R=rng(555)
 for(let [x,z,w,d]of beds){
  let a=f.sub(x,z)
  a.box(0,.327,0,w,.428,d,0x504942,M.METAL)
  a.flat(0,.556,0,w-.081,d-.101,0x8c6852,M.SOIL)
  let n=round(w/.361)
  for(let j=0;j<n;j++){
   let u=w*((j+.5)/n-.5)
   bush(a,u,.549,R.b(-d*.25,d*.24),R.b(.205,.404),R.b(.318,.724),R.pick([0x476032,0x728539,0x6d773d]),R,l,j%3===2?0xd78a69:0)
   if(l)tuft(a,u,.552,d*.318,.315,.481,0x9c9163,R)
  }
 }
}
function hamilton555Building(b,r,l){
 let f=new Frame(b,X,Z)
 for(let v of [frontParapet,whiteStair,lobby,apron,vault,rear,entryGarden])v(f,l)
}
export const hamilton555={57593:hamilton555Building}
export function hamilton555Walls(g,r){
 if(r[0]!==57593)return false
 let q=new Frame(null,X,Z)
 let p=[0,-D,W,-D,W,0,12.384,0,12.384,-.692,12.063,-.692,12.063,-2.19,9.662,-2.19,9.662,0,6.302,0,6.302,-8.924,1.459,-8.924,1.459,0,0,0]
 g.poly(p.map((v,i)=>v+(i%2?Z:X)),.168)
 for(let [x,z,w,d]of beds)g.rect(q,x,z,w,d,.091)
 return true
}
