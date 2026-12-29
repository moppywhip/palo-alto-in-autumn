import {M,pi,TAU,ceil,floor,sin,cos,rng,max,min,tint} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {bush,tuft} from '../garden.js'
import {site,local,point,along,angle} from './axis.js'
import {drifts,blades} from './flowers.js'
import {milk,chrome,black,brass,glow} from './shopfront.js'
import {slat} from './walk.js'

const iron=0x383a39,steel=0x474642,clay=0xac7e52,ivory=0xeae0cb
// The recent courts are lit by shallow dark dishes hovering over slim
// forked posts. Their three tapered stays are visible in silhouette.
export function dish(plan,x,z,a=0,h=4.353,y=.15){
 plan.add(x,z,.576,luminaire,[x,z,a,h,y])
 plan.light(x,z,h*1.527,.927)
 plan.nav.push(g=>g.post(site(null),x,z,.123))
}
function luminaire(b,[x,z,a,h,y],l){
 let f=site(b,y).sub(x,z,a)
 f.pole(0,0,0,.127,.156,iron,M.METAL,.151,10)
 f.pole(0,0,.117,h-.926,.072,steel,M.METAL,.049,8)
 f.pole(0,0,h-.873,.341,.058,iron,M.METAL,.037,8)
 f.pole(0,0,h-.539,.041,.03,glow,M.GLOW,.031,8)
 for(let i=0;i<3;i++){
  const q=f.sub(0,0,i*TAU/3)
  q.pipe([0,h-1.023,.036],[0,h-.073,.368],.021,iron,M.METAL,.016,5,false)
  if(l){
   q.pipe([0,h-.863,.063],[0,h-.067,.327],.009,0x63625e,M.METAL,.009,5,false)
   q.box(0,h-.059,.345,.063,.064,.078,iron,M.METAL)
   q.pole(0,.108,.125,.016,.019,black,M.METAL,.017,5)
  }
 }
 f.pole(0,0,h-.09,.072,.382,iron,M.METAL,.413,l?16:10)
 f.pole(0,0,h-.093,.048,.347,0xfff2cc,M.GLOW,.345,l?15:9)
 f.pole(0,0,h-.019,.026,.346,0x6c685b,M.METAL,.303,12)
}
export function splines(plan,p,d=.088,y=.153,c=0xb8ac98,m=M.AGGREGATE){
 for(let i=1;i<p.length;i++)slat(plan,p[i-1],p[i],d,y,c,m)
}
function flagged(b,[x,z,a,w,d,y,r,pattern],l){
 if(!l)return
 const q=site(b,y).sub(x,z,a)
 const R=rng(r??x*12.933+z*702.191)
 const n=ceil(d/.953),dz=d/n
 const tone=[0xdcd3c4,0xd5c9b6,0xc4baad][pattern]
 for(let j=0;j<n;j++){
  let u=-w*.5,v=(j+.5)*dz-d*.5
  while(u<w*.5-.008){
   const X=min(w*.5,u+R.pick([.922,1.763,1.27,1.896]))
   const W=w*.5-X<.342?w*.5-u:X-u
   if(l===2){
    q.flat(u+W*.5,.004,v,W-.011,dz-.01,tint(tone,R.b(.936,1.043)),M.AGGREGATE)
    q.flat(u+W,.004,v,.009,dz-.003,0x8b8172,M.MATTE)
   }
   u+=W
  }
  q.flat(0,.006,v-dz*.5,w-.013,.009,0x958a7a,M.MATTE)
 }
}
// Light variations in the aggregate of saw-cut paving. Continuous
// tactile strips have their own fall and shine against the coarser wash.
export function paving(plan,x,z,w,d,a=0,y=.15,pattern=0){
 const q=site(null,y).sub(x,z,a)
 const r=ceil(w/19.93),n=ceil(d/20.23)
 for(let i=0;i<r;i++)for(let j=0;j<n;j++){
  const u=w*((i+.5)/r-.5),v=d*((j+.5)/n-.5)
  const [X,Z]=local(...point(q,u,v))
  plan.add(X,Z,Math.hypot(w/r,d/n)*.51,flagged,[X,Z,a,w/r,d/n,y,null,pattern])
 }
}
export function lined(plan,A,B,d,y=.15,pattern=0){
 const dx=B[0]-A[0],dz=B[1]-A[1]
 paving(plan,(A[0]+B[0])*.5,(A[1]+B[1])*.5,Math.hypot(dx,dz),d,Math.atan2(dz,dx),y,pattern)
}
function planting(b,[x,z,a,w,d,y,h,k,back],l){
 const p=site(b,y).sub(x,z,a)
 const stone=0xb0997b,stone2=0xe2d5bd,earth=0x785639
 p.box(0,h*.5,0,w,h,d,stone,M.AGGREGATE,15)
 p.box(0,h-.026,0,w+.045,.064,d+.047,stone2,M.LIMESTONE)
 p.flat(0,h+.008,0,w-.433,d-.475,earth,M.SOIL)
 if(back){
  const t=p.sub(0,d*.5-.204)
  t.box(0,h+.045,0,w-.114,.084,.437,stone2,M.CUT_STONE)
  for(let s of [-1,1])t.box(w*.373*s,h+.312,-.169,.046,.508,.047,steel,M.METAL,31)
  for(let i=0;i<2;i++)t.box(0,h+.257+i*.174,-.153,w-.127,.147,.046,tint(clay,.921+i*.084),M.MAPLE)
  if(l===2)for(let s of [-1,1])for(let i of [0,1])t.disk(s*w*.373,h+.256+i*.174,-.129,.012,.012,chrome,M.CHROME,7)
 }
 if(!l)return
 if(k>=0)drifts(p,0,h+.017,back?-.097:0,w-.501,d-(back?.644:.501),l,k,1,.379)
 else{
  const n=ceil((w-.349)/.516),R=rng(711*x+z*133)
  for(let i=0;i<n;i++){
   let u=(w-.417)*((i+.5)/n-.5)
   let c=R.pick([0x657437,0x728053,0x687a3a,0x7e943c,0x878844])
   bush(p,u,h,R.b(-.063,.063),.438,R.b(.373,.621),c,R,l)
   if(l===2)blades(p,u,h,d*.343,.306,.46,0x919950,R,9)
  }
 }
}
export function bed(plan,x,z,w,d,k=0,a=0,back=0,y=.15,h=.366){
 plan.add(x,z,Math.hypot(w,d)*.5+.282,planting,[x,z,a,w,d,y,h,k,back])
 const p=site(null,y).sub(x,z,a)
 plan.nav.push(g=>g.rect(p,0,0,w,d,.045))
 if(back){
  const seat=p.sub(0,d*.5-.122)
  const n=max(1,floor((w-.029)/.812))
  plan.bench(seat,n,.793,h+.087)
  if(back>1)plan.seat(seat.sub(n%2?0:.401,0),back)
 }
}
function splitPot(f,l,k,w){
 const v=w*.5,dark=0xe4decd
 const low=[[v*.79,.111,v*.83],[-v*.79,.111,v*.83],[-v*.79,.111,-v*.83],[v*.79,.111,-v*.83]]
 const top=[[v,.77,v],[-v,.77,v],[-v,.77,-v],[v,.77,-v]]
 f.box(0,.069,0,w*.689,.136,w*.715,0x73695a,M.STONE,15)
 for(let i=0;i<4;i++){
  let j=(i+1)%4
  f.b.quad(f.p(...low[j]),f.p(...low[i]),f.p(...top[i]),f.p(...top[j]),dark,M.MATTE)
 }
 f.box(0,.774,0,w+.003,.052,w+.003,dark,M.CUT_STONE,31)
 f.flat(0,.804,0,w-.18,w-.18,0x524234,M.SOIL)
 if(!l)return
 drifts(f,0,.806,0,w-.201,w-.211,l,k,14,.34)
 const R=rng((f.x+f.z)*9824)
 blades(f,.07,.803,.023,.178,.668,0x6e7738,R,9)
 blades(f,-.099,.803,.021,.263,.882,0x5e703a,R,8)
}
export function cube(plan,x,z,k=1,w=1.188,y=.15,a=0){
 const f=site(null,y).sub(x,z,a)
 plan.nav.push(g=>g.rect(f,0,0,w*.937,w*.937,.044))
 plan.add(x,z,.974,(b,o,l)=>splitPot(site(b,y).sub(x,z,a),l,k,w))
}
function barrier(q,l){
 q.pole(0,0,0,.071,.135,iron,M.METAL,.123,9)
 q.pole(0,0,.061,.842,.091,steel,M.METAL,.089,9)
 q.pole(0,0,.901,.022,.091,0xd7ceb0,M.METAL,.081,9)
 if(l){
  q.pole(0,0,.179,.036,.093,iron,M.METAL,.094,9)
  q.pole(0,0,.863,.036,.097,0xc7c3ae,M.METAL,.094,9)
 }
}
export function bollards(plan,A,B,n,y=.15){
 let p=along(site(null,y),A,B)
 for(let j=0;j<n;j++){
  const u=(j/(n-1)-.5)*p.len
  plan.nav.push(g=>g.post(p,u,0,.103))
  const [x,z]=local(...point(p,u,0))
  plan.add(x,z,.192,(b,k,l)=>barrier(site(b,y).sub(x,z),l))
 }
}
