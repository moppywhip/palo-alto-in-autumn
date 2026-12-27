// The fourteen-unit split-level building at 427–453 Forest.
// Four volumes use a shallow white roof stepping up by 1.48 m at
// both ends. Three narrow stair voids interrupt the long wall lines.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {cart,pair,border,pave,skin} from './eastHomeParts.js'
import {slider,rail} from './eastHomeModern.js'
import {downspout} from './woodwork.js'
import {grille} from './eastMasonry.js'
import {bush,pots} from './garden.js'
const h=pi*.5
const cream=0xeee6cf,wash=0xd7c2a7,celadon=0xa7b8a8,teal=0x4e6a63
const bronze=0x4b473e,finish=0xc8b89d,leaf=0x587339,roof=0xdedbd0
const ranges=[
 [430.067,439.337,223.372,229.213,7.61,1.646],
 [430.053,439.417,230.969,239.251,7.401,1.604],
 [430.056,439.491,240.577,251.776,5.902,.213],
 [430.059,440.804,251.776,259.713,5.941,.213],
 [430.032,440.716,261.526,271.471,7.432,1.612]]
function course(q,w,y,c){
 q.box(0,y-.039,.028,w+.023,.092,.076,c,M.PLANK,31)
 q.box(0,y-.093,.033,w+.019,.025,.065,tint(c,.738),M.PLANK,29)
}
function frames(q,l,width,n,top,base,seed,street=false){
 const R=rng(seed),m=width/n,story=(top-base-.373)/2
 for(let j=0;j<n;j++){
  const x=(j+.5)*m-.5*width
  for(let k=0;k<2;k++){
   const y=base+.924+k*story
   const small=!street&&((j===0&&n>2)||(k===1&&R()>.836))
   let w=small?1.111:m*(street?.842:.71)
   let g=q.sub(x,.006)
   if(street){
    const c=seed%2?celadon:wash
    g.box(0,y+.271,.042,m-.184,story-.218,.084,c,M.STUCCO,31)
    g.box(0,y+.926,.103,m-.167,.343,.164,tint(c,.914),M.PLANK,31)
    if(l)for(let d of [-.091,0,.091])g.box(0,y+.926+d,.186,m-.189,.026,.027,tint(c,.764),M.PLANK,17)
    g=g.sub(0,.082)
   }
   slider(g,l,0,y+(small?.516:0),.053,w,small?.619:1.364,w>2.229?3:2,cream,R()>.253?R.b(.073,.852):-.748,0x7b8984)
   if(l&&w>1.7){
    g.box(0,y-.718,.162,w+.165,.088,.232,cream,M.STUCCO,23)
    if(street&&j===1&&k===0){
     g.box(0,y-.637,.351,2.212,.241,.348,teal,M.PLANK)
     for(let i=-2;i<=2;i++)bush(g,i*.413,y-.56,.346,.281,.323,leaf,R,l,i%2?0xf4d2a9:0xb85442)
    }
   }
  }
 }
 course(q,width,base+story-.127,cream)
 course(q,width,base-.127,finish)
 if(base>1)for(let j=0;j<n;j++){
  const x=(j+.5)*m-.5*width
  grille(q,x,.968,.019,m-.38,.543,tint(teal,1.129),l?1:0)
 }
}
function slab(q,l,w,d,t){
 const c=t<6?0xc8bfb1:roof
 q.box(0,t-.152,0,w+.807,.297,d+.854,c,M.CONCRETE)
 for(let s of pair)for(let k=0;k<2;k++){
  const p=q.sub(k?s*(w*.5+.403):0,k?0:s*(d*.5+.425),k?-s*h:s===1?0:pi)
  const W=k?d+.882:w+.921
  p.box(0,t-.112,.025,W,.239,.076,cream,M.PLANK,29)
  if(l){
   p.box(0,t+.018,.042,W+.011,.049,.118,0xbab8aa,M.METAL,31)
   p.box(0,t-.237,.063,W,.053,.094,teal,M.PLANK,17)
  }
 }
 if(l){
  q.pole(0,0,t,.423,.099,0x939087,M.METAL,.097,8)
  q.pole(0,0,t+.423,.068,.176,0x9d9b91,M.METAL,.076,8)
 }
}
function gallery(q,l,w,depth,base,t,k){
 const p=q.sub(0,-depth)
 p.box(0,t*.501,-.085,w,t,.179,wash,M.STUCCO,31)
 const R=rng(427+k)
 for(let j=0;j<2;j++){
  let y=base+j*(t-base-.22)*.5
  p.box(0,y+1.107,.055,.937,2.194,.126,teal,M.PLANK)
  p.front(0,y+1.639,.121,.599,.721,0xa0a698,M.WINDOW)
  p.box(.367,y+1.015,.155,.052,.251,.054,bronze,M.METAL)
  p.box(0,y-.099,.573,w+.031,.196,1.181,finish,M.CONCRETE)
  if(l){
   for(let s of pair)p.box(.454*s,y+1.068,.134,.059,2.182,.078,cream,M.PLANK,29)
   p.box(0,y+2.151,.122,.973,.082,.087,cream,M.PLANK,29)
  }
  rail(p.sub(0,1.141),l,w,y,.882,teal,6)
  if(j===0&&l)pots(p,-.412,.82,R,l,.709,0xde7851,y+.017)
 }
 const y=base+(t-base-.22)*.5
 const n=13,d=(depth-1.164)/n
 for(let j=0;j<n;j++){
  let z=depth-(j+.5)*d,v=.119+(j+1)*(y-.116)/n
  p.box(0,v-.061,z,w,.131,d+.026,0xb8ab94,M.CONCRETE)
 }
 for(let s of pair){
  let x=(w*.5-.068)*s
  p.beam([x,.102,depth],[x,y-.195,1.138],.146,.089,bronze,M.METAL)
  p.pipe([x,1.064,depth],[x,y+.88,1.193],.029,teal,M.METAL,.026,7)
  if(l)for(let j=0;j<=n;j+=2){
   p.box(x,.54+j*(y-.1)/n,depth-j*d,.039,1.068,.042,teal,M.METAL)
  }
 }
}
function mail(q,l){
 const post=0x5f6556
 q.box(0,.779,.829,.071,1.219,.082,post,M.METAL)
 q.box(0,1.263,.921,1.263,.967,.536,0xa5a698,M.METAL)
 q.box(0,1.765,.954,1.329,.074,.591,teal,M.METAL)
 q.front(0,1.272,1.204,1.197,.866,bronze)
 if(l){
  for(let i=0;i<2;i++)for(let j=0;j<7;j++){
   let u=(i-.5)*.59,y=.906+j*.121
   q.box(u,y,1.221,.56,.111,.043,0xaaaa99,M.METAL)
   q.front(u-.038,y+.011,1.245,.323,.024,bronze)
   q.box(u+.215,y,1.254,.021,.043,.027,bronze,M.METAL)
  }
  q.box(0,1.988,.985,1.14,.388,.074,cream,M.STUCCO)
  sign(q,0,1.991,1.031,1.041,.181,'427 – 453',teal,'Sans',644,2)
 }
}
export function forest427(b,r,l,nav){
 const f=new Frame(b)
 if(nav){
  nav.rect(f,430.574,272.38,1.249,.568,.021)
  return
 }
 for(let i=0;i<ranges.length;i++){
  const [A,B,a,z,t,base]=ranges[i],w=B-A,d=z-a,x=(A+B)*.5
  skin(f,x,(a+z)*.5,w,d,.112,t-.171,i===2?0xd8c8ae:wash,M.STUCCO)
  slab(f.sub(x,(a+z)*.5),l,w,d,t)
  for(let s of pair){
   const q=f.sub(s<0?A:B,(a+z)*.5,s<0?h:-h)
   const n=d>9.5?3:2
   frames(q,l,d,n,t,base,i*71+2982+s*5)
   downspout(q,-d*.5+.155,.123,t-.218,cream,l,.243)
  }
  if(i===0||i===4){
   let q=f.sub(x,i?z:a,i?0:pi)
   frames(q,l,w,3,t,base,4271+i,true)
   for(let j=0;j<4;j++)q.box(w*(j/3-.5),4.407,.101,.156,5.671,.199,cream,M.STUCCO,29)
   q.box(0,base-.114,.249,w+.241,.226,.491,cream,M.STUCCO,31)
   if(i===4)mail(q.sub(-4.801,0))
  }
 }
 // Three full-depth cuts. The thin block between the opposite
 // staircases carries up to an individual roof vent.
 for(let [z,w,x,W,t] of [[230.091,1.771,434.934,3.603,7.38],[239.913,1.358,434.729,3.402,8.144],[260.614,1.842,435.217,3.289,8.117]]){
  skin(f,x,z,W,w+.086,.092,t,0xcbb596,M.STUCCO)
  f.box(x,t-.02,z,W+.067,.052,w+.129,0xc4bcad,M.METAL)
  gallery(f.sub(430.04,z,h),l,w,x-W*.5-430.039,1.477,7.151,z)
  gallery(f.sub(z>250?440.696:439.392,z,-h),l,w,(z>250?440.696:439.392)-x-W*.5,1.477,7.165,z+2)
 }
 pave(f.sub(428.171,216.27),3.348,59.411,.144,0xb4ac98,M.CONCRETE,19)
 pave(f.sub(435.853,271.61),9.877,3.416,.138,0xc3b7a4,M.CONCRETE,2)
 f.flat(433.673,.138,218.458,14.293,9.395,0x8a8270,M.ROAD)
 border(f.sub(431.912,272.227),l,1.158,.851,.732,leaf,0,4337)
 if(l){
  const R=rng(42719)
  for(let j=0;j<5;j++)cart(f.sub(440.424,222.257-j*.804,h),l,[0x314259,0x233e57,0x3f5531,0x5c6754,0x47463c][j])
  for(let [x,z] of [[429.43,232.477],[429.53,258.588],[430.053,261.095]])pots(f,x,z,R,l,1.029,0xf8bfa5)
 }
}
