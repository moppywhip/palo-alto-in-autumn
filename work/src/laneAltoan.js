import {Frame} from './mesh.js'
import {pi,cos,sin,floor,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {paper,silver,shell,pane,door,blade} from './millwork.js'
import {glass,entry,room} from './display.js'
import {bush,tuft} from './garden.js'
import {panel,walls,redTile} from './laneDetails.js'

import {archBand} from './millwork.js'
import {clayHip} from './laneMozart.js'

// The Altoan, 505 Hamilton. The storefront is set into a masonry shell,
// between a five metre tower at Cowper and the eastern driveway.
const X=540.397,Z=131.321,left=521.345,right=565.416,back=106.561,
 cream=0xece1d1,sand=0xe2d3c1,revealC=0xc6b9a5,wood=0x754b40,
 dark=0x453632,cap=0xb59577,deep=0x362a26,red=0x873f2b,slate=0x354143,
 clay=0x9b513b,sill=0xd8c7ab,stucco=0xeadbca,honey=0xf9d68c,
 west=pi/2,east=-pi/2
function lamp(q,l){
 q.box(0,0,.034,.162,1.061,.092,dark,M.METAL)
 q.box(0,0,.095,.108,.993,.084,0xffe8c3,M.GLOW)
 q.box(0,0,.117,.128,.126,.078,deep,M.METAL)
 if(l===2)for(let s of [-1,1]){
  q.box(0,s*.516,.103,.162,.037,.126,wood,M.METAL)
  q.box(s*.066,0,.133,.013,1.043,.03,dark,M.METAL)
 }
}
function fig(q,l,R){
 q.pole(0,0,.162,.551,.204,0x534941,M.STONE,.288,13)
 q.pole(0,0,.617,.086,.297,0x61584b,M.STUCCO,.305,13)
 q.pole(0,0,.708,.023,.259,0x423526,M.SOIL,.259,12)
 q.pole(0,0,.701,1.038,.034,wood,M.BARK,.021,7)
 for(let j=0;j<6;j++){
  let y=1.252+(j%3)*.219,x=.214*cos(j*2.43),z=.216*sin(j*2.43)
  if(l)q.pipe([0,.956,0],[x,y,z],.021,wood,M.BARK,.011,6)
  bush(q,x,y-.171,z,.287,R.b(.349,.591),R.pick([0x607334,0x597033,0x698436,0x55662f]),R,l)
 }
}
function hall(q,l){
 // Through the doors one sees the lift doors, short hall and directory.
 let f=q.sub(0,-1.034)
 room(f,4.183,3.806,7.417,0xffebc9,0xcdb69d,0xffe4bf,.167)
 f.box(0,1.413,-7.317,1.542,2.577,.15,0x575351,M.METAL)
 for(let s of [-1,1]){
  f.box(s*.339,1.402,-7.223,.666,2.446,.064,0xb9b2a2,M.METAL)
  f.box(s*1.793,1.724,-5.738,.62,3.119,3.061,sand,M.STUCCO)
  f.box(s*1.513,1.802,-4.108,.121,.329,.038,wood,M.PLANK)
 }
 if(l){
  f.box(0,3.425,-5.53,3.591,.851,3.533,cream,M.STUCCO)
  f.box(0,2.868,-7.197,.393,.142,.041,dark,M.METAL)
  for(let x of [-1.216,1.216])f.front(x,1.584,-4.164,.131,2.81,0xffd682,M.GLOW)
  f.box(0,2.88,-7.169,.086,.072,.018,honey,M.GLOW)
  f.box(-.939,1.298,-7.218,.109,.712,.044,silver,M.CHROME)
  for(let s of [-1,1])f.disk(-.94,1.298+s*.081,-7.185,.03,.03,wood,M.METAL,7)
  for(let x of [-1.894,1.894]){
   let v=f.sub(x,-1.792,x<0?east:west)
   v.box(0,1.421,0,1.853,2.593,.126,wood,M.PLANK)
   v.box(0,1.403,.081,1.691,2.441,.091,0xa48156,M.PLANK)
   v.box(.682,1.109,.154,.168,.056,.118,silver,M.CHROME)
  }
  for(let z of [-1.113,-2.855,-5.861])f.pole(0,z,z< -4?2.916:3.724,.098,.176,0xffedbf,M.GLOW,.168,13)
  f.front(-1.199,1.824,-4.233,.546,.908,0xb4a183,M.METAL)
  for(let j=-3;j<=3;j++)f.front(-1.199,1.826+j*.107,-4.221,.486,.069,cream,M.STONE)
 }
 // Door assembly, two side lights, recessed 505 transom and upper glass.
 let u=q.sub(0,-.636)
 u.box(0,3.168,-.026,4.068,1.056,.155,deep,M.METAL)
 entry(u,0,0,2.046,2.624,dark,l,'',true,2.568,.174,true)
 for(let s of [-1,1]){
  let x=s*1.558
  glass(u,x,1.012,.173,2.624,.019,.146)
  u.box(x,1.422,-1.597,1.048,2.622,.133,0xeaba79,M.STONE)
  u.front(x,1.491,-1.51,.98,2.32,0xffdda1,M.GLOW)
  fig(q.sub(x,.128),l,rng(505+s))
 }
 sign(u,0,3.192,.098,1.042,.508,'505',0xfff1d8,'Fraunces',669,3,true)
 for(let y of [2.623,3.677,4.717,5.607])u.box(0,y,.062,4.057,.072,.104,dark,M.METAL)
 for(let x of [-2.039,-1.036,1.037,2.033])u.box(x,3.198,.049,.071,6.052,.119,dark,M.METAL)
 u.front(0,4.973,-.119,4.206,2.696,0x574432,M.GLASS)
 for(let x of [-1.459,1.459])q.pole(x,-.348,5.967,.195,.084,0xffdf99,M.GLOW,.084,9)
 if(l){
  u.front(0,4.413,-.109,1.988,.949,0x433128,M.GLASS)
  u.front(0,5.14,-.111,1.991,.708,0x26302e,M.GLASS)
  u.front(0,5.867,-.108,1.989,.58,0x745239,M.GLASS)
 }
 // Short arched vault between the glass and the face of the building.
 let w=4.074,rise=.321,y=5.943,a=w/2,c=(a*a+rise*rise)/(2*rise),th=Math.asin(a/c)
 let p=(i,z,h=0)=>q.p(c*sin((i/12-1)*th),h||y+rise-c+c*cos((i/12-1)*th),z)
 for(let i=0;i<24;i++){
  q.b.quad(p(i,.028),p(i,-.929),p(i+1,-.929),p(i+1,.028),sill,M.STUCCO)
  q.b.quad(p(i,.026),p(i+1,.026),p(i+1,.026,6.507),p(i,.026,6.507),cream,M.STUCCO)
 }
 archBand(q,0,y,.073,w,.321,.122,sill,M.STONE,l,24)
 archBand(q,0,6.854,.097,6.962,.913,.149,wood,M.BRICK,l,36,0x914f43)
 for(let s of [-1,1]){
  q.box(s*2.113,3.014,-.393,.154,5.958,.857,revealC,M.STUCCO)
  q.box(s*2.104,4.977,.054,.112,1.979,.168,sill,M.STONE)
  q.box(s*3.529,5.731,.062,.15,2.336,.171,wood,M.BRICK)
  q.box(s*2.824,1.516,.097,1.513,2.816,.231,0xf3eadb,M.LIMESTONE)
  q.box(s*2.817,2.95,.087,1.601,.119,.289,sand,M.STONE)
  lamp(q.sub(s*2.863,.218,0,1.861),l)
  if(l)for(let j=0;j<8;j++)q.front(s*2.821,.362+.352*j,.219,1.477,.016,sill,M.STONE)
 }
 // The paired box and pedestal stand near the right planter.
 q.box(1.612,.604,1.034,.624,.938,.581,0x857774,M.METAL)
 q.box(1.607,1.09,1.019,.639,.047,.612,0xab9a89,M.METAL)
 q.box(1.796,.423,1.553,.337,.576,.338,sand,M.STONE)
}
function window(q,l,w,b,top,style){
 // Lower steel casements have six small lights across each double bay.
 // On the second floor, the arched blank panels are cut into the plaster.
 let t=style===1?top-.928:top,n=style===1?3:2
 if(style===1){
  q.arch(0,b,.009,w+.159,top-b+.044,sand,M.STUCCO,18)
  archBand(q,0,t+.039,.059,w+.013,top-t,.077,0xc7ad92,M.STONE,l,19)
  archBand(q,0,t+.04,.089,w+.204,top-t,.048,cream,M.STONE,l,21)
 }
 let d=style===1?wood:slate
 pane(q,0,w-.086,b+.066,t-.043,n,d,23,l,.042,style===1?t-.416:t-.396,.049,style===1?0x8f7e70:0x7b807c)
 for(let s of [-1,1])q.box(s*(w/2-.022),(b+t)/2,.073,.092,t-b+.025,.136,d,M.METAL)
 q.box(0,t,.066,w+.111,.121,.162,d,M.METAL)
 q.box(0,b-.041,.121,w+.162,.118,.256,style===1?red:sill,M.STONE)
 if(l&&style===0)for(let y of [b+.471,b+.861])q.box(0,y,.124,w,.026,.034,slate,M.METAL)
 if(l&&style<2)for(let j=0;j<n;j++){
  q.box(w*((j+.5)/n-.5),(b+t)*.5,.125,.027,t-b,.054,tint(d,1.242),M.METAL)
 }
}
function stack(q,l,w,bays){
 for(let j=0;j<bays;j++){
  let t=w/bays,k=q.sub((j+.5)*t-w/2,.023),d=t-.97
  for(let i=-1;i<=1;i++){
   window(k.sub(i*d/3,0),l,d/3-.042,.903,2.827,0)
  }
  for(let s of [-1,1])window(k.sub(s*d*.251,0),l,d*.451,4.722,7.346,1)
 }
}
function third(q,l,w,n){
 for(let i=0;i<n;i++){
  window(q.sub((i+.5)*w/n-w/2,.022),l,w/n*.719,8.348,9.947,2)
 }
}
function courseLine(q,w,cowper=false){
 for(let [y,h,d,c]of [[.363,.123,.086,sand],[.478,.066,.102,cream],[2.973,.113,.177,sill],
 [7.952,.162,.214,sand],[8.101,.131,.174,cream],[10.117,.109,.179,sand],[10.373,.166,.219,cream],
 [10.561,.186,.251,sill],[10.782,.243,.341,cream],[11.026,.213,.398,sand],[11.201,.155,.431,cream]]){
  if(cowper&&y>10)d+=.074
  q.box(0,y,d/2-.06,w+.081,h,d,c,M.STONE,61)
 }
}

function roof(q,l){
 let r=right-left,d=Z-back,A=left+.5*r,B=back+.5*d
 q.box(A,10.96,B,r-.113,.264,d-.103,0xbab5ab,M.ROOF,48)
 q.box(A,11.279,back+.151,r-.102,1.036,.253,sand,M.STUCCO)
 q.box(right-.117,11.354,B,.243,.959,d,sand,M.STUCCO)
 let R=rng(505)
 for(let x of [529.3,534.525,540.066,547.721,552.497,557.319])for(let z of [114.483,121.035]){
  let a=q.sub(x+R.b(-1,1),z+R.b(-1,1)),h=R.b(.883,1.686)
  a.box(0,11+.5*h,0,2.917,h,2.329,0x9c9b8b,M.METAL)
  a.box(0,11+h,0,3.017,.125,2.516,cream,M.METAL)
  if(l)for(let i=0;i<6;i++)a.box(0,11.112+i*h/7,1.173,2.417,.046,.031,slate,M.METAL)
 }
 for(let [x,z,angle,w] of [[545.837,Z,0,40.132],[left,116.586,west,20.336]]){
  let f=q.sub(x,z,angle)
  redTile(f,l,w,11.501,-1.973,2.385,1.47,clay)
  f.box(0,11.977,-1.981,w-.082,1.944,.172,sand,M.STUCCO)
  for(let s of [-1,1]){
   let a=s*(w/2-.033)
   f.b.tri(f.p(a,11.504,.395),f.p(a,12.987,-1.972),f.p(a,11.501,-1.974),cream,M.STUCCO)
  }
 }
 // Dark square hip cap above the corner, raised above both tiled brows.
 let g=q.sub(523.814,128.671)
 g.box(0,12.318,0,4.938,2.103,5.296,cream,M.STUCCO)
 g.box(0,13.131,0,5.253,.312,5.547,sand,M.STUCCO)
 g.box(0,13.352,0,5.349,.146,5.736,cream,M.STONE)
 clayHip(g,l,5.793,6.11,13.587,1.626,0x673f2b)
 if(l)for(let side of [0,west,pi,east]){
  let v=g.sub(0,0,side)
  for(let x of [-1.139,0,1.139])v.box(x,12.462,side===0||side===pi?2.644:2.469,.62,.736,.074,sill,M.STUCCO)
 }
}
function face(q,l){
 let L=X-left,R=right-X,W=right-left,D=Z-back
 let s=q.sub(X,Z),w=q.sub(left,(Z+back)*.5,west),e=q.sub(right,(Z+back)*.5,east),b=q.sub((left+right)*.5,back,pi)
 walls(s,-L,R,.026,11.516,[[0,4.082,.026,6.506]],cream)
 panel(w,-D/2,D/2,.037,11.512,cream)
 panel(e,-D/2,D/2,.034,11.522,cream)
 panel(b,-W/2,W/2,.039,11.508,sand)
 hall(s,l)
 for(let [u,v,n]of [[-L+.214,-3.213,3],[3.215,R-.224,4]]){
  for(let j=0;j<n;j++){
   let d=(v-u)/n,f=s.sub(u+(j+.5)*d,.033)
   for(let i=-1;i<=1;i++)window(f.sub(i*d*.287,0),l,d*.281,.874,2.791,0)
   for(let a of [-1,1])window(f.sub(a*d*.219,0),l,d*.384,4.762,7.353,1)
  }
 }
 third(s.sub((R-L)/2,.009),l,W,12)
 for(let side of [-1,1]){
  let ext=side<0?L:R
  courseLine(s.sub(side*(ext+2.09)*.5,0),ext-2.09)
 }
 for(let [y,h,d,c]of [[7.952,.162,.215,sand],[8.101,.131,.173,cream],[10.117,.109,.181,sand],
 [10.373,.166,.218,cream],[10.561,.186,.252,sill],[10.782,.243,.34,cream],[11.026,.213,.399,sand],[11.201,.155,.43,cream]]){
  s.box(0,y,d/2-.061,4.118,h,d,c,M.STONE,61)
 }
 for(let side of [w,e]){
  stack(side,l,D-.273,4)
  third(side,l,D-.234,7)
  courseLine(side,D,side===w)
 }
 // More utilitarian north face above 541. Ground level is shared wall.
 for(let j=-3;j<=3;j++){
  let f=b.sub(j*5.648,.024)
  window(f,l,3.771,4.897,6.592,2)
  window(f,l,3.767,8.408,9.867,2)
 }
 e.box(0,1.578,.17,2.721,2.946,.178,cream,M.STUCCO)
 door(e,0,.273,1.427,2.63,dark,l,'',false,23,false,.683)
 lamp(e.sub(-1.031,.284,0,1.993),l)
}
const beds=[[524.956,538.337],[542.466,554.861],[558.496,562.046]]
function walk(q,l){
 let R=rng(5051)
 q.box(X,.064,133.841,5.137,.183,5.355,0xb07259,M.BRICKWALK)
 q.box((left+right)/2,.058,135.833,right-left,.169,3.319,0xb8785f,M.BRICKWALK)
 for(let [a,b]of beds){
  let w=b-a,f=q.sub(.5*(a+b),132.807)
  f.box(0,.053,0,w,.192,2.729,0xaf8f67,M.AGGREGATE)
  f.box(0,.154,-.243,w-.207,.021,2.116,0x81593b,M.SOIL)
  f.box(0,.157,.973,w,.078,.061,0xa45b49,M.BRICK)
  let n=Math.floor((w-.694)/.65)
  for(let j=0;j<=n;j++){
   bush(f,(w-.751)*(j/n-.5),.178,R.b(-.226,.437),R.b(.376,.51),R.b(.549,.798),R.pick([0x435a2c,0x465623,0x5b702d,0x596932]),R,l)
  }
  if(l)for(let k=0;k<n*2;k++)tuft(f,R.b(-w*.43,w*.43),.166,R.b(.368,.854),.266,.354,0x777630,R)
 }
 for(let s of [-1,1]){
  let m=q.sub(X+s*2.922,133.037)
  m.pole(0,0,.168,.618,.033,wood,M.BARK,.021,7)
  for(let i=0;i<5;i++){
   let v=m.sub(0,0,1.284*i)
   if(l)v.beam([0,.566,0],[0,.914,.322],.019,.024,wood,M.BARK)
   bush(v,0,.76,.296,.286,R.b(.207,.402),R.pick([0x913e3c,0x6c342c,0x853c33]),R,l)
  }
 }
 // Public parking direction blade, prominent just west of the approach.
 let v=q.sub(535.077,136.314)
 v.pole(0,0,.094,3.76,.039,silver,M.METAL,.036,8)
 v.box(0,3.437,.049,.466,.994,.066,0xd8dcda,M.METAL)
 v.box(0,3.452,.093,.431,.964,.044,0x15638d,M.METAL)
 if(l){
  v.disk(0,3.715,.122,.181,.181,paper,M.STONE,14)
  sign(v,0,3.709,.129,.186,.233,'P',0x15456e,'Sans',723,0)
  v.box(0,3.192,.124,.317,.034,.023,paper,M.STONE)
  for(let s of [-1,1])v.beam([.163,3.192,.126],[.029,3.192+s*.121,.126],.032,.022,paper,M.STONE)
 }
}
function altoan(b,r,l){
 let q=new Frame(b)
 face(q,l)
 roof(q,l)
 walk(q,l)
}
export const altoanBuilding={59721:altoan}
export function altoanWalls(g,r){
 if(r[0]!==59721)return false
 let q=new Frame(null)
 g.rect(q,(left+right)/2,(Z+back)/2,right-left,Z-back,.192)
 g.disc(535.077,136.314,.116)
 g.rect(q,X+1.637,Z+1.127,.726,1.003)
 for(let s of [-1,1])g.disc(X+s*1.558,Z+.138,.338)
 for(let [a,b]of beds)g.rect(q,(a+b)/2,132.927,b-a-.189,1.712)
 return true
}

