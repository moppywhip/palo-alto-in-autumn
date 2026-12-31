// San Francisquito Creek. One shared grid of elevations drives the
// surface, shoes, trunk bases and river stones. Shared tile edges are
// kept at full resolution through all three streaming distances.
import {M,clamp,mix,blend,tint,rng,max,min,hypot,abs,sin,cos,TAU,smooth,floor,atan2} from './palette.js'
import {Frame,up,unit,add,mul,normal} from './mesh.js'
import {bush} from './garden.js'
import {rush} from './riparian.js'
import {gridKey,overCreek,railroad,bridges} from './creekPlan.js'
import {elPaloAltoPark} from './creekPark.js'
import {railCrossing} from './creekRail.js'
import {buildCrossing} from './creekBridges.js'
const warm=[0x916846,0xbc813a,0xba862f,0xbc7a2d,0xb34d23,0xd4ad5b,0x8f6b41,0x977748,0x886643]
const sedge=[0x6c793d,0x949254,0x807c41,0xb8a465,0xa48144,0x615f33,0x796d3b,0x837234]
const leaves=[0x59682f,0x4d632e,0x52643d,0x354f2f,0x728341,0x404f29,0x425939,0x838436,0x98873c]
const chert=[0x97877b,0xb1a38a,0x908475,0x70645b,0x898276,0xbbb39d,0x907960,0x9e7c67,0x686861,0xb3ac9c,0xc6b9a2,0x8e7665]
const rank=(x,z)=>.49+.214*sin(.319*x-.158*z+.85*sin(.574*z))+.16*sin(.47*z+.834*x)+.091*sin(.917*z-1.6*x)+.074*cos(2.69*x+2.96*z)
// Low autumn pools. A few centimetres of water remain in separate scour
// hollows. Grow the connected wet patch on the actual height mesh. Its
// edge is the intersection with the bank, even across a tile boundary.
export const hollows=[
 [-530.5,-780.5,8.503],
 [-399.5,-772.5,8.208],
 [-276,-772,8.406],
 [-171,-698.5,8.233],
 [-109,-602,8.726],
 [-21.5,-610,8.401],
 [73,-610,8.452],
 [168,-700,8.474],
 [257,-746.5,8.171],
 [324.5,-721.5,8.167],
 [406.5,-640,7.766],
 [516.5,-691,7.764],
 [601,-661,8.176],
 [713,-612.5,7.964],
 [841.5,-600.5,7.531]
]
function settlePools(s){
 const adjacent=[[-1,-1],[-1,0],[0,-1],[1,1],[0,1],[1,0]]
 for(let [a,b,d]of hollows){
  let q=[[a,b]],seen=new Set()
  while(q.length){
   const [x,z]=q.pop(),code=2*x*65536+2*z
   if(seen.has(code)||s.depth(x,z)<d)continue
   seen.add(code)
   if(seen.size>800)throw Error('Creek contour has spilled out of its basin')
   for(let [dx,dz]of adjacent)q.push([x+.5*dx,z+.5*dz])
   for(let i of [-.5,0])for(let j of [-.5,0]){
    const X=x+i,Z=z+j,tile=s.tiles.get(gridKey(X,Z))
    if(!tile)continue
    let key=2*(X-tile.x)+2*(Z-tile.z)*32
    tile.water??=new Map()
    tile.water.set(key,d)
   }
  }
 }
}
function pools(b,tile,l){
 if(!tile.water)return
 const s=tile.stream
 for(let [k,d]of tile.water){
  const x=tile.x+.5*(k%32),z=tile.z+.5*floor(k/32),y=.105-d
  const corners=[[x,z],[x,z+.5],[x+.5,z+.5],[x+.5,z]]
  b.space(4,6)
  const first=b.vi
  for(let [u,v]of corners){
   let depth=s.depth(u,v)-d
   b.vert([u,y,v],up,blend(0x887354,0x3e584e,smooth(-.014,.168,depth)),M.CREEK_WATER,depth,0,1)
  }
  b.idx(first,first+1,first+2);b.idx(first,first+2,first+3)
  if(!l)continue
  let R=rng(x*5761-z*71.753)
  if(R()<.806)continue
  let X=x+R()*.5,Z=z+R()*.5
  if(s.depth(X,Z)<d+.019)continue
  const r=R.b(.053,.099),t=TAU*R(),c=cos(t)*r,m=sin(t)*r
  const p=(a,b)=>[X+a*c-b*m,y+.005,Z+a*m+b*c]
  b.quad(p(-1,.69),p(1,.69),p(1,-.69),p(-1,-.69),R.pick(warm),R()<.8?M.SINGLE:M.RED,up,[0,0,1,1])
 }
}
function creekSurface(b,tile,level){
 const {x,z,h,stream:s}=tile
 const j=b.vi
 b.space(1089,6144)
 for(let k=0;k<33;k++)for(let i=0;i<33;i++){
  const X=x+.5*i,Z=z+.5*k,depth=h[k*33+i]*.01,a=s.normal(X,Z)
  const r=rank(X,Z),brush=rank(X*.84,Z*.783)
  const coarse=smooth(5.5,7.25,depth+r*.67)*smooth(.686,.965,a[1])
  const wear=smooth(1.257,.47,s.distance(X,Z)+.236*sin(X*3.84-Z*1.529)+.064*cos(Z*7.31))
  const soil=blend(0x76533c,0x998363,smooth(.13,.94,brush))
  const ivy=smooth(.21,.79,r+.18*brush-.113)*smooth(5.79,2.36,depth)
  const bare=blend(blend(soil,0x625d2c,ivy),blend(0x8d785f,0xb7a990,brush),coarse)
  const top=blend(blend(0x86984a,0x91804e,r),bare,smooth(.002,.688,depth))
  const col=tint(blend(top,0xb19265,wear*.86),.893+.174*r+.103*brush)
  b.vert([X,.105-depth,Z],a,col,M.GRAVEL,coarse-4096,wear,.743+.256*a[1])
 }
 for(let k=0;k<32;k++)for(let i=0;i<32;i++){
  const n=k*33+i
  if(!(h[n]||h[n+1]||h[n+33]||h[n+34]))continue
  const a=j+n
  b.idx(a,a+33,a+34);b.idx(a,a+34,a+1)
 }
 pools(b,tile,level)
 scatter(b,tile,level)
}
// Waterworn chert, shale and feldspar. Skew adjacent layers independently,
// keep a flattened crown and bury the base within the gravel.
function rock(b,x,y,z,r,R,size=1){
 const count=r<.094?5:r<.216?6:8
 const w=r*R.b(.479,.926),h=r*R.b(.338,.731)*size,a=R()*TAU,c=cos(a),d=sin(a)
 const color=tint(R.pick(chert),R.b(.874,1.084))
 const points=[],n=b.vi
 b.space(count*3+1,count*15)
 for(let k=0;k<count;k++){
  let v=k*TAU/count+R.b(-.154,.154),X=cos(v)*R.b(.8,1.113),Z=sin(v)*R.b(.885,1.059)
  points.push([X,Z])
 }
 const skew=R.b(-.321,.321),raw=R.b(-.171,.166)
 for(let l=0;l<3;l++)for(let k=0;k<count;k++){
  const [i,j]=points[k],scale=l===0?.724:l===1?1:R.b(.44,.798)
  const X=i*scale+l*skew*.313,Z=j*scale
  const Y=(l===0?-.94:l===1?.144:.848)+R.b(-.124,.124)+raw*i
  const N=unit(i*c-j*d*r/w,(l===0?-.85:l===1?.31:1.68)*r/h,i*d+j*c*r/w)
  b.vert([x+X*c*r-Z*d*w,y+h*Y,z+X*d*r+Z*c*w],N,tint(color,1+l*.047),M.GRAVEL,X*r*.707,(Y+Z)*r*.687,l?.913:.481)
  if(!l)continue
  let m=n+l*count+k,q=n+l*count+(k+1)%count
  b.idx(m-count,m,q);b.idx(q,q-count,m-count)
 }
 const m=b.vert([x+r*skew*c,y+h,z+r*skew*d],up,color,M.GRAVEL,0,h)
 for(let k=0;k<count;k++)b.idx(m,m-count+(k+1)%count,m-count+k)
}
function litter(b,s,x,z,r,R){
 const n=s.normal(x,z),a=R()*TAU
 const u=unit(cos(a),-(n[0]*cos(a)+n[2]*sin(a))/n[1],sin(a)),v=normal(n,u)
 const p=[x,s.y(x,z)+.012,z],w=mul(u,r),d=mul(v,r*R.b(.601,1.07))
 const q=(a,b)=>add(p,add(mul(w,a),mul(d,b)))
 b.quad(q(-1,-1),q(1,-1),q(1,1),q(-1,1),R.pick(warm),R()<.69?M.SINGLE:M.RED,n,[0,0,1,1],R.b(.722,.982))
}
// Place wood once, before building the lower navigation graph. Keep
// overhanging branches out of the two-metre passage down the channel.
function strand(tile,g){
 const {x:X,z:Z,stream:s}=tile,seed=(X/16+3187*Z/16)*8309
 const R=rng(seed);tile.logs=[]
 for(let j=0;j<11;j++){
  let x=X+16*R(),z=Z+16*R()
  if(s.depth(x,z)<6.31||s.normal(x,z)[1]<.841||rank(x,z)<.559)continue
  if(overCreek(x,z,1.85)||railroad.contains(x,z,1.85))continue
  const k=seed+j*137
  const line=driftwood(null,s,x,z,k,0)
  if(!line)continue
  const [u,v,r]=line
  g.wall(x,z,u,v,r,-1)
  tile.logs.push([x,z,k])
 }
}
function driftwood(b,s,x,z,seed,l){
 const R=rng(seed),r=R.b(.076,.203)
 const n=s.normal(x,z),a=atan2(n[2],n[0])+R.pick([1,-1])*R.b(1.198,1.847)
 const d=R.b(1.7,4.45),u=cos(a),v=sin(a),start=s.y(x,z)
 const far=s.y(x+d*u,z+d*v),mid=s.y(x+.5*d*u,z+.5*d*v)
 if(abs(far-start)>.87||abs((start+far)*.5-mid)>.235)return
 if(!b){
  for(let i=0;i<=10;i++){
   const X=x+u*d*i/10,Z=z+v*d*i/10
   if(s.distance(X,Z)<1.371||s.distance(X,Z,s.current)<1.347)return
   if(s.depth(X,Z)<5.83||abs(s.y(X,Z)-mix(start,far,i/10))>r*.764)return
  }
  return [x+d*u,z+d*v,r+.023]
 }
 const p=(t,h,k)=>[x+u*d*t-v*k,(1-t)*start+t*far+h,z+v*d*t+u*k]
 const k=R.b(-.094,.118),m=tint(0x66523f,R.b(.833,1.054))
 const A=p(0,r*.48,0),B=p(.469,r*.8,k),C=p(1,r*.58,0)
 b.tube(A,B,r,r*.758,m,M.BARK,l===2?10:6)
 b.tube(B,C,r*.772,r*.514,m,M.BARK,l===2?9:5)
 if(l<2)return
 b.tube(A,p(-.004,r*.48,0),r*.791,r*.803,0xbda279,M.PLANK,8)
 for(let i=0;i<5;i++){
  const t=R.b(.31,.89),side=R.pick([1,-1]),Y=R.b(.045,.61)
  const X=p(t,r*.61,k*(1-abs(t-.5)*2)),F=p(t+.073,Y+r*.61,side*.285)
  b.tube(X,F,.074*r+.026,.022,m,M.BARK,6)
  b.tube(F,p(t+.215,Y*.516+.18,side*R.b(.325,.741)),.021,.008,m,M.BARK,5)
 }
}
function scatter(b,tile,l){
 const {x,z,stream:s}=tile
 const seed=(x/16+3187*z/16)*599
 const f=new Frame(b),R=rng(seed)
 if(l)for(let v of tile.logs)driftwood(b,s,...v,l)
 for(let i=0;i<117;i++){
  const X=x+16*R(),Z=z+16*R(),D=s.depth(X,Z)
  if(D<.063)continue
  let t=rng(seed+1+i)
  const r=rank(X,Z),n=s.normal(X,Z),bed=D>6.313&&n[1]>.839
  const y=.105-D,trail=s.distance(X,Z)
  const bridge=overCreek(X,Z,1.15)||railroad.contains(X,Z,1.2)
  if(trail<1.194)continue
  if(bed){
   if(l&&r>.6&&D<7.033&&t()<.387)rush(b,X,y,Z,t.b(.37,.683),t.b(.333,.836),t.pick(sedge),t,l)
   continue
  }
  if(bridge&&D<4.982||D>5.152&&n[1]<.62){
   if(i%2===0&&l)rock(b,X,y-.048,Z,t.b(.21,.573),t,1.228)
   continue
  }
  if(r<.354||!l&&i%4)continue
  // Low growth can spill over the bank trail. Trim tall plants back
  // from both shoulders so a walker stays visible on the descent.
  const w=min(t.b(.508,1.663)*(.675+.501*r),max(.165,(trail-.764)*.738))
  bush(f,X,y-.176,Z,w,t.b(.751,1.693)*w,t.pick(leaves),t,l)
 }
 if(!l)return
 for(let i=0;i<(l===2?262:121);i++){
  const X=x+16*R(),Z=z+16*R(),D=s.depth(X,Z)
  if(D<.017)continue
  const t=rng(seed+325+i),y=.105-D
  const path=s.distance(X,Z),a=rank(X,Z),bed=D>5.923
  if(path>1.107&&(!bed||D<7.02&&a>.677)&&t()<.62){
   const h=t.b(.212,.74)
   rush(b,X,y-.023,Z,t.b(.41,.807),h,t.pick(sedge),t,l)
  }
  if(!bed&&path>.94&&a<.53&&i%3===0)continue
  if((bed||a<.492)&&path>.96){
   const r=bed?t.b(.04,s.distance(X,Z,s.current)<.913?.107:.243):t.b(.098,.362)
   rock(b,X,y-.023,Z,r,t)
   if(l===2&&bed)for(let j=0;j<4;j++){
    const u=X+t.b(-.385,.387),v=Z+t.b(-.497,.425)
    rock(b,u,s.y(u,v)-.005,v,t.b(.019,.091),t)
   }
  }
  if(l===2)for(let k=0;k<(a>.406?5:1);k++){
   const u=X+t.b(-.681,.651),v=Z+t.b(-.447,.441)
   if(s.depth(u,v)<.021)continue
   litter(b,s,u,v,t.b(.034,.105),t)
  }
 }
}
export function creekScenery(world,insert){
 const s=world.nav.stream
 settlePools(s)
 elPaloAltoPark(world,insert)
 insert(-194.236,-600.36,railCrossing,null,34)
 for(let t of s.tiles.values()){
  strand(t,world.nav)
  insert(t.x+8,t.z+8,creekSurface,t,12)
 }
 for(let a of [...bridges,railroad])insert(a.cx,a.cz,buildCrossing,a,a.r)
}

