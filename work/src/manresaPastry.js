// Small bakes and the wider boules on the open shelf at 138.
// Rings along the loaf give the scored edge and laminations a silhouette,
// without a unique mesh or texture upload for each tray.
import {steaming} from './kettle.js'
import {M,pi,TAU,cos,sin,rng,sqrt,tint,blend} from './palette.js'
import {unit} from './mesh.js'
import {surface,brioche,dough,gloss} from './tableware.js'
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
export function croissant(q,l,r,chocolate=false,warm=false){
 const phase=TAU*r(),length=r.b(.076,.088),height=r.b(.031,.035),size=r.b(.93,1.036)
 const color=tint(chocolate?0x9f4821:0xa84b18,r.b(.92,1.13))
 const dark=tint(color,.701),gold=0xe99440,crumb=0xffda8b
 let top=[0,0,0],sample=-1
 const crust=(a,b,x)=>blend(a,b,Math.min(1,Math.max(x,0)))
 if(chocolate){
  // A rolled sheet with two chocolate sticks has a blunt end and an
  // open cross section. Continue the curl up the side facing the aisle.
  const body=length*.808,H=height*.948,depth=.052*size
  const rounded=x=>Math.sign(x)*Math.abs(x)**.772
  surface(q,l===2?24:13,l===2?26:12,(u,t)=>{
   const a=u*TAU,x=2*t-1,bow=1-x*x
   const flute=.028*sin(23*x+a+phase)+.016*sin(11*x+3*a)+.013*cos(a*7+x*61)
   const taper=1+flute+.099*bow-.122*x**8
   const twist=a+.124*x+.035*cos(31*x)
   const fold=Math.exp(-225*(twist-.42-.104*sin(phase+x*3.3))**2)
   const z=depth*rounded(cos(twist))*taper+.002*fold
   const rise=rounded(sin(twist))
   const y=Math.max(.001,H*(1.015+rise*(taper-.157*fold)))
   const A=body*x+.0024*cos(2*a+phase)
   const glaze=crust(gold,color,.11+rise*.879+flute*3.73)
   const c=crust(glaze,crumb,x**12*.498+fold*.926)
   if(y-7*(A*A+z*z)>sample){top=[A,y,z];sample=y-7*(A*A+z*z)}
   return [A,y,z,c,.972-.24*x**16]
  },brioche)
  for(let d of [-1,1]){
   // Leave the cut end with visible concentric layers. The last ring
   // goes under the lip of the outer crust.
   surface(q,l===2?30:14,l===2?16:6,(u,t,j)=>{
    const a=u*TAU+.174*d,g=rounded(cos(a)),h=rounded(sin(a))
    const z=.94*t*g*depth,y=H*(.984+.947*t*h)
    const wave=.5+.5*cos(15*t*pi+a*2)
    const X=body-.005*t**14+.0021*wave+.0018*cos(a*3+t*6+phase)
    return [d*X,Math.max(.001,y),z,crust(0xc67230,crumb,.41+.382*wave),.863]
   },brioche,true,d<0)
   for(let s of [-1,1]){
    const z=s*.021,y=.022+.002*cos(s*2+phase)
    q.ball(d*body,y,z,.0086,0x3a1913,M.GLAZE,.0063,.0082,8)
    if(l===2)q.ball(d*(body+.002),y-.006,z-.002,.0045,0x512118,M.GLAZE,.005,.0067,6)
   }
  }
 }else{
  // Each turn of the sheet has a toasted crown, a split revealing
  // pale crumb, and a thin raised edge. Wrap the cut lines around
  // the belly as they run out to the two forward-curving horns.
  const half=l===2?37:16,n=l===2?26:16
  surface(q,n,half*2,(u,t,i)=>{
   const x=t*2-1,v=Math.abs(x),s=x<0?-1:1
   const a=TAU*u,h=sin(a),g=cos(a)
   const head=Math.cos(a*.5-.746)**2
   const center=.044*(v*v-.339)
   const spiral=.146*head*sin(v*pi*1.504)*s+.131*g*(1-v)+.049*cos(phase+x*4.2)
   const X=x+spiral+.011*sin(phase+x*5)*g
   const turns=(l===2?4.5:3.5)*(v-.158*v*(1-v))*1.036+.042*g+.095*sin(a+x*13.56+phase)+.149*s
   const fold=1-(turns-Math.floor(turns))
   const ridge=.5-.5*cos(TAU*fold)
   const groove=Math.exp(-110*(fold-.136)**2)
   const opening=.145*ridge-.189*groove+.036*cos(6*a+phase+i*.72)+.019*sin(12*a-x*22)+.066*fold**7
   const tap=(1-.719*v**1.36)*(1-.962*v**24)
   const r=tap*(.918+opening)
   const y=Math.max(.0012,height*(.964-.594*v**1.6-.292*v**12+h*r))
   const z=center+g*.0446*r*size
   const A=length*X
   const toasted=crust(gold,dark,.314+h*.33+ridge*.275+.096*sin(a*4+6*v+phase))
   const c=crust(toasted,crumb,.971*groove+.79*fold**6+.133*(1-h))
   if(y-5*(A*A+z*z)>sample){top=[A,y,z];sample=y-5*(A*A+z*z)}
   return [A,y,z,c,.975-.19*groove]
  },brioche)
 }
 if(warm)steaming(q,...top,.421)
}
function kouign(q,l,r,fruit){
 // Four folded corners from a square of laminated dough. The butter
 // leaks into the tin, leaving a dark, slightly flared caramel foot.
 const c=tint(0x9f4219,r.b(.876,1.115)),phase=(c%107)*.12
 const rim=fruit?.026:.011,cream=0xffdaa2
 const rings=[
  [.003,.001,c],[.043,.001,0x7b3219],[.047,.002,0x9d4520],
  [.049,.009,0xbb5b1b],[.05,.017,0x9c3d18],[.054,.027,0xec9c43],
  [.055,.03,c],[.054,.032,0xc46a26],[.056,.035,0xffcc7a],
  [.057,.039,c],[.056,.042,0xa24011],[.053,.046,0xde7f2f],
  [.048,.049,0xe7913d],[.045,.048,0xffc575],[.042,.051,0x914015],
  [.037,.05,0xcb6123],[rim+.004,.047,0xffda81],[rim,.043,0xb66928],[.001,.04,c]
 ]
 surface(q,l===2?48:28,rings.length-1,(u,t,j)=>{
  let [R,y,col]=rings[j]
  const a=u*TAU+.31*phase-.407*t*t
  const g=.5+.5*cos(4*a+.21*sin(a*3+phase)-.84*t)
  const lift=Math.max(0,1-((j-13)/7)**2)
  const seam=Math.exp(-22*g)
  y+=lift*((fruit?.008:.015)*(1-g)+.0023*sin(3*a+phase)+.001*cos(9*a))
  R+=(g-.5)*.005+.00074*cos(15*a+phase+t*3)
  if(j>8&&j<17){
   R+=lift*(.012*g-.007)
   col=blend(col,0x682709,.573*seam)
  }
  const k=.937+.091*cos(12*a+t*8)+.052*sin(7*a+phase)
  return [R*cos(a),y,R*sin(a),tint(col,k),.963-.131*seam]
 },brioche)
 if(fruit){
  surface(q,24,8,(u,t)=>{
   const a=u*TAU,v=t*pi*.5
   const R=.031*cos(v)*(.936+.057*sin(4*a+phase))
   return [R*cos(a),.041+.011*sin(v),R*sin(a),tint(cream,1-.177*(1-t))]
  },dough)
  surface(q,22,9,(u,t)=>{
   const a=u*TAU,v=(t-.18)*1.917
   const R=.019*cos(v)*(1+.077*sin(3*a))
   return [.001+R*cos(a),.051+.0082*sin(v)+.0014*cos(a*4)*R/.02,.003+R*sin(a),blend(0xa6361b,0xd23d23,t)]
  },gloss)
 }else{
  for(let i=0;i<4;i++){
   const a=i*pi/2+phase*.31+.39
   const f=q.sub(.012*cos(a),.012*sin(a),a-.48)
   f.ball(-.001,.048,0,.02,tint(c,1.07),brioche,.012,.012,8)
  }
 }
}
function cookie(q,l,r){
 const col=tint(0x985826,r.b(.889,1.11)),phase=r()*TAU
 // A craggy, slightly domed centre and a lacy browned edge.
 surface(q,l===2?29:20,9,(u,t,j)=>{
  const a=TAU*u,g=.54*cos(a*7+phase+t*3)+.45*sin(a*13-t*6)
  const R=.059*(j<3?[.015,.982,1][j]:1-(j-2)**2/49)
  const y=j===0?.001:.002+.012*Math.sin(t*pi*.657)+.005*t+.0024*g
  const s=R*(1+.066*g)
  return [s*cos(a),y,s*sin(a),tint(col,.771+.448*t+.151*g)]
 },brioche)
 for(let i=0;i<(l===2?16:10);i++){
  const t=r()*TAU,R=r()*.049,a=q.sub(R*sin(t),R*cos(t),r()*TAU)
  const y=.016-.002*R/.049
  if(i%3===0){
   a.ball(0,y,0,.0083,0xbe8052,brioche,.0058,.0068,6)
   a.ball(.004,y+.002,.002,.004,0xdaa472,brioche,.0045,.0051,5)
  }else a.ball(0,y,0,.0069,0x442017,gloss,.005,r.b(.004,.009),6)
 }
}
function serve(q,l,i,r,warm){
 if(i<2)croissant(q,l,r,i===1,warm)
 else if(i<4)kouign(q,l,r,i===2)
 else if(i===4)cookie(q,l,r)
 else{
  const c=tint(0x883c17,r.b(.83,1.04))
  const twist=TAU*r()
  const skirt=[[.035,.001],[.039,.004],[.044,.021],[.049,.026],[.048,.029],[.053,.037],[.053,.043],[.002,.04]]
  surface(q,27,skirt.length-1,(u,v,j)=>{
   const t=u*TAU,w=sin(11*t+twist+v*3)
   const [R,h]=skirt[j]
   return [(R+.0017*w)*cos(t),h+.002*w*v,R*sin(t),tint(c,.981+.16*w+.109*cos(6*v))]
  },brioche)
  for(let j=0;j<6;j++){
   const t=j*TAU/5+twist,R=j===5?0:.031
   const piece=q.sub(R*sin(t),R*cos(t),t,.051+(j===5?.016:r.b(-.006,.007)))
   surface(piece,l===2?17:11,10,(u,v)=>{
    const a=TAU*u,g=(v-.5)*pi
    const curl=cos(5*a+twist+8*v)*.5+.5*sin(3*a+5*g+j)
    const radius=(.027+.0029*curl)*cos(g)
    return [radius*cos(a),(.027+.002*curl)*sin(g),radius*sin(a),tint(c,.96+.182*curl+.184*v)]
   },brioche)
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
    serve(u,l,k,r,l===2&&x===0&&z===1)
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
