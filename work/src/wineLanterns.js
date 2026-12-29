// Wires clipped to the edges of the pantiles, with porcelain sockets
// and small clear bulbs. The two-tier reflector, guard cage and stem
// retain their own silhouette against the windows.
import {M,pi,rng,sin,cos,TAU,mix} from './palette.js'
import {Frame} from './mesh.js'
import {pots} from './garden.js'
import {chair} from './props.js'
import {lathe} from './tableware.js'
import {goblet} from './stemware.js'
import {redWine,whiteWine} from './wineService.js'
const pewter=0x828482,silver=0xc2bab1,black=0x332c25
const green=0x364533
function mushroom(q,l){
 const sheen=l?M.CHROME:M.METAL
 lathe(q,[[.236,0],[.236,.036],[.221,.042],[.219,.628],
   [.243,.654],[.247,.688],[.092,.722],[.083,.764],[.039,.788]],pewter,sheen,l===2?19:9)
 q.pole(0,0,.758,.971,.041,pewter,M.METAL,.044,11)
 q.pole(0,0,1.588,.214,.136,pewter,sheen,.148,12)
 lathe(q,[[.029,1.984],[.353,1.961],[.426,1.942],[.429,1.963],[.318,2.011],[.284,2.059],[.061,2.099],[.014,2.099]],silver,sheen,l===2?22:10)
 if(l){
  q.pole(0,0,1.397,.194,.078,silver,M.METAL,.079,11)
  q.ball(0,1.492,.089,.023,black,M.METAL,.024,.014,6)
  q.pole(0,0,1.774,.185,.128,0x683d24,M.METAL,.122,12)
  for(let k=0;k<6;k++)q.pole(0,0,1.78+.029*k,.009,.149,0xb39872,M.CHROME,.145,14)
  for(let j=0;j<12;j++){
   let a=j*TAU/12
   q.pole(.146*cos(a),.146*sin(a),1.799,.18,.0038,black,M.IRON,.004,5)
  }
  for(let x of [-1,1]){
   q.ball(x*.164,.048,-.136,.039,black,M.MATTE,.04,.044,7)
   q.pole(x*.159,0,1.962,.063,.012,silver,sheen,.016,5)
  }
  q.front(0,.513,.215,.103,.074,0x8f4629,M.MATTE)
  q.front(0,.507,.218,.096,.049,0xd5c5a8,M.MATTE)
 }
}
function festoon(b,l,A,B,n){
 const q=new Frame(b,0,0,0),p=i=>[mix(A[0],B[0],i/n),mix(A[1],B[1],i/n)-.277*sin(pi*i/n),mix(A[2],B[2],i/n)]
 for(let i=0;i<n;i++){
  q.pipe(p(i),p(i+1),.006,black,M.IRON,.006,4)
  const [x,y,z]=p(i+.5)
  q.pole(x,z,y-.089,.093,.014,black,M.IRON,.011,6)
  q.ball(x,y-.125,z,.035,0xffd08e,M.GLOW,.043,.036,6)
 }
}
function vine(q,l,r,h,wall=false){
 const earth=0x7c5940
 let tops=[]
 function fork(t,w,seed){
  let [x,y,z]=seed
  let X=x+r.b(-w,w),Z=z+r.b(-w,w)*.43,Y=y+r.b(.237,.413)
  if(wall){
   X=x+r.b(-.214,.225);Z=r.b(-.395,-.264)
   if(t>1)Y+=.217
   if(t%2)q.pipe([x,y,z],[x+.06,y+.233,Z+.063],.008,earth,M.BARK,.006,5)
  }
  q.pipe(seed,[X,Y,Z],.006+t*.003,earth,M.BARK,.004+t*.003,5)
  if(t>0)for(let j=0;j<2;j++)fork(t-1,w*.879,[X,Y,Z])
  if(t<3)tops.push([X,Y,Z])
 }
 fork(wall?5:3,.306,[0,h,0])
 const leaves=[0x879157,0x60703e,0x697849,0x55663c,0x7b844b]
 for(let [X,Y,Z]of tops)for(let j=0;j<(l===2?14:3);j++){
  let x=X+r.b(-.064,.067),y=Y+r.b(-.175,.183),z=Z+r.b(-.068,.087),a=r.b(0,TAU)
  const u=.018*cos(a),v=.021*sin(a),c=r.pick(leaves)
  const yEnd=y+r.b(-.055,.087)
  q.b.quad(q.p(x,y+.009,z),q.p(x+u-v*2,y+.061,z+v+u*2),
   q.p(x-v*4.336,yEnd,z+u*4.336),q.p(x-u-v*2,y-.004,z-v+u*2),c,M.MATTE)
 }
}
export function alFresco520(b,l,g){
 for(let z of [49.249,54.724]){
  if(g)g.disc(77.074,z,.246)
  else mushroom(new Frame(b,77.074,z,.372,.159),l)
 }
 for(let [x,z,wall]of [[74.118,57.976,true],[75.891,57.968,false],[61.413,57.971,true]]){
  if(g){g.disc(x,z,.294);continue}
  let q=new Frame(b,x,z,pi,.158),r=rng(x*1553)
  pots(q,0,0,r,l,.862,0xd3c596,0)
  // The amount of leaf geometry in pots changes with distance.
  // Keep the vine and trunk independent of its random stream.
  if(l)vine(q,l,rng(x*8737),.39,wall)
 }
 if(g){
  for(let x of [73.712,74.331,74.908])g.disc(x,56.224,.318)
  return
 }
 const v=new Frame(b,74.331,56.224,0,.158)
 for(let [x,a]of [[-.574,-1.601],[.594,1.553]])chair(v.sub(x,.052,a),l,green,black)
 v.pole(0,0,.713,.038,.35,0x688d77,M.METAL,.35,18)
 v.pole(0,0,.062,.657,.039,black,M.METAL,.039,8)
 for(let s of [-1,1])v.box(0,.054,0,s===1?.462:.064,.042,s===1?.064:.462,black,M.METAL)
 if(l){
  goblet(v.sub(.19,.024,0,.751),l,whiteWine,.203)
  goblet(v.sub(-.151,-.077,0,.751),l,redWine,.224)
  festoon(b,l,[76.341,3.04,48.469],[79.328,3.373,53.031],12)
  festoon(b,l,[79.328,3.373,53.031],[76.138,3.152,55.711],10)
  festoon(b,l,[76.138,3.152,55.711],[73.071,3.614,58.56],9)
 }
}
