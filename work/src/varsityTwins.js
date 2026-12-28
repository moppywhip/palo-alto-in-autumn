// Six tall pointed lights, one roof. Two differently framed shop
// windows have entrances furthest from the party wall.
import {M,pi,sin,cos,sqrt,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {swing} from './doors.js'
import {glass} from './display.js'
import {paper,iron,silver} from './millwork.js'
import {wall} from './eastMasonry.js'
import {simmer,momo,width,inner,atRestaurant,entryRestaurant} from './university444Plan.js'
import {momoName,mountain,steamLabel,panda,menu448,steamNotice,open444} from './varsityTwinArt.js'

const plaster=0xe8cfaa,shade=0xb89c78,oak=0x604231,umbral=0x3d3229
const canvas=0xf2eee2,bronze=0x473734,steel=0xc4c2b9,butter=0xe2c688
const metal=M.METAL,wood=M.PLANK,sides=[-1,1]
const level=3.887,span=.493,spring=4.841,peak=5.521,cap=5.908

function pointed(f,l,x){
 // Circular arcs centered on either side of the midline meet at a point.
 const p=f.sub(x,0),H=peak-spring,O=(H*H-span*span)/(2*span),R=O+span
 const profile=h=>h<=spring?span:sqrt(R*R-(h-spring)**2)-O
 const frame=0x473a32,half=width/6
 const n=l===2?12:l?8:5
 const heights=[level]
 for(let j=0;j<=n;j++)heights.push(spring+H*j/n)
 for(let s of sides)for(let j=1;j<heights.length;j++){
  const y=heights[j-1],Y=heights[j],u=profile(y),v=profile(Y)
  const point=(X,y,z=0)=>p.p(s*X,y,z)
  p.b.quad(point(u,y),point(half,y),point(half,Y),point(v,Y),plaster,M.STUCCO,[0,0,-1])
  p.b.quad(point(u,y),point(v,Y),point(v,Y,-.194),point(u,y,-.194),shade,M.STUCCO,[s,0,0])
  if(j<heights.length-1)p.b.quad(point(0,y,-.173),point(u,y,-.173),point(v,Y,-.173),point(0,Y,-.173),0x47494b,M.GLASS,[0,0,-1])
  else p.b.tri(point(0,y,-.173),point(u,y,-.173),point(0,Y,-.173),0x47494b,M.GLASS,[0,0,-1])
  p.beam([s*(u-.024),y,-.142],[s*(v-.024),Y,-.142],.058,.082,frame,metal)
  if(l===2)p.beam([s*(u-.073),y,-.163],[s*(v-.073),Y,-.163],.019,.053,0x786356,metal)
 }
 wall(p,-half,half,peak,cap,plaster)
 p.box(0,level+.007,-.114,span*2+.008,.057,.236,0x916e51,wood)
 p.box(0,4.705,-.126,.044,1.519,.053,frame,metal)
 p.box(0,4.451,-.117,span*2-.064,.046,.052,frame,metal)
 if(l){
  p.box(0,4.929,-.129,span*2-.093,.043,.054,umbral,metal)
  for(let s of sides)p.box(s*.204,4.422,-.141,.021,1.031,.042,oak,metal)
  p.box(0,level+.033,-.197,span*2,.022,.055,0x927f68,wood)
 }
}
function cloth(q,l,w,h,folded){
 const D=folded?.21:.437,H=folded?.081:.128
 const f=q.sub(0,.016,0,h-.018)
 f.box(0,.004,.024,w+.124,.116,.141,shade,metal)
 const r=rng(folded?444:448)
 const n=l?27:7
 const wave=(u,t)=>f.p(w*(u/n-.5),-H*t+.013*sin(u*.477)*t,.014+D*t)
 for(let i=0;i<n;i++){
  const c=tint(canvas,r.b(.966,1.017))
  const y=u=>-H-.099+.012*cos(u*.814)
  const a=u=>f.p(w*(u/n-.5),y(u),.016+D)
  f.b.quad(wave(i,1),wave(i+1,1),wave(i+1,0),wave(i,0),c,M.FABRIC)
  f.b.quad(a(i),a(i+1),wave(i+1,1),wave(i,1),tint(c,.93),M.FABRIC)
 }
 f.pipe([-w/2,-H-.012,D],[w/2,-H-.012,D],.032,folded?butter:canvas,metal,.034,8)
 for(let s of sides){
  const x=s*w*.489
  f.box(x,-.052,-.031,.069,.106,.216,bronze,metal)
  if(l){
   f.pipe([x,-.082,-.003],[x,-H-.036,D],.015,silver,metal,.015,6)
   f.box(x,-H-.041,D-.033,.089,.046,.061,silver,metal)
   f.pipe([x,-.095,-.051],[x,-.263,.006],.008,silver,metal,.006,6)
  }
 }
}
function opening(f,l,t,join){
 const h=t.dh+.14,x=t.dx,u=t.dx*t.hinge+t.dw/2,z=t.inset
 const q=f.sub(0,-z)
 for(let s of sides){
  const a=s<0?-width*.5:u,b=s<0?-u:width*.5
  wall(f,a,b,-.161,h,plaster)
  f.sub(s*u,-z*.5,s*pi/2).front(0,h*.5,0,z,h,shade,M.STUCCO)
  f.box(s*(inner+u)*.5,h*.5,-z-.041,inner-u+.014,h,.149,0xe2c9aa,M.STUCCO)
 }
 wall(f,-width*.5,width*.5,h,level,plaster)
 f.box(0,.001,-z*.5,u*2+.105,.026,z+.124,0xbbb19a,M.CONCRETE)
 f.box(0,h+.017,-z*.5,u*2,.111,z+.02,shade,wood)
 q.box(0,h-.076,.008,u*2+.061,.133,.148,join,metal)
 q.box(0,h+.481,-.001,inner*2+.026,.988,.131,0xe6d6bd,M.STUCCO,62)
 const a=t.hinge*x-t.dw/2
 const c=t.hinge*(a-u)*.5
 const b=t===simmer?.156:.233
 q.box(c,b*.5,.008,u+a,b,.118,join,metal)
 q.box(-t.hinge*u,h*.5,.003,.074,h,.142,join,metal)
 const k=t===simmer?.247:.377
 glass(q,c,u+a,b-.003,h-.133,-.009,k)
 cloth(f,l,u*2+.016,h,t===simmer)
 swing(entryRestaurant(f.b,t),l,null,t.dw,t.dh,join,t===simmer?iron:silver,t.hinge)
 return {q,c,w:u+a,u}
}
function newSign(f,l){
 // Two parts mounted side by side. The peaks rise over a line of
 // smaller lettering next to the elongated wordmark.
 const type=momoName(),snow=mountain()
 for(let j=l?0:4;j<=5;j++){
  const z=.031+.013*j,d=(5-j)*.004
  sign(f,-.587+d,3.143-d,z,2.103,.917,type,j===5?0xb34b48:0x532925)
  sign(f,1.064+d,3.239-d,z,1.344,.467,snow,j===5?0x46668e:0x243140)
  sign(f,1.064+d,3.236-d,z+.002,1.344,.467,mountain(true),j===5?0xfff7e4:0xb6c5df)
 }
 f.box(1.082,3.01,.059,1.048,.144,.099,0x425473,metal)
 sign(f,1.083,3.013,.112,.961,.108,'Indo Nepali Cuisine',paper,'Sans',690,2,false,true)
}
function pane448(f,l){
 const {q,c,w,u}=opening(f,l,momo,bronze)
 q.box(c,.817,.003,w,.096,.148,bronze,metal)
 for(let i=1;i<3;i++){
  const x=c+w*(i/3-.5)
  q.box(x,1.356,.001,.082,2.349,.109,bronze,metal)
  if(l)q.front(x,1.346,.061,.053,2.301,0x594640,metal)
 }
 f.box(-u-.173,1.375,.011,.157,.087,.033,0x9e8a6d,metal)
 sign(f,-u-.173,1.382,.031,.143,.054,'448',paper,'Sans',680,3)
 newSign(f,l)
 if(!l)return
 q.box(c+.029,1.622,.016,.668,.368,.009,paper,M.FABRIC)
 sign(q,c+.031,1.621,.023,.605,.293,momoName(),0xa22f2c)
 sign(q,c+.031,1.529,.025,.415,.039,'PALO ALTO',0x334363,'Sans',680,7)
 const v=q.sub(0,0,pi)
 sign(v,-c-.033,1.619,-.009,.629,.313,mountain(),0x31536b)
 sign(q,c+w*.33,1.62,.019,.664,1.182,menu448())
 sign(v,-c-w*.33,1.62,-.015,.664,1.182,menu448())
 q.front(c-w*.327,1.298,.023,.204,.32,0xfff5df)
 sign(q,c-w*.327,1.371,.026,.166,.056,'OPEN',bronze)
 sign(q,c-w*.327,1.279,.026,.168,.038,'URBAN MOMO',0xb54a31)
}
function pane444(f,l){
 const {q,c,w,u}=opening(f,l,simmer,steel)
 // Frosted film covers only the bottom of the large fixed pane.
 q.front(c,.621,.001,w-.039,.958,0xacaeab,M.MATTE)
 q.front(c,1.098,.004,w-.044,.013,0xbbbdbb,metal)
 q.box(c,.1,.016,w-.057,.147,.143,silver,metal)
 sign(f,u+.178,1.972,.041,.258,.136,'444',0x916c3b,'Sans',550,5)
 sign(q,c+.003,1.574,.019,1.249,.478,steamLabel(),0xf1ffff,'Sans',700,0,true)
 if(!l)return
 sign(q,c+.286,1.213,.018,.639,.209,panda())
 const v=q.sub(c-.831,-.214,0,1.618)
 v.box(0,0,0,.529,.296,.029,0x352929,metal)
 sign(v,0,.001,.019,.51,.291,open444(),paper,'Sans',700,0,true)
 for(let s of sides)v.pole(s*.187,.011,.146,.624,.006,silver,metal,.005,5)
 sign(q,c-.984,1.265,.012,.271,.214,steamNotice(0))
 const decal=q.sub(c+.957,-.064,0,1.636)
 decal.box(0,0,0,.338,1.181,.019,0x9a3123,M.MATTE)
 decal.disk(-.034,.369,.014,.105,.143,0xc6351d,M.GLAZE,17)
 decal.ring(-.034,.369,.019,.15,.192,.008,0xda6e36,M.GLAZE,18,-2.465,1.831)
 sign(decal.sub(0,0,pi),0,0,.014,.305,1.088,steamNotice(1))
 sign(q,c+.979,1.447,.024,.284,.596,steamNotice(1))
 q.front(c+.716,1.217,.014,.168,.256,0x18715c)
 q.front(c+.716,1.221,.017,.141,.221,paper,M.FABRIC)
 sign(q,c+.716,1.226,.021,.129,.041,'PASS',0x16613c)
 q.front(c+.951,1.907,.041,.227,.239,paper,M.FABRIC)
 for(let [j,t]of ['NO','PUBLIC','RESTROOM'].entries()){
  sign(q,c+.951,1.967-j*.055,.044,.189,.039,t,iron,'Sans',560,1)
 }
 q.pipe([c-.998,1.56,-.212],[c-1.094,.944,-.209],.006,creamCord,metal,.006,5)
 q.pipe([c-1.094,.944,-.209],[c-1.153,.221,-.266],.006,creamCord,metal,.006,5)
}
const creamCord=0xede4d7
export function twinStreet(b,l,eaves){
 const f=atRestaurant(b,simmer),g=atRestaurant(b,momo)
 pane444(f,l)
 pane448(g,l)
 for(let v of [f,g])for(let i=-1;i<=1;i++)pointed(v,l,width*i/3)
 eaves(g,l,width*.5,width*2,cap,0xa96843)
}
