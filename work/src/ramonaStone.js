// The stonework in the de Lemos court is laid in large uneven pieces.
// Cut the paving to the walls, then round each arris with a bevel.
// Use the same polygon for the whole upper face so that its grain
// continues across the fan of triangles.
import {abs,min,max,pi,TAU,sin,cos,hypot,floor,ceil,mix,clamp,rng,tint,blend,M} from './palette.js'
import {Frame} from './mesh.js'
import {lathe} from './tableware.js'
import {stair,steps520} from './ramona520Plan.js'
import {sign} from './atlas.js'

const sandstone=0xb49b77,warm=0xd1b496,iron=0x302c28,black=0x292725
const cream=0xe4d7be,terracotta=0xb97652
const blue=0x285caa,vermilion=0xe73541
const {X,Z,n,inner,outer,m,run,rise,floor:y0}=stair
const y=t=>y0+rise*t

// Half-plane clipping for the polygonal flagstones.
function clip(poly,x,z,r){
 let result=[]
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const [a,b]=poly[i],[u,v]=poly[j]
  let A=a*x+b*z-r,B=u*x+v*z-r
  if((A>0)!==(B>0))result.push([mix(a,u,A/(A-B)),mix(b,v,A/(A-B))])
  if(A<=0)result.push([a,b])
 }
 return result
}
function paver(f,pts,height,base,c,l,space=.016,material=M.CUT_STONE){
 if(pts.length<3)return
 const count=pts.length,b=f.b,x=pts.reduce((u,p)=>u+p[0],0)/count,z=pts.reduce((v,p)=>v+p[1],0)/count
 const q=(i,y,s)=>{
  let [u,v]=pts[(i+count)%count],k=clamp(s/max(.04,hypot(u-x,v-z)),0,.239)
  return f.p(mix(u,x,k),y,mix(v,z,k))
 }
 const a=f.p(x,height,z),sn=space*(l?.93:.5)
 const B=min(.013,max(0,height-base)*.66)
 for(let j=0;j<count;j++){
  const t=q(j,height,sn),u=q(j+1,height,sn)
  if(hypot(t[0]-u[0],t[2]-u[2])<.0011)continue
  const r=q(j,height-B,space*.296),s=q(j+1,height-B,space*.296)
  b.tri(a,t,u,c,material,[0,1,0],[x,z,pts[j][0],pts[j][1],pts[(j+1)%count][0],pts[(j+1)%count][1]])
  if(l&&B>.0011&&space>0)b.quad(r,s,u,t,tint(c,.946),M.CUT_STONE)
  if(height>base+B+.001)b.quad(q(j,base,space*.284),q(j+1,base,space*.284),s,r,tint(c,.821),M.CUT_STONE)
 }
}
export function courtFloor(b,l){
 const f=new Frame(b,0,0,0),r=rng(5201925)
 const x=60.005,z=53.545,w=16.729,h=5.068
 f.flat(x+w*.5,y0-.026,z+h*.5,w,h,0x716559,M.CONCRETE)
 if(!l){
  f.flat(x+w*.5,y0-.006,z+h*.5,w,h,0xb0a08f,M.PEBBLE)
  return
 }
 const block=(x,z,u,v,scale)=>{
  const n=ceil((u-x)/scale),m=ceil((v-z)/scale),seeds=[]
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)
   seeds.push([x+(i+r.b(.091,.892))*(u-x)/n,z+(j+r.b(.094,.909))*(v-z)/m])
  for(let [a,c] of seeds){
   let t=[[x,v],[u,v],[u,z],[x,z]]
   for(let [A,C]of seeds){
    if(abs(A-a)+abs(C-c)>scale*3.181||a===A&&c===C)continue
    t=clip(t,A-a,C-c,((A+a)*(A-a)+(C+c)*(C-c))*.5)
    if(!t.length)break
   }
   const pigment=blend(0x9c9187,0xc4b296,r.b(.11,.86))
   paver(f,t,r.b(.151,.163),.131,tint(pigment,r.b(.881,1.085)),l,.0159)
  }
 }
 block(x,z,65.761,z+h,.508)
 block(65.761,55.713,x+w,z+h,.558)
 // The run parallel to the storefront was repaired with smaller,
 // rectilinear blocks. Individual cut returns taper at the courtyard.
 for(let a=69.043;a<76.53;){
  const W=min(76.535-a,r.b(.328,.571))
  for(let v=57.897;v<58.591;){
   let h=min(58.592-v,r.b(.15,.364))
   paver(f,[[a,v+h],[a+W,v+h],[a+W,v],[a,v]],.165,.144,tint(0xa99175,r.b(.941,1.107)),1,.012)
   v+=h
  }
  a+=W
 }
}
function rubble(f,l,x,y,z,w,h,d,c,r){
 const jag=min(w,h,d)*.139,cut=r.b(.54,1.37)*jag
 const corners=[[-.5,-.5],[-.5,.5],[.5,.5],[.5,-.5]]
 let P=[]
 for(let [i,[s,t]]of corners.entries()){
  let X=x+w*s+r.b(-cut,cut)*.219,Y=y+h*t+r.b(-cut,cut)*.334
  let a=[X-2*s*cut,Y],b=[X,Y-2*t*cut]
  if(i%2)P.push(b,a);else P.push(a,b)
 }
 const a=f.p(x,y,z+d*.5+jag*.138)
 const back=P.map(([u,v])=>f.p(u,v,z-d*.5))
 const front=P.map(([u,v])=>f.p(u,v,z+d*.5-r.b(-.029,.842)*jag))
 for(let i=0;i<8;i++){
  const j=(i+1)%8
  f.b.tri(a,front[j],front[i],tint(c,r.b(.961,1.032)),M.CUT_STONE)
  if(l)f.b.quad(back[i],front[i],front[j],back[j],c,M.CUT_STONE)
 }
}
function curls(f,l,x,y,z,R,side=1,fall=1){
 if(!l)return
 const p=i=>{
  const rad=R*(1-.878*i),a=i*6.772
  return [x+side*rad*cos(a),y+fall*rad*sin(a),z]
 }
 let n=l===2?13:8
 for(let k=0;k<n;k++)f.pipe(p(k/n),p((k+1)/n),.011,black,M.IRON,.011,5)
}
function pot(f,l,seed,s=1){
 const r=rng(seed),v=f.sub(0,0)
 lathe(v,[[.087,0],[.123,.172],[.129,.173],[.128,.205],[.101,.203]].map(a=>a.map(q=>q*s)),blue,M.GLAZE,l===2?12:8)
 v.pole(0,0,.198*s,.006,.102*s,0x44362b,M.SOIL)
 if(!l)return
 for(let i=0;i<(l===2?15:5);i++){
  const phi=i*2.3882,t=r.b(.067,.238)*s,X=t*cos(phi),Z=t*sin(phi),Y=s*r.b(.198,.404)
  const c=r.pick([0x485333,0x466036,0x637243,0x849b52])
  if(l===2)v.pipe([0,.173*s,0],[X,Y,Z],.0029,c,M.MATTE,.0027,4)
  const O=[X,Y,Z]
  for(let k=0;k<3;k++){
   const a=phi+k*2.094
   v.b.tri(v.p(...O),v.p(X+.033*s*cos(a-.644),Y+.021*s,Z+.033*s*sin(a-.644)),
    v.p(X+.064*s*cos(a+.121),Y+.017*s,Z+.064*s*sin(a+.121)),c,M.MATTE)
  }
  if(i%3===0)for(let k=0;k<5;k++){
   const a=k*1.256
   v.ball(X+.028*cos(a)*s,Y+.044*s,Z+.029*sin(a)*s,.025*s,tint(vermilion,1-.051*k),M.MATTE,.022*s,.023*s,4)
  }
 }
}
function stairPier(f,l){
 const r=rng(5201926)
 const v=f.sub(X,Z)
 // Carved fragments and a projecting moulding below the central newel.
 v.pole(0,0,.105,.993,.389,0x938266,M.CUT_STONE,.372,9)
 for(let k=0;k<5;k++){
  const count=k===1?5:7
  for(let i=0;i<count;i++){
   const a=TAU*(i+.5*(k%2))/count
   let t=v.sub(-sin(a)*.321,cos(a)*.321,a)
   rubble(t,l,0,.249+.192*k,0,2.598/count,.195,.168,tint(sandstone,r.b(.846,1.186)),r)
  }
 }
 for(let [h,R,H]of [[.419,.428,.048],[.474,.461,.085],[.536,.417,.055],[.944,.423,.099],[1.009,.443,.039],[1.081,.418,.106]])
  v.pole(0,0,h,H,R,tint(warm,r.b(.882,1.119)),M.CUT_STONE,R-.006,11)
 if(l)for(let i=0;i<11;i++){
  const a=i*TAU/11
  let t=v.sub(-sin(a)*.427,cos(a)*.427,a)
  t.ring(0,.913,.011,.084,.078,.024,warm,M.CUT_STONE,10)
 }
 v.pole(0,0,1.117,1.772,.034,iron,M.IRON,.029,10)
 v.ball(0,2.914,0,.069,iron,M.METAL,.112,.069,9)
}
export function courtSteps(b,l){
 const f=new Frame(b,0,0,0),r=rng(5261925),N=n+m
 for(let t=0;t<N;t++){
  let low=t>=n?y(t+1)-.231:.114
  const A=steps520(t,inner),B=steps520(t+1,inner),C=steps520(t+1,outer),D=steps520(t,outer)
  let P=[A,D,C,B]
  if(t<n)P.splice(2,0,steps520(t+.5,outer+.017))
  const h=y(t+1)
  paver(f,P,h-.014,low,tint(sandstone,r.b(.789,1.04)),l,0,M.CUT_STONE)
  const blocks=l===2?3:1
  for(let k=0;k<blocks;k++){
   const frac=(d)=>inner+d*(outer-inner),n0=k/blocks,n1=(k+1)/blocks
   const edge=(j,a)=>steps520(j,frac(a))
   paver(f,[edge(t-.012,n0),edge(t-.012,n1),edge(t+1,n1),edge(t+1,n0)],h,h-.103,tint(0xcbbba1,r.b(.867,1.103)),l,.012)
  }
  // A continuous, raked solid under the upper flight, capped below
  // coffee-coloured ironwork. Keep daylight under the high end.
  if(t>=n){
   const point=(xy,H)=>f.p(xy[0],H,xy[1])
   f.b.quad(point(A,y(t)-.342),point(B,h-.342),point(B,h-.05),point(A,y(t)-.034),cream,M.STUCCO)
   f.b.quad(point(A,y(t)-.342),point(D,y(t)-.342),point(C,h-.342),point(B,h-.342),cream,M.STUCCO)
  }
 }
 const L=X-run-stair.landing
 f.box(stair.landing+L/2,y(N)-.188,Z-(inner+outer)/2,L,.376,outer-inner+.143,cream,M.STUCCO)
 f.flat(stair.landing+L/2,y(N)+.002,Z-(inner+outer)/2,L,outer-inner+.146,0xaa6241,M.TILE)
 stairPier(f,l)
 // Straight posts continue into a scroll at the lower end of the wall
 // rail. Lower the fruit-shaped finial to the inside of the first turn.
 const p=(i,r,h)=>{
  let [x,z]=steps520(i,r)
  return [x,y(min(N,i+.5))+h,z]
 }
 for(let side of [inner,outer]){
  const outside=side===outer
  const end=outside?n+.251:N+L*m/run
  for(let i=outside?1:0;i<end-.01;){
   const j=min(end,i+.5)
   f.pipe(p(i,side,1),p(j,side,1),outside?.024:.028,iron,M.IRON,undefined,8)
   if(!outside&&l)f.pipe(p(i,side,.158),p(j,side,.158),.014,black,M.IRON,.014,6)
   i=j
  }
  for(let i=outside?1:0;i<end;i++){
   if(!outside||l&&i%2===1)f.pipe(p(i,side,0),p(i,side,1.018),i%4?.013:.023,black,M.METAL,undefined,6)
   if(!outside&&l&&i>=n){
    let [x,h,z]=p(i,side,.544)
    let v=f.sub(x-.134,z,0,h+.095)
    curls(v,l,0,.192,0,.111)
    curls(v,l,0,-.182,0,.111,-1,-1)
    if(i%2===1&&i<N+2){
     const q=v.sub(.021,.173,0,-.18)
     q.box(0,.069,0,.317,.033,.316,black,M.IRON)
     q.box(0,.148,-.104,.023,.261,.027,black,M.IRON)
     pot(q.sub(0,0,0,.079),l,536+i,1.16)
    }
   }
  }
 }
 const rail=f.sub(X+.039,Z+.047)
 rail.box(.094,2.717,0,.627,.236,.039,0x503624,M.PLANK)
 if(l){
  sign(rail,.102,2.755,.026,.496,.098,'524 & 526',0xe9c896,'Fraunces',483,4)
  sign(rail,.092,2.659,.026,.431,.061,'UPSTAIRS',0xe1bc82,'Fraunces',498,7)
  rail.pipe([0,2.996,.021],[.433,2.996,.021],.014,black,M.IRON)
  for(let x of [.035,.348])rail.pipe([x,2.976,0],[x,2.827,0],.009,iron,M.IRON)
  curls(rail,l,.405,2.968,.028,.063)
 }
}

export function bellCote(b,l){
 // A tiny pantile roof shelters the bell, set in a white niche on
 // the projecting shoulder of the masonry. Two carved stone brackets
 // support the narrow bench set into the base.
 const f=new Frame(b,63.204,58.588,pi),r=rng(1924520)
 f.box(0,.922,.164,1.843,1.506,.346,0x9a8367,M.CUT_STONE)
 f.box(0,1.921,.072,1.077,1.461,.187,cream,M.STUCCO)
 for(let s of [-1,1]){
  f.box(s*.631,1.824,.159,.367,1.092,.318,sandstone,M.CUT_STONE)
  f.box(s*.514,2.256,.187,.203,.56,.386,tint(sandstone,.839),M.CUT_STONE)
 }
 for(let k=0;k<5;k++){
  const n=k%2?4:5
  let a=-.939
  for(let j=0;j<n;j++){
   const end=j===n-1?.94:a+1.817/n+r.b(-.067,.079)
   rubble(f,l,(a+end)*.5,.315+.263*k,.352,end-a-.011,.265,.215,tint(sandstone,r.b(.801,1.138)),r)
   a=end
  }
 }
 for(let s of [-1,1])for(let k=0;k<5;k++){
  const w=.562-.069*k
  rubble(f,l,s*(.363+w*.5),1.617+.211*k,.308,w,.224,.221,tint(warm,r.b(.819,1.161)),r)
  if(k<3)rubble(f,l,s*(.352+w*.48),1.597+.213*k,.093,w+.031,.258,.267,tint(warm,.886),r)
 }
 const bronze=0x756048
 f.pipe([-.49,2.423,.348],[.49,2.423,.348],.027,iron,M.IRON)
 const bell=f.sub(0,.354,0,1.916)
 lathe(bell,[[.046,.235],[.146,.155],[.223,0],[.254,.003],[.246,.027],
  [.229,.029],[.201,.077],[.184,.113],[.139,.277],[.135,.327],[.122,.369],
  [.104,.397],[.037,.412],[.032,.453],[0,.454]],bronze,M.METAL,l===2?23:11)
 bell.pole(0,0,-.014,.519,.011,iron,M.IRON)
 bell.ball(0,-.036,0,.032,0x4a3c30,M.METAL,.066,.032,8)
 bell.ring(0,.457,0,.073,.065,.016,bronze,M.METAL,11)
 f.box(0,2.572,.322,1.123,.073,.678,0x674a34,M.PLANK)
 for(let j=-3;j<=3;j++){
  const x=.171*j
  for(let k=0;k<2;k++){
   let z=k*.29+.08,Y=2.722-z*.252+k*.026
   const clay=tint(terracotta,r.b(.861,1.155))
   let P=(i,k)=>f.p(x+.09*cos(pi*i/7),Y+.084*sin(pi*i/7)-.097*k,z+.389*k)
   for(let i=0;i<7;i++)f.b.quad(P(i,0),P(i,1),P(i+1,1),P(i+1,0),clay,M.TILE)
   if(l)f.ring(x,Y-.097,z+.391,.09,.084,.012,clay,M.CUT_STONE,9)
  }
 }
 for(let s of [-1,1]){
  const p=f.sub(s*.478,.521)
  rubble(p,l,0,.291,0,.343,.247,.214,warm,r)
  p.box(0,.428,.014,.321,.173,.319,sandstone,M.CUT_STONE)
  if(l){
   p.disk(0,.378,.161,.117,.102,warm,M.CUT_STONE,12)
   p.ring(0,.383,.178,.076,.073,.027,tint(warm,.868),M.CUT_STONE,14,0,TAU)
  }
 }
 f.box(0,.552,.539,1.451,.127,.357,0xb09a79,M.CUT_STONE)
}
