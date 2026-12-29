import {pi,cos,sin,rng,M} from './palette.js'
import {bay541,row541,box541,benchX,high541,bar541,fronts541} from './proPlan.js'
import {cushion} from './graduateCraft.js'

const liquorice=0x292525,oak=0x815139,leather=0xae7054,ivory=0xe8d4ba,feet=0x2e2825
const salt=0xf2efde
// Facing forward is local +Z. The carved back curves to meet two
// slim uprights. At the skybox tables the foot rail is part of the chair.
function perch(f,l,high){
 const y=high?.749:.463,d=high?.431:.412
 f.box(0,y-.045,0,d,.063,d,high?liquorice:oak,high?M.FABRIC:M.MAPLE)
 if(!l){
  f.box(0,y+.221,-.192,.444,.094,.079,oak,M.MAPLE)
  return
 }
 for(let s of [-1,1]){
  f.beam([s*.206,.008,.195],[s*.178,y-.073,.145],.024,.025,feet,M.METAL)
  f.beam([s*.213,.008,-.201],[s*.155,y+.231,-.198],.023,.027,feet,M.METAL)
  if(high)f.box(s*.192,.285,-.011,.017,.024,.375,feet,M.METAL)
  if(l===2)f.box(s*.17,y-.083,0,.021,.033,.376,feet,M.METAL)
 }
 if(high)f.box(0,.344,.172,.43,.024,.021,0x785e47,M.CHROME)
 const p=a=>[.274*sin(a),y+.268,-.289*cos(a)+.022]
 const n=l===2?9:5,r=high?1.27:1.007
 for(let j=0;j<n;j++){
  const a=p((j*2/n-1)*r),b=p(((j+1)*2/n-1)*r)
  f.beam(a,b,high?.083:.148,.041,high?0x9a6540:oak,M.MAPLE)
 }
}
function bench(f,l,w,edge=false){
 const z=-.24,H=edge?1.031:1.063
 f.box(0,.21,0,w,.303,.565,0x8d6548,M.MAPLE)
 f.box(0,.238,z,w,.391,.129,leather,M.FABRIC)
 cushion(f,0,.319,.042,w-.005,.153,.551,ivory,l,.268)
 cushion(f,0,.39,z,w-.009,H-.39,.166,leather,l,.252)
 if(!l)return
 f.box(0,.064,0,w,.127,.476,0x69412a,M.MAPLE)
 f.box(0,.353,.306,w-.08,.009,.019,0xd2bda6,M.FABRIC)
 f.box(0,H-.063,z+.085,w-.093,.008,.014,0xb98769,M.FABRIC)
 for(let s of [-1,1])f.box(s*(w*.5-.038),.746,z+.079,.006,.488,.015,0xd19a72,M.FABRIC)
}
function drink(f,x,z,k){
 const t=k%3,h=t===0?.146:t===1?.126:.099,a=t===1?.041:.033,b=t===2?.047:.042
 f.pole(x,z,0,.012,a+.002,0xcecccc,M.CHROME,a,7)
 f.pole(x,z,.011,h*.83,a,t===0?0xd88934:t===1?0x889599:0xa54121,M.METAL,b,7)
 f.pole(x,z,h*.83,.016,b+.001,t===0?0xf9ebcc:0xb3b4a9,M.CHROME,b,8)
 f.pole(x,z,h*.83+.017,.002,b-.006,t===0?0xefd7ae:t===1?0xc8ced2:0x702719,M.MATTE,b-.005,7)
 if(t===2){
  f.pipe([x,.077,z+.021],[x+.054,.203,z+.041],.003,0x49322b,M.MATTE)
  f.ball(x-.021,h+.003,z,.021,0x98ab4c,M.MATTE,.014,.009,6)
 }
}
function place(f,l,k){
 const R=rng(14691+k),type=k%3
 if(l!==2)return
 // Flatbread on a board, chips, and a basket of hot wings. The service
 // diameter is shared so that the plates clear wrists on the short ends.
 if(type===0){
  f.box(0,.013,0,.314,.022,.235,0x80502e,M.MAPLE)
  f.box(.159,.012,0,.119,.021,.07,0x80502e,M.MAPLE)
  for(let j of [-1,0,1]){
   let q=f.sub(j*.09,j===0?.009:0,.018*j)
   q.box(0,.034,0,.086,.021,.182,0xd49147,M.MATTE)
   q.box(0,.048,0,.078,.009,.171,0xd39642,M.MATTE)
   for(let i=0;i<8;i++){
    q.pole(R.b(-.031,.031),R.b(-.079,.079),.051,.006,R.b(.009,.02),R.pick([0xe3bd72,0x9c3f1f,0x57832a,0xffd594]),M.MATTE,.016,5)
   }
  }
 }else{
  f.pole(0,0,.003,.039,.107,0xf4edd9,M.MATTE,.146,14)
  f.pole(0,0,.043,.002,.134,type===1?0xa9531d:0xbe7b3c,M.MATTE,.139,14)
  for(let i=0;i<9;i++){
   let q=f.sub(0,0,i*2.36),z=.034+.009*i,y=.046+.005*(9-i)
   if(type===1){
    q.ball(.012,y,z,.053,0xa34722,M.MATTE,.022,.026,6)
    q.pipe([.033,y,z],[.073,y+.015,z],.014,0xf3ce97,M.MATTE,.008,5)
   }else{
    q.b.tri(q.p(-.043,y,z),q.p(.013,y+.002,z+.04),q.p(.043,y+.04,z-.018),R.pick([0xffc46a,0xde9234,0xebae48]),M.MATTE)
   }
  }
  f.pole(.043,0,.075,.031,.036,0xe8e1d4,M.MATTE,.038,9)
  f.pole(.043,0,.107,.003,.032,type===1?0xd8d1b4:0x81a64f,M.MATTE,.033,8)
  for(let j=0;j<3;j++)f.box(-.017+j*.017,.091,.067+j*.005,.014,.017,.082,0x9bac57,M.MATTE)
 }
}
function slab(f,l,w,d,y,n=1){
 f.box(0,y-.033,0,w,.063,d,y>1?0x915e39:0x97613e,M.MAPLE)
 if(!l)return
 for(let j=0;j<n;j++){
  let u=w*((j+.5)/n-.5)
  f.pole(u,0,.007,.034,.243,feet,M.METAL,.22,9)
  f.pole(u,0,.04,y-.137,.037,feet,M.METAL,.036,7)
  f.pole(u,0,y-.118,.059,.104,feet,M.METAL,.16,7)
 }
 f.box(0,y-.021,d*.5,w-.003,.009,.005,0xb47e59,M.MAPLE)
}
function mat(f,l,n,meal=true){
 if(l!==2)return
 const y=.759,v=f.sub(0,0,0,y)
 for(let s of [-1,1]){
  const q=v.sub(0,.15*s,s<0?pi:0)
  if(meal||s>0)drink(q,-.216,.031,n+(s+1)/2)
  q.box(.205,.006,.031,.081,.009,.158,salt,M.FABRIC)
  q.box(.202,.012,.022,.012,.008,.151,0xb5b9b5,M.CHROME)
 }
 if(meal)place(v,l,n)
}
function two(f,l,n,meal=true){
 slab(f,l,.731,.667,.759)
 mat(f,l,n,meal)
}
function longTable(f,l,k){
 // Four per side and two at the aisle end of the outer tables.
 slab(f,l,2.903,.934,1.071,3)
 const v=f.sub(0,0,0,1.071)
 for(let s of [-1,1]){
  for(let j=0;j<4;j++){
   const x=(j-1.5)*.743
   perch(f.sub(x,.919*s,s>0?pi:0),l,true)
   if(l===2){
    if(k!==1&&j!==0)drink(v,x-.184,.279*s,k+j+2)
    v.box(x+.279,.011,s*.197,.089,.021,.146,salt,M.FABRIC)
   }
  }
  if(k!==1)perch(f.sub(-1.887,.281*s,-pi/2),l,true)
 }
 if(l===2){
  if(k!==1)place(v.sub(.297,.056,.177),l,k+1)
  v.box(.993,.084,0,.188,.172,.063,0x513629,M.MAPLE)
  for(let u of [-.057,.057])v.pole(u-.643,0,0,.129,.033,u<0?0xb45324:0xb58c43,M.METAL)
 }
}
export function furnishings(f,l){
 for(let [j,u] of bay541.entries()){
  const a=f.sub(u,-.49,pi)
  bench(a,l,j===4||j===3?1.579:1.208,true)
  const q=f.sub(u,-1.121)
  two(q,l,j+73,j!==0&&j!==3)
  perch(q.sub(0,-.691),l,false)
 }
 // Ends of the front seats sweep toward the room with narrow raised
 // welted panels instead of a square return against the glass.
 for(let [u,s] of [[-4.58,-1],[-1.074,1],[1.371,-1],[4.499,1]]){
  for(let j=0;j<5;j++){
   const a=s*(j+.5)*.249,r=.472
   const t=f.sub(u+r*sin(a),-.707+r*cos(a),pi-a)
   t.box(0,.674,0,.132,.713,.112,leather,M.FABRIC)
  }
 }
 for(let [j,d] of row541.entries()){
  let q=f.sub(-3.989,-d,-pi/2)
  bench(q.sub(0,-.628),l,1.536)
  two(q,l,61+j,j===1||j===2||j===4||j===6)
  perch(q.sub(0,.564,pi),l,false)
 }
 for(let [j,d] of box541.entries()){
  const q=f.sub(benchX,-d)
  for(let s of [-1,1])bench(q.sub(0,s*.601,s>0?pi:0),l,1.545)
  slab(q,l,1.494,.718,.759,2)
  for(let i of [-1,1])mat(q.sub(i*.36,0),l,j*4+i+51,j===2||j!==1&&i===1)
 }
 for(let [k,d] of high541.entries())longTable(f.sub(8.853,-d),l,k)
 for(let [i,d] of bar541.entries()){
  perch(f.sub(1.039,-d,-pi/2),l,true)
  if(l===2&&[0,1,3,6,7].includes(i))drink(f.sub(1.679,-d,0,1.071),.102,.187,i)
 }
 for(let u of fronts541)perch(f.sub(u,-3.638,pi),l,true)
 for(let u of [6.666,8.031])perch(f.sub(u,-1.361,pi),l,true)
 for(let u of [6.662,8.011]){
  let q=f.sub(u,-.613)
  q.pole(0,0,0,1.054,.048,feet,M.METAL)
  q.pole(0,0,1.023,.048,.328,oak,M.MAPLE,.326,l?17:8)
 }
}
