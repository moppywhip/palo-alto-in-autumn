// 388 Cambridge. The masonry grid stops short of the east terrace.
// The two window rows in the west range are vertically continuous.
// The east range carries its storefront piers up to the second floor.
import {M,pi,rng} from './palette.js'
import {cal} from './calBirchPlan.js'
import {site,panel,edge} from './calBirchJoinery.js'
import {glass} from './display.js'
import {tuft} from './garden.js'
import {presidioBase} from './calCambridgeLagree.js'
import {roof388} from './calCambridgePresidioRoof.js'

const brick=0xbd7955,cap=0x5b5a56,sash=0x413f39,stone=0xd1c5b1
const tall=10.821,third=6.81,main=3.407,west=-1.808,front=-109.827
const bay=[27.263,32.994,38.713,44.432,50.151]
const blue=[0x39434a,0x3a4042,0x41434a,0x373e42,0x414445,0x423d3c]

// Dark cavities and the partially lowered shades sit behind real glass.
function windows(p,l,a,A,b,t,n,T=0,skip=0){
 const w=(A-a)/n,h=t-b,r=rng(Math.round((b+A)*8701))
 for(let i=0;i<n;i++){
  const x=a+w*(i+.5)
  p.front(x,(t+b)/2,-.184,w,h,r.pick(blue),M.MATTE)
  const drop=r()<.75?r.b(.091,.664):r.b(1.277,2.24)
  if(l&&drop>.14)p.front(x,t-drop*.5,-.113,w-.037,drop,0xb4b2a7,M.MATTE)
  glass(p,x,w,b,t,.003,.593)
  if(!l)continue
  p.front(x,b+.192,-.073,w-.029,.365,0x645c4e,M.MATTE)
  if(i%3===1&&l===2)p.front(x+.037,b+.521,-.069,.59,.334,0x2a2926,M.METAL)
 }
 for(let i=0;i<=n;i++){
  const u=a+i*w
  if(l)p.box(u,(t+b)*.5,0,.062,h,.086,sash,M.METAL,15)
  else p.front(u,(t+b)*.5,.012,.071,h,sash,M.METAL)
 }
 for(let y of [b,t,T||t-.826,skip])if(y)
  p.box((a+A)/2,y,.018,A-a,.063,.078,sash,M.METAL,l?51:1)
}
function railing(p,l,a,A,b,stops){
 const w=A-a
 p.box((a+A)/2,b+1.073,0,w,.047,.061,0x4a4641,M.METAL,31)
 for(let i=0;i<=stops;i++)p.box(a+w*i/stops,b+.529,0,.049,1.082,.046,sash,M.METAL,15)
 if(!l)p.front((a+A)/2,b+.54,-.008,w,1.047,0x6a655e,M.WINDOW)
 else for(let y=.18;y<1.02;y+=l===1?.311:.106)
  p.box((a+A)/2,b+y,-.004,w,.015,.019,0xa19e96,M.METAL,3)
}
function slab(p,a,A,y,depth,dark=false){
 p.box((a+A)/2,y-.227,-depth/2,A-a,.454,depth,dark?cap:brick,dark?M.METAL:M.BRICK,49)
}
function inset(q,l,a,A,h,d,stories){
 // Side walls run right to the edge of the inset in the brickwork.
 const y=stories===2?main:third
 edge(q,a+.049,0,a+.049,-d,y,tall,brick,M.BRICK)
 edge(q,A-.049,-d,A-.049,0,y,tall,brick,M.BRICK)
 const w=A-a,x=(a+A)/2
 for(let j=0;j<stories;j++){
  const b=third-j*3.403
  windows(q.sub(0,-d),l,a,A,b+.06,b+2.798,4)
  railing(q.sub(0,-.058),l,a+.02,A-.02,b,4)
  const isTopRoof=j===0
  if(isTopRoof){
   q.box(x,10.251,-d-.113,w,.906,.341,cap,M.METAL,1)
   q.box(x,10.765,-d-.103,w+.024,.115,.417,sash,M.METAL,31)
  }else slab(q,a,A,b+3.403,d+.201,true)
 }
 slab(q,a,A,h,d+.246,true)
}
function masonry(q,l){
 const westPiers=[.485,2.983,5.483,7.988,13.421,15.946,18.469,20.982]
 for(let p of [0,4]){
  const a=westPiers[p]-.427,A=westPiers[p+3]+.427
  slab(q,a,A,tall,.532)
  slab(q,a+.854,A-.854,main+.283,.563)
  for(let i=p;i<p+4;i++){
   const x=westPiers[i],first=i===p,last=i===p+3
   const w=first||last?.854:.697,y=first||last?.134:main+.283
   q.box(x,(y+tall-.454)/2,-.257,w,tall-.454-y,.514,brick,M.BRICK,13)
   if(last)continue
   const u=x+w/2,v=westPiers[i+1]-(i===p+2?.427:.3485)
   slab(q,u,v,third+.284,.442)
   windows(q.sub(0,-.217),l,u,v,3.686,6.646,1,5.479)
   windows(q.sub(0,-.219),l,u,v,7.086,10.394,1,9.051)
  }
 }
 inset(q.sub(0,-.013),l,8.415,12.994,main,1.934,2)
 inset(q.sub(0,-.012),l,21.409,26.906,third,2.054,1)
 const face=q.sub(0,-.037),up=q.sub(0,-.089)
 slab(face,26.906,50.508,third,.623)
 slab(up,26.914,50.512,tall,.47,true)
 for(let i=0;i<bay.length;i++){
  const x=bay[i]
  face.box(x,3.242,-.244,.714,6.228,.488,brick,M.BRICK,13)
  up.box(x,8.589,-.221,.704,3.556,.442,cap,M.METAL,13)
  if(i===4)continue
  const a=x+.357,A=bay[i+1]-.357
  windows(face.sub(0,-.198),l,a,A,3.686,6.382,3,5.471,4.614)
  windows(up.sub(0,-.216),l,a,A,6.827,10.387,3,9.471,8.182)
  panel(face,a,A,3.257,3.686,-.181,cap,M.METAL)
  if(l)for(let j=0;j<=6;j++)face.front(a+(A-a)*j/6,3.473,-.178,.018,.426,0x3e403f,M.METAL)
 }
}


function east(p,l){
 // The steel balconies project over the separate shop terrace at
 // the public-lot end. The deep opaque service wall turns the corner.
 const face=p.sub(53.34,0,-pi/2)
 const door=face.sub(0,-3.114)
 panel(face,19.316,27.083,2.932,tall,0,stone)
 panel(face,14.36,19.316,.086,2.953,0,stone)
 for(let y of [main,third]){
  slab(face,.048,19.316,y,2.832,true)
  windows(door,l,.168,19.315,y+.046,y+2.98,13)
  railing(face.sub(0,-.081),l,.086,19.273,y,13)
  railing(p.sub(0,-.133),l,50.561,53.213,y,2)
  if(l){
   const r=rng(y*1100)
   for(let i=0;i<7;i++){
    const x=1.028+2.564*i
    face.box(x,y+.243,-.591,2.413,.466,.473,0x756b59,M.METAL,31)
    face.box(x,y+.482,-.592,2.444,.047,.528,0xa99e8c,M.METAL,15)
    for(let j=-2;j<=2;j++){
     const u=x+.423*j
     face.ball(u,y+.641,-.569,.286,r.pick([0x617138,0x5e733c,0x4d6536]),M.MATTE,.258,.231,6)
     if(l===2)tuft(face,u,y+.493,-.384,.386,.463,0x69773e,r)
    }
   }
  }
 }
 // At the top, the roof steps back to the door rather than cantilevering.
 panel(door,0,19.316,9.767,tall,0,cap,M.METAL)
 face.box(9.72,9.953,-.064,19.166,.207,.121,cap,M.METAL,31)
 for(let i=0;i<8;i++){
  const x=.154+i*2.717
  face.box(x,8.406,-.106,.131,2.918,.132,cap,M.METAL,15)
  face.box(x,9.937,-1.622,.129,.153,3.072,cap,M.METAL,51)
 }
}
function gardenSide(p,l){
 const north=p.sub(53.34,-27.083,pi),wall=0xccbdab
 const u=3.153,v=18.982,x=32.839,X=46.411
 for(let [a,A]of [[0,u],[v,x],[X,53.284]])panel(north,a,A,3.402,tall,0,wall)
 for(let [a,A,n]of [[u,v,11],[x,X,9]]){
  for(let k=0;k<2;k++){
   const b=k?third:main
   windows(north.sub(0,-.074),l,a,A,b+.402,b+3.04,n)
   panel(north,a,A,b-.374,b+.402,0,wall)
  }
  panel(north,a,A,9.842,tall,.003,wall)
 }
 const w=p.sub(.057,-27.083,pi/2)
 panel(w,0,26.912,.032,6.819,.003,stone)
 for(let [a,A]of [[0,5.936],[11.924,18.247],[23.836,26.925]])
  panel(w,a,A,6.819,tall,.001,stone)
 for(let [a,A]of [[5.936,11.924],[18.247,23.836]])inset(w,l,a,A,third,3.025,1)
}
function draw(b,r,l){
 const f=cal(b),q=f.sub(west,front)
 presidioBase.draw(f,l)
 masonry(q,l)
 east(q,l)
 gardenSide(q,l)
 roof388(q,l)
}
export const presidio=site(59743,draw,presidioBase.block,presidioBase.grade,presidioBase.extent)
