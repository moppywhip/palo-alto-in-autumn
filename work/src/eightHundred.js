// Paly's 800 / 850 two-storey block. The west wall is set back under
// a low skirt, while the service side has an open stair below the
// second floor. Geometry in school coordinates, metres.
import {M,pi,tint,rng,round,abs} from './palette.js'
import {campus,onCampus,schoolRect} from './schoolFrame.js'
import {slope} from './clay.js'
import {sign} from './atlas.js'
const cream=0xf1e1c6,buff=0xe1cbab,base=0xd2bf9e,metal=0x856451,glass=0x665e59,brown=0x755341
const tread=.312,risers=23,rise=.168,high=.139+risers*rise,bottom=-184.19
export function mathGrade(x,z){
 if(x< -293||x> -258||z<1070||z>1105)return null
 const [u,v]=onCampus(x,z)
 if(u<94.94||u>97.203||v>bottom||v<bottom-tread*risers-2.27)return null
 return Math.min(high,.139+rise*Math.ceil((bottom-v)/tread))
}
function stairs(f,l,g){
 const left=94.968,right=97.163,len=risers*tread
 const end=bottom-len,landing=2.17,t=(left+right)/2
 if(g){
  schoolRect(g,left-.162,end-landing,left,bottom)
  schoolRect(g,right,end-landing,right+.119,bottom)
  schoolRect(g,left,end-landing-.265,right,end-landing)
  return
 }
 f.box(t,high/2,end-landing*.5,2.285,high,landing,cream,M.CONCRETE,31)
 for(let i=0;i<risers;i++){
  const z=bottom-(i+.5)*tread,h=.139+(i+1)*rise
  f.box(t,h*.5,z,2.234,h,tread+.0001,buff,M.CONCRETE,31)
  if(l>1)f.box(t,h,z+.123,2.197,.012,.049,0x766653,M.METAL)
 }
 for(let x of [left,right]){
  f.beam([x,.118,bottom+.142],[x,high-.071,end-.121],.459,.149,brown,M.METAL)
  const R=0x896251
  for(let dh of [.156,1.103]){
   f.beam([x,dh+.213,bottom],[x,dh+high,end],.057,.064,R,M.METAL)
   f.box(x,dh+high,end-1.1,.058,.051,2.29,R,M.METAL)
  }
  for(let j=0;j<=risers;j++){
   let z=bottom-j*tread,h=.212+j*(high-.214)/risers
   let a=j%4===0?.051:.027
   f.box(x,h+.59,z,a,1.094,a,R,M.METAL)
   if(l>1)for(let s of [1,2])if(j<risers)f.box(x,h+.621+s*.049,z-s*.104,.011,.919,.011,R,M.METAL)
  }
  for(let i=0;i<15;i++)f.box(x,high+.61,end-i*.149,.03,1.076,.03,R,M.METAL)
 }
 f.box(t,high+1.768,end-2.265,2.598,4.051,.218,cream,M.STUCCO)
 gate(f.sub(t,end-2.134,0,high),l,'850',true)
}
function gate(p,l,k,glazed=false){
 p.box(0,1.473,0,1.385,2.84,.131,brown,M.METAL)
 p.front(0,1.187,.071,1.267,2.277,0x9b7b65,M.METAL)
 p.front(0,2.623,.072,1.295,.457,glass,M.GLASS)
 p.box(0,3.368,.071,.526,.133,.243,0x514138,M.METAL)
 p.front(0,3.37,.198,.422,.076,0xffefc6,M.GLOW)
 if(!l)return
 p.box(.446,1.033,.137,.268,.041,.046,0xb1ab9f,M.CHROME)
 p.box(.522,1.05,.092,.046,.169,.036,0xb1ab9f,M.CHROME)
 if(glazed)p.front(0,1.632,.078,.972,1.078,0x807d76,M.GLASS)
 p.box(.948,1.607,.098,.386,.255,.064,0x775a4a,M.METAL)
 sign(p,.948,1.604,.135,.319,.132,k,0xffe7bf,'Sans',610)
}
function shade(q,x,y,w,l,n=5){
 q.box(x,y,.325,w,.084,.747,metal,M.METAL)
 if(!l)return
 for(let j=0;j<5;j++)q.box(x,y+.062,.115+j*.14,w,.086,.061,0x9f6442,M.METAL)
 for(let j=0;j<=n;j++){
  const a=x+(j/n-.5)*(w-.477)
  q.box(a,y-.052,.451,.053,.127,.889,0x814b36,M.METAL)
  q.beam([a,y+.464,.026],[a,y,.871],.027,.027,0x97634b,M.METAL)
 }
}
function bay(q,x,y,w,h,l,n=4){
 const c=q.sub(x,0,0,y),a=w/n
 c.box(0,0,.017,w+.116,h+.129,.073,buff,M.STUCCO,31)
 c.box(0,0,.054,w,h,.092,metal,M.METAL,31)
 c.box(0,-h*.5,.087,w+.128,.09,.21,cream,M.STUCCO,31)
 for(let i=0;i<n;i++){
  let X=(i+.5-n*.5)*a
  c.front(X,0,.107,a-.109,h-.135,glass,M.GLASS)
  if(l){
   c.box(X,h*.195,.115,a,.049,.039,brown,M.METAL,31)
   if(i)c.box(X-a/2,0,.138,.094,h+.138,.237,cream,M.STUCCO,31)
  }
 }
}
function fountain(q,l){
 const inox=0xb9b6a6
 q.box(-.194,1.242,0,.464,.782,.149,0x776453,M.METAL)
 for(let i of [-1,1]){
  let x=.252*i,h=.967+i*.104
  q.box(x,h-.161,.123,.393,.403,.312,0x968c81,M.METAL)
  q.box(x,h,.237,.463,.121,.55,inox,M.CHROME)
  if(l){
   q.box(x,h-.012,.517,.268,.037,.023,0x373631,M.METAL)
   q.pole(x-.126,.166,h+.023,.145,.024,inox,M.CHROME,.027,8)
   q.ball(x,h+.042,.269,.143,0x6a615a,M.METAL,.032,.193)
  }
 }
}

function westGate(f,l,g){
 for(let sign of [-1,1]){
  const q=f.sub(56.559,-180.533+sign*3.274)
  if(g){g.rect(q,0,0,.718,.718,.065);continue}
  q.box(0,2.612,0,.719,5.233,.713,cream,M.STUCCO,31)
  q.box(0,.251,0,.788,.348,.788,base,M.CONCRETE,31)
  q.box(0,4.967,0,.791,.508,.804,buff,M.STUCCO)
 }
 const q=f.sub(53.71,-179.306,pi/4)
 if(g){
  g.rect(q,0,-4.263,8.231,.719,.068)
  g.rect(f,50.733,-186.39,7.189,2.086,.088)
  return
 }
 f.box(50.733,2.906,-186.39,7.189,5.814,2.086,cream,M.STUCCO,31)
 const west=f.sub(50.627,-185.34)
 bay(west,0,1.953,5.914,2.32,l,5)
 shade(west,0,3.157,6.336,l,3)
 f.box(56.411,4.341,-187.419,5.832,8.641,4.881,buff,M.STUCCO)
 f.box(57.34,3.031,-185.394,5.622,5.831,3.113,cream,M.STUCCO)
 q.box(0,3.175,-4.263,8.257,6.334,.719,cream,M.STUCCO)
 let s=q.sub(0,-3.844,0,.136)
 for(let side of [-1,1]){
  gate(s.sub(side*.72,0),l,'800',true)
  bay(s,side*2.326,1.771,1.586,2.153,l,2)
 }
 s.box(0,3.836,.055,4.311,.597,.166,0x876044,M.PLANK)
 sign(s,0,3.818,.151,2.621,.362,'800',0xffe4bb,'Sans',660,14)
}
function south(f,l){
 let t=f.sub(0,-176.451)
 for(let j=0;j<4;j++){
  let x=66.802+8.421*j
  bay(t,x,5.988,6.878,2.249,l,6)
  shade(t,x,7.162,7.32,l,3)
  if(j===0||j===2){
   bay(t,x,1.946,6.655,2.118,l,5)
   shade(t,x,3.134,7.198,l)
  }else if(j===1){
   for(let m of [-1,1]){
    let u=t.sub(x+2.628*m,.075,0,.143)
    u.box(0,1.383,.012,2.431,3.25,.089,buff,M.STUCCO,31)
    for(let s of [-1,1])u.box(s*1.217,1.515,.213,.177,3.167,.532,cream,M.STUCCO,31)
    u.box(0,3.073,.224,2.613,.169,.505,cream,M.STUCCO,31)
    gate(u.sub(0,.089),l,m===-1?'811':'810')
   }
   fountain(t.sub(x,.182),l)
  }else{
   louver(t,x,1.897,7.463,2.951,l)
  }
  const p=t.sub(x-4.198,.077)
  p.box(0,4.286,.031,.362,8.335,.281,cream,M.STUCCO)
  if(l&&j%2===1){
   p.pole(.242,.146,.146,7.838,.069,0xe9dabc,M.METAL)
   for(let y of [.711,3.367,5.63])p.pole(.242,.146,y,.081,.08,0xdcc8af,M.METAL)
  }
 }
 t.box(77.445,4.268,.075,38.526,.186,.236,buff,M.STUCCO)
 t.box(77.445,.323,.097,38.505,.442,.232,base,M.STUCCO)
 if(l)for(let i=1;i<6;i++)t.front(77.45,1.368*i,.012,38.53,.014,0xbba787,M.STUCCO)
}
function louver(q,x,y,w,h,l){
 q.box(x,y,.016,w,h,.061,0x594a3d,M.METAL)
 if(l){
  const n=round(h/.144)
  for(let i=1;i<n;i++)q.box(x,y+(i/n-.5)*h,.069,w,.058,.132,0x976542,M.METAL,31)
  for(let j=0;j<5;j++)q.box(x+(j/4-.5)*w,y,.078,.059,h,.133,metal,M.METAL)
 }
}
function upperSides(f,l){
 // Tall windows and counterflashing around the outward facing classrooms.
 for(let [x,z,a,n,h,s] of [[47.169,-204.661,pi/2,4,5.395,7.819],[70.664,-227.43,pi,6,5.82,7.269],[96.725,-207.483,-pi/2,4,5.91,8.15]]){
  const q=f.sub(x,z,a)
  for(let j=0;j<n;j++){
   let u=(j+.5-.5*n)*s,w=s-1.498
   if(a!==-pi/2||j!==0){
    bay(q,u,h,w,2.071,l,5)
    if(a!==pi)shade(q,u,h+1.033,w+.532,l,3)
   }else louver(q,u,h,w,2.136,l)
   if(a===-pi/2&&j<=1)louver(q,u,1.813,w,2.859,l)
   else if(j!==1||a===pi)bay(q,u,1.869,w,2.036,l,4)
   else gate(q.sub(u,.088,0,.143),l,a===pi/2?'803':'807',true)
   if(l){
    q.box(u-s*.5,3.568,.056,.249,6.842,.129,cream,M.STUCCO)
    q.box(u,4.07,.047,s,.161,.212,buff,M.STUCCO,31)
   }
  }
 }
}
function westCanopy(f,l,g){
 for(let x of [50.611,53.743]){
  if(g){g.rect(f,x,-173.391,.593,.592,.091);continue}
  f.box(x,1.604,-173.391,.566,3.199,.567,cream,M.STUCCO)
  f.box(x,.286,-173.391,.635,.296,.636,base,M.STUCCO)
  f.box(x,3.084,-173.396,.694,.274,.694,buff,M.STUCCO)
  f.box(x,3.299,-175.419,.219,.343,14.141,brown,M.PLANK)
 }
 if(g)return
 f.box(52.169,3.523,-175.418,4.866,.221,14.226,0x9b765b,M.PLANK)
 f.flat(52.169,3.643,-175.42,4.79,14.197,0xc6b896,M.GRAVEL)
 if(l)for(let k=0;k<31;k++)f.box(52.169,3.417,-168.45-k*.459,4.923,.187,.113,0xb38055,M.PLANK)
}
export function eightHundred(b,l,g=null){
 const f=campus(b)
 westGate(f,l,g)
 westCanopy(f,l,g)
 stairs(f,l,g)
 for(let [x,z,X,Z,y,Y] of [
  [47.169,-227.43,60.13,-186.994,0,7.29],
  [60.109,-227.43,94.739,-176.451,0,7.834],
  [94.717,-223.691,96.725,-194.22,0,7.697],
  [96.61,-194.504,97.011,-193.419,0,7.733],
  [58.46,-187.336,94.74,-176.451,0,8.018],
  [94.721,-194.344,97.06,-176.451,7.907,8.228],
  [94.714,-182.436,96.719,-176.451,0,8.018],
  [58.01,-187.07,63.69,-176.891,0,6.262],
  [61.807,-187.062,94.827,-185.744,7.74,9.821],
  [53.872,-224.17,55.701,-182.865,7.28,9.585],
  [66.965,-220.612,90.061,-197.541,7.725,9.489]
 ]){
  if(g){if(y<1)schoolRect(g,x,z,X,Z,.112);continue}
  f.box(.5*(x+X),.5*(Y+y),.5*(z+Z),X-x,Y-y,Z-z,y===7.725?0xbbad91:cream,M.STUCCO)
 }
 if(g){
  schoolRect(g,94.731,-184.203,94.99,-182.138)
  schoolRect(g,96.738,-183.794,97.279,-183.21)
  for(let x of [72.61,77.86])schoolRect(g,x-1.3,-176.463,x+1.28,-175.913)
  return
 }
 f.box(94.82,2.371,-187.189,.321,4.748,11.764,cream,M.STUCCO)
 f.box(97.018,1.945,-183.56,.537,3.893,.547,cream,M.STUCCO)
 f.box(95.913,7.098,-188.133,2.741,1.762,12.157,cream,M.STUCCO)
 f.box(96.883,6.57,-186.749,.502,2.619,11.587,buff,M.STUCCO)
 for(let z of [-184.581,-188.36,-192.808])f.pole(96.044,z,6.171,.067,.201,0xffe1ac,M.GLOW,.193,11)
 f.box(95.934,3.929,-183.171,2.759,.476,1.671,cream,M.STUCCO)
 if(l)f.pole(95.974,-183.166,3.666,.05,.204,0xf3d4a4,M.GLOW,.204,13)
 f.box(96.796,5.915,-190.665,.312,3.829,6.793,cream,M.STUCCO)
 const t=f.sub(96.983,-190.616,-pi/2)
 louver(t,0,5.949,5.639,2.202,l)
 // Long, sloping tiled eaves over the four distinct roof heights.
 slope(f,45.093,-226.73,56.198,-226.73,7.078,10.035,41.962,-1,l)
 const s=f.sub(97.625,-174.916,-pi/2)
 slope(s,0,-36.284,10.667,-36.284,7.314,9.969,36.514,-1,l)
 slope(s,0,-39.307,11.451,-39.307,9.764,11.708,3.216,-1,l)
 f.box(59.83,8.376,-180.617,2.992,3.172,10.84,cream,M.STUCCO)
 f.box(59.445,6.704,-189.865,6.692,2.015,2.667,buff,M.STUCCO)
 f.box(76.762,7.949,-205.043,41.952,.181,46.733,0xcac2ae,M.GRAVEL)
 f.box(97.516,7.719,-208.946,1.735,.229,30.691,cream,M.STUCCO)
 let p=f.sub(52.086,-181.383,pi/4)
 const a=p.sub(8.728,0,-pi/2)
 slope(a,0,-16.87,7.838,-16.87,5.481,7.379,16.991,-1,l)
 f.box(52.825,5.202,-186.526,11.426,.514,.561,buff,M.STUCCO)
 upperSides(f,l)
 south(f,l)
}

