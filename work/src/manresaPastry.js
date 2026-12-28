// Small bakes and the wider boules on the open shelf at 138.
// Rings along the loaf give the scored edge and laminations a silhouette,
// without a unique mesh or texture upload for each tray.
import {M,pi,TAU,cos,sin,rng,sqrt,tint,blend} from './palette.js'
import {unit} from './mesh.js'
import {sign} from './atlas.js'
const steel=0x999895,black=0x242424,paper=0xfff7e5,ivory=0xeec589
function bake(q,n,m,p){
 const b=q.b,j=b.vi
 b.space((n+1)*m,n*m*6)
 for(let i=0;i<=n;i++)for(let k=0;k<m;k++){
  const [x,y,z,a,h,d,c]=p(i/n*2-1,k/m*TAU,i)
  b.vert(q.p(x,y,z),unit(q.u*a-q.v*d,h,q.v*a+q.u*d),c,M.MATTE,0,0)
  if(i===n)continue
  const t=j+i*m+k,v=j+i*m+(k+1)%m
  b.idx(t,t+m,v+m);b.idx(t,v+m,v)
 }
}
export function croissant(q,l,r,chocolate=false){
 const phase=TAU*r(),length=r.b(.076,.088),height=r.b(.031,.035),size=r.b(.93,1.036)
 const brown=tint(chocolate?0xa55926:0xad561e,r.b(.92,1.13)),fold=[1.031,1.097,.921,.882]
 const n=l===2?24:10
 bake(q,n,l===2?10:7,(u,t,i)=>{
  const v=Math.abs(u),f=sin(t),g=cos(t),ridge=fold[Math.abs(i-n/2)%4]
  const y=chocolate?1-.23*v*v:1-.643*v**1.71,tip=1-v**n*.957
  const rad=size*ridge*tip*y
  const roll=chocolate?.061:.044,x=length*u+.0041*(1-v)*cos(t+phase+u*4.227)
  const z=g*roll*rad+(chocolate?0:.022*v*v)
  const c=blend(brown,ivory,Math.min(1,.23*(1-f)+2.81*Math.max(0,1-ridge)))
  const stain=tint(c,1-.143*cos(t*3+phase+i*.733)-.088*sin(t*7+i))
  return [x,Math.max(.001,height*(y*.911+rad*f)),z,u*.49+v**8*u*3+u*(ridge-1)*5,f,g,stain]
 })
 if(chocolate)for(let k of [-1,1])for(let z of [-.023,.019]){
  q.ball(k*(length-.014),.022,z,.0074,0x4f281e,M.MATTE,.009,.014,6)
 }
}
function kouign(q,l,r,fruit){
 const c=tint(0xaa571d,r.b(.791,1.16))
 q.pole(0,0,0,.033,.048,c,M.MATTE,.06,10)
 q.pole(0,0,.033,.014,.06,0xe4a658,M.MATTE,.057,12)
 if(!l)return
 for(let i=0;i<4;i++){
  const u=q.sub(0,0,pi*i/2)
  const v=u.sub(.039,.004,fruit?.061:-.441)
  v.ball(0,.047,0,.014,tint(c,1.13),M.MATTE,fruit?.012:.024,.033,7)
  if(l===2)u.beam([.043,.051,-.031],[.026,.057,.018],.007,.008,ivory,M.MATTE)
 }
 if(fruit){
  q.pole(0,0,.045,.007,.028,0xffd59c,M.MATTE,.028,9)
  q.ball(.002,.052,0,.018,0xac3622,M.GLAZE,.007,.02,8)
 }else q.ball(0,.044,0,.029,0xb66a27,M.MATTE,.014,.02,7)
}
function cookie(q,l,r){
 const col=tint(0x985826,r.b(.889,1.11))
 q.pole(0,0,0,.007,.056,col,M.MATTE,.061,13)
 q.pole(0,0,.007,.009,.061,tint(col,1.15),M.MATTE,.049,13)
 for(let i=0;i<(l===2?15:6);i++){
  const t=r()*TAU,R=r()*.049,a=q.sub(R*sin(t),R*cos(t),r()*TAU)
  a.box(0,.016,0,r.b(.005,.019),r.b(.005,.013),.011,r()<.653?0x462616:0xcfa668,M.MATTE)
 }
}
function serve(q,l,i,r){
 if(i<2)croissant(q,l,r,i===1)
 else if(i<4)kouign(q,l,r,i===2)
 else if(i===4)cookie(q,l,r)
 else{
  const c=tint(0x9d481c,r.b(.83,1.04))
  q.pole(0,0,0,.051,.038,c,M.MATTE,.054,10)
  for(let j=0;j<6;j++){
   const t=j*TAU/6,R=j===5?0:.028
   q.ball(R*sin(t),j===5?.069:.052,R*cos(t),.026,tint(c,r.b(.8,1.279)),M.MATTE,.027,.03,6)
  }
 }
}
function card(q,s){
 q.box(0,.034,0,.147,.052,.006,black,M.MATTE)
 q.box(0,.005,-.016,.12,.009,.023,0xb09f88,M.METAL)
 sign(q,0,.034,.005,.141,.026,s,paper,'Sans',720,1)
}
const names=['Croissant','Pain au chocolat','Guava danish','Kouign amann','Walnut cookie','Monkey bread']
export function displayTrays(f,l){
 const r=rng(1308)
 for(let j=0;j<2;j++)for(let i=0;i<3;i++){
  const k=[[0,3,1],[2,5,4]][j][i]
  const q=f.sub(.587*(i-1),-.376*j,0,.007+j*.106)
  if(j)q.box(0,-.064,0,.547,.113,.306,0xd1b78a,M.PLANK)
  q.box(0,.003,0,.578,.016,.341,steel,M.METAL)
  q.box(0,.015,0,.565,.009,.326,paper,M.MATTE)
  q.box(0,.019,.171,.576,.029,.005,steel,M.CHROME)
  if(!l){
   q.box(0,.052,0,.48,.064,.241,0xbf762d,M.MATTE)
   continue
  }
  card(q.sub(-.177,.178),names[k])
  // Empty spaces and the crumbs left on the paper after the rush.
  for(let x=0;x<3;x++)for(let z=0;z<2;z++){
   const a=r.b(-.11,.064),A=.179*(x-1)+r.b(-.004,.004),P=.142*(z-.5)+r.b(-.007,.008)
   const u=q.sub(A,P,a,.021)
   if(!((k===2&&x===0)||(k===3&&x===2&&z===1)||(k===1&&x===1&&z===0)||(k===0&&x===2&&z===0)))
    serve(u,j?1:l,k,r)
   if(l===2)for(let d=0;d<7;d++)
    u.box(r.b(-.084,.083),.001,r.b(-.079,.074),r.b(.001,.005),.003,.003,tint(0xc78b45,r.b(.647,1.322)),M.MATTE)
  }
 }
}
// A long score down the top of the loaf with a flour-dusted raised lip.
export function levain(q,l,r,wheat=false){
 const L=r.b(.129,.158),width=r.b(.077,.085),h=r.b(.045,.055),shade=r.b(.9,1.03)
 const crust=tint(wheat?0x753f22:0xad5d24,shade),flour=wheat?0xb99056:0xe0b67e
 bake(q,l===2?12:7,l===2?13:8,(u,t)=>{
  const a=t+.26*u,f=sin(a),g=cos(a),k=sqrt(1-u*u*.997),skin=1+.037*cos(4*u+7*a)+.024*sin(u*13)
  const lip=sin(t)>.957?k:0,edge=cos(t)<0
  const c=sin(t)>.95?(edge?0x683312:0xd68a3f):blend(crust,flour,Math.max(0,f*.67+.13*sin(6*t+8*u)))
  return [u*L,Math.max(.001,h*(.828+skin*f*k)+lip*(edge?.023:-.009)),
   g*width*k*skin,.67*u,k*f,k*g,tint(c,skin+.08*sin(23*u+5*t))]
 })
 if(l!==2)return
 for(let i=0;i<12;i++){
  const t=r.b(-.824,.834),x=t*L,z=width*t*.241-.006
  q.ball(x,h*(.828+sqrt(1-t*t))-.003,z,.009,r.pick([crust,0xb66523,0xf4c67d]),M.MATTE,.009,.006,5)
 }
}
export function standLoaves(q,l){
 const r=rng(33342)
 q.pole(0,0,.012,.306,.143,0xb07a45,M.PLANK,.181,13)
 for(let i=0;i<6;i++)q.pole(0,0,.038+.053*i,.029,.153+.006*i,0xe4af6b,M.PLANK,.155+i*.006,13)
 for(let i=0;i<9;i++){
  const a=TAU*i/8,t=q.sub(0,0,a),z=i===8?0:.113,x=r.b(-.029,.032),h=r.b(.594,.755)
  const p=y=>[x*y/h,y,z*1.242*y+.32*z]
  const c=tint(0xd48a3f,r.b(.783,1.103))
  t.pipe(p(.053),p(h-.059),.03,c,M.MATTE,.039,8)
  t.pipe(p(h-.059),p(h),.039,tint(c,.91),M.MATTE,.013,8)
  if(l===2)for(let y=.393;y<h-.071;y+=.094){
   const [u,,v]=p(y)
   t.pipe([u-.022,y,v+.028],[u+.019,y+.058,v+.043],.0074,0xffcf87,M.MATTE,.01,5)
  }
 }
}
