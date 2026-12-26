// Woolworth's 1949 store. The red fascia has three polished reveals and
// turns a radius at its ends. The lettering sits proud of the enamel.
import {Frame,edge,segment} from './mesh.js'
import {M,pi,TAU,sin,cos,round,abs,min,max,clamp,tint,rng} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {bronze,iron,paper,reveal,silver} from './millwork.js'
import {glazing,entry,glass,tablet,counter} from './display.js'
const front=b=>new Frame(b,292.7,11.47,pi)
const red=0xb52b40,chrome=0xaba9a4,bone=0xe7dfd2,black=0x251f22,cool=0xb6cace
const masonry=0xd2cec6,brass=0xc1a67b
function channel(f,l){
 const v=f.sub(15.194,1.231)
 const uv=pic('cvs channel',545,96,(g,w,h)=>{
  textFit(g,'CVS',83,47,165,76,'Sans',950,'#ffffff',-5)
  textFit(g,'/',184,49,34,88,'Sans',410,'#ffffff',0)
  textFit(g,'pharmacy',370,51,342,72,'Sans',640,'#ffffff',-4)
 })
 if(l===2){
  for(let j=0;j<7;j++)v.front(0,4.729,.026*j,8.105,1.293,black,M.SIGN,uv)
 }else v.front(0,4.729,.016,8.102,1.293,black,M.SIGN,uv)
 v.front(0,4.736,.166,8.031,1.267,0xffefe5,M.CHANNEL,uv)
}
function wrap(q,x,y,z,w,h,rad,col,m,l){
 const r=Math.min(rad,.336)
 q.box(x,y,z,w-2*r,h,.116,col,m)
 for(let s of [-1,1]){
  const v=q.sub(x+s*(w/2-r),z)
  let n=l?9:3
  for(let i=0;i<n;i++){
   let a=pi/2*(i/n),b=pi/2*((i+1)/n)
   let ax=r*sin(a),az=r*(cos(a)-1),bx=r*sin(b),bz=r*(cos(b)-1)
   if(s<0)[ax,bx,az,bz]=[-bx,-ax,bz,az]
   v.b.quad(v.p(ax,y-h/2,az),v.p(bx,y-h/2,bz),v.p(bx,y+h/2,bz),v.p(ax,y+h/2,az),col,m)
   if(l){
    v.b.tri(v.p(ax,y-h/2,az),v.p(bx,y-h/2,bz),v.p(0,y-h/2,-r),col,m)
    v.b.tri(v.p(ax,y+h/2,az),v.p(0,y+h/2,-r),v.p(bx,y+h/2,bz),col,m)
   }
  }
  v.box(s*(r-.022),y,(-z-r)*.5,.053,h,z-r+.024,col,m)
 }
}
function marquee(f,l){
 // Broad red band and very thin rails. Each recess has a dark underside
 // and a glint on the upper lip.
 f.box(14.181,4.756,.534,27.076,1.31,1.168,0x772530,M.METAL)
 wrap(f,14.181,4.756,1.161,27.577,1.318,.303,red,M.METAL,l)
 for(let [y,h]of [[4.088,.168],[5.416,.166]]){
  wrap(f,14.18,y,1.206,27.641,h,.337,chrome,M.CHROME,l)
  f.box(14.18,y,.506,27.416,h,1.148,chrome,M.METAL)
  if(l)for(let k of [-1,0,1])f.box(14.18,y+.052*k,1.283,27.064,.01,.025,0x615d5f,M.CHROME)
 }
 for(let y of [4.426,4.757,5.088]){
  f.box(14.18,y,1.219,27.043,.058,.036,0x632233,M.METAL)
  if(l)f.box(14.18,y+.029,1.251,27.043,.021,.028,0xcbaf9f,M.CHROME)
 }
 channel(f,l)
 if(!l)return
 for(let j=0;j<11;j++){
  let x=1.687+j*2.416
  f.box(x,3.984,.685,.094,.043,.561,0xfaf0cf,M.GLOW)
  f.box(x,4.754,1.222,.006,1.172,.019,0x8f2034,M.METAL)
 }
}
function casements(f,l){
 // Three wide tripartite bays after the trio of recessed piers.
 for(let [a,b] of [[0,1.073],[2.265,2.959],[4.132,4.833],[6.021,8.152],[13.31,14.635],[19.799,21.122],[26.382,28.08]]){
  f.box((a+b)/2,7.693,-.271,b-a,4.782,.542,bone,M.STUCCO)
 }
 for(let i=0;i<3;i++){
  const [a,b]=[[1.073,2.265],[2.959,4.132],[4.833,6.021]][i],x=(a+b)*.5,w=b-a
  f.box(x,5.75,-.277,w,.953,.551,bone,M.STUCCO)
  let q=reveal(f,x,w,6.178,8.287,.284,masonry,M.STONE)
  q.front(0,7.223,.002,w,2.126,0x819091,M.GLASS)
  for(let u of [-.473,-.204,.439])q.box(u,7.229,.032,.047,2.111,.08,bone,M.METAL)
  q.box(0,6.469,.038,w,.06,.094,bone,M.METAL)
  q.box(0,7.944,.041,w,.06,.094,bone,M.METAL)
  f.box(x,9.146,-.21,w,1.735,.419,bone,M.STUCCO)
  f.box(x,6.166,.023,w+.106,.079,.237,0xe7ddcf,M.STONE)
  if(l)for(let s of [-1,1]){
   f.box(x+s*.688,7.623,.043,.215,3.173,.141,tint(bone,1.041),M.STUCCO)
   f.box(x+s*.688,7.612,.117,.094,3.223,.031,0xf8ecdf,M.STUCCO)
  }
 }
 for(let [a,b] of [[8.152,13.31],[14.635,19.799],[21.122,26.382]]){
  let x=(a+b)/2,w=b-a
  f.box(x,5.908,-.203,w,1.023,.408,bone,M.STUCCO)
  let q=reveal(f,x,w,6.408,8.324,.162,masonry)
  for(let j=0;j<3;j++){
   let u=(j-1)*w/3
   q.front(u,7.372,.008,w/3-.012,1.946,0x505e65,M.GLASS,[0,0,1,1])
   q.box(u,7.342,.043,w/3,.049,.067,bone,M.METAL)
   for(let s of [-1,1])q.box(u+s*w/6,7.361,.059,.069,1.935,.112,bone,M.METAL)
  }
  f.box(x,6.393,.016,w+.047,.067,.245,0xe3d6c6,M.STONE)
 }
 f.box(17.184,9.142,-.297,19.731,1.636,.589,bone,M.STUCCO)
 f.box(3.735,10.031,-.128,7.47,.177,.253,bone,M.STUCCO)
 f.box(14.04,10.107,-.106,28.086,.126,.226,masonry,M.STONE)
 f.box(17.278,8.981,.037,19.872,1.842,.178,bone,M.STUCCO)
 for(let j=0;j<5;j++){
  let y=8.157+j*.397
  f.box(17.302,y,.111,19.926,.061,.107,0xb7b1a7,M.STONE)
  if(l)f.box(17.302,y+.049,.104,19.94,.063,.16,0xf4ede4,M.STONE)
 }
 f.box(17.307,9.95,.214,20.037,.167,.432,chrome,M.METAL)
 if(l===2){
  for(let j=0;j<4;j++)f.box(.499+j*2.128,8.57,.004,.011,2.959,.033,0xaaa599)
  f.box(3.66,9.111,.023,7.328,.025,.048,0xbebdb4,M.STONE)
  for(let x of [8.325,25.911])f.disk(x,9.971,.378,.144,.144,0x7e4528,M.METAL)
 }
}
function floor(f,l){
 roomShell(f)
 // Fluorescent rows, low gondolas, checkout lanes and the red information
 // strips of the drug store are all at physical depths behind the glazing.
 f.box(14.042,3.751,-13.25,27.899,.121,26.329,0xb0ada9,M.STUCCO)
 f.box(14.042,.101,-13.25,27.888,.114,26.326,0xc1c0b9,M.LIMESTONE)
 f.box(14.028,2.336,-21.349,27.99,1.063,.19,red,M.STUCCO)
 sign(f,14.219,2.383,-21.237,5.866,.478,'pharmacy',paper,'Sans',570,1,true)
 if(!l)return
 for(let i=0;i<11;i++){
  const x=1.514+i*2.476
  f.box(x,3.661,-9.632,.206,.046,16.891,0xc9cbc9,M.METAL)
  for(let k=0;k<6;k++)f.box(x,3.632,-2.118-2.671*k,.153,.028,2.597,0xc4cdd9,M.GLOW)
 }
 let r=rng(352)
 for(let i=0;i<9;i++){
  const x=2.111+i*3.001
  let q=f.sub(x,-(i===1||i===7?9.14:6.574))
  const c=[0xf5efe8,0xf19971,0x538c8e,0xf4cf6b,0x24527c,0xaa555a]
  q.box(0,1.024,-3.692,.877,1.696,7.318,0xbdb9b3,M.METAL)
  q.box(0,1.875,-3.703,1.067,.069,7.444,0xf1eee6,M.METAL)
  q.box(0,2.237,-.365,1.147,.353,.254,red,M.METAL)
  sign(q,0,2.249,-.237,.941,.221,['Beauty','Snacks','Vitamins','Cards','Health','Care','Skin','Photo','Drinks'][i],paper)
  q.box(0,2.028,-.354,.071,.414,.071,iron,M.METAL)
  for(let j=0;j<4;j++){
   const y=.399+j*.369
   q.box(0,y,-.149,1.017,.037,.585,paper,M.METAL)
   if(l===2)for(let s=-2;s<=2;s++){
    let x=s*.179,h=r.b(.152,.308)
    q.box(x,y+h/2+.022,-.04,.156,h,.179,r.pick(c),M.FABRIC)
    q.front(x,y+h*.743,.052,.132,.047,r.pick(c))
   }
  }
 }
 for(let x of [7.874,11.13,14.12,17.105]){
  let q=f.sub(x,-3.548)
  counter(q,1.949,1.112,.714,0xcac5bf,0xb94d51,M.METAL)
  tablet(q,.303,.064,1.117,l)
  q.box(-.666,1.37,0,.512,.621,.47,0xa5b2b0,M.METAL)
  q.box(-.644,1.452,.242,.396,.273,.033,0x465864,M.GLASS)
  q.pole(.785,0,1.123,1.263,.041,0x918d88,M.METAL)
  q.box(.785,2.335,.064,.341,.415,.288,red,M.METAL)
  sign(q,.785,2.331,.214,.252,.312,String(round((x-4.836)/3.051)),paper,'Sans',870,0,true)
 }
}
function roomShell(f){
 for(let x of [.121,27.924])f.box(x,2,-12.991,.243,4,26,0xf9f5ea,M.STONE)
 f.box(14,2,-21.686,27.911,4.11,.364,0xeae4d8,M.STONE)
}
function pharmacyFront(f,l){
 for(let [a,b]of [[0,1.724],[5.728,6.414],[19.464,20.139],[25.069,28.08]]){
  let w=b-a,t=f.sub((a+b)/2,0)
  t.box(0,2.141,-.408,w,3.963,.817,0xc8c1b7,M.STUCCO)
  if(l)for(let j=0;j<9;j++){
   let y=.332+j*.432
   t.box(0,y,-.028,w+.025,.394,.137,bone,M.STUCCO)
   t.box(0,y+.196,.031,w+.058,.028,.054,0xd6d0c9,M.STONE)
  }
 }
 for(let [a,b,d]of [[1.724,5.728,.75],[20.139,25.069,.905]]){
  let w=b-a,h=3.867,x=(a+b)*.5
  const v=reveal(f,x,w,.164,h,d,masonry,M.STONE)
  v.box(0,3.921,.053,w+.012,.179,.279,silver,M.METAL)
  v.box(0,2.641,.061,w,.233,.147,silver,M.METAL)
  glazing(v,0,w,2.768,h,3,0xb9b8b3,l,0,0,.059,.51)
  glazing(v,0,w,.164,2.509,4,silver,l,0,0,.051,.403)
  v.box(0,.204,.04,w,.155,.177,silver,M.METAL)
  v.box(0,1.021,.003,w,.179,.124,silver,M.METAL)
  v.flat(0,.183,.423,w-.302,.814,0x605f5e,M.FABRIC)
  if(!l)continue
  sign(v,0,2.648,.138,.517,.162,'352',black)
  for(let s of [-1,1]){
   v.box(s*w*.128,1.039,.073,w*.239,.076,.039,red,M.STONE)
   v.disk(s*w*.099,1.627,.049,.107,.107,0xe9c446,M.METAL)
   if(l===2){
    let t=v.sub(s*w*.394,.081)
    t.box(0,1.656,0,.317,.406,.031,0x3f6c61,M.METAL)
    sign(t,0,1.743,.022,.271,.093,'HOURS',paper)
    for(let j=0;j<5;j++)t.front(0,1.657-j*.035,.022,.232-.017*(j%2),.014,paper)
   }
  }
 }
 f.box(12.939,.479,-.167,13.05,.686,.352,0xb2a69a,M.STONE)
 f.box(12.939,.831,-.102,13.055,.069,.321,0x655a52,M.METAL)
 glazing(f,12.939,13.05,.883,3.885,6,silver,l,-.123,3.251,.051,.652)
 f.box(12.939,1.307,-.15,13.039,.854,.027,0x8fb8bf,M.STUCCO)
 f.box(12.939,3.957,-.181,13.055,.163,.371,0x757268,M.METAL)
 for(let x of [3.612,22.568])f.box(x,3.985,-.047,5.042,.28,.221,bone,M.STONE)
 if(l){
  let t=f.sub(26.535,0)
  t.box(0,1.244,.041,.985,2.208,.073,0xaea79d,M.METAL)
  t.box(0,1.236,.083,.937,2.143,.053,0xd6cfc6,M.METAL)
  t.box(.378,1.174,.129,.079,.141,.047,0x958c84,M.METAL)
  t.box(.435,1.173,.172,.213,.031,.044,iron,M.METAL)
  t.disk(-.323,3.413,.119,.089,.089,iron,M.METAL)
  t.disk(-.323,3.413,.121,.061,.061,silver,M.CHROME)
  if(l===2){
   for(let k=0;k<6;k++){
    const q=f.sub(7.491+k*2.179,-.103)
    q.box(0,1.439,.01,.193,.044,.019,0xa8bbc3,M.FABRIC)
    q.box(0,1.432,.026,.171,.01,.007,0x9aafbb,M.FABRIC)
   }
   t.box(-.738,.636,.091,.419,.832,.123,0xbfb5a8,M.METAL)
   t.pole(-.748,.227,.113,.848,.038,0x706966,M.METAL)
   t.pipe([-.841,.313,.23],[-.621,.313,.23],.063,0x9a4238,M.METAL)
  }
 }
}
function terrace(b,rec,l){
 const f=front(b)
 let r=[...rec]
 // Rear L under the shorter part of the roof.
 r[4]=[292.7,27.82,264.62,27.82,...rec[4].slice(20)]
 r[2]=6.238
 const p=r[4]
 b.poly([p],r[2],0xb6b5b0,M.GRAVEL)
 for(let j=1;j<p.length/2;j++){
  let e=edge(p,j),t=new Frame(b,e.cx,e.cz,e.a)
  t.front(0,3.137,0,e.w,6.274,masonry,M.STUCCO)
  t.box(0,6.291,.049,e.w+.068,.147,.284,silver,M.METAL)
  if(l&&e.w>5.67&&j<6){
   t.box(0,1.45,.022,2.45,2.81,.084,0x575a58,M.METAL)
   t.box(0,1.43,.071,2.365,2.71,.069,0x959088,M.METAL)
   t.box(0,2.939,.276,2.721,.103,.72,0x4d5251,M.METAL)
   for(let k=0;k<12;k++)t.box(0,1.62+k*.041,.11,1.166,.025,.046,iron)
   t.pole(-1.868,.099,.087,6.131,.061,silver,M.METAL)
  }
 }
 f.box(14.04,7.996,-8.348,28.08,3.804,15.929,bone,M.GRAVEL)
 for(let x of [.058,28.022])f.box(x,2.861,-8.182,.116,6.431,16.232,masonry,M.STUCCO)
 if(!l)return
 for(let j=0;j<4;j++){
  let t=f.sub(6.026+j*5.733,-12.614)
  t.box(0,10.195,0,2.023,.841,2.714,0x999891,M.METAL)
  t.pole(.003,-.323,10.644,.116,.679,iron,M.METAL,.662,14)
  t.box(0,9.594,-4.009,1.481,1.227,5.671,silver,M.METAL)
  t.box(0,8.426,-6.119,1.461,3.913,1.285,silver,M.METAL)
 }
}
export function woolworth(b,rec,l){
 const f=front(b)
 terrace(b,rec,l)
 floor(f,l)
 pharmacyFront(f,l)
 casements(f,l)
 marquee(f,l)
}
