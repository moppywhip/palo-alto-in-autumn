// Exterior-only views behind the glass. The covered Chipotle corner
// has a cable railing, steel tables and a kitchen visible farther in.
// The former mattress showroom on Sheridan is quiet and unstaffed.
import {M,pi,rng,sin,cos} from './palette.js'
import {sign} from './atlas.js'
import {span} from './willowApproachCraft.js'
import {glass} from './display.js'
const steel=0x868985,slate=0x41413b,paper=0xf5f0e7

export function rail(f,l,x,z,X,Z,y=.155){
 const p=span(f,x,z,X,Z),n=Math.ceil(p.len/2.151)
 p.box(0,y+.923,0,p.len+.059,.057,.081,steel,M.METAL)
 for(let i=0;i<=n;i++)p.box(-p.len*.5+i*p.len/n,y+.468,0,.065,.942,.063,steel,M.METAL,15)
 for(let j=0;j<7;j++){
  const h=y+.115+j*.113
  if(l===2)p.pipe([-p.len/2,h,0],[p.len/2,h,0],.006,steel,M.CHROME,.006,5,false)
  else if(l||j%2===0)p.box(0,h,0,p.len,.014,.014,steel,M.METAL,15)
 }
}
function table(q,l,outside){
 const sheet=outside?steel:0xd6ae7c
 q.pole(0,0,.006,.045,.226,slate,M.METAL,.196,9)
 q.pole(0,0,.039,.693,.048,slate,M.METAL,.046,7,false)
 q.box(0,.739,0,.793,.05,.684,steel,M.METAL)
 if(!outside&&l){
  q.box(.237,.839,-.183,.204,.152,.104,steel,M.METAL)
  q.box(.239,.921,-.176,.174,.038,.039,paper,M.MATTE)
 }
 for(let s of [-1,1]){
  const p=q.sub(0,s*.667,s>0?0:pi)
  p.box(0,.436,0,.433,.039,.408,sheet,outside?M.METAL:M.PLANK)
  for(let d of [-1,1]){
   p.pipe([d*.206,0,-.196],[d*.177,.431,-.167],.021,steel,M.METAL,.022,6,false)
   p.pipe([d*.211,0,.203],[d*.186,.882,.232],.019,steel,M.METAL,.018,6)
  }
  p.box(0,.791,.234,.416,.173,.026,sheet,outside?M.METAL:M.PLANK)
  if(l&&outside)for(let j=-2;j<=2;j++)p.box(j*.079,.786,.249,.01,.122,.005,slate,M.MATTE,3)
 }
}
function prep(q,l){
 // Ordered from the stainless steam well toward a brown paper pickup bag.
 q.box(0,.681,0,6.693,1.017,.971,0x526269,M.FLUTED_METAL,15)
 q.box(0,1.184,0,6.725,.102,1.089,steel,M.METAL,31)
 for(let i=0;i<6;i++){
  const x=(i-2.5)*.924
  q.box(x,1.495,.326,.024,.563,.041,steel,M.CHROME,15)
 }
 if(l){
  glass(q,-.486,5.491,1.241,1.696,.301,.319)
  for(let i=0;i<9;i++){
   const p=q.sub(-2.802+i*.481,-.017)
   p.box(0,1.244,0,.431,.062,.427,steel,M.METAL)
   p.flat(0,1.281,0,.354,.351,[0xf5dfaa,0x693d27,0xa47a45,0x536e23,0x903b22][i%5],M.MATTE)
   p.pipe([0,1.265,0],[.153,1.454,-.079],.011,0x565138,M.METAL,.012,5)
  }
  for(let x of [2.463,3.008]){
   q.box(x,1.446,.043,.373,.442,.237,0xbf9865,M.MATTE,15)
   q.box(x,1.656,.044,.359,.027,.232,0x775233,M.MATTE,31)
   q.disk(x,1.428,.161,.081,.014,0x963f23,M.MATTE,10)
  }
 }
 q.front(0,1.711,-2.727,7.716,3.073,0x8b8175,M.FLUTED_METAL)
 for(let [i,label]of ['BURRITOS','BOWLS','TACOS','SALADS'].entries()){
  const p=q.sub((i-1.5)*1.261,-.966)
  p.box(0,2.603,0,1.202,.877,.106,0x432d24,M.METAL)
  sign(p,0,2.836,.061,.892,.131,label,paper,'Sans',725,3)
  if(l)for(let h=0;h<5;h++)p.front(-.187,2.688-.087*h,.07,.594-(h%2)*.18,.029,paper,M.MATTE)
 }
}
function restaurant(p,l){
 for(let x of [1.872,3.763])table(p.sub(x,2.397,.049,.155),l,true)
 // The floor is a single continuous L behind the two window banks.
 p.flat(6.238,.163,9.679,11.873,8.558,0x807973,M.CONCRETE)
 p.flat(9.091,.161,3.119,7.371,5.653,0x938574,M.CONCRETE)
 p.flat(3.478,.167,5.104,4.72,2.171,0x8b806e,M.CONCRETE)
 p.sub(0,0,pi).front(-7.202,1.644,-14.013,13.725,3.105,0x8e6745,M.PLANK)
 p.sub(11.882,5.064,pi/2).front(0,1.623,-.01,10.236,3.145,0x965d37,M.BRICK)
 if(!l)return
 prep(p.sub(9.581,8.361,pi/2),l)
 for(let [x,z,a]of [[1.594,8.713,0],[1.577,10.754,0],[4.085,8.691,pi/2],[4.096,10.827,pi/2],[6.473,3.452,0],[9.633,2.949,0]]){
  const q=p.sub(x,z,a,.166)
  table(q,l,false)
  q.pole(0,0,2.214,.841,.012,slate,M.METAL,.012,5,false)
  q.pole(0,0,2.083,.158,.192,0x625646,M.METAL,.114,9)
  q.pole(0,0,2.074,.014,.159,0xffdb94,M.GLOW,.162,8)
 }
}
function showroom(p,l){
 p.flat(5.111,.462,22.693,9.619,14.533,0x817a71,M.FABRIC)
 p.flat(5.976,.466,31.219,9.624,2.846,0x8f877f,M.FABRIC)
 p.front(4.83,1.748,15.491,9.811,2.894,0xb2aca3,M.STUCCO)
 p.sub(8.541,23.628,pi/2).front(0,1.714,0,16.266,2.899,0x968a85,M.STUCCO)
 p.sub(0,0,pi).front(-4.391,1.749,-30.191,7.116,2.864,0x8d9192,M.STUCCO)
 if(!l)return
 // Low wall tracks and leftover shelf standards are visible through
 // the vacant bay. The outside lettering was gone by October 2025.
 for(let i=0;i<9;i++){
  const z=16.681+i*1.681
  p.box(8.493,1.829,z,.043,2.337,.047,steel,M.METAL,3)
  if(i%2===0)p.box(4.276,3.148,z,1.13,.081,.46,0x99978e,M.METAL,47)
 }
 for(let z of [18.411,23.667,28.951]){
  p.box(4.627,.47,z,4.467,.009,.018,0xa49a8b,M.MATTE,31)
  p.box(2.445,.468,z-1.404,.015,.011,2.758,0x6d655d,M.MATTE,31)
 }
}
function creepers(p,l){
 const side=p.sub(.004,13.481,pi/2)
 side.flat(0,.157,.358,3.221,.656,0x815f3f,M.SOIL)
 const r=rng(14312)
 if(!l)return
 for(let i=0;i<12;i++){
  const x=r.b(-1.351,1.448)
  let prev=[x,.159,.134]
  for(let j=1;j<=8;j++){
   const next=[x+.262*sin(j*.919+i),.677*j,.104+.023*cos(j*.813+i)]
   side.pipe(prev,next,.023-j*.0019,0x745339,M.MATTE,.016,5,false)
   if(j>2)for(let k=0;k<4;k++){
    const s=(i+k)%2===0?1:-1
    side.ball(next[0]+s*r.b(.019,.134),next[1]+r.b(-.152,.174),next[2]+.037,
      r.b(.047,.122),r.pick([0x7c612d,0xbb7427,0x7f3a23,0x737932]),M.LEAF,.091,.043,5)
   }
   prev=next
  }
 }
}
export function retailFittings(p,l){
 restaurant(p,l)
 showroom(p,l)
 creepers(p,l)
}
