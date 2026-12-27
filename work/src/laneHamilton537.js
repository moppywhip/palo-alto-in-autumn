import {Frame} from './mesh.js'
import {pi,cos,sin,max,round,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {paper,silver,pane} from './millwork.js'
import {glass,glazing,room,tracklights,counter,tablet} from './display.js'
import {chair} from './props.js'
import {pots,bush,tuft} from './garden.js'
import {walls} from './laneDetails.js'

import {display} from './laneGlass.js'

// Wheatley Properties, 537 Hamilton. A red stair block, sailcloth and
// glazed roof terrace above a curtain wall supported on steel point clamps.
// The deep driveway returns all the way to the corner window behind it.
const X=596.732,Z=128.69,W=26.032,D=27.162,
 west=pi/2,east=-pi/2,north=pi,
 ivory=0xe2d3bf,cream=0xefe2d1,sand=0xc9b59e,beige=0xd9ceb9,
 brown=0x785440,oakC=0xb18b61,black=0x222a2e,tin=0x90958c,
 slate=0x445257,green=0x395957,pale=0xd6d5cf,metal=0x57606a,
 blue=0x466e87,teal=0x4e8999,red=0xbe2142,light=0xffe6be
function nMark(q,w,l){
 // Two parallel widths follow the folds of the white office monogram.
 let z=.038
 let p=(x,y,d=z)=>[(x-.5)*w,(y-.5)*w,d]
 for(let [a,b,c,d]of [[0,0,0,1],[1,0,1,1],[0,1,1,0],[.02,.722,.716,.006],[.283,.994,.993,.282],[.172,.831,.172,.344],[.818,.201,.818,.646],[.147,.006,.47,.352],[.547,.627,.877,1.008]]){
  q.beam(p(a,b),p(c,d),w*.081,.104,paper,M.METAL)
 }
}
function highland(q,l){
 sign(q,.055,.137,.099,2.607,.319,'HIGHLAND',0x384149,'Fraunces',495,2)
 sign(q,.045,-.146,.104,2.766,.198,'CAPITAL   PARTNERS',0xbcbdb5,'Fraunces',537,3)
}
function lobby(f,l){
 let a=f.sub(8.686,0)
 let v=display(a,l,0,5.763,4.104,-1.617,2.102,'',{wall:0xf2eadb,paving:0xc1b69e,frame:metal,trim:slate,depth:.131,step:.164,d:7.849,sill:.211,cross:2.477,spacing:1.917,beam:.049,coating:.606})
 v.box(.924,3.248,.096,3.743,.057,.21,black,M.METAL)
 nMark(v.sub(-.117,.056,0,3.657),.477,l)
 sign(v,1.517,3.666,.199,2.373,.541,'Next47',paper,'Sans',677,-1)
 highland(v.sub(1.104,.044,0,2.562),l)
 for(let s of [-1,1])a.box(s*2.868,2.169,.071,.077,3.957,.214,slate,M.METAL)
 a.box(0,4.106,.056,5.908,.068,.292,slate,M.METAL)
 // Red wall visible through the reception glass at the foot of the stairs.
 v.box(1.833,2.087,-7.677,2.119,3.922,.154,red,M.STUCCO)
 v.box(-.236,2.126,-7.554,2.026,4.036,.119,0x873d33,M.PLANK)
 counter(v.sub(.667,-3.533),3.176,1.224,1.104,0xa07854,cream)
 if(l){
  for(let j=0;j<8;j++)v.box(-1.914,1.976+j*.269,-3.948-.387*j,1.692,.133,.412,0xd9c7ab,M.STONE)
  for(let s of [-1,1])v.beam([s*.778-1.88,2.103,-4.184],[s*.778-1.88,4.333,-7.244],.082,.091,metal,M.METAL)
  tracklights(v,.144,-2.246,3.944,4.829,4,l,tin)
  tablet(v,.861,-3.62,1.239,l)
  pots(v,2.098,-1.375,rng(537),l,1.261)
  v.box(1.743,1.348,-7.363,1.855,1.651,.066,0xb9886a,M.PLANK)
  a.box(3.175,1.696,.064,.191,.201,.112,0xb53431,M.PLANK)
  a.box(3.511,1.384,.081,.204,.254,.128,0xb93b31,M.METAL)
  sign(a,3.508,1.389,.152,.181,.083,'FDC',paper,'Sans',676,1)
 }
 for(let j=0;j<3;j++)sign(a,-3.346,3.509-.597*j,.076,.317,.421,String(537)[j],0x49463e,'Sans',585,0)
}
function meeting(q,l,w,d,b,y){
 let h=b+.801
 let n=l?max(2,round(w/2.632)):2
 q.box(0,h,-d*.556,w*.802,.093,.992,oakC,M.PLANK)
 for(let s of [-1,1]){
  q.box(s*w*.31,b+.434,-d*.556,.119,.748,.646,tin,M.METAL)
  if(l)for(let i=0;i<n;i++)chair(q.sub(w*.756*((i+.5)/n-.5),-d*.556+s*.817,s>0?pi:0,b),l,0x514c47,metal)
 }
 if(!l)return
 for(let x of [-.274,.33]){
  let g=q.sub(x*w,-d*.562)
  g.box(0,y-.284,0,w*.317,.056,.093,metal,M.METAL)
  g.box(0,y-.316,0,w*.31,.027,.084,light,M.GLOW)
  for(let i of [-1,1])g.pole(i*w*.133,0,y-.299,.31,.009,slate,M.METAL)
 }
}
function frontOffice(f,l){
 let u=f.sub(.313,.014),a=display(u,l,0,7.761,4.053,0,0,'',{depth:.114,step:.294,sill:1.124,trim:slate,lower:ivory,wall:cream,paving:pale,cross:0,d:6.419,frame:metal,beam:.064,coating:.694})
 meeting(a,l,7.602,6.284,.294,3.984)
 for(let y of [1.062,4.048])u.box(0,y,.116,7.845,.084,.379,slate,M.METAL)
 for(let s of [-1,1])u.box(s*3.867,2.553,.114,.091,3.031,.384,slate,M.METAL)
 for(let j of [-1,1])a.box(j*2.632,2.091,-6.272,1.854,3.036,.073,j<0?oakC:0xa3704b,M.PLANK)
 if(l){
  a.box(.081,2.332,-6.186,2.43,1.51,.096,0x834d3e,M.PLANK)
  a.box(.081,2.331,-6.118,2.176,1.291,.076,0x404346,M.GLASS)
 }
}
const portalX=-8.551,portalW=6.012,portalD=7.412
function driveway(f,l){
 // The underground portion is closed at a grille. The public sidewalk
 // and tall covered apron remain on the surface mesh.
 let h=f.sub(portalX,0)
 h.box(0,.068,.556,portalW+.024,.156,9.104,0xababa2,M.CONCRETE)
 h.box(0,.067,-4.926,portalW,.179,5.068,0xa4a099,M.CONCRETE)
 h.box(0,4.212,-3.578,portalW+.161,.174,7.428,beige,M.CONCRETE)
 for(let s of [-1,1]){
  let q=h.sub(s*portalW/2,-portalD*.5,s*pi/2)
  q.box(0,2.263,-.149,portalD,4.508,.297,ivory,M.LIMESTONE)
  let w=s<0?2.843:5.946
  pane(q,0,w,1.544,3.89,s<0?2:4,slate,23,l,.037,0,.054,0x657674)
  q.box(0,1.511,.077,w+.13,.146,.216,metal,M.METAL)
  h.pole(s*2.748,-.297,.132,1.047,.073,tin,M.METAL,.071,9)
  h.pole(s*2.738,-6.367,.136,.806,.077,0xc69c5d,M.METAL,.082,8)
 }
 h.box(0,2.179,-portalD,portalW,.328,.261,ivory,M.STONE)
 h.box(0,1.059,-portalD-.061,portalW,2.127,.211,0x292f33,M.METAL)
 h.box(0,3.083,-portalD-.044,portalW,1.941,.179,sand,M.STONE)
 pane(h,0,4.486,2.533,3.981,3,metal,23,l,-portalD+.105,0,.054,0x7d7869)
 for(let j=0;j<5;j++)h.box((j-2)*1.172,1.175,-portalD+.117,.107,2.057,.128,slate,M.METAL)
 if(!l)return
 for(let j=0;j<13;j++)h.box(0,.195+j*.152,-portalD+.089,5.593,.046,.052,metal,M.METAL)
 for(let x of [-2.193,.175,2.062])for(let z of [-1.238,-3.762,-6.139])h.pole(x,z,4.077,.047,.102,light,M.GLOW,.113,9)
 h.box(0,2.054,-portalD+.262,3.383,.09,.094,0xb39542,M.METAL)
 for(let i=-6;i<=6;i++)h.box(i*.252,2.059,-portalD+.315,.112,.078,.027,black,M.METAL)
 let n=h.sub(-2.973,-.714,east)
 n.box(0,1.621,.038,.374,.611,.078,pale,M.METAL)
 sign(n,0,1.798,.087,.32,.086,'PRIVATE',0xb34536,'Sans',711,1)
 sign(n,0,1.668,.087,.329,.081,'PARKING',0xb34536,'Sans',711,2)
 for(let i=0;i<4;i++)n.box(0,1.558-i*.043,.09,.238-.017*i,.014,.012,slate,M.METAL)
}
function curtain(f,l){
 let q=f.sub(0,.465),w=W-.156
 q.box(0,5.183,-3.773,w+.123,.229,7.889,black,M.METAL)
 room(q,w,10.228,7.631,cream,0xaca9a0,pale,5.326)
 glass(q,0,w,5.164,10.264,.061,.923)
 q.box(0,5.434,.073,w,.629,.087,0x456984,M.GLASS)
 q.box(0,9.911,.081,w,.667,.072,0x537f96,M.GLASS)
 // Continuous glazing, spider fittings and translucent brise-soleil.
 const n=17
 for(let j=0;j<=n;j++){
  let x=w*(j/n-.5)
  q.box(x,8.524,.152,.045,6.615,.047,slate,M.METAL)
  if(j<n)glass(q,x+w/(n*2),w/n-.008,10.169,11.879,.137,.96)
  if(l){
   q.pipe([x,10.707,.117],[x,9.424,1.599],.019,silver,M.METAL,.021,5)
   q.box(x,9.368,.878,.071,.076,1.554,silver,M.METAL)
   if(l===2)for(let y of [5.44,5.92,9.281,9.72,10.161,11.554])for(let s of [-1,1])q.disk(x+s*.126,y,.188,.032,.032,silver,M.CHROME,7)
  }
 }
 q.box(0,9.368,.837,w+.059,.045,1.443,0x95c9c8,M.GLASS)
 for(let y of [5.177,5.788,9.515,10.154,11.897])q.box(0,y,.139,w+.117,.06,.058,slate,M.METAL)
 let h=q.sub(8.744,.267,0,5.497)
 nMark(h,.523,l)
 highland(q.sub(-.166,.173,0,5.464),l)
 let v=q.sub(7.95,-7.374,0,5.282)
 v.box(0,2.482,0,6.346,4.933,.233,red,M.STUCCO)
 v.box(1.156,1.868,.123,3.63,3.642,.129,0x8a3141,M.PLANK)
 for(let x of [-10.43,.783,9.062])q.box(x,7.775,-1.941,.377,4.928,.418,ivory,M.CONCRETE)
 meeting(q.sub(-5.117,0),l,9.941,7.514,5.321,9.908)
 meeting(q.sub(6.791,0),l,7.744,7.511,5.332,9.934)
 if(l)for(let x of [-11.008,-1.985,3.115,10.43])pots(q,x,-1.173,rng(x),l,1.281,0,5.324)
}

function membrane(q,a,b,c,l,color){
 // Slack triangular sail stretched from two corners of the penthouse.
 let N=l?12:5
 function p(i,j){
  let u=i/N,v=j/N,w=1-u-v
  let s=(k)=>a[k]*u+b[k]*v+c[k]*w
  return q.p(s(0),s(1)-1.596*(u*v+w*v+w*u),s(2))
 }
 for(let i=0;i<N;i++)for(let j=0;j<N-i;j++){
  let A=p(i,j),B=p(i+1,j),C=p(i,j+1)
  q.b.tri(A,B,C,color,M.FABRIC)
  if(i+j<N-1)q.b.tri(C,B,p(i+1,j+1),color,M.FABRIC)
 }
 if(!l)return
 for(let k=0;k<N;k++)for(let [i,j,u,v]of [[k,0,k+1,0],[0,k,0,k+1],[N-k,k,N-k-1,k+1]])q.b.tube(p(i,j),p(u,v),.018,.018,brown,M.FABRIC,5,false)
}
function roof(f,l){
 f.box(0,10.411,-D/2,W,.292,D,0xa49e94,M.ROOF)
 let r=f.sub(0,-D/2)
 for(let s of [-1,1]){
  r.box(s*(W*.5-.089),11.116,0,.184,1.503,D,cream,M.LIMESTONE)
  r.box(s*(W*.5-.087),11.84,0,.214,.081,D+.138,tin,M.METAL)
 }
 // Rectangular mechanical yard on the north side, then the red enclosure.
 let t=f.sub(.549,-20.626)
 for(let s of [-1,1]){
  t.box(s*9.321,12.048,0,.138,3.01,10.093,pale,M.METAL)
  t.box(0,12.038,s*4.981,18.629,3.014,.156,pale,M.METAL)
 }
 for(let i=0;i<3;i++){
  let x=-7+i*2.684
  t.box(x,11.438,.311,2.02,1.947,4.31,tin,M.METAL)
  t.pole(x,.169,12.331,.391,.651,slate,M.METAL,.661,9)
 }
 let a=f.sub(8.571,-4.002)
 a.box(0,12.676,0,7.259,4.305,7.326,red,M.STUCCO)
 a.box(0,14.856,0,7.383,.131,7.471,0x7a283b,M.METAL)
 a.box(-1.725,15.606,-.279,2.808,1.638,2.992,tin,M.METAL)
 pane(a,-1.614,1.697,10.872,13.544,1,metal,23,l,3.691)
 let points=[[-6.031,13.903,-.794],[-6.185,13.227,-10.387],[4.921,14.873,-.765],[5.217,14.436,-8.241],[11.611,14.878,-.209]]
 for(let p of points){
  let [x,y,z]=p
  f.pole(x,z,10.536,y-10.412,.048,silver,M.METAL,.055,8)
  f.pole(x,z,y-.094,.084,.14,metal,M.METAL,.159,9)
 }
 membrane(f,points[0],points[1],points[2],l,0xd8bd94)
 membrane(f,points[1],points[2],points[3],l,0xe7c796)
 membrane(f,points[2],points[3],points[4],l,0xd1a579)
}
function returns(f,l){
 for(let s of [-1,1]){
  let t=f.sub(s*W/2,-D/2,-s*pi/2)
  t.box(0,5.269,-.103,D+.054,10.338,.21,cream,M.LIMESTONE)
  t.box(0,5.024,.011,D+.069,.274,.114,tint(cream,.88),M.STONE)
  for(let j=-3;j<=3;j++){
   let x=j*3.311,b=s>0?1.137:1.441
   pane(t,x,3.078,b,3.898,2,slate,23,l,.048,0,.046,0x859189)
   if(s*x> -5.441)pane(t,x,3.086,5.659,9.235,2,slate,23,l,.044,0,.049,0x87928e)
   if(l)t.box(x,1.078,.092,3.196,.087,.166,tin,M.METAL)
  }
 }
 let n=f.sub(0,-D,north)
 n.box(0,5.866,-.127,W,11.731,.218,ivory,M.LIMESTONE)
 for(let y of [1.115,5.699]){
  for(let j of [-1,0,1])pane(n,j*7.922,6.891,y,y+3.02,4,slate,23,l,.051,0,.055,0x738782)
 }
 for(let s of [-1,1]){
  n.box(s*11.869,1.247,.047,1.602,2.311,.107,metal,M.METAL)
  if(l)n.box(s*11.931,1.179,.161,.076,.291,.085,silver,M.CHROME)
 }
 if(l)for(let j=-1;j<=1;j++)n.box(j*8.22,4.205,.098,5.316,.186,.211,slate,M.METAL)
}
function garden(f,l){
 let R=rng(537)
 f.box(1.032,.076,2.658,23.869,.172,5.413,0xc2bfb9,M.LIMESTONE)
 for(let [x,z,w,d]of [[.237,1.808,8.798,3.11],[12.248,1.967,1.621,3.14],[-12.646,1.438,.903,2.598]]){
  let t=f.sub(x,z)
  t.box(0,.168,0,w,.118,d,0x8b724e,M.SOIL)
  for(let s of [-1,1])t.box(0,.201,s*d/2,w,.096,.084,tin,M.METAL)
  let n=round(w/.658)
  for(let j=0;j<n;j++){
   let x=(j-(n-1)/2)*w/n
   bush(t,x,.212,-.503,.443,R.b(.74,1.173),R.pick([0x38552c,0x426635,0x495b39]),R,l)
   bush(t,x,.177,.574,.476,R.b(.43,.554),0x405532,R,l)
   if(l)for(let s of [-1,1])tuft(t,x+R.b(-.211,.201),.231,s*d*.413,.364,R.b(.317,.622),s<0?0x805048:0x89873a,R)
  }
 }
 for(let x of [5.164,6.197])f.pole(x,1.033,.163,.993,.103,metal,M.METAL,.089,10)
 for(let z of [2.716,3.866]){
  let q=f.sub(10.191,z,0,.139)
  if(l)for(let j=0;j<16;j++){
   let p=(j)=>[.741*cos(pi*j/16),.043+.737*sin(pi*j/16),0]
   q.pipe(p(j),p(j+1),.034,0xadac9b,M.METAL,.035,6)
  }
 }
 if(l){
  for(let j=-8;j<=8;j++)f.flat(1.077+j*1.369,.171,2.762,.017,5.077,0x988e7d,M.STONE)
  for(let j=1;j<5;j++)f.flat(2.465,.179,j*1.084,20.874,.018,tint(tin,.849),M.STONE)
 }
}
function hamilton(b,r,l){
 let f=new Frame(b,X,Z)
 walls(f,-W/2,W/2,.043,5.125,[[portalX,portalW,.033,4.126],[.313,7.761,.153,4.068],[8.686,5.763,.151,4.104]],ivory,M.LIMESTONE)
 f.box(0,5.009,.126,W,.217,.755,slate,M.METAL)
 for(let q of [lobby,frontOffice,driveway,curtain,roof,returns,garden])q(f,l)
}
export const hamilton537={57619:hamilton}
export function hamilton537Walls(g,r){
 if(r[0]!==57619)return false
 let x=X-W/2,a=X+portalX-portalW/2,b=a+portalW,u=Z-portalD
 g.poly([x,Z,a,Z,a,u,b,u,b,Z,x+W,Z,x+W,Z-D,x,Z-D],.144)
 let f=new Frame(null,X,Z)
 for(let s of [-1,1]){
  g.rect(f,portalX+s*2.748,-.297,.151,.157)
  g.rect(f,portalX+s*2.738,-6.367,.173,.176)
 }
 for(let x of [5.164,6.197])g.rect(f,x,1.033,.21,.21)
 for(let z of [2.716,3.866])g.rect(f,10.191,z,1.497,.09)
 for(let [x,z,w,d]of [[.237,1.808,8.61,2.413],[12.248,1.967,1.465,2.178],[-12.646,1.438,.872,2.113]])g.rect(f,x,z,w,d,.103)
 return true
}

