import {Frame} from './mesh.js'
import {pi,abs,round,ceil,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {bronze,pane} from './millwork.js'
import {entry,room} from './display.js'
import {bush,tuft} from './garden.js'
import {lantern} from './laneDetails.js'

import {shingleHip} from './laneTwin.js'

// Deck offset b is measured from the sidewalk grade. The front elevations
// are laid out in the local coordinate system of each individual house.
const alabaster=0xf0eadd,white=0xefece6,pale=0xe2cfa9,plaster=0xd2c3ab,
 bracken=0xa0765a,deck=0x995544,clay=0x684135,ebony=0x312d2b,slate=0x544f4b

export function woodenSash(q,l,x,b,w,h,n=1,bars=0,c=white,room=0xb3ab97,meeting=.511){
 let v=q.sub(x,.018)
 v.box(0,b+h/2,.048,w+.179,h+.21,.098,c,M.PLANK)
 pane(v,0,w,b,b+h,n,c,23,l,.107,meeting?b+h*meeting:0,.059,room)
 v.box(0,b-.077,.109,w+.294,.083,.191,c,M.PLANK)
 if(!l)return v
 v.box(0,b+h+.092,.096,w+.211,.07,.135,c,M.PLANK)
 for(let j=1;j<n;j++)v.box(w*(j/n-.5),b+h/2,.117,.089,h,.086,c,M.PLANK)
 if(bars){
  let a=bars<0?b+h*meeting:b,t=b+h
  let N=abs(bars)*n
  for(let j=1;j<N;j++)if(j%abs(bars))v.box(w*(j/N-.5),(a+t)/2,.159,.028,t-a,.036,c,M.PLANK)
  if(bars>0)for(let j=1;j<4;j+=2)v.box(0,b+j*h*.249,.148,w,.032,.039,c,M.PLANK)
 }
 return v
}
export function paintedDoor(q,l,w,h,c=ebony,edge=white,n=0,glassH=.894){
 q.box(0,h/2,.058,w,h,.12,c,M.PLANK)
 for(let s of [-1,1])q.box(s*w/2,h/2,.139,.112,h,.183,edge,M.PLANK)
 q.box(0,h+.045,.144,w+.174,.169,.188,edge,M.PLANK)
 q.box(0,.037,.118,w+.03,.057,.311,tint(edge,.672),M.PLANK)
 if(glassH) {
  q.box(0,h-.202-glassH/2,.136,w-.258,glassH+.086,.056,tint(c,1.122),M.PLANK)
  pane(q,0,w-.31,h-.201-glassH,h-.201,1,c,23,l,.185,0,.048,0xac9f89)
 }
 if(l){
  let t=h-.278-glassH,b=.147
  if(t>b)for(let s of [-1,1]){
   q.box(s*w*.19,(b+t)/2,.134,w*.328,t-b,.052,tint(c,.711),M.PLANK)
   q.box(s*w*.19,(b+t)/2,.167,w*.272,t-b-.096,.054,tint(c,1.051),M.PLANK)
  }
  q.box(w/2-.134,.898,.173,.065,.249,.064,bronze,M.METAL)
  q.ball(w/2-.135,.897,.231,.041,bronze,M.CHROME,.047,.055,6)
  if(n)sign(q,0,h+.045,.25,.582,.118,String(n),ebony,'Sans',645,6)
 }
}
export function pickets(v,l,w,h,c=white,posts=0){
 for(let y of [.32,h-.203])v.box(0,y,0,w,.082,.092,tint(c,.956),M.PLANK)
 let n=round(w/(l?.127:.216))
 for(let i=0;i<n;i++){
  let x=w*((i+.5)/n-.5)
  v.box(x,h*.5+.082,.071,.076,h-.154,.042,c,M.PLANK)
  if(l){
   let a=v.p(x-.038,h,.093),b=v.p(x+.038,h,.093),d=v.p(x,h+.108,.091)
   v.b.tri(a,b,d,c,M.PLANK)
   if(l===2){
    v.b.tri(v.p(x+.038,h,.044),v.p(x-.038,h,.044),d,tint(c,.861),M.PLANK)
    for(let s of [-1,1])v.b.tri(v.p(x+s*.038,h,.044),v.p(x+s*.038,h,.093),d,tint(c,.934),M.PLANK)
   }
  }
 }
 if(!posts)posts=ceil(w/1.813)
 for(let j=0;j<=posts;j++){
  let x=(j/posts-.5)*w
  v.box(x,h*.5+.088,-.044,.127,h-.036,.123,c,M.PLANK)
  v.box(x,h+.073,-.041,.156,.054,.158,c,M.PLANK)
 }
}
export function steps(v,l,w,h,n=5,r=.261,c=deck,rail=white){
 let rise=(h-.151)/n
 for(let j=0;j<n;j++){
  let y=h-j*rise,z=(j+.5)*r
  v.box(0,y*.5+.062,z,w,y-.143,r+.015,c,M.PLANK)
  v.box(0,y-.016,z+.014,w+.062,.049,r+.043,tint(c,1.085),M.PLANK)
 }
 if(rail)for(let s of [-1,1]){
  let x=s*(w/2-.027),u=(n-.274)*r
  for(let j=0;j<n;j+=n-1)v.box(x,h+.362-j*rise,(j+.604)*r,.088,.818,.073,rail,M.PLANK)
  v.beam([x,h+.851,.012],[x,.98+rise,u],.068,.086,rail,M.PLANK)
  if(l===2)for(let i=1;i<n-1;i++)v.box(x,h+.343-i*rise,(i+.563)*r,.031,.779,.036,rail,M.PLANK)
 }
}
function cottage(b,r,l){
 const q=new Frame(b,375.844,-156.822,-.019)
 const R=rng(411)
 q.box(0,2.183,-5.52,10.022,2.944,11.046,pale,M.SHAKE)
 q.box(0,.489,-5.491,10.041,.726,11.042,0xd2c2ac,M.STUCCO)
 q.box(0,.832,-5.507,10.153,.099,11.127,white,M.PLANK)
 shingleHip(q.sub(0,-5.506),l,10.899,11.973,3.728,2.164,0x835740,white,5.273)
 q.pole(-1.712,-4.337,4.439,1.462,.201,0xb9ad9f,M.STUCCO,.201,7)
 q.box(-1.73,5.542,-4.342,.588,1.253,.577,alabaster,M.STUCCO)
 q.box(-1.73,6.199,-4.341,.689,.156,.664,0x996948,M.STONE)
 // Low, hipped dormer and shallow bellcast over the entry.
 let t=q.sub(0,-1.267)
 t.box(0,4.504,-.798,1.819,.814,1.644,0xb39365,M.SHAKE)
 woodenSash(t,l,0,4.33,1.266,.399,2,0,white,0x716861,0)
 shingleHip(t.sub(0,-.796,pi/2),l,2.277,2.501,4.882,.389,0x7f513c,bracken)
 for(let s of [-1,1]){
  let x=s*2.868
  woodenSash(q,l,x,1.487,1.386,1.399)
  let v=q.sub(s*5.016,-5.536,-s*pi/2)
  for(let x of [-3.722,-1.028,1.145,3.647])woodenSash(v,l,x,1.466,1.093,1.373)
  let p=q.sub(s*1.361,1.339)
  p.box(0,.851,0,.758,1.413,.783,pale,M.SHAKE)
  p.box(0,1.579,0,.914,.102,.917,white,M.PLANK)
  p.box(0,2.563,0,.181,1.926,.191,white,M.PLANK)
  q.box(s*1.513,1.253,.739,.213,.684,1.369,pale,M.SHAKE)
  q.box(s*1.512,1.61,.746,.246,.079,1.401,white,M.PLANK)
  if(l){
   q.box(s*4.977,1.934,.05,.063,3.478,.097,alabaster,M.METAL)
   let o=q.sub(s*5.022,-5.987,-s*pi/2)
   o.box(0,3.727,.38,11.851,.143,.118,0xb8b1a4,M.METAL)
  }
 }
 q.box(0,.511,.785,3.21,.747,1.567,clay,M.PLANK)
 q.box(0,3.456,.742,3.742,.122,2.281,0xdcd3c3,M.PLANK)
 q.box(0,3.551,1.787,3.833,.192,.193,white,M.PLANK)
 q.box(0,3.713,.521,3.793,.196,1.513,0xe6dccb,M.PLANK)
 q.b.quad(q.p(-1.961,3.596,1.942),q.p(1.961,3.596,1.942),q.p(1.961,4.224,-.767),q.p(-1.961,4.224,-.767),0x805844,M.ROOF)
 for(let s of [-1,1])q.beam([s*1.911,3.573,1.91],[s*1.911,4.197,-.747],.117,.121,white,M.PLANK)
 paintedDoor(q.sub(-.371,.016,0,.912),l,1.083,2.212,0x443632,alabaster,0,.951)
 sign(q,.675,2.398,.088,.63,.262,'411',ebony,'Narrow',612,6)
 q.box(.662,1.743,.079,.402,.356,.138,alabaster,M.METAL)
 q.box(.662,1.887,.161,.32,.026,.016,0x6a625d,M.METAL)
 steps(q.sub(0,1.549),l,1.617,.911,5,.261,0x905042,white)
 let v=q.sub(0,-11.073,pi)
 woodenSash(v,l,-3.325,1.414,1.603,1.401)
 woodenSash(v,l,2.787,1.487,1.146,1.322)
 paintedDoor(v.sub(-.284,.012,0,.923),l,1.117,2.176,alabaster,white,0,.686)
 v.box(-.214,.499,.588,2.088,.873,1.272,0x9a6048,M.PLANK)
 steps(v.sub(-.224,1.188),l,1.437,.919,4,.274,clay,false)
 let edge=q.sub(.015,3.124)
 pickets(edge,l,12.419,1.103,white,6)
 for(let s of [-1,1]){
  pickets(edge.sub(s*6.181,-7.544,-s*pi/2),l,15.069,1.347,white,8)
  if(l){
   edge.box(s*.92,.834,0,.151,1.404,.161,white,M.PLANK)
   edge.box(s*.923,1.542,0,.222,.085,.222,white,M.PLANK)
   for(let j=0;j<5;j++)bush(q,s*(1.881+j*.877),.169,1.562,.771,R.b(.873,1.583),R.pick([0x64713d,0x364e2a,0x536742]),R,l,j%3===1?0xda97a3:0)
  }
 }
}

// Shallow 1918 house at 451 and 457 Lytton. A small well breaks the
// broad hipped roof and two separate photovoltaic arrays face Lytton
// and Kipling. The paired low projections face the side street.
function power(q,l,w,d,b,r,n){
 const point=(x,v,y=0)=>q.p(x,b+r*v+y,-d*v)
 const blue=0x222b38
 q.b.quad(point(-w/2,0),point(w/2,0),point(w/2,1),point(-w/2,1),blue,M.GLASS)
 function bar(x,t,a,u,c,s){
  q.beam([x,b+t*r+.01,-d*t],[a,b+u*r+.01,-d*u],s,s,c,M.METAL)
 }
 for(let j=0;j<=n;j++)bar(w*(j/n-.5),0,w*(j/n-.5),1,0x8f969a,.044)
 for(let i=0;i<=2;i++)bar(-w/2,i/2,w/2,i/2,0x767a7c,.036)
 if(l===2){
  for(let i=1;i<14;i++)if(i!==7)bar(-w*.5,i/14,w*.5,i/14,0x474951,.012)
  for(let i=1;i<n*6;i++)if(i%6)bar(w*(i/(n*6)-.5),0,w*(i/(n*6)-.5),1,0x484e59,.01)
 }
}
function hippedCourt(q,l){
 let e=3.787,r=5.992
 for(let s of [-1,1]){
  let t=q.sub(0,0,s<0?pi:0),d=q.sub(0,0,s<0?-pi/2:pi/2)
  q.b.quad(t.p(-7.396,e,8.771),t.p(7.396,e,8.771),t.p(2.515,r,3.668),t.p(-2.515,r,3.668),slate,M.ROOF)
  q.b.quad(d.p(-8.771,e,7.396),d.p(8.771,e,7.396),d.p(3.668,r,2.515),d.p(-3.668,r,2.515),0x655f5b,M.ROOF)
  q.b.quad(t.p(-2.514,r,3.668),t.p(2.514,r,3.668),t.p(.891,5.323,2.089),t.p(-.891,5.323,2.089),0x544c43,M.ROOF)
  q.b.quad(d.p(-3.668,r,2.515),d.p(3.668,r,2.515),d.p(2.089,5.323,.891),d.p(-2.089,5.323,.891),0x686063,M.ROOF)
  t.box(0,3.673,8.511,14.762,.226,.522,alabaster,M.PLANK)
  d.box(0,3.663,7.113,17.511,.215,.54,alabaster,M.PLANK)
  t.box(0,r+.01,3.679,5.067,.117,.141,0x625d58,M.ROOF)
  d.box(0,r+.014,2.513,7.392,.129,.151,0x625d58,M.ROOF)
  if(l)for(let x of [-1,1])t.beam([x*7.389,e+.012,8.761],[x*2.51,r+.008,3.663],.091,.109,0x685e59,M.ROOF)
 }
 q.box(0,5.273,0,1.86,.173,4.241,0x4d4844,M.GRAVEL)
 power(q.sub(-.133,8.041),l,5.306,2.756,4.197,1.197,5)
 power(q.sub(-6.969,-.259,pi/2),l,6.132,2.991,4.078,1.341,6)
 for(let j=0;j<3;j++){
  q.box(0,5.734,-1.683+j*1.286,1.173,.816,1.122,0x98928f,M.METAL)
  q.pole(0,-1.688+j*1.283,6.111,.057,.427,0x4a4a48,M.METAL)
 }
}
function cornerHouse(b,r,l){
 let q=new Frame(b,444.997,-154.079,.0119),R=rng(451)
 q.box(0,2.02,-8.212,13.871,3.562,16.436,0xd7cfb9,M.STUCCO)
 q.box(0,.476,-8.229,13.939,.675,16.483,0xb4a893,M.STONE)
 q.box(0,.852,-8.212,13.984,.106,16.601,white,M.PLANK)
 hippedCourt(q.sub(0,-8.214),l)
 for(let s of [-1,1]){
  let t=q.sub(-8.036,-7.358+s*4.984)
  t.box(0,1.976,0,2.647,3.674,4.671,0xd7cfb9,M.STUCCO)
  t.box(0,.471,0,2.671,.682,4.699,0xb2a68d,M.STONE)
  shingleHip(t.sub(.583,0,-pi/2),l,5.342,4.454,3.826,.939,0x615951,white,1.737)
  woodenSash(t.sub(-1.324,0,pi/2),l,0,1.185,3.05,1.782,3,-3)
  woodenSash(t.sub(0,s*2.354,s>0?0:pi),l,-s*.176,1.211,1.265,1.706,2,-3)
  let v=q.sub(s*3.779,0)
  woodenSash(v,l,-.281,1.175,3.622,1.808,3,-3)
  let a=q.sub(s*6.941,-8.336,-s*pi/2)
  if(s>0)for(let x of [-5.592,-2.321,1.231,4.612])woodenSash(a,l,x,1.526,1.918,1.401,2,0)
  if(l){
   a.box(0,3.763,.395,16.271,.144,.129,0xada596,M.METAL)
   for(let x of [-7.912,7.941])a.box(x,1.989,.213,.082,3.534,.112,0xaca698,M.METAL)
  }
 }
 let f=q.sub(-.354,.095)
 paintedDoor(f.sub(0,0,0,.854),l,1.254,2.308,0x423830,white,451,.993)
 f.box(0,3.334,.294,2.883,.174,1.262,0xe6dbc1,M.PLANK)
 f.box(0,.529,.382,2.188,.693,.885,0x86634b,M.PLANK)
 steps(f.sub(0,.796),l,1.908,.872,4,.272,bracken,0x905338)
 lantern(f,1.139,2.342,.237,l)
 let w=q.sub(-6.934,-7.407,pi/2)
 paintedDoor(w.sub(.26,.011,0,.893),l,1.153,2.164,slate,white,361,.728)
 woodenSash(w,l,-1.329,1.306,1.013,1.667,1,-3)
 woodenSash(w,l,1.798,1.371,.79,1.555,1,-3)
 w.box(.311,.506,.71,1.796,.779,1.464,0xb39778,M.PLANK)
 steps(w.sub(.295,1.316),l,1.562,.882,4,.25,bracken,white)
 lantern(w,-.641,2.116,.223,l)
 let a=q.sub(0,-16.482,pi)
 paintedDoor(a.sub(-.801,0,0,.861),l,1.184,2.23,clay,white,457,.473)
 for(let x of [-5.159,-3.214,1.288,4.564])woodenSash(a,l,x,1.44,1.476,1.384,2,0)
 a.box(-.857,.476,.604,1.622,.82,1.279,0x8e6751,M.PLANK)
 steps(a.sub(-.847,1.173),l,1.471,.868,4,.248,bracken,white)
 if(l){
  q.box(-.751,.129,.808,17.285,.086,1.488,0xc2b395,M.SOIL)
  q.box(-.37,.143,1.928,2.28,.093,1.088,0xb6b5a8,M.CONCRETE)
  q.box(-9.672,.106,-7.136,1.201,.136,4.577,0xbeae9e,M.CONCRETE)
  q.box(-9.896,.102,-14.645,.639,.129,15.033,0x806740,M.SOIL)
  for(let j=-9;j<=7;j++)if(abs(j+.21)>1.693){
   let x=j*.919
   bush(q,x,.196,.673,.604,R.b(.681,1.063),R.pick([0x607130,0x485527,0x4a5d2a]),R,l)
   tuft(q,x,.193,1.192,.699,R.b(.213,.588),0x5a712c,R)
   if(j%3===2||j===-7)bush(q,x,.238,1.067,.363,R.b(.958,1.353),0x793638,R,l)
  }
  for(let x of [-6.423,-1.683,1.097,5.923]){
   q.box(x,1.812,.157,.059,2.691,.048,bracken,M.PLANK)
   for(let j=0;j<5;j++)bush(q,x+R.b(-.27,.241),.917+j*.439,.244,.37,R.b(.37,.72),R.pick([0x4b572a,0x354925]),R,l)
  }
  for(let j=0;j<12;j++)if(abs(j-5)>2)bush(q,-9.682,.201,-.511-j*1.292,.648,R.b(.633,1.057),0x4c5e2d,R,l)
 }
}
export const lyttonHouses={57612:cottage,57556:cornerHouse}
export function lyttonHouseBlocks(g,r){
 if(r[0]===57612){
  let q=new Frame(null,375.844,-156.822,-.019)
  g.rect(q,.015,-4.419,12.418,15.123)
  g.rect(q,0,-11.918,2.296,3.988)
 }else if(r[0]===57556){
  let q=new Frame(null,444.997,-154.079,.0119)
  g.poly(r[4])
  g.rect(q,-.374,1.052,2.261,1.936)
  g.rect(q,-8.489,-7.402,3.281,4.742)
  g.rect(q,.821,-17.519,1.842,2.226)
  g.rect(q,-4.858,.615,6.891,.986)
  g.rect(q,3.643,.615,5.431,.986)
 }else return false
 return true
}
