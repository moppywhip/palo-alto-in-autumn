// Three completely different shop fits sit behind the shared tile dado.
// Keep the shirt press aisle, the satin curtains and the back bench under
// their own fittings, with the same room extents as the lighting grid.
import {M,pi,rng,tint} from './palette.js'
import {atPair} from './university460Plan.js'
import {finalShops,tailor,gv,phone,shopSeats,eliteRows,phoneRows,gvSpots} from './university468Plan.js'

const white=0xf2eee4,steel=0xb5b6ae,silver=0xc7c3b9,taupe=0xd4c09f
const black=0x22232a,cider=0x8a4c30,honey=0xbb7a42,red=0xc65b31
const metal=M.METAL,wood=M.MAPLE,vinyl=M.VINYL,sides=[-1,1]
function ground(f,t,l){
 const dark=t===gv,clean=t===tailor
 const z=t.inset,H=t.depth,w=t.u*2+.057,D=H-z+.016
 const c=dark?0x9d643f:clean?0xd2be9f:0x9e907f
 f.box(0,-.066,-(H+z)*.5,w,.129,D,tint(c,.678),wood,31)
 if(!l)return
 const n=clean?10:dark?26:22,W=w/n,r=rng(t.x*3)
 for(let j=0;j<n;j++){
  const x=W*(j+.5)-w/2
  let d=z
  for(let i=0;d<H;i++){
   const len=clean?W:r.b(i?.847:.303,1.968),a=Math.min(H,d+len)
   const b=a-d
   if(b>.015){
    const p=clean?((i+j*3)%7===0?0xb69e82:c):c
    const u=r(),v=r()
    f.flat(x,0,-(d+a)*.5,W-.003,b-.003,tint(p,r.b(clean?.933:.847,1.131)),
     clean?M.TERRAZZO:wood,[u,v,u+W*.439,v+b*.496])
   }
   d=a
  }
 }
 const u=t===gv?.974:t===tailor?.929:1.087
 const rgt=f.sub(t.dx,-t.inset-.367,0,.004)
 rgt.flat(0,0,0,u,.602,t===tailor?0x644a37:t===gv?0x694847:0x343745,M.FABRIC)
 if(l===2)for(let j=-9;j<=9;j++){
  rgt.flat(0,.002,0+j*.026,u-.072,.009,t===phone?0x4c4f55:0x875e45,M.FABRIC)
 }
}
function walls(f,t){
 const h=t.ceiling-t.y,w=t.u*2,D=t.depth
 const c=t===tailor?0xeee1c9:t===gv?0xf3dfbd:0xe7e3e1
 const trim=t===tailor?0x5e4035:t===gv?0x673c2c:0x34353a
 for(let s of sides){
  const q=f.sub(s*t.u,-(D+.147)*.5,s*pi/2)
  q.front(0,h*.5,0,D-.112,h+.011,c,M.STUCCO)
  q.box(0,.059,.017,D-.196,.114,.037,trim,wood)
  q.box(0,h-.061,.029,D-.213,.119,.071,t===phone?black:white,wood)
  if(t===phone){
   q.box(0,2.436,.021,D-.477,.193,.059,red,vinyl,29)
   q.box(0,2.587,.016,D-.478,.034,.047,black,vinyl)
  }else{
   q.box(0,h-.125,.043,D-.226,.037,.089,t===gv?taupe:steel,wood)
  }
 }
 const q=f.sub(0,-D)
 q.front(0,h*.5,0,w+.023,h+.028,c,M.STUCCO)
 q.box(0,.067,.011,w,.139,.047,trim,wood)
 q.box(0,h-.075,.013,w,.119,.053,t===phone?black:white,wood)
 f.box(0,h+.079,-(D+.166)*.5,w+.053,.158,D-.116,t===gv?0xead1af:white,M.STUCCO,32)
}
function drop(f,t,l,rows,clean){
 const h=t.ceiling-t.y,D=t.depth,w=t.u*2,C=clean?0xe2d9c7:0xd3cecb
 const offset=clean?.852:1.055
 const K=clean?1.163:.811
 for(let d of rows)for(let s of sides){
  const x=offset*s
  f.box(x,h-.036,-d,.551,.071,K,C,metal)
  f.box(x,h-.071,-d,.504,.027,K-.071,clean?0xfff9e6:0xedfbff,M.GLOW,47)
  if(l===2){
   for(let k=-2;k<=2;k++)f.box(x+.087*k,h-.088,-d,.008,.011,K-.088,white,metal)
   for(let k=-4;k<=4;k++)f.box(x,h-.091,-d+k*K*.094,.503,.009,.007,steel,metal)
  }
 }
 if(!l)return
 const color=clean?0xcbbda8:0xa6a39f
 for(let j=-3;j<=3;j++)f.box(j*w/7,h-.005,-D*.5,.015,.019,D-.528,color,metal,47)
 for(let i=0;i<rows.length;i++){
  const d=(rows[i]+(rows[i-1]||1.039))*.5
  f.box(0,h-.008,-d,w-.119,.019,.011,color,metal,47)
 }
}
function track(f,l){
 const h=gv.ceiling-gv.y,c=0x6b5741
 for(let s of sides){
  f.box(s*.845,h-.034,-7.391,.043,.076,13.178,c,metal)
  for(let [i,d]of gvSpots.entries()){
   const z=-d+.063*s
   f.pole(s*.844,z,h-.174,.122,.016,c,metal,.015,6)
   const u=.799+.046*(i%2)
   f.pipe([s*u,h-.141,z],[s*1.007,h-.304,z+.065],.064,c,metal,.091,10)
   f.pipe([s*1.009,h-.304,z+.065],[s*1.021,h-.316,z+.068],.084,0xffecce,M.GLOW,.081,10)
   if(l)f.pipe([s*.918,h-.224,z+.039],[s*.986,h-.28,z+.058],.082,taupe,metal,.089,10)
  }
 }
}
function seat(q,k,style,l){
 const waiting=style==='waiting',polished=style==='wood'
 const c=waiting?0x262b34:polished?cider:0x423b32
 const m=polished?wood:vinyl
 const r=waiting?.518:.461
 q.box(0,.393,.026,r,.102,.417,c,m)
 q.beam([0,.404,-.134],[0,.865,-.243],.068,r,c,m)
 if(l){
  q.ball(0,.439,.011,r*.489,tint(c,1.277),m,.033,.209,8)
  q.box(0,.891,-.243,r+.037,.056,.075,c,m)
  if(!polished)for(let s of sides){
   q.beam([s*r*.466,.462,-.154],[s*r*.466,.839,-.246],.046,.051,tint(c,1.317),vinyl)
  }
 }
 if(waiting||polished){
  const color=polished?honey:steel,mat=polished?wood:M.CHROME
  for(let s of sides){
   q.beam([s*.202,.005,-.181],[s*.19,.381,-.164],.035,.035,color,mat)
   q.beam([s*.192,.005,.201],[s*.183,.365,.18],.036,.036,color,mat)
   q.beam([s*.193,.363,.186],[s*.193,.622,.174],.027,.028,color,mat)
   q.box(s*.202,.614,-.006,.058,.044,.438,c,m)
  }
 }else{
  q.pole(0,0,.067,.286,.034,silver,M.CHROME)
  q.pole(0,0,.245,.122,.081,black,vinyl)
  for(let i=0;i<5;i++){
   const r=q.sub(0,0,i*1.25664)
   r.beam([0,.088,0],[0,.079,.242],.031,.042,black,vinyl)
   if(l)r.ball(0,.039,.243,.036,black,vinyl,.04,.036,6)
  }
 }
}
export function shopRooms468(b,l){
 for(let t of finalShops){
  const f=atPair(b,t)
  walls(f,t)
  ground(f,t,l)
  if(t===gv)track(f,l)
  else drop(f,t,l,t===tailor?eliteRows:phoneRows,t===tailor)
 }
 shopSeats(b,(q,k,style)=>seat(q,k,style,l))
}
