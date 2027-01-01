// @ts-check
/** @import {Frame,Batch} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,sin,cos} from './palette.js'
import {fence} from './calYaleEastBlockDetail.js'
import {hedge} from './calYaleLots.js'
import {casements} from './lowellIvoryJoinery.js'
import {gable} from './lowellIvoryRoof.js'
import {home,base,lane,stone,trim,metal,iron,reveal,shadow} from './lowellScarletPlan.js'

const near=-7.946,far=-14.313,axis=-.298
const boundaries=[
 [-4.208,-29.927,18.438,-29.875],[-4.252,-29.873,-4.262,-14.301],
 [-4.223,-7.962,-4.174,13.928]
]
const rear=[
 [-3.539,-28.661,-3.596,-16.227,1.158,2.27],
 [-2.478,-28.734,14.67,-28.827,1.224,1.639],
 [17.531,-25.216,17.531,-15.782,1.311,2.407]
]
lane.put(base,[-4.244,-29.931,18.469,-29.923,18.457,-7.264,15.277,-7.103,
 14.46,-11.824,6.226,-12.012,2.097,-13.958,-4.205,-14.025],.117,0x798448,M.GRASS)
lane.put(base,[-4.241,-29.955,18.391,-29.921,18.411,-25.773,16.236,-26.761,
 12.896,-27.964,.534,-27.112,-1.266,-25.91,-1.313,-15.882,-4.226,-14.475],
 .131,0x70543b,M.SOIL)
lane.put(base,[4.544,-21.775,5.233,-23.465,8.13,-23.728,10.012,-22.349,9.887,-20.382,
 7.876,-18.804,6.222,-19.171,4.851,-19.982],.136,0x735035,M.SOIL)
lane.put(base,[5.109,-12.792,8.909,-17.746,10.079,-17.979,
 13.661,-20.986,15.102,-20.474,12.476,-16.183,9.604,-13.119,9.076,-12.337],
 .149,0xbaa086,M.AGGREGATE)
lane.put(base,[3.701,-16.401,5.694,-16.427,5.885,-12.452,3.557,-10.478],
 .145,0x927958,M.SOIL)
lane.put(base,[3.191,-12.178,4.423,-12.214,4.625,-7.057,3.118,-7.023],.152,stone,M.TRAVERTINE)

// A dark, rounded fan-shaped board appears just below the garage
// ridge. The light mounting arm rises on the left side of the board.
/** @param {Frame} t @param {Detail} l */
function basket(t,l){
 const p=t.sub(0,.26,0,3.014),n=l===2?18:10
 for(let i=0;i<n;i++){
  const a=i*pi/n,b=(i+1)*pi/n
  const x=.627*cos(a),X=.627*cos(b),y=.438+.357*sin(a),Y=.438+.357*sin(b)
  p.b.quad(p.p(X,0,.079),p.p(x,0,.079),p.p(x,y,.079),p.p(X,Y,.079),0x495153,M.MATTE)
  p.b.quad(p.p(x,0,.022),p.p(X,0,.022),p.p(X,Y,.022),p.p(x,y,.022),iron,M.METAL)
  p.b.quad(p.p(x,y,.079),p.p(x,y,.022),p.p(X,Y,.022),p.p(X,Y,.079),metal,M.METAL)
  if(l)p.b.quad(p.p(X,Y-.031,.106),p.p(x,y-.031,.106),p.p(x,y+.016,.106),p.p(X,Y+.016,.106),metal,M.METAL)
 }
 p.box(0,.019,.051,1.278,.052,.077,iron,M.METAL,47)
 for(const s of [-1,1]){
  p.box(s*.617,.227,.063,.041,.443,.087,metal,M.METAL,63)
  p.beam([s*.269,-.114,-.259],[s*.321,.628,.031],.052,.046,metal,M.METAL)
  if(l){
   p.box(s*.257,.289,.087,.022,.342,.012,0x81867e,M.MATTE,1)
   p.box(0,.289+s*.173,.086,.549,.024,.012,0x81867e,M.MATTE,1)
  }
 }
 p.box(0,.162,.165,.153,.048,.189,0x9e3e29,M.METAL,63)
 /** @param {number} t @param {number} y @param {number} r @returns {import('../types/geometry.js').Point} */
 const pt=(t,y,r)=>[r*cos(2*pi*t/n),y,.472+r*sin(2*pi*t/n)]
 for(let j=0;j<n;j++){
  p.pipe(pt(j,.172,.224),pt(j+1,.172,.224),.014,0xae4129,M.METAL,.014,6,false)
  if(l)for(const s of [0,1])p.pipe(pt(j+s,.16,.217),pt(j+.5,-.191,.128),.006,0xd3cfbd,M.MATTE,.006,4,false)
 }
}
/** @param {Frame} f @param {Detail} l */
function garage(f,l){
 gable(f,l,[[-4.067,2.964],[axis,4.221],[3.431,2.911]],near,far,.164)
 const q=f.sub(axis,near)
 q.box(0,1.41,.016,5.231,2.563,.061,shadow,M.STUCCO,15)
 q.front(0,1.377,.071,5.033,2.331,reveal,M.PLANK)
 for(const s of [-1,1]){
  q.box(2.574*s,1.381,.093,.134,2.478,.144,trim,M.PLANK,13)
  q.box(2.952*s,2.397,.075,.149,.246,.135,metal,M.METAL,63)
  q.pole(2.952*s,.177,2.259,.225,.091,0xd7d0a9,M.GLOW,.116,6)
 }
 q.box(0,2.641,.114,5.397,.159,.212,trim,M.PLANK,61)
 if(l)for(let j=0;j<4;j++){
  const y=.497+j*.575
  q.front(0,y,.075,4.979,.558,trim,M.PLANK)
  for(let i=-3;i<=3;i++){
   q.front(i*.703,y,.083,.598,.417,reveal,M.PLANK)
   q.front(i*.703,y,.089,.552,.364,0xe7dfcc,M.PLANK)
  }
 }
 basket(q,l)
 const side=f.sub(3.27,-9.106,-pi*.5)
 side.front(0,1.311,.021,1.187,2.312,shadow,M.STUCCO)
 side.front(0,1.299,.041,1.081,2.253,reveal,M.PLANK)
 for(const x of [-.566,.566])side.box(x,1.303,.079,.097,2.236,.115,trim,M.PLANK,13)
 side.box(0,2.458,.088,1.238,.119,.177,trim,M.PLANK,61)
 side.pipe([.437,1.231,.038],[.437,1.231,.202],.034,metal,M.METAL,.043,8)
 casements(f.sub(3.271,-12.133,-pi*.5,1.816),l,1.333,.897,2,false,.412)
 for(const x of [-1.971,.976])casements(f.sub(x,far,pi,1.755),l,1.269,.97,2,false,.677)
}
export const lowellScarletGarage={
 id:48836,extent:[775.677,1629.971,798.512,1674.065],
 /** @param {unknown} _data @param {unknown[]} rec */
 prepare(_data,rec){if(rec[11])rec[11]=null},
 grade:lane.grade,
 /** @param {Batch} b @param {unknown} _rec @param {Detail} l */
 draw(b,_rec,l){
  const f=home(b)
  lane.draw(b)
  garage(f,l)
  for(const [x,z,X,Z]of boundaries)fence(f,l,null,x,z,X,Z,1.768,0x775d42,.119,.016)
  for(const [x,z,X,Z,w,h]of rear)hedge(f,null,l,x,z,X,Z,w,h,.113)
 },
 /** @param {Obstacles} g */
 walls(g){
  g.rect(base,-.318,(near+far)*.5,7.169,near-far,.041)
  for(const [x,z,X,Z]of boundaries)fence(base,0,g,x,z,X,Z,1.768,0x775d42,.119,.016)
  for(const [x,z,X,Z,w,h]of rear)hedge(base,g,0,x,z,X,Z,w,h,.113)
 }
}
