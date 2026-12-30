import {pi,M,abs,min} from '../palette.js'
import {book,half,end,edge,rear,back,alcove,wing,well,railEnd,lip,hub,place,wall} from './bookPlan.js'
const paper=0xeae0c9,ivory=0xf2e7d3,plaster=0xf1e9de,beech=0xc28a53,cherry=0x72231e,bronze=0x5b4738
const sides=[-1,1]
function deck(f,x,z,X,Z,l){
 const w=X-x,d=Z-z,a=(x+X)/2,b=(z+Z)/2
 f.box(a,-.186,b,w,.361,d,0xe8deca,M.STUCCO)
 f.flat(a,0,b,w,d,beech,M.STRIP_OAK)
 if(!l)return
 for(let j=Math.ceil(x/3.44);j*3.44<X;j++){
  for(let k=Math.ceil(z/3.129);k*3.129<Z;k++){
   const u=j*3.44,v=k*3.129
   f.pole(u,v,-.404,.049,.143,0xc1b39c,M.METAL,.143,10)
   f.pole(u,v,-.422,.023,.101,0xffe9b5,M.GLOW,.107,10)
  }
 }
}
function stripe(f,x,z,X,Z,l){
 const a=(X+x)*.5,b=(Z+z)*.5,w=Math.hypot(X-x,Z-z)
 const y=f.sub(a,b,Math.atan2(Z-z,X-x))
 y.box(0,-.151,0,w,.415,.186,plaster,M.STUCCO)
 y.box(0,-.015,0,w+.009,.076,.193,bronze,M.METAL)
 y.box(0,-.292,0,w,.029,.194,0x92653b,M.MAPLE)
 if(l)y.box(0,-.357,0,w-.024,.031,.172,0xffe2aa,M.GLOW)
}
function opening(f,_,l){
 deck(f,-wing,-lip,wing,-edge,l)
 deck(f,-wing,-rear,wing,railEnd,l)
 deck(f,-alcove,-back,alcove,-rear,l)
 stripe(f,-well,-lip,well,-lip,l)
 for(let s of sides){
  const [x,X]=s>0?[well,wing]:[-wing,-well]
  deck(f,x,railEnd,X,-lip,l)
  stripe(f,s*well,-lip,s*well,railEnd,l)
  stripe(f,s*well,railEnd,s*1.291,railEnd,l)
  f.box(s*wing,1.226,-(edge+rear)*.5,.145,2.65,rear-edge,0xad703d,M.MAPLE)
  f.box(s*wing,.068,-(edge+rear)*.5,.189,.136,rear-edge,0x684129,M.MAPLE)
 }
 for(let s of sides){
  f.box(s*(wing+alcove)*.5,1.244,-rear,wing-alcove,2.591,.167,0xc6925f,M.MAPLE)
  f.box(s*alcove,1.244,-(back+rear)/2,.151,2.591,back-rear,0xc6925f,M.MAPLE)
 }
 f.box(0,1.244,-back,2*alcove+.154,2.591,.167,0xc6925f,M.MAPLE)
 f.box(0,1.143,-edge,2*wing,2.33,.218,0x985e32,M.MAPLE)
 f.box(0,2.353,-edge,2*wing,.21,.366,ivory,M.MATTE)
 f.box(0,.066,-edge,2*wing,.163,.272,bronze,M.MAPLE)
}
function ground(f,_,l){
 f.box(0,-.218,-end*.5,half*2,.42,end+.199,0x8b7966,M.CONCRETE)
 f.flat(0,0,-end*.5,2*half,end,beech,M.STRIP_OAK)
 for(let s of sides){
  f.box(s*half,1.586,-end*.5,.163,3.363,end,0xc79666,M.MAPLE)
  f.box(s*half,.061,-end*.5,.231,.157,end,bronze,M.MAPLE)
  f.box(s*(wing+half)/2,3.155,-end*.5,half-wing,.114,end,ivory,M.STUCCO)
  f.box(s*(wing+half)/2,1.54,-.163,half-wing,3.11,.137,0xa07146,M.MAPLE)
  f.box(s*(15.323+wing)/2,1.54,-.163,wing-15.323,3.11,.137,ivory,M.STUCCO)
  if(l)for(let i=0;i<10;i++){
   const z=-1.764-i*3.22,x=(half+wing)*s*.5
   f.box(x,3.076,z,1.332,.094,.251,0xb4aa9b,M.METAL)
   f.box(x,3.013,z,1.252,.062,.21,0xffedce,M.GLOW)
  }
 }
 f.box(0,1.596,-end,half*2,3.33,.138,0xb97e43,M.MAPLE)
 f.box(0,3.144,-(end+rear)/2,2*wing,.092,end-rear,ivory,M.STUCCO)
 f.box(0,3.113,-edge/2,2*wing,.092,edge,ivory,M.STUCCO)
 for(let j=-5;j<=5;j++){
  f.box(j*3.21,3.038,-edge/2,.155,.166,edge,0xe2d2b8,M.STUCCO)
  if(l)for(let z of [-1.55,-4.18]){
   f.box(j*3.21,2.943,z,.331,.087,.194,0x776554,M.METAL)
   f.box(j*3.21,2.891,z,.253,.024,.149,0xffedc7,M.GLOW)
  }
 }
}
// The underside of the pitched roof is lined with pale slatted wood.
// Paired steel ties and electrical tracks hang beneath the ridge light.
function trusses(q,_,l){
 const lower=6.183,right=15.417
 const span=wing-right
 // Four hips taper down to the ends of the loft. Clip the high
 // pitched section to the width beneath the ridge glazing.
 for(let side of sides){
  const e=q.sub(side*right,hub,side*pi/2)
  e.box(0,6.921,0,10.255,1.639,.152,ivory,M.STUCCO)
  e.box(0,6.413,0,10.237,.267,.168,cherry,M.MAPLE)
  q.box(side*(wing+right)*.5,lower,-(edge+rear)*.5,span,.123,rear-edge,paper,M.CLAP)
 }
 q.box(0,lower,-(edge+8.337)*.5,2*right,.119,8.337-edge,paper,M.CLAP)
 q.box(0,lower,-(rear+18.632)*.5,2*right,.121,rear-18.632,ivory,M.CLAP)
 for(let side of sides){
  q.beam([0,6.22,hub+side*5.162],[0,7.794,hub+side*2.59],.125,right*2,ivory,M.CLAP)
 }
 q.box(0,lower,-(back+rear)/2,2*alcove+.157,.12,back-rear,ivory,M.CLAP)
 for(let i=-2;i<=2;i++){
  q.box(2.581*i,6.048,-22.816,.147,.178,2.374,paper,M.STUCCO)
  q.box(2.581*i,5.962,-22.975,.123,.056,.734,0xffecc6,M.GLOW)
 }
 const sky=0xfff3d8
 for(let i=-10;i<=10;i++){
  const x=1.462*i,f=q.sub(x,hub)
  const h=min(9.715,7.88+(10-abs(i))*.541)
  const rim=min(8.23,h-.166)
  for(let s of sides){
   f.beam([0,h,0],[0,rim,2.68*s],.082,1.463,i%2?0x87b8d4:0x8fbfdb,M.GLOW)
   const g=f.sub(.736,0)
   g.beam([0,h-.051,0],[0,rim-.052,2.68*s],.143,.076,ivory,M.METAL)
   if(abs(i)<9)f.box(0,7.94,2.616*s,1.466,.462,.126,0xe0d7bc,M.METAL)
  }
  f.box(0,h-.109,0,1.467,.162,.166,0xd7c9b4,M.METAL)
 }
 for(let i=-6;i<=6;i++){
  const x=i*2.492
  const f=q.sub(x,hub)
  f.beam([0,6.142,5.176],[0,7.683,2.619],.168,.249,plaster,M.STUCCO)
  if(i%3===0){
   f.beam([0,7.683,2.619],[0,7.683,-2.62],.191,.249,plaster,M.STUCCO)
   for(let s of sides)f.beam([0,7.683,2.855*s],[0,abs(i)>4?7.941:9.57,0],.093,.161,paper,M.STUCCO)
  }
  f.beam([0,7.683,-2.62],[0,6.116,-5.123],.17,.244,plaster,M.STUCCO)
  if(!l)continue
  f.pipe([0,abs(i)>4?7.871:9.548,0],[0,7.392,0],.019,bronze,M.METAL)
  for(let j=0;j<6;j++)f.pole(0,0,7.139+j*.047,.04,.146-j*.013,0xe6e0cd,M.METAL,.134-j*.013,10)
  f.pole(0,0,7.136,.012,.126,0xffefc7,M.GLOW,.126,11)
  f.box(0,6.055,-6.726,.143,.19,3.257,paper,M.STUCCO)
  for(let s of sides){
   const z=s*2.526
   f.box(0,7.292,z,.039,.834,.039,ivory,M.METAL)
   f.box(0,6.872,z,2.493,.055,.055,paper,M.METAL)
   for(let j of [-1,1]){
    f.pole(j*.451,z,6.629,.232,.122,0xe7dfd3,M.METAL,.092,9)
    f.pole(j*.451,z,6.622,.012,.111,sky,M.GLOW,.111,9)
   }
  }
 }
 for(let s of sides){
  for(let j=0;j<4;j++){
   const z=hub+(2.892+j*.676)*s,y=7.494-j*.419
   q.box(0,y,z,2*right,.133,.115,0xe3d8c0,M.STUCCO)
  }
 }
 if(l)for(let j=0;j<2;j++)for(let i=-5;i<=5;i++){
  const z=j?-20.275:-7.362
  q.box(i*3.234,6.035,z,.592,.162,.231,0xccb998,M.METAL)
  q.box(i*3.234,5.945,z,.53,.05,.179,0xffebb8,M.GLOW)
 }
}
export function bookshell(plan){
 const q=book(),g=book(null,1)
 place(plan,q,44,ground)
 place(plan,g,41,opening)
 place(plan,q,42,trusses)
 for(let s of sides)wall(plan,q,s*half,0,s*half,-end,.099)
 wall(plan,q,-half,-end,half,-end,.099)
}
