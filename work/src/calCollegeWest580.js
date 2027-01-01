// Garage, stair window and shallow paired curves at 580 College.
import {M,pi,rng} from './palette.js'
import {barrel} from './calCollegeWestBarrel.js'
import {entry,room,glass,glazing} from './display.js'
import {service,pane} from './calAshMasonry.js'
import {bush} from './garden.js'
import {station} from './calYaleDesk.js'

const warm=0xe4dccc,ivory=0xece6d6,walnut=0x765c46,stone=0xc7c0af
const iron=0x262727,metal=0x564d45
function stair(f,l){
 const a=f.sub(-291.571,-211.434)
 room(a,4.537,2.939,3.638,0xc8bbaa,0xa49d93,0xb1a492,.152)
 entry(a,-1.723,.018,1.004,2.436,iron,l,'580',false,2.17,.164)
 glazing(a,.523,3.433,.148,2.449,4,iron,l,.001,0,.046,.324)
 a.box(0,2.706,-.049,4.612,.551,.287,ivory,M.STUCCO,61)
 const t=a.sub(1.795,-1.901)
 const n=17,run=4.031,rise=2.927
 for(let i=0;i<n;i++)t.box(-(i+.5)*run/n,.081+rise*(i+1)/n,0,run/n+.012,.139,1.103,walnut,M.PLANK,51)
 for(let u of [-.487,.486]){
  t.beam([.016,.044,u],[-run,2.94,u],.216,.102,iron,M.METAL)
  t.beam([.021,1.048,u],[-run,3.965,u],.069,.064,iron,M.METAL)
  if(l){
   for(let i=1;i<17;i+=2)t.pole(-(i-.387)*run/n,u,.148+rise*i/n,.912,.021,iron,M.METAL,.021,6)
   for(let i=1;i<=4;i++)t.beam([.003,.204+i*.149,u],[-run,3.131+i*.149,u],.017,.017,metal,M.METAL)
  }
 }
}
function upper(f,l){
 // The upstairs glazing follows a lower arch than the exposed roof.
 const q=f.sub(-286.474,-211.259,-.0022)
 const spring=x=>6.184-.0168*x*x
 // Close the room against the underside of the curved roof. A level
 // ceiling would stand proud of both eaves.
 q.box(0,3.05,-3.306,14.977,.094,6.612,0x594f47,M.STONE,51)
 q.front(0,4.351,-6.611,14.971,2.52,0x817870,M.STUCCO)
 for(let i of [-1,1])q.sub(i*7.489,-3.305,i*pi/2)
  .front(0,4.427,0,6.613,2.668,0x917e71,M.STUCCO)
 for(let j=0;j<12;j++){
  const u=(j/6-1)*7.482,v=((j+1)/6-1)*7.482
  q.b.quad(q.p(u,5.61,-6.609),q.p(v,5.61,-6.609),
   q.p(v,spring(v)+.61,-6.609),q.p(u,spring(u)+.61,-6.609),0x817870,M.STUCCO)
 }
 q.box(0,3.064,.052,15.147,.156,.292,warm,M.STUCCO,15)
 const x=[-7.226,-2.351,2.184,7.206]
 for(let i=0;i<3;i++){
  const a=x[i]+.112,b=x[i+1]-.112
  for(let j=0;j<=4;j++){
   const u=a+(b-a)*j/4,y=spring(u)
   q.box(u,(3.135+y)/2,.03,.041,y-3.125,.108,metal,M.METAL,15)
   if(j===4)continue
   const v=u+(b-a)/4
   glass(q,(u+v)/2,v-u-.016,3.114,Math.max(spring(u),spring(v))+.045,.002,.62)
   q.beam([u,spring(u)+.082,.094+(j%2)*.003],[v,spring(v)+.082,.094+(j%2)*.003],.24,.391,ivory,M.STUCCO)
   q.b.quad(q.p(u,spring(u)+.098,.136),q.p(v,spring(v)+.098,.136),
    q.p(v,spring(v)+.361,.136),q.p(u,spring(u)+.361,.136),warm,M.STUCCO)
  }
  q.box((a+b)/2,4.112,.072,b-a,.043,.057,metal,M.METAL)
  if(!l)continue
  const p=q.sub((a+b)/2,-1.835,0,2.939)
  station(p,l===2?1:0,1.93,iron,walnut)
  q.box((a+b)/2,5.544,-2.977,2.112,.041,.311,0xffe9bf,M.GLOW)
  q.box((a+b)/2,5.921,-3.232,.107,.408,6.37,0x745a43,M.PLANK,47)
 }
 for(let x of [-7.353,-2.357,2.176,7.341])q.box(x,(3.03+spring(x)+.274)/2,.088,
  Math.abs(x)>6?.403:.284,spring(x)-2.733,.446,warm,M.STUCCO)
}
function screen(f,l){
 const r=rng(5809)
 f.box(-286.359,.855,-210.919,4.984,1.522,.293,ivory,M.STUCCO,31)
 f.box(-286.412,1.612,-210.893,5.07,.101,.373,stone,M.STONE)
 f.box(-286.45,1.902,-211.963,5.284,2.005,.273,stone,M.STUCCO,29)
 if(!l)return
 for(let i=0;i<5;i++)bush(f,-288.231+.927*i,1.643,-211.454,.559,.575,
  i%2?0x4a633e:0x41573a,r,l)
}
export function office580(f,l,g){
 if(g){
  g.rect(f,-286.496,-228.525,15.262,34.114,.043)
  g.rect(f,-286.389,-211.196,5.116,.859,.042)
  return
 }
 const q=f.sub(-286.475,-211.316,-.0022)
 q.box(0,2.778,-17.086,15.176,5.881,34.117,ivory,M.STUCCO,14)
 for(let [x,w]of [[-7.388,.464],[-2.529,.632],[2.137,.511],[7.238,.606]])
  q.box(x,1.551,-.133,w,3.079,.615,warm,M.STUCCO,15)
 q.box(-.124,1.508,-.451,4.861,3.116,.384,stone,M.STUCCO,29)
 q.box(4.521,2.739,-.015,5.197,.478,.308,warm,M.STUCCO)
 q.box(4.523,1.334,-.163,4.846,2.379,.165,0xb5aa98,M.METAL,15)
 for(let j=1;j<6;j++)q.front(4.529,.15+.395*j,-.073,4.776,.019,0x8e8574,M.METAL)
 q.box(0,3.036,.429,15.703,.136,2.874,0xc9beae,M.METAL)
 q.box(0,3.043,1.862,15.716,.103,.094,0x979386,M.METAL)
 if(l)for(let i=0;i<5;i++)q.box(-6.236+3.137*i,2.967,.791,1.237,.031,.151,0xfff0dc,M.GLOW)
 barrel(f,l,ivory)
 upper(f,l)
 stair(f,l)
 screen(f,l)
 const p=q.sub(0,-34.173,pi)
 service(p,l,5.276,.029,metal)
 for(let i=-2;i<3;i++)pane(p,l,i*2.569,4.291,.067,1.631,1.237,metal,0x536263,1,2)
}
