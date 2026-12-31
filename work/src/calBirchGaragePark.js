// Alternating paired stalls in the south bay, head-in parking at each
// turnaround. The sheltered lower level fills first. The aerial shows
// only a few cars under the solar arrays on the roof.
import {M,pi,rng} from './palette.js'
import {specs,paint} from './motors.js'
import {cal} from './calBirchPlan.js'
import {ring} from './willowApproachCraft.js'
import {decks} from './calBirchGaragePlan.js'
import {gate,exit} from './calBirchGarageDecks.js'
import {pic,sign} from './atlas.js'
import {paper} from './calBirchJoinery.js'
const q=cal(null),pitch=2.625,white=0xdbdad3
const rows=[
 // axis along the row, inward-facing entrance, bay width, count
 [25.04,79.983,0,22],[17.468,92.684,pi,24],[12.246,85.421,-pi/2,5],
 [96.215,71.569,pi/2,5],[78.819,61.231,0,6],[15.726,61.142,0,2]
]
function row(f,i,l){
 const [x,z,a,n]=rows[i]
 // Number from Ash to Birch regardless of which way the car points.
 if(i===1)return [f.sub(x+pitch*(n+(l?4:0)),z,a),n+(l?4:0)]
 return [f.sub(x,z,a),!l&&i===4?0:n]
}
const occupied=[
 [[0,2,7,8,11,12,13,16,18,20],[2,5,6,8,11,16,18,19,22],[0,1,3],[0,2,4],[],[1]],
 [[1,5,6,7,11,14,20],[2,3,4,13,18],[1,4],[1],[0,4],[]],
 [[5,7,17,19],[4,8,21],[1],[1],[1],[]],
 [[12],[],[],[],[],[]]
]
const vacant=i=>i===1||i===4||i===9||i===10
function accessible(i,j,k){return k===0&&(i===0&&(j===3||j===5||j===9||j===15)||i===1&&vacant(j))}
const stalls=[]
const r=rng(35020)
for(let [k,level]of occupied.entries())for(let [i,slots]of level.entries()){
 const [a,n]=row(q,i,k)
 for(let j of slots){
  if(j>=n||accessible(i,j,k))continue
  const f=a.sub((j+.5)*pitch+(i===3?(j<2?-.137:.161):0)+r.b(-.071,.091),r.b(-.103,.089),pi*.5+(r()<.27?pi:0)+r.b(-.021,.021))
  stalls.push([f,r.pick([0,1,2,3,4,5,6,8,10,11]),r.pick(paint),k])
 }
}
export const garageCars=stalls.map(([f,t,c,k])=>[f.x,f.z,f.a,t,c,decks[k],k])
export function addGarageCars(w){
 for(let car of garageCars)w.lotCars.push(car.slice(0,6))
}
const chargers=[[10.019,74.854],[10.019,80.619],[98.885,73.928],[98.885,81.933]]
export function garageParkingWalls(g,k){
 for(let [f,t,,i]of stalls)if(i===k){
  const [d,w]=specs[t]
  g.rect(f,0,0,d-.133,w-.069,.083)
 }
 if(k<2)for(let [x,z]of chargers)g.rect(q,x,z,.243,.428,.086)
}
function charge(q,l){
 const c=0x333940
 q.box(0,.824,0,.396,1.654,.187,c,M.METAL,31)
 q.box(0,.953,.032,.414,.998,.197,0x777d7b,M.METAL,61)
 q.box(0,1.224,.129,.289,.267,.079,0x141c20,M.METAL,61)
 q.front(0,1.236,.173,.232,.199,0x77a096,M.WINDOW)
 if(!l)return
 q.front(0,.773,.137,.38,.134,0x407457,M.METAL)
 sign(q,0,.771,.142,.237,.094,'EV',paper,'Sans',700,2)
 for(let s of [-1,1]){
  let p=[s*.188,1.315,.043]
  for(let t of [[s*.277,1.162,.069],[s*.321,.312,.094],[s*.29,.183,.16],
   [s*.209,.196,.214],[s*.092,.523,.205],[s*.117,.933,.156]]){
   q.pipe(p,t,.022,c,M.MATTE,.022,6,false)
   p=t
  }
 }
}
export function accessBadge(f,x){
 f.flat(x,.009,.648,1.278,1.281,0x345c8b,M.WHITELINE)
 const uv=pic('cal garage accessible space',83,83,(g,w,h)=>{
  g.fillStyle='#fff'
  g.strokeStyle='#fff'
  g.lineWidth=5.6
  g.beginPath()
  g.arc(29,11,6.4,0,2*pi)
  g.fill()
  g.beginPath()
  g.moveTo(28,23)
  g.lineTo(34,48)
  g.lineTo(56,48)
  g.lineTo(66,66)
  g.lineTo(75,62)
  g.moveTo(31,33)
  g.lineTo(51,33)
  g.stroke()
  g.beginPath()
  g.arc(31,54,19,.063,pi*1.358)
  g.stroke()
 })
 f.flat(x,.013,.648,1.183,1.18,white,M.SIGN,uv)
}
function markings(f,l,k){
 for(let i=0;i<rows.length;i++){
  const [a,n]=row(f,i,k)
  if(!n)continue
  for(let j=0;j<=n;j++){
   const x=j*pitch
   a.flat(x,.006,0,.064,5.108,white,M.WHITELINE)
   if(j===n)continue
   const u=x+pitch/2
   if(i===3&&k>0&&j===(k===1?0:4)){
    // Leave the public stair clear on its two intermediate landings.
    for(let n=0;n<6;n++){
     const p=a.sub(u,-1.847+n*.734,.315)
     p.flat(0,.009,0,2.653,.071,0xeac46a,M.WHITELINE)
    }
    continue
   }
   if(accessible(i,j,k))accessBadge(a,u)
   if(l===2||k===0){
    a.box(u,.05,-1.944,1.647,.116,.183,0xbfb9ab,M.CONCRETE,31)
    for(let s of [-1,1])a.box(u+s*.616,.109,-1.942,.192,.012,.189,0xe6d094,M.MATTE,17)
   }
  }
 }
}
function entrance(f,l){
 const c=0xe9e7df,x=(gate+exit)/2
 f.flat(x,.008,92.141,.111,10.324,0xe1bd69,M.WHITELINE)
 for(let s of [-1,1]){
  const u=f.sub(x+s*2.668,s>0?94.034:92.798,s>0?0:pi)
  u.flat(0,.008,-.277,.219,1.763,c,M.WHITELINE)
  u.b.poly([ring(u,[-.663,.277,0,1.251,.663,.277])],u.y+.009,c,M.WHITELINE)
 }
 for(let i=-4;i<=4;i++)f.flat(x+i,.009,96.529,.421,1.247,white,M.WHITELINE)
}
export function drawGarageParking(f,l){
 for(let [k,y]of decks.entries()){
  const p=f.sub(0,0,0,y)
  if(l||k===0)markings(p,l,k)
  if(k<2)for(let [x,z]of chargers)charge(p.sub(x,z,x<30?-pi/2:pi/2),l)
  if(k===0)entrance(p,l)
 }
}
