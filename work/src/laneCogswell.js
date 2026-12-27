import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,atan2,hypot,abs,ceil,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {iron,bronze,pane,door} from './millwork.js'
import {glazing,room,counter} from './display.js'
import {cups,pendants,menu} from './laneDetails.js'
import {chair} from './props.js'
import {pots,bush,tuft} from './garden.js'
import {arcade} from './ramona.js'
import {oak,aged,panel,bracket,lantern,emblem} from './laneDetails.js'

import {ribbon} from './laneGlass.js'

import {missionHip} from './laneTiles.js'

const sand=0xb7ac97,green=0x344938,rail=0x29302b,stone=0xbcad98,pale=0xeae1d1,apricot=0xc87555
const apron=0x948d7b
// The nine surveyed benches, fountain, litter bins, and bike staples are
// already placed from the public map. Add the paths into the centre and
// a small ring right under the young central tree.
const grove=[[149,-99.5],[155.75,-107.75],[149.616,-92.666],[98.09,-117.05]]
const globes=[[106.91,-124.184],[123.939,-117.34],[110.69,-111.923],[152.463,-117.651],[134.456,-115.341]]
function lamp(f,l){
 f.pole(0,0,.143,3.817,.067,green,M.METAL,.044,9)
 f.pole(0,0,.143,.523,.134,green,M.METAL,.115,9)
 f.pole(0,0,3.863,.137,.084,green,M.METAL,.143,9)
 f.ball(0,4.124,0,.198,0xfff7de,M.GLOW,.256,.198,l===2?12:7)
 if(l){
  for(let [y,w] of [[.211,.134],[.67,.127],[.721,.083],[3.736,.075],[3.963,.153]])f.pole(0,0,y,.046,w,green,M.METAL)
  f.pole(0,0,4.367,.093,.047,green,M.METAL,.021,8)
 }
}
function pave(b,x,z,X,Z,w,c,y){
 let f=new Frame(b,(x+X)*.5,(z+Z)*.5,atan2(Z-z,X-x)),L=hypot(X-x,Z-z)
 f.flat(0,y,0,L,w,c,M.CONCRETE)
 for(let s of [-1,1])f.flat(0,y+.002,s*(w*.5-.091),L,.174,0x9a654e,M.BRICKWALK)
 for(let i=1;i<L/2.264;i++)f.flat(-L/2+i*2.264,y+.002,0,.017,w-.347,apron)
}
function circle(b,l){
 let f=new Frame(b,116,-118),R=7.829
 f.pole(0,0,.116,.037,R+.453,0xb39f83,M.STONE,R+.453,60)
 f.pole(0,0,.152,.006,R,0xac9f86,M.PEBBLE,R,60)
 f.pole(0,0,.157,.006,R-.191,0x918c82,M.AGGREGATE,R-.191,60)
 for(let i=0;i<16;i++){
  let q=f.sub(0,0,i*TAU/16)
  q.flat(0,.164,4.615,.021,6.193,0x756f66)
  if(!l)continue
  q.flat(0,.161,7.921,.021,.597,apron)
  q.box(0,.217,1.597,.62,.179,.199,tint(sand,i%3===0?.947:1),M.STONE)
 }
 f.pole(0,0,.138,.068,1.521,0x765736,M.SOIL,1.52,32)
 for(let v of [[93.749,-116.441,112.358,-117.313,3.614],[114.124,-120.243,119.976,-133.652,3.467],
  [112.557,-113.927,109.149,-99.587,2.869],[118.839,-115.014,130.009,-116.371,2.226],
  [114.024,-108.088,117.649,-96.087,2.716],[131.919,-115.83,153.384,-113.118,2.821],
  [155.639,-114.039,160.773,-126.14,2.416]])pave(b,...v,sand,.145)
 pave(b,104.147,-130.516,116.373,-132.423,1.96,sand,.149)
 pave(b,116.711,-109.433,134.829,-86.238,2.791,sand,.144)
 pave(b,146.763,-110.74,145.399,-88.134,2.948,sand,.149)
 let g=new Frame(b)
 for(let [x,z] of globes)lamp(g.sub(x,z),l)
 for(let [x,z] of grove){
  let q=g.sub(x,z),R=rng(x-z)
  q.pole(0,0,.122,.025,2.411,0x765336,M.SOIL,2.414,23)
  if(l===2)for(let j=0;j<13;j++){
   let a=j*2.4
   tuft(q,cos(a)*R.b(1.193,1.863),.131,sin(a)*R.b(1.18,2.177),.421,R.b(.133,.446),0x59653c,R)
  }
 }
 if(l){
  let v=g.sub(152.443,-99.729,-1.484)
  v.ball(0,.299,0,.716,0x877866,M.AGGREGATE,.574,.467,10)
  v.box(0,.62,.396,.859,.466,.073,bronze,M.METAL)
  let panel=emblem('grove',273,136,[['MEMORIAL GROVE',136,25,237,21,'Fraunces',608,2,'#ebc885'],['PALO ALTO POLICE',136,57,182,12,'Sans',574,4,'#ebc885'],['2014',136,112,51,16,'Fraunces',475,1,'#ebc885']])
  v.front(0,.62,.437,.817,.425,0xffffff,M.SIGN,panel)
  let w=g.sub(124.992,-130.881,pi)
  for(let s of [-1,1])w.box(s*.724,.59,0,.111,.942,.109,green,M.METAL)
  w.box(0,.954,0,1.846,.729,.138,green,M.METAL)
  let plaque=emblem('elinor',374,128,[['CITY OF PALO ALTO',187,19,183,12,'Sans',543,5,'#f7f1dd'],['Elinor Cogswell Plaza',187,66,347,34,'Fraunces',469,1,'#fff'],['264  LYTTON AVENUE',187,106,182,13,'Sans',490,3,'#f2e9ce']])
  w.front(0,.954,.078,1.782,.609,0xffffff,M.SIGN,plaque)
 }
}
function terraceRail(f,l,w,b=4.581){
 let metal=0x383128
 f.box(0,b-.128,.299,w,.261,.628,pale,M.STUCCO)
 f.box(0,b-.318,.174,w-.215,.127,.389,0xb1a08b,M.STONE)
 for(let s of [-1,1])f.pipe([s*w*.5,b+1.002,0],[s*w*.5,b+1.002,.638],.022,metal,M.METAL)
 for(let y of [b+.093,b+1.007])f.box(0,y,.633,w+.052,.043,.055,metal,M.METAL)
 if(l){
  let N=ceil(w/.129)
  for(let i=0;i<=N;i++)f.box(w*(i/N-.5),b+.543,.636,.019,.991,.021,metal,M.METAL)
  for(let x of [-w/2,w/2])for(let i=0;i<4;i++)f.box(x,b+.515,i*.145,.022,1.032,.022,metal,M.METAL)
 }
}
function casement(q,l,w,h,c=green){
 pane(q,0,w,0,h,w>1.3?3:2,c,23,l,.004,h*.625,.051,0xcfc2aa)
 if(l)for(let y of [h*.199,h*.403,h*.829])q.box(0,y,.072,w,.028,.036,c,M.METAL)
}
const bayX=[-11.884,-7.893,-3.931,3.953,7.934,11.903],vault=3.259,fenestration=0x224338
const mission=b=>new Frame(b,159.671,-62.686,-pi/2)
function gallery(q,x,l){
 let k=q.sub(x,0)
 arcade(k,vault,.133,2.296,.961,3.981,.412,l,pale,true)
 if(x>0){
  let v=k.sub(0,-1.987)
  if(x<5){door(v,0,.052,1.802,2.854,green,l,'450',true,23,true)
   sign(v,.43,1.796,.166,.624,.162,'Avenidas',0xffffff,'Fraunces',650,1)}
  else{
   pane(v,0,2.909,.576,2.892,4,green,56,l,.048,2.177,.066)
   v.box(0,.553,.082,3.012,.114,.187,0xa39074,M.STONE)
  }
  for(let s of [-1,1])v.box(s*1.641,1.67,.049,.096,3.074,.142,pale,M.STONE)
  return
 }
 let u=k.sub(0,-.249)
 u.arch(0,.164,0,vault,3.088,0x5b5049,M.GLASS,18)
 pane(u,0,vault,.616,2.299,4,fenestration,23,l,.024,1.883,.066)
 u.box(0,.324,.026,vault,.641,.092,0x944d32,M.BRICK)
 u.box(0,.624,.134,vault,.079,.288,0xac785e,M.TILE)
 if(l)for(let j=-3;j<=3;j++){
  let h=.93*Math.sqrt(1-j*j/16)
  u.box(vault*j/8,2.287+h*.5,.04,.044,h,.056,fenestration,M.METAL)
 }
 u.box(0,2.682,.047,2.963,.064,.061,fenestration,M.METAL)
 let R=rng(x+52)
 for(let s of [-1,1])bush(k,s*.724,.174,.434,.846,1.763,0x355638,R,l)
}
function birgeClark(b,l){
 let q=mission(b),h=8.425,w=28.592
 q.box(0,4.18,-11.417,w,8.36,18.658,pale,M.STUCCO)
 q.box(0,6.196,-1.103,w,4.536,2.111,pale,M.STUCCO)
 q.box(-6.954,1.976,-1.312,14.689,3.944,1.547,pale,M.STUCCO)
 q.box(6.824,3.845,-1.196,14.551,.224,1.931,0xd2b185,M.PLANK)
 for(let i=0;i<8;i++)q.box(.734+1.772*i,3.692,-1.183,.146,.197,1.897,0x533024,M.PLANK)
 q.box(7.42,.123,-.994,13.768,.068,2.122,0xc17e59,M.TILE)
 for(let x of bayX)gallery(q,x,l)
 let start=-w/2
 for(let [x,W] of [...bayX.map(x=>[x,vault]),[0,1.252]].sort((a,b)=>a[0]-b[0])){
  let end=x-W/2,a=(start+end)*.5
  q.box(a,1.979,-.203,end-start,3.958,.41,pale,M.STUCCO)
  if(abs(a)>2&&abs(a)<13){
   q.box(a,2.318,.026,end-start+.221,.143,.596,pale,M.STONE)
   lantern(q,a,2.84,.219,l,false,rail)
  }
  start=x+W/2
 }
 q.box((start+w/2)*.5,1.974,-.204,w/2-start,3.948,.411,pale,M.STUCCO)
 q.box(0,3.194,-.181,1.284,1.54,.421,pale,M.STUCCO)
 door(q,0,-.389,1.244,2.477,aged,l,'',false,23,true,1.711)
 for(let x of [-.812,.812]){
  q.box(x,1.213,.071,.317,2.317,.252,0xeddbc0,M.TRAVERTINE)
  q.box(x,2.359,.091,.439,.145,.309,stone,M.STONE)
  lantern(q,x*1.622,2.718,.253,l)
 }
 q.box(0,2.66,.111,2.091,.489,.226,0xbda278,M.TRAVERTINE)
 q.box(0,2.946,.113,2.343,.134,.407,0x8d7557,M.STONE)
 q.front(0,3.432,.074,.522,.659,0x464239,M.IRON)
 sign(q,0,2.694,.233,1.797,.122,'CITY HALL',0x695138,'Fraunces',680,8)
 for(let i=-1;i<2;i++)q.box(.142*i,3.434,.101,.022,.711,.036,iron,M.METAL)
 if(l)for(let i=0;i<7;i++)q.box(.536+2.082*i,3.914,-.031,.187,.131,.131,aged,M.PLANK)
 for(let x of [-11.875,-7.901,-3.954,0,3.954,7.914,11.899]){
  let full=abs(x)>11||!x,w=full?1.281:1.536,b=full?4.579:5.151,t=6.841
  casement(q.sub(x,.028,0,b),l,w,t-b)
  q.box(x,b-.042,.055,w+.154,.082,.174,pale,M.TRAVERTINE)
  if(full&&x)terraceRail(q.sub(x,0),l,2.478)
  if(l)for(let s of [-1,1])q.box(x+s*(w/2+.085),(b+t)/2,-.008,.094,t-b+.216,.119,0xdecbb1,M.STUCCO)
 }
 terraceRail(q,l,9.682)
 let south=q.sub(-14.339,-10.402,pi/2),north=q.sub(14.377,-10.402,-pi/2)
 for(let x of [-8.134,-5.383,-1.727,1.023,5.864,8.103]){
  for(let y of [1.396,5.256])casement(south.sub(x,.033,0,y),l,1.173,1.618)
 }
 for(let x of [-7.658,-3.441,3.524,7.544])casement(north.sub(x,.028,0,5.244),l,1.452,1.627)
 bracket(q,l,w,8.196,.967,.456,aged,.102)
 missionHip(q.sub(0,-10.373),l,30.596,22.029,h,1.892,2.904,4.233)
 q.box(0,10.901,-10.683,5.712,2.872,5.889,apricot,M.STUCCO)
 q.box(0,12.391,-10.683,5.871,.143,6.024,0x9f5441,M.STONE)
}
const coffee=b=>new Frame(b,157.696,-81.676,-pi/2)
function redwood(b,l){
 let q=coffee(b)
 q.box(0,1.94,-9.047,9.604,3.936,18.094,pale,M.STUCCO,59)
 missionHip(q.sub(0,-9.018),l,10.748,19.762,4.031,1.766)
 for(let [a,x] of [[-1,-2.096],[1,1.906]]){
  let v=q.sub(x,.083)
  pane(v,0,a<0?3.229:2.529,.294,3.063,2,0x322f2b,a<0?50:23,l,0,2.266,.091)
  if(a<0){
   v.disk(0,1.82,.096,.521,.521,0xf1e7d5,M.MATTE,27)
   sign(v,0,1.82,.102,.881,.238,'Redwood',green,'Fraunces',550)
  }else{
   sign(v,0,1.95,.117,2.233,.483,'Redwood',0x5ae872,'Script',432,1,true)
   sign(v,.584,1.549,.118,.981,.424,'Café',0x78f988,'Script',436,1,true)
  }
 }
 let v=q.sub(4.856,-8.84,-pi/2)
 let t=v.sub(.022,-.236)
 room(t,17.919,3.437,8.643,0xebdcbd,0xbb9569,pale,.145)
 v.box(0,3.473,-.018,17.982,1.002,.192,pale,M.STUCCO)
 v.box(0,.37,-.018,17.982,.586,.192,pale,M.STUCCO)
 for(let i=0;i<5;i++){
  let x=-6.913+i*3.419
  glazing(v,x,2.691,.637,2.978,2,aged,l,-.068,2.385,.056,.448)
  v.box(x,.631,.014,2.941,.062,.307,stone,M.STONE)
  if(i<4)v.box(x+1.706,1.813,-.022,.739,2.411,.159,pale,M.STUCCO)
 }
 for(let x of [-8.59,8.505])v.box(x,1.883,-.014,x<0?.648:1.046,2.27,.181,pale,M.STUCCO)
 counter(t.sub(-2.572,-4.301),8.981,1.162,.831,0x754327,stone)
 if(l)for(let i=0;i<4;i++){
  let p=t.sub(7.044-i*3.342,-1.799,0,.15)
  p.box(0,.724,0,1.663,.076,.808,0xb47444,M.PLANK)
  for(let s of [-1,1]){
   p.box(s*.513,.341,0,.062,.682,.416,green,M.METAL)
   chair(p.sub(s*.425,-.631),l,oak,green)
   chair(p.sub(s*.425,.631,pi),l,oak,green)
   cups(p,l,s*.58,.771,.109)
  }
  pendants(t,l,7.044-i*3.342,-1.799,2.46,3.517,.872,2,0xc58459)
  menu(t,-5.679+i*2.127,2.297,-8.473,1.638,.896,'Redwood',l,oak,pale,green)
 }
 for(let x of [-4.185,-.043,3.938])lantern(q,x,2.752,.21,l)
 if(l)for(let x of [-3.872,-.214,3.616])pots(q,x,.536,rng(x*63),l,1.184)
 for(let x of [-3.876,-1.986]){
  let v=q.sub(x,1.297,0,.15)
  v.pole(0,0,0,.738,.064,bronze,M.METAL)
  v.pole(0,0,.693,.051,.414,0xb36d44,M.PLANK,.411,12)
  for(let s of [-1,1])chair(v.sub(s*.641,0,s*pi/2),l,0xb86a36,oak)
 }
}
function addition(b,l){
 let f=new Frame(b),trim=0x534c40,c=0xe8ddc6
 f.box(130.994,5.362,-74.494,14.193,10.724,24.214,c,M.STUCCO)
 f.box(134.861,4.377,-60.664,6.676,8.754,4.639,c,M.STUCCO)
 f.box(126.932,1.914,-56.531,7.127,3.83,13.127,0xd1b29a,M.STUCCO)
 missionHip(f.sub(130.977,-74.321),l,15.709,25.975,10.925,2.107,7.207,7.835)
 missionHip(f.sub(126.938,-56.316),l,7.963,13.615,3.658,.789)
 let g=f.sub(123.76,-74.439,pi/2)
 for(let x of [-10.807,-8.564,-6.371,-4.168,-1.962,.241,2.444]){
  casement(g.sub(x,.082,0,5.149),l,1.431,1.603,trim)
  if(x<1.042)pane(g,x,1.849,.642,3.368,2,trim,23,l,.083,2.465)
 }
 for(let y of [4.081,4.498,7.748])g.box(-5.006,y,.097,14.334,.173,.374,0xc6875b,M.STONE)
 let curtain=(q,w,n)=>{
  for(let k=0;k<3;k++)ribbon(q,l,w,.173+k*3.632,3.797+k*3.632,n,trim,0x869293,.729)
 }
 curtain(g.sub(8.134,.119),7.919,5)
 let north=f.sub(131.066,-86.647,pi)
 curtain(north,7.047,4)
 for(let x of [-5.146,5.143])for(let y of [.443,4.78,8.367])pane(north,x,2.567,y,y+1.993,2,trim,23,l,.047,y+1.447)
 ribbon(g.sub(-4.163,.098),l,15.736,8.281,10.383,9,trim)
 let a=f.sub(131.107,-62.215)
 curtain(a.sub(-2.741,.01),8.468,5)
 for(let x of [-4.678,-1.532])pane(a,x,2.846,.361,2.791,3,trim,23,l,.056)
 for(let x of [131.448,133.866,136.284])for(let y of [1.614,5.553])pane(f,x,1.433,y,y+1.641,2,trim,23,l,-58.234)
 f.box(133.948,1.701,-51.118,7.256,3.402,.231,pale,M.STUCCO)
 for(let j=0;j<16;j++)f.box(130.447+j*.474,3.716,-54.781,.103,.236,7.872,aged,M.PLANK)
 for(let z of [-57.901,-52.688])f.box(133.949,3.49,z,7.543,.22,.203,oak,M.PLANK)
}
export function avenidas(b,r,l){
 circle(b,l)
 birgeClark(b,l)
 redwood(b,l)
 addition(b,l)
}
export function avenidaWalls(g){
 let f=new Frame(null),q=mission(null)
 g.rect(q,0,-11.37,28.592,18.661)
 g.rect(q,-6.793,-.982,15.021,2.059)
 for(let x of [1.505,5.941,9.921,13.904])g.rect(q,x,-.205,x<3?1.586:.792,.423)
 for(let x of bayX)if(x<0)g.rect(q,x,.408,3.217,1.161)
 g.rect(f,148.644,-81.695,18.093,9.604)
 g.rect(coffee(null),-2.945,1.207,3.737,1.286)
 for(let x of [-.214,3.616])g.post(coffee(null),x,.536,.384)
 g.rect(f,130.994,-74.494,14.394,24.331)
 g.rect(f,129.703,-56.46,12.944,13.08)
 g.rect(f,134.22,-54.798,7.232,7.457)
 for(let [x,z] of globes)g.disc(x,z,.132)
 g.rect(f,124.992,-130.881,1.846,.141)
 g.rect(f,152.443,-99.729,.912,1.224)
 g.disc(116,-118,1.702)
 return true
}

