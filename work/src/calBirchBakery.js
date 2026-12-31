// The survey roof includes the narrow metal awning around the corner.
// Its two glass ends are freestanding, ahead of the actual masonry.
import {withLane} from './calBirchLane.js'
import {M,pi,cos,sin} from './palette.js'
import {bounds} from './mesh.js'
import {sign} from './atlas.js'
import {ring,pavement} from './willowApproachCraft.js'
import {cal,bakeryWest as x,bakeryEast as X,bakeryFront as z} from './calBirchPlan.js'
import {site,panel,edge,sash,room,guard,conduit,serviceDoor,ventilator,dark,metal,parabola,vault} from './calBirchJoinery.js'
const back=46.987,breakZ=39.796,t=21.207,w=X-x,L=breakZ-z
const sienna=0x966452,red=0x7b2222,maroon=0x5c211f,paint=0xe3d6ba,wood=0x8b6551,grey=0xa59887
const clap=0xc5a687,rust=0x8e4b35,steel=0xadaba2
const H=6.732,low=5.085,annex=4.233
const profile=parabola(x,X,low,6.533,14)
const forecourt=pavement(),empty=cal(null),grade=.148
forecourt.put(empty,[x-.131,13.322,X-.15,13.322,X-.15,14.722,x-.131,14.722],grade,0xbcae9a,M.AGGREGATE)
forecourt.put(empty,[X-.139,13.354,100.813,13.354,100.813,41.734,97.211,41.734,97.211,46.937,X-.139,46.937],grade,0xb3a795,M.CONCRETE)
const wall=[x,z,86.313,z,86.313,z+.752,88.047,z+.752,88.047,z,X,z,X,back,77.156,back,77.156,45.753,x,44.493]
const bollards=[[94.656,13.819],[94.739,15.063],[94.701,16.367]]
const rail=[101.573,14.427,101.294,18.513,101.263,40.699]
function walls(g,f){
 g.poly(ring(f,wall))
 guard(g,f,93.01,10.932,93.01,12.771,.058)
 guard(g,f,91.137,11.035,93.013,11.035,.061)
 for(let [u,v]of bollards)g.rect(f,u,v,.106,.106,.037)
 for(let i=2;i<rail.length;i+=2)guard(g,f,...rail.slice(i-2,i+2),.087)
}
// Original hand-built geometric painting. Repeating piers and downlights
// interrupt the color field. Placement follows the existing masonry.
function mural(q,l){
 const c=[0xf09863,0xe2ca63,0x5e9a95,0x628cb7,0xaf5874,0x464261,0xf3dfc4,0xb04b3c,0x206675]
 const tri=(x,y,u,v,a,b,z,i)=>q.b.tri(q.p(x,y,z),q.p(u,v,z),q.p(a,b,z),c[i],M.STUCCO)
 const wave=(k,i)=>1.75+.713*sin(k*.821+.227*i)+.371*cos(k*.445+i)
 const y=.138,h=4.317,width=18.798
 panel(q,.392,width,y,h,.012,0x5c87a4)
 for(let j=0;j<30;j++){
  const a=.393+(width-.393)*j/30,A=.393+(width-.393)*(j+1)/30
  const v=wave(j,0),V=wave(j+1,0)
  tri(a,y,A,y,A,V,.016,(j%4)+2)
  tri(a,y,A,V,a,v,.016,(j*2+1)%9)
  tri(a,v,A,V,a,h,.017,[3,5,4,2,8][j%5])
  tri(a,h,A,V,A,h,.017,[6,8,7,1,5][(j+1)%5])
 }
 for(let j=0;j<10;j++){
  const u=1.193+1.782*j,v=2.231+.898*sin(j*2.612),r=.374+.199*(1+cos(j*2.477))
  q.disk(u,v,.021,r,r,c[j%3?5:8],M.STUCCO,l?15:8)
  if(!l)continue
  for(let k=0;k<9;k++){
   const a=2*pi*k/9+j,A=a+.316
   const x=u+r*.433*cos(a),y=v+r*.433*sin(a),i=[0,1,4,6][(j+k)%4]
   tri(x,y,u+r*1.249*cos(a),v+r*1.249*sin(a),u+r*.751*cos(A),v+r*.751*sin(A),.024,i)
  }
  q.disk(u,v,.028,r*.417,r*.417,c[j%2?0:6],M.STUCCO,11)
  q.disk(u,v,.033,r*.195,r*.195,c[j%3?4:1],M.STUCCO,10)
 }
 for(let [i,a]of [.462,5.931,11.978,17.256].entries()){
  q.box(a,2.271,.101,.457,4.313,.216,[0x486e7c,0x705459,0x7c434b,0x605478][i],M.STUCCO,29)
  q.box(a,4.438,.077,.576,.187,.356,sienna,M.STUCCO,53)
  if(!l)continue
  for(let j=0;j<5;j++)q.front(a,.716+j*.713,.219,.454,.373,c[(i+j+1)%8],M.STUCCO)
 }
}
function birch(q,l){
 const a=breakZ-t
 panel(q,0,a,.033,5.884,0,paint)
 q.box(a*.5,5.873,-.089,a,.084,.252,0x736557,M.TIN,49)
 q.box(a*.5,4.361,.072,a-.097,.196,.222,wood,M.STUCCO,61)
 mural(q,l)
 serviceDoor(q,l,3.214,.149,1.241,2.411,0x417380)
 q.front(3.214,1.398,.098,.927,1.734,0x67908c,M.STUCCO)
 q.disk(3.274,1.834,.103,.423,.378,0xc36e56,M.STUCCO,l?13:7)
 if(l){
  for(let u of [2.873,9.723,15.423]){
   q.pipe([u,5.763,.067],[u,5.927,.752],.026,dark,M.METAL,.023,6,false)
   q.beam([u,5.762,.678],[u,5.891,.859],.153,.491,slate,M.METAL)
   q.box(u,5.744,.729,.383,.049,.138,white,M.MATTE)
  }
  q.pole(15.531,.146,.145,5.767,.049,metal,M.METAL,.047,7)
 }
 panel(q,a,L,3.088,H,0,sienna)
 panel(q,a,a+2.187,.041,3.088,0,sienna)
 panel(q,a+3.413,a+3.981,.021,3.088,0,sienna)
 panel(q,L-.34,L,.041,3.088,0,sienna)
 const side=q.sub(0,-.092)
 q.box(a+2.784,1.621,-.033,1.217,3.125,.162,0x4b3427,M.PLANK,13)
 serviceDoor(q,l,a+2.791,.152,1.081,2.372,0x604438,true)
 sash(side,l,[a+3.99,a+5.508,L-.363],{sill:.738,transom:0,head:3.129,fill:red,frame:metal,width:.042,turn:true,coating:.287})
 q.box(a+3.838,4.156,.071,5.631,1.461,.139,paint,M.MATTE,61)
 q.box(a+4.649,5.849,.179,2.571,1.219,.328,slate,M.METAL,61)
 q.front(a+4.642,5.843,.348,2.449,1.107,0xe3dfd3,M.MATTE)
 for(let j=0;j<5;j++)q.front(a+4.643,5.437+j*.212,.353,2.474,.033,grey,M.METAL)
 q.box(a+3.697,5.091,.023,L-a-.034,.151,.119,rust,M.STUCCO,61)
}
const white=0xd9d6c5,slate=0x4b463e
function front(q,l){
 const door=X-88.047,D=X-86.313
 const a=.351,A=w-1.001
 panel(q,0,w,3.086,H,0,sienna)
 panel(q,0,a,.025,3.086,0,sienna)
 panel(q,A,w,.039,3.086,0,sienna)
 q.box(w*.5,5.304,.034,w-.015,.111,.134,rust,M.STUCCO,61)
 q.box(w*.5,5.527,.028,w-.025,.081,.093,0xa77560,M.STUCCO,61)
 q.box(w*.5,H-.012,-.095,w+.077,.084,.266,0x725849,M.TIN,61)
 q.box(5.781,4.257,.064,9.568,1.586,.112,paint,M.STUCCO,61)
 // Retain the partly blank fascia until a permanent tenant sign is known.
 q.front(5.739,4.259,.128,9.511,1.506,0xe3dac5,M.MATTE)
 const glassLine=q.sub(0,-.089)
 const opts={sill:.732,head:3.119,frame:metal,transom:0,width:.041,fill:red,skirt:M.TILE,coating:.317}
 sash(glassLine,l,[a+.023,1.646,door-.017],opts)
 sash(glassLine,l,[D+.018,6.169,7.859,9.524,A-.02],opts)
 for(let [u,v]of [[a,door],[D,A]]){
  q.box((u+v)/2,.229,-.025,v-u,.172,.134,maroon,M.STONE,17)
  if(l)for(let j=u+.246;j<v;j+=.271)q.front(j,.491,.012,.01,.392,maroon,M.TILE)
 }
 const r=q.sub(0,-.746)
 sash(r,l,[door+.028,door+.411,D-.019],{...opts,doors:[1],num:321,lock:-1,transom:2.479,sill:.311,frame:0x3b3027})
 edge(q,door,-.091,door,-.774,.129,3.113,wood,M.PLANK)
 edge(q,D,-.772,D,-.093,.14,3.108,wood,M.PLANK)
 q.box((door+D)/2,3.096,-.362,D-door,.103,.875,wood,M.PLANK,32)
 q.flat((door+D)/2,.164,-.406,D-door,.858,0xa99882,M.TERRAZZO)
 if(l){
  // Deep unfinished bays, partially screened by building paper.
  room(q.sub(0,-.109),l,.308,A+.015,3.168,6.122,0x8b6e58,0x7f7568,M.CONCRETE,-1)
  for(let u of [1.032,2.245,5.402,7.011,8.691,10.293]){
   q.front(u,1.477,-.212,u<3?1.144:1.502,1.392,u<3?0xb6a483:0xb3a487,M.MATTE)
   q.front(u-.3,2.159,-.204,.176,.072,0xe1c895,M.MATTE)
  }
  q.box(5.118,.578,-4.141,5.138,.781,.939,0x786754,M.PLANK,31)
  q.box(5.111,1.035,-4.148,5.329,.132,1.043,white,M.STONE,31)
  for(let i=0;i<5;i++)q.box(9.224+.289*(i%2),.352+i*.395,-2.395-.007*i,.988,.396,.764,0xaa865c,M.MATTE)
 }
 const u=7.031
 glassLine.front(u,1.568,.029,1.156,1.227,0xf5e5c1)
 glassLine.front(u,1.552,.034,1.097,1.163,0x74442e)
 glassLine.front(u,1.564,.038,1.057,1.114,0xf2e4cc)
 sign(glassLine,u,1.616,.047,.98,.158,'Croissanté',0x5f3925,'Serif',740,1)
 sign(glassLine,u,1.336,.053,.762,.071,'COMING SOON',0x834529,'Sans',690,3)
 if(l){
  for(let k=0;k<5;k++)glassLine.disk(u+.084*(k-2),1.935-.025*(k-2)**2,.055+.002*k,.068,.088-.008*Math.abs(k-2),k%2?0xae6d33:0xc48e52,M.MATTE,8)
 }
}
function aluminum(f,l){
 const v=10.939,a=x-.077,A=93.126,B=21.928
 f.box((A+a)/2,3.217,(z+v)/2,A-a,.183,z-v+.032,0x8c5942,M.METAL,49)
 f.box((A+X)/2,3.219,(z+B)/2,A-X,.184,B-z,0x8f604d,M.METAL,50)
 const corner=f.sub(A,v,pi),q=f.sub(A,B,-pi/2)
 for(let [p,d]of [[corner,A-a],[q,B-v]]){
  const fascia=p===q?.021:.011
  p.box(d*.5,3.219+fascia,fascia,d-.003,.387,.217,0x925137,M.METAL,61)
  p.box(d*.5,3.387+fascia,fascia+.117,d+.014,.128,.162,steel,M.METAL,61)
  p.front(d*.5,3.177,fascia+.112,d-.073,.054,0xaf7451,M.METAL)
  if(l)for(let i=1;i<d-.373;i+=2.347)p.pole(i,-1.023,3.062,.082,.069,0xdbb880,M.MATTE,.074,8)
 }
 f.box((X+A)/2,3.202,B,A-X,.366,.116,0x714637,M.METAL,53)
 const p=f.sub(93.01,11.035,pi),b=f.sub(93.01,12.771,-pi/2)
 for(let [q,w]of [[p,1.873],[b,1.736]]){
  for(let k=0;k<(q===p?3:2);k++)q.box(w*k/2,1.626,0,.056,3.012,.062,metal,M.METAL,29)
  for(let y of [.207,2.473,3.048])q.box(w/2,y,.011,w-.047,.043,.055,metal,M.METAL,51)
  for(let i=0;i<2;i++)q.front((i+.5)*w/2,1.628,.009,w/2-.052,2.806,0x7d8789,M.GLASS)
 }
}
function paving(f,l){
 forecourt.draw(f.b)
 for(let [u,v]of bollards){
  f.pole(u,v,grade-.006,1.023,.051,metal,M.METAL,.05,l?9:6)
  f.pole(u,v,grade+.973,.061,.059,white,M.METAL,.052,7)
 }
 for(let i=2;i<rail.length;i+=2){
  const [u,v,a,b]=rail.slice(i-2,i+2),n=i===2?2:8
  for(let j=0;j<=n;j++){
   if(i>2&&!j)continue
   const X=u+(a-u)*j/n,Z=v+(b-v)*j/n
   f.box(X,.467,Z,.107,.757,.096,0x997e5e,M.PLANK,31)
   f.box(X,.843,Z,.129,.042,.112,metal,M.METAL,29)
  }
  f.beam([u,.676,v],[a,.676,b],.11,.065,0x967e61,M.PLANK)
 }
}
function rear(f,l){
 const wall=f.sub(0,back)
 panel(wall,77.156,X,.041,annex,0,clap)
 serviceDoor(wall,l,81.339,.132,1.126,2.276,0x725745)
 conduit(wall,l,84.295,1.764,3.503)
 const loading=edge(f,X,back,X,breakZ,.029,annex,0x525858)
 loading.box(0,4.212,.022,7.185,.091,.113,0x615f57,M.METAL)
 loading.box(-2.994,2.656,.073,.414,.487,.043,0x9d9c92,M.METAL)
 loading.front(-2.994,2.656,.097,.353,.433,0xc3bfae,M.MATTE)
 loading.pole(-3.381,.069,.106,4.11,.051,0x5e676a,M.METAL,.049,7)
 loading.box(-3.282,2.994,.117,.206,.164,.131,metal,M.METAL)
 loading.front(-3.285,2.982,.184,.133,.061,0xede4d1,M.GLOW)
 if(l){
  for(let j=0;j<5;j++)loading.front(-2.994,2.768-j*.058,.101,j?.247:.209,j?.017:.052,0x675353,M.MATTE)
  for(let i=0;i<3;i++)loading.box(-3.385,.341+1.51*i,.073,.124,.041,.127,0x5f6261,M.METAL)
 }
 edge(f,77.156,45.753,77.156,back,.017,annex,grey)
 edge(f,77.156,45.753,x,44.493,.026,annex,0xbca78f)
 edge(f,x,z,x,44.493,.022,low,0x9c745a)
 f.flat((X+x)/2,annex-.046,(back+breakZ)/2,X-x,back-breakZ,0xb7b1a4,M.TIN)
 f.b.quad(f.p(77.156,4.181,45.753),f.p(77.156,4.181,back),f.p(x,4.181,back),f.p(x,4.181,44.493),0xada391,M.TIN)
 const a=f.sub(0,breakZ)
 for(let j=1;j<profile.length;j++){
  const [x,h]=profile[j-1],[X,H]=profile[j]
  f.b.quad(a.p(x,4.121,0),a.p(X,4.121,0),a.p(X,H,0),a.p(x,h,0),sienna,M.STUCCO)
 }
 vault(f,profile,z,breakZ,0xcac2b4,M.TIN)
 for(let [u,v,y]of [[81.47,21.824,6.083],[86.198,24.281,6.436],[84.232,31.175,6.514],[85.652,41.288,4.176]])ventilator(f,l,u,y,v,1.341,1.414,.892)
 if(l)for(let u of [80.323,89.625])wall.pole(u,.083,.102,4.036,.061,0x716556,M.METAL,.057,7)
}
function draw(b,r,l){
 const f=cal(b)
 paving(f,l)
 front(f.sub(X,z,pi),l)
 birch(f.sub(X,breakZ,-pi/2),l)
 aluminum(f,l)
 rear(f,l)
}
export const bakery=withLane(site(59733,draw,walls,forecourt.grade,bounds(forecourt.slabs.flatMap(t=>t.points))))
