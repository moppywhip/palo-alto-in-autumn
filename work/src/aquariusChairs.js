// Section lofts in a chair's local yz plane. End panels turn into
// the piping. At the pinch between seat and headrest the foam tucks
// into a shadowed horizontal seam without a second coplanar shell.
import {M,pi,abs,hypot,tint,sin} from './palette.js'
import {rowside,screenings,rake} from './aquariusPlan.js'
import {pic,textFit} from './atlas.js'

const coal=0x292831,iron=0x161921,steel=0x74767c
function pad(q,W,outline,col,cy,cz,l){
 const b=q.b,n=outline.length,k=b.vi
 const rings=l===2?[-1,-.931,-.732,0,.732,.931,1]:[-1,-.876,.876,1]
 const m=rings.length
 b.space(m*n+2,(m-1)*n*6+n*6)
 for(let u=0;u<m;u++){
  const a=rings[u],r=abs(a)
  const thin=r===1?.787:r>.89?.962:1
  const side=r===1?a*2.1:a*.265
  for(let j=0;j<n;j++){
   const [Y,Z,o=1]=outline[j]
   const [y,z]=outline[(j-1+n)%n],[h,d]=outline[(j+1)%n]
   const dx=d-z,dy=h-y,s=hypot(dx,dy),l=hypot(side,1)
   const nx=side/l,ny=-dx/s/l,nz=dy/s/l
   const fold=r<.1?.003:r>.89?.006:-.001
   const p=q.p(a*W*.5,cy+(Y-cy)*thin-ny*fold,cz+(Z-cz)*thin-nz*fold)
   b.vert(p,[nx*q.u-nz*q.v,ny,nx*q.v+nz*q.u],col,M.MATTE,a*W,Y-Z,o)
  }
 }
 for(let u=0;u<m-1;u++)for(let j=0;j<n;j++){
  const a=k+u*n+j,d=k+u*n+(j+1)%n
  b.idx(a,a+n,d+n);b.idx(a,d+n,d)
 }
 for(let s of [-1,1]){
  const p=b.vert(q.p(s*W*.5,cy,cz),[s*q.u,0,s*q.v],col,M.MATTE,0,0,.886)
  for(let j=0;j<n;j++){
   const a=k+(s>0?(m-1)*n:0)
   const i=a+j,d=a+(j+1)%n
   b.idx(p,s>0?d:i,s>0?i:d)
  }
 }
}
const reclined=[
 [.435,-.212,.683],[.486,-.122],[.605,-.102],[.783,-.163],[.801,-.197,.541],
 [.822,-.166],[.989,-.187],[1.123,-.237],[1.144,-.329],[1.113,-.424],[.97,-.451],[.482,-.359]
]
const upright=[
 [.443,-.179],[.489,-.091],[.648,-.101],[.808,-.149],[.827,-.173,.659],
 [.859,-.14],[1.05,-.139],[1.132,-.176],[1.156,-.241],[1.132,-.326],[1.073,-.373],[.486,-.341]
]
const pillow=[
 [.306,.265],[.346,.334],[.423,.328],[.463,.276],[.476,.189],[.457,-.174],[.437,-.236],[.311,-.205]
]
function section(f,s,j,i,pose,l){
 const left=s<0,W=left?.496:.482
 const gray=tint(left?0x504f50:0x3b414a,1+.039*sin(i*9.57+j*1.318))
 const body=left?.774:.691
 f.box(0,.18,-.022,W-.034,.301,body-.093,iron,M.IRON,31)
 if(l<2){
  f.box(0,.385,.047,W,.145,.568,gray,M.MATTE)
  f.box(0,.779,-.247,W,.684,.184,gray,M.MATTE)
  return
 }
 // Each assembly is independently padded, even where paired seats
 // share the center armrest.
 pad(f,W,left?reclined:upright,gray,.769,-.258,l)
 pad(f,W-.01,pillow,tint(gray,.946),.387,.059,l)
 if(left&&pose==='o'){
  const t=f.sub(0,.667)
  t.beam([0,.188,-.49],[0,.307,.303],.079,.369,iron,M.METAL)
  pad(t,W-.019,[[.276,.311],[.289,.392],[.412,.394],[.447,.366],[.491,.085],[.469,.048,.747],[.488,.022],[.498,-.038],[.457,-.219],[.334,-.194]],gray,.371,.056,l)
 }else if(left){
  f.box(0,.228,.346,W-.045,.228,.097,tint(gray,.784),M.MATTE)
  f.box(0,.131,.34,W-.024,.104,.132,gray,M.MATTE)
 }else f.box(0,.377,-.223,W-.027,.184,.238,coal,M.MATTE)
}
function number(i,count){
 return pic('Aquarius-row '+i+' '+count,146,66,(g,w,h)=>{
  g.fillStyle='#172035';g.fillRect(0,0,w,h)
  textFit(g,String.fromCharCode(65+count-i-1),30,32,44,46,'Sans',655,'#ecf3ff')
  textFit(g,count===10?(i?'1 – 8':'1 – 7'):'1 – 9',97,32,73,23,'Narrow',663,'#c5ddf6')
 })
}
function arm(q,x,left,end,l,gray){
 const v=q.sub(x,0),H=left?.657:.628
 v.box(0,.315,-.036,.117,.571,.666,left?tint(gray,.773):coal,M.MATTE,31)
 v.box(0,H-.045,.026,.137,.086,.603,left?gray:0x986e4b,left?M.MATTE:M.PLANK)
 if(l<2)return
 v.box(0,H-.063,.32,.125,.069,.054,left?gray:0x866342,M.MATTE)
 v.pole(0,.193,H-.005,.014,.061,iron,M.METAL,.061,10)
 v.pole(0,.193,H+.009,.005,.044,0x070a12,M.MATTE,.05,10)
 if(left&&end){
  const r=v.sub(.063,0,-pi*.5)
  r.front(0,.428,0,.202,.078,coal,M.METAL)
  for(let x of [-.058,.058])r.disk(x,.429,.003,.017,.017,steel,M.CHROME,7)
 }
}
export function chairs430(b,l){
 if(!l)return
 screenings(b,(f,s,i,d,people)=>{
  const left=s<0,last=people.length-1,pitch=left?.628:.613
  const q=f.sub(0,0,pi)
  const gray=left?0x424346:0x30353f
  for(let j=0;j<=last;j++){
   const u=rowside(s,j)
   if(j===0||left&&j%2===0)arm(q,-s*u,left,false,l,gray)
   arm(q,-s*(u+pitch),left,j===last,l,gray)
  }
  const x=s*(rowside(s,last)+pitch+.071)
  const w=f.sub(x,0,-s*pi/2)
  w.front(.047*s,.318,.003,.151,.069,0xb6cced,M.LIT,number(i,left?10:12))
  // Pinpricks of light follow the rake of the carpet.
  const n=left?8:7
  for(let j=0;j<n;j++){
   const u=(j-(n-1)*.5)*.224,dot=w.sub(s*u,.092,0,rake(d+u)-rake(d))
   dot.flat(0,.011,0,.047,.047,coal,M.IRON)
   dot.flat(0,.013,0,.019,.019,left?0x558aff:0x889af9,M.GLOW)
  }
 },(q,s,i,j,c)=>section(q,s,j,i,c,l))
}
