// California Avenue and Cambridge use separate round silver poles with
// bent mast arms. The traffic lights are driven by the same two material
// groups as the other junctions. Only El Camino has moving motor traffic.
import {pi,M} from './palette.js'
import {pic,textFit} from './atlas.js'
import {head,pedestrian,stopPost} from './junctions.js'
import {blockBlades,reflectorPost} from './localSigns.js'
import {signalBase} from './palySignal.js'
import {ash} from './calAshPlan.js'
import {caminoPaint} from './calCaminoPaint.js'
import {caminoBeacons} from './calOxfordBeacons.js'

const half=pi/2,alum=0xb8bab9,steel=0x979995,iron=0x292d2c
// u, v, angle facing approaching traffic, arm length, sign, lantern
export const masts=[
 [-213.801,-11.723,-half,7.036,'El Camino Real',1],
 [-180.12,-13.996,0,10.897,'California Ave',1],
 [-180.057,13.713,half,8.764,'El Camino Real',0],
 [-213.846,11.643,pi,10.081,'California Ave',1],
 [-209.617,-109.13,-half-.06,6.892,'El Camino Real',0],
 [-171.98,-110.523,.26,11.281,'Cambridge Ave',1],
 [-177.515,-89.96,half-.05,6.614,'El Camino Real',0],
 [-212.03,-89.65,pi+.132,9.89,'Cambridge Ave',1]
]
function plaque(q,name){
 const h=.203,w=name==='El Camino Real'?1.32:1.157
 const uv=pic('Cal/blue blades/'+name,262,46,c=>{
  c.fillStyle='#28638f';c.fillRect(0,0,262,46)
  c.strokeStyle='#d3d7cf';c.lineWidth=1.4;c.strokeRect(2,2,258,42)
  textFit(c,name,131,23,243,31,'Helvetica Neue',700,'#ffffff',.56)
 })
 const x=-w*.5-.197
 q.box(x,3.247,.013,w+.013,h+.017,.043,alum,M.METAL)
 q.front(x,3.247,.038,w,h,0xffffff,M.SIGN,uv)
 q.box(-.165,3.249,.015,.148,.092,.036,steel,M.METAL)
}
function onRed(q){
 const uv=pic('Cal/turn on red',125,175,c=>{
  c.fillStyle='#f3f3ec';c.fillRect(0,0,125,175)
  c.strokeStyle='#393b38';c.lineWidth=4;c.strokeRect(3,3,119,169)
  c.beginPath();c.moveTo(52,99);c.lineTo(52,58);c.quadraticCurveTo(51,42,68,42)
  c.lineTo(85,42);c.moveTo(72,22);c.lineTo(92,42);c.lineTo(72,62)
  c.strokeStyle='#171916';c.lineWidth=13;c.stroke()
  c.strokeStyle='#ba372a';c.lineWidth=10
  c.beginPath();c.arc(62,61,46,0,pi*2);c.stroke()
  c.beginPath();c.moveTo(27,29);c.lineTo(95,92);c.stroke()
  textFit(c,'ON RED',63,141,104,35,'Helvetica Neue',700,'#171916')
 })
 q.box(0,5.03,.209,.534,.739,.029,alum,M.METAL)
 q.front(0,5.03,.228,.524,.727,0xffffff,M.SIGN,uv)
 for(const v of [4.839,5.133])q.box(0,v,.14,.09,.053,.125,steel,M.METAL)
}
function lamp(q){
 q.pipe([0,8.481,0],[-.106,8.831,0],.065,alum,M.METAL,.06)
 q.pipe([-.103,8.812,0],[-.418,9.042,0],.061,alum,M.METAL,.053)
 q.pipe([-.396,9.038,0],[-2.633,9.516,0],.056,alum,M.METAL,.043)
 q.pipe([-2.624,9.515,0],[-3.497,9.539,0],.044,alum,M.METAL,.039)
 q.ball(-3.672,9.555,0,.408,alum,M.METAL,.105,.174,10)
 q.box(-3.679,9.504,0,.71,.046,.31,steel,M.METAL)
 q.box(-3.745,9.473,0,.447,.024,.234,0xffefc9,M.GLOW)
}
function traffic(q,l,axis){
 if(l){
  q.box(0,0,-.004,.581,1.314,.058,0x292e31,M.METAL)
  for(let s of [-1,1])q.box(.247*s,0,.112,.027,1.119,.19,0xce9138,M.METAL)
  for(let s of [-1,1])q.box(0,s*.573,.133,.415,.035,.211,0xe7ad41,M.METAL)
 }
 head(q,l,axis)
}
function mast(b,[row,index,y],l){
 const [u,v,a,len,name,lit]=row,q=ash(b).sub(u,v,a,y)
 signalMast(q,len,name,lit,l,(index&1)===0,index===2)
}
export function signalMast(q,len,name,lit,l,across,noTurn=false){
 signalBase(q,l,lit?8.522:5.86)
 const path=[[0,5.264,0],[-.564,5.462,0],[-1.45,5.649,0],[-len+.713,6.247,0],[-len,6.249,0]]
 for(let j=0;j<4;j++)q.pipe(path[j],path[j+1],.128-.017*j,alum,M.METAL,.111-.017*j,10,j===3)
 q.pipe([-.102,5.253,0],[-.246,5.361,0],.205,steel,M.METAL,.173,10)
 q.pole(0,0,5.031,.58,.157,alum,M.METAL,.156,10)
 traffic(q.sub(0,.133,0,3.947),l,across)
 traffic(q.sub(-len+.228,.102,0,6.172),l,across)
 if(!across)traffic(q.sub(-len+3.455,.103,0,5.963),l,across)
 if(lit)lamp(q)
 if(l){
  // Heads look down each crosswalk, with a separate accessible button
  // facing pedestrians waiting at the kerb.
  pedestrian(q.sub(.046,.037),l,across)
  pedestrian(q.sub(-.041,-.045,half),l,!across)
  plaque(q,name)
  if(noTurn)onRed(q)
  for(let h of [.917,1.115,2.782,3.214,3.616,4.312,5.02])
   q.pole(0,0,h,.044,.155-h*.0052,alum,M.METAL,.153-h*.0052,9)
 }
}
function sign(b,[u,v,a,cross,h],l){
 const q=ash(b).sub(u,v,a,h)
 if(cross==='Oxford Avenue'){
  stopPost(q,{stop:true,bare:true},l)
  if(l)blockBlades(q.sub(0,0,-a),2.933,'OXFORD',u< -141?'500':'400','2100','EL CAMINO')
 }else stopPost(q,{name:'El Camino Real',cross,stop:true,all:false},l)
}
export const caminoStops=[
 [-161.802,-303.413,half,'Oxford Avenue'],
 [-116.24,-308.988,-half,'Oxford Avenue'],
 [-190.07,-192.46,half,'College Avenue'],
 [-145.92,-199.173,-half,'College Avenue'],
 [-177.56,195.04,-half,'Grant Avenue'],
 [-175.731,300.308,-half,'Sheridan Avenue']
]
export const oxfordIslands=[[-92.433,-305.15],[-92.465,-300.78]]
export function caminoJunctions(w,insert){
 const f=ash(null),g=w.nav
 caminoPaint(w,insert)
 caminoBeacons(w,insert)
 // The two small raised triangles east of the cleaner have a wide
 // bicycle opening. The tree stands in the larger, southern island.
 for(const [u,v]of oxfordIslands){
  const q=f.sub(u,v)
  g.disc(q.x,q.z,.13)
  const y=g.height(q.x,q.z)
  insert(q.x,q.z,(b,_,l)=>reflectorPost(ash(b).sub(u,v,half,y),l),null,.58)
 }
 for(const [i,row]of masts.entries()){
  const [u,v,a,L,,light]=row,p=f.sub(u,v,a)
  const h=g.height(p.x,p.z)
  g.disc(p.x,p.z,.232)
  insert(p.x,p.z,mast,[row,i,h],L+1.261)
  if(light){
   const q=p.sub(-3.716,0)
   w.light.add(q.x,q.z,9.586,.619)
  }
 }
 for(const row of caminoStops){
  const q=f.sub(row[0],row[1])
  g.disc(q.x,q.z,.077)
  insert(q.x,q.z,sign,[...row,g.height(q.x,q.z)],1.872)
 }
}
