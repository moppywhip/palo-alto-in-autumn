// 625 Hamilton. The public patio is framed by the glazed narthex to the
// west, two storeys of classrooms and the high hall on the Byron side.
import {Frame,inside} from './mesh.js'
import {M,pi,rng,tint,sin} from './palette.js'
import {naveFootprint,sanctuary} from './foldedRoof.js'
import {entry,glazing} from './display.js'
import {sign} from './atlas.js'
import {bush,tuft,pots} from './garden.js'

const paper=0xe8ddce,sand=0xd3bda6,wall=0xb9a58f,trim=0x9d8b7b,concrete=0xcbb9a6
const oak=0x8e5c39,brass=0x977449,black=0x352e29,warm=0xffe2a9
const sill=.166
const front=[712.423,129.821,718.495,129.821,718.495,127.982,
 721.967,127.982,721.967,118.412,723.781,118.412,723.781,114.976,
 722.431,106.643,714.741,106.643,711.962,124.38]
const columns=[[713.208,130.373],[718.562,130.373],[723.77,130.373],[723.77,125.511],
 [723.77,120.737],[723.77,115.726]]
const rect=(x,z,X,Z)=>[x,z,x,Z,X,Z,X,z]
const court=[708.87,129.82,713.041,129.82,713.041,134.119,733.477,134.119,
 733.477,130.976,737.623,130.976,737.623,124.686,735.734,124.686,735.734,106.418,
 722.28,106.418,721.86,117.385,720.74,126.831,712.114,126.831]
const bed=rect(724.866,128.988,731.56,131.79)
const back=rect(712.812,89.992,736.741,106.622)
const hall=[735.619,90.239,755.532,90.239,755.532,114.713,758.113,114.713,
 758.113,125.391,735.619,125.391]
export function methodistSite(data){
 if(data.methodist||!data.b.some(v=>v[0]===57628))return
 data.methodist=true
 data.t.push([758.671,132.018,4,19.564,3.689,.478,0,0,[1,4,-7,3,-4,2,17],'Sequoia sempervirens'])
 // The city's traffic-side evergreen inventory stops short of the
 // courtyard tree. Retain the private crown measured inside the patio.
 data.s.push([3,court,bed],[3,rect(740.917,125.047,742.644,134.041)],
  [3,rect(716.913,88.413,759.496,91.342)], [3,rect(724.647,74.384,728.272,88.652)])
 // Set the last row of bumpers back from the 90 m wall line. The lot
 // polygon includes the crosswalk leading to the second entrance.
 const lot=data.lots?.find(([,p])=>p.length===8&&Math.abs(p[0]-760.53)<.02&&Math.abs(p[1]-59.1)<.02)
 if(lot)lot[1]=[760.53,59.1,728.12,58.74,727.92,87.584,760.34,87.944]
 const a=data.shrub
 if(!a)return
 let j=0
 for(let i=0;i<a.length;i+=3){
  let x=a[i]*.125,z=a[i+1]*.125
  if(x>=709.13&&x<=758.45&&z>=89.34&&z<134.17)continue
  if(x>691.81&&x<696.103&&((z>=91.4&&z<96.05)||(z>118.8&&z<123.03)))continue
  a[j++]=a[i];a[j++]=a[i+1];a[j++]=a[i+2]
 }
 a.length=j
}
export function churchGrade(x,z){
 if(z>=106.41&&z<=134.13&&x>708.86&&x<737.63&&inside(x,z,court)&&!inside(x,z,bed))return .146
 return null
}
export function churchWalls(g){
 for(let p of [naveFootprint(),front,hall,back])g.poly(p,.086)
 const f=new Frame(null)
 for(let [x,z] of columns)g.rect(f,x,z,.666,.632,.048)
 g.wall(710.279,129.993,712.87,129.993,.29)
 g.rect(f,728.166,130.231,4.894,.414,.059)
 g.rect(f,730.105,114.314,7.84,3.211,.062)
 g.disc(732.868,108.453,.621)
 for(let x of [726.109,732.645])g.disc(x,106.936,.308)
 for(let x of [712.418,713.207])g.disc(x,130.754,.268)
 g.disc(736.03,126.669,.381)
}
function wing(q,x,y,z,w,h,d,c=sand,m=M.STUCCO){
 q.box(x+w/2,y+h/2,z+d/2,w,h,d,c,m,31)
}
function seam(q,w,y,t,count,l){
 if(!l)return
 for(let i=1;i<count;i++)q.front(w*i/count,(y+t)/2,.006,.015,t-y,trim)
}
// A band of clear glazing with clustered dark mullions. Reflect the
// surroundings while still showing the two-storey space behind it.
function curtain(f,l,w,h,y,n){
 glazing(f,w*.5,w,y,h,n,black,l,0,0,.061,.49)
 for(let i=0;i<=n;i++){
  let x=w*i/n
  if(i%3===0)f.box(x,(h+y)*.5,.052,.11,h-y,.16,black,M.METAL,31)
  else if(i%3===1&&l){
   for(let s of [-1,1])f.box(x+.114*s,(h+y)*.5,.023,.042,h-y,.097,black,M.METAL,31)
  }
 }
}
function narthex(b,l){
 const f=new Frame(b),r=rng(7118)
 // Canopy wings are offset around the inset door. The complete colonnade
 // and both sides of the return remain open to a pedestrian.
 const canopy=[710.92,131.507,724.835,131.507,724.835,125.147,722.34,125.147,
  722.34,120.39,724.824,120.39,724.824,116.265,714.39,116.265]
 b.poly([canopy],7.244,paper,M.ROOF)
 b.poly([canopy],7.031,0xe5d5bf,M.STUCCO)
 for(let i=0,j=canopy.length-2;i<canopy.length;j=i,i+=2){
  let x=canopy[j],z=canopy[j+1],dx=canopy[i]-x,dz=canopy[i+1]-z
  const q=f.sub(x,z,Math.atan2(dz,dx)),w=Math.hypot(dx,dz)
  q.box(w*.5,7.135,0,w+.015,.228,.088,paper,M.STUCCO,15)
  if(l)q.box(w*.5,7.262,0,w+.018,.035,.121,trim,M.METAL,15)
 }
 for(let [x,z] of columns){
  f.box(x,3.528,z,.691,7.028,.652,0xdac9b1,M.CONCRETE,31)
  if(l){
   f.box(x,.214,z,.729,.206,.699,wall,M.CONCRETE,31)
   for(let j=1;j<5;j++)f.front(x,1.43*j,z+.331,.689,.015,0xb69e85)
  }
 }
 // Two glazed planes instead of a painted window, an oak ceiling and
 // a landing and stair visible under the high strip of interior lights.
 wing(f,711.462,.102,117.851,10.501,.074,11.971,0x9c8772,M.TERRAZZO)
 wing(f,711.92,.132,116.525,10.072,6.911,1.934,0xd2b998)
 wing(f,711.562,.119,118.27,1.382,6.917,11.561,wall)
 wing(f,712.404,6.811,117.938,9.563,.16,11.921,oak,M.STAINED)
 wing(f,710.122,.098,128.89,8.395,2.193,1.016,0xb5987a,M.CONCRETE)
 wing(f,712.209,.133,124.501,.359,6.901,5.224,sand)
 wing(f,718.386,.142,127.979,.153,2.131,1.904,wall)
 wing(f,718.462,.163,127.987,3.521,2.101,.098,wall)
 curtain(f.sub(712.465,129.87),l,6.071,6.945,2.241,7)
 curtain(f.sub(718.527,129.815,-pi/2),l,1.843,6.96,2.216,3)
 curtain(f.sub(718.498,128.063),l,3.451,6.955,2.243,4)
 const q=f.sub(721.967,127.982,-pi/2)
 curtain(q,l,9.57,6.984,2.644,12)
 for(let x of [2.409,7.161]){
  const m=q.sub(x,0)
  entry(m,0,0,2.161,2.669,black,l,null,true,2.362,sill,true)
  for(let s of [-1,1])glazing(m,1.72*s,1.224,sill,2.667,2,black,l,0,2.341,.057,.49)
  for(let s of [-1,1])m.box(s*2.357,1.388,.021,.21,2.518,.292,black,M.METAL)
 }
 wing(f,721.668,.122,117.59,1.982,6.908,.816,concrete)
 wing(f,712.788,.102,115.022,10.901,6.967,2.694,sand)
 wing(f,713.723,.113,106.582,8.74,7.276,8.476,sand)
 const high=[713.362,116.518,724.965,116.518,719.544,95.518]
 b.poly([high],7.761,paper,M.ROOF)
 for(let i=0,j=4;i<6;j=i,i+=2){
  const dx=high[i]-high[j],dz=high[i+1]-high[j+1]
  const w=Math.hypot(dx,dz)
  const m=f.sub(high[j],high[j+1],Math.atan2(dz,dx))
  m.box(w*.5,7.451,0,w,.621,.151,wall,M.CONCRETE,15)
  m.box(w*.5,7.811,0,w+.072,.122,.167,paper,M.METAL)
 }
 for(let side of [-1,1])for(let i=0;i<4;i++){
  const x=719.274+side*(1.372+i*.712)
  f.box(x,7.847,103.194+3.202*i,1.054,.165,1.682,trim,M.METAL,31)
  f.flat(x,7.94,103.194+3.202*i,.919,1.525,0x85989d,M.GLASS)
 }
 if(!l)return
 for(let i=0;i<18;i++)f.box(714.873,.192+i*.183,127.114-i*.312,2.11,.196,.326,0xa68b71,M.PLANK,31)
 for(let y of [.238,1.249])f.beam([715.887,y,127.21],[715.887,y+3.204,121.691],.066,.067,brass,M.METAL)
 for(let i=0;i<9;i++)f.box(715.887,.709+i*.366,127.061-i*.624,.031,.988,.042,black,M.METAL)
 for(let i=0;i<6;i++)f.pole(717.283,118.984+i*1.911,5.914,.65,.126,warm,M.GLOW,.127,9)
 for(const [i,x]of [1.748,4.214,6.917,9.269].entries()){
  const a=q.sub(x,.819,.185*sin(i+1))
  a.pipe([-.61,6.486,0],[.61,6.486,0],.029,brass,M.METAL)
  const c=[0x1986b1,0xe6b51a,0xd05e35,0x7f5077][i]
  for(let j=0;j<7;j++){
   const u=j/7-.5,v=(j+1)/7-.5
   const at=t=>a.p(t*1.134,3.078+.147*sin(t*7+i),sin(t*9.21+i)*.064)
   a.b.quad(at(u),at(v),a.p(v*1.134,6.46,0),a.p(u*1.134,6.46,0),c,M.FABRIC)
  }
 }
 for(let x of [712.418,713.207])pots(f,x,130.754,r,l,.795,0xb28bb5)
}

function windowBay(q,l,x,y,w,h,n,transom=false,c=paper,bars=false){
 // Retain some depth even on the quieter walls facing the parking court.
 const m=q.sub(x,.023)
 m.front(0,y,.009,w+.163,h+.144,0x5b5148)
 m.front(0,y,.016,w,h,0x5e6b70,M.GLASS)
 if(!l)return
 for(let k=0;k<=n;k++){
  const v=w*(k/n-.5)
  m.box(v,y,.053,.059,h+.076,.091,c,M.METAL)
  if(k===n)continue
  const xx=v+.5*w/n
  if(bars){
   for(let i=-1;i<2;i++)m.front(xx,y+i*h*.25,.089,w/n-.021,.039,c)
  }else if(l===2){
   let h0=.1+.68*Math.abs(sin(x*26.3+k+y))
   m.front(xx,y+h*(1-h0)*.5,.024,w/n-.073,h*h0,0x9b988d,M.BLINDS,[0,0,.968,h0])
  }
 }
 for(let v of [-h*.5,h*.5])m.box(0,y+v,.063,w+.106,.063,.121,c,M.METAL)
 if(transom)m.box(0,y+.096*h,.069,w,.061,.113,c,M.METAL)
 m.box(0,y-h*.5-.058,.08,w+.221,.086,.174,sand,M.CONCRETE)
}
function doors(q,l,x,w,color,canopy=false){
 q.box(x,1.367,.041,w+.231,2.498,.145,trim,M.METAL)
 q.front(x,1.367,.118,w+.039,2.424,0x404347,M.GLASS)
 if(!l)return
 const t=q.sub(x,.162)
 for(const s of [-1,1]){
  t.box(s*w*.473,1.363,0,.072,2.416,.075,color,M.METAL)
  t.box(s*w*.245,.471,.019,w*.46,.578,.064,color,M.METAL)
  t.box(s*w*.245,2.534,.045,w*.487,.091,.092,color,M.METAL)
  t.box(s*.029,1.374,.031,.057,2.41,.067,color,M.METAL)
  t.box(s*.129,1.173,.146,.043,.434,.051,brass,M.CHROME)
 }
 if(canopy){
  t.box(0,2.623,.784,w+.37,.241,1.823,0x25423c,M.FABRIC)
  t.box(0,2.822,.174,w+.42,.281,.421,0x234436,M.FABRIC)
  sign(t,0,2.631,1.706,w*.785,.146,'FIRST PALO ALTO',paper,'Sans',631,4)
 }else{
  t.box(0,2.786,.132,w+.478,.125,.784,paper,M.STUCCO)
  for(let d of [-1,1])t.box(d*(w*.5+.105),1.4,.068,.211,2.637,.361,0xcdb89f,M.STUCCO)
 }
}
function hallWing(f,l){
 wing(f,735.619,.056,90.239,19.521,7.941,24.562,paper)
 wing(f,735.619,.056,114.705,22.494,7.933,10.686,paper)
 wing(f,738.086,7.965,89.614,17.097,2.504,27.158,paper)
 wing(f,738.028,10.411,89.557,17.235,.153,27.267,wall,M.ROOF)
 wing(f,737.914,10.539,89.401,17.419,.098,27.606,trim,M.METAL)
 wing(f,734.925,8.006,90.066,3.121,.356,35.797,sand,M.STUCCO)
 // Low hip at Hamilton, flat raised roof towards the north.
 const A=f.p(734.883,8.202,125.974),B=f.p(758.452,8.202,125.974),C=f.p(755.28,10.501,116.826),D=f.p(738.057,10.501,116.826)
 const E=f.p(758.452,8.202,114.266),F=f.p(755.143,10.405,114.266)
 f.b.quad(A,B,C,D,0xcec3b2,M.ROOF)
 f.b.quad(B,E,F,C,paper,M.STUCCO)
 f.b.tri(A,D,f.p(734.883,8.25,116.758),sand,M.STUCCO)
 f.b.quad(f.p(734.914,8.202,114.294),f.p(734.914,8.202,116.817),D,f.p(738.032,10.442,114.294),sand,M.STUCCO)
 f.b.tri(f.p(758.11,7.983,114.628),F,E,paper,M.STUCCO)
 const south=f.sub(735.619,125.391)
 south.box(11.252,8.067,.018,23.661,.292,1.192,sand,M.STUCCO)
 south.box(11.253,8.242,.589,23.657,.066,.095,trim,M.METAL)
 south.box(11.247,4.468,.167,22.689,.196,.624,wall,M.CONCRETE)
 south.box(11.254,2.241,.053,22.475,4.369,.176,0xd6c5b1,M.CONCRETE,15)
 for(let i=0;i<10;i++){
  const x=1.214+i*2.219
  windowBay(south,l,x,6.448,1.57,1.489,2,true)
  if(i===2||i===7)doors(south.sub(0,.153),l,x,1.371,0x695542)
  else windowBay(south.sub(0,.156),l,x,2.237,1.372,1.351,2)
 }
 const east=f.sub(755.14,114.705,-pi/2)
 east.box(12.097,10.568,.154,25.168,.557,.319,sand,M.STUCCO)
 east.box(12.232,8.882,-.062,24.533,2.096,.277,paper,M.STUCCO)
 for(let i=0;i<7;i++){
  let x=2.296+i*3.149
  windowBay(east,l,x,6.598,3.057,4.074,2,true,paper)
  if(!i)doors(east,l,x,2.051,black,true)
  else windowBay(east,l,x,1.944,2.696,2.374,3,true)
  east.box(x+1.573,5.635,.154,.202,6.892,.241,sand,M.CONCRETE,31)
 }
 const end=f.sub(758.113,125.401,-pi/2)
 end.box(5.31,8.079,.05,11.387,.224,.818,wall,M.CONCRETE,31)
 for(let i=0;i<3;i++)windowBay(end,l,3.383+2.242*i,5.886,.862,1.976,3,false,paper,true)
 const west=f.sub(735.619,106.682,pi/2)
 west.box(9.273,8.219,.455,19.011,.272,.687,paper,M.STUCCO)
 for(let i=0;i<7;i++){
  const x=1.486+2.635*i
  windowBay(west,l,x,6.087,1.749,2.035,3,true,wall)
  if(i===0||i===4)doors(west,l,x,1.702,black,true)
  else windowBay(west,l,x,2.147,1.812,1.992,2,true)
  west.box(x+1.25,4.103,.08,.279,7.994,.251,0xc7b49d,M.CONCRETE)
 }
 const back=f.sub(755.119,90.239,pi)
 back.box(8.49,9.327,.465,17.338,2.518,.527,0xe2dacf,M.STUCCO)
 for(let i=0;i<5;i++){
  const x=1.866+3.327*i
  windowBay(back,l,x,6.313,2.623,3.032,3,true)
  if(i===3)doors(back,l,x,2.132,black,true)
  else windowBay(back,l,x,2.432,2.362,1.802,3,true)
 }
}
function classrooms(f,l){
 wing(f,712.812,.061,89.992,22.763,7.147,16.63,sand)
 const a=f.sub(712.812,106.622)
 const b=f.sub(735.562,89.992,pi)
 for(let q of [a,b]){
  q.box(11.393,7.453,.087,22.982,.587,.49,wall,M.CONCRETE)
  q.box(11.393,7.771,.263,23.102,.095,.221,trim,M.METAL)
  q.box(11.406,3.708,.087,22.829,.316,.377,paper,M.STUCCO)
  for(let i=0;i<7;i++){
   let x=1.816+3.169*i
   windowBay(q,l,x,5.48,2.81,2.454,4,true,paper)
   if(i===(q===a?5:3))doors(q,l,x,2.197,black)
   else windowBay(q,l,x,1.994,2.784,2.19,3,true,paper)
  }
 }
 wing(f,712.84,7.148,90.007,22.971,.131,16.451,wall,M.GRAVEL)
 for(let x of [716.108,731.055,733.828]){
  const d=x<720?1.781:3.221
  for(let i=0;i<3;i++){
   f.box(x,7.745,92.083+i*3.391,d,.959,2.365,0xada79a,M.METAL)
   f.box(x,8.216,92.083+i*3.391,d+.146,.076,2.496,paper,M.METAL)
   if(l)f.pole(x,92.083+i*3.391,8.262,.037,.607,trim,M.METAL,.601,14)
  }
 }
}


function patio(f,l){
 const r=rng(1977)
 // Paving joints follow the through route at the east of the sign.
 f.b.poly([court,bed],.146,0xc4b8a7,M.CONCRETE)
 f.b.poly([bed],.167,0x584233,M.SOIL)
 const marker=f.sub(728.166,130.231)
 marker.box(0,.901,0,5.302,.399,.487,wall,M.CONCRETE)
 for(let s of [-1,1]){
  marker.box(2.46*s,.546,0,.376,1.074,.452,wall,M.CONCRETE)
  marker.box(2.27*s,1.454,0,.073,1.016,.051,black,M.METAL)
 }
 marker.box(0,1.637,0,4.826,1.112,.128,0x323864,M.METAL)
 if(l){
  sign(marker,0,.903,.253,4.95,.231,'FIRST PALO ALTO UNITED METHODIST CHURCH',0x5a4432,'Serif',638,3)
  sign(marker,0,1.759,.074,4.296,.374,'All are welcome',0xeae2d5,'Serif',545,4)
  sign(marker,0,1.396,.074,3.244,.197,'625 HAMILTON AVENUE',0xe2d5cb,'Sans',542,8)
  for(let x of [731.613,734.084]){
   for(let z=107;z<129.83;z+=2.445)f.flat(x,.149,z,.022,2.441,trim)
  }
  for(let j=0;j<10;j++)f.flat(733.53,.151,108.168+j*2.413,4.011,.022,trim)
  for(let i=0;i<9;i++)f.flat(722.888,.151,127.113+i*.84,18.469,.013,0x978a77)
 }
 // Low white planter around the existing tree, with seating on the return.
 const planter=f.sub(730.105,114.314)
 planter.box(0,.418,0,7.951,.621,3.375,paper,M.STUCCO)
 planter.box(0,.756,0,8.06,.076,3.471,0xf2e7d7,M.CONCRETE)
 planter.flat(0,.802,0,7.561,3.087,0x5b4533,M.SOIL)
 for(let x of [726.109,732.645])f.box(x,1.91,106.936,.453,3.636,.376,sand,M.CONCRETE)
 f.box(729.413,3.603,107.078,7.216,.152,1.337,wall,M.CONCRETE)
 f.pole(732.868,108.453,.141,.59,.654,0xbeaf91,M.CONCRETE,.617,12)
 if(!l)return
 pots(f,736.03,126.669,r,l,1.235,0xe5c960)
 for(let i=0;i<10;i++)bush(planter,-3.488+i*.746,.791,r.b(-.992,.843),.432,r.b(.3,.77),r.pick([0x51633f,0x767433,0x375c39]),r,l)
 bush(f,732.836,.722,108.443,.749,1.192,0x52683b,r,l,0xebdae1)
 for(let i=0;i<19;i++)tuft(marker,r.b(-2.94,3.039),.159,r.b(.591,1.24),r.b(.374,.724),r.b(.379,.554),r.pick([0x999642,0x76823f,0x688032]),r)
 for(let i=0;i<34;i++)tuft(f,r.b(710.982,714.414),.142,r.b(130.219,133.43),.737,r.b(.186,.823),r.pick([0x7c8933,0x8c8b42,0xab916b]),r)
 for(let i=0;i<17;i++)bush(f,736.223+i*1.24,.12,r.b(126.68,128.18),.63,r.b(.441,1.031),r.pick([0x506334,0x818542,0x6a732d]),r,l)
 for(let i=0;i<30;i++)bush(f,758.855,.13,125.062-i*1.154,.553,r.b(.693,1.102),0x3d542c,r,l)
 for(let z of [117,119.108,122.373])bush(f,758.31,.133,z,.902,3.469,0x446133,r,l)
}
export function firstMethodist(b,record,l){
 const f=new Frame(b)
 sanctuary(b,l)
 narthex(b,l)
 hallWing(f,l)
 classrooms(f,l)
 patio(f,l)
}
