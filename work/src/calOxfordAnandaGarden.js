// The little maple is wider than it is high. Keep a view underneath
// to the silver handrails and the narrow door in the tower.
import {M,pi,sin,cos,rng,tint} from './palette.js'
import {bush,tuft} from './garden.js'
import {wall,bollard} from './calAshPlan.js'
import {sign,pic,textFit} from './atlas.js'
import {span} from './willowApproachCraft.js'
import {roofTile,limestone} from './calOxfordAnandaBells.js'

export function floweringTree(q,l,r,c,h=1){
 const bark=0x5c3828
 for(let k=0;k<5;k++){
  const a=k*2.399
  let x=.166*cos(a),z=.113*sin(a)
  const elbow=[2.483*x*h,(.836+r()*.4)*h,3.107*z*h]
  let X=x*6*h,Z=z*4*h,H=r.b(1.628,2.036)*h
  const fork=[X,H,Z]
  q.pipe([x,.034,z],elbow,.063*h,bark,M.BARK,.049*h,6,false)
  q.pipe(elbow,fork,.049*h,bark,M.BARK,.027*h,6,false)
  for(let i=0;i<(l?3:2);i++){
   const y=H+r.b(.046,.44)*h,u=X+r.b(-.49,.459)*h,v=Z+r.b(-.276,.29)*h
   if(l)q.pipe(fork,[u,y,v],.028*h,bark,M.BARK,.016*h,5,false)
   bush(q,u,y-.133*h,v,r.b(.678,.916)*h,r.b(.779,1.019)*h,tint(c,r.b(.75,1.163)),r,1)
  }
 }
}
function stones(q,l,r,x,z,X,Z){
 const a=span(q,x,z,X,Z),n=Math.ceil(a.len/.373)
 for(let i=0;i<n;i++){
  const u=a.len*((i+.5)/n-.5)
  a.ball(u,.216,r.b(-.048,.048),r.b(.207,.312),r.pick([0x937862,0x6a5743,0x6c5647,0x5c5248]),
   M.STONE,r.b(.129,.226),.161,l===2?6:4)
 }
}
function grate(q,l){
 q.flat(0,.146,0,1.119,1.111,0x5c493e,M.METAL)
 q.flat(0,.152,0,.522,.524,0x443021,M.SOIL)
 for(let i=0;i<4;i++){
  const s=q.sub(0,0,i*pi/2)
  s.flat(0,.156,.546,1.098,.028,0x847161,M.METAL)
  if(l===2)for(let j=1;j<=12;j++){
   const a=s.sub(0,0,(j-6.5)*.117)
   a.flat(.401,.158,0,.269,.017,0x342b23,M.METAL)
  }
 }
}
function directory(q,l){
 q.box(0,1.106,0,1.443,1.993,.342,limestone,M.STUCCO)
 q.arch(0,1.863,.187,1.428,.879,limestone,M.STUCCO)
 const p=(i,v,h=0)=>[.763*cos(i*pi/12),1.996+.688*sin(i*pi/12)+h,v]
 for(let i=0;i<12;i++){
  q.b.quad(q.p(...p(i,.188)),q.p(...p(i,-.188)),q.p(...p(i+1,-.188)),q.p(...p(i+1,.188)),limestone,M.STUCCO)
  q.pipe(p(i,.212,.062),p(i,-.212,.062),.102,roofTile,M.FRENCH_TILE,.103,7)
 }
 q.box(0,1.426,.209,1.253,1.138,.119,0x654332,M.PLANK)
 q.front(0,1.426,.276,1.152,1.055,0xe6d7ba,M.MATTE)
 if(!l)return
 for(let [s,y,h]of [['ANANDA',1.737,.153],['TEMPLE',1.53,.097],['YOGA CENTER',1.314,.104],['2171',1.102,.093]])
  sign(q,0,y,.284,s==='2171'?.436:1.021,h,s,0x723f2e,'Serif',638)
}
function parking(q,l){
 const steel=0x9e9d98
 q.box(0,.208,0,.284,.159,.284,steel,M.METAL,31)
 q.pole(0,0,.194,8.791,.119,steel,M.METAL,.074,l?9:6)
 for(let j=1;j<=4;j++){
  const p=i=>[0,8.921+1.073*sin(i*.371),2.957*(1-cos(i*.371))]
  q.pipe(p(j-1),p(j),.068,steel,M.METAL,.058,7)
 }
 q.box(0,9.976,2.972,.254,.129,.713,steel,M.METAL)
 q.box(0,9.902,2.99,.207,.041,.51,0xf8e5b4,M.GLOW)
 const t=q.sub(0,0,-pi/2)
 t.box(0,2.564,.122,.422,.578,.046,0xf2eee2,M.METAL)
 if(l){
  const art=pic('El Camino North hours',88,128,c=>{
   c.strokeStyle='#28654f';c.lineWidth=3;c.strokeRect(2,2,84,124)
   c.fillStyle='#326749';c.fillRect(4,4,31,47)
   textFit(c,'2',19,27,29,43,'Sans',700,'#ffffff')
   for(let [s,x,y,w,h]of [['HOUR',60,18,46,16],['PARKING',60,36,46,14],['8AM – 6PM',44,71,72,16],['ZONE G',44,94,74,19]])
    textFit(c,s,x,y,w,h,'Narrow',692,'#2c6e53')
  })
  t.front(0,2.564,.152,.416,.566,0xffffff,M.SIGN,art)
 }
}
export const polePosition=[1.376,6.132]
export function garden(q,l,g){
 if(g){
  for(let [x,z,r] of [[...polePosition,.162],[1.594,1.658,.335],[-10.538,1.061,.284],
   [19.729,1.137,.224],[27.067,2.432,.798]])bollard(g,q,x,z,r)
  wall(g,q,.454,2.73,4.302,2.246,.219)
  wall(g,q,5.412,3.655,8.282,3.809,.253)
  wall(g,q,10.589,3.687,22.084,3.808,.267)
  wall(g,q,-12.028,2.304,-9.789,2.459,.258)
  return
 }
 const r=rng(606712)
 floweringTree(q.sub(1.594,1.658),l,r,0x8b303c)
 floweringTree(q.sub(-10.538,1.061),l,r,0x9a9437,1.254)
 floweringTree(q.sub(19.729,1.137),l,r,0x758c48,1.469)
 directory(q.sub(27.067,2.432,-.378),l)
 for(let [x,z] of [[8.53,5.364],[19.38,5.635],[-11.257,5.913]])grate(q.sub(x,z),l)
 parking(q.sub(...polePosition),l)
 for(let [x,z,X,Z]of [[.244,2.93,4.551,2.273],[5.103,3.861,8.339,3.989],
  [10.564,4.069,22.294,4.228],[22.299,4.228,26.511,4.12],[-12.22,2.486,-9.57,2.645]]){
  if(l)stones(q,l,r,x,z,X,Z)
  const f=span(q,x,z,X,Z)
  for(let i=.491;i<f.len;i+=.823){
   const h=r.b(.394,.788),u=i-f.len/2
   bush(f,u,.204,r.b(-.681,-.406),r.b(.577,.732),h,r.pick([0x667332,0x7a8a4b,0x58643e,0x4c5a35]),r,1,i%2<1?0xc85b48:0)
   if(l===2)tuft(f,u+.351,.197,-.252,.373,.421,0x7c9553,r)
  }
 }
 for(let [x,z]of [[2.824,1.123],[23.302,-2.356],[24.289,-1.886],[13.454,1.413],[16.47,1.178]]){
  bush(q,x,.19,z,.736,.543,0x708152,r,l,0xf2bd75)
 }
}
