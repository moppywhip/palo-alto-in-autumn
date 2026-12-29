// The two-sided tree walk connects the Sand Hill / Arboretum corner to
// the glass corner of Neiman Marcus. The stalls follow the pavilion
// frame. The two perimeter rows follow the bending public right of way.
import {M,pi,sin,cos,rng} from '../palette.js'
import {appleFrame} from './leases.js'
import {along,angle,point,site,local,arc} from '../stanfordMall/axis.js'
import {bays,pod,stop,crossing,lamp,signpost} from '../stanfordMall/parking.js'
import {slat,hedge,streetItem} from '../stanfordMall/walk.js'
import {deliveryTruck} from '../deliveryTruck.js'
import {pavement,install,block} from './structures.js'
import {bush,tuft} from '../garden.js'

const f=appleFrame(null,0),yaw=f.a-angle,P=pi*.5
const pt=(x,z)=>local(...point(f,x,z))
const coords=p=>p.map(v=>pt(...v))
const put=(plan,x,z,w,d,r=0,plant=true)=>pod(plan,...pt(x,z),w,d,yaw+r,plant)
const stripe=(plan,a,b,w=.111,y=.009,c=0xe7e1cf)=>slat(plan,pt(...a),pt(...b),w,y,c,M.WHITELINE)
const brass=0xc8b989,granite=0xd2c7ae
const crown=(plan,x,z,k,h,r,d)=>plan.tree(...pt(x,z),k,h,r,d)
const pave=(plan,p,c=granite,y=.146)=>pavement(plan,coords(p),c,y,M.AGGREGATE)
function incline(plan,a,b,w,y=.146,Y=0){
 const q=along(site(null),pt(...a),pt(...b))
 plan.incline(q.sub(0,0,-P),w,q.len,y,Y,0xbdb7a6,M.CONCRETE,2)
}
function treeWalk(plan){
 const c=-96.28
 // The narrow walk flares into two differently shaped islands. The
 // angled pedestrian crossings land in dropped kerbs at both ends.
 const foot=[-91.125,-70.187],top=[-92.499,-72.142]
 const cheek=([x,z],s)=>[x+s*1.174,z-s*.825]
 const bed=[[-100.02,-134.158],[-99.064,-136.464],[-98.052,-134.45],[-95.196,-135.854],[-96.191,-137.876],
  [-93.944,-141.724],[-91.261,-142.683],[-90.327,-141.841],[-90.38,-138.131],
  [-91.19,-135.594],[-91.581,-133.514],[-93.068,-133.027],
  [-93.068,-78.271],[-88.87,-78.255],[-88.12,-77.767],[-88.081,-73.329],[-88.59,-72.16],
  cheek(foot,1),cheek(top,1),cheek(top,-1),cheek(foot,-1),[-95.716,-67.335],[-97.424,-67.21],[-100.017,-68.336],
  [-100.038,-73.03],[-99.887,-78.376],[-99.887,-133.101]]
 pave(plan,bed)
 for(let i=0;i<14;i++){
  const [z,Z]=[-134.948+i*4.409,-134.948+(i+1)*4.409]
  stripe(plan,[c-1.799,z],[c+1.799,z],.094,.151,brass)
  if(i===13)stripe(plan,[c-1.799,Z],[c+1.799,Z],.094,.151,brass)
 }
 for(let side of [-1,1]){
  const x=c+side*2.431
  stripe(plan,[c+side*1.675,-134.96],[c+side*1.675,-72.376],.171,.153,0xad8871)
  for(let j=0;j<9;j++){
   const z=-131.746+j*6.841+(side<0?.151:0)
   putAtWalk(plan,x,z,side<0?1.684:1.524,6.244,j)
   if(j!==4&&j!==7)crown(plan,x,z+.248*(j%3-1),j%4===3?1:14,
      [7.182,8.692,8.336,9.106,6.456,8.786,7.926,7.836,8.254][j]+side*.229,3.166+(j%3)*.293,.218+(j%4)*.026)
   else streetItem(plan,...pt(x,z),yaw,'light',0,.154)
  }
 }
 // Corner link. Retain the dropped kerbs in the middle of each fan.
 const a=[-106.092,-156.42],b=[-101.273,-145.276],e=[-97.619,-137.174]
 const n=[-.919,.397]
 const side=(p,r)=>[p[0]+r*n[0],p[1]+r*n[1]]
 pave(plan,[side(a,-1.423),side(a,1.423),side(b,2.177),side(b,-2.177)])
 incline(plan,b,[-100.541,-143.644],3.181)
 crossing(plan,...pt(-100.541,-143.644),...pt(...e),4.709,0,'lines')
 incline(plan,e,[-96.624,-135.152],3.184,0,.146)
 // Both crossing edges line up with the oblique accessible kerb cut at
 // the store. Crossing paint is flush with the driving aisle.
 incline(plan,top,foot,2.87)
 crossing(plan,...pt(...foot),...pt(-85.858,-62.693),5.481,0,'lines')
 for(let [x,z,r]of [[-95.7,-70.77,1.077],[-93.443,-138.679,1.194]]){
  crown(plan,x,z,0,6.772,2.133,.207)
  const p=arc(x,z,r,0,pi*2,22).slice(0,-1)
  plan.surface(coords(p),.17,M.SOIL,0x785d41,0)
  plan.rim(coords(p),.185,.143,granite)
 }
}
function putAtWalk(plan,x,z,w,d,k){
 const p=coords([[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]])
 plan.surface(p,.156,M.SOIL,0x765639,0)
 plan.rim(p,.221,.144,0xbcb49c)
 install(plan,f.sub(x,z),(q,_,l)=>{
  for(let i of [-1,1]){
   q.box(i*w*.5,.187,0,.134,.091,d+.066,0xcfbaa2,M.AGGREGATE)
   q.box(0,.187,i*d*.5,w,.091,.134,0xcfbaa2,M.AGGREGATE)
  }
  if(!l)return
  const R=rng(831+x*337+z)
  for(let j=0;j<11;j++){
   const u=R.b(-.291,.291),v=(j-5)*.484
   if(j%3===0)bush(q,u,.161,v,R.b(.271,.537),R.b(.354,.628),R.pick([0x879247,0x666736,0x7d823b,0x506334]),R,l)
   else if(l===2)tuft(q,u,.152,v,.326,.542,[0x81803f,0x73773c,0x726f3b][k%3],R)
  }
 },0,d*.556)
}

// Each row ends at its own line of stalls. The north ends gradually
// step back to make space for the Sand Hill edge. Empty asphalt bays,
// planting pockets and the short cuts for crossing are kept distinct.
const rows=[
 [-102.692,-127.212,0,'?o??.?o..o?o.??o.?o'],
 [-90.271,-133.884,1,'_??o??.o..o?o?o.o?o??'],
 [-77.9,-133.718,0,'oo.o?..??__?o.o.o?o?o??'],
 [-72.427,-133.718,1,'.oo.o...o__?...oo.o?o?o'],
 [-59.903,-129.412,0,'..oo..?_.?.o?o.o?o?oo'],
 [-54.345,-129.412,1,'.?.?..._..?o??o?o?oo?'],
 [-41.387,-125.778,0,'...?o..o..o?o??o?oo'],
 [-35.903,-125.778,1,'o...?o.?.o?.o?o?ooo'],
 [-23.274,-121.245,0,'..?o??o?.?o?o?o?o'],
 [-17.758,-121.245,1,'..?.?o?oo.o??o?oo'],
 [-5.427,-118.522,0,'?...o.o?oo?o?o?o'],
 [.104,-118.522,1,'..o..o??o?o?o?oo'],
 [12.832,-114.445,0,'o?o?.o?o?o?o?oo'],
 [18.324,-114.445,1,'.?.?o?o?oo?o?o?'],
 [31.485,-110.817,0,'oo.?_?o?o?o?ox'],
 [36.98,-110.817,1,'o?o._?o?o?o?ox'],
 [50.724,-113.636,0,'oo?o?o?oo?o?oxo']
]
function stripes(plan){
 for(let [x,z,reverse,s]of rows)bays(plan,...pt(x,z),yaw+P,s,{reverse,rate:.499})
 for(let [x,z,w,d,r]of [
  [-75.046,-134.802,10.448,1.642,.196],[-75.129,-73.576,10.57,1.368,0],
  [-57.106,-130.704,10.321,1.544,.204],[-57.141,-73.648,10.531,1.359,0],
  [-38.634,-127.192,10.503,1.609,.185],[-38.646,-73.732,10.61,1.452,0],
  [-20.521,-122.751,10.388,1.7,.203],[-20.581,-74.126,10.472,1.728,0],
  [-2.662,-119.88,10.318,1.703,.163],[-2.684,-73.681,10.477,1.797,0],
  [15.537,-116.306,10.343,2.188,.197],[15.587,-73.793,10.521,1.662,0],
  [34.235,-112.565,10.345,1.881,.181],[34.247,-73.677,10.421,1.478,0],
  [50.419,-73.582,5.078,1.466,-.135],[50.859,-115.738,4.956,2.317,.198]
 ])put(plan,x,z,w,d,r)
 for(let [x,z]of [[-75.114,-107.814],[-57.158,-109.981],[34.337,-99.696]]){
  put(plan,x,z,1.31,1.31,P/2,false)
  lamp(plan,...pt(x,z),yaw,.105,8.876)
 }
 for(let [x,z]of [[-76.654,-134.977],[-55.868,-130.433],[-41.213,-127.683],[-18.204,-122.286],[-5.247,-120.359],[13.086,-116.822],[32.932,-112.872],[16.875,-73.686],[-1.163,-73.738],[32.511,-73.838],[50.696,-115.668]]){
  crown(plan,x,z,1,5.147+.621*cos(x),1.679+.206*sin(z),.156)
 }
}
export function westLot(plan){
 treeWalk(plan)
 stripes(plan)
 perimeter(plan)
 receiving(plan)
 plumEntry(plan)
}

// Three different bearings meet at the little service approach between
// Arboretum and the western corner of Neiman Marcus.
function perimeter(plan){
 function row(x,z,a,s,reverse=false,blocks=false,rate=.564){
  bays(plan,...pt(x,z),yaw+a,s,{reverse,blocks,rate})
 }
 row(-89.509,-148.416,.204,'oos?.o.o..??o?..o.?o.oo?.?..o?oo.??o??....??.?o',false,true,.312)
 row(76.919,-114.593,.177,'ooo.o?o?o.oo?o.',false,true,.669)
 row(-112.688,-141.99,2.01,'os.oooo.._.?o..__?o?o??o.__?.?o?',true,true)
 // Both sides of the short return aisle, the small triangular pocket
 // behind it and the split at the bend of the road.
 row(-116.579,-85.523,.419,'_o??.',true)
 row(-118.693,-80.226,.419,'_.o?o',false)
 row(-134.988,-67.646,.394,'?o?oo.??o.s.___',true)
 for(let [x,z,w,d,a]of [
  [-118.019,-81.663,1.735,10.641,.413],[-100.183,-75.022,1.712,6.313,.256],
  [-135.916,-66.882,1.564,5.582,.394],[-106.645,-54.11,1.788,5.09,.409]
 ])put(plan,x,z,w,d,a)
 for(let [x,z,t,h,w,D] of [[-116.951,-108.91,3,9.324,4.082,.292],[-116.39,-97.234,0,8.262,3.552,.327],[-123.797,-107.669,2,7.339,3.363,.29],[-118.162,-82.923,14,6.16,2.438,.182],[-135.53,-66.993,2,7.29,3.12,.353],[-106.493,-54.12,1,4.835,2.013,.172]]){
  crown(plan,x,z,t,h,w,D)
 }
 put(plan,-119.991,-104.337,3.115,17.191,.458)
 // Small cut-through past the pair of stalls on the island.
 stripe(plan,[-97.598,-64.292],[-130.696,-76.611],.121,.009,0xefc960)
}
function receiving(plan){
 for(let [x,z,k,a]of [[16.748,-61.057,9,-.027],[6.413,-60.997,3,.016]]){
  const q=f.sub(x,z,a)
  block(plan,q,k===9?7.958:6.792,2.336)
  install(plan,q,deliveryTruck,k,4.5)
 }
 stripe(plan,[-4.193,-62.493],[45.866,-62.493],.128)
 stripe(plan,[23.219,-59.477],[45.866,-59.477],.125)
 for(let j=0;j<18;j++)stripe(plan,[23.161+1.214*j,-62.421],[24.642+1.214*j,-59.51],.113,.013)
 plan.car(...pt(42.232,-61.108),yaw+pi,3,0x282d2c,.003)
 stripe(plan,[-87.774,-66.887],[60.448,-66.887],.132,.01,0xd7b267)
 incline(plan,[54.426,-74.978],[54.426,-72.668],2.63,.142,0)
 crossing(plan,...pt(54.426,-72.668),...pt(54.426,-59.384),2.918,0,'lines')
 incline(plan,[54.426,-59.384],[54.426,-57.132],2.63,0,.146)
 stripe(plan,[56.159,-63.469],[56.588,-72.248],.242)
 stop(plan,...pt(51.119,-64.851),yaw+P,true,4.048)
 stop(plan,...pt(73.628,-69.376),yaw-P,true,3.744)
 stop(plan,...pt(61.259,-77.116),yaw+pi,true,4.393)
 install(plan,f.sub(56.426,-59.104,P), (q,k,l)=>signpost(q,l,0xb82f24,'STOP'),0,1.141)
 const q=f.sub(56.426,-59.104)
 plan.nav.push(g=>g.post(q,0,0,.083))
}
function plumEntry(plan){
 // Plum Lane doglegs twice from Sand Hill. The medians between the
 // sidewalk and the entry lanes turn back toward the parallel rows.
 const west=[[53.111,-74.978],[55.741,-74.978],[57.744,-75.731],[59.217,-79.35],[59.767,-92.159],[59.942,-110.484],[60.691,-116.822],[61.895,-120.813],[58.053,-121.568],[57.801,-119.787],[55.703,-118.303],[53.682,-118.33],[53.111,-78.753]]
 const east=[[69.803,-83.106],[70.238,-111.21],[71.663,-116.473],[72.369,-118.599],[74.924,-118.08],[74.706,-115.969],[75.876,-114.099],[76.637,-111.873],[76.391,-74.015],[75.207,-73.78],[72.877,-74.941],[70.996,-77.499]]
 for(let p of [west,east])pave(plan,p,0xd3c6aa,.142)
 pave(plan,[[53.951,-123.326],[56.847,-122.93],[58.498,-120.69],[57.746,-116.982],[54.02,-117.813]],0xd4c8b5,.15)
 pave(plan,[[72.551,-119.39],[74.98,-119.381],[74.703,-117.631],[72.041,-117.301]],0xd4c8b5,.15)
 for(let [x,z,X,Z]of [[56.028,-115.031,55.759,-94.249],[55.752,-92.129,55.71,-78.894],[74.253,-111.856,73.755,-79.183]]){
  hedge(plan,pt(x,z),pt(X,Z),1.538,.674,.153,0x4d602f)
 }
 stripe(plan,[64.295,-76.866],[64.834,-114.814],.13,.01,0xffda85)
 stripe(plan,[65.101,-76.848],[65.647,-114.775],.138,.01,0xffda85)
 for(let [x,z,s]of [[79.57,-112.177,'_?o?oo.?o??ooo_'],[89.844,-103.619,'oo.o?_o?.?ox'],[95.787,-103.622,'o..o?_o?.?ox'],[107.91,-102.335,'s.o??_..oo?'],[113.545,-102.348,'?..o?_o..s?']]){
  bays(plan,...pt(x,z),yaw+P,s,{reverse:x===79.57||x===95.787||x===113.545,rate:.442})
 }
 for(let [x,z,w,d] of [[78.843,-73.27,5.631,1.681],[92.811,-72.004,10.126,2.135],[110.594,-72.211,10.434,2.111],[92.867,-104.491,10.228,1.822],[110.57,-103.476,10.265,2.321]]){
  put(plan,x,z,w,d)
 }
 for(let [x,z,h,d] of [[73.683,-90.915,13.814,4.09],[92.765,-89.075,11.979,4.072],[110.741,-88.097,12.026,4.182],[111.36,-72.022,8.672,3.36],[91.575,-104.327,8.639,3.583],[105.397,-104.451,8.846,3.912]]){
  crown(plan,x,z,0,h,d,.352)
 }
}
